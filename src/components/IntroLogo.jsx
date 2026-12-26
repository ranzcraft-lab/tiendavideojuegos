// Animación de entrada: el video del logo con el fondo verde quitado al vuelo.
// Se ve una vez por visita, se puede saltar y respeta «reducir movimiento».
import { useCallback, useEffect, useRef, useState } from 'react'
import video from '../assets/video/logo-intro.mp4'
import { marca } from '../config/marca.js'

const yaVista = () =>
  sessionStorage.getItem('umbral-intro') === 'vista' || window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Mismo recorte que servidor/quitar-verde.mjs.
function quitarVerde({ data }) {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const b = data[i + 2]
    const sobra = data[i + 1] - (b + 0.45 * (r - b))
    if (sobra <= 0) continue
    const a = 1 - sobra / 180
    if (a < 0.12) {
      data[i + 3] = 0
      continue
    }
    const rojo = Math.min(255, r / a)
    const azul = Math.min(255, b / a)
    data[i] = rojo
    data[i + 1] = azul + 0.35 * (rojo - azul)
    data[i + 2] = azul
    data[i + 3] = 255 * a
  }
}

export default function IntroLogo() {
  const [estado, setEstado] = useState(() => (yaVista() ? 'fuera' : 'viendo')) // viendo · saliendo · fuera
  const [nombre, setNombre] = useState(false)
  const origen = useRef(null)
  const lienzo = useRef(null)

  const terminar = useCallback(() => {
    sessionStorage.setItem('umbral-intro', 'vista')
    setEstado((e) => (e === 'viendo' ? 'saliendo' : e))
  }, [])

  useEffect(() => {
    if (estado !== 'viendo') return
    const v = origen.current
    const ctx = lienzo.current.getContext('2d', { willReadFrequently: true })
    let cuadro
    const pintar = () => {
      if (v.readyState >= 2) {
        ctx.drawImage(v, 0, 0, 640, 360)
        const imagen = ctx.getImageData(0, 0, 640, 360)
        quitarVerde(imagen)
        ctx.putImageData(imagen, 0, 0)
        if (v.currentTime > 3.9) setNombre(true)
      }
      cuadro = requestAnimationFrame(pintar)
    }
    v.play().then(pintar, terminar) // si el navegador no deja reproducir, se entra directo
    const tope = setTimeout(terminar, 8000)
    return () => {
      cancelAnimationFrame(cuadro)
      clearTimeout(tope)
    }
  }, [estado, terminar])

  useEffect(() => {
    if (estado !== 'saliendo') return
    const reloj = setTimeout(() => setEstado('fuera'), 600)
    return () => clearTimeout(reloj)
  }, [estado])

  if (estado === 'fuera') return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-noche transition-opacity duration-500 ${estado === 'saliendo' ? 'pointer-events-none opacity-0' : ''}`}
      onClick={terminar}
    >
      <video ref={origen} src={video} muted playsInline preload="auto" onEnded={() => setTimeout(terminar, 500)} onError={terminar} className="hidden" />
      <canvas ref={lienzo} width="640" height="360" className="w-[min(100vw,52rem)] [mask-image:radial-gradient(closest-side,#000_70%,transparent)]" aria-hidden="true" />
      <p className={`font-titulo text-4xl font-extrabold transition-[opacity,translate] duration-700 sm:text-6xl ${nombre ? '' : 'translate-y-3 opacity-0'}`}>
        {marca.nombre}
      </p>
      <button type="button" onClick={terminar} className="absolute bottom-6 right-6 min-h-11 rounded-xl border border-nieve/35 px-5 font-semibold hover:bg-nieve/10">
        Saltar
      </button>
    </div>
  )
}
