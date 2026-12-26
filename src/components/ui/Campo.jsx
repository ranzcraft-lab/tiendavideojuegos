// Etiqueta y control de formulario con el estilo de la tienda.
export const claseCampo = 'min-h-12 w-full rounded-xl border border-crema/20 bg-noche px-3 text-crema focus:border-hielo'

export default function Campo({ etiqueta, como: Control = 'input', className = '', children, ...resto }) {
  return (
    <label className={`flex min-w-0 flex-col gap-1 ${className}`}>
      {etiqueta}
      <Control className={`${claseCampo} ${Control === 'textarea' ? 'py-2' : ''}`} {...resto}>
        {children}
      </Control>
    </label>
  )
}
