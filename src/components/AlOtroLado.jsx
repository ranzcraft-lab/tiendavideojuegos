// «Cruza al otro lado»: la pantalla cae en un agujero negro y se entra en otra.
// Usa tu imagen (imagenes/agujero/agujero-base) y tu video (video/agujero.mp4) si existen.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Boton from './ui/Boton.jsx'
import SmartImage from './ui/SmartImage.jsx'
import { useVentanas } from '../context/ventanas.js'
import { useCuenta } from '../context/cuenta.js'
import { juegos } from '../data/juegos.js'

const videos = import.meta.glob('../assets/video/agujero.{mp4,webm}', { eager: true, query: '?url', import: 'default' })
const imagenes = import.meta.glob('../assets/imagenes/agujero/agujero-base.{webp,png,jpg,jpeg}', { eager: true, query: '?url', import: 'default' })
const video = Object.values(videos)[0]
const imagen = Object.values(imagenes)[0]

// Agujero dibujado: disco, lente de luz y horizonte.
export function Agujero({ className = '' }) {
  if (imagen) return <img src={imagen} alt="" className={`aspect-square rounded-full object-cover ${className}`} />

  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="an-halo">
          <stop offset="0.3" stopColor="#2f93ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#2f93ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="an-disco">
          <stop offset="0" stopColor="#2f93ff" stopOpacity="0" />
          <stop offset="0.25" stopColor="#2f93ff" />
          <stop offset="0.5" stopColor="#eef4fb" />
          <stop offset="0.75" stopColor="#8fd0ff" />
          <stop offset="1" stopColor="#2f93ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle r="195" fill="url(#an-halo)" />
      <g className="agujero-giro" fill="none" stroke="#8fd0ff" strokeLinecap="round">
        <circle r="150" strokeWidth="2" strokeDasharray="60 90 20 120" opacity="0.7" />
        <circle r="128" strokeWidth="3" strokeDasharray="90 140 40 70" stroke="#2f93ff" />
        <circle r="170" strokeWidth="1.5" strokeDasharray="30 160" opacity="0.5" />
      </g>
      {/* Luz doblada por encima y por debajo */}
      <path d="M-112 0a112 112 0 0 1 224 0" fill="none" stroke="url(#an-disco)" strokeWidth="22" />
      <path d="M-92 0a92 80 0 0 0 184 0" fill="none" stroke="url(#an-disco)" strokeWidth="8" opacity="0.75" />
      <circle r="84" fill="#05020a" />
      <circle r="87" fill="none" stroke="#eef4fb" strokeWidth="3" />
      {/* Disco por delante */}
      <ellipse rx="192" ry="17" cy="6" fill="url(#an-disco)" />
    </svg>
  )
}

// Cada elemento visible vuela en espiral hacia el punto (cx, cy).
function absorber(cx, cy, excepto) {
  const marcados = []
  const vistos = []
  for (const el of document.querySelectorAll('header button, header a, h1, h2, h3, p, button, li, img, svg, label, input')) {
    if (excepto.contains(el) || vistos.some((v) => v.contains(el))) continue
    const c = el.getBoundingClientRect()
    if (!c.width || !c.height || c.bottom < 0 || c.top > window.innerHeight || c.width > window.innerWidth * 0.95) continue
    vistos.push(el)
    const dx = cx - (c.left + c.width / 2)
    const dy = cy - (c.top + c.height / 2)
    const lejos = Math.hypot(dx, dy)
    marcados.push(el)
    el.dataset.absorbido = ''
    el.animate(
      [
        { translate: '0px 0px', rotate: '0deg', scale: '1', opacity: 1 },
        { translate: `${dx * 0.45 - dy * 0.3}px ${dy * 0.45 + dx * 0.3}px`, rotate: '90deg', scale: '0.7', opacity: 1, offset: 0.55 },
        { translate: `${dx}px ${dy}px`, rotate: '420deg', scale: '0', opacity: 0 },
      ],
      { duration: 1100 + Math.min(500, lejos * 0.5), delay: Math.min(450, lejos * 0.45), easing: 'cubic-bezier(0.55, 0, 0.85, 0.4)', fill: 'forwards', id: 'absorber' },
    )
    if (marcados.length >= 160) break
  }
  return () => {
    for (const el of marcados) {
      delete el.dataset.absorbido
      el.getAnimations().forEach((a) => a.id === 'absorber' && a.cancel())
    }
    document.documentElement.classList.remove('absorbiendo')
  }
}

function OtroLado({ alCerrar }) {
  const { abrir, irA } = useVentanas()
  const { usuario, conServidor } = useCuenta()
  const dialogo = useRef(null)
  const [verVideo, setVerVideo] = useState(Boolean(video) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    dialogo.current.showModal()
  }, [])

  // Primero se cierra esta pantalla y después se hace lo pedido.
  const salir = (despues) => {
    alCerrar()
    if (despues) setTimeout(despues, 60)
  }

  const alAzar = () => juegos[Math.floor(Math.random() * juegos.length)]

  return (
    <dialog
      ref={dialogo}
      className="ventana otro-lado"
      aria-label="Al otro lado"
      onCancel={(e) => {
        e.preventDefault()
        salir()
      }}
    >
      {verVideo ? (
        <div className="relative h-full bg-noche">
          <video src={video} autoPlay muted playsInline onEnded={() => setVerVideo(false)} onError={() => setVerVideo(false)} className="h-full w-full object-cover" />
          <Boton className="absolute bottom-6 right-6" variante="secundario" onClick={() => setVerVideo(false)}>
            Saltar
          </Boton>
        </div>
      ) : (
        <div className="entra flex h-full flex-col items-center justify-center-safe gap-5 overflow-y-auto bg-noche px-5 py-10 text-center">
          <Agujero className="w-44 shrink-0 sm:w-56" />
          <h2 className="text-[clamp(1.8rem,6vw,3.5rem)]">Has cruzado</h2>
          <p className="max-w-md text-lg text-niebla">Este es el otro lado. Elige por dónde seguir.</p>
          <ul className="grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {juegos.slice(0, 4).map((j) => (
              <li key={j.id}>
                <button type="button" onClick={() => salir(() => abrir('juego', { id: j.id }))} className="group block w-full">
                  <span className="block aspect-[4/5] overflow-hidden rounded-2xl transition-transform duration-500 group-hover:scale-105">
                    <SmartImage nombre={`juegos/${j.id}`} alt="" />
                  </span>
                  <span className="mt-1 block truncate">{j.nombre}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-3">
            <Boton icono="flecha" onClick={() => salir(() => abrir('juego', { id: alAzar().id }))}>
              Sorpréndeme
            </Boton>
            {conServidor && !usuario && (
              <Boton variante="secundario" icono="persona" onClick={() => salir(() => abrir('acceso'))}>
                Crear mi cuenta
              </Boton>
            )}
            <Boton variante="secundario" onClick={() => salir(() => irA('catalogo'))}>
              Ver el catálogo
            </Boton>
            <Boton variante="secundario" icono="volver" onClick={() => salir()}>
              Volver
            </Boton>
          </div>
        </div>
      )}
    </dialog>
  )
}

export default function Portal() {
  const boton = useRef(null)
  const velo = useRef(null)
  const restaurar = useRef(null)
  const [fase, setFase] = useState('quieto') // quieto · cayendo · dentro
  const [centro, setCentro] = useState({ x: 0, y: 0 })

  useEffect(() => () => restaurar.current?.(), [])

  const cruzar = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setFase('dentro')
    const c = boton.current.getBoundingClientRect()
    setCentro({ x: c.left + c.width / 2, y: c.top + c.height / 2 })
    setFase('cayendo')
  }

  useEffect(() => {
    if (fase !== 'cayendo') return
    const { x, y } = centro
    document.documentElement.classList.add('absorbiendo')
    restaurar.current = absorber(x, y, boton.current)
    const punto = `${x}px ${y}px`
    const caida = velo.current.animate(
      [
        { clipPath: `circle(0px at ${punto})`, offset: 0 },
        { clipPath: `circle(90px at ${punto})`, offset: 0.2 },
        { clipPath: `circle(130px at ${punto})`, offset: 0.7 },
        { clipPath: `circle(150vmax at ${punto})`, offset: 1 },
      ],
      { duration: 2300, easing: 'ease-in', fill: 'forwards' },
    )
    caida.onfinish = () => setFase('dentro')
    return () => caida.cancel()
  }, [fase, centro])

  const cerrar = () => {
    setFase('quieto')
    restaurar.current?.()
    restaurar.current = null
    requestAnimationFrame(() => boton.current?.focus({ preventScroll: true }))
  }

  // Ya dentro, la página de atrás recupera sus elementos.
  useEffect(() => {
    if (fase === 'dentro') restaurar.current?.()
  }, [fase])

  return (
    <>
      <button ref={boton} type="button" onClick={cruzar} aria-label="Cruzar al otro lado" className="group relative mx-auto block w-full max-w-sm rounded-full">
        <Agujero className="w-full transition-transform duration-700 group-hover:scale-110 group-focus-visible:scale-110" />
      </button>
      {fase === 'cayendo' && createPortal(<div ref={velo} className="pointer-events-auto fixed inset-0 z-[60] bg-noche" style={{ clipPath: `circle(0px at ${centro.x}px ${centro.y}px)` }} />, document.body)}
      {fase === 'dentro' && createPortal(<OtroLado alCerrar={cerrar} />, document.body)}
    </>
  )
}
