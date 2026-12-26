// Ficha breve de un juego del top 100.
import SmartImage from '../ui/SmartImage.jsx'
import BotonCompra from '../ui/BotonCompra.jsx'
import Boton from '../ui/Boton.jsx'
import Valoracion from './Valoracion.jsx'
import Resenas from './Resenas.jsx'
import { useCuenta } from '../../context/cuenta.js'
import { useVentanas } from '../../context/ventanas.js'
import { etiquetaPrecio, enlaceSteam } from '../../data/juegos.js'

export default function VentanaTop({ juego }) {
  const { conServidor } = useCuenta()
  const { abrir } = useVentanas()

  return (
    <div className="grid gap-6 sm:grid-cols-[2fr_3fr]">
      <div className="mx-auto aspect-[2/3] w-full max-w-56 overflow-hidden rounded-2xl">
        <SmartImage nombre={`juegos/${juego.id}`} alt={`Portada de ${juego.nombre}`} />
      </div>
      <div className="flex min-w-0 flex-col items-start gap-4">
        <p className="text-cielo">Puesto {juego.puesto} entre los más jugados de Steam</p>
        {juego.anio && <p className="text-niebla">Publicado en Steam en {juego.anio}</p>}
        <p className="font-titulo text-3xl font-extrabold">{etiquetaPrecio(juego)}</p>
        <Valoracion juego={juego} />
        {juego.precio > 0 && <BotonCompra id={juego.id} />}
        {juego.precio > 0 && conServidor && (
          <Boton variante="secundario" icono="regalo" onClick={() => abrir('regalo', { id: juego.id })}>
            Regalar
          </Boton>
        )}
        {juego.precio === 0 && <p className="text-niebla">Es gratuito: se descarga desde Steam.</p>}
        <a href={enlaceSteam(juego.appid)} target="_blank" rel="noreferrer" className="py-2 text-cielo underline underline-offset-4">
          Ver en Steam (se abre en otra pestaña)
        </a>
        {conServidor && (
          <div className="self-stretch border-t border-nieve/10 pt-3">
            <Resenas id={juego.id} soloSteam={!(juego.precio > 0)} />
          </div>
        )}
      </div>
    </div>
  )
}
