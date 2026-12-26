// CRM interno. El servidor vuelve a comprobar el rol en cada petición.
import { useState } from 'react'
import Analiticas from './Analiticas.jsx'
import Juegos from './Juegos.jsx'
import { Promos, Claves, Usuarios, Correos, Historial } from './Secciones.jsx'
import { Resenas, Reembolsos } from './Comunidad.jsx'
import { botonChico } from './comunes.jsx'
import Logo from '../components/ui/Logo.jsx'
import VentanaAcceso from '../components/ventanas/VentanaAcceso.jsx'
import { useCuenta } from '../context/cuenta.js'

const apartados = [
  { id: 'analiticas', nombre: 'Analíticas', Vista: Analiticas },
  { id: 'juegos', nombre: 'Juegos', Vista: Juegos },
  { id: 'promos', nombre: 'Promociones', Vista: Promos },
  { id: 'claves', nombre: 'Claves', Vista: Claves },
  { id: 'resenas', nombre: 'Reseñas', Vista: Resenas },
  { id: 'reembolsos', nombre: 'Reembolsos', Vista: Reembolsos },
  { id: 'usuarios', nombre: 'Usuarios', Vista: Usuarios },
  { id: 'correos', nombre: 'Correos', Vista: Correos },
  { id: 'historial', nombre: 'Historial', Vista: Historial },
]

export default function Panel() {
  const { usuario, listo, salir } = useCuenta()
  const [actual, setActual] = useState('analiticas')
  const { Vista } = apartados.find((a) => a.id === actual)
  // Recarga completa para que la tienda lea los cambios.
  const volver = () => window.location.assign(window.location.pathname)

  if (!listo) return <p className="p-10 text-center text-humo">Cargando…</p>

  if (usuario?.rol !== 'admin') {
    return (
      <main className="mx-auto flex max-w-sm flex-col gap-4 px-5 py-16">
        <h1 className="text-2xl">Panel de administración</h1>
        {usuario ? <p className="text-humo">Tu cuenta es de cliente: no tiene acceso a esta zona.</p> : <VentanaAcceso />}
        <button type="button" className={botonChico} onClick={volver}>
          Volver a la tienda
        </button>
      </main>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-8">
      <header className="mb-5 flex flex-wrap items-center gap-3">
        <Logo />
        <h1 className="text-xl">Panel</h1>
        <span className="ml-auto text-sm text-humo">{usuario.correo}</span>
        <button type="button" className={botonChico} onClick={volver}>
          Ver la tienda
        </button>
        <button type="button" className={botonChico} onClick={salir}>
          Cerrar sesión
        </button>
      </header>
      <nav aria-label="Panel" className="mb-5 flex flex-wrap gap-2">
        {apartados.map((a) => (
          <button
            key={a.id}
            type="button"
            aria-current={actual === a.id ? 'page' : undefined}
            onClick={() => setActual(a.id)}
            className="min-h-11 rounded-xl px-4 font-semibold transition-colors hover:bg-crema/10 aria-[current=page]:bg-coral aria-[current=page]:text-noche"
          >
            {a.nombre}
          </button>
        ))}
      </nav>
      <main>
        <Vista yo={usuario.id} />
      </main>
    </div>
  )
}
