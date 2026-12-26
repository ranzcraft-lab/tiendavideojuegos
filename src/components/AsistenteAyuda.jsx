// Asistente de ayuda con botones, abajo a la derecha. Si no resuelve, avisa a un técnico.
import { useEffect, useRef, useState } from 'react'
import Boton from './ui/Boton.jsx'
import Campo from './ui/Campo.jsx'
import Icono from './ui/Icono.jsx'
import { nodos } from '../data/ayuda.js'
import { useCuenta } from '../context/cuenta.js'
import { useVentanas } from '../context/ventanas.js'
import { api } from '../api.js'

const opcion = 'btn btn-chip min-h-11 px-3 text-left text-sm'
const deTienda = 'max-w-[90%] self-start rounded-2xl rounded-tl-sm bg-pizarra-alta px-3 py-2 text-sm'
const deCliente = 'max-w-[85%] self-end rounded-2xl rounded-tr-sm bg-azul px-3 py-2 text-sm text-white'

const resultados = {
  n8n: 'Listo. Tu consulta llegó al equipo técnico. Te responderán a',
  correo: 'Listo. Enviamos tu consulta al equipo técnico. Te responderán a',
  guardado: 'Guardamos tu consulta, pero el aviso al equipo aún no está configurado. Cuando la revisen te escribirán a',
}

function Tecnico({ camino, alEnviar }) {
  const { usuario, conServidor } = useCuenta()
  const [ocupado, setOcupado] = useState(false)
  const [error, setError] = useState('')
  const formulario = useRef(null)

  // Que se vea desde el principio, no desde el botón de enviar.
  useEffect(() => {
    formulario.current?.scrollIntoView({ block: 'start' })
  }, [])

  if (!conServidor) return <p className={deTienda}>Ahora mismo no podemos enviar consultas. Prueba más tarde.</p>

  return (
    <form
      ref={formulario}
      className="flex flex-col gap-3"
      onSubmit={async (e) => {
        e.preventDefault()
        const datos = Object.fromEntries(new FormData(e.currentTarget))
        setOcupado(true)
        setError('')
        try {
          const { via } = await api('/soporte', { ...datos, camino })
          alEnviar({ via, correo: datos.correo })
        } catch (fallo) {
          setError(fallo.message)
          setOcupado(false)
        }
      }}
    >
      <p className={deTienda}>Cuéntale el problema a un técnico.</p>
      <Campo etiqueta="Nombre" name="nombre" required maxLength={80} defaultValue={usuario?.nombre} autoComplete="name" />
      <Campo etiqueta="Correo" name="correo" type="email" required defaultValue={usuario?.correo} autoComplete="email" />
      <Campo etiqueta="¿Qué pasa? No escribas contraseñas ni datos de tarjeta." como="textarea" name="mensaje" rows={4} required minLength={10} maxLength={2000} />
      {error && (
        <p role="alert" className="rounded-xl border border-azul p-3 text-sm">
          {error}
        </p>
      )}
      <Boton type="submit" icono="correo" disabled={ocupado}>
        {ocupado ? 'Enviando…' : 'Enviar al técnico'}
      </Boton>
    </form>
  )
}

function Charla({ alIr }) {
  const { irA } = useVentanas()
  // Cada paso es un botón pulsado: su texto y el nodo al que llevó.
  const [pasos, setPasos] = useState([])
  const [final, setFinal] = useState(null) // null · 'resuelto' · 'tecnico' · { via, correo }
  const abajo = useRef(null)
  const actual = nodos[pasos.at(-1)?.id ?? 'inicio']

  useEffect(() => {
    if (final !== 'tecnico') abajo.current.scrollIntoView({ block: 'end' })
  }, [pasos, final])

  const reiniciar = () => {
    setPasos([])
    setFinal(null)
  }

  return (
    <div className="flex flex-col gap-2" aria-live="polite">
      <p className={deTienda}>¡Hola! {nodos.inicio.texto}</p>
      {pasos.map((paso, i) => (
        <div key={i} className="flex flex-col gap-2">
          <p className={deCliente}>{paso.texto}</p>
          <p className={deTienda}>{nodos[paso.id].texto}</p>
        </div>
      ))}

      {final === null && actual.opciones && (
        <div className="mt-1 flex flex-col gap-2">
          {actual.opciones.map(([texto, id]) => (
            <button key={id} type="button" className={opcion} onClick={() => setPasos([...pasos, { texto, id }])}>
              {texto}
            </button>
          ))}
          <button type="button" className={opcion} onClick={() => setFinal('tecnico')}>
            No encuentro mi problema
          </button>
        </div>
      )}

      {final === null && !actual.opciones && (
        <div className="mt-1 flex flex-col gap-2">
          {actual.ir && (
            <button
              type="button"
              className="btn btn-azul min-h-11 px-3 text-sm"
              onClick={() => {
                irA(actual.ir[0])
                alIr()
              }}
            >
              {actual.ir[1]}
            </button>
          )}
          <p className="text-sm text-niebla">¿Te ayudó?</p>
          <button type="button" className={opcion} onClick={() => setFinal('resuelto')}>
            Sí, resuelto
          </button>
          <button type="button" className={opcion} onClick={() => setFinal('tecnico')}>
            No, quiero hablar con un técnico
          </button>
        </div>
      )}

      {final === 'resuelto' && <p className={deTienda}>¡Me alegro! Si te surge otra duda, aquí estoy.</p>}
      {final === 'tecnico' && <Tecnico camino={pasos.map((p) => p.texto)} alEnviar={setFinal} />}
      {final?.via && (
        <p role="status" className={`${deTienda} text-lima`}>
          {resultados[final.via]} {final.correo}.
        </p>
      )}

      {(pasos.length > 0 || final !== null) && (
        <div className="mt-2 flex justify-between gap-2 border-t border-nieve/10 pt-2">
          {final === null || final === 'tecnico' ? (
            <button
              type="button"
              className="flex min-h-11 items-center gap-1 text-sm text-cielo underline underline-offset-4"
              onClick={() => (final === 'tecnico' ? setFinal(null) : setPasos(pasos.slice(0, -1)))}
            >
              <Icono nombre="volver" className="size-4" />
              Atrás
            </button>
          ) : (
            <span />
          )}
          <button type="button" className="min-h-11 text-sm text-cielo underline underline-offset-4" onClick={reiniciar}>
            Empezar de nuevo
          </button>
        </div>
      )}
      <span ref={abajo} />
    </div>
  )
}

export default function AsistenteAyuda() {
  const [abierto, setAbierto] = useState(false)
  // La charla se conserva al cerrar; se crea la primera vez que se abre.
  const [usado, setUsado] = useState(false)
  const boton = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    if (abierto) panel.current.focus({ preventScroll: true })
  }, [abierto])

  const cerrar = () => {
    setAbierto(false)
    boton.current.focus({ preventScroll: true })
  }

  return (
    <>
      <aside
        ref={panel}
        id="asistente"
        aria-label="Ayuda"
        tabIndex={-1}
        hidden={!abierto}
        onKeyDown={(e) => e.key === 'Escape' && cerrar()}
        className="fixed bottom-20 right-3 z-40 flex h-[min(34rem,calc(100dvh-10.5rem))] w-[min(22rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-cielo/30 bg-pizarra shadow-2xl shadow-black/60 outline-none sm:bottom-24 sm:right-[5.5rem]"
      >
        <header className="flex items-center gap-2 border-b border-nieve/10 bg-noche/60 px-4 py-2">
          <h2 className="flex-1 text-base">Ayuda</h2>
          <button type="button" onClick={cerrar} aria-label="Cerrar la ayuda" className="btn btn-icono grid size-11 place-items-center">
            <Icono nombre="cerrar" className="size-5" />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3">{usado && (
            <Charla
              alIr={() => {
                // En el móvil la ventana tapa la página: se cierra para que se vea.
                if (window.innerWidth < 640) setAbierto(false)
              }}
            />
          )}</div>
      </aside>

      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls="asistente"
        onClick={() => {
          setUsado(true)
          setAbierto(!abierto)
        }}
        className="btn btn-azul fixed bottom-4 right-3 z-40 flex min-h-12 items-center gap-2 px-4 sm:bottom-6 sm:right-6"
      >
        <Icono nombre={abierto ? 'cerrar' : 'correo'} className="size-5" />
        {abierto ? 'Cerrar' : '¿Ayuda?'}
      </button>
    </>
  )
}
