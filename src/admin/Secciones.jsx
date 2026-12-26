// Promociones, claves, usuarios, correos e historial.
import { useState } from 'react'
import { Aviso, Caja, Tabla, useAccion, useDatos, cuando, dolares, botonChico } from './comunes.jsx'
import Boton from '../components/ui/Boton.jsx'
import Campo, { claseCampo } from '../components/ui/Campo.jsx'
import { api } from '../api.js'

const enviar = (tarea) => async (e) => {
  e.preventDefault()
  const formulario = e.currentTarget
  if (await tarea(Object.fromEntries(new FormData(formulario)))) formulario.reset()
}

const hoy = () => new Date().toLocaleDateString('sv')

export function Promos() {
  const promos = useDatos('/admin/promos')
  const tienda = useDatos('/tienda')
  const { aviso, hacer } = useAccion(promos.recargar)

  if (promos.error) return <Aviso aviso={{ texto: promos.error }} />
  if (!promos.datos || !tienda.datos) return <p className="text-niebla">Cargando…</p>
  const nombre = (id) => tienda.datos.juegos.find((j) => j.id === id)?.nombre ?? id

  return (
    <div className="flex flex-col gap-4">
      <Aviso aviso={aviso} />
      <Caja titulo="Nueva promoción">
        <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end" onSubmit={enviar((d) => hacer(() => api('/admin/promos', d), 'Promoción creada.'))}>
          <Campo etiqueta="Juego" como="select" name="juegoId" required className="lg:col-span-2">
            {tienda.datos.juegos.map((j) => (
              <option key={j.id} value={j.id}>
                {j.nombre}
              </option>
            ))}
          </Campo>
          <Campo etiqueta="Descuento %" name="descuento" type="number" min="1" max="90" required />
          <Campo etiqueta="Desde" name="inicio" type="date" defaultValue={hoy()} required />
          <Campo etiqueta="Hasta" name="fin" type="date" min={hoy()} required />
          <Boton type="submit" className="lg:col-start-5">
            Crear
          </Boton>
        </form>
        <Tabla columnas={['Juego', 'Descuento', 'Desde', 'Hasta', '']} vacio={promos.datos.promos.length ? '' : 'No hay promociones.'}>
          {promos.datos.promos.map((p) => (
            <tr key={p.id}>
              <td>{nombre(p.juegoId)}</td>
              <td>-{p.descuento} %</td>
              <td>{cuando(p.inicio)}</td>
              <td>{cuando(p.fin)}</td>
              <td>
                <button type="button" className={botonChico} onClick={() => hacer(() => api(`/admin/promos/${p.id}`, {}, 'DELETE'), 'Promoción quitada.')}>
                  Quitar
                </button>
              </td>
            </tr>
          ))}
        </Tabla>
      </Caja>

      <Caja titulo="Cupones de descuento">
        <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end" onSubmit={enviar((d) => hacer(() => api('/admin/cupones', d), 'Cupón creado.'))}>
          <Campo etiqueta="Código" name="codigo" required maxLength={30} />
          <Campo etiqueta="Descuento %" name="descuento" type="number" min="1" max="90" required />
          <Campo etiqueta="Usos máximos" name="usosMax" type="number" min="1" defaultValue="100" required />
          <Campo etiqueta="Caduca" name="caduca" type="date" min={hoy()} required />
          <Boton type="submit">Crear</Boton>
        </form>
        <Tabla columnas={['Código', 'Descuento', 'Usos', 'Caduca', '']} vacio={promos.datos.cupones.length ? '' : 'No hay cupones.'}>
          {promos.datos.cupones.map((c) => (
            <tr key={c.codigo}>
              <td>{c.codigo}</td>
              <td>-{c.descuento} %</td>
              <td>
                {c.usos} de {c.usosMax}
              </td>
              <td>{cuando(c.caduca)}</td>
              <td>
                <button type="button" className={botonChico} onClick={() => hacer(() => api(`/admin/cupones/${c.codigo}`, {}, 'DELETE'), 'Cupón quitado.')}>
                  Quitar
                </button>
              </td>
            </tr>
          ))}
        </Tabla>
      </Caja>
    </div>
  )
}

export function Claves() {
  const { datos, error, recargar } = useDatos('/admin/claves')
  const { aviso, hacer } = useAccion(recargar)

  if (error) return <Aviso aviso={{ texto: error }} />
  if (!datos) return <p className="text-niebla">Cargando…</p>

  return (
    <div className="flex flex-col gap-4">
      <Aviso aviso={aviso} />
      <Caja titulo="Cargar claves">
        <form className="grid gap-3" onSubmit={enviar((d) => hacer(() => api('/admin/claves', d), (r) => `${r.nuevas} claves añadidas.`))}>
          <Campo etiqueta="Juego" como="select" name="juegoId" required>
            {datos.juegos.map((j) => (
              <option key={j.id} value={j.id}>
                {j.nombre}
              </option>
            ))}
          </Campo>
          <Campo etiqueta="Claves, una por línea" como="textarea" name="codigos" rows="4" required />
          <Boton type="submit" className="justify-self-start">
            Añadir claves
          </Boton>
        </form>
      </Caja>
      <Caja titulo="Existencias">
        <Tabla columnas={['Juego', 'Libres', 'Entregadas', 'Aviso']}>
          {datos.juegos.map((j) => (
            <tr key={j.id}>
              <td>{j.nombre}</td>
              <td>{j.libres}</td>
              <td>{j.total - j.libres}</td>
              <td>{j.total === 0 ? 'Sin claves cargadas' : j.libres === 0 ? '⚠ Agotado' : j.libres <= 3 ? '⚠ Quedan pocas' : 'Bien'}</td>
            </tr>
          ))}
        </Tabla>
      </Caja>
    </div>
  )
}

export function Usuarios({ yo }) {
  const { datos, error, recargar } = useDatos('/admin/usuarios')
  const { aviso, hacer } = useAccion(recargar)
  const [busqueda, setBusqueda] = useState('')

  if (error) return <Aviso aviso={{ texto: error }} />
  if (!datos) return <p className="text-niebla">Cargando…</p>
  const texto = busqueda.trim().toLowerCase()
  const lista = datos.usuarios.filter((u) => `${u.nombre} ${u.correo}`.toLowerCase().includes(texto))

  return (
    <div className="flex flex-col gap-4">
      <Aviso aviso={aviso} />
      <Caja titulo={`Usuarios registrados (${datos.usuarios.length})`}>
        <input type="search" aria-label="Buscar usuario" placeholder="Buscar por nombre o correo" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} className={`${claseCampo} mb-3`} />
        <Tabla columnas={['Nombre', 'Correo', 'Registro', 'Compras', 'Rol', 'Acciones']} vacio={lista.length ? '' : 'Nadie coincide.'}>
          {lista.slice(0, 100).map((u) => (
            <tr key={u.id}>
              <td>
                {u.nombre}
                {u.bloqueado && <span className="block text-cielo">⚠ Bloqueado</span>}
              </td>
              <td>{u.correo}</td>
              <td>{new Date(u.creado).toLocaleDateString('es')}</td>
              <td>
                {u.pedidos} · {dolares(u.gastado)}
              </td>
              <td>{u.rol === 'admin' ? 'Administrador' : 'Cliente'}</td>
              <td className="whitespace-nowrap">
                {u.id !== yo && (
                  <>
                    <button
                      type="button"
                      className={botonChico}
                      onClick={() => {
                        const rol = u.rol === 'admin' ? 'cliente' : 'admin'
                        if (window.confirm(`¿Cambiar el rol de ${u.correo} a ${rol}?`)) hacer(() => api(`/admin/usuarios/${u.id}`, { rol }), 'Rol cambiado.')
                      }}
                    >
                      {u.rol === 'admin' ? 'Hacer cliente' : 'Hacer admin'}
                    </button>{' '}
                    <button type="button" className={botonChico} onClick={() => hacer(() => api(`/admin/usuarios/${u.id}`, { bloqueado: !u.bloqueado }), u.bloqueado ? 'Cuenta desbloqueada.' : 'Cuenta bloqueada.')}>
                      {u.bloqueado ? 'Desbloquear' : 'Bloquear'}
                    </button>{' '}
                  </>
                )}
                <button type="button" className={botonChico} onClick={() => hacer(() => api(`/admin/usuarios/${u.id}/recuperar`, {}), 'Enlace de contraseña generado.')}>
                  Enviar cambio de clave
                </button>
              </td>
            </tr>
          ))}
        </Tabla>
        {lista.length > 100 && <p className="mt-2 text-sm text-niebla">Se muestran 100. Usa el buscador.</p>}
      </Caja>
    </div>
  )
}

export function Correos() {
  const { datos, error } = useDatos('/admin/correos')
  const [abierto, setAbierto] = useState(null)

  if (error) return <Aviso aviso={{ texto: error }} />
  if (!datos) return <p className="text-niebla">Cargando…</p>
  const estados = { enviado: 'Enviado', guardado: 'Guardado, sin envío', error: '⚠ Falló el envío', n8n: 'Entregado a N8N' }

  return (
    <div className="flex flex-col gap-4">
      {abierto && (
        <Caja
          titulo={abierto.asunto}
          extra={
            <button type="button" className={botonChico} onClick={() => setAbierto(null)}>
              Cerrar vista
            </button>
          }
        >
          <iframe title="Vista del correo" sandbox="" srcDoc={abierto.html} className="h-[32rem] w-full rounded-xl bg-noche" />
        </Caja>
      )}
      <Caja titulo="Correos generados">
        <Tabla columnas={['Fecha', 'Para', 'Asunto', 'Estado', '']} vacio={datos.correos.length ? '' : 'Todavía no hay correos.'}>
          {datos.correos.map((c) => (
            <tr key={c.id}>
              <td className="whitespace-nowrap">{cuando(c.creado)}</td>
              <td>{c.para}</td>
              <td>{c.asunto}</td>
              <td>{estados[c.estado]}</td>
              <td>
                <button type="button" className={botonChico} onClick={() => setAbierto(c)}>
                  Ver
                </button>
              </td>
            </tr>
          ))}
        </Tabla>
      </Caja>
    </div>
  )
}

export function Historial() {
  const { datos, error } = useDatos('/admin/historial')

  if (error) return <Aviso aviso={{ texto: error }} />
  if (!datos) return <p className="text-niebla">Cargando…</p>

  return (
    <Caja titulo="Cambios hechos por administradores">
      <Tabla columnas={['Fecha', 'Quién', 'Qué', 'Detalle']} vacio={datos.cambios.length ? '' : 'Todavía no hay cambios.'}>
        {datos.cambios.map((c) => (
          <tr key={c.id}>
            <td className="whitespace-nowrap">{cuando(c.creado)}</td>
            <td>{c.autor}</td>
            <td>{c.accion}</td>
            <td>{c.detalle}</td>
          </tr>
        ))}
      </Tabla>
    </Caja>
  )
}
