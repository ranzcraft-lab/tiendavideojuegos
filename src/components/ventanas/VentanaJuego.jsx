import { useState } from 'react'
import SmartImage from '../ui/SmartImage.jsx'
import VentanaTop from './VentanaTop.jsx'
import BotonCompra from '../ui/BotonCompra.jsx'
import Icono from '../ui/Icono.jsx'
import { juegoPorId, precioFinal, enlaceSteam } from '../../data/juegos.js'
import { nombreGenero } from '../../data/generos.js'
import { precio } from '../../config/marca.js'
import { useCuenta } from '../../context/cuenta.js'
import { useVentanas } from '../../context/ventanas.js'
import { mediosDe } from '../../data/valoraciones.js'
import Valoracion from './Valoracion.jsx'
import Trailer from './Trailer.jsx'
import Galeria from './Galeria.jsx'
import Resenas from './Resenas.jsx'

const pestanas = ['Historia', 'Tráiler', 'Capturas', 'Reseñas', 'Requisitos']

// Para juegos añadidos desde el panel, sin tráiler de Steam guardado.
function VistaPrevia({ juego }) {
  const [vuelta, setVuelta] = useState(0)

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-noche">
      <div key={vuelta} className={`h-full ${vuelta ? 'trailer-en-marcha' : ''}`}>
        <SmartImage nombre={`captura/${juego.id}`} alt="" forma="paisaje" />
      </div>
      <button
        type="button"
        onClick={() => setVuelta((v) => v + 1)}
        className="anima absolute inset-0 m-auto grid size-16 place-items-center rounded-2xl bg-coral text-noche transition-transform hover:scale-110"
        aria-label={vuelta ? 'Reproducir de nuevo' : 'Reproducir vista previa'}
      >
        <Icono nombre="play" className="size-7" />
      </button>
      <p className="absolute bottom-3 left-3 rounded bg-noche/80 px-2 py-1 text-sm text-humo">Vista previa. El tráiler está en Steam.</p>
      {vuelta > 0 && <span key={`b${vuelta}`} className="trailer-barra absolute inset-x-0 bottom-0 h-1 bg-coral" />}
    </div>
  )
}

function Deseo({ id }) {
  const { usuario, deseos, alternarDeseo } = useCuenta()
  if (!usuario) return null
  const marcado = deseos.includes(id)

  return (
    <button
      type="button"
      aria-pressed={marcado}
      aria-label={marcado ? 'Quitar de la lista de deseos' : 'Añadir a la lista de deseos'}
      onClick={() => alternarDeseo(id)}
      className="anima grid size-12 place-items-center rounded-xl border border-crema/35 transition-colors hover:border-coral aria-pressed:border-coral aria-pressed:bg-coral aria-pressed:text-noche"
    >
      <Icono nombre="corazon" className="size-6" />
    </button>
  )
}

export default function VentanaJuego({ id, pestana: inicial = 'Historia' }) {
  const juego = juegoPorId(id)
  const [pestana, setPestana] = useState(inicial)
  const { conServidor } = useCuenta()
  const { abrir } = useVentanas()
  if (juego.puesto) return <VentanaTop juego={juego} />

  const final = precioFinal(juego)
  const medios = mediosDe(juego)
  const tiene = { Capturas: medios?.capturas.length, Reseñas: conServidor, Requisitos: juego.requisitos }

  return (
    <div className="grid gap-6 md:grid-cols-[2fr_3fr]">
      <div className="mx-auto aspect-[4/5] w-full max-w-64 overflow-hidden rounded-2xl md:max-w-none">
        <SmartImage nombre={`juegos/${juego.id}`} alt={`Portada de ${juego.nombre}`} />
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <p className="text-durazno">{juego.generos.map(nombreGenero).join(' · ')}</p>
        <p className="text-lg">{juego.frase}</p>
        <Valoracion juego={juego} />

        <div className="flex flex-wrap gap-1 border-b border-crema/10" role="group" aria-label="Apartados de la ficha">
          {pestanas.filter((n) => !(n in tiene) || tiene[n]).map((nombre) => (
            <button
              key={nombre}
              type="button"
              aria-pressed={pestana === nombre}
              onClick={() => setPestana(nombre)}
              className="min-h-11 border-b-2 border-transparent px-3 text-humo transition-colors hover:text-crema aria-pressed:border-coral aria-pressed:text-crema"
            >
              {nombre}
            </button>
          ))}
        </div>

        <div className="min-h-44">
          {pestana === 'Historia' && <p className="max-w-[65ch] text-humo">{juego.historia}</p>}
          {pestana === 'Tráiler' && (medios?.video ? <Trailer video={medios.video} cartel={medios.cartel} nombre={juego.nombre} /> : <VistaPrevia juego={juego} />)}
          {pestana === 'Capturas' && <Galeria capturas={medios.capturas} nombre={juego.nombre} />}
          {pestana === 'Reseñas' && <Resenas id={juego.id} />}
          {pestana === 'Requisitos' && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
              {Object.entries(juego.requisitos).map(([clave, valor]) => (
                <div key={clave} className="contents">
                  <dt className="text-humo">{clave}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <p className="font-titulo text-3xl font-extrabold">
            {precio(final)}
            {final < juego.precio && <s className="ml-2 text-base font-normal text-humo">{precio(juego.precio)}</s>}
          </p>
          <div className="flex items-center gap-2">
            <Deseo id={juego.id} />
            {conServidor && (
              <button
                type="button"
                aria-label={`Regalar ${juego.nombre}`}
                title="Regalar"
                onClick={() => abrir('regalo', { id: juego.id })}
                className="anima grid size-12 place-items-center rounded-xl border border-crema/35 transition-colors hover:border-coral"
              >
                <Icono nombre="regalo" className="size-6" />
              </button>
            )}
            <BotonCompra id={juego.id} />
          </div>
        </div>
        {juego.appid && (
          <a
            href={enlaceSteam(juego.appid)}
            target="_blank"
            rel="noreferrer"
            className="min-h-11 self-start py-2 text-durazno underline underline-offset-4"
          >
            Ver en Steam (se abre en otra pestaña)
          </a>
        )}
      </div>
    </div>
  )
}
