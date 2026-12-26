import Boton from '../ui/Boton.jsx'
import Icono from '../ui/Icono.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { enlaces } from '../../data/navegacion.js'

export default function VentanaMenu() {
  const { irA, abrir } = useVentanas()

  return (
    <nav aria-label="Secciones" className="flex flex-col gap-1">
      {enlaces.map((enlace) => (
        <button
          key={enlace.id}
          type="button"
          onClick={() => irA(enlace.id)}
          className="anima flex min-h-14 items-center justify-between rounded-xl px-3 font-titulo text-2xl font-extrabold transition-[background-color,box-shadow,padding] hover:bg-pizarra-alta hover:pl-5 hover:text-cielo hover:shadow-[inset_3px_0_0_var(--color-cielo)]"
        >
          {enlace.nombre}
          <Icono nombre="flecha" className="size-5 text-azul" />
        </button>
      ))}
      <Boton className="mt-3" variante="secundario" icono="biblioteca" onClick={() => irA('biblioteca')}>
        Mi biblioteca
      </Boton>
      <Boton className="mt-2" icono="persona" onClick={() => abrir('acceso')}>
        Mi cuenta
      </Boton>
    </nav>
  )
}
