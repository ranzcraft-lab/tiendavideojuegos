import { useEffect, useState } from 'react'
import Logo from '../ui/Logo.jsx'
import Icono from '../ui/Icono.jsx'
import { useCarrito } from '../../context/carrito.js'
import { useVentanas } from '../../context/ventanas.js'
import { enlaces } from '../../data/navegacion.js'

const botonIcono = 'anima group relative grid size-11 place-items-center rounded-xl bg-coral text-white transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-[#c9301f] focus-visible:-translate-y-0.5 focus-visible:bg-[#c9301f]'

export default function Navegacion() {
  const [bajado, setBajado] = useState(false)
  const { bolsa } = useCarrito()
  const { abrir, irA } = useVentanas()

  useEffect(() => {
    const revisar = () => setBajado(window.scrollY > 40)
    revisar()
    window.addEventListener('scroll', revisar, { passive: true })
    return () => window.removeEventListener('scroll', revisar)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,padding,border-color] duration-300 ${
        bajado ? 'border-b border-crema/10 bg-noche/90 py-1 backdrop-blur-md' : 'border-b border-transparent py-3'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 sm:px-6 lg:px-10">
        <button type="button" onClick={() => irA('contenido')} aria-label="Ir al inicio" className="min-h-11">
          <Logo />
        </button>

        <nav aria-label="Principal" className="mx-auto hidden xl:block">
          <ul className="flex gap-2">
            {enlaces.map((enlace) => (
              <li key={enlace.id}>
                <a
                  href={`#${enlace.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    irA(enlace.id)
                  }}
                  className="block rounded-xl bg-coral px-3 py-2 font-bold text-white transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-[#c9301f] focus-visible:-translate-y-0.5 focus-visible:bg-[#c9301f]"
                >
                  {enlace.nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <button type="button" className={botonIcono} aria-label="Buscar" onClick={() => abrir('busqueda')}>
            <Icono nombre="lupa" />
          </button>
          <button type="button" className={botonIcono} aria-label={`Carrito, ${bolsa.length} ${bolsa.length === 1 ? 'juego' : 'juegos'}`} onClick={() => abrir('carrito')}>
            <Icono nombre="bolsa" />
            {bolsa.length > 0 && (
              <span key={bolsa.length} className="absolute right-0.5 top-0.5 grid size-5 place-items-center rounded-full bg-noche text-xs font-bold text-crema">
                {bolsa.length}
              </span>
            )}
          </button>
          <button type="button" className={`${botonIcono} max-sm:hidden`} aria-label="Mi biblioteca" onClick={() => irA('biblioteca')}>
            <Icono nombre="biblioteca" />
          </button>
          <button type="button" className={`${botonIcono} max-sm:hidden`} aria-label="Mi cuenta" onClick={() => abrir('acceso')}>
            <Icono nombre="persona" />
          </button>
          <button type="button" className={`${botonIcono} xl:hidden`} aria-label="Abrir menú" onClick={() => abrir('menu')}>
            <Icono nombre="menu" />
          </button>
        </div>
      </div>
    </header>
  )
}
