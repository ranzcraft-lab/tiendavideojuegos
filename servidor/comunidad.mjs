// Reseñas, reembolsos y preferencias de aviso.
import { t, fecha } from './bd.mjs'
import { permitir } from './seguridad.mjs'
import { compras } from './biblioteca.mjs'
import { correoReembolso } from './correos.mjs'
import resenasDeSteam from './resenas-steam.mjs'
import { exigir, entero, texto, historial, siRepetido } from './util.mjs'
import { extrasTop } from '../src/data/juegos.js'

export const DIAS_REEMBOLSO = 14

export default function rutasComunidad(ruta, admin) {
  /* ── Reseñas de Steam: solo de juegos de la tienda ──── */

  ruta('GET', '/resenas-steam/:juego', async ({ partes }) => {
    const id = partes[0]
    const appid = (await t.Juego.first({ id }))?.appid ?? extrasTop.find((j) => j.id === id)?.appid
    if (!appid) return { resenas: [] }
    const resenas = await resenasDeSteam(appid).catch((error) => {
      console.error('Reseñas de Steam:', error.message)
      exigir(false, 'Steam no respondió. Prueba otra vez en un rato.', 502)
    })
    return { resenas, todas: `https://steamcommunity.com/app/${appid}/reviews/` }
  })

  /* ── Reseñas: solo de quien compró el juego ─────────── */

  ruta('GET', '/resenas/:juego', async ({ usuario, partes }) => {
    const juegoId = partes[0]
    const todas = await t.Resena.where({ juegoId }).all()
    const visibles = todas.filter((r) => !r.oculta).sort((a, b) => b.id - a.id)
    const nombres = new Map((await t.Usuario.all()).map((u) => [u.id, u.nombre.split(' ')[0]]))
    const mia = usuario ? todas.find((r) => r.usuarioId === usuario.id) : null
    return {
      total: visibles.length,
      positivas: visibles.filter((r) => r.recomienda).length,
      resenas: visibles.slice(0, 30).map((r) => ({ id: r.id, autor: nombres.get(r.usuarioId) ?? 'Cliente', recomienda: r.recomienda, texto: r.texto, creado: fecha(r.creado) })),
      mia: mia ? { recomienda: mia.recomienda, texto: mia.texto, oculta: mia.oculta } : null,
      puedeOpinar: usuario ? (await compras(usuario.id)).propias.some((l) => l.juegoId === juegoId) : false,
    }
  })

  ruta(
    'POST',
    '/resenas/:juego',
    async ({ usuario, cuerpo, partes }) => {
      exigir(permitir(`resena:${usuario.id}`, 20), 'Demasiados intentos. Espera unos minutos.', 429)
      const juegoId = partes[0]
      exigir((await compras(usuario.id)).propias.some((l) => l.juegoId === juegoId), 'Solo puedes opinar de los juegos que has comprado.', 403)
      exigir(typeof cuerpo.recomienda === 'boolean', 'Elige si lo recomiendas.')
      const datos = { recomienda: cuerpo.recomienda, texto: texto(cuerpo.texto, 1000, 'reseña') }
      const actualizar = () => t.Resena.where({ usuarioId: usuario.id, juegoId }).updateFirst(datos)
      if (await t.Resena.where({ usuarioId: usuario.id, juegoId }).first()) await actualizar()
      else await t.Resena.create({ usuarioId: usuario.id, juegoId, ...datos }).catch(siRepetido(actualizar))
      return {}
    },
    'cliente',
  )

  ruta(
    'DELETE',
    '/resenas/:juego',
    async ({ usuario, partes }) => {
      await t.Resena.where({ usuarioId: usuario.id, juegoId: partes[0] }).deleteFirst()
      return {}
    },
    'cliente',
  )

  admin('GET', '/resenas', async () => {
    const correos = new Map((await t.Usuario.all()).map((u) => [u.id, u.correo]))
    const juegos = new Map([...extrasTop, ...(await t.Juego.all())].map((j) => [j.id, j.nombre]))
    return {
      resenas: (await t.Resena.all())
        .sort((a, b) => b.id - a.id)
        .slice(0, 200)
        .map((r) => ({ id: r.id, juego: juegos.get(r.juegoId) ?? r.juegoId, correo: correos.get(r.usuarioId), recomienda: r.recomienda, texto: r.texto, oculta: r.oculta, creado: fecha(r.creado) })),
    }
  })

  admin('POST', '/resenas/:id', async ({ usuario, cuerpo, partes }) => {
    const resena = await t.Resena.first({ id: entero(partes[0], 1, 1e9, 'reseña') })
    exigir(resena, 'No existe esa reseña.', 404)
    await t.Resena.where({ id: resena.id }).updateFirst({ oculta: Boolean(cuerpo.oculta) })
    await historial(usuario, cuerpo.oculta ? 'reseña oculta' : 'reseña visible', `n.º ${resena.id}`)
    return {}
  })

  /* ── Reembolsos: se solicitan y los decide la tienda ── */

  ruta(
    'POST',
    '/reembolsos',
    async ({ usuario, cuerpo }) => {
      const lineaId = entero(cuerpo.lineaId, 1, 1e9, 'compra')
      const { pedidos, lineas, reembolsos } = await compras(usuario.id)
      const linea = lineas.find((l) => l.id === lineaId)
      exigir(linea, 'No encontramos esa compra.', 404)
      const pedido = pedidos.find((p) => p.id === linea.pedidoId)
      exigir(Date.now() - fecha(pedido.creado) < DIAS_REEMBOLSO * 86_400_000, `El plazo de ${DIAS_REEMBOLSO} días ya pasó.`)
      exigir(!reembolsos.some((r) => r.lineaId === lineaId), 'Ya pediste el reembolso de esa compra.', 409)
      // Parte proporcional del cupón del pedido.
      const importe = pedido.subtotal ? Math.round((linea.precio * pedido.total) / pedido.subtotal) : 0
      await t.Reembolso.create({ usuarioId: usuario.id, lineaId, nombre: linea.nombre, importe, motivo: texto(cuerpo.motivo, 300, 'motivo') }).catch(siRepetido())
      return {}
    },
    'cliente',
  )

  admin('GET', '/reembolsos', async () => {
    const correos = new Map((await t.Usuario.all()).map((u) => [u.id, u.correo]))
    return {
      reembolsos: (await t.Reembolso.all())
        .sort((a, b) => b.id - a.id)
        .slice(0, 200)
        .map((r) => ({ ...r, importe: r.importe / 100, correo: correos.get(r.usuarioId), creado: fecha(r.creado) })),
    }
  })

  admin('POST', '/reembolsos/:id', async ({ usuario, cuerpo, partes }) => {
    const reembolso = await t.Reembolso.first({ id: entero(partes[0], 1, 1e9, 'reembolso') })
    exigir(reembolso, 'No existe esa solicitud.', 404)
    exigir(reembolso.estado === 'pendiente', 'Esa solicitud ya está resuelta.')
    const aprobado = cuerpo.aprobar === true
    await t.Reembolso.where({ id: reembolso.id }).updateFirst({ estado: aprobado ? 'aprobado' : 'rechazado', resuelto: new Date() })
    const cliente = await t.Usuario.first({ id: reembolso.usuarioId })
    if (cliente) await correoReembolso(cliente, reembolso, aprobado)
    await historial(usuario, aprobado ? 'reembolso aprobado' : 'reembolso rechazado', `${reembolso.nombre}, ${cliente?.correo}`)
    return {}
  })

  ruta(
    'POST',
    '/preferencias',
    async ({ usuario, cuerpo }) => {
      await t.Usuario.where({ id: usuario.id }).updateFirst({ aceptaAvisos: Boolean(cuerpo.aceptaAvisos) })
      return {}
    },
    'cliente',
  )
}
