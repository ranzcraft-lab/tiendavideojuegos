// Tres paradas unidas por un único trazo, sin tarjetas.
import Icono from '../ui/Icono.jsx'
import Titulo from '../ui/Titulo.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { pasos } from '../../data/contenido.js'

// Altura de cada parada, en el mismo sistema que el dibujo (0 a 200).
const alturas = ['lg:mt-[1.5rem]', 'lg:mt-[6.5rem]', 'lg:mt-[1.5rem]']

export default function ComoFunciona() {
  const { abrir } = useVentanas()

  return (
    <section id="como-funciona" className="bg-ciruela/45 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <Titulo className="mb-12 text-center [&>p]:mx-auto" sub="Tres pasos entre tú y la primera partida.">
          Cómo funciona
        </Titulo>

        <div data-aos="trazo" className="relative">
          <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-[200px] w-full lg:block" aria-hidden="true">
            <path
              className="trazo"
              pathLength="1"
              d="M0 140 C80 140 110 60 200 60 C340 60 440 140 600 140 C760 140 860 60 1000 60 C1090 60 1130 120 1200 120"
              fill="none"
              stroke="var(--color-coral)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span aria-hidden="true" className="absolute bottom-10 left-9 top-4 w-0.5 bg-coral/60 lg:hidden" />

          <ol className="relative grid gap-10 lg:grid-cols-3 lg:gap-6">
            {pasos.map((paso, i) => (
              <li key={paso.id} className={alturas[i]}>
                <button
                  type="button"
                  onClick={() => abrir('paso', { id: paso.id })}
                  className="anima group flex w-full items-start gap-5 text-left lg:flex-col lg:items-center lg:text-center"
                >
                  <span className="relative grid size-[4.5rem] shrink-0 place-items-center rounded-2xl border-2 border-coral bg-noche text-durazno transition-[background-color,color,translate] duration-300 group-hover:-translate-y-1 group-hover:bg-coral group-hover:text-noche">
                    <Icono nombre={paso.icono} className="size-9" />
                  </span>
                  <span>
                    <span className="block text-durazno">Paso {i + 1}</span>
                    <span className="block font-titulo text-2xl font-extrabold">{paso.nombre}</span>
                    <span className="block text-humo">{paso.frase}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
