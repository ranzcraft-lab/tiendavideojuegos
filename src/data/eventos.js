export const eventos = [
  {
    id: 'evento-01',
    nombre: 'Noche de cooperativo',
    cuando: '2027-01-15T20:00',
    lugar: 'En línea',
    descripcion: 'Granjas compartidas en Stardew Valley. Si llegas sin equipo, te emparejamos al entrar.',
  },
  {
    id: 'evento-02',
    nombre: 'Torneo Street Fighter 6',
    cuando: '2027-01-30T17:00',
    lugar: 'En línea',
    descripcion: 'Eliminación directa al mejor de siete. Apto para quien acaba de empezar: hay una llave aparte.',
  },
  {
    id: 'evento-03',
    nombre: 'Taller: crea tu primer nivel',
    cuando: '2027-02-13T11:00',
    lugar: 'En línea',
    descripcion: 'Dos horas para montar y compartir una cámara de pruebas con el editor de Portal 2. No necesitas saber programar.',
  },
]

const dia = new Intl.DateTimeFormat('es', { day: '2-digit' })
const mes = new Intl.DateTimeFormat('es', { month: 'long' })
const completo = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })

export const partesFecha = (cuando) => {
  const fecha = new Date(cuando)
  return { dia: dia.format(fecha), mes: mes.format(fecha), completo: completo.format(fecha) }
}
