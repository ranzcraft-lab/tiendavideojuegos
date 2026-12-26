// Preguntas, boletín y pie con el agujero negro que lleva al otro lado.
import Portal from '../AlOtroLado.jsx'
import { useRef, useState } from 'react'
import Icono from '../ui/Icono.jsx'
import Logo from '../ui/Logo.jsx'
import Titulo from '../ui/Titulo.jsx'
import FormularioCorreo from '../ui/FormularioCorreo.jsx'
import usePunteroSuave from '../../hooks/usePunteroSuave.js'
import { useVentanas } from '../../context/ventanas.js'
import { preguntas, textos } from '../../data/contenido.js'
import { enlaces } from '../../data/navegacion.js'
import { marca } from '../../config/marca.js'
import { fechaPrecios } from '../../data/juegos.js'

function Acordeon() {
  const [abierta, setAbierta] = useState(preguntas[0].id)
  const { abrir } = useVentanas()

  return (
    <ul>
      {preguntas.map((p) => {
        const activa = abierta === p.id
        return (
          <li key={p.id} className="border-b border-nieve/15">
            <h3 className="text-xl">
              <button
                type="button"
                id={`pregunta-${p.id}`}
                aria-expanded={activa}
                aria-controls={`respuesta-${p.id}`}
                onClick={() => setAbierta(activa ? null : p.id)}
                className="anima flex min-h-16 w-full items-center justify-between gap-4 text-left hover:text-cielo"
              >
                {p.pregunta}
                <Icono nombre="mas" className={`size-6 text-azul transition-[rotate] duration-300 ${activa ? 'rotate-45' : ''}`} />
              </button>
            </h3>
            <div
              id={`respuesta-${p.id}`}
              role="region"
              aria-labelledby={`pregunta-${p.id}`}
              inert={!activa}
              className={`grid transition-[grid-template-rows] duration-400 ${activa ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[60ch] text-niebla">{p.respuesta}</p>
                <button type="button" onClick={() => abrir('pregunta', { id: p.id })} className="mb-3 min-h-11 text-cielo underline underline-offset-4">
                  Abrir respuesta
                </button>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function Preguntas() {
  const { abrir } = useVentanas()

  return (
      <section id="ayuda" className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:px-10 md:py-28 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Titulo className="mb-6">Preguntas frecuentes</Titulo>
          <Acordeon />
        </div>
        <div data-aos="fade-left" className="self-start rounded-3xl border border-azul/40 px-6 pb-8 pt-16 sm:px-10">
          <Icono nombre="correo" className="mx-auto mb-4 size-12 text-azul" />
          <h2 className="mb-3 text-center text-3xl">Que te avisemos de las ofertas</h2>
          <p className="mb-6 text-center text-niebla">Un correo cuando haya algo que valga la pena.</p>
          <FormularioCorreo boton="Suscribirme" alEnviar={(correo) => abrir('suscripcion', { correo })} />
        </div>
      </section>
  )
}

export default function Cierre() {
  const ref = useRef(null)
  const { abrir, irA } = useVentanas()
  usePunteroSuave(ref)

  return (
      <footer
        ref={ref}
        className="pie relative overflow-hidden pt-24"
      >
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-12 w-full" aria-hidden="true">
          <path d="M0 0h1440v22c-240 48-480 48-720 20S240 14 0 56Z" fill="var(--color-noche)" />
        </svg>
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <p className="text-center font-titulo text-[clamp(1.6rem,5vw,3.5rem)] font-extrabold leading-none">{marca.lema}</p>
          <p className="mt-2 text-center font-semibold">Pulsa el agujero negro.</p>
          <div className="my-6">
            <Portal />
          </div>

          <div className="grid gap-8 rounded-2xl bg-noche px-6 py-8 text-nieve sm:grid-cols-3">
            <div>
              <Logo />
              <p className="mt-3 text-niebla">Juegos digitales. Maqueta de demostración.</p>
            </div>
            <nav aria-label="Secciones del pie">
              <ul className="grid grid-cols-2">
                {enlaces.map((enlace) => (
                  <li key={enlace.id}>
                    <button type="button" onClick={() => irA(enlace.id)} className="min-h-11 hover:text-cielo hover:underline">
                      {enlace.nombre}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="sm:text-right">
              {Object.entries(textos).map(([clave, texto]) => (
                <li key={clave}>
                  <button type="button" onClick={() => abrir('texto', { clave })} className="min-h-11 hover:text-cielo hover:underline">
                    {texto.titulo}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <p className="pb-24 pt-8 text-sm font-medium">
            © 2026 {marca.nombre}. Maqueta de demostración, sin relación con Valve, Steam ni los editores. Los nombres e
            imágenes de los juegos pertenecen a sus propietarios. Precios de referencia consultados en Steam el {fechaPrecios};
            la oferta es de ejemplo.
          </p>
        </div>
      </footer>
  )
}
