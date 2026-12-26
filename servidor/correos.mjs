// Correos en HTML. Sin SMTP configurado se guardan en la base y no salen.
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { t } from './bd.mjs'

const logo = fileURLToPath(new URL('../src/assets/imagenes/logo/logo-correo.png', import.meta.url))
const texto = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
export const dinero = (centavos) => `$${(centavos / 100).toFixed(2)}`

// `origen`: adjunto del correo enviado, o la imagen pública en la copia guardada.
const plantilla = (titulo, cuerpo, origen) => `<!doctype html>
<html lang="es"><body style="margin:0;background:#0b1019;font-family:Arial,Helvetica,sans-serif;color:#eef4fb">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b1019"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#131c2b;border-radius:16px;overflow:hidden">
<tr><td align="center" style="background:#0b1019;padding:24px;border-bottom:4px solid #0d72da">
${origen ? `<img src="${origen}" alt="" width="110" style="display:block;margin:0 auto 8px">` : ''}
<span style="font-size:26px;font-weight:bold;letter-spacing:4px;color:#eef4fb">UMBRAL</span>
</td></tr>
<tr><td style="padding:28px">
<h1 style="margin:0 0 16px;font-size:22px">${texto(titulo)}</h1>
${cuerpo}
</td></tr>
<tr><td style="padding:16px 28px;font-size:12px;color:#a0b2c9;border-top:1px solid #1e2b41">
Umbral · Maqueta de demostración. Ningún pago es real.
</td></tr>
</table></td></tr></table></body></html>`

const boton = (enlace, etiqueta) =>
  `<p style="margin:24px 0"><a href="${texto(enlace)}" style="background:#0d72da;color:#ffffff;font-weight:bold;text-decoration:none;padding:14px 22px;border-radius:10px;display:inline-block">${etiqueta}</a></p>`

// `copia` es lo que queda guardado: sin enlaces secretos.
async function enviar(para, asunto, titulo, cuerpo, copia = cuerpo) {
  let estado = 'guardado'
  if (process.env.SMTP_HOST) {
    try {
      const { default: nodemailer } = await import('nodemailer')
      const puerto = Number(process.env.SMTP_PORT ?? 587)
      const transporte = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: puerto,
        secure: puerto === 465,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      })
      const conImagen = existsSync(logo)
      await transporte.sendMail({
        from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
        to: para,
        subject: asunto,
        html: plantilla(titulo, cuerpo, conImagen ? 'cid:logo' : ''),
        attachments: conImagen ? [{ filename: 'logo.png', path: logo, cid: 'logo' }] : [],
      })
      estado = 'enviado'
    } catch (error) {
      console.error('No se pudo enviar el correo:', error.message)
      estado = 'error'
    }
  }
  await t.Correo.create({ para, asunto, html: plantilla(titulo, copia, `${process.env.APP_URL ?? 'http://localhost:5173'}/logo-correo.png`), estado })
  return estado
}

export function correoCompra(usuario, pedido, lineas, claves, regaloPara) {
  const filas = lineas
    .map(
      (l) => `<tr><td style="padding:10px 0;border-bottom:1px solid #1e2b41">${texto(l.nombre)}<br>
<span style="font-size:12px;color:#a0b2c9">${regaloPara ? `Regalo para ${texto(regaloPara)}` : `Clave: ${texto(claves[l.juegoId] ?? 'pendiente de entrega')}`}</span></td>
<td align="right" style="padding:10px 0;border-bottom:1px solid #1e2b41">${dinero(l.precio)}</td></tr>`,
    )
    .join('')
  const cuerpo = `<p>Hola, ${texto(usuario.nombre)}. Gracias por comprar en Umbral.</p>
<p style="color:#a0b2c9">Pedido n.º ${pedido.id} · ${new Date().toLocaleDateString('es', { dateStyle: 'long' })}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${filas}
<tr><td style="padding-top:12px">Subtotal</td><td align="right" style="padding-top:12px">${dinero(pedido.subtotal)}</td></tr>
${pedido.descuento ? `<tr><td>Cupón ${texto(pedido.cupon)}</td><td align="right">-${dinero(pedido.descuento)}</td></tr>` : ''}
<tr><td style="padding-top:8px;font-size:18px;font-weight:bold">Total</td><td align="right" style="padding-top:8px;font-size:18px;font-weight:bold;color:#8fd0ff">${dinero(pedido.total)}</td></tr>
</table>`
  return enviar(usuario.correo, `Tu compra en Umbral (pedido ${pedido.id})`, '¡Gracias por tu compra!', cuerpo)
}

export function correoRegalo(de, para, mensaje, lineas, claves, enlace) {
  const lista = lineas
    .map((l) => `<li>${texto(l.nombre)}<br><span style="font-size:12px;color:#a0b2c9">Clave: ${texto(claves[l.juegoId] ?? 'pendiente de entrega')}</span></li>`)
    .join('')
  const intro = `<p>${texto(de.nombre)} te regala esto en Umbral:</p>`
  const nota = mensaje ? `<p style="border-left:3px solid #0d72da;padding-left:12px">${texto(mensaje)}</p>` : ''
  return enviar(para, 'Te han regalado un juego', '¡Tienes un regalo!', `${intro}<ul>${lista}</ul>${nota}${boton(enlace, 'Visitar Umbral')}`)
}

export function correoRebaja(usuario, nombre, descuento, enlace) {
  const cuerpo = `<p>Hola, ${texto(usuario.nombre)}. <strong>${texto(nombre)}</strong>, de tu lista de deseos, está rebajado un ${descuento} %.</p>${boton(enlace, 'Ver la oferta')}
<p style="font-size:12px;color:#a0b2c9">Recibes este aviso porque lo aceptaste. Puedes desactivarlo en «Tu cuenta».</p>`
  return enviar(usuario.correo, `${nombre} está de oferta`, 'Un juego que querías, rebajado', cuerpo)
}

export function correoReembolso(usuario, reembolso, aprobado) {
  const cuerpo = `<p>Hola, ${texto(usuario.nombre)}. Revisamos tu solicitud sobre <strong>${texto(reembolso.nombre)}</strong>.</p>
<p>${aprobado ? `Está <strong>aprobada</strong>: ${dinero(reembolso.importe)}. El juego sale de tu biblioteca.` : 'No se ha aprobado. Responde a este correo si quieres que la revisemos.'}</p>
<p style="color:#a0b2c9">Los pagos de esta maqueta son simulados: no se mueve dinero.</p>`
  return enviar(usuario.correo, `Tu reembolso de ${reembolso.nombre}`, aprobado ? 'Reembolso aprobado' : 'Reembolso no aprobado', cuerpo)
}

export function correoRecuperacion(usuario, enlace) {
  const intro = `<p>Hola, ${texto(usuario.nombre)}. Recibimos una petición para cambiar tu contraseña.</p>`
  const fin = '<p style="color:#a0b2c9">El enlace caduca en 30 minutos y sirve una sola vez. Si no lo pediste, ignora este correo.</p>'
  return enviar(
    usuario.correo,
    'Cambia tu contraseña de Umbral',
    'Recupera tu contraseña',
    intro + boton(enlace, 'Elegir contraseña nueva') + fin,
    intro + '<p>[enlace oculto en la copia guardada]</p>' + fin,
  )
}

export function correoCarrito(usuario, nombres, enlace) {
  const cuerpo = `<p>Hola, ${texto(usuario.nombre)}. Dejaste esto en tu carrito:</p>
<ul>${nombres.map((n) => `<li>${texto(n)}</li>`).join('')}</ul>${boton(enlace, 'Volver a la tienda')}
<p style="font-size:12px;color:#a0b2c9">Recibes este aviso porque lo aceptaste al registrarte.</p>`
  return enviar(usuario.correo, 'Tu carrito te espera', '¿Seguimos?', cuerpo)
}

// Consulta al técnico. Si ya la entregó N8N, aquí solo queda la copia.
export async function correoSoporte({ asunto, texto: contenido }, porN8n) {
  const para = process.env.SOPORTE_CORREO || 'soporte sin configurar'
  const titulo = 'Consulta de un cliente'
  const cuerpo = `<p style="white-space:pre-line">${texto(contenido)}</p>`
  if (porN8n) {
    await t.Correo.create({ para: 'N8N', asunto, html: plantilla(titulo, cuerpo, ''), estado: 'n8n' })
    return 'n8n'
  }
  if (process.env.SOPORTE_CORREO) return enviar(para, asunto, titulo, cuerpo)
  await t.Correo.create({ para, asunto, html: plantilla(titulo, cuerpo, ''), estado: 'guardado' })
  return 'guardado'
}
