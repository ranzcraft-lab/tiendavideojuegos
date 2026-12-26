// Los más jugados de Steam: buscador, filtro, orden y carga por tandas.
import { useState } from 'react'
import SmartImage from '../ui/SmartImage.jsx'
import Titulo from '../ui/Titulo.jsx'
import Boton from '../ui/Boton.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { juegoPorId, precioFinal, etiquetaPrecio } from '../../data/juegos.js'
import { top100 } from '../../data/top100.js'

const TANDA = 20

const filtros = [
  { id: 'todos', nombre: 'Todos', entra: () => true },
  { id: 'gratis', nombre: 'Gratis', entra: (j) => j.precio === 0 },
  { id: 'pago', nombre: 'De pago', entra: (j) => j.precio > 0 },
]

const valor = (t) => precioFinal(juegoPorId(t.id)) ?? Infinity

const ordenes = {
  puesto: { nombre: 'Más jugados', comparar: (a, b) => a.puesto - b.puesto },
  precio: { nombre: 'Precio: de menor a mayor', comparar: (a, b) => valor(a) - valor(b) || a.puesto - b.puesto },
  nombre: { nombre: 'Nombre', comparar: (a, b) => a.nombre.localeCompare(b.nombre, 'es') },
}

const simple = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function Top100() {
  const [consulta, setConsulta] = useState('')
  const [filtro, setFiltro] = useState('todos')
  const [orden, setOrden] = useState('puesto')
  const [visibles, setVisibles] = useState(TANDA)
  const { abrir } = useVentanas()

  const activo = filtros.find((f) => f.id === filtro)
  const lista = top100
    .filter((j) => activo.entra(j) && simple(j.nombre).includes(simple(consulta.trim())))
    .sort(ordenes[orden].comparar)

  const cambiar = (poner) => (valorNuevo) => {
    poner(valorNuevo)
    setVisibles(TANDA)
  }

  return (
    <section id="top" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <Titulo className="mb-8" sub="Los juegos más jugados de Steam el 26 de diciembre de 2026, sin programas ni demos.">
          Top 100 de Steam
        </Titulo>

        <div className="mb-6 flex flex-wrap items-end gap-3">
          <label className="flex min-w-0 flex-1 basis-60 flex-col gap-1 text-sm text-humo">
            Buscar un juego
            <input
              type="search"
              value={consulta}
              onChange={(e) => cambiar(setConsulta)(e.target.value)}
              placeholder="Escribe un nombre"
              className="min-h-11 w-full rounded-xl border border-crema/25 bg-noche px-4 text-base text-crema"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-humo">
            Ordenar por
            <select
              value={orden}
              onChange={(e) => cambiar(setOrden)(e.target.value)}
              className="min-h-11 rounded-xl border border-crema/25 bg-noche px-3 text-base text-crema"
            >
              {Object.entries(ordenes).map(([id, o]) => (
                <option key={id} value={id}>
                  {o.nombre}
                </option>
              ))}
            </select>
          </label>
          <div className="flex gap-2" role="group" aria-label="Filtrar por precio">
            {filtros.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filtro === f.id}
                onClick={() => cambiar(setFiltro)(f.id)}
                className="min-h-11 rounded-xl border border-crema/20 px-4 transition-colors hover:border-crema aria-pressed:border-coral aria-pressed:bg-coral aria-pressed:font-semibold aria-pressed:text-noche"
              >
                {f.nombre}
              </button>
            ))}
          </div>
        </div>

        <p role="status" className="mb-4 text-humo">
          {lista.length === 0 ? 'No hay juegos con esa búsqueda.' : `${lista.length} ${lista.length === 1 ? 'juego' : 'juegos'}`}
        </p>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {lista.slice(0, visibles).map((t) => (
            <li key={t.id} className="min-w-0">
              <button
                type="button"
                onClick={() => abrir('juego', { id: t.id })}
                className="group block w-full text-left transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="relative block aspect-[2/3] overflow-hidden rounded-xl border-2 border-transparent bg-ciruela transition-colors group-hover:border-coral">
                  <SmartImage nombre={`juegos/${t.id}`} alt="" />
                  <span className="absolute left-2 top-2 rounded-lg bg-noche/85 px-2 font-titulo text-sm font-extrabold text-durazno">
                    {t.puesto}
                  </span>
                </span>
                <span className="mt-2 block truncate font-semibold">{t.nombre}</span>
                <span className="block text-durazno">{etiquetaPrecio(juegoPorId(t.id))}</span>
              </button>
            </li>
          ))}
        </ul>

        {visibles < lista.length && (
          <div className="mt-8 flex justify-center">
            <Boton onClick={() => setVisibles((v) => v + TANDA)}>Ver más juegos</Boton>
          </div>
        )}
      </div>
    </section>
  )
}
