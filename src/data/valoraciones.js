// Valoraciones, capturas y tráileres de Steam (son de Steam, no de clientes de Umbral).
import { valoraciones, medios, fechaSteam } from './steam.js'

export { fechaSteam }

export const mediosDe = (juego) => (juego.appid ? medios[juego.appid] : undefined)

export function valoracion(juego) {
  const dato = juego.appid ? valoraciones[juego.appid] : undefined
  if (!dato) return null
  const [pct, total] = dato
  const nota =
    pct >= 95 && total >= 500
      ? 'Extremadamente positivas'
      : pct >= 80
        ? 'Muy positivas'
        : pct >= 70
          ? 'Mayormente positivas'
          : pct >= 40
            ? 'Variadas'
            : 'Mayormente negativas'
  return { pct, total, nota }
}
