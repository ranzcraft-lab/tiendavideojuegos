// Moderación de reseñas y solicitudes de reembolso.
import { Aviso, Caja, Tabla, useAccion, useDatos, cuando, dolares, botonChico } from './comunes.jsx'
import { api } from '../api.js'

export function Resenas() {
  const { datos, error, recargar } = useDatos('/admin/resenas')
  const { aviso, hacer } = useAccion(recargar)

  if (error) return <Aviso aviso={{ texto: error }} />
  if (!datos) return <p className="text-niebla">Cargando…</p>

  return (
    <div className="flex flex-col gap-4">
      <Aviso aviso={aviso} />
      <Caja titulo="Reseñas de clientes">
        <p className="mb-3 text-sm text-niebla">Oculta solo las que insultan, son spam o publican datos personales. No ocultes una reseña por ser negativa.</p>
        <Tabla columnas={['Fecha', 'Juego', 'Cliente', 'Voto', 'Reseña', '']} vacio={datos.resenas.length ? '' : 'Todavía no hay reseñas.'}>
          {datos.resenas.map((r) => (
            <tr key={r.id} className={r.oculta ? 'text-niebla' : ''}>
              <td className="whitespace-nowrap">{cuando(r.creado)}</td>
              <td>{r.juego}</td>
              <td>{r.correo}</td>
              <td>{r.recomienda ? '▲ Sí' : '▼ No'}</td>
              <td className="max-w-xs break-words">
                {r.texto}
                {r.oculta && <span className="block text-cielo">Oculta</span>}
              </td>
              <td>
                <button type="button" className={botonChico} onClick={() => hacer(() => api(`/admin/resenas/${r.id}`, { oculta: !r.oculta }), r.oculta ? 'Reseña visible.' : 'Reseña oculta.')}>
                  {r.oculta ? 'Mostrar' : 'Ocultar'}
                </button>
              </td>
            </tr>
          ))}
        </Tabla>
      </Caja>
    </div>
  )
}

export function Reembolsos() {
  const { datos, error, recargar } = useDatos('/admin/reembolsos')
  const { aviso, hacer } = useAccion(recargar)
  const estados = { pendiente: 'Pendiente', aprobado: 'Aprobado', rechazado: 'Rechazado' }

  if (error) return <Aviso aviso={{ texto: error }} />
  if (!datos) return <p className="text-niebla">Cargando…</p>

  const resolver = (r, aprobar) => {
    if (window.confirm(`¿${aprobar ? 'Aprobar' : 'Rechazar'} el reembolso de ${r.nombre} a ${r.correo}? Se avisará por correo.`)) {
      hacer(() => api(`/admin/reembolsos/${r.id}`, { aprobar }), aprobar ? 'Reembolso aprobado.' : 'Reembolso rechazado.')
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Aviso aviso={aviso} />
      <Caja titulo="Solicitudes de reembolso">
        <p className="mb-3 text-sm text-niebla">Antes de aprobar, comprueba que la clave no se haya activado. Los pagos son simulados: no se mueve dinero.</p>
        <Tabla columnas={['Fecha', 'Cliente', 'Juego', 'Importe', 'Motivo', 'Estado']} vacio={datos.reembolsos.length ? '' : 'No hay solicitudes.'}>
          {datos.reembolsos.map((r) => (
            <tr key={r.id}>
              <td className="whitespace-nowrap">{cuando(r.creado)}</td>
              <td>{r.correo}</td>
              <td>{r.nombre}</td>
              <td>{dolares(r.importe)}</td>
              <td className="max-w-xs break-words">{r.motivo}</td>
              <td className="whitespace-nowrap">
                {r.estado === 'pendiente' ? (
                  <>
                    <button type="button" className={botonChico} onClick={() => resolver(r, true)}>
                      Aprobar
                    </button>{' '}
                    <button type="button" className={botonChico} onClick={() => resolver(r, false)}>
                      Rechazar
                    </button>
                  </>
                ) : (
                  estados[r.estado]
                )}
              </td>
            </tr>
          ))}
        </Tabla>
      </Caja>
    </div>
  )
}
