export const generos = [
  { id: 'accion', nombre: 'Acción', frase: 'Reflejos primero, preguntas después.', icono: 'espada' },
  { id: 'aventura', nombre: 'Aventura', frase: 'Mapas que se abren a tu ritmo.', icono: 'brujula' },
  { id: 'carreras', nombre: 'Carreras', frase: 'La curva no espera.', icono: 'velocimetro' },
  { id: 'estrategia', nombre: 'Estrategia', frase: 'Piensa dos turnos antes.', icono: 'bandera' },
  { id: 'simulacion', nombre: 'Simulación', frase: 'Una vida tranquila, o casi.', icono: 'brote' },
]

export const nombreGenero = (id) => generos.find((g) => g.id === id)?.nombre ?? id
