import Icono from './Icono.jsx'

const estilos = {
  principal: 'bg-coral text-noche hover:bg-durazno',
  secundario: 'border border-crema/35 bg-noche/40 text-crema hover:border-crema hover:bg-crema/10',
  oscuro: 'bg-noche text-crema hover:bg-ciruela-alta',
}

export default function Boton({ variante = 'principal', icono, className = '', children, ...resto }) {
  return (
    <button
      type="button"
      className={`anima inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition-[background-color,border-color,translate] duration-300 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-55 ${estilos[variante]} ${className}`}
      {...resto}
    >
      {children}
      {icono && <Icono nombre={icono} className="size-5" />}
    </button>
  )
}
