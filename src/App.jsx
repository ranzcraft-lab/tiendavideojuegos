import { lazy, Suspense, useEffect, useRef, useSyncExternalStore } from 'react'
import AOS from 'aos'
import ModalProvider from './context/ModalProvider.jsx'
import CarritoProvider from './context/CarritoProvider.jsx'
import CuentaProvider from './context/CuentaProvider.jsx'
import ClaveNueva from './components/ClaveNueva.jsx'
import IntroLogo from './components/IntroLogo.jsx'
import BotonArriba from './components/BotonArriba.jsx'
import AsistenteAyuda from './components/AsistenteAyuda.jsx'
import Navegacion from './components/secciones/Navegacion.jsx'
import Hero from './components/secciones/Hero.jsx'
import Generos from './components/secciones/Generos.jsx'
import Catalogo from './components/secciones/Catalogo.jsx'
import Recomendados from './components/secciones/Recomendados.jsx'
import Top100 from './components/secciones/Top100.jsx'
import Oferta from './components/secciones/Oferta.jsx'
import Lanzamientos from './components/secciones/Lanzamientos.jsx'
import ComoFunciona from './components/secciones/ComoFunciona.jsx'
import Plataformas from './components/secciones/Plataformas.jsx'
import Biblioteca from './components/secciones/Biblioteca.jsx'
import Cierre, { Preguntas } from './components/secciones/Cierre.jsx'
import { paginas } from './paginas.jsx'

const Panel = lazy(() => import('./admin/Panel.jsx'))

const escuchar = (avisar) => {
  window.addEventListener('hashchange', avisar)
  return () => window.removeEventListener('hashchange', avisar)
}

function Tienda({ ruta }) {
  const pagina = Object.hasOwn(paginas, ruta) ? paginas[ruta] : null
  const principal = useRef(null)
  const primera = useRef(true)

  // Cada página empieza arriba, con su título en la pestaña y el foco en el contenido.
  useEffect(() => {
    document.title = pagina ? `${pagina.titulo} · Umbral` : 'Umbral · Juegos digitales'
    if (primera.current) {
      primera.current = false
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    principal.current.focus({ preventScroll: true })
    AOS.refreshHard()
  }, [pagina])

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 700,
      offset: 80,
      easing: 'ease-out-cubic',
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })
  }, [])

  return (
    <CarritoProvider>
      <ModalProvider>
        <IntroLogo />
        <a
          href="#contenido"
          className="saltar"
          onClick={(e) => {
            // Sin cambiar la dirección, que es la que elige la página.
            e.preventDefault()
            principal.current.focus()
          }}
        >
          Saltar al contenido
        </a>
        <Navegacion actual={pagina ? ruta : null} />
        <main id="contenido" ref={principal} tabIndex={-1} className={`outline-none ${pagina ? 'min-h-dvh pt-16' : ''}`}>
          <h1 className="sr-only">{pagina ? pagina.titulo : 'Umbral, tienda de videojuegos digitales'}</h1>
          {pagina ? (
            <pagina.Contenido key={ruta} />
          ) : (
            <>
              <Hero />
              <Generos />
              <Catalogo />
              <Recomendados />
              <Top100 />
              <Oferta />
              <Lanzamientos />
              <ComoFunciona />
              <Plataformas />
              <Biblioteca />
              <Preguntas />
            </>
          )}
        </main>
        <Cierre />
        <AsistenteAyuda />
      </ModalProvider>
    </CarritoProvider>
  )
}

export default function App() {
  const hash = useSyncExternalStore(escuchar, () => window.location.hash)
  const token = /^#\/clave\/([a-f0-9]+)$/.exec(hash)?.[1]

  return (
    <CuentaProvider>
      {token ? (
        <ClaveNueva token={token} />
      ) : hash === '#/admin' ? (
        <Suspense fallback={<p className="p-10 text-center text-niebla">Cargando…</p>}>
          <CarritoProvider>
            <ModalProvider>
              <Panel />
            </ModalProvider>
          </CarritoProvider>
        </Suspense>
      ) : (
        <Tienda ruta={/^#\/([a-z]+)$/.exec(hash)?.[1]} />
      )}
      {!token && <BotonArriba />}
    </CuentaProvider>
  )
}
