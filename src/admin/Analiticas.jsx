import { useState } from 'react'
import { Aviso, Caja, Tabla, useDatos, dolares, botonChico } from './comunes.jsx'
import { Barras, Lineas, colorActual, colorAnterior } from './graficas.jsx'
import { nombreGenero } from '../data/generos.js'

const periodos = [
  { id: 'dia', nombre: 'Diario', rango: 'últimos 30 días' },
  { id: 'semana', nombre: 'Semanal', rango: 'últimas 12 semanas' },
  { id: 'mes', nombre: 'Mensual', rango: 'últimos 12 meses' },
  { id: 'anio', nombre: 'Anual', rango: 'últimos 5 años' },
]

function Cifra({ titulo, valor, antes, formato = String }) {
  const cambio = antes ? Math.round(((valor - antes) / antes) * 100) : null
  return (
    <div className="rounded-2xl border border-crema/10 bg-ciruela p-4">
      <p className="text-sm text-humo">{titulo}</p>
      <p className="text-2xl font-bold sm:text-3xl">{formato(valor)}</p>
      <p className="text-sm text-humo">
        {cambio === null ? 'Sin periodo anterior' : `${cambio >= 0 ? '▲ sube' : '▼ baja'} ${Math.abs(cambio)} % · antes ${formato(antes)}`}
      </p>
    </div>
  )
}

export default function Analiticas() {
  const [periodo, setPeriodo] = useState('dia')
  const [medida, setMedida] = useState('unidades')
  const [tabla, setTabla] = useState(false)
  const { datos, error } = useDatos(`/admin/resumen?periodo=${periodo}`)

  if (error) return <Aviso aviso={{ texto: error }} />
  if (!datos) return <p className="text-humo">Cargando…</p>

  const { totales, serie, juegos, generos, alertas } = datos
  const centavos = (n) => dolares(n / 100)
  const filas = (lista, nombrar) =>
    [...lista]
      .sort((a, b) => b[medida] - a[medida])
      .map((x) => ({
        nombre: nombrar(x.nombre),
        valor: medida === 'ventas' ? x.ventas / 100 : x.unidades,
        detalle: `${x.unidades} unidades, ${centavos(x.ventas)}`,
      }))
  const rango = periodos.find((p) => p.id === periodo).rango

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Periodo">
        {periodos.map((p) => (
          <button key={p.id} type="button" aria-pressed={periodo === p.id} onClick={() => setPeriodo(p.id)} className={`${botonChico} aria-pressed:border-coral aria-pressed:bg-coral aria-pressed:text-noche`}>
            {p.nombre}
          </button>
        ))}
        <span className="text-sm text-humo">{rango}, comparado con el periodo anterior</span>
      </div>

      {alertas.length > 0 && (
        <p role="status" className="rounded-xl border border-coral p-3">
          <strong>Claves por agotarse:</strong> {alertas.map((a) => `${a.nombre} (${a.quedan})`).join(', ')}.
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Cifra titulo="Ventas" valor={totales.ventas} antes={totales.ventasAntes} formato={centavos} />
        <Cifra titulo="Pedidos" valor={totales.pedidos} antes={totales.pedidosAntes} />
        <Cifra
          titulo="Ticket medio"
          valor={totales.pedidos ? Math.round(totales.ventas / totales.pedidos) : 0}
          antes={totales.pedidosAntes ? Math.round(totales.ventasAntes / totales.pedidosAntes) : 0}
          formato={centavos}
        />
        <Cifra titulo={`Registros nuevos (${totales.usuarios} en total)`} valor={totales.registros} antes={totales.registrosAntes} />
      </div>

      <p className="text-sm text-humo">
        Reembolsos aprobados en el periodo: {totales.reembolsos} ({centavos(totales.reembolsado)}). Las ventas se muestran antes de restarlos.
      </p>

      <Caja
        titulo="Ventas en dólares"
        extra={
          <button type="button" className={botonChico} aria-pressed={tabla} onClick={() => setTabla(!tabla)}>
            {tabla ? 'Ver gráfica' : 'Ver tabla'}
          </button>
        }
      >
        {tabla ? (
          <Tabla columnas={['Periodo', 'Ventas', 'Anterior', 'Registros']}>
            {serie.map((s, i) => (
              <tr key={i}>
                <td>{s.etiqueta}</td>
                <td>{centavos(s.ventas)}</td>
                <td>{centavos(s.anterior)}</td>
                <td>{s.registros}</td>
              </tr>
            ))}
          </Tabla>
        ) : (
          <Lineas
            titulo={`Ventas de ${rango} frente al periodo anterior`}
            datos={serie.map((s) => ({ etiqueta: s.etiqueta, valores: [s.ventas / 100, s.anterior / 100] }))}
            series={[
              { nombre: 'Este periodo', color: colorActual },
              { nombre: 'Periodo anterior', color: colorAnterior },
            ]}
            formato={dolares}
          />
        )}
      </Caja>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Medida de las barras">
        <span className="text-sm text-humo">Ordenar por</span>
        {['unidades', 'ventas'].map((m) => (
          <button key={m} type="button" aria-pressed={medida === m} onClick={() => setMedida(m)} className={`${botonChico} aria-pressed:border-coral aria-pressed:bg-coral aria-pressed:text-noche`}>
            {m === 'unidades' ? 'Unidades' : 'Dinero'}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Caja titulo="Juegos más vendidos">
          <Barras filas={filas(juegos, (n) => n)} formato={medida === 'ventas' ? dolares : String} vacio="Sin ventas en este periodo." />
        </Caja>
        <Caja titulo="Por género">
          <Barras filas={filas(generos, (n) => (n === 'sin género' ? n : nombreGenero(n)))} formato={medida === 'ventas' ? dolares : String} vacio="Sin ventas en este periodo." />
          <p className="mt-3 text-xs text-humo">Un juego con dos géneros cuenta en ambos.</p>
        </Caja>
      </div>

      <Caja titulo="Registros de usuarios">
        <Lineas
          titulo={`Registros nuevos, ${rango}`}
          datos={serie.map((s) => ({ etiqueta: s.etiqueta, valores: [s.registros] }))}
          series={[{ nombre: 'Cuentas nuevas', color: colorActual }]}
          formato={String}
        />
      </Caja>
    </div>
  )
}
