import SmartImage from '../ui/SmartImage.jsx'
import FormularioCorreo from '../ui/FormularioCorreo.jsx'
import { useCarrito } from '../../context/carrito.js'
import { eventos, partesFecha } from '../../data/eventos.js'
import { hayServidor } from '../../api.js'

export default function VentanaEvento({ id }) {
  const evento = eventos.find((e) => e.id === id)
  const { inscritos, anotar } = useCarrito()

  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-[16/9] overflow-hidden rounded-2xl">
        <SmartImage nombre={`comunidad/${evento.id}`} alt="" forma="paisaje" />
      </div>
      <p className="text-durazno first-letter:uppercase">
        {partesFecha(evento.cuando).completo} · {evento.lugar}
      </p>
      <p>{evento.descripcion}</p>
      {inscritos.includes(evento.id) ? (
        <p role="status" className="rounded-xl border border-hielo/50 p-3 text-hielo">
          {hayServidor ? 'Plaza apuntada. El evento es de ejemplo.' : 'Ya tienes tu plaza. Es una demostración: no se ha enviado nada.'}
        </p>
      ) : (
        <FormularioCorreo boton="Reservar mi plaza" alEnviar={(correo) => anotar('inscritos', evento.id, correo)} enFila />
      )}
    </div>
  )
}
