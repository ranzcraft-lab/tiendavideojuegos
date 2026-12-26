// Catálogo: añadir, editar, ocultar o eliminar y cambiar el orden.
import { useState } from 'react'
import { Aviso, Caja, Tabla, useAccion, useDatos, dolares, botonChico } from './comunes.jsx'
import Boton from '../components/ui/Boton.jsx'
import Campo from '../components/ui/Campo.jsx'
import { generos } from '../data/generos.js'
import { api } from '../api.js'

const vacio = { nombre: '', precio: '', frase: '', historia: '', generos: [], appid: '', portada: '', visible: true }

function Formulario({ juego, alGuardar, alCancelar }) {
  const [datos, setDatos] = useState(juego)
  const campo = (nombre) => ({ value: datos[nombre] ?? '', onChange: (e) => setDatos({ ...datos, [nombre]: e.target.value }) })
  const marcar = (id) => setDatos({ ...datos, generos: datos.generos.includes(id) ? datos.generos.filter((g) => g !== id) : [...datos.generos, id] })

  return (
    <Caja titulo={juego.id ? `Editar ${juego.nombre}` : 'Añadir un juego'}>
      <form
        className="grid gap-3 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault()
          alGuardar(datos)
        }}
      >
        <Campo etiqueta="Nombre" required maxLength={120} {...campo('nombre')} />
        <Campo etiqueta="Precio en dólares" type="number" min="0" step="0.01" required {...campo('precio')} />
        <Campo etiqueta="Número de Steam (opcional, trae la portada)" type="number" min="1" {...campo('appid')} />
        <Campo etiqueta="Portada propia (dirección https, opcional)" type="url" {...campo('portada')} />
        <Campo etiqueta="Frase corta" className="sm:col-span-2" maxLength={300} {...campo('frase')} />
        <Campo etiqueta="Descripción" como="textarea" rows="3" className="sm:col-span-2" maxLength={2000} {...campo('historia')} />
        <fieldset className="flex flex-wrap gap-3 sm:col-span-2">
          <legend className="mb-1">Géneros</legend>
          {generos.map((g) => (
            <label key={g.id} className="flex min-h-10 items-center gap-2">
              <input type="checkbox" className="size-4 accent-azul" checked={datos.generos.includes(g.id)} onChange={() => marcar(g.id)} />
              {g.nombre}
            </label>
          ))}
        </fieldset>
        <label className="flex min-h-10 items-center gap-2 sm:col-span-2">
          <input type="checkbox" className="size-4 accent-azul" checked={datos.visible} onChange={(e) => setDatos({ ...datos, visible: e.target.checked })} />
          Visible en la tienda
        </label>
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <Boton type="submit" icono="check">
            Guardar
          </Boton>
          <Boton variante="secundario" onClick={alCancelar}>
            Cancelar
          </Boton>
        </div>
      </form>
    </Caja>
  )
}

export default function Juegos() {
  const { datos, error, recargar } = useDatos('/tienda')
  const { aviso, hacer } = useAccion(recargar)
  const [editando, setEditando] = useState(null)

  if (error) return <Aviso aviso={{ texto: error }} />
  if (!datos) return <p className="text-niebla">Cargando…</p>
  const juegos = datos.juegos

  const mover = (i, paso) => {
    const ids = juegos.map((j) => j.id)
    ;[ids[i], ids[i + paso]] = [ids[i + paso], ids[i]]
    hacer(() => api('/admin/juegos-orden', { ids }), 'Orden cambiado.')
  }

  const guardar = async (juego) => {
    const ruta = juego.id ? `/admin/juegos/${juego.id}` : '/admin/juegos'
    if (await hacer(() => api(ruta, juego))) setEditando(null)
  }

  return (
    <div className="flex flex-col gap-4">
      <Aviso aviso={aviso} />
      {editando ? (
        <Formulario key={editando.id ?? 'nuevo'} juego={editando} alGuardar={guardar} alCancelar={() => setEditando(null)} />
      ) : (
        <Boton className="self-start" icono="mas" onClick={() => setEditando(vacio)}>
          Añadir juego
        </Boton>
      )}
      <Caja titulo={`Catálogo (${juegos.length})`}>
        <Tabla columnas={['Orden', 'Juego', 'Precio', 'Estado', 'Acciones']} vacio={juegos.length ? '' : 'Todavía no hay juegos.'}>
          {juegos.map((j, i) => (
            <tr key={j.id}>
              <td className="whitespace-nowrap">
                <button type="button" className={botonChico} aria-label={`Subir ${j.nombre}`} disabled={i === 0} onClick={() => mover(i, -1)}>
                  ↑
                </button>{' '}
                <button type="button" className={botonChico} aria-label={`Bajar ${j.nombre}`} disabled={i === juegos.length - 1} onClick={() => mover(i, 1)}>
                  ↓
                </button>
              </td>
              <td>{j.nombre}</td>
              <td>{dolares(j.precio)}</td>
              <td>{j.visible ? 'A la venta' : 'Oculto'}</td>
              <td className="whitespace-nowrap">
                <button type="button" className={botonChico} onClick={() => setEditando({ ...j, appid: j.appid ?? '' })}>
                  Editar
                </button>{' '}
                <button
                  type="button"
                  className={botonChico}
                  onClick={() => {
                    if (window.confirm(`¿Eliminar «${j.nombre}»? Si ya tiene ventas, solo se ocultará.`)) {
                      hacer(() => api(`/admin/juegos/${j.id}`, {}, 'DELETE'), (r) => (r.ocultado ? 'Tiene ventas: quedó oculto.' : 'Juego eliminado.'))
                    }
                  }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </Tabla>
      </Caja>
    </div>
  )
}
