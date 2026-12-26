// Contraseñas, sesiones y límite de intentos.
import { randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto'
import { promisify } from 'node:util'

const derivar = promisify(scrypt)

export async function cifrar(clave) {
  const sal = randomBytes(16)
  const hash = await derivar(clave, sal, 64)
  return `s1$${sal.toString('hex')}$${hash.toString('hex')}`
}

export async function comprobar(clave, guardada) {
  const [, sal, hash] = guardada.split('$')
  const esperado = Buffer.from(hash, 'hex')
  const obtenido = await derivar(clave, Buffer.from(sal, 'hex'), esperado.length)
  return timingSafeEqual(esperado, obtenido)
}

export const ficha = () => randomBytes(32).toString('hex')
export const huella = (texto) => createHash('sha256').update(texto).digest('hex')

const intentos = new Map()

// Devuelve false al superar `maximo` intentos en diez minutos.
export function permitir(llave, maximo = 8) {
  const ahora = Date.now()
  const lista = (intentos.get(llave) ?? []).filter((m) => ahora - m < 600_000)
  lista.push(ahora)
  intentos.set(llave, lista)
  return lista.length <= maximo
}
