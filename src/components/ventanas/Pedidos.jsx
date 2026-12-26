// Historial de compras, con solicitud de reembolso.
import { useState } from 'react'
import { claseCampo } from '../ui/Campo.jsx'
import { useCuenta } from '../../context/cuenta.js'
import { precio } from '../../config/marca.js'
import { api } from '../../api.js'

const estados = { pendiente: 'Reembolso en revisión', aprobado: 'Reembolsado', rechazado: 'Reembolso no aprobado' }
const boton = 'min-h-11 text-sm text-durazno underline underline-offset-4'

function Linea({ linea, reembolsable }) {
  const { recargar } = useCuenta()
  const [abierto, setAbierto] = useState(false)
  const [error, setError] = useState('')

  return (
    <li className="py-1">
      <div className="flex flex-wrap items-center justify-between gap-x-3">
        <span>
          {linea.nombre} <span className="text-humo">{precio(linea.precio)}</span>
          {linea.regaloPara && <span className="block text-sm text-humo">Regalo para {linea.regaloPara}</span>}
        </span>
        {linea.reembolso ? (
          <span className="text-sm text-hielo">{estados[linea.reembolso]}</span>
        ) : (
          reembolsable && (
            <button type="button" className={boton} aria-expanded={abierto} onClick={() => setAbierto((a) => !a)}>
              Pedir reembolso
            </button>
          )
        )}
      </div>
      {abierto && !linea.reembolso && (
        <form
          className="mt-1 flex flex-wrap gap-2"
          onSubmit={async (e) => {
            e.preventDefault()
            const { motivo } = Object.fromEntries(new FormData(e.currentTarget))
            try {
              await api('/reembolsos', { lineaId: linea.id, motivo })
              await recargar()
            } catch (fallo) {
              setError(fallo.message)
            }
          }}
        >
          <input name="motivo" required maxLength={300} aria-label={`Motivo del reembolso de ${linea.nombre}`} placeholder="¿Por qué lo devuelves?" className={`${claseCampo} flex-1`} />
          <button type="submit" className="min-h-12 rounded-xl bg-coral px-4 font-semibold text-noche">
            Enviar
          </button>
          {error && (
            <p role="alert" className="w-full text-sm">
              {error}
            </p>
          )}
        </form>
      )}
    </li>
  )
}

export default function Pedidos() {
  const { pedidos } = useCuenta()

  return (
    <details className="rounded-xl border border-crema/10 p-3">
      <summary className="min-h-8 cursor-pointer font-semibold text-durazno">Mis compras ({pedidos.length})</summary>
      {pedidos.length === 0 && <p className="mt-2 text-humo">Todavía no has comprado nada.</p>}
      <ul className="mt-2 flex max-h-64 flex-col gap-3 overflow-y-auto">
        {pedidos.map((p) => (
          <li key={p.id}>
            <p className="text-sm text-humo">
              Pedido n.º {p.id} · {new Date(p.creado).toLocaleDateString('es', { dateStyle: 'medium' })} · {precio(p.total)}
            </p>
            <ul>
              {p.lineas.map((l) => (
                <Linea key={l.id} linea={l} reembolsable={p.reembolsable} />
              ))}
            </ul>
          </li>
        ))}
      </ul>
      {pedidos.length > 0 && <p className="mt-2 text-sm text-humo">Puedes pedir el reembolso durante 14 días. Lo revisamos caso por caso.</p>}
    </details>
  )
}
