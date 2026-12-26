// Capturas de Steam: una grande y la tira de miniaturas.
import { useState } from 'react'

const miniatura = (url) => url.replace('.1920x1080.', '.600x338.')

export default function Galeria({ capturas, nombre }) {
  const [actual, setActual] = useState(0)

  return (
    <div className="flex flex-col gap-2">
      <img src={capturas[actual]} alt={`Captura ${actual + 1} de ${capturas.length} de ${nombre}`} className="aspect-video w-full rounded-xl bg-noche object-cover" />
      <div className="flex gap-2 overflow-x-auto pb-1">
        {capturas.map((url, i) => (
          <button
            key={url}
            type="button"
            aria-label={`Ver captura ${i + 1}`}
            aria-pressed={actual === i}
            onClick={() => setActual(i)}
            className="w-24 shrink-0 overflow-hidden rounded-lg border-2 border-transparent opacity-60 transition-opacity hover:opacity-100 aria-pressed:border-coral aria-pressed:opacity-100"
          >
            <img src={miniatura(url)} alt="" loading="lazy" className="aspect-video w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
