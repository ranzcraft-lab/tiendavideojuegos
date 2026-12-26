import SmartImage from './SmartImage.jsx'
import Icono from './Icono.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { etiquetaPrecio } from '../../data/juegos.js'
import { nombreGenero } from '../../data/generos.js'

// Fila de juego dentro de una ventana: al pulsarla se abre su ficha.
export default function FilaJuego({ juego }) {
  const { abrir } = useVentanas()

  return (
    <button
      type="button"
      onClick={() => abrir('juego', { id: juego.id })}
      className="anima flex w-full items-center gap-3 rounded-xl p-2 text-left transition-[background-color,box-shadow,padding] hover:bg-pizarra-alta hover:pl-3 hover:shadow-[inset_3px_0_0_var(--color-cielo)]"
    >
      <span className="h-16 w-12 shrink-0 overflow-hidden rounded-lg">
        <SmartImage nombre={`juegos/${juego.id}`} alt="" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{juego.nombre}</span>
        <span className="text-sm text-niebla">{juego.generos.map(nombreGenero).join(' · ')}</span>
      </span>
      <span className="text-cielo">{etiquetaPrecio(juego)}</span>
      <Icono nombre="derecha" className="size-4 text-niebla" />
    </button>
  )
}
