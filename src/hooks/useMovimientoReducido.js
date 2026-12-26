import { useSyncExternalStore } from 'react'

const consulta = '(prefers-reduced-motion: reduce)'

const suscribir = (avisar) => {
  const media = window.matchMedia(consulta)
  media.addEventListener('change', avisar)
  return () => media.removeEventListener('change', avisar)
}

export default function useMovimientoReducido() {
  return useSyncExternalStore(suscribir, () => window.matchMedia(consulta).matches)
}
