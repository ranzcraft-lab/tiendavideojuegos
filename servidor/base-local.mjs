// Base de datos PostgreSQL local para probar sin Supabase:  npm run bd:local
import { PGlite } from '@electric-sql/pglite'
import { PGLiteSocketServer } from '@electric-sql/pglite-socket'

const db = await PGlite.create(new URL('../.base-local', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const servidor = new PGLiteSocketServer({ db, port: 5433, host: '127.0.0.1', maxConnections: 10 })
await servidor.start()
console.log('Base local en postgresql://postgres:postgres@127.0.0.1:5433/postgres')

const cerrar = async () => {
  await servidor.stop()
  await db.close()
  process.exit(0)
}
process.on('SIGINT', cerrar)
process.on('SIGTERM', cerrar)
