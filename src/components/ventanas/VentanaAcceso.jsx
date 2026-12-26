import { useState } from 'react'
import Boton from '../ui/Boton.jsx'
import Campo from '../ui/Campo.jsx'
import Pedidos from './Pedidos.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { useCuenta } from '../../context/cuenta.js'
import { juegoPorId } from '../../data/juegos.js'
import { api } from '../../api.js'

const enlace = 'min-h-11 text-cielo underline underline-offset-4'

function MiCuenta() {
  const { usuario, deseos, biblioteca, salir, recargar } = useCuenta()
  const { abrir, irA, cerrar } = useVentanas()
  const [aviso, setAviso] = useState('')
  const lista = deseos.map(juegoPorId).filter(Boolean)

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-lg font-semibold">{usuario.nombre}</p>
        <p className="text-niebla">
          {usuario.correo} · {usuario.rol === 'admin' ? 'Administrador' : 'Cliente'} · desde{' '}
          {new Date(usuario.creado).toLocaleDateString('es', { dateStyle: 'medium' })}
        </p>
      </div>

      {usuario.rol === 'admin' && (
        <Boton
          icono="flecha"
          onClick={() => {
            cerrar()
            // La ventana se cierra con «Atrás»; después se cambia de página.
            setTimeout(() => (window.location.hash = '#/admin'), 250)
          }}
        >
          Abrir el panel de administración
        </Boton>
      )}
      <Boton variante="secundario" icono="biblioteca" onClick={() => irA('biblioteca')}>
        Mi biblioteca ({biblioteca.length})
      </Boton>

      <div>
        <h3 className="mb-1 text-base text-cielo">Lista de deseos</h3>
        {lista.length === 0 ? (
          <p className="text-niebla">Marca el corazón en la ficha de un juego y aparecerá aquí.</p>
        ) : (
          <ul>
            {lista.map((juego) => (
              <li key={juego.id}>
                <button type="button" onClick={() => abrir('juego', { id: juego.id })} className={enlace}>
                  {juego.nombre}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Pedidos />

      <label className="flex min-h-11 items-start gap-3 text-sm">
        <input
          type="checkbox"
          checked={Boolean(usuario.aceptaAvisos)}
          onChange={async (e) => {
            try {
              await api('/preferencias', { aceptaAvisos: e.target.checked })
              await recargar()
            } catch (error) {
              setAviso(error.message)
            }
          }}
          className="mt-1 size-4 accent-azul"
        />
        <span>Recibir avisos de mi carrito y de rebajas en mi lista de deseos.</span>
      </label>

      <div className="flex flex-wrap justify-between gap-2 border-t border-nieve/10 pt-3">
        <button
          type="button"
          className={enlace}
          onClick={async () => {
            try {
              await api('/clave/olvide', { correo: usuario.correo })
              setAviso('Te enviamos un enlace para cambiar la contraseña. Caduca en 30 minutos.')
            } catch (error) {
              setAviso(error.message)
            }
          }}
        >
          Cambiar contraseña
        </button>
        <button type="button" className={enlace} onClick={salir}>
          Cerrar sesión
        </button>
      </div>
      {aviso && (
        <p role="status" className="rounded-xl border border-lima/40 p-3 text-lima">
          {aviso}
        </p>
      )}
    </div>
  )
}

const modos = {
  entrar: { boton: 'Entrar', frase: 'Entra para comprar y ver tu biblioteca.' },
  crear: { boton: 'Crear mi cuenta', frase: 'Crea tu cuenta de cliente.' },
  olvide: { boton: 'Enviarme el enlace', frase: 'Escribe tu correo y te enviamos un enlace para elegir otra contraseña.' },
}

export default function VentanaAcceso() {
  const { usuario, conServidor, entrar, registrar } = useCuenta()
  const { cerrar, abrir, irA, abierta } = useVentanas()
  const [modo, setModo] = useState('entrar')
  const [ocupado, setOcupado] = useState(false)
  const [error, setError] = useState('')
  const [enviado, setEnviado] = useState(false)

  if (!conServidor) {
    return (
      <div className="flex flex-col gap-4 text-center">
        <p className="text-niebla">Las cuentas necesitan la base de datos, que ahora no está conectada.</p>
        <Boton onClick={() => (abierta ? cerrar() : irA('contenido'))}>Entendido</Boton>
      </div>
    )
  }
  if (usuario) return <MiCuenta />

  const cambiar = (nuevo) => {
    setModo(nuevo)
    setError('')
    setEnviado(false)
  }

  const enviar = async (e) => {
    e.preventDefault()
    const datos = Object.fromEntries(new FormData(e.currentTarget))
    setOcupado(true)
    setError('')
    try {
      if (modo === 'entrar') await entrar(datos)
      else if (modo === 'crear') await registrar({ ...datos, aceptaAvisos: datos.aceptaAvisos === 'on' })
      else {
        await api('/clave/olvide', datos)
        setEnviado(true)
      }
    } catch (fallo) {
      setError(fallo.message)
    } finally {
      setOcupado(false)
    }
  }

  return (
    <form key={modo} className="flex flex-col gap-4" onSubmit={enviar}>
      <p className="text-niebla">{modos[modo].frase}</p>
      {modo === 'crear' && <Campo etiqueta="Nombre" name="nombre" required maxLength={80} autoComplete="name" />}
      <Campo etiqueta="Correo electrónico" name="correo" type="email" required autoComplete="email" />
      {modo !== 'olvide' && (
        <Campo
          etiqueta={modo === 'crear' ? 'Contraseña (mínimo 8 caracteres)' : 'Contraseña'}
          name="clave"
          type="password"
          required
          minLength={modo === 'crear' ? 8 : undefined}
          autoComplete={modo === 'crear' ? 'new-password' : 'current-password'}
        />
      )}
      {modo === 'crear' && (
        <>
          <label className="flex min-h-11 items-start gap-3 text-sm">
            <input type="checkbox" required className="mt-1 size-4 accent-azul" />
            <span>
              Acepto los{' '}
              <button type="button" className="text-cielo underline" onClick={() => abrir('texto', { clave: 'terminos' })}>
                términos
              </button>{' '}
              y la{' '}
              <button type="button" className="text-cielo underline" onClick={() => abrir('texto', { clave: 'privacidad' })}>
                política de privacidad
              </button>
              .
            </span>
          </label>
          <label className="flex min-h-11 items-start gap-3 text-sm">
            <input type="checkbox" name="aceptaAvisos" className="mt-1 size-4 accent-azul" />
            <span>Quiero avisos de mi carrito y de rebajas en mi lista de deseos (opcional).</span>
          </label>
        </>
      )}
      {error && (
        <p role="alert" className="rounded-xl border border-azul p-3">
          {error}
        </p>
      )}
      {enviado && (
        <p role="status" className="rounded-xl border border-lima/40 p-3 text-lima">
          Si hay una cuenta con ese correo, recibirá el enlace.
        </p>
      )}
      <Boton type="submit" icono="flecha" disabled={ocupado}>
        {ocupado ? 'Un momento…' : modos[modo].boton}
      </Boton>
      <div className="flex flex-wrap justify-between gap-2">
        {modo === 'entrar' ? (
          <>
            <button type="button" className={enlace} onClick={() => cambiar('crear')}>
              Crear cuenta
            </button>
            <button type="button" className={enlace} onClick={() => cambiar('olvide')}>
              Olvidé mi contraseña
            </button>
          </>
        ) : (
          <button type="button" className={enlace} onClick={() => cambiar('entrar')}>
            Ya tengo cuenta
          </button>
        )}
      </div>
    </form>
  )
}
