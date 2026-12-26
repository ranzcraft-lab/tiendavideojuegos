import { createContext, useContext } from 'react'

export const VentanasContext = createContext(null)

// { abrir(tipo, datos), cerrar(), irA(idSeccion), abierta }
export const useVentanas = () => useContext(VentanasContext)
