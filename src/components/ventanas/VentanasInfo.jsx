// Ventanas de solo texto: pasos, plataformas, preguntas, legales y boletín.
import { useEffect, useState } from 'react'
import Boton from '../ui/Boton.jsx'
import Icono from '../ui/Icono.jsx'
import { useVentanas } from '../../context/ventanas.js'
import { api, hayServidor } from '../../api.js'
import { pasos, plataformas, preguntas, textos } from '../../data/contenido.js'

function Ficha({ icono, frase, detalle }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="flex items-center gap-3 text-lg">
        <Icono nombre={icono} className="size-10 text-coral" />
        {frase}
      </p>
      <ul className="flex flex-col gap-2">
        {detalle.map((linea) => (
          <li key={linea} className="flex gap-3">
            <Icono nombre="check" className="mt-1 size-5 text-durazno" />
            {linea}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function VentanaPaso({ id }) {
  const { irA } = useVentanas()
  return (
    <div className="flex flex-col gap-5">
      <Ficha {...pasos.find((p) => p.id === id)} />
      <Boton icono="flecha" onClick={() => irA(id === 'jugar' ? 'biblioteca' : 'catalogo')}>
        {id === 'jugar' ? 'Ir a mi biblioteca' : 'Ver el catálogo'}
      </Boton>
    </div>
  )
}

export function VentanaPlataforma({ id }) {
  return <Ficha {...plataformas.find((p) => p.id === id)} />
}

export function VentanaPregunta({ id }) {
  const { cerrar } = useVentanas()
  return (
    <div className="flex flex-col gap-4">
      <p className="text-lg">{preguntas.find((p) => p.id === id).respuesta}</p>
      <Boton variante="secundario" onClick={cerrar}>
        Entendido
      </Boton>
    </div>
  )
}

export function VentanaTexto({ clave }) {
  const { parrafos, apartados = [] } = textos[clave]

  return (
    <div className="flex max-w-[65ch] flex-col gap-3">
      {parrafos.map((parrafo) => (
        <p key={parrafo} className="text-humo">
          {parrafo}
        </p>
      ))}
      {apartados.map(([titulo, texto]) => (
        <div key={titulo}>
          <h3 className="mb-1 text-base text-durazno">{titulo}</h3>
          <p>{texto}</p>
        </div>
      ))}
    </div>
  )
}

export function VentanaSuscripcion({ correo }) {
  const { cerrar } = useVentanas()
  const [estado, setEstado] = useState(hayServidor ? 'enviando' : 'demo')

  useEffect(() => {
    if (!hayServidor) return
    api('/registros', { tipo: 'boletin', correo }).then(
      () => setEstado('guardado'),
      (error) => setEstado(error.message),
    )
  }, [correo])

  return (
    <div className="flex flex-col items-center gap-4 py-4 text-center" role="status">
      <Icono nombre="check" className="size-14 text-hielo" />
      {estado === 'enviando' && <p>Un momento…</p>}
      {estado === 'guardado' && <p>Listo. Apuntamos {correo} para las ofertas.</p>}
      {estado === 'demo' && <p className="text-humo">Es una demostración: no se ha guardado ni enviado nada.</p>}
      {!['enviando', 'guardado', 'demo'].includes(estado) && <p role="alert">{estado}</p>}
      <Boton onClick={cerrar}>Volver</Boton>
    </div>
  )
}
