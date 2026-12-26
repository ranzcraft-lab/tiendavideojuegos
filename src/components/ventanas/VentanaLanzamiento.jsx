import SmartImage from '../ui/SmartImage.jsx'
import FormularioCorreo from '../ui/FormularioCorreo.jsx'
import Icono from '../ui/Icono.jsx'
import { useCarrito } from '../../context/carrito.js'
import { lanzamientos, fechaCorta } from '../../data/lanzamientos.js'
import { enlaceSteam } from '../../data/juegos.js'
import { hayServidor } from '../../api.js'

export default function VentanaLanzamiento({ id }) {
  const juego = lanzamientos.find((l) => l.id === id)
  const { avisos, anotar } = useCarrito()

  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-[16/10] overflow-hidden rounded-2xl">
        <SmartImage nombre={`lanzamientos/${juego.id}`} alt={`Ilustración de ${juego.nombre}`} forma="paisaje" />
      </div>
      <p className="flex items-center gap-2 text-durazno">
        <Icono nombre="calendario" />
        Fecha prevista: {fechaCorta(juego.fecha)} · {juego.genero}
      </p>
      <p className="text-lg">{juego.resumen}</p>
      <a href={enlaceSteam(juego.appid)} target="_blank" rel="noreferrer" className="self-start py-2 text-durazno underline underline-offset-4">
        Ver en Steam (se abre en otra pestaña)
      </a>
      {avisos.includes(juego.id) ? (
        <p role="status" className="rounded-xl border border-hielo/50 p-3 text-hielo">
          {hayServidor ? 'Aviso activado. Guardamos tu correo para este lanzamiento.' : 'Aviso activado. Es una demostración: no se enviará ningún correo.'}
        </p>
      ) : (
        <FormularioCorreo boton="Avísame" alEnviar={(correo) => anotar('avisos', juego.id, correo)} enFila />
      )}
    </div>
  )
}
