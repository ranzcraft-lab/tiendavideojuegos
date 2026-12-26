// Regalar un juego: la clave va al correo de otra persona.
import { useState } from 'react'
import Boton from '../ui/Boton.jsx'
import Campo from '../ui/Campo.jsx'
import Icono from '../ui/Icono.jsx'
import { useCuenta } from '../../context/cuenta.js'
import { useVentanas } from '../../context/ventanas.js'
import { juegoPorId, precioFinal } from '../../data/juegos.js'
import { precio } from '../../config/marca.js'
import { api } from '../../api.js'

export default function VentanaRegalo({ id }) {
  const juego = juegoPorId(id)
  const { usuario, recargar } = useCuenta()
  const { abrir, cerrar } = useVentanas()
  const [hecho, setHecho] = useState(null)
  const [error, setError] = useState('')
  const [ocupado, setOcupado] = useState(false)

  if (!usuario) {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <p className="max-w-sm text-niebla">Para regalar necesitas una cuenta.</p>
        <Boton icono="persona" onClick={() => abrir('acceso')}>
          Entrar o crear cuenta
        </Boton>
      </div>
    )
  }

  if (hecho) {
    const clave = hecho.claves?.[id]
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center" role="status">
        <Icono nombre="regalo" className="size-16 text-lima" />
        <p className="max-w-sm">
          {hecho.regalo === 'enviado' ? `Enviamos la clave a ${hecho.regaloPara}.` : `El regalo para ${hecho.regaloPara} quedó registrado, pero todavía no hay envío real de correos.`}
        </p>
        {hecho.regalo !== 'enviado' && (
          <p className="rounded-xl bg-noche px-4 py-2">{clave ? <code className="text-cielo">{clave}</code> : 'La clave está pendiente de entrega.'}</p>
        )}
        <p className="text-niebla">Pedido n.º {hecho.pedido}. El pago es simulado: no se ha cobrado nada.</p>
        <Boton onClick={cerrar}>Volver</Boton>
      </div>
    )
  }

  const enviar = async (e) => {
    e.preventDefault()
    const { regaloPara, mensaje } = Object.fromEntries(new FormData(e.currentTarget))
    setOcupado(true)
    setError('')
    try {
      setHecho(await api('/pedidos', { juegos: [id], regaloPara, mensaje }))
      await recargar()
    } catch (fallo) {
      setError(fallo.message)
    } finally {
      setOcupado(false)
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={enviar}>
      <p className="rounded-xl border border-lima/40 p-3 text-lima">El pago es simulado. No se cobra nada.</p>
      <p className="flex justify-between font-titulo text-xl font-extrabold">
        <span>{juego.nombre}</span>
        <span>{precio(precioFinal(juego))}</span>
      </p>
      <Campo etiqueta="Correo de quien lo recibe" name="regaloPara" type="email" required maxLength={200} />
      <Campo etiqueta="Mensaje (opcional)" como="textarea" name="mensaje" rows={2} maxLength={200} />
      <label className="flex min-h-11 items-start gap-3 text-sm text-niebla">
        <input type="checkbox" required className="mt-1 size-4 accent-azul" />
        <span>Quiero la entrega inmediata y sé que así pierdo el derecho de desistimiento.</span>
      </label>
      {error && (
        <p role="alert" className="rounded-xl border border-azul p-3">
          {error}
        </p>
      )}
      <Boton type="submit" variante="comprar" icono="regalo" disabled={ocupado}>
        {ocupado ? 'Un momento…' : 'Regalar con obligación de pago (simulado)'}
      </Boton>
    </form>
  )
}
