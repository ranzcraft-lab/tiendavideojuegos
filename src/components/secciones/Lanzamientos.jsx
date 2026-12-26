// Línea de tiempo horizontal que se arrastra; el trazo se dibuja al avanzar.
import { useCallback, useEffect, useRef, useState } from 'react'
import SmartImage from '../ui/SmartImage.jsx'
import Icono from '../ui/Icono.jsx'
import Titulo from '../ui/Titulo.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { useCarrito } from '../../context/carrito.js'
import { lanzamientos, fechaCorta } from '../../data/lanzamientos.js'

const flecha = 'anima grid size-12 place-items-center rounded-xl border border-crema/25 transition-colors hover:border-coral hover:bg-coral hover:text-noche'

export default function Lanzamientos() {
  const pista = useRef(null)
  const arrastre = useRef(null)
  const [avance, setAvance] = useState(0)
  const { abrir } = useVentanas()
  const { avisos } = useCarrito()

  const medir = useCallback(() => {
    const el = pista.current
    setAvance(Math.min(1, (el.scrollLeft + el.clientWidth) / el.scrollWidth))
  }, [])

  useEffect(() => {
    const observador = new ResizeObserver(medir)
    observador.observe(pista.current)
    return () => observador.disconnect()
  }, [medir])

  const mover = (sentido) => pista.current.scrollBy({ left: sentido * 420, behavior: 'smooth' })

  return (
    <section id="lanzamientos" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Titulo sub="Arrastra la línea para ver qué viene.">Próximos lanzamientos</Titulo>
          <div className="flex gap-2">
            <button type="button" className={flecha} aria-label="Ver anteriores" onClick={() => mover(-1)}>
              <Icono nombre="izquierda" className="size-5" />
            </button>
            <button type="button" className={flecha} aria-label="Ver siguientes" onClick={() => mover(1)}>
              <Icono nombre="derecha" className="size-5" />
            </button>
          </div>
        </div>

        <div data-aos="fade-left">
          <div
            ref={pista}
            onScroll={medir}
            onPointerDown={(e) => {
              arrastre.current = e.pointerType === 'mouse' ? { x: e.clientX, desde: pista.current.scrollLeft, movido: false } : null
            }}
            onPointerMove={(e) => {
              const a = arrastre.current
              if (!a || e.buttons !== 1) return
              const distancia = e.clientX - a.x
              if (Math.abs(distancia) > 6) a.movido = true
              if (a.movido) pista.current.scrollLeft = a.desde - distancia
            }}
            onClickCapture={(e) => {
              // Si se estaba arrastrando, el clic no abre nada.
              if (arrastre.current?.movido) e.stopPropagation()
              arrastre.current = null
            }}
            className="cursor-grab select-none overflow-x-auto pb-4 active:cursor-grabbing [scrollbar-width:thin] [scrollbar-color:var(--color-ciruela-alta)_transparent]"
          >
            <ol className="relative flex w-max gap-6 px-1 pt-1">
              <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute inset-x-0 top-1 h-10 w-full" aria-hidden="true">
                <path d="M0 26 Q125 4 250 26 T500 26 T750 26 T1000 26" fill="none" stroke="var(--color-ciruela-alta)" strokeWidth="3" />
                <path
                  d="M0 26 Q125 4 250 26 T500 26 T750 26 T1000 26"
                  pathLength="1"
                  fill="none"
                  stroke="var(--color-coral)"
                  strokeWidth="3"
                  strokeDasharray="1"
                  strokeDashoffset={1 - avance}
                  className="transition-[stroke-dashoffset] duration-500"
                />
              </svg>
              {lanzamientos.map((juego, i) => {
                const encendido = (i + 0.5) / lanzamientos.length <= avance
                return (
                  <li key={juego.id} className="relative w-[min(78vw,25rem)]">
                    <div className="mb-4 flex items-center gap-3">
                      <svg viewBox="0 0 32 40" className="h-10 w-8" aria-hidden="true">
                        <path
                          d="M3 39V16a13 13 0 0 1 26 0v23"
                          fill={encendido ? 'var(--color-coral)' : 'var(--color-ciruela)'}
                          stroke={encendido ? 'var(--color-durazno)' : 'var(--color-ciruela-alta)'}
                          strokeWidth="3"
                          className="transition-[fill,stroke] duration-500"
                        />
                      </svg>
                      <time dateTime={juego.fecha} className="rounded bg-noche px-2 font-titulo text-lg font-extrabold">
                        {fechaCorta(juego.fecha)}
                      </time>
                    </div>
                    <button type="button" onClick={() => abrir('lanzamiento', { id: juego.id })} className="group anima block w-full text-left">
                      <span className="block aspect-[16/10] overflow-hidden rounded-2xl">
                        <span className="block h-full transition-transform duration-700 group-hover:scale-110">
                          <SmartImage nombre={`lanzamientos/${juego.id}`} alt="" forma="paisaje" />
                        </span>
                      </span>
                      <span className="mt-3 block font-titulo text-2xl font-extrabold">{juego.nombre}</span>
                      <span className="block text-humo">{juego.genero}</span>
                      <span className={`mt-2 inline-flex items-center gap-2 font-semibold ${avisos.includes(juego.id) ? 'text-hielo' : 'text-durazno'}`}>
                        {avisos.includes(juego.id) ? 'Aviso activado' : 'Avísame'}
                        <Icono nombre={avisos.includes(juego.id) ? 'check' : 'flecha'} className="size-4" />
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
