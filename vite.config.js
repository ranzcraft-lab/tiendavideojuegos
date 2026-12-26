import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Sirve /api dentro del mismo servidor de desarrollo.
function apiUmbral() {
  let modulo
  const cargar = () => (modulo ??= import(pathToFileURL(resolve('servidor/api.mjs')).href))
  return {
    name: 'umbral-api',
    configureServer(server) {
      server.middlewares.use('/api', async (req, res) => {
        try {
          const api = await cargar()
          await api.atender(req, res)
        } catch (error) {
          modulo = undefined
          console.error(error)
          res.statusCode = 503
          res.end(JSON.stringify({ error: 'El servidor de datos no está disponible.' }))
        }
      })
      const reloj = setInterval(async () => {
        const api = await cargar().catch(() => null)
        await api?.avisar().catch(() => {})
      }, 600_000)
      server.httpServer?.on('close', () => clearInterval(reloj))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiUmbral()],
  server: { port: 5173 },
})