import FilaJuego from '../ui/FilaJuego.jsx'
import Icono from '../ui/Icono.jsx'
import { generos } from '../../data/generos.js'
import { juegos } from '../../data/juegos.js'

export default function VentanaGenero({ id }) {
  const genero = generos.find((g) => g.id === id)
  const lista = juegos.filter((j) => j.generos.includes(id))

  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-3 text-lg">
        <Icono nombre={genero.icono} className="size-8 text-coral" />
        {genero.frase}
      </p>
      <ul>
        {lista.map((juego) => (
          <li key={juego.id}>
            <FilaJuego juego={juego} />
          </li>
        ))}
      </ul>
    </div>
  )
}
