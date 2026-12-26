// Cinco franjas verticales: la señalada se ensancha.
import SmartImage from '../ui/SmartImage.jsx'
import Icono from '../ui/Icono.jsx'
import Titulo from '../ui/Titulo.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { generos } from '../../data/generos.js'

export default function Generos() {
  const { abrir } = useVentanas()

  return (
    <section id="generos" className="mx-auto max-w-7xl px-5 py-20 sm:px-10 md:py-28">
      <Titulo sub="Elige una puerta." className="mb-10">
        ¿A qué quieres jugar hoy?
      </Titulo>

      <div data-aos="fade-up" data-aos-delay="120">
        <ul className="flex flex-col gap-3 lg:h-[34rem] lg:flex-row">
          {generos.map((genero) => (
            <li
              key={genero.id}
              className="group relative h-40 min-w-0 overflow-hidden rounded-2xl transition-[flex-grow,border-radius] duration-700 ease-out lg:h-full lg:flex-1 lg:hover:flex-[2.4] lg:focus-within:flex-[2.4]"
            >
              <button
                type="button"
                onClick={() => abrir('genero', { id: genero.id })}
                className="anima tarjeta-luz relative block h-full w-full text-left focus-visible:-outline-offset-4"
              >
                <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <SmartImage nombre={`generos/${genero.id}`} alt="" />
                </span>
                <span className="absolute inset-0 bg-[linear-gradient(0deg,rgb(11_16_25/0.95),rgb(11_16_25/0.2)_70%)] max-lg:bg-[linear-gradient(90deg,rgb(11_16_25/0.95),rgb(11_16_25/0.25))]" />
                <span className="absolute inset-0 flex flex-col justify-end p-5 lg:p-3 xl:p-5">
                  <span className="mb-3 grid size-12 place-items-center rounded-xl bg-noche/70 text-cielo transition-colors duration-300 group-hover:bg-azul group-hover:text-white">
                    <Icono nombre={genero.icono} className="size-7" />
                  </span>
                  <span className="block font-titulo text-2xl font-extrabold lg:text-lg xl:text-xl">{genero.nombre}</span>
                  <span className="block text-nieve/85 transition-opacity duration-500 lg:h-14 lg:overflow-hidden lg:opacity-0 lg:group-focus-within:opacity-100 lg:group-hover:opacity-100">
                    {genero.frase}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
