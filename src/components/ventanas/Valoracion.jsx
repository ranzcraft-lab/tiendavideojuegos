import { valoracion, fechaSteam } from '../../data/valoraciones.js'

export default function Valoracion({ juego }) {
  const v = valoracion(juego)
  if (!v) return null

  return (
    <p className="text-sm text-niebla" title={`Consultado el ${fechaSteam}`}>
      En Steam: <strong className={v.pct >= 70 ? 'text-lima' : 'text-cielo'}>{v.nota}</strong> · {v.pct} % de {v.total.toLocaleString('es')} reseñas
    </p>
  )
}
