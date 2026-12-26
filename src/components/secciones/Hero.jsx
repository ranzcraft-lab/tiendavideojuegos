// Hero: 3 imágenes con fundido, zoom suave del 80 % al 100 % y profundidad con el mouse.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import SmartImage, { existeImagen } from '../ui/SmartImage.jsx'
import Boton from '../ui/Boton.jsx'
import BotonCompra from '../ui/BotonCompra.jsx'
import Icono from '../ui/Icono.jsx'
import usePunteroSuave from '../../hooks/usePunteroSuave.js'
import useMovimientoReducido from '../../hooks/useMovimientoReducido.js'
import { useVentanas } from '../../context/ventanas.js'
import { juegoPorId } from '../../data/juegos.js'
import { precio } from '../../config/marca.js'

const DURACION = 7000 // tiempo de cada imagen
const FUNDIDO = 1200

// «foco» es la parte de la imagen que no se debe recortar en pantallas estrechas.
const diapositivas = [
  { imagen: 'fondo/elden-ring', juego: 'elden-ring', foco: '50% 50%' },
  { imagen: 'fondo/subnautica', juego: 'subnautica', foco: '50% 50%' },
  { imagen: 'fondo/frostpunk', juego: 'frostpunk', foco: '50% 50%' },
]
const total = diapositivas.length

function useEnPantalla(ref) {
  const [aLaVista, setALaVista] = useState(true)
  const [pestanaActiva, setPestanaActiva] = useState(!document.hidden)

  useEffect(() => {
    const observador = new IntersectionObserver(([e]) => setALaVista(e.isIntersecting), { threshold: 0.25 })
    observador.observe(ref.current)
    const cambiar = () => setPestanaActiva(!document.hidden)
    document.addEventListener('visibilitychange', cambiar)
    return () => {
      observador.disconnect()
      document.removeEventListener('visibilitychange', cambiar)
    }
  }, [ref])

  return aLaVista && pestanaActiva
}

const control = 'anima grid size-12 place-items-center rounded-xl border border-crema/30 bg-noche/50 backdrop-blur transition-colors hover:border-coral hover:bg-coral hover:text-noche'

export default function Hero() {
  const seccion = useRef(null)
  const capas = useRef([])
  const zooms = useRef([])
  const barras = useRef([])
  const animaciones = useRef([])
  const inicioArrastre = useRef(null)
  const primera = useRef(true)

  const [pase, setPase] = useState({ actual: 0, anterior: null })
  const [pausaManual, setPausaManual] = useState(false)
  const [conFoco, setConFoco] = useState(false)

  const { abrir, abierta } = useVentanas()
  const reducido = useMovimientoReducido()
  const visible = useEnPantalla(seccion)
  const detenido = pausaManual || conFoco || abierta || !visible
  const { actual, anterior } = pase

  usePunteroSuave(seccion)

  const ir = useCallback((indice) => {
    setPase((p) => {
      const nuevo = (indice + total) % total
      return nuevo === p.actual ? p : { actual: nuevo, anterior: p.actual }
    })
  }, [])

  useLayoutEffect(() => {
    if (reducido) return

    // La imagen saliente conserva su zoom; las demás se reinician.
    zooms.current.forEach((el, i) => {
      if (i !== anterior) el.getAnimations().forEach((a) => a.cancel())
    })

    // Si aún estaba apareciendo, se completa para que no se vea el fondo entre ambas.
    capas.current[anterior]?.getAnimations().forEach((a) => a.cancel())

    if (!primera.current) {
      capas.current[actual].animate([{ opacity: 0 }, { opacity: 1 }], { duration: FUNDIDO, easing: 'ease-in-out' })
    }
    primera.current = false

    const zoom = zooms.current[actual].animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }], {
      duration: DURACION + FUNDIDO,
      easing: 'cubic-bezier(0.25, 0.1, 0.35, 1)',
      fill: 'forwards',
    })
    const barra = barras.current[actual].animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
      duration: DURACION,
      fill: 'forwards',
    })
    barra.onfinish = () => ir(actual + 1)
    animaciones.current = [zoom, barra]

    return () => {
      barra.onfinish = null
      barra.cancel()
    }
  }, [actual, anterior, reducido, ir])

  useLayoutEffect(() => {
    for (const animacion of animaciones.current) {
      if (detenido && animacion.playState === 'running') animacion.pause()
      else if (!detenido && animacion.playState === 'paused') animacion.play()
    }
  }, [detenido, actual, reducido])

  const soltar = (e) => {
    const inicio = inicioArrastre.current
    inicioArrastre.current = null
    if (inicio === null) return
    const distancia = e.clientX - inicio
    if (Math.abs(distancia) > 60) ir(actual + (distancia < 0 ? 1 : -1))
  }

  const juego = juegoPorId(diapositivas[actual].juego)

  return (
    <section
      ref={seccion}
      aria-roledescription="carrusel"
      aria-label="Juegos destacados"
      className="relative flex min-h-[max(100svh,40rem)] cursor-grab touch-pan-y select-none flex-col justify-end overflow-hidden active:cursor-grabbing"
      onPointerDown={(e) => {
        if (!e.target.closest('button, a')) inicioArrastre.current = e.clientX
      }}
      onPointerUp={soltar}
      onPointerCancel={() => (inicioArrastre.current = null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') ir(actual + 1)
        if (e.key === 'ArrowLeft') ir(actual - 1)
      }}
      onFocus={(e) => setConFoco(e.target.matches(':focus-visible'))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setConFoco(false)
      }}
    >
      {/* Capa 1: imágenes (parallax en el contenedor, zoom dentro) */}
      <div className="absolute -inset-6 [transform:translate3d(calc(var(--mx,0)*-18px),calc(var(--my,0)*-12px),0)]">
        {diapositivas.map((d, i) => (
          <div
            key={d.imagen}
            ref={(el) => {
              capas.current[i] = el
            }}
            aria-hidden={i !== actual}
            className={`absolute inset-0 ${i === actual ? 'z-[2]' : i === anterior ? 'z-[1]' : 'opacity-0'}`}
          >
            <div
              ref={(el) => {
                zooms.current[i] = el
              }}
              className="h-full w-full"
            >
              <SmartImage
                nombre={d.imagen}
                alt={`Arte de ${juegoPorId(d.juego).nombre}`}
                forma="hero"
                foco={d.foco}
                perezosa={false}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Capa 2: oscurecido para leer y luz que sigue al mouse */}
      <div className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(90deg,rgb(20_8_13/0.92)_0%,rgb(20_8_13/0.55)_45%,transparent_75%),linear-gradient(0deg,var(--color-noche)_0%,transparent_45%)]" />
      <div className="pointer-events-none absolute inset-0 z-[3] mix-blend-screen bg-[radial-gradient(38rem_circle_at_var(--px,70%)_var(--py,40%),rgb(255_77_61/0.22),transparent_65%)]" />

      {!existeImagen(diapositivas[actual].imagen) && (
        <p className="absolute right-5 top-24 z-10 rounded bg-noche/75 px-2 py-0.5 text-xs text-humo sm:right-10">
          Provisional: {diapositivas[actual].imagen}
        </p>
      )}

      {/* Capa 3: texto */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-6 pt-24 sm:px-10">
        <div
          key={actual}
          className="entra max-w-xl [transform:translate3d(calc(var(--mx,0)*8px),calc(var(--my,0)*5px),0)]"
          role="group"
          aria-roledescription="diapositiva"
          aria-label={`${actual + 1} de ${total}`}
        >
          <p className="mb-3 text-durazno">Juegos digitales, descarga inmediata</p>
          <h2 className="text-[clamp(1.9rem,6vw,4.5rem)]">{juego.nombre}</h2>
          <p className="mt-4 max-w-md text-lg text-crema/90">{juego.frase}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Boton icono="flecha" onClick={() => abrir('juego', { id: juego.id })}>
              Ver ficha
            </Boton>
            <BotonCompra id={juego.id} variante="secundario" />
            <span className="px-1 font-titulo text-2xl font-extrabold">{precio(juego.precio)}</span>
          </div>
        </div>
      </div>

      {/* Capa 4: controles */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-4 px-5 pb-8 sm:px-10">
        <div className="flex gap-2">
          <button type="button" className={control} aria-label="Imagen anterior" onClick={() => ir(actual - 1)}>
            <Icono nombre="izquierda" className="size-5" />
          </button>
          {!reducido && (
            <button
              type="button"
              className={control}
              aria-label={pausaManual ? 'Reanudar el pase' : 'Pausar el pase'}
              onClick={() => setPausaManual((p) => !p)}
            >
              <Icono nombre={pausaManual ? 'play' : 'pausa'} className="size-5" />
            </button>
          )}
          <button type="button" className={control} aria-label="Imagen siguiente" onClick={() => ir(actual + 1)}>
            <Icono nombre="derecha" className="size-5" />
          </button>
        </div>

        {/* Solo líneas: avanzan con el pase y reaccionan al mouse */}
        <ul className="flex gap-2 sm:gap-3">
          {diapositivas.map((d, i) => (
            <li key={d.imagen}>
              <button
                type="button"
                onClick={() => ir(i)}
                onPointerMove={(e) => {
                  const caja = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty('--x', `${e.clientX - caja.left}px`)
                }}
                aria-current={i === actual}
                aria-label={`Ver ${juegoPorId(d.juego).nombre}`}
                className="group flex h-12 w-16 items-center transition-[width] duration-300 hover:w-24 focus-visible:w-24 sm:w-24 sm:hover:w-36 sm:focus-visible:w-36"
              >
                <span className="relative block h-1.5 w-full overflow-hidden rounded-full bg-crema/25 transition-[height,background-color] duration-300 group-hover:h-3 group-hover:bg-crema/35 group-focus-visible:h-3">
                  <span
                    ref={(el) => {
                      barras.current[i] = el
                    }}
                    className={`block h-full origin-left bg-coral ${reducido && i === actual ? '' : 'scale-x-0'}`}
                  />
                  {/* Brillo que sigue al puntero */}
                  <span className="absolute inset-0 bg-[radial-gradient(2.5rem_circle_at_var(--x,50%)_50%,var(--color-crema),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-80" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
