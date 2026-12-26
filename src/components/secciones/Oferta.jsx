// Única sección clara: bloque durazno con la imagen en arco que rompe el borde.
import { useEffect, useState } from 'react'
import SmartImage from '../ui/SmartImage.jsx'
import Boton from '../ui/Boton.jsx'
import BotonCompra from '../ui/BotonCompra.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { juegoPorId, oferta, precioFinal } from '../../data/juegos.js'
import { precio } from '../../config/marca.js'

// Termina en la fecha de la promoción; sin ella, el domingo a las 23:59.
export function finOferta() {
  if (oferta.fin) return new Date(oferta.fin)
  const fin = new Date()
  fin.setDate(fin.getDate() + ((7 - fin.getDay()) % 7))
  fin.setHours(23, 59, 59, 999)
  return fin
}

function restante() {
  const fin = finOferta()
  const segundos = Math.max(0, Math.floor((fin - Date.now()) / 1000))
  return {
    días: Math.floor(segundos / 86400),
    horas: Math.floor(segundos / 3600) % 24,
    min: Math.floor(segundos / 60) % 60,
    seg: segundos % 60,
  }
}

function CuentaAtras() {
  const [tiempo, setTiempo] = useState(restante)

  useEffect(() => {
    const reloj = setInterval(() => setTiempo(restante()), 1000)
    return () => clearInterval(reloj)
  }, [])

  return (
    <div role="timer" aria-label={`Quedan ${tiempo.días} días y ${tiempo.horas} horas`} className="flex w-full max-w-sm gap-1.5 sm:gap-3">
      {Object.entries(tiempo).map(([unidad, valor]) => (
        <div key={unidad} aria-hidden="true" className="min-w-0 flex-1 rounded-xl bg-noche pb-2 pt-4 text-center text-crema">
          <span className="block font-titulo text-2xl font-extrabold tabular-nums [perspective:200px] sm:text-3xl">
            <span key={valor} className="girar inline-block">
              {String(valor).padStart(2, '0')}
            </span>
          </span>
          <span className="text-sm text-humo">{unidad}</span>
        </div>
      ))}
    </div>
  )
}

export default function Oferta() {
  const { abrir } = useVentanas()
  const juego = juegoPorId(oferta.juegoId)
  const porciento = Math.round(oferta.descuento * 100)

  if (!juego || !porciento) return null // sin promociones activas

  return (
    <section id="oferta" className="sobre-claro mx-auto max-w-7xl px-5 py-28 sm:px-10">
      <div className="grid items-center gap-8 rounded-[2.5rem] bg-durazno px-6 text-noche sm:px-12 lg:grid-cols-[1.1fr_1fr]">
        <div data-aos="fade-right" className="flex min-w-0 flex-col items-start gap-6 pt-10 lg:py-16">
          <p className="font-semibold">Oferta de la semana (ejemplo)</p>
          <h2 className="text-[clamp(1.5rem,3.5vw,2.75rem)]">
            {juego.nombre}, {porciento}&nbsp;% menos hasta el {finOferta().toLocaleDateString('es', { day: 'numeric', month: 'long' })}
          </h2>
          <p className="max-w-md text-lg">{juego.frase}</p>
          <CuentaAtras />
          <p className="flex items-baseline gap-3">
            <span className="font-titulo text-4xl font-extrabold">{precio(precioFinal(juego))}</span>
            <s>{precio(juego.precio)}</s>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <BotonCompra id={juego.id} variante="oscuro" texto="Aprovechar la oferta" />
            <Boton
              variante="secundario"
              className="!border-noche/50 !bg-transparent !text-noche hover:!bg-noche/10"
              onClick={() => abrir('juego', { id: juego.id })}
            >
              Ver ficha
            </Boton>
          </div>
          <button type="button" onClick={() => abrir('oferta')} className="min-h-11 font-semibold underline underline-offset-4">
            Condiciones de la oferta
          </button>
        </div>

        <div data-aos="zoom-in-up" className="relative z-10 -mb-12 lg:-my-16">
          <button
            type="button"
            onClick={() => abrir('juego', { id: juego.id })}
            aria-label={`Ver ficha de ${juego.nombre}`}
            className="group relative mx-auto block aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-noche shadow-2xl shadow-black/50"
          >
            <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
              <SmartImage nombre={`juegos/${juego.id}`} alt="" />
            </span>
          </button>
          <svg viewBox="0 0 100 100" className="pointer-events-none absolute -left-2 bottom-8 size-28 sm:size-32 lg:-left-10" aria-hidden="true">
            <path
              className="origin-center animate-[spin_18s_linear_infinite]"
              fill="var(--color-coral)"
              d="M50 2 61 12 75 8 79 22 93 27 88 40 98 50 88 61 92 75 78 79 73 93 60 88 50 98 39 88 25 92 21 78 7 73 12 60 2 50 12 39 8 25 22 21 27 7 40 12Z"
            />
            <text x="50" y="59" textAnchor="middle" fontSize="24" fontWeight="800" fill="var(--color-noche)" fontFamily="var(--font-titulo)">
              -{porciento}%
            </text>
          </svg>
        </div>
      </div>
    </section>
  )
}
