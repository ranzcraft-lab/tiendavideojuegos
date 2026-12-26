// Qué juegos tiene cada cuenta: sus compras, sin los regalados ni los reembolsados.
import { t } from './bd.mjs'

export async function compras(usuarioId) {
  const pedidos = await t.Pedido.where({ usuarioId }).all()
  const ids = new Set(pedidos.map((p) => p.id))
  const lineas = (await t.Linea.all()).filter((l) => ids.has(l.pedidoId))
  const reembolsos = await t.Reembolso.where({ usuarioId }).all()
  const devueltas = new Set(reembolsos.filter((r) => r.estado === 'aprobado').map((r) => r.lineaId))
  return { pedidos, lineas, reembolsos, propias: lineas.filter((l) => !l.regaloPara && !devueltas.has(l.id)) }
}
