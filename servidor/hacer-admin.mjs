// Da el rol de administrador a una cuenta ya registrada:  npm run admin -- correo@ejemplo.com
import { db, t } from './bd.mjs'

const correo = String(process.argv[2] ?? '').trim().toLowerCase()
const usuario = correo && t ? await t.Usuario.where({ correo }).first() : null

if (!usuario) {
  console.error('No hay ninguna cuenta con ese correo. Regístrate primero en la tienda.')
  process.exitCode = 1
} else {
  await t.Usuario.where({ id: usuario.id }).updateFirst({ rol: 'admin' })
  console.log(`${correo} ya es administrador. Entra de nuevo para ver el panel.`)
}
await db?.close()
