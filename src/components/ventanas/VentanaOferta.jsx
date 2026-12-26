import BotonCompra from '../ui/BotonCompra.jsx'
import { juegoPorId, oferta, precioFinal } from '../../data/juegos.js'
import { precio } from '../../config/marca.js'
import { finOferta } from '../secciones/Oferta.jsx'

export default function VentanaOferta() {
  const juego = juegoPorId(oferta.juegoId)

  return (
    <div className="flex flex-col gap-4">
      <p>
        {juego.nombre} baja de {precio(juego.precio)} a <strong className="text-cielo">{precio(precioFinal(juego))}</strong>. Ahorras{' '}
        {precio(juego.precio - precioFinal(juego))}.
      </p>
      <ul className="list-disc pl-5 text-niebla">
        <li>Válida hasta el {finOferta().toLocaleDateString('es', { day: 'numeric', month: 'long' })} a las 23:59, según la hora de tu equipo.</li>
        <li>Una copia por biblioteca.</li>
        <li>Oferta de ejemplo: en esta maqueta no se cobra nada.</li>
      </ul>
      <BotonCompra id={juego.id} texto="Aprovechar la oferta" />
    </div>
  )
}
