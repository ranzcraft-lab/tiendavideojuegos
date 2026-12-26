// Muestra el arte de Steam o tu imagen de src/assets/imagenes/; si falta o no carga, una provisional.
import { useState } from 'react'
import ArteProvisional from './ArteProvisional.jsx'
import { arteSteam } from '../../data/arteSteam.js'

const archivos = import.meta.glob('../../assets/imagenes/**/*.{webp,png,jpg,jpeg,WEBP,PNG,JPG,JPEG}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const preferencia = ['webp', 'png', 'jpg', 'jpeg']
const rango = (ruta) => preferencia.indexOf(ruta.split('.').pop().toLowerCase())

const imagenes = {}
Object.keys(archivos)
  .sort((a, b) => rango(a) - rango(b))
  .forEach((ruta) => {
    const nombre = ruta.split('/imagenes/')[1].replace(/\.[^.]+$/, '').toLowerCase()
    imagenes[nombre] ??= archivos[ruta]
  })

const origen = (nombre) => arteSteam[nombre] ?? imagenes[nombre]

export const existeImagen = (nombre) => Boolean(origen(nombre))

export default function SmartImage({ nombre, alt, forma, etiqueta, foco, perezosa = true, className = '' }) {
  const src = origen(nombre)
  const [fallida, setFallida] = useState(null) // sin conexión o enlace roto

  if (src && fallida !== src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={perezosa ? 'lazy' : 'eager'}
        referrerPolicy="no-referrer"
        draggable="false"
        onError={() => setFallida(src)}
        className={`h-full w-full object-cover ${className}`}
        style={{ objectPosition: foco }}
      />
    )
  }

  return (
    <div className={`relative h-full w-full ${className}`} role={alt ? 'img' : undefined} aria-label={alt || undefined}>
      <ArteProvisional semilla={nombre} forma={forma} className="h-full w-full" />
      {etiqueta && (
        <span className={`absolute rounded bg-noche/75 px-2 py-0.5 text-xs text-niebla ${etiqueta}`}>
          Provisional: {nombre}
        </span>
      )}
    </div>
  )
}
