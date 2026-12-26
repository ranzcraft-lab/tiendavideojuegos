import { useEffect, useRef, useState } from 'react'
import FilaJuego from '../ui/FilaJuego.jsx'
import Icono from '../ui/Icono.jsx'
import { claseCampo } from '../ui/Campo.jsx'
import { juegos, extrasTop, precioFinal } from '../../data/juegos.js'
import { generos, nombreGenero } from '../../data/generos.js'
import { valoracion } from '../../data/valoraciones.js'

const simple = (texto) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
const conPrecio = (j) => j.precio !== null

const precios = {
  todos: { nombre: 'Cualquier precio', entra: () => true },
  oferta: { nombre: 'En oferta', entra: (j) => conPrecio(j) && precioFinal(j) < j.precio },
  barato: { nombre: 'Hasta $20', entra: (j) => conPrecio(j) && precioFinal(j) <= 20 },
  gratis: { nombre: 'Gratis', entra: (j) => j.precio === 0 },
}

const ordenes = {
  destacados: { nombre: 'Destacados' },
  precio: { nombre: 'Precio: menor a mayor', comparar: (a, b) => (conPrecio(a) ? precioFinal(a) : Infinity) - (conPrecio(b) ? precioFinal(b) : Infinity) },
  nota: { nombre: 'Mejor valorados', comparar: (a, b) => (valoracion(b)?.pct ?? 0) - (valoracion(a)?.pct ?? 0) },
}

export default function VentanaBusqueda() {
  const [consulta, setConsulta] = useState('')
  const [genero, setGenero] = useState('')
  const [tramo, setTramo] = useState('todos')
  const [orden, setOrden] = useState('destacados')
  const campo = useRef(null)

  useEffect(() => {
    campo.current.focus()
  }, [])

  // Sin buscar ni filtrar se muestra el catálogo; si no, también el top 100.
  const buscando = consulta.trim() || genero || tramo !== 'todos'
  const resultados = (buscando ? [...juegos, ...extrasTop] : [...juegos]).filter(
    (juego) =>
      (!genero || juego.generos.includes(genero)) &&
      precios[tramo].entra(juego) &&
      simple(`${juego.nombre} ${juego.generos.map(nombreGenero).join(' ')}`).includes(simple(consulta.trim())),
  )
  if (ordenes[orden].comparar) resultados.sort(ordenes[orden].comparar)

  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-3 rounded-xl border border-nieve/15 bg-noche px-3 focus-within:border-lima">
        <Icono nombre="lupa" className="size-5 text-niebla" />
        <span className="sr-only">Buscar juegos por nombre o género</span>
        <input
          ref={campo}
          type="search"
          value={consulta}
          onChange={(e) => setConsulta(e.target.value)}
          placeholder="Busca por nombre o género"
          className="min-h-12 w-full bg-transparent outline-none placeholder:text-niebla"
        />
      </label>
      <div className="grid gap-2 sm:grid-cols-3">
        <select aria-label="Género" value={genero} onChange={(e) => setGenero(e.target.value)} className={claseCampo}>
          <option value="">Todos los géneros</option>
          {generos.map((g) => (
            <option key={g.id} value={g.id}>
              {g.nombre}
            </option>
          ))}
        </select>
        <select aria-label="Precio" value={tramo} onChange={(e) => setTramo(e.target.value)} className={claseCampo}>
          {Object.entries(precios).map(([id, p]) => (
            <option key={id} value={id}>
              {p.nombre}
            </option>
          ))}
        </select>
        <select aria-label="Ordenar" value={orden} onChange={(e) => setOrden(e.target.value)} className={claseCampo}>
          {Object.entries(ordenes).map(([id, o]) => (
            <option key={id} value={id}>
              {o.nombre}
            </option>
          ))}
        </select>
      </div>
      <p className="text-sm text-niebla" role="status">
        {resultados.length} {resultados.length === 1 ? 'resultado' : 'resultados'}
      </p>
      {resultados.length === 0 && <p className="py-6 text-center text-niebla">No hay juegos así. Prueba quitando un filtro.</p>}
      <ul className="flex flex-col gap-1">
        {resultados.map((juego) => (
          <li key={juego.id}>
            <FilaJuego juego={juego} />
          </li>
        ))}
      </ul>
    </div>
  )
}
