import SmartImage from '../ui/SmartImage.jsx'
import Boton from '../ui/Boton.jsx'
import { useCarrito } from '../../context/carrito.js'
import { useVentanas } from '../../context/ventanas.js'
import { useCuenta } from '../../context/cuenta.js'
import { juegoPorId } from '../../data/juegos.js'

const horas = { 'stardew-valley': 14, 'civilization-vi': 3, 'street-fighter-6': 8 } // de ejemplo

export default function VentanaInstalado({ id }) {
  const juego = juegoPorId(id)
  const { descargas, descargar } = useCarrito()
  const { abrir } = useVentanas()
  const { conServidor } = useCuenta()
  const progreso = descargas[id]

  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-[16/9] overflow-hidden rounded-2xl">
        <SmartImage nombre={`cabecera/${juego.id}`} alt="" forma="paisaje" />
      </div>
      <p className="text-niebla">
        {progreso === 100 ? 'Instalado' : progreso === undefined ? 'Sin instalar' : `Descargando, ${progreso} %`} · {horas[id] ?? 0} horas jugadas
      </p>
      <p>{juego.frase}</p>
      {progreso === 100 ? (
        <p className="rounded-xl border border-lima/50 p-3 text-lima">En la tienda real, el juego se abriría ahora. Esto es una demostración.</p>
      ) : (
        <Boton icono="descarga" disabled={progreso !== undefined} onClick={() => descargar(id)}>
          {progreso === undefined ? 'Descargar' : 'Descargando…'}
        </Boton>
      )}
      <Boton variante="secundario" onClick={() => abrir('juego', { id })}>
        Ver ficha
      </Boton>
      {conServidor && (
        <Boton variante="secundario" onClick={() => abrir('juego', { id, pestana: 'Reseñas' })}>
          Escribir una reseña
        </Boton>
      )}
    </div>
  )
}
