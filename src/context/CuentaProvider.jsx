// Sesión del visitante: quién es, qué tiene y qué desea.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { CuentaContext } from './cuenta.js'
import { api, hayServidor } from '../api.js'

const anonimo = { usuario: null, biblioteca: [], claves: {}, deseos: [], carrito: [], pedidos: [] }

export default function CuentaProvider({ children }) {
  const [datos, setDatos] = useState(anonimo)
  const [listo, setListo] = useState(!hayServidor)

  const recargar = useCallback(async () => {
    if (!hayServidor) return
    try {
      setDatos({ ...anonimo, ...(await api('/yo')) })
    } finally {
      setListo(true)
    }
  }, [])

  useEffect(() => {
    recargar().catch(() => {})
  }, [recargar])

  const valor = useMemo(() => {
    const identificar = async (ruta, cuerpo) => {
      await api(ruta, cuerpo)
      await recargar()
    }
    return {
      ...datos,
      listo,
      conServidor: hayServidor,
      recargar,
      entrar: (cuerpo) => identificar('/entrar', cuerpo),
      registrar: (cuerpo) => identificar('/registro', cuerpo),
      salir: () => identificar('/salir', {}),
      alternarDeseo: async (juegoId) => {
        const { marcado } = await api('/deseos', { juegoId })
        setDatos((d) => ({ ...d, deseos: marcado ? [...d.deseos, juegoId] : d.deseos.filter((x) => x !== juegoId) }))
      },
    }
  }, [datos, listo, recargar])

  return <CuentaContext.Provider value={valor}>{children}</CuentaContext.Provider>
}
