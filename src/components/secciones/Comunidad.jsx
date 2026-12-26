// Agenda en filas grandes; en escritorio la imagen del evento sigue al cursor.
import { useRef, useState } from 'react'
import SmartImage from '../ui/SmartImage.jsx'
import Icono from '../ui/Icono.jsx'
import Titulo from '../ui/Titulo.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { useCarrito } from '../../context/carrito.js'
import { eventos, partesFecha } from '../../data/eventos.js'

export default function Comunidad() {
  const lista = useRef(null)
  const flotante = useRef(null)
  const [encima, setEncima] = useState(null)
  const { abrir } = useVentanas()
  const { inscritos } = useCarrito()

  const seguir = (e) => {
    if (e.pointerType !== 'mouse') return
    const caja = lista.current.getBoundingClientRect()
    flotante.current.style.translate = `${e.clientX - caja.left + 24}px ${e.clientY - caja.top - 110}px`
  }

  return (
    <section id="comunidad" className="bg-pizarra/45 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <Titulo className="mb-10" sub="Eventos de ejemplo para jugar en compañía.">
          Quedamos para jugar
        </Titulo>

        <div ref={lista} className="relative" onPointerMove={seguir} onPointerLeave={() => setEncima(null)}>
          <ul>
            {eventos.map((evento, i) => {
              const fecha = partesFecha(evento.cuando)
              const apuntado = inscritos.includes(evento.id)
              return (
                <li key={evento.id} data-aos="fade-up" data-aos-delay={i * 80} className="border-t border-nieve/15 last:border-b">
                  <button
                    type="button"
                    onClick={() => abrir('evento', { id: evento.id })}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setEncima(evento.id)}
                    className="anima group flex w-full items-center gap-4 py-6 text-left transition-[padding,background-color] duration-300 hover:bg-noche/50 hover:px-4 hover:shadow-[inset_3px_0_0_var(--color-cielo)] sm:gap-8"
                  >
                    <span className="w-16 shrink-0 text-center sm:w-24">
                      <span className="block font-titulo text-4xl font-extrabold text-azul sm:text-5xl">{fecha.dia}</span>
                      <span className="text-niebla">{fecha.mes}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-titulo text-xl font-extrabold sm:text-3xl">{evento.nombre}</span>
                      <span className="text-niebla">{evento.lugar}</span>
                      {apuntado && <span className="ml-3 font-semibold text-lima">Ya tienes tu plaza</span>}
                    </span>
                    <span className="hidden size-16 shrink-0 overflow-hidden rounded-xl sm:block lg:hidden">
                      <SmartImage nombre={`comunidad/${evento.id}`} alt="" forma="paisaje" />
                    </span>
                    <Icono nombre={apuntado ? 'check' : 'flecha'} className="size-7 text-cielo" />
                  </button>
                </li>
              )
            })}
          </ul>

          <div ref={flotante} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden transition-[translate] duration-300 ease-out lg:block">
            <div
              className={`relative aspect-[4/3] w-64 overflow-hidden rounded-2xl shadow-2xl shadow-black/60 transition-[opacity,scale,rotate] duration-300 ${
                encima ? 'rotate-3 scale-100 opacity-100' : 'scale-75 opacity-0'
              }`}
            >
              {eventos.map((evento) => (
                <div key={evento.id} className={`absolute inset-0 ${encima === evento.id ? '' : 'opacity-0'}`}>
                  <SmartImage nombre={`comunidad/${evento.id}`} alt="" forma="paisaje" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
