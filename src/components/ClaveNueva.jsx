// Pantalla a la que lleva el enlace del correo de recuperación.
import { useState } from 'react'
import Boton from './ui/Boton.jsx'
import Campo from './ui/Campo.jsx'
import Logo from './ui/Logo.jsx'
import { api } from '../api.js'

export default function ClaveNueva({ token }) {
  const [error, setError] = useState('')
  const [hecho, setHecho] = useState(false)

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 px-5">
      <Logo />
      <h1 className="text-2xl">Elige tu contraseña nueva</h1>
      {hecho ? (
        <p role="status" className="text-hielo">
          Cambiada. Ya puedes entrar con ella.
        </p>
      ) : (
        <form
          className="flex flex-col gap-4"
          onSubmit={async (e) => {
            e.preventDefault()
            const datos = new FormData(e.currentTarget)
            if (datos.get('clave') !== datos.get('repite')) return setError('Las dos contraseñas no coinciden.')
            try {
              await api('/clave/nueva', { token, clave: datos.get('clave') })
              setHecho(true)
            } catch (fallo) {
              setError(fallo.message)
            }
          }}
        >
          <Campo etiqueta="Contraseña nueva" name="clave" type="password" minLength={8} required autoComplete="new-password" />
          <Campo etiqueta="Repítela" name="repite" type="password" minLength={8} required autoComplete="new-password" />
          {error && (
            <p role="alert" className="rounded-xl border border-coral p-3">
              {error}
            </p>
          )}
          <Boton type="submit" icono="check">
            Guardar contraseña
          </Boton>
        </form>
      )}
      <Boton variante="secundario" onClick={() => window.location.assign(window.location.pathname)}>
        Ir a la tienda
      </Boton>
    </main>
  )
}
