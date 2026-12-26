// Arte oficial cargado desde los servidores de Steam (no se guarda en el proyecto).
// Las imágenes pertenecen a sus editores: para publicar la tienda hace falta permiso.
import { top100 } from './top100.js'

const base = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps'

const captura = (ruta) => `${base}/${ruta}`

// id de la página → número de aplicación en Steam
const juegos = {
  'elden-ring': [1245620, '1245620/ss_943bf6fe62352757d9070c1d33e50b92fe8539f1.1920x1080.jpg'],
  subnautica: [264710, '264710/ss_e182b6b20bb797500f9f63c561586d920d44e37c.1920x1080.jpg'],
  frostpunk: [323190, '323190/ss_1b9d6f3630a9e73c874c28649f734ecd6adbbe63.1920x1080.jpg'],
  'hollow-knight': [367520, '367520/ss_5384f9f8b96a0b9934b2bc35a4058376211636d2.1920x1080.jpg'],
  'forza-horizon-5': [1551360, '1551360/ss_cf56e25a0290556ba83229eb0ab370d10be0407c.1920x1080.jpg'],
  'civilization-vi': [289070, '289070/ss_12cc6e1f4084de5bc0f66bfdbe3aaf3e59388b53.1920x1080.jpg'],
  'stardew-valley': [413150, '413150/ss_b887651a93b0525739049eb4194f633de2df75be.1920x1080.jpg'],
  'street-fighter-6': [1364780, '1364780/ss_387137f8cccb048c35a8685634372e97785d40aa.1920x1080.jpg'],
}

const lanzamientos = {
  witchbrook: '1846700/ca1a6bde9054ef78cd5c557dcf011d77cfbf6411/ss_ca1a6bde9054ef78cd5c557dcf011d77cfbf6411.1920x1080.jpg',
  'metro-2039': '2590240/876b7a38dd916f1a62585d87fd9900c47980f8b6/ss_876b7a38dd916f1a62585d87fd9900c47980f8b6.1920x1080.jpg',
  fable: '2769570/6f4dc2bfc34f503b0cdd5f768c28970e7443956e/ss_6f4dc2bfc34f503b0cdd5f768c28970e7443956e.1920x1080.jpg',
  'final-fantasy-vii-revelation':
    '4354570/c166a76890654e65af2842070c8e88c660c16d23/ss_c166a76890654e65af2842070c8e88c660c16d23.1920x1080.jpg',
}

// Juegos añadidos o cambiados desde el panel: portada propia o la de Steam.
export function registrarArte(id, portada, appid) {
  if (portada) {
    for (const carpeta of ['juegos', 'cabecera', 'captura']) arteSteam[`${carpeta}/${id}`] = portada
  } else if (appid) {
    arteSteam[`juegos/${id}`] = `${base}/${appid}/library_600x900_2x.jpg`
    arteSteam[`cabecera/${id}`] = `${base}/${appid}/library_hero.jpg`
    arteSteam[`captura/${id}`] = `${base}/${appid}/library_hero.jpg`
  }
}

export const arteSteam = {
  // Top 100 (los ocho del catálogo se sustituyen por sus rutas de más abajo)
  ...Object.fromEntries(
    top100.flatMap((t) => [
      [`juegos/${t.id}`, t.portada],
      [`cabecera/${t.id}`, t.ancha],
    ]),
  ),

  // Fondos anchos del hero
  'fondo/elden-ring': `${base}/1245620/library_hero_2x.jpg`,
  'fondo/subnautica': `${base}/264710/library_hero_2x.jpg`,
  'fondo/frostpunk': `${base}/323190/library_hero_2x.jpg`,

  // Franjas de «¿A qué quieres jugar hoy?»
  'generos/accion': `${base}/1245620/library_600x900_2x.jpg`,
  'generos/aventura': `${base}/367520/library_600x900_2x.jpg`,
  'generos/carreras': `${base}/1551360/library_600x900_2x.jpg`,
  'generos/estrategia': `${base}/289070/library_600x900_2x.jpg`,
  'generos/simulacion': `${base}/413150/library_600x900_2x.jpg`,

  // Eventos de ejemplo
  'comunidad/evento-01': captura(juegos['stardew-valley'][1]),
  'comunidad/evento-02': captura(juegos['street-fighter-6'][1]),
  'comunidad/evento-03': captura('620/ss_f3f6787d74739d3b2ec8a484b5c994b3d31ef325.1920x1080.jpg'),

  ...Object.fromEntries(
    Object.entries(juegos).flatMap(([id, [app, foto]]) => [
      [`juegos/${id}`, `${base}/${app}/library_600x900_2x.jpg`], // portada vertical
      [`cabecera/${id}`, `${base}/${app}/library_hero.jpg`], // banda ancha
      [`captura/${id}`, captura(foto)],
    ]),
  ),
  ...Object.fromEntries(Object.entries(lanzamientos).map(([id, foto]) => [`lanzamientos/${id}`, captura(foto)])),
}
