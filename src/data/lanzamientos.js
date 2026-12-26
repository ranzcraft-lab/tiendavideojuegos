// Fechas anunciadas en Steam, consultadas el 26 de diciembre de 2026. Pueden cambiar.
export const lanzamientos = [
  {
    id: 'witchbrook',
    appid: 1846700,
    nombre: 'Witchbrook',
    fecha: '2027-01-28',
    genero: 'Simulación de vida',
    resumen: 'Estudia magia y haz tu vida en la ciudad costera de Mossport, con hasta cuatro jugadores.',
  },
  {
    id: 'metro-2039',
    appid: 2590240,
    nombre: 'Metro 2039',
    fecha: '2027-02-04',
    genero: 'Disparos en primera persona',
    resumen: 'De vuelta a los túneles de un Moscú devastado, donde se pelea por el alma del Metro.',
  },
  {
    id: 'fable',
    appid: 2769570,
    nombre: 'Fable',
    fecha: '2027-02-23',
    genero: 'Rol y acción',
    resumen: 'Un mundo abierto de cuento donde tu reputación te sigue a todas partes.',
  },
  {
    id: 'final-fantasy-vii-revelation',
    appid: 4354570,
    nombre: 'Final Fantasy VII Revelation',
    fecha: '2027-04-08',
    genero: 'Rol y acción',
    resumen: 'La batalla final que decide el destino del planeta, con Sefirot esperando.',
  },
]

const formato = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', year: 'numeric' })

export const fechaCorta = (iso) => formato.format(new Date(`${iso}T12:00:00`))
