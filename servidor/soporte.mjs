// Consultas al técnico: se entregan a N8N y, si no está configurado o falla, van por correo.
// En los dos casos queda una copia en la tabla de correos, visible en el panel.
import { permitir } from './seguridad.mjs'
import { exigir, texto, correoValido } from './util.mjs'
import { correoSoporte } from './correos.mjs'

async function avisarN8n(datos) {
  const direccion = process.env.N8N_WEBHOOK_URL
  if (!direccion) return false
  try {
    const r = await fetch(direccion, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-umbral-clave': process.env.N8N_WEBHOOK_CLAVE ?? '' },
      body: JSON.stringify(datos),
      signal: AbortSignal.timeout(8000),
      redirect: 'error',
    })
    if (!r.ok) throw new Error(`respondió ${r.status}`)
    return true
  } catch (error) {
    console.error('N8N no recibió la consulta:', error.message)
    return false
  }
}

export default function rutasSoporte(ruta) {
  ruta('POST', '/soporte', async ({ usuario, cuerpo, ip }) => {
    exigir(permitir(`soporte:${ip}`, 5), 'Ya enviaste varias consultas. Espera unos minutos.', 429)
    const correo = String(cuerpo.correo ?? '').trim().toLowerCase()
    exigir(correoValido(correo), 'Escribe un correo válido.')
    const nombre = texto(cuerpo.nombre, 80, 'nombre')
    const mensaje = texto(cuerpo.mensaje, 2000, 'problema')
    const camino = (Array.isArray(cuerpo.camino) ? cuerpo.camino : []).slice(0, 8).map((paso) => String(paso).slice(0, 80))
    const tema = (camino.join(' > ') || 'Otro problema').replace(/\s+/g, ' ')
    const consulta = {
      nombre,
      correo,
      mensaje,
      tema,
      asunto: `Ayuda Umbral: ${tema}`.slice(0, 150),
      texto: [`Nombre: ${nombre}`, `Correo: ${correo}`, `Sesión: ${usuario ? 'iniciada' : 'sin iniciar'}`, `Recorrido: ${tema}`, '', mensaje].join('\n'),
    }

    const porN8n = await avisarN8n(consulta)
    const estado = await correoSoporte(consulta, porN8n)
    return { via: porN8n ? 'n8n' : estado === 'enviado' ? 'correo' : 'guardado' }
  })
}
