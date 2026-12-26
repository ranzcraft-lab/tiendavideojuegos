import Icono from './Icono.jsx'

// Los colores y efectos de cada variante viven en index.css (.btn-*).
const estilos = {
  principal: 'btn-azul',
  comprar: 'btn-comprar',
  secundario: 'btn-suave',
  oscuro: 'btn-oscuro',
  claro: 'btn-claro',
}

export default function Boton({ variante = 'principal', icono, className = '', children, ...resto }) {
  return (
    <button
      type="button"
      className={`anima btn inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 ${estilos[variante]} ${className}`}
      {...resto}
    >
      {children}
      {icono && <Icono nombre={icono} className="size-5" />}
    </button>
  )
}
