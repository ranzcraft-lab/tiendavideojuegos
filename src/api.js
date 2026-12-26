// Llamadas al servidor. Sin servidor, la tienda funciona como demostración.
export let hayServidor = false

export async function api(ruta, cuerpo, metodo = cuerpo === undefined ? 'GET' : 'POST') {
  const respuesta = await fetch(`/api${ruta}`, {
    method: metodo,
    headers: metodo === 'GET' ? undefined : { 'Content-Type': 'application/json' },
    body: metodo === 'GET' ? undefined : JSON.stringify(cuerpo ?? {}),
  })
  const datos = await respuesta.json().catch(() => null)
  if (!respuesta.ok || !datos) throw new Error(datos?.error ?? 'No se pudo conectar con el servidor.')
  return datos
}

export async function conectar() {
  try {
    const control = new AbortController()
    const reloj = setTimeout(() => control.abort(), 8000)
    const respuesta = await fetch('/api/tienda', { signal: control.signal })
    clearTimeout(reloj)
    if (!respuesta.ok) return null
    const datos = await respuesta.json()
    hayServidor = true
    return datos
  } catch {
    return null
  }
}
