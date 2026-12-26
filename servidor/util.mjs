// Validaciones y registro de cambios que usan las rutas.
import { t } from './bd.mjs'

export class Fallo extends Error {
  constructor(mensaje, estado = 400) {
    super(mensaje)
    this.estado = estado
  }
}

export const exigir = (condicion, mensaje, estado) => {
  if (!condicion) throw new Fallo(mensaje, estado)
}
export const entero = (v, min, max, campo) => {
  const n = Number(v)
  exigir(Number.isInteger(n) && n >= min && n <= max, `Revisa el campo «${campo}».`)
  return n
}
export const texto = (v, max, campo, obligatorio = true) => {
  const s = String(v ?? '').trim()
  exigir(s.length <= max && (!obligatorio || s), `Revisa el campo «${campo}».`)
  return s
}
// Dos peticiones a la vez pueden intentar crear la misma fila.
export const siRepetido = (entonces) => (error) => {
  if (error.sqlState !== '23505') throw error
  return entonces?.()
}
export const historial = (autor, accion, detalle) => t.Cambio.create({ autor: autor.correo, accion, detalle })
export const correoValido = (c) => typeof c === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) && c.length <= 200
