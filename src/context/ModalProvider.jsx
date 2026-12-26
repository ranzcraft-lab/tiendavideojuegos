// Un solo sistema de ventanas para toda la página, con historial.
// Se cierran con la X, «Volver», Esc, clic fuera o el botón Atrás del navegador.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { VentanasContext } from './ventanas.js'
import { registro } from '../components/ventanas/registro.js'
import Icono from '../components/ui/Icono.jsx'

function Panel({ entrada, activa, hayAnterior, cerrar }) {
  const ref = useRef(null)
  const { Contenido, titulo, ancho = '42rem' } = registro[entrada.tipo]

  // La ventana crece en forma de arco desde el punto donde se hizo clic.
  useLayoutEffect(() => {
    const el = ref.current
    if (!activa) return
    if (!el.contains(document.activeElement)) el.focus({ preventScroll: true })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const { offsetWidth: w, offsetHeight: h } = el
    const caja = el.getBoundingClientRect()
    const x = entrada.punto.x - caja.left
    const y = entrada.punto.y - caja.top
    const animacion = el.animate(
      [
        { clipPath: `inset(${y - 60}px ${w - x - 45}px ${h - y - 60}px ${x - 45}px round 16px)`, opacity: 0.3 },
        { clipPath: 'inset(0px 0px 0px 0px round 28px 28px 28px 28px)', opacity: 1 },
      ],
      { duration: 450, easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)' },
    )
    return () => animacion.cancel()
  }, [activa, entrada])

  return (
    <div
      ref={ref}
      hidden={!activa}
      className="relative max-h-[calc(100dvh-2rem)] w-full overflow-y-auto overscroll-contain rounded-[28px] border border-nieve/10 bg-pizarra shadow-2xl shadow-black/60 outline-none"
      style={{ maxWidth: ancho }}
      tabIndex={-1}
    >
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-nieve/10 bg-pizarra/95 px-4 py-3 backdrop-blur sm:px-6">
        {hayAnterior && (
          <button type="button" onClick={cerrar} className="anima flex min-h-11 items-center gap-1 rounded-lg px-2 text-cielo hover:text-nieve">
            <Icono nombre="volver" className="size-5" />
            Volver
          </button>
        )}
        <h2 className="min-w-0 flex-1 truncate text-lg">{typeof titulo === 'function' ? titulo(entrada.datos) : titulo}</h2>
        <button type="button" onClick={cerrar} aria-label="Cerrar" className="anima btn btn-icono grid size-11 place-items-center">
          <Icono nombre="cerrar" className="size-5" />
        </button>
      </header>
      <div className="p-4 sm:p-6">
        <Contenido {...entrada.datos} />
      </div>
    </div>
  )
}

export default function ModalProvider({ children }) {
  const dialogo = useRef(null)
  const historial = useRef([])
  const nivel = useRef(0)
  const esperando = useRef(false)
  const destino = useRef(null)
  const punto = useRef({ x: 0, y: 0 })
  const contador = useRef(0)
  const [profundidad, setProfundidad] = useState(0)
  const [visibles, setVisibles] = useState([])

  const mostrar = useCallback((n) => {
    nivel.current = n
    setProfundidad(n)
    if (n === 0) return
    // Se abre antes de pintar el contenido para que la ventana pueda medirse.
    if (!dialogo.current.open) dialogo.current.showModal()
    setVisibles(historial.current.slice(0, n))
  }, [])

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    if (window.history.state?.umbral) window.history.replaceState(null, '')

    const anotar = (e) => {
      punto.current = { x: e.clientX, y: e.clientY }
    }
    const conTeclado = (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      const caja = e.target.getBoundingClientRect()
      punto.current = { x: caja.left + caja.width / 2, y: caja.top + caja.height / 2 }
    }
    const atras = (e) => {
      esperando.current = false
      mostrar(Math.min(e.state?.umbral ?? 0, historial.current.length))
    }
    window.addEventListener('pointerdown', anotar, true)
    window.addEventListener('keydown', conTeclado, true)
    window.addEventListener('popstate', atras)
    return () => {
      window.removeEventListener('pointerdown', anotar, true)
      window.removeEventListener('keydown', conTeclado, true)
      window.removeEventListener('popstate', atras)
    }
  }, [mostrar])

  const abrir = useCallback(
    (tipo, datos = {}) => {
      const entrada = { id: ++contador.current, tipo, datos, punto: { ...punto.current } }
      historial.current = [...historial.current.slice(0, nivel.current), entrada]
      window.history.pushState({ umbral: historial.current.length }, '')
      mostrar(historial.current.length)
    },
    [mostrar],
  )

  const cerrar = useCallback(() => {
    if (esperando.current || nivel.current === 0) return
    esperando.current = true
    window.history.back()
  }, [])

  // Cierra todas las ventanas y abre la página de un apartado («contenido» es la portada).
  const irA = useCallback((seccion) => {
    const ir = () => {
      const hash = seccion === 'contenido' ? '#/' : `#/${seccion}`
      if ((window.location.hash || '#/') === hash) window.scrollTo({ top: 0 })
      else window.location.hash = hash
    }
    if (nivel.current === 0) return ir()
    destino.current = ir
    window.history.go(-nivel.current)
  }, [])

  useLayoutEffect(() => {
    const el = dialogo.current
    if (profundidad > 0) {
      document.documentElement.style.overflow = 'hidden'
      return
    }
    if (!el.open) return

    const terminar = () => {
      el.close()
      setVisibles([])
      document.documentElement.style.overflow = ''
      const pendiente = destino.current
      destino.current = null
      if (pendiente) requestAnimationFrame(pendiente)
    }
    const salida = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' })
    salida.onfinish = () => {
      salida.cancel()
      terminar()
    }
    return () => salida.cancel()
  }, [profundidad])

  const valor = useMemo(() => ({ abrir, cerrar, irA, abierta: profundidad > 0 }), [abrir, cerrar, irA, profundidad])
  const activa = profundidad > 0 ? profundidad - 1 : visibles.length - 1

  return (
    <VentanasContext.Provider value={valor}>
      {children}
      <dialog
        ref={dialogo}
        className="ventana"
        aria-label="Ventana emergente"
        onCancel={(e) => {
          e.preventDefault()
          cerrar()
        }}
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return
          e.preventDefault()
          cerrar()
        }}
      >
        <div
          className="flex h-full items-center justify-center p-4"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.dataset.fuera = 'si'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget && e.currentTarget.dataset.fuera) cerrar()
            delete e.currentTarget.dataset.fuera
          }}
        >
          {visibles.map((entrada, i) => (
            <Panel key={entrada.id} entrada={entrada} activa={i === activa} hayAnterior={i > 0} cerrar={cerrar} />
          ))}
        </div>
      </dialog>
    </VentanasContext.Provider>
  )
}
