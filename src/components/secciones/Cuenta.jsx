// Página de la cuenta: entrar, crearla o, con la sesión abierta, ver tus datos y compras.
import Titulo from '../ui/Titulo.jsx'
import VentanaAcceso from '../ventanas/VentanaAcceso.jsx'
import { useCuenta } from '../../context/cuenta.js'

export default function Cuenta() {
  const { usuario } = useCuenta()

  return (
    <section id="cuenta" className="mx-auto max-w-2xl px-5 py-20 sm:px-10 md:py-28">
      <Titulo className="mb-8">{usuario ? 'Tu cuenta' : 'Entra en Umbral'}</Titulo>
      <div className="rounded-[2rem] border border-nieve/10 bg-pizarra p-5 sm:p-8">
        <VentanaAcceso />
      </div>
    </section>
  )
}
