// Protege las tablas, carga el catálogo inicial y, si se pide, datos de prueba.
//   node servidor/preparar.mjs           → protege y siembra el catálogo
//   node servidor/preparar.mjs --demo    → además, usuarios y ventas de prueba (solo base local)
import pg from 'pg'
import { db, t, esLocal, hayBase } from './bd.mjs'
import { cifrar } from './seguridad.mjs'
import { modelos } from './modelos.mjs'
import { juegos, oferta } from '../src/data/juegos.js'

if (!hayBase) {
  console.error('Falta DATABASE_URL en el archivo .env')
  process.exit(1)
}

// En Supabase, las tablas del esquema public se pueden leer con la clave publicable
// si no tienen seguridad por filas. Se activa sin políticas: solo entra el servidor.
const cliente = new pg.Client({ connectionString: process.env.DATABASE_URL })
await cliente.connect()
const { rows } = await cliente.query("select tablename from pg_tables where schemaname = 'public'")
const roles = (await cliente.query("select rolname from pg_roles where rolname in ('anon','authenticated')")).rows.map((r) => r.rolname)
let protegidas = 0
for (const { tablename } of rows) {
  if (!modelos.includes(tablename)) continue
  const nombre = `"public"."${tablename.replace(/"/g, '""')}"`
  await cliente.query(`alter table ${nombre} enable row level security`)
  for (const rol of roles) await cliente.query(`revoke all on table ${nombre} from ${rol}`)
  protegidas++
}
await cliente.end()
console.log(`Tablas protegidas: ${protegidas} de ${modelos.length}`)
if (protegidas < modelos.length) {
  console.error('Faltan tablas. Ejecuta antes: npm run bd:crear')
  process.exit(1)
}

if (!(await t.Juego.first())) {
  for (const [i, j] of juegos.entries()) {
    await t.Juego.create({
      id: j.id,
      appid: j.appid,
      nombre: j.nombre,
      precio: Math.round(j.precio * 100),
      frase: j.frase,
      historia: j.historia,
      generos: j.generos.join(','),
      portada: '',
      orden: i + 1,
    })
  }
  await t.Promocion.create({
    juegoId: oferta.juegoId,
    descuento: Math.round(oferta.descuento * 100),
    inicio: new Date(Date.now() - 86_400_000),
    fin: new Date(Date.now() + 7 * 86_400_000),
  })
  console.log(`Catálogo cargado: ${juegos.length} juegos`)
}

if (process.argv.includes('--demo')) {
  if (!esLocal) {
    console.error('Los datos de prueba solo se cargan en la base local.')
    process.exit(1)
  }
  if (!(await t.Usuario.first())) {
    const clave = await cifrar('umbral-demo-2026')
    const dia = 86_400_000
    const admin = await t.Usuario.create({ correo: 'admin@umbral.test', nombre: 'Administración', clave, rol: 'admin', creado: new Date(Date.now() - 400 * dia) })
    const clientes = []
    for (let i = 1; i <= 24; i++) {
      clientes.push(await t.Usuario.create({ correo: `cliente${i}@umbral.test`, nombre: `Cliente de prueba ${i}`, clave, creado: new Date(Date.now() - ((i * 17) % 380) * dia) }))
    }
    // Reparto fijo (sin azar) para que las gráficas salgan siempre igual.
    for (let i = 0; i < 180; i++) {
      const juego = juegos[(i * i + 3 * i) % juegos.length]
      const precio = Math.round(juego.precio * 100)
      const pedido = await t.Pedido.create({
        usuarioId: clientes[i % clientes.length].id,
        subtotal: precio,
        descuento: 0,
        total: precio,
        creado: new Date(Date.now() - ((i * i) % 720) * dia),
      })
      await t.Linea.create({ pedidoId: pedido.id, juegoId: juego.id, nombre: juego.nombre, generos: juego.generos.join(','), precio })
    }
    for (let i = 1; i <= 5; i++) await t.Clave.create({ juegoId: 'elden-ring', codigo: `PRUEBA-ELDEN-${i}` })
    for (let i = 1; i <= 2; i++) await t.Clave.create({ juegoId: 'subnautica', codigo: `PRUEBA-SUBNAUTICA-${i}` })
    console.log(`Datos de prueba cargados. Administrador: ${admin.correo}`)
  }
}

await db.close()
