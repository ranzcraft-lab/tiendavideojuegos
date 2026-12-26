import SmartImage from '../ui/SmartImage.jsx'
import Boton from '../ui/Boton.jsx'
import Icono from '../ui/Icono.jsx'
import { useCarrito } from '../../context/carrito.js'
import { useVentanas } from '../../context/ventanas.js'
import { juegoPorId, precioFinal } from '../../data/juegos.js'
import { precio } from '../../config/marca.js'

export default function VentanaCarrito() {
  const { bolsa, quitar } = useCarrito()
  const { abrir, cerrar } = useVentanas()
  const lista = bolsa.map(juegoPorId).filter(Boolean)
  const total = lista.reduce((suma, juego) => suma + precioFinal(juego), 0)

  if (lista.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 text-center">
        <Icono nombre="bolsa" className="size-14 text-azul" />
        <p className="max-w-xs text-niebla">Tu carrito está vacío. Elige un juego y aparecerá aquí.</p>
        <Boton onClick={cerrar}>Seguir mirando</Boton>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-2">
        {lista.map((juego) => (
          <li key={juego.id} className="flex items-center gap-3 rounded-xl bg-noche/50 p-2">
            <button
              type="button"
              onClick={() => abrir('juego', { id: juego.id })}
              className="group flex min-w-0 flex-1 items-center gap-3 text-left"
            >
              <span className="h-20 w-16 shrink-0 overflow-hidden rounded-lg transition-transform group-hover:scale-105">
                <SmartImage nombre={`juegos/${juego.id}`} alt="" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold group-hover:text-cielo">{juego.nombre}</span>
                <span className="text-niebla">{precio(precioFinal(juego))}</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => quitar(juego.id)}
              aria-label={`Quitar ${juego.nombre}`}
              className="anima btn btn-icono grid size-11 place-items-center"
            >
              <Icono nombre="basura" className="size-5" />
            </button>
          </li>
        ))}
      </ul>
      <p className="flex items-baseline justify-between border-t border-nieve/10 pt-4">
        <span className="text-niebla">Total</span>
        <span className="font-titulo text-3xl font-extrabold">{precio(total)}</span>
      </p>
      <Boton variante="comprar" icono="flecha" onClick={() => abrir('compra')}>
        Continuar al pago
      </Boton>
    </div>
  )
}
