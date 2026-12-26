import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/orbitron/wght.css'
import '@fontsource-variable/space-grotesk/wght.css'
import 'aos/dist/aos.css'
import './index.css'
import App from './App.jsx'
import { conectar } from './api.js'
import { aplicarTienda } from './data/juegos.js'

// La luz de botones y tarjetas sigue al puntero (ver .btn y .tarjeta-luz en index.css).
document.addEventListener(
  'pointermove',
  (e) => {
    const pieza = e.target.closest?.('.btn, .tarjeta-luz')
    if (!pieza) return
    const caja = pieza.getBoundingClientRect()
    pieza.style.setProperty('--mx', `${e.clientX - caja.left}px`)
    pieza.style.setProperty('--my', `${e.clientY - caja.top}px`)
  },
  { passive: true },
)

// Primero el catálogo de la base de datos; si no hay servidor, el de ejemplo.
conectar().then((tienda) => {
  if (tienda) aplicarTienda(tienda)
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
