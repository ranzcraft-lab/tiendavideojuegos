import { lazy, Suspense, useEffect, useSyncExternalStore } from 'react'
import AOS from 'aos'
import ModalProvider from './context/ModalProvider.jsx'
import CarritoProvider from './context/CarritoProvider.jsx'
import CuentaProvider from './context/CuentaProvider.jsx'
import ClaveNueva from './components/ClaveNueva.jsx'
import IntroLogo from './components/IntroLogo.jsx'
import BotonArriba from './components/BotonArriba.jsx'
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
import Comunidad from './components/secciones/Comunidad.jsx'
import Cierre from './components/secciones/Cierre.jsx'

const Panel = lazy(() => import('./admin/Panel.jsx'))

const escuchar = (avisar) => {
  window.addEventListener('hashchange', avisar)
  return () => window.removeEventListener('hashchange', avisar)
}

function Tienda() {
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
        <a href="#contenido" className="saltar">
          Saltar al contenido
        </a>
        <Navegacion />
        <main id="contenido">
          <h1 className="sr-only">Umbral, tienda de videojuegos digitales</h1>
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
          <Comunidad />
        </main>
        <Cierre />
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
        <Tienda />
      )}
      {!token && <BotonArriba />}
    </CuentaProvider>
  )
}
