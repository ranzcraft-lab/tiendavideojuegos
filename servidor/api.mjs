// Rutas de la tienda y del CRM. Los precios y los permisos se deciden aquí, nunca en el navegador.
import { db, t, fecha, hayBase } from './bd.mjs'
import { cifrar, comprobar, ficha, huella, permitir } from './seguridad.mjs'
import { correoCompra, correoRecuperacion, correoCarrito, correoRegalo, correoRebaja } from './correos.mjs'
import { resumen } from './analiticas.mjs'
import { compras } from './biblioteca.mjs'
import rutasComunidad, { DIAS_REEMBOLSO } from './comunidad.mjs'
import rutasSoporte from './soporte.mjs'
import { Fallo, exigir, entero, texto, siRepetido, historial, correoValido } from './util.mjs'
import { extrasTop } from '../src/data/juegos.js'

const DIA = 86_400_000
const APP_URL = () => process.env.APP_URL ?? 'http://localhost:5173'
const POCAS_CLAVES = 3

const rutas = []
const ruta = (metodo, patron, manejar, acceso = 'libre') =>
  rutas.push({ metodo, patron: new RegExp(`^${patron.replace(/:\w+/g, '([^/]+)')}$`), manejar, acceso })

const publico = (u) => ({ id: u.id, nombre: u.nombre, correo: u.correo, rol: u.rol, bloqueado: u.bloqueado, aceptaAvisos: u.aceptaAvisos, creado: fecha(u.creado) })

/* ── Sesión ─────────────────────────────────────────── */

const leerCookie = (req) => /(?:^|;\s*)umbral_sesion=([a-f0-9]+)/.exec(req.headers.cookie ?? '')?.[1]

async function usuarioDe(req) {
  const token = leerCookie(req)
  if (!token) return null
  const sesion = await t.Sesion.first({ id: huella(token) })
  if (!sesion || fecha(sesion.caduca) < new Date()) return null
  const usuario = await t.Usuario.first({ id: sesion.usuarioId })
  return usuario && !usuario.bloqueado ? usuario : null
}

function ponerCookie(res, req, valor, segundos) {
  const segura = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : ''
  res.setHeader('Set-Cookie', `umbral_sesion=${valor}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${segundos}${segura}`)
}

async function abrirSesion(req, res, usuario) {
  const token = ficha()
  await t.Sesion.create({ id: huella(token), usuarioId: usuario.id, caduca: new Date(Date.now() + 7 * DIA) })
  ponerCookie(res, req, token, 7 * 86400)
}

const cerrarSesiones = async (usuarioId) => {
  for (const s of await t.Sesion.where({ usuarioId }).all()) await t.Sesion.where({ id: s.id }).deleteFirst()
}

async function pedirRecuperacion(usuario) {
  const token = ficha()
  await t.Recuperacion.create({ id: huella(token), usuarioId: usuario.id, caduca: new Date(Date.now() + 30 * 60_000) })
  const enlace = `${APP_URL()}/#/clave/${token}`
  const estado = await correoRecuperacion(usuario, enlace)
  if (estado !== 'enviado' && process.env.NODE_ENV !== 'production') console.log(`\n[sin correo real] Enlace para ${usuario.correo}:\n${enlace}\n`)
}

ruta('GET', '/yo', async ({ usuario }) => {
  if (!usuario) return { usuario: null }
  const { pedidos, lineas, reembolsos, propias } = await compras(usuario.id)
  const ids = new Set(pedidos.map((p) => p.id))
  const claves = (await t.Clave.all()).filter((c) => ids.has(c.pedidoId))
  const claveDe = (l) => claves.find((c) => c.pedidoId === l.pedidoId && c.juegoId === l.juegoId)?.codigo
  const carrito = await t.Carrito.first({ usuarioId: usuario.id })
  return {
    usuario: publico(usuario),
    biblioteca: [...new Set(propias.map((l) => l.juegoId))],
    claves: Object.fromEntries(propias.map((l) => [l.juegoId, claveDe(l)]).filter(([, c]) => c)),
    pedidos: pedidos
      .sort((a, b) => b.id - a.id)
      .map((p) => ({
        id: p.id,
        total: p.total / 100,
        creado: fecha(p.creado),
        reembolsable: Date.now() - fecha(p.creado) < DIAS_REEMBOLSO * DIA,
        lineas: lineas
          .filter((l) => l.pedidoId === p.id)
          .map((l) => ({ id: l.id, juegoId: l.juegoId, nombre: l.nombre, precio: l.precio / 100, regaloPara: l.regaloPara, reembolso: reembolsos.find((r) => r.lineaId === l.id)?.estado ?? null })),
      })),
    deseos: (await t.Deseo.where({ usuarioId: usuario.id }).all()).map((d) => d.juegoId),
    carrito: carrito?.juegos ? carrito.juegos.split(',') : [],
  }
})

ruta('POST', '/registro', async ({ req, res, cuerpo, ip }) => {
  exigir(permitir(`registro:${ip}`, 10), 'Demasiados intentos. Espera unos minutos.', 429)
  const correo = String(cuerpo.correo ?? '').trim().toLowerCase()
  exigir(correoValido(correo), 'Escribe un correo válido.')
  const nombre = texto(cuerpo.nombre, 80, 'nombre')
  exigir(typeof cuerpo.clave === 'string' && cuerpo.clave.length >= 8 && cuerpo.clave.length <= 200, 'La contraseña necesita al menos 8 caracteres.')
  exigir(!(await t.Usuario.where({ correo }).first()), 'Ya hay una cuenta con ese correo.', 409)
  const usuario = await t.Usuario.create({ correo, nombre, clave: await cifrar(cuerpo.clave), aceptaAvisos: Boolean(cuerpo.aceptaAvisos) })
  await abrirSesion(req, res, usuario)
  return { usuario: publico(usuario) }
})

ruta('POST', '/entrar', async ({ req, res, cuerpo, ip }) => {
  const correo = String(cuerpo.correo ?? '').trim().toLowerCase()
  exigir(permitir(`entrar:${ip}:${correo}`), 'Demasiados intentos. Espera unos minutos.', 429)
  const usuario = correo ? await t.Usuario.where({ correo }).first() : null
  exigir(usuario && (await comprobar(String(cuerpo.clave ?? ''), usuario.clave)), 'Correo o contraseña incorrectos.', 401)
  exigir(!usuario.bloqueado, 'Esta cuenta está bloqueada.', 403)
  await abrirSesion(req, res, usuario)
  return { usuario: publico(usuario) }
})

ruta('POST', '/salir', async ({ req, res }) => {
  const token = leerCookie(req)
  if (token) await t.Sesion.where({ id: huella(token) }).deleteFirst()
  ponerCookie(res, req, '', 0)
  return {}
})

ruta('POST', '/clave/olvide', async ({ cuerpo, ip }) => {
  exigir(permitir(`olvide:${ip}`, 5), 'Demasiados intentos. Espera unos minutos.', 429)
  const correo = String(cuerpo.correo ?? '').trim().toLowerCase()
  const usuario = correo ? await t.Usuario.where({ correo }).first() : null
  if (usuario) await pedirRecuperacion(usuario)
  return {} // misma respuesta exista o no la cuenta
})

ruta('POST', '/clave/nueva', async ({ cuerpo }) => {
  const peticion = await t.Recuperacion.first({ id: huella(String(cuerpo.token ?? '')) })
  exigir(peticion && !peticion.usado && fecha(peticion.caduca) > new Date(), 'El enlace ha caducado o ya se usó.')
  exigir(String(cuerpo.clave ?? '').length >= 8, 'La contraseña necesita al menos 8 caracteres.')
  await t.Usuario.where({ id: peticion.usuarioId }).updateFirst({ clave: await cifrar(String(cuerpo.clave)) })
  await t.Recuperacion.where({ id: peticion.id }).updateFirst({ usado: true })
  await cerrarSesiones(peticion.usuarioId)
  return {}
})

/* ── Tienda ─────────────────────────────────────────── */

const promosActivas = async () => {
  const ahora = new Date()
  return (await t.Promocion.all()).filter((p) => fecha(p.inicio) <= ahora && fecha(p.fin) > ahora)
}

ruta('GET', '/tienda', async () => {
  const juegos = (await t.Juego.all()).sort((a, b) => a.orden - b.orden)
  const promos = await promosActivas()
  return {
    juegos: juegos.map((j) => ({ ...j, precio: j.precio / 100, generos: j.generos ? j.generos.split(',') : [] })),
    promos: promos.map((p) => ({ juegoId: p.juegoId, descuento: p.descuento / 100, fin: fecha(p.fin) })),
  }
})

async function precios(ids) {
  const promos = await promosActivas()
  const lista = []
  for (const id of ids) {
    const juego = await t.Juego.first({ id })
    const extra = juego ? null : extrasTop.find((e) => e.id === id)
    exigir(juego ? juego.visible : extra && extra.precio > 0, 'Uno de los juegos ya no está a la venta. Quítalo del carrito.')
    const base = juego ? juego.precio : Math.round(extra.precio * 100)
    const descuento = Math.max(0, ...promos.filter((p) => p.juegoId === id).map((p) => p.descuento))
    lista.push({ juegoId: id, nombre: (juego ?? extra).nombre, generos: juego?.generos ?? '', precio: Math.round(base * (1 - descuento / 100)) })
  }
  return lista
}

async function cuponValido(codigo) {
  if (!codigo) return null
  const cupon = await t.Cupon.first({ codigo: String(codigo).trim().toUpperCase() })
  exigir(cupon && fecha(cupon.caduca) > new Date() && cupon.usos < cupon.usosMax, 'Ese cupón no existe o ya no está disponible.')
  return cupon
}

ruta('POST', '/cupon', async ({ cuerpo, ip }) => {
  exigir(permitir(`cupon:${ip}`, 20), 'Demasiados intentos. Espera unos minutos.', 429)
  const cupon = await cuponValido(cuerpo.codigo)
  exigir(cupon, 'Escribe un código.')
  return { codigo: cupon.codigo, descuento: cupon.descuento / 100 }
})

ruta(
  'POST',
  '/pedidos',
  async ({ usuario, cuerpo }) => {
    const ids = [...new Set(Array.isArray(cuerpo.juegos) ? cuerpo.juegos.map(String) : [])]
    exigir(ids.length > 0 && ids.length <= 50, 'El carrito está vacío.')
    const regaloPara = cuerpo.regaloPara ? String(cuerpo.regaloPara).trim().toLowerCase() : null
    let mensaje = ''
    if (regaloPara) {
      exigir(correoValido(regaloPara), 'Escribe el correo de quien lo recibe.')
      exigir(regaloPara !== usuario.correo, 'Para regalar, escribe el correo de otra persona.')
      exigir(permitir(`regalo:${usuario.id}`, 10), 'Demasiados regalos seguidos. Espera unos minutos.', 429)
      mensaje = texto(cuerpo.mensaje, 200, 'mensaje', false)
    } else {
      const yaTiene = (await compras(usuario.id)).propias.map((l) => l.juegoId)
      exigir(!ids.some((id) => yaTiene.includes(id)), 'Ya tienes uno de esos juegos en tu biblioteca.')
    }

    const lineas = await precios(ids)
    const cupon = await cuponValido(cuerpo.cupon)
    const subtotal = lineas.reduce((s, l) => s + l.precio, 0)
    const descuento = cupon ? Math.round((subtotal * cupon.descuento) / 100) : 0

    const claves = {}
    const pedido = await db.transaction(async (tx) => {
      const nuevo = await tx.orm.public.Pedido.create({ usuarioId: usuario.id, subtotal, descuento, total: subtotal - descuento, cupon: cupon?.codigo ?? null })
      for (const linea of lineas) {
        await tx.orm.public.Linea.create({ pedidoId: nuevo.id, ...linea, regaloPara })
        const libre = (await tx.orm.public.Clave.where({ juegoId: linea.juegoId }).all()).find((c) => c.pedidoId === null)
        if (libre) {
          await tx.orm.public.Clave.where({ id: libre.id }).updateFirst({ pedidoId: nuevo.id })
          claves[linea.juegoId] = libre.codigo
        }
      }
      if (cupon) await tx.orm.public.Cupon.where({ codigo: cupon.codigo }).updateFirst({ usos: cupon.usos + 1 })
      return nuevo
    })
    // Un regalo no toca el carrito; una compra propia lo vacía.
    if (!regaloPara) await t.Carrito.where({ usuarioId: usuario.id }).deleteFirst()
    // En un regalo, la confirmación de quien compra no lleva las claves.
    const correo = await correoCompra(usuario, pedido, lineas, regaloPara ? {} : claves, regaloPara)
    const regalo = regaloPara ? await correoRegalo(usuario, regaloPara, mensaje, lineas, claves, APP_URL()) : null
    // Si el regalo salió por correo, la clave es solo de quien lo recibe. Sin correo real, se muestra para entregarla a mano.
    return { pedido: pedido.id, total: pedido.total / 100, claves: regalo === 'enviado' ? {} : claves, correo, regaloPara, regalo }
  },
  'cliente',
)

ruta(
  'POST',
  '/carrito',
  async ({ usuario, cuerpo }) => {
    const juegos = (Array.isArray(cuerpo.juegos) ? cuerpo.juegos.map(String) : []).slice(0, 50).join(',')
    const datos = { juegos, actualizado: new Date(), avisado: false }
    const actualizar = () => t.Carrito.where({ usuarioId: usuario.id }).updateFirst(datos)
    if (await t.Carrito.first({ usuarioId: usuario.id })) await actualizar()
    else await t.Carrito.create({ usuarioId: usuario.id, ...datos }).catch(siRepetido(actualizar))
    return {}
  },
  'cliente',
)

ruta(
  'POST',
  '/deseos',
  async ({ usuario, cuerpo }) => {
    const juegoId = texto(cuerpo.juegoId, 120, 'juego')
    const actual = await t.Deseo.where({ usuarioId: usuario.id, juegoId }).first()
    if (actual) await t.Deseo.where({ id: actual.id }).deleteFirst()
    else await t.Deseo.create({ usuarioId: usuario.id, juegoId }).catch(siRepetido())
    return { marcado: !actual }
  },
  'cliente',
)

ruta('POST', '/registros', async ({ cuerpo, ip }) => {
  exigir(permitir(`registros:${ip}`, 20), 'Demasiados intentos. Espera unos minutos.', 429)
  const tipo = ['boletin', 'aviso'].find((x) => x === cuerpo.tipo)
  const correo = String(cuerpo.correo ?? '').trim().toLowerCase()
  exigir(tipo && correoValido(correo), 'Escribe un correo válido.')
  const datos = { tipo, correo, referencia: texto(cuerpo.referencia, 120, 'referencia', false) }
  if (!(await t.Registro.where(datos).first())) await t.Registro.create(datos).catch(siRepetido())
  return {}
})

/* ── CRM (solo administradores) ─────────────────────── */

const admin = (metodo, patron, manejar) => ruta(metodo, `/admin${patron}`, manejar, 'admin')

admin('GET', '/resumen', async ({ consulta }) => {
  const juegos = await t.Juego.all()
  const claves = await t.Clave.all()
  const alertas = juegos
    .filter((j) => claves.some((c) => c.juegoId === j.id))
    .map((j) => ({ nombre: j.nombre, quedan: claves.filter((c) => c.juegoId === j.id && c.pedidoId === null).length }))
    .filter((a) => a.quedan <= POCAS_CLAVES)
  return { ...(await resumen(consulta.get('periodo'))), alertas }
})

admin('GET', '/usuarios', async () => {
  const pedidos = await t.Pedido.all()
  const usuarios = (await t.Usuario.all()).sort((a, b) => b.id - a.id)
  return {
    usuarios: usuarios.map((u) => {
      const suyos = pedidos.filter((p) => p.usuarioId === u.id)
      return { ...publico(u), pedidos: suyos.length, gastado: suyos.reduce((s, p) => s + p.total, 0) / 100 }
    }),
  }
})

admin('POST', '/usuarios/:id', async ({ usuario, cuerpo, partes }) => {
  const otro = await t.Usuario.first({ id: entero(partes[0], 1, 1e9, 'usuario') })
  exigir(otro, 'No existe ese usuario.', 404)
  exigir(otro.id !== usuario.id, 'No puedes cambiar tu propio rol ni bloquearte.')
  const cambios = {}
  if (cuerpo.rol !== undefined) {
    exigir(['cliente', 'admin'].includes(cuerpo.rol), 'Rol no válido.')
    cambios.rol = cuerpo.rol
  }
  if (cuerpo.bloqueado !== undefined) cambios.bloqueado = Boolean(cuerpo.bloqueado)
  await t.Usuario.where({ id: otro.id }).updateFirst(cambios)
  if (cambios.bloqueado || cambios.rol) await cerrarSesiones(otro.id)
  await historial(usuario, 'usuario', `${otro.correo}: ${JSON.stringify(cambios)}`)
  return {}
})

admin('POST', '/usuarios/:id/recuperar', async ({ usuario, partes }) => {
  const otro = await t.Usuario.first({ id: entero(partes[0], 1, 1e9, 'usuario') })
  exigir(otro, 'No existe ese usuario.', 404)
  await pedirRecuperacion(otro)
  await historial(usuario, 'recuperación', otro.correo)
  return {}
})

const datosJuego = (c) => {
  const portada = texto(c.portada, 500, 'portada', false)
  exigir(!portada || /^https:\/\//.test(portada), 'La portada debe ser una dirección https.')
  return {
    nombre: texto(c.nombre, 120, 'nombre'),
    precio: entero(Math.round(Number(c.precio) * 100), 0, 100_000_00, 'precio'),
    frase: texto(c.frase, 300, 'frase', false),
    historia: texto(c.historia, 2000, 'historia', false),
    generos: (Array.isArray(c.generos) ? c.generos : []).map((g) => texto(g, 30, 'género')).join(','),
    portada,
    appid: c.appid ? entero(c.appid, 1, 2e9, 'número de Steam') : null,
    visible: c.visible !== false,
  }
}

admin('POST', '/juegos', async ({ usuario, cuerpo }) => {
  const datos = datosJuego(cuerpo)
  const base = datos.nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'juego'
  let id = base
  for (let i = 2; await t.Juego.first({ id }); i++) id = `${base}-${i}`
  const orden = Math.max(0, ...(await t.Juego.all()).map((j) => j.orden)) + 1
  await t.Juego.create({ id, orden, ...datos })
  await historial(usuario, 'juego nuevo', datos.nombre)
  return { id }
})

admin('POST', '/juegos-orden', async ({ usuario, cuerpo }) => {
  const ids = Array.isArray(cuerpo.ids) ? cuerpo.ids.map(String) : []
  for (const [i, id] of ids.entries()) await t.Juego.where({ id }).updateFirst({ orden: i + 1 })
  await historial(usuario, 'orden', 'Cambió el orden del catálogo')
  return {}
})

admin('POST', '/juegos/:id', async ({ usuario, cuerpo, partes }) => {
  const juego = await t.Juego.first({ id: partes[0] })
  exigir(juego, 'No existe ese juego.', 404)
  const datos = datosJuego(cuerpo)
  await t.Juego.where({ id: juego.id }).updateFirst(datos)
  const cambioPrecio = datos.precio !== juego.precio ? ` (precio ${juego.precio / 100} → ${datos.precio / 100})` : ''
  await historial(usuario, 'juego editado', datos.nombre + cambioPrecio)
  return {}
})

// Con ventas se oculta, para no romper las estadísticas.
admin('DELETE', '/juegos/:id', async ({ usuario, partes }) => {
  const juego = await t.Juego.first({ id: partes[0] })
  exigir(juego, 'No existe ese juego.', 404)
  const vendido = Boolean(await t.Linea.where({ juegoId: juego.id }).first())
  if (vendido) await t.Juego.where({ id: juego.id }).updateFirst({ visible: false })
  else await t.Juego.where({ id: juego.id }).deleteFirst()
  await historial(usuario, vendido ? 'juego ocultado' : 'juego eliminado', juego.nombre)
  return { ocultado: vendido }
})

admin('GET', '/promos', async () => ({
  promos: (await t.Promocion.all()).map((p) => ({ ...p, inicio: fecha(p.inicio), fin: fecha(p.fin) })),
  cupones: (await t.Cupon.all()).map((c) => ({ ...c, caduca: fecha(c.caduca) })),
}))

admin('POST', '/promos', async ({ usuario, cuerpo }) => {
  const juego = await t.Juego.first({ id: String(cuerpo.juegoId) })
  exigir(juego, 'Elige un juego.')
  const inicio = new Date(`${cuerpo.inicio}T00:00:00`)
  const fin = new Date(`${cuerpo.fin}T23:59:59`)
  exigir(fin > inicio, 'Revisa las fechas.')
  const descuento = entero(cuerpo.descuento, 1, 90, 'descuento')
  await t.Promocion.create({ juegoId: juego.id, descuento, inicio, fin })
  await historial(usuario, 'promoción', `${juego.nombre} -${descuento} %`)
  return { avisados: await avisarRebajas() }
})

admin('DELETE', '/promos/:id', async ({ usuario, partes }) => {
  await t.Promocion.where({ id: entero(partes[0], 1, 1e9, 'promoción') }).deleteFirst()
  await historial(usuario, 'promoción eliminada', `n.º ${partes[0]}`)
  return {}
})

admin('POST', '/cupones', async ({ usuario, cuerpo }) => {
  const codigo = texto(cuerpo.codigo, 30, 'código').toUpperCase()
  exigir(/^[A-Z0-9-]+$/.test(codigo), 'El código solo admite letras, números y guiones.')
  exigir(!(await t.Cupon.first({ codigo })), 'Ese código ya existe.', 409)
  const caduca = new Date(`${cuerpo.caduca}T23:59:59`)
  exigir(caduca > new Date(), 'La fecha de caducidad debe ser futura.')
  await t.Cupon.create({ codigo, caduca, descuento: entero(cuerpo.descuento, 1, 90, 'descuento'), usosMax: entero(cuerpo.usosMax, 1, 1_000_000, 'usos') })
  await historial(usuario, 'cupón', codigo)
  return {}
})

admin('DELETE', '/cupones/:codigo', async ({ usuario, partes }) => {
  await t.Cupon.where({ codigo: partes[0] }).deleteFirst()
  await historial(usuario, 'cupón eliminado', partes[0])
  return {}
})

admin('GET', '/claves', async () => {
  const claves = await t.Clave.all()
  return {
    juegos: (await t.Juego.all())
      .sort((a, b) => a.orden - b.orden)
      .map((j) => {
        const suyas = claves.filter((c) => c.juegoId === j.id)
        return { id: j.id, nombre: j.nombre, total: suyas.length, libres: suyas.filter((c) => c.pedidoId === null).length }
      }),
  }
})

admin('POST', '/claves', async ({ usuario, cuerpo }) => {
  const juego = await t.Juego.first({ id: String(cuerpo.juegoId) })
  exigir(juego, 'Elige un juego.')
  const codigos = [...new Set(String(cuerpo.codigos ?? '').split(/\r?\n/).map((c) => c.trim()).filter(Boolean))].slice(0, 1000)
  exigir(codigos.length > 0, 'Escribe al menos una clave, una por línea.')
  let nuevas = 0
  for (const codigo of codigos) {
    if (await t.Clave.where({ codigo }).first()) continue
    await t.Clave.create({ juegoId: juego.id, codigo })
    nuevas++
  }
  await historial(usuario, 'claves', `${nuevas} para ${juego.nombre}`)
  return { nuevas }
})

admin('GET', '/correos', async () => ({
  correos: (await t.Correo.all())
    .sort((a, b) => b.id - a.id)
    .slice(0, 100)
    .map((c) => ({ ...c, creado: fecha(c.creado) })),
}))

admin('GET', '/historial', async () => ({
  cambios: (await t.Cambio.all())
    .sort((a, b) => b.id - a.id)
    .slice(0, 200)
    .map((c) => ({ ...c, creado: fecha(c.creado) })),
}))

rutasComunidad(ruta, admin)
rutasSoporte(ruta)

/* ── Avisos: rebajas de la lista de deseos y carrito ── */

async function avisarRebajas() {
  let avisados = 0
  for (const promo of await promosActivas()) {
    if (promo.avisada) continue
    // Se marca antes de enviar para no repetir avisos.
    await t.Promocion.where({ id: promo.id }).updateFirst({ avisada: true })
    const juego = await t.Juego.first({ id: promo.juegoId })
    if (!juego?.visible) continue
    for (const deseo of await t.Deseo.where({ juegoId: juego.id }).all()) {
      const usuario = await t.Usuario.first({ id: deseo.usuarioId })
      if (!usuario?.aceptaAvisos || usuario.bloqueado) continue
      if ((await compras(usuario.id)).propias.some((l) => l.juegoId === juego.id)) continue
      await correoRebaja(usuario, juego.nombre, promo.descuento, APP_URL())
      avisados++
    }
  }
  return avisados
}

export async function avisar() {
  await avisarRebajas()
  await avisarCarritos()
}

async function avisarCarritos() {
  const limite = new Date(Date.now() - 3_600_000)
  for (const carrito of await t.Carrito.all()) {
    if (carrito.avisado || !carrito.juegos || fecha(carrito.actualizado) > limite) continue
    const usuario = await t.Usuario.first({ id: carrito.usuarioId })
    if (!usuario?.aceptaAvisos || usuario.bloqueado) continue
    const nombres = []
    for (const id of carrito.juegos.split(',')) nombres.push((await t.Juego.first({ id }))?.nombre ?? extrasTop.find((e) => e.id === id)?.nombre ?? id)
    await correoCarrito(usuario, nombres, APP_URL())
    await t.Carrito.where({ usuarioId: usuario.id }).updateFirst({ avisado: true })
  }
}

/* ── Entrada HTTP ───────────────────────────────────── */

const leerCuerpo = (req) =>
  new Promise((resolver, rechazar) => {
    let datos = ''
    req.on('data', (trozo) => {
      datos += trozo
      if (datos.length > 100_000) rechazar(new Fallo('Petición demasiado grande.', 413))
    })
    req.on('end', () => {
      try {
        resolver(datos ? JSON.parse(datos) : {})
      } catch {
        rechazar(new Fallo('Datos no válidos.'))
      }
    })
    req.on('error', rechazar)
  })

export async function atender(req, res) {
  const responder = (estado, cuerpo) => {
    res.statusCode = estado
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')
    res.end(JSON.stringify(cuerpo))
  }
  try {
    const url = new URL(req.url, 'http://local')
    exigir(hayBase, 'La base de datos no está conectada.', 503)
    let partes
    const encontrada = rutas.find((r) => r.metodo === req.method && (partes = r.patron.exec(url.pathname)))
    exigir(encontrada, 'No encontrado.', 404)

    // Protección contra envíos desde otras webs.
    if (req.method !== 'GET') {
      exigir(req.headers['content-type']?.startsWith('application/json'), 'Petición no válida.', 415)
      const origen = req.headers.origin
      exigir(!origen || new URL(origen).host === req.headers.host, 'Origen no permitido.', 403)
    }

    const usuario = await usuarioDe(req)
    if (encontrada.acceso !== 'libre') exigir(usuario, 'Entra en tu cuenta para continuar.', 401)
    if (encontrada.acceso === 'admin') exigir(usuario.rol === 'admin', 'No tienes permiso.', 403)

    const cuerpo = req.method === 'GET' ? {} : await leerCuerpo(req)
    const respuesta = await encontrada.manejar({
      req,
      res,
      usuario,
      cuerpo,
      consulta: url.searchParams,
      partes: partes.slice(1).map(decodeURIComponent),
      ip: req.socket.remoteAddress,
    })
    responder(200, respuesta)
  } catch (error) {
    if (!error.estado) console.error(error)
    responder(error.estado ?? 500, { error: error.estado ? error.message : 'Algo falló en el servidor.' })
  }
}
