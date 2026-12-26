// Botón flotante para volver al inicio. Aparece al bajar más de media pantalla.
// Va al 40 % de la altura para no chocar con la ayuda, que está abajo a la derecha.
import { useEffect, useState } from 'react'
import Icono from './ui/Icono.jsx'

export default function BotonArriba() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const revisar = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    revisar()
    window.addEventListener('scroll', revisar, { passive: true })
    return () => window.removeEventListener('scroll', revisar)
  }, [])

  const subir = () => {
    window.scrollTo({ top: 0 }) // suave por CSS; directo con «reducir movimiento»
    document.querySelector('header button')?.focus({ preventScroll: true })
  }

  return (
    <div
      inert={!visible}
      className={`subir fixed right-3 top-[40%] z-30 transition-[opacity,translate] duration-300 sm:right-6 ${visible ? '' : 'pointer-events-none translate-y-4 opacity-0'}`}
    >
      <button
        type="button"
        onClick={subir}
        aria-label="Volver al inicio"
        title="Volver al inicio"
        className="anima btn btn-azul grid size-12 place-items-center"
      >
        <Icono nombre="arriba" className="size-6" />
      </button>
    </div>
  )
}
