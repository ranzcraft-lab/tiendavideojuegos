import { useState } from 'react'
import Boton from '../ui/Boton.jsx'
import Icono from '../ui/Icono.jsx'
import { claseCampo } from '../ui/Campo.jsx'
import { useCarrito } from '../../context/carrito.js'
import { useCuenta } from '../../context/cuenta.js'
import { useVentanas } from '../../context/ventanas.js'
import { juegoPorId, precioFinal } from '../../data/juegos.js'
import { precio } from '../../config/marca.js'
import { api } from '../../api.js'

export default function VentanaCompra() {
  const { bolsa, comprar } = useCarrito()
  const { usuario, conServidor } = useCuenta()
  const { abrir, cerrar, irA } = useVentanas()
  const [hecho, setHecho] = useState(null)
  const [codigo, setCodigo] = useState('')
  const [cupon, setCupon] = useState(null)
  const [error, setError] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const lista = bolsa.map(juegoPorId).filter(Boolean)
  const subtotal = lista.reduce((suma, juego) => suma + precioFinal(juego), 0)
  const rebaja = cupon ? Math.round(subtotal * cupon.descuento * 100) / 100 : 0

  if (hecho) {
    const claves = Object.entries(hecho.claves ?? {})
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center" role="status">
        <Icono nombre="check" className="size-16 text-lima" />
        <p className="max-w-sm">Listo. Tus juegos ya están en tu biblioteca.</p>
        {claves.map(([id, clave]) => (
          <p key={id} className="rounded-xl bg-noche px-4 py-2">
            {juegoPorId(id).nombre}: <code className="text-cielo">{clave}</code>
          </p>
        ))}
        {hecho.pedido && (
          <p className="text-niebla">
            Pedido n.º {hecho.pedido}.{' '}
            {hecho.correo === 'enviado' ? 'Te enviamos el detalle por correo.' : 'El correo de compra quedó guardado; todavía no hay envío real.'}
          </p>
        )}
        <p className="text-niebla">El pago es simulado: no se ha cobrado nada.</p>
        <Boton onClick={() => irA('biblioteca')}>Ir a mi biblioteca</Boton>
      </div>
    )
  }

  if (lista.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <p className="text-niebla">No hay nada por pagar.</p>
        <Boton onClick={cerrar}>Volver</Boton>
      </div>
    )
  }

  if (conServidor && !usuario) {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <p className="max-w-sm">Para comprar necesitas una cuenta. Tu carrito se conserva.</p>
        <Boton icono="persona" onClick={() => abrir('acceso')}>
          Entrar o crear cuenta
        </Boton>
      </div>
    )
  }

  const intentar = async (tarea) => {
    setError('')
    setOcupado(true)
    try {
      await tarea()
    } catch (fallo) {
      setError(fallo.message)
    } finally {
      setOcupado(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="rounded-xl border border-lima/40 p-3 text-lima">El pago es simulado. No se pide tarjeta y no se cobra nada.</p>
      <ul>
        {lista.map((juego) => (
          <li key={juego.id} className="flex justify-between border-b border-nieve/10 py-2">
            <span>{juego.nombre}</span>
            <span className="text-niebla">{precio(precioFinal(juego))}</span>
          </li>
        ))}
      </ul>

      {conServidor && (
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            intentar(async () => {
              setCupon(null)
              setCupon(await api('/cupon', { codigo }))
            })
          }}
        >
          <input aria-label="Código de descuento" placeholder="Código de descuento" value={codigo} onChange={(e) => setCodigo(e.target.value)} className={claseCampo} />
          <Boton type="submit" variante="secundario" disabled={!codigo.trim() || ocupado}>
            Aplicar
          </Boton>
        </form>
      )}
      {cupon && (
        <p className="flex justify-between text-lima">
          <span>Cupón {cupon.codigo}</span>
          <span>-{precio(rebaja)}</span>
        </p>
      )}

      <p className="flex justify-between font-titulo text-2xl font-extrabold">
        <span>Total</span>
        <span>{precio(subtotal - rebaja)}</span>
      </p>
      {error && (
        <p role="alert" className="rounded-xl border border-azul p-3">
          {error}
        </p>
      )}
      <label className="flex min-h-11 items-start gap-3 text-sm text-niebla">
        <input type="checkbox" id="entrega" className="mt-1 size-4 accent-azul" />
        <span>Quiero la entrega inmediata y sé que así pierdo el derecho de desistimiento.</span>
      </label>
      <Boton
        variante="comprar"
        icono="check"
        disabled={ocupado}
        onClick={() => {
          if (!document.getElementById('entrega').checked) return setError('Marca la casilla de entrega inmediata para continuar.')
          intentar(async () => setHecho((await comprar(cupon?.codigo)) ?? {}))
        }}
      >
        {ocupado ? 'Un momento…' : 'Pedido con obligación de pago (simulado)'}
      </Boton>
    </div>
  )
}
