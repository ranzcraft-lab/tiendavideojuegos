// Recorta el fondo verde del logo y genera las versiones para la web, el correo y la pestaña.
//   node servidor/quitar-verde.mjs
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ruta = (r) => fileURLToPath(new URL(`../${r}`, import.meta.url))
const carpeta = 'src/assets/imagenes/logo'

const { data, info } = await sharp(ruta(`${carpeta}/logo-original.webp`)).ensureAlpha().raw().toBuffer({ resolveWithObject: true })

// El logo solo usa vino, coral, durazno y crema: el verde que sobre sobre esa gama es fondo.
for (let i = 0; i < data.length; i += 4) {
  const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
  const sobra = g - (b + 0.45 * (r - b))
  if (sobra <= 0) continue
  const a = Math.max(0, 1 - sobra / 180)
  const rojo = a ? Math.min(255, r / a) : 0
  const azul = a ? Math.min(255, b / a) : 0
  data[i] = rojo
  data[i + 1] = Math.max(0, azul + 0.35 * (rojo - azul))
  data[i + 2] = azul
  data[i + 3] = a < 0.12 ? 0 : data[i + 3] * a
}

const recortado = await sharp(data, { raw: info }).trim({ threshold: 8 }).png().toBuffer()

await sharp(recortado).resize({ width: 480 }).png().toFile(ruta(`${carpeta}/logo.png`))
await sharp(recortado).resize({ width: 220 }).png().toFile(ruta(`${carpeta}/logo-correo.png`))

mkdirSync(ruta('public'), { recursive: true })
// Copia pública: la usa la vista de correos del panel.
await sharp(recortado).resize({ width: 220 }).png().toFile(ruta('public/logo-correo.png'))
const marca = await sharp(recortado).resize({ width: 60 }).toBuffer()
await sharp(Buffer.from('<svg width="64" height="64"><rect width="64" height="64" rx="14" fill="#0b1019"/></svg>'))
  .composite([{ input: marca }])
  .png()
  .toFile(ruta('public/favicon.png'))

const medidas = await sharp(recortado).metadata()
console.log(`Logo recortado: ${medidas.width}×${medidas.height}`)
