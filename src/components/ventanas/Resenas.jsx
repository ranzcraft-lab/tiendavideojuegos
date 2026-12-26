// Reseñas: las más útiles de Steam y las de Umbral (solo opina quien compró el juego aquí).
import { useCallback, useEffect, useState } from 'react'
import Boton from '../ui/Boton.jsx'
import Campo from '../ui/Campo.jsx'
import { useCuenta } from '../../context/cuenta.js'
import { api } from '../../api.js'
import { juegoPorId } from '../../data/juegos.js'

const voto = 'min-h-11 rounded-xl border border-crema/25 px-4 font-semibold transition-colors hover:border-coral aria-pressed:border-coral aria-pressed:bg-coral aria-pressed:text-noche'

function Formulario({ id, mia, alGuardar }) {
  const [recomienda, setRecomienda] = useState(mia?.recomienda ?? null)
  const [aviso, setAviso] = useState('')
  const [ocupado, setOcupado] = useState(false)

  const hacer = async (tarea, mensaje) => {
    setOcupado(true)
    try {
      await tarea()
      await alGuardar()
      setAviso(mensaje)
    } catch (error) {
      setAviso(error.message)
    } finally {
      setOcupado(false)
    }
  }

  return (
    <form
      className="flex flex-col gap-3 rounded-xl border border-crema/10 bg-noche/40 p-3"
      onSubmit={(e) => {
        e.preventDefault()
        if (recomienda === null) return setAviso('Elige si lo recomiendas.')
        const { texto } = Object.fromEntries(new FormData(e.currentTarget))
        hacer(() => api(`/resenas/${id}`, { recomienda, texto }), 'Reseña publicada.')
      }}
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="¿Lo recomiendas?">
        <button type="button" className={voto} aria-pressed={recomienda === true} onClick={() => setRecomienda(true)}>
          Lo recomiendo
        </button>
        <button type="button" className={voto} aria-pressed={recomienda === false} onClick={() => setRecomienda(false)}>
          No lo recomiendo
        </button>
      </div>
      <Campo etiqueta="Tu reseña (se publica con tu nombre de pila)" como="textarea" name="texto" rows={3} required maxLength={1000} defaultValue={mia?.texto} />
      {mia?.oculta && <p className="text-sm text-durazno">La tienda ha ocultado tu reseña.</p>}
      <div className="flex flex-wrap items-center gap-3">
        <Boton type="submit" disabled={ocupado}>
          {mia ? 'Guardar cambios' : 'Publicar'}
        </Boton>
        {mia && (
          <button type="button" className="min-h-11 text-durazno underline" onClick={() => hacer(() => api(`/resenas/${id}`, {}, 'DELETE'), 'Reseña borrada.')}>
            Borrar mi reseña
          </button>
        )}
      </div>
      <p role="status" className="text-sm text-hielo empty:hidden">
        {aviso}
      </p>
    </form>
  )
}

function DeSteam({ id }) {
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api(`/resenas-steam/${id}`).then(setDatos, (e) => setError(e.message))
  }, [id])

  if (error) return <p className="text-humo">{error}</p>
  if (!datos) return <p className="text-humo">Trayendo las reseñas de Steam…</p>
  if (!datos.resenas.length) return <p className="text-humo">No hay reseñas de Steam en español para este juego.</p>

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-humo">Las más votadas como útiles, en español. Las escribieron jugadores de Steam, no clientes de Umbral.</p>
      <ul className="flex max-h-80 flex-col gap-2 overflow-y-auto">
        {datos.resenas.map((r) => (
          <li key={r.id} className="rounded-xl border border-crema/10 p-3">
            <p className="text-sm">
              <strong className={r.recomienda ? 'text-hielo' : 'text-durazno'}>{r.recomienda ? 'Recomendado' : 'No recomendado'}</strong>
              <span className="text-humo">
                {' '}
                · {r.utiles.toLocaleString('es')} {r.utiles === 1 ? 'persona la encontró útil' : 'personas la encontraron útil'} · {r.horas.toLocaleString('es')} h jugadas ·{' '}
                {new Date(r.creado).toLocaleDateString('es', { dateStyle: 'medium' })}
                {r.gratis && ' · recibió el juego gratis'}
              </span>
            </p>
            <p className="mt-1 whitespace-pre-line break-words">{r.texto}</p>
            <a href={r.enlace} target="_blank" rel="noreferrer" className="inline-block py-2 text-sm text-durazno underline underline-offset-4">
              {r.recortada ? 'Leer entera en Steam' : 'Ver en Steam'}
            </a>
          </li>
        ))}
      </ul>
      <a href={datos.todas} target="_blank" rel="noreferrer" className="self-start py-2 text-durazno underline underline-offset-4">
        Todas las reseñas en Steam (se abre en otra pestaña)
      </a>
    </div>
  )
}

export default function Resenas({ id, soloSteam = false }) {
  const { usuario } = useCuenta()
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState('')
  const [elegido, setElegido] = useState(null)
  const enSteam = Boolean(juegoPorId(id)?.appid)

  const cargar = useCallback(() => api(`/resenas/${id}`).then(setDatos, (e) => setError(e.message)), [id])
  useEffect(() => {
    if (!soloSteam) cargar()
  }, [cargar, soloSteam, usuario?.id])

  if (soloSteam) return <DeSteam id={id} />
  if (error) return <p className="text-humo">{error}</p>
  if (!datos) return <p className="text-humo">Cargando…</p>

  // Quien puede opinar entra por las de Umbral; los demás, por las de Steam.
  const origen = !enSteam ? 'umbral' : (elegido ?? (datos.puedeOpinar ? 'umbral' : 'steam'))
  const conmutador = enSteam && (
    <div className="flex flex-wrap gap-2" role="group" aria-label="De dónde son las reseñas">
      {[
        ['steam', 'De Steam'],
        ['umbral', `De Umbral (${datos.total})`],
      ].map(([valor, nombre]) => (
        <button key={valor} type="button" className={voto} aria-pressed={origen === valor} onClick={() => setElegido(valor)}>
          {nombre}
        </button>
      ))}
    </div>
  )

  if (origen === 'steam')
    return (
      <div className="flex flex-col gap-3">
        {conmutador}
        <DeSteam id={id} />
      </div>
    )

  return (
    <div className="flex flex-col gap-3">
      {conmutador}
      <p className="font-semibold">
        {datos.total
          ? `${Math.round((datos.positivas / datos.total) * 100)} % lo recomienda (${datos.total} ${datos.total === 1 ? 'reseña' : 'reseñas'} en Umbral)`
          : 'Todavía no hay reseñas en Umbral.'}
      </p>
      {datos.puedeOpinar ? (
        <Formulario key={datos.mia ? 'mia' : 'nueva'} id={id} mia={datos.mia} alGuardar={cargar} />
      ) : (
        <p className="text-sm text-humo">Solo pueden opinar quienes compraron el juego aquí.</p>
      )}
      <ul className="flex max-h-72 flex-col gap-2 overflow-y-auto">
        {datos.resenas.map((r) => (
          <li key={r.id} className="rounded-xl border border-crema/10 p-3">
            <p className="text-sm">
              <strong className={r.recomienda ? 'text-hielo' : 'text-durazno'}>{r.recomienda ? 'Recomendado' : 'No recomendado'}</strong>
              <span className="text-humo">
                {' '}
                · {r.autor} · {new Date(r.creado).toLocaleDateString('es', { dateStyle: 'medium' })} · compra verificada
              </span>
            </p>
            <p className="mt-1 whitespace-pre-line break-words">{r.texto}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
