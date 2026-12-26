import { createContext, useContext } from 'react'

export const CarritoContext = createContext(null)

// { bolsa, biblioteca, descargas, avisos, inscritos,
//   anadir(id), quitar(id), comprar(), descargar(id), anotar(lista, id) }
export const useCarrito = () => useContext(CarritoContext)
