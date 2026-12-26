// Las reseñas en español más votadas como útiles en Steam. Se piden a Valve al vuelo y no se
// guardan en la base: solo 6 horas en memoria, recortadas y con enlace a la original.
const DIRECCION = 'https://api.steampowered.com/IUserReviewsService/GetAppReviews/v1/?input_json='
const SEIS_HORAS = 6 * 3_600_000
const LARGO = 420
const memoria = new Map()

async function pedir(appid, extra) {
  const datos = { appid, languages: ['spanish', 'latam'], num_per_page: 100, ...extra }
  const r = await fetch(DIRECCION + encodeURIComponent(JSON.stringify(datos)), { signal: AbortSignal.timeout(10_000) })
  if (!r.ok) throw new Error(`Steam respondió ${r.status}`)
  return (await r.json()).response?.reviews ?? []
}

// Quita el formato de Steam, los spoilers y los dibujos hechos con símbolos.
const limpiar = (texto) =>
  String(texto ?? '')
    .replace(/\[spoiler\][\s\S]*?(\[\/spoiler\]|$)/gi, '(spoiler oculto)')
    .replace(/\[\/?(h[1-6]|b|i|u|s|strike|list|olist|quote|code|table|tr|th|td|hr|url|noparse|\*)(=[^\]]*)?\]/gi, '')
    .split('\n')
    .map((linea) => linea.trim())
    .filter((linea) => !linea || /[\p{L}\p{N}]/u.test(linea))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

async function masVotadas(appid) {
  // Steam solo ordena por utilidad dentro del último año; las de siempre con muchos votos
  // salen en su orden «graciosas». Se juntan las dos listas y se descartan los chistes.
  const listas = await Promise.all([pedir(appid, { filter: 0, day_range: 365 }), pedir(appid, { filter: 3 })])
  const unicas = new Map(listas.flat().map((r) => [r.recommendationid, r]))
  return [...unicas.values()]
    .filter((r) => r.votes_up > 0 && r.votes_funny <= r.votes_up / 2)
    .map((r) => ({ ...r, limpio: limpiar(r.review) }))
    .filter((r) => r.limpio.length >= 80)
    .sort((a, b) => b.votes_up - a.votes_up)
    .slice(0, 10)
    .map((r) => {
      const recortada = r.limpio.length > LARGO
      return {
        id: r.recommendationid,
        recomienda: Boolean(r.voted_up),
        texto: recortada ? `${r.limpio.slice(0, LARGO).replace(/\s+\S*$/, '')}…` : r.limpio,
        recortada,
        utiles: r.votes_up,
        horas: Math.round((r.author?.playtime_at_review ?? r.author?.playtime_forever ?? 0) / 60),
        gratis: Boolean(r.received_for_free),
        creado: r.timestamp_created * 1000,
        enlace: `https://steamcommunity.com/profiles/${encodeURIComponent(r.author?.steamid)}/recommended/${appid}/`,
      }
    })
}

export default function resenasDeSteam(appid) {
  const guardada = memoria.get(appid)
  if (guardada && guardada.hasta > Date.now()) return guardada.promesa
  const promesa = masVotadas(appid)
  memoria.set(appid, { hasta: Date.now() + SEIS_HORAS, promesa })
  promesa.catch(() => memoria.delete(appid))
  return promesa
}
