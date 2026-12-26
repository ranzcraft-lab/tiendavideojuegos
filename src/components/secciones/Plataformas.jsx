// Un dibujo SVG que se transforma según la plataforma elegida.
import { useState } from 'react'
import Icono from '../ui/Icono.jsx'
import Titulo from '../ui/Titulo.jsx'
import Boton from '../ui/Boton.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { plataformas } from '../../data/contenido.js'

const pantalla = {
  pc: 'translate(0px, 0px) scale(1, 1)',
  consola: 'translate(0px, -10px) scale(1.15, 1.02)',
  portatil: 'translate(0px, 0px) scale(0.62, 0.62)',
  nube: 'translate(0px, 20px) scale(0.78, 0.72)',
}

function Accesorio({ visible, children }) {
  return (
    <g
      className={`transition-[opacity,transform] duration-500 ${visible ? 'opacity-100' : 'translate-y-4 opacity-0'}`}
      fill="var(--color-ciruela-alta)"
      stroke="var(--color-durazno)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </g>
  )
}

function Dispositivo({ tipo }) {
  return (
    <svg viewBox="0 0 600 370" className="w-full" aria-hidden="true">
      <Accesorio visible={tipo === 'nube'}>
        <path d="M150 330C70 330 40 225 122 200C105 110 215 60 270 112C300 20 450 40 458 140C560 130 585 320 470 330Z" />
      </Accesorio>
      <Accesorio visible={tipo === 'portatil'}>
        <rect x="88" y="80" width="100" height="160" rx="40" />
        <rect x="412" y="80" width="100" height="160" rx="40" />
        <circle cx="130" cy="130" r="16" />
        <circle cx="470" cy="190" r="16" />
        <path d="M118 190h24M130 178v24M460 120h.1M482 140h.1" />
      </Accesorio>

      <g className="transition-transform duration-700 ease-[cubic-bezier(0.34,1.3,0.5,1)] [transform-origin:300px_160px]" style={{ transform: pantalla[tipo] }}>
        <rect x="100" y="40" width="400" height="240" rx="18" fill="var(--color-noche)" stroke="var(--color-crema)" strokeWidth="6" />
        <path d="M240 266V150a60 60 0 0 1 120 0v116Z" fill="var(--color-coral)" />
        <path d="M222 266V150a78 78 0 0 1 156 0v116" fill="none" stroke="var(--color-ciruela-alta)" strokeWidth="14" />
        <path d="M110 268 200 225 262 262 345 232 420 262 490 240V268Z" fill="var(--color-ciruela)" />
        <circle cx="300" cy="222" r="9" fill="var(--color-noche)" />
        <path d="M300 230q14 4 17 40h-34q3-36 17-40" fill="var(--color-noche)" />
      </g>

      <Accesorio visible={tipo === 'pc'}>
        <path d="M278 284h44l8 30h-60Z" />
        <path d="M215 316h170" />
        <rect x="170" y="330" width="260" height="30" rx="8" />
        <path d="M190 340h200M205 350h170" strokeDasharray="6 12" />
      </Accesorio>
      <Accesorio visible={tipo === 'consola'}>
        <rect x="120" y="300" width="220" height="44" rx="12" />
        <path d="M145 322h90M305 322h.1" />
        <path d="M400 300h60a28 28 0 0 1 27 36l-4 14a12 12 0 0 1-21 3l-10-13h-44l-10 13a12 12 0 0 1-21-3l-4-14a28 28 0 0 1 27-36Z" />
        <path d="M402 318v16M394 326h16M455 320h.1M466 332h.1" />
      </Accesorio>
    </svg>
  )
}

export default function Plataformas() {
  const [tipo, setTipo] = useState('pc')
  const { abrir } = useVentanas()
  const actual = plataformas.find((p) => p.id === tipo)

  return (
    <section id="plataformas" className="bg-[radial-gradient(50rem_30rem_at_50%_55%,rgb(255_77_61/0.12),transparent)] py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-10">
        <Titulo className="[&>p]:mx-auto" sub={<span role="status">{actual.frase}</span>}>
          Juega donde quieras
        </Titulo>

        <div data-aos="zoom-in">
          <button
            type="button"
            onClick={() => abrir('plataforma', { id: tipo })}
            aria-label={`Ver compatibilidad con ${actual.nombre}`}
            className="mx-auto my-8 block w-full max-w-2xl rounded-3xl transition-transform duration-300 hover:scale-[1.03]"
          >
            <Dispositivo tipo={tipo} />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Elegir plataforma">
          {plataformas.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={tipo === p.id}
              onClick={() => setTipo(p.id)}
              className="anima flex min-h-12 items-center gap-2 rounded-xl border border-crema/20 px-5 transition-colors hover:border-crema aria-pressed:border-hielo aria-pressed:bg-hielo/10 aria-pressed:text-hielo"
            >
              <Icono nombre={p.icono} />
              {p.nombre}
            </button>
          ))}
        </div>

        <Boton variante="secundario" icono="flecha" className="mt-6" onClick={() => abrir('plataforma', { id: tipo })}>
          Ver compatibilidad
        </Boton>
      </div>
    </section>
  )
}
