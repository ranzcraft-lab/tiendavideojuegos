import { useEffect } from 'react'
import useMovimientoReducido from './useMovimientoReducido.js'

// Escribe en el elemento la posición del mouse, suavizada:
// --mx y --my van de -1 a 1; --px y --py son porcentajes.
export default function usePunteroSuave(ref) {
  const reducido = useMovimientoReducido()

  useEffect(() => {
    const el = ref.current
    if (!el || reducido) return

    const meta = { x: 0, y: 0 }
    const real = { x: 0, y: 0 }
    let cuadro = 0

    const pintar = () => {
      real.x += (meta.x - real.x) * 0.08
      real.y += (meta.y - real.y) * 0.08
      el.style.setProperty('--mx', real.x.toFixed(4))
      el.style.setProperty('--my', real.y.toFixed(4))
      el.style.setProperty('--px', `${((real.x + 1) * 50).toFixed(2)}%`)
      el.style.setProperty('--py', `${((real.y + 1) * 50).toFixed(2)}%`)
      const quieto = Math.abs(meta.x - real.x) < 0.001 && Math.abs(meta.y - real.y) < 0.001
      cuadro = quieto ? 0 : requestAnimationFrame(pintar)
    }

    const seguir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(pintar)
    }

    const mover = (evento) => {
      if (evento.pointerType !== 'mouse') return
      const caja = el.getBoundingClientRect()
      meta.x = ((evento.clientX - caja.left) / caja.width) * 2 - 1
      meta.y = ((evento.clientY - caja.top) / caja.height) * 2 - 1
      seguir()
    }

    const salir = () => {
      meta.x = 0
      meta.y = 0
      seguir()
    }

    el.addEventListener('pointermove', mover)
    el.addEventListener('pointerleave', salir)
    return () => {
      cancelAnimationFrame(cuadro)
      el.removeEventListener('pointermove', mover)
      el.removeEventListener('pointerleave', salir)
    }
  }, [ref, reducido])
}
