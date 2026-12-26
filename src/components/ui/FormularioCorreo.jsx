import { useId } from 'react'
import Boton from './Boton.jsx'

// Pide un correo y se lo pasa a quien lo usa.
export default function FormularioCorreo({ boton, alEnviar, variante, enFila = false }) {
  const id = useId()

  return (
    <form
      className={`flex gap-3 ${enFila ? 'flex-col sm:flex-row sm:items-end' : 'flex-col'}`}
      onSubmit={async (e) => {
        e.preventDefault()
        const formulario = e.currentTarget
        try {
          await alEnviar(new FormData(formulario).get('correo'))
          formulario.reset()
        } catch (error) {
          window.alert(error.message)
        }
      }}
    >
      <label htmlFor={id} className="flex min-w-0 flex-1 flex-col gap-1">
        Correo electrónico
        <input
          id={id}
          name="correo"
          type="email"
          required
          autoComplete="email"
          className="min-h-12 w-full rounded-xl border border-crema/20 bg-noche px-3 text-crema focus:border-hielo"
        />
      </label>
      <Boton type="submit" icono="flecha" variante={variante}>
        {boton}
      </Boton>
    </form>
  )
}
