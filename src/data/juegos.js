// Juegos reales del catálogo de Steam.
// Precio regular (USD) y requisitos mínimos consultados el 26 de diciembre de 2026.
// Las descripciones son propias y la oferta de la semana es un ejemplo de esta maqueta.
import { top100 } from './top100.js'
import { precio } from '../config/marca.js'
import { registrarArte } from './arteSteam.js'

export const fechaPrecios = '26 de diciembre de 2026'

const equipo = (sistema, procesador, memoria, grafica, espacio) => ({
  Sistema: sistema,
  Procesador: procesador,
  Memoria: memoria,
  'Tarjeta gráfica': grafica,
  Espacio: espacio,
})

export const juegos = [
  {
    id: 'elden-ring',
    appid: 1245620,
    nombre: 'Elden Ring',
    generos: ['accion', 'aventura'],
    precio: 59.99,
    frase: 'Las Tierras Intermedias no perdonan. Tampoco olvidan a quien vuelve.',
    historia:
      'Rol y acción en un mundo abierto de fantasía oscura. Exploras a pie o a caballo, eliges cómo pelear y avanzas derrotando jefes que exigen paciencia.',
    requisitos: equipo('Windows 10', 'Intel Core i5-8400 o Ryzen 3 3300X', '12 GB', 'GTX 1060 3 GB o RX 580 4 GB', '60 GB'),
  },
  {
    id: 'subnautica',
    appid: 264710,
    nombre: 'Subnautica',
    generos: ['aventura'],
    precio: 29.99,
    frase: 'Un océano alienígena, poco oxígeno y algo enorme más abajo.',
    historia:
      'Supervivencia bajo el mar de otro planeta. Recolectas, construyes bases y submarinos, y bajas cada vez más hondo para averiguar qué pasó allí.',
    requisitos: equipo('Windows Vista SP2 de 64 bits o superior', 'Intel Haswell de 2 núcleos a 2.5 GHz', '4 GB', 'Intel HD 4600 o equivalente', '20 GB'),
  },
  {
    id: 'frostpunk',
    appid: 323190,
    nombre: 'Frostpunk',
    generos: ['estrategia', 'simulacion'],
    precio: 29.99,
    frase: 'La última ciudad bajo el hielo. El calor se reparte y tú decides cómo.',
    historia:
      'Construyes y gobiernas una ciudad alrededor de un generador en un mundo congelado. Cada ley salva a unos y le cuesta algo a otros.',
    requisitos: equipo('Windows 7, 8 o 10 de 64 bits', 'Doble núcleo a 3.2 GHz', '4 GB', 'GTX 660 o Radeon R7 370, 2 GB', '8 GB'),
  },
  {
    id: 'hollow-knight',
    appid: 367520,
    nombre: 'Hollow Knight',
    generos: ['aventura', 'accion'],
    precio: 14.99,
    frase: 'Un reino de insectos en ruinas, dibujado a mano.',
    historia:
      'Aventura de acción en dos dimensiones. Exploras cavernas conectadas entre sí, aprendes habilidades nuevas y vuelves a lugares que antes estaban cerrados.',
    requisitos: equipo('Windows 10 (21H1) o superior', 'Intel Core i3-3240 o AMD FX-4300', '4 GB', 'GTX 560 Ti o Radeon HD 7750, 1 GB', '9 GB'),
  },
  {
    id: 'forza-horizon-5',
    appid: 1551360,
    nombre: 'Forza Horizon 5',
    generos: ['carreras'],
    precio: 59.99,
    frase: 'México entero como pista. Elige coche y sal.',
    historia:
      'Carreras en mundo abierto por paisajes de México: selva, desierto, ciudad y volcán, con cientos de coches para coleccionar y ajustar.',
    requisitos: equipo('Windows 10 (18362) o superior', 'Intel i5-4460 o Ryzen 3 1200', '8 GB', 'GTX 970, RX 470 o Arc A380', '110 GB'),
  },
  {
    id: 'civilization-vi',
    appid: 289070,
    nombre: 'Civilization VI',
    generos: ['estrategia'],
    precio: 59.99,
    frase: 'De la primera aldea a las estrellas, turno a turno.',
    historia:
      'Diriges una civilización a lo largo de la historia. Investigas, levantas distritos, pactas o haces la guerra, y ganas por ciencia, cultura, fe o fuerza.',
    requisitos: equipo('Windows 7, 8.1 o 10 de 64 bits', 'Intel Core i3 a 2.5 GHz o Phenom II', '4 GB', '1 GB (AMD 5570, NVIDIA 450 o Intel 530)', '17 GB'),
  },
  {
    id: 'stardew-valley',
    appid: 413150,
    nombre: 'Stardew Valley',
    generos: ['simulacion'],
    precio: 14.99,
    frase: 'La granja del abuelo te espera. Sin prisas.',
    historia:
      'Siembras, pescas, bajas a las minas y conoces a la gente del pueblo. Las estaciones cambian y tú decides a qué dedicar cada día.',
    requisitos: equipo('Windows Vista o superior', '2 GHz', '2 GB', '256 MB de video, shader model 3.0', '500 MB'),
  },
  {
    id: 'street-fighter-6',
    appid: 1364780,
    nombre: 'Street Fighter 6',
    generos: ['accion'],
    precio: 39.99,
    frase: 'Un golpe bien leído vale más que diez al aire.',
    historia:
      'Lucha uno contra uno con modo historia en mundo abierto, combates en línea y un sistema de controles pensado también para quien empieza.',
    requisitos: equipo('Windows 10 de 64 bits', 'Intel Core i5-7500 o Ryzen 3 1200', '8 GB', 'GTX 1060 6 GB o RX 580 4 GB', '60 GB'),
  },
]

export const oferta = { juegoId: 'hollow-knight', descuento: 0.4, fin: null }

// Descuento de cada juego en promoción (0.4 = 40 %).
const descuentos = { [oferta.juegoId]: oferta.descuento }

// Del top 100 que no están en el catálogo: ficha breve.
export const extrasTop = top100
  .filter((t) => !juegos.some((j) => j.id === t.id))
  .map((t) => ({ ...t, generos: [], frase: `Puesto ${t.puesto} entre los más jugados de Steam.` }))

const originales = [...juegos]
let ocultos = []

export const juegoPorId = (id) =>
  juegos.find((j) => j.id === id) ??
  ocultos.find((j) => j.id === id) ??
  originales.find((j) => j.id === id) ??
  extrasTop.find((j) => j.id === id)

// Sustituye el catálogo fijo por el de la base de datos, antes de dibujar la página.
export function aplicarTienda({ juegos: filas, promos }) {
  const completos = filas.map(({ portada, ...fila }) => {
    const base = originales.find((j) => j.id === fila.id)
    registrarArte(fila.id, portada, base ? null : fila.appid)
    return { ...base, ...fila }
  })
  juegos.splice(0, juegos.length, ...completos.filter((j) => j.visible))
  ocultos = completos.filter((j) => !j.visible)

  Object.keys(descuentos).forEach((id) => delete descuentos[id])
  for (const p of promos) descuentos[p.juegoId] = Math.max(descuentos[p.juegoId] ?? 0, p.descuento)
  const destacada = promos.filter((p) => juegos.some((j) => j.id === p.juegoId)).sort((a, b) => b.descuento - a.descuento)[0]
  Object.assign(oferta, destacada ?? { juegoId: null, descuento: 0, fin: null })
}

export const etiquetaPrecio = (juego) =>
  juego.precio === null ? 'No disponible' : juego.precio === 0 ? 'Gratis' : precio(precioFinal(juego))

export const enlaceSteam = (appid) => `https://store.steampowered.com/app/${appid}/`

export const precioFinal = (juego) =>
  descuentos[juego.id] ? Math.round(juego.precio * (1 - descuentos[juego.id]) * 100) / 100 : juego.precio
