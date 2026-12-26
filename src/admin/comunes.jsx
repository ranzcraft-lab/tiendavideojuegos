// Piezas compartidas del panel.
import { useCallback, useEffect, useState } from 'react'
import { api } from '../api.js'

export function useDatos(ruta) {
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState('')

  const recargar = useCallback(
    () =>
      api(ruta).then(
        (d) => {
          setDatos(d)
          setError('')
        },
        (e) => setError(e.message),
      ),
    [ruta],
  )

  useEffect(() => {
    recargar()
  }, [recargar])

  return { datos, error, recargar }
}

// Ejecuta un cambio, avisa del resultado y vuelve a leer los datos.
export function useAccion(recargar) {
  const [aviso, setAviso] = useState(null)

  const hacer = async (tarea, mensaje = 'Guardado.') => {
    try {
      const resultado = await tarea()
      await recargar()
      setAviso({ bien: true, texto: typeof mensaje === 'function' ? mensaje(resultado) : mensaje })
      return true
    } catch (error) {
      setAviso({ bien: false, texto: error.message })
      return false
    }
  }

  return { aviso, hacer }
}

export const Aviso = ({ aviso }) =>
  aviso && (
    <p role={aviso.bien ? 'status' : 'alert'} className={`rounded-xl border p-3 ${aviso.bien ? 'border-hielo/50 text-hielo' : 'border-coral'}`}>
      {aviso.texto}
    </p>
  )

export const Caja = ({ titulo, extra, children, className = '' }) => (
  <section className={`min-w-0 rounded-2xl border border-crema/10 bg-ciruela p-4 sm:p-5 ${className}`} style={{ backgroundImage: 'none' }}>
    {(titulo || extra) && (
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base">{titulo}</h2>
        {extra}
      </div>
    )}
    {children}
  </section>
)

export const Tabla = ({ columnas, children, vacio }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[34rem] text-left text-sm">
      <thead>
        <tr className="text-humo">
          {columnas.map((c) => (
            <th key={c} scope="col" className="border-b border-crema/15 px-2 py-2 font-medium">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="[&_td]:border-b [&_td]:border-crema/8 [&_td]:px-2 [&_td]:py-2">{children}</tbody>
    </table>
    {vacio && <p className="py-6 text-center text-humo">{vacio}</p>}
  </div>
)

export const botonChico =
  'min-h-10 rounded-lg border border-crema/25 px-3 text-sm transition-colors hover:border-coral hover:bg-coral hover:text-noche disabled:pointer-events-none disabled:opacity-40'

export const cuando = (valor) => new Date(valor).toLocaleString('es', { dateStyle: 'short', timeStyle: 'short' })
export const dolares = (n) => `$${n.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
