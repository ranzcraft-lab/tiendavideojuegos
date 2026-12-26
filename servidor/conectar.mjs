// Guarda la conexión de Supabase en .env sin mostrar la contraseña:  npm run conectar
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { Writable } from 'node:stream'
import { fileURLToPath } from 'node:url'
import pg from 'pg'
import { modelos as tablas } from './modelos.mjs'

const archivo = fileURLToPath(new URL('../.env', import.meta.url))

let oculto = false
const salida = new Writable({
  write(trozo, _, listo) {
    if (!oculto) process.stdout.write(trozo)
    listo()
  },
})
const lector = createInterface({ input: process.stdin, output: salida, terminal: Boolean(process.stdin.isTTY) })
const lineas = lector[Symbol.asyncIterator]()

async function preguntar(texto, secreto = false) {
  process.stdout.write(texto)
  oculto = secreto
  const { value = '' } = await lineas.next()
  oculto = false
  if (secreto) process.stdout.write('\n')
  return value
}

const salir = (mensaje) => {
  console.log(`\n${mensaje}\nNo se ha cambiado nada. Puedes volver a intentarlo.`)
  process.exit(1)
}

console.log('\nConexión con Supabase\n')
console.log('1. En supabase.com abre tu proyecto y pulsa «Connect», arriba.')
console.log('2. Busca «Session pooler» y copia la cadena que empieza por postgresql://\n')

const pegada = (await preguntar('Pega aquí la cadena y pulsa Enter:\n> ')).trim().replace(/^DATABASE_URL=/, '').replace(/^["']|["']$/g, '')
const partes = /^(postgres(?:ql)?:\/\/)([^:/@]+)(?::(.*))?@([^@\s]+)$/.exec(pegada)
if (!partes) salir('Eso no parece la cadena de conexión. Debe empezar por postgresql:// y llevar una @.')

const [, protocolo, usuario, yaPuesta = '', resto] = partes
if (/:6543\b/.test(resto)) salir('Esa es la de «Transaction pooler» (puerto 6543). Copia la de «Session pooler» (puerto 5432).')

const sinRellenar = !yaPuesta || /YOUR-PASSWORD/i.test(yaPuesta)
console.log('\n3. Escribe la contraseña de tu base de datos. No se verá nada mientras escribes.')
console.log('   Si no la recuerdas, cámbiala en Supabase, en los ajustes de la base: «Reset database password».\n')
const escrita = await preguntar(sinRellenar ? 'Contraseña: ' : 'Contraseña (Enter para usar la de la cadena): ', true)
if (sinRellenar && !escrita) salir('Falta la contraseña.')

const clave = escrita ? encodeURIComponent(escrita) : yaPuesta
const local = /^(localhost|127\.0\.0\.1)[:/]/.test(resto)
let url = `${protocolo}${usuario}:${clave}@${resto}`
// Fuera de tu PC la conexión va cifrada.
if (!local && !/sslmode=/.test(url)) url += `${url.includes('?') ? '&' : '?'}uselibpqcompat=true&sslmode=require`

console.log('\nProbando la conexión…')
let existentes
try {
  const cliente = new pg.Client({ connectionString: url, connectionTimeoutMillis: 15_000 })
  await cliente.connect()
  const { rows } = await cliente.query("select tablename from pg_tables where schemaname = 'public'")
  existentes = rows.map((r) => r.tablename)
  await cliente.end()
} catch (error) {
  salir(
    error.code === '28P01'
      ? 'La contraseña no es correcta.'
      : `No se pudo conectar (${error.code ?? error.message}). Revisa que la cadena esté completa.`,
  )
}

const actual = existsSync(archivo) ? readFileSync(archivo, 'utf8') : ''
const linea = `DATABASE_URL=${url}`
writeFileSync(archivo, /^DATABASE_URL=.*$/m.test(actual) ? actual.replace(/^DATABASE_URL=.*$/m, () => linea) : `${actual}\n${linea}\n`)

const repetidas = existentes.filter((nombre) => tablas.includes(nombre))
console.log('\n✔ Conectado y guardado en .env')
console.log(`  Tablas que ya había en tu base: ${existentes.length}${repetidas.length ? ` (con nombres de la tienda: ${repetidas.join(', ')})` : ''}`)
console.log('\nVuelve al chat y escribe: listo\n')
process.exit(0)
