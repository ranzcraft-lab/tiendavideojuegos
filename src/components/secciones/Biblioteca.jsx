// Panel tipo aplicación: menú lateral y lista con descargas simuladas.
import { useState } from 'react'
import SmartImage from '../ui/SmartImage.jsx'
import Icono from '../ui/Icono.jsx'
import Titulo from '../ui/Titulo.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { useCarrito } from '../../context/carrito.js'
import { juegoPorId } from '../../data/juegos.js'
import { nombreGenero } from '../../data/generos.js'

const vistas = [
  { id: 'todos', nombre: 'Todos', icono: 'biblioteca', entra: () => true },
  { id: 'instalados', nombre: 'Instalados', icono: 'check', entra: (p) => p === 100 },
  { id: 'descargando', nombre: 'Descargando', icono: 'descarga', entra: (p) => p !== undefined && p < 100 },
]

function Accion({ juego, progreso }) {
  const { descargar } = useCarrito()
  const { abrir } = useVentanas()

  if (progreso === 100) {
    return (
      <button
        type="button"
        onClick={() => abrir('instalado', { id: juego.id })}
        className="anima flex min-h-11 items-center gap-2 rounded-xl bg-hielo px-4 font-semibold text-noche"
      >
        <Icono nombre="play" className="size-4" />
        Jugar
      </button>
    )
  }

  if (progreso !== undefined) {
    return (
      <div className="w-28 text-right sm:w-40">
        <span className="text-sm tabular-nums text-humo">{progreso} %</span>
        <div
          role="progressbar"
          aria-label={`Descargando ${juego.nombre}`}
          aria-valuenow={progreso}
          aria-valuemin="0"
          aria-valuemax="100"
          className="h-2 overflow-hidden rounded-full bg-crema/10"
        >
          <div className="h-full origin-left bg-coral transition-transform duration-200" style={{ transform: `scaleX(${progreso / 100})` }} />
        </div>
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => descargar(juego.id)}
      aria-label={`Descargar ${juego.nombre}`}
      className="anima grid size-11 place-items-center rounded-xl border border-coral text-coral transition-colors hover:bg-coral hover:text-noche"
    >
      <Icono nombre="descarga" className="size-5" />
    </button>
  )
}

export default function Biblioteca() {
  const [vista, setVista] = useState('todos')
  const { biblioteca, descargas } = useCarrito()
  const { abrir, irA } = useVentanas()
  const filtro = vistas.find((v) => v.id === vista)
  const lista = biblioteca.filter((id) => filtro.entra(descargas[id])).map(juegoPorId)

  return (
    <section id="biblioteca" className="mx-auto max-w-6xl px-5 py-20 sm:px-10 md:py-28">
      <Titulo className="mb-10" sub="Todo lo que compras, en un solo lugar. Pruébalo: descarga uno.">
        Tu biblioteca
      </Titulo>

      <div data-aos="fade-up" data-aos-delay="100">
        <div className="grid overflow-hidden rounded-[2rem] border border-crema/10 bg-ciruela md:grid-cols-[14rem_1fr]">
          <nav aria-label="Biblioteca" className="flex flex-wrap gap-1 border-crema/10 p-3 max-md:border-b md:flex-col md:flex-nowrap md:border-r md:p-4">
            {vistas.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={vista === v.id}
                onClick={() => setVista(v.id)}
                className="anima flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3 transition-colors hover:bg-crema/8 aria-pressed:bg-ciruela-alta aria-pressed:text-durazno"
              >
                <Icono nombre={v.icono} className="size-5" />
                {v.nombre}
              </button>
            ))}
            <button
              type="button"
              onClick={() => irA('catalogo')}
              className="anima flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3 text-humo hover:text-crema md:mt-auto"
            >
              <Icono nombre="mas" className="size-5" />
              Añadir juegos
            </button>
          </nav>

          <ul className="min-h-80 p-3 md:p-4">
            {lista.length === 0 && (
              <li className="grid h-64 place-content-center gap-3 text-center text-humo">
                <p>No hay juegos en esta vista.</p>
                <button type="button" onClick={() => setVista('todos')} className="min-h-11 text-durazno underline">
                  Ver todos
                </button>
              </li>
            )}
            {lista.map((juego) => (
              <li key={juego.id} className="flex items-center gap-3 border-b border-crema/8 py-3 last:border-0">
                <button type="button" onClick={() => abrir('instalado', { id: juego.id })} className="group flex min-w-0 flex-1 items-center gap-4 text-left">
                  <span className="size-16 shrink-0 overflow-hidden rounded-xl">
                    <SmartImage nombre={`juegos/${juego.id}`} alt="" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold group-hover:text-durazno">{juego.nombre}</span>
                    <span className="flex flex-wrap gap-1">
                      {juego.generos.map((g) => (
                        <span key={g} className="rounded-md bg-crema/8 px-2 text-sm text-humo">
                          {nombreGenero(g)}
                        </span>
                      ))}
                    </span>
                  </span>
                </button>
                <Accion juego={juego} progreso={descargas[juego.id]} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
