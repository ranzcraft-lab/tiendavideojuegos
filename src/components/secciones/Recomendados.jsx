// Sugerencias según los géneros de tu biblioteca, deseos y carrito.
import SmartImage from '../ui/SmartImage.jsx'
import Titulo from '../ui/Titulo.jsx'
import { useCarrito } from '../../context/carrito.js'
import { useCuenta } from '../../context/cuenta.js'
import { useVentanas } from '../../context/ventanas.js'
import { juegos, juegoPorId, etiquetaPrecio } from '../../data/juegos.js'
import { nombreGenero } from '../../data/generos.js'
import { valoracion } from '../../data/valoraciones.js'

export default function Recomendados() {
  const { biblioteca, bolsa } = useCarrito()
  const { deseos } = useCuenta()
  const { abrir } = useVentanas()

  const gustos = {}
  for (const id of [...biblioteca, ...deseos, ...bolsa]) {
    for (const genero of juegoPorId(id)?.generos ?? []) gustos[genero] = (gustos[genero] ?? 0) + 1
  }
  const afin = (juego) => juego.generos.reduce((s, g) => s + (gustos[g] ?? 0), 0)
  const lista = juegos
    .filter((j) => !biblioteca.includes(j.id))
    .sort((a, b) => afin(b) - afin(a) || (valoracion(b)?.pct ?? 0) - (valoracion(a)?.pct ?? 0))
    .slice(0, 4)
  const personales = lista.some((j) => afin(j) > 0)

  if (!lista.length) return null

  return (
    <section id="recomendados" className="mx-auto max-w-7xl px-5 py-20 sm:px-10">
      <Titulo className="mb-8" sub={personales ? 'Según lo que tienes, deseas o llevas en el carrito.' : 'Lo que mejor valora la gente en Steam. Cuando marques juegos, se ajusta a ti.'}>
        {personales ? 'Recomendados para ti' : 'Los mejor valorados'}
      </Titulo>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {lista.map((juego) => {
          const v = valoracion(juego)
          const motivo = [...juego.generos].sort((a, b) => (gustos[b] ?? 0) - (gustos[a] ?? 0))[0]
          return (
            <li key={juego.id}>
              <button
                type="button"
                onClick={() => abrir('juego', { id: juego.id })}
                className="anima tarjeta-luz group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-nieve/10 bg-pizarra text-left transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgb(20_142_255/0.35)]"
              >
                <span className="block aspect-[4/5] w-full overflow-hidden">
                  <span className="block h-full transition-transform duration-500 group-hover:scale-105">
                    <SmartImage nombre={`juegos/${juego.id}`} alt="" />
                  </span>
                </span>
                <span className="flex flex-1 flex-col gap-1 p-3">
                  <span className="font-semibold">{juego.nombre}</span>
                  <span className="text-sm text-niebla">{gustos[motivo] ? `Porque te va ${nombreGenero(motivo).toLowerCase()}` : v?.nota}</span>
                  <span className="mt-auto flex flex-wrap justify-between gap-1 pt-1">
                    <span className="font-titulo font-extrabold text-cielo">{etiquetaPrecio(juego)}</span>
                    {v && <span className="text-sm text-lima">{v.pct} % positivas</span>}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
