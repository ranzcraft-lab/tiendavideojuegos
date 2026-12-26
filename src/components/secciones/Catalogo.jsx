// Mosaico asimétrico con filtros e inclinación 3D.
import { useEffect, useState } from 'react'
import AOS from 'aos'
import SmartImage from '../ui/SmartImage.jsx'
import Icono from '../ui/Icono.jsx'
import Titulo from '../ui/Titulo.jsx'
import useMovimientoReducido from '../../hooks/useMovimientoReducido.js'
import { useVentanas } from '../../context/ventanas.js'
import { useCarrito } from '../../context/carrito.js'
import { juegos, precioFinal } from '../../data/juegos.js'
import { generos, nombreGenero } from '../../data/generos.js'
import { precio } from '../../config/marca.js'

const filtros = [{ id: 'todos', nombre: 'Todos' }, ...generos]

// El primero es grande y el sexto ancho: así el mosaico queda desigual.
const hueco = (i) => (i === 0 ? 'col-span-2 lg:row-span-2' : i === 5 ? 'col-span-2' : '')

function Tarjeta({ juego, grande }) {
  const { abrir } = useVentanas()
  const { bolsa, biblioteca, anadir } = useCarrito()
  const reducido = useMovimientoReducido()
  const tengo = biblioteca.includes(juego.id)
  const enBolsa = bolsa.includes(juego.id)

  const inclinar = (e) => {
    if (reducido || e.pointerType !== 'mouse') return
    const caja = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - caja.left) / caja.width - 0.5
    const y = (e.clientY - caja.top) / caja.height - 0.5
    e.currentTarget.style.setProperty('--ry', `${x * 8}deg`)
    e.currentTarget.style.setProperty('--rx', `${-y * 8}deg`)
  }

  const enderezar = (e) => {
    e.currentTarget.style.setProperty('--ry', '0deg')
    e.currentTarget.style.setProperty('--rx', '0deg')
  }

  return (
    <article
      onPointerMove={inclinar}
      onPointerLeave={enderezar}
      className={`group relative h-full overflow-hidden rounded-2xl bg-ciruela transition-transform duration-200 [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] `}
    >
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
        <SmartImage nombre={`juegos/${juego.id}`} alt="" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(20_8_13/0.97),rgb(20_8_13/0.55)_38%,transparent_65%)]" />
      <button
        type="button"
        onClick={() => abrir('juego', { id: juego.id })}
        aria-label={`Ver ficha de ${juego.nombre}`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:-outline-offset-4"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-3 sm:p-5">
        <h3 className={grande ? 'text-2xl sm:text-4xl' : 'text-lg sm:text-xl'}>{juego.nombre}</h3>
        <p className="truncate text-sm text-humo">{juego.generos.map(nombreGenero).join(' · ')}</p>
        <div className="mt-2 flex items-center justify-between gap-2 transition-[opacity,translate] duration-300 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
          <span className="font-titulo text-lg font-extrabold text-durazno">{precio(precioFinal(juego))}</span>
          {tengo ? (
            <span className="text-sm font-semibold text-hielo">Lo tienes</span>
          ) : (
            <button
              type="button"
              onClick={() => {
                anadir(juego.id)
                abrir('carrito')
              }}
              aria-label={enBolsa ? `${juego.nombre} ya está en el carrito` : `Añadir ${juego.nombre} al carrito`}
              className="anima pointer-events-auto grid size-11 shrink-0 place-items-center rounded-xl bg-coral text-noche transition-colors hover:bg-durazno"
            >
              <Icono nombre={enBolsa ? 'check' : 'bolsa'} className="size-5" />
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Catalogo() {
  const [filtro, setFiltro] = useState('todos')
  const lista = filtro === 'todos' ? juegos : juegos.filter((j) => j.generos.includes(filtro))

  // Al filtrar cambia la altura de la página: AOS vuelve a medir.
  useEffect(() => {
    AOS.refresh()
  }, [filtro])

  return (
    <section id="catalogo" className="bg-ciruela/45 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Titulo>{juegos.length === 8 ? 'Ocho' : 'Nuestros'} mundos para empezar</Titulo>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por género">
            {filtros.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filtro === f.id}
                onClick={() => setFiltro(f.id)}
                className="min-h-11 rounded-xl border border-crema/20 px-4 transition-colors hover:border-crema aria-pressed:border-coral aria-pressed:bg-coral aria-pressed:font-semibold aria-pressed:text-noche"
              >
                {f.nombre}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" role="status">
          {lista.length} {lista.length === 1 ? 'juego' : 'juegos'}
        </p>
        <ul className="grid auto-rows-[17rem] grid-cols-2 gap-3 sm:auto-rows-[20rem] sm:gap-4 lg:grid-cols-4">
          {lista.map((juego, i) => (
            <li key={juego.id} className={hueco(i)}>
              <div data-aos="fade-up" data-aos-delay={(i % 4) * 80} className="h-full">
                <Tarjeta juego={juego} grande={i === 0} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
