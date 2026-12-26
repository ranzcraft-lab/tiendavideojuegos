// Ventas, comparación con el periodo anterior, más vendidos, géneros y registros.
import { t, fecha } from './bd.mjs'

const periodos = {
  dia: { cuantos: 30, inicio: (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()), mover: (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), etiqueta: { day: 'numeric', month: 'short' } },
  semana: { cuantos: 12, inicio: (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)), mover: (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7 * n), etiqueta: { day: 'numeric', month: 'short' } },
  mes: { cuantos: 12, inicio: (d) => new Date(d.getFullYear(), d.getMonth(), 1), mover: (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1), etiqueta: { month: 'short', year: '2-digit' } },
  anio: { cuantos: 5, inicio: (d) => new Date(d.getFullYear(), 0, 1), mover: (d, n) => new Date(d.getFullYear() + n, 0, 1), etiqueta: { year: 'numeric' } },
}

export async function resumen(nombre) {
  const p = periodos[nombre] ?? periodos.dia
  const actual = p.inicio(new Date())
  const desde = p.mover(actual, 1 - p.cuantos)
  const antes = p.mover(desde, -p.cuantos)
  const hasta = p.mover(actual, 1)

  const [pedidos, lineas, usuarios] = await Promise.all([t.Pedido.all(), t.Linea.all(), t.Usuario.all()])
  const enRango = (lista, a, b) => lista.filter((x) => fecha(x.creado) >= a && fecha(x.creado) < b)
  const suma = (lista) => lista.reduce((s, x) => s + x.total, 0)

  const serie = Array.from({ length: p.cuantos }, (_, i) => {
    const a = p.mover(desde, i)
    const b = p.mover(desde, i + 1)
    const pa = p.mover(antes, i)
    const pb = p.mover(antes, i + 1)
    return {
      etiqueta: a.toLocaleDateString('es', p.etiqueta),
      ventas: suma(enRango(pedidos, a, b)),
      anterior: suma(enRango(pedidos, pa, pb)),
      registros: enRango(usuarios, a, b).length,
    }
  })

  const devueltos = (await t.Reembolso.where({ estado: 'aprobado' }).all()).filter((r) => fecha(r.resuelto) >= desde && fecha(r.resuelto) < hasta)
  const actuales = enRango(pedidos, desde, hasta)
  const previos = enRango(pedidos, antes, desde)
  const ids = new Set(actuales.map((x) => x.id))
  const vendidas = lineas.filter((l) => ids.has(l.pedidoId))

  const agrupar = (claves) => {
    const mapa = new Map()
    for (const l of vendidas) {
      for (const clave of claves(l)) {
        const fila = mapa.get(clave) ?? { nombre: clave, unidades: 0, ventas: 0 }
        fila.unidades += 1
        fila.ventas += l.precio
        mapa.set(clave, fila)
      }
    }
    return [...mapa.values()].sort((a, b) => b.unidades - a.unidades || b.ventas - a.ventas)
  }

  return {
    serie,
    totales: {
      ventas: suma(actuales),
      ventasAntes: suma(previos),
      pedidos: actuales.length,
      pedidosAntes: previos.length,
      registros: enRango(usuarios, desde, hasta).length,
      registrosAntes: enRango(usuarios, antes, desde).length,
      usuarios: usuarios.length,
      reembolsos: devueltos.length,
      reembolsado: devueltos.reduce((s, r) => s + r.importe, 0),
    },
    juegos: agrupar((l) => [l.nombre]).slice(0, 8),
    generos: agrupar((l) => (l.generos ? l.generos.split(',') : ['sin género'])),
  }
}
