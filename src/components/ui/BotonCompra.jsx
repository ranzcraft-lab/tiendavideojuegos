import Boton from './Boton.jsx'
import { useCarrito } from '../../context/carrito.js'
import { useVentanas } from '../../context/ventanas.js'
import { juegoPorId } from '../../data/juegos.js'

// Añade a la bolsa y abre el carrito; si ya está, lo dice.
export default function BotonCompra({ id, variante = 'principal', texto = 'Añadir al carrito', className = '' }) {
  const { bolsa, biblioteca, anadir } = useCarrito()
  const { abrir } = useVentanas()

  if (biblioteca.includes(id)) {
    return (
      <span
        className={`inline-flex min-h-12 items-center gap-2 px-2 font-semibold ${variante === 'oscuro' ? 'text-noche' : 'text-hielo'} ${className}`}
      >
        En tu biblioteca
      </span>
    )
  }

  if (juegoPorId(id)?.visible === false) return <span className={`inline-flex min-h-12 items-center px-2 text-humo ${className}`}>No disponible</span>

  const enBolsa = bolsa.includes(id)

  return (
    <Boton
      variante={variante}
      icono={enBolsa ? 'check' : 'bolsa'}
      className={className}
      onClick={() => {
        anadir(id)
        abrir('carrito')
      }}
    >
      {enBolsa ? 'Ver carrito' : texto}
    </Boton>
  )
}
