// Carrito, biblioteca y descargas simuladas. Con servidor, la biblioteca es la de la cuenta.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CarritoContext } from './carrito.js'
import { useCuenta } from './cuenta.js'
import { api, hayServidor } from '../api.js'
import { juegoPorId } from '../data/juegos.js'

const demo = ['stardew-valley', 'civilization-vi', 'street-fighter-6']

const inicial = () => ({
  bolsa: [],
  propios: hayServidor ? [] : demo,
  descargas: hayServidor ? {} : { 'stardew-valley': 100 }, // porcentaje por juego
  avisos: [], // lanzamientos con «Avísame»
  inscritos: [], // eventos
})

export default function CarritoProvider({ children }) {
  const { usuario, biblioteca: deCuenta, carrito: guardado, recargar } = useCuenta()
  const [estado, setEstado] = useState(inicial)
  const descargando = Object.values(estado.descargas).some((p) => p < 100)
  const biblioteca = useMemo(() => (hayServidor ? deCuenta.filter(juegoPorId) : estado.propios), [deCuenta, estado.propios])
  const usuarioId = usuario?.id
  const sincronizado = useRef(null)

  useEffect(() => {
    if (!descargando) return
    const reloj = setInterval(() => {
      setEstado((e) => ({
        ...e,
        descargas: Object.fromEntries(Object.entries(e.descargas).map(([id, p]) => [id, Math.min(100, p + 3)])),
      }))
    }, 160)
    return () => clearInterval(reloj)
  }, [descargando])

  // Al entrar se juntan el carrito guardado y el de esta visita; después se guarda cada cambio.
  useEffect(() => {
    if (!usuarioId) {
      if (sincronizado.current) setEstado(inicial())
      sincronizado.current = null
      return
    }
    if (sincronizado.current !== usuarioId) {
      sincronizado.current = usuarioId
      setEstado((e) => ({
        ...e,
        bolsa: [...new Set([...guardado, ...e.bolsa])].filter((id) => juegoPorId(id) && !deCuenta.includes(id)),
      }))
      return
    }
    api('/carrito', { juegos: estado.bolsa }).catch(() => {})
  }, [usuarioId, estado.bolsa]) // eslint-disable-line react-hooks/exhaustive-deps

  const anadir = useCallback(
    (id) => {
      setEstado((e) => (e.bolsa.includes(id) || biblioteca.includes(id) ? e : { ...e, bolsa: [...e.bolsa, id] }))
    },
    [biblioteca],
  )

  const quitar = useCallback((id) => {
    setEstado((e) => ({ ...e, bolsa: e.bolsa.filter((x) => x !== id) }))
  }, [])

  // Con servidor, el precio lo calcula él y devuelve las claves.
  const comprar = useCallback(
    async (cupon) => {
      if (!hayServidor) {
        setEstado((e) => ({ ...e, bolsa: [], propios: [...e.propios, ...e.bolsa] }))
        return null
      }
      const recibo = await api('/pedidos', { juegos: estado.bolsa, cupon })
      setEstado((e) => ({ ...e, bolsa: [] }))
      await recargar()
      return recibo
    },
    [estado.bolsa, recargar],
  )

  const descargar = useCallback((id) => {
    setEstado((e) => (id in e.descargas ? e : { ...e, descargas: { ...e.descargas, [id]: 0 } }))
  }, [])

  // lista: 'avisos' o 'inscritos'
  const anotar = useCallback(async (lista, id, correo) => {
    if (hayServidor) await api('/registros', { tipo: lista === 'avisos' ? 'aviso' : 'evento', referencia: id, correo })
    setEstado((e) => (e[lista].includes(id) ? e : { ...e, [lista]: [...e[lista], id] }))
  }, [])

  const valor = useMemo(
    () => ({ ...estado, biblioteca, anadir, quitar, comprar, descargar, anotar }),
    [estado, biblioteca, anadir, quitar, comprar, descargar, anotar],
  )

  return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>
}
