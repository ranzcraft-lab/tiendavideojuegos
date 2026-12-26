import { valoracion, fechaSteam } from '../../data/valoraciones.js'

export default function Valoracion({ juego }) {
  const v = valoracion(juego)
  if (!v) return null

  return (
    <p className="text-sm text-humo" title={`Consultado el ${fechaSteam}`}>
      En Steam: <strong className={v.pct >= 70 ? 'text-hielo' : 'text-durazno'}>{v.nota}</strong> · {v.pct} % de {v.total.toLocaleString('es')} reseñas
    </p>
  )
}
