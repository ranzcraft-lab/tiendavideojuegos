// Cliente de Prisma 8. Solo se usa en el servidor.
import 'dotenv/config'
import postgres from '@prisma/orm-postgres/runtime'
import { contractFromJson } from '@prisma/orm-postgres/static'
import contrato from './prisma/contract.json' with { type: 'json' }

const url = process.env.DATABASE_URL ?? ''

export const hayBase = Boolean(url)
export const esLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(url)

// Con la base local (PGlite) solo se admite una conexión a la vez.
export const db = hayBase
  ? postgres({ contract: contractFromJson(contrato), url, poolOptions: { max: esLocal ? 1 : 10 } })
  : null

export const t = db?.orm.public

export const fecha = (valor) => (valor instanceof Date ? valor : new Date(String(valor)))
