import { marca } from '../../config/marca.js'
import simbolo from '../../assets/imagenes/logo/logo.png'

// El agujero negro de Umbral, que se ensancha al pasar el mouse.
export default function Logo({ className = '' }) {
  return (
    <span className={`group inline-flex items-center gap-2 ${className}`}>
      <img src={simbolo} alt="" width="62" height="32" className="h-6 w-auto transition-[scale] duration-500 group-hover:scale-115 sm:h-8" />
      <span className="font-titulo text-lg font-extrabold tracking-tight sm:text-xl">{marca.nombre}</span>
    </span>
  )
}
