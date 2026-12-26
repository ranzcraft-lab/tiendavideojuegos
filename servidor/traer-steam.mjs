// Trae de Steam las valoraciones, capturas y tráileres:  npm run steam
// Son datos públicos; se guardan en src/data/steam.js con la fecha de consulta.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { top100 } from '../src/data/top100.js'
import { juegos } from '../src/data/juegos.js'

const pedir = async (url) => {
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const respuesta = await fetch(url, { signal: AbortSignal.timeout(20_000) })
      if (respuesta.ok) return await respuesta.json()
    } catch {
      // se reintenta
    }
    await new Promise((r) => setTimeout(r, 2000 * intento))
  }
  return null
}

const valoraciones = {}
const appids = [...new Set([...juegos, ...top100].map((j) => j.appid))]
for (let i = 0; i < appids.length; i += 40) {
  const consulta = { ids: appids.slice(i, i + 40).map((appid) => ({ appid })), context: { language: 'spanish', country_code: 'US' }, data_request: { include_reviews: true } }
  const r = await pedir(`https://api.steampowered.com/IStoreBrowseService/GetItems/v1?input_json=${encodeURIComponent(JSON.stringify(consulta))}`)
  for (const item of r?.response?.store_items ?? []) {
    const q = item.reviews?.summary_filtered
    if (q?.review_count) valoraciones[item.appid] = [q.percent_positive, q.review_count]
  }
}

const medios = {}
for (const juego of juegos) {
  const d = (await pedir(`https://store.steampowered.com/api/appdetails?appids=${juego.appid}&l=spanish`))?.[juego.appid]?.data
  if (!d) continue
  const video = d.movies?.find((m) => m.highlight) ?? d.movies?.[0]
  medios[juego.appid] = {
    capturas: (d.screenshots ?? []).slice(0, 8).map((s) => s.path_full.split('?')[0]),
    video: video?.hls_h264 ?? null,
    cartel: video?.thumbnail?.split('?')[0] ?? null,
  }
}

const hoy = new Date().toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })
writeFileSync(
  fileURLToPath(new URL('../src/data/steam.js', import.meta.url)),
  `// Generado por servidor/traer-steam.mjs. No editar a mano.
export const fechaSteam = '${hoy}'
// appid → [porcentaje positivo, total de reseñas]
export const valoraciones = ${JSON.stringify(valoraciones)}
export const medios = ${JSON.stringify(medios, null, 2)}
`,
)
console.log(`Valoraciones: ${Object.keys(valoraciones).length} · Fichas con capturas: ${Object.keys(medios).length}`)
