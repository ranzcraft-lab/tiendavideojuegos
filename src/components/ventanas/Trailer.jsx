// Tráiler de Steam. Viene en HLS: se reproduce con hls.js (se carga solo al abrir la pestaña).
import { useEffect, useRef, useState } from 'react'

export default function Trailer({ video, cartel, nombre }) {
  const nodo = useRef(null)
  const [fallo, setFallo] = useState(false)

  useEffect(() => {
    let reproductor
    let cerrado = false
    import('hls.js/light')
      .then(({ default: Hls }) => {
        if (cerrado) return
        if (!Hls.isSupported()) {
          nodo.current.src = video
          return
        }
        reproductor = new Hls({ maxBufferLength: 20, capLevelToPlayerSize: true })
        reproductor.on(Hls.Events.ERROR, (_, datos) => datos.fatal && setFallo(true))
        reproductor.loadSource(video)
        reproductor.attachMedia(nodo.current)
      })
      .catch(() => setFallo(true))
    return () => {
      cerrado = true
      reproductor?.destroy()
    }
  }, [video])

  if (fallo) return <p className="rounded-xl border border-nieve/15 p-4 text-niebla">El tráiler no se pudo cargar. Está en la página del juego en Steam.</p>

  return <video ref={nodo} controls playsInline preload="none" poster={cartel ?? undefined} aria-label={`Tráiler de ${nombre}`} className="aspect-video w-full rounded-xl bg-noche" />
}
