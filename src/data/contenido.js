// Textos de «Cómo funciona», plataformas, preguntas y páginas legales.
export const pasos = [
  {
    id: 'elegir',
    nombre: 'Elige tu juego',
    frase: 'Busca por género o recorre el catálogo.',
    icono: 'bolsa',
    detalle: [
      'Cada ficha tiene historia, tráiler y requisitos.',
      'Añade al carrito todo lo que quieras; puedes quitarlo antes de pagar.',
    ],
  },
  {
    id: 'clave',
    nombre: 'Recibe tu clave',
    frase: 'Queda guardada en tu biblioteca.',
    icono: 'llave',
    detalle: [
      'En la tienda real, la clave llegaría al momento a tu cuenta y a tu correo.',
      'En esta demostración el pago es simulado: no se cobra nada.',
    ],
  },
  {
    id: 'jugar',
    nombre: 'Descarga y juega',
    frase: 'Sin discos, sin envíos, sin esperas.',
    icono: 'mando',
    detalle: [
      'Pulsa «Descargar» en tu biblioteca y sigue la barra de progreso.',
      'Cuando termine aparece el botón «Jugar».',
    ],
  },
]

export const plataformas = [
  {
    id: 'pc',
    nombre: 'PC',
    icono: 'pc',
    frase: 'Teclado y ratón o mando, tú decides.',
    detalle: ['Windows 10 de 64 bits o superior.', 'Mandos con conexión USB o Bluetooth.', 'Revisa los requisitos de cada ficha.'],
  },
  {
    id: 'consola',
    nombre: 'Consola',
    icono: 'consola',
    frase: 'Pantalla grande y sofá.',
    detalle: ['La clave se canjea en la tienda de tu consola.', 'No todos los juegos tienen versión de consola.', 'Comprueba la región antes de comprar.'],
  },
  {
    id: 'portatil',
    nombre: 'Portátil',
    icono: 'portatil',
    frase: 'La partida sigue en el autobús.',
    detalle: ['Para consolas de mano con pantalla de 7 pulgadas o más.', 'Controles adaptados y texto legible.', 'Puedes jugar sin conexión después de descargar.'],
  },
  {
    id: 'nube',
    nombre: 'Nube',
    icono: 'nube',
    frase: 'Abre el navegador y juega, sin instalar.',
    detalle: ['Necesitas una conexión estable de 25 Mbps o más.', 'El progreso se guarda en tu cuenta.', 'Funciona en equipos modestos.'],
  },
]

export const preguntas = [
  {
    id: 'recibir',
    pregunta: '¿Cómo recibo el juego?',
    respuesta: 'Al comprar aparece en tu biblioteca. Desde ahí lo descargas cuando quieras.',
  },
  {
    id: 'reembolso',
    pregunta: '¿Puedo pedir reembolso?',
    respuesta: 'Puedes solicitarlo desde «Tu cuenta», en «Mis compras», durante 14 días; lo revisamos caso por caso. Los detalles legales están en «Reembolsos», al final de la página.',
  },
  {
    id: 'equipo',
    pregunta: '¿Funciona en mi equipo?',
    respuesta: 'Cada ficha tiene una pestaña de requisitos. Compáralos con tu equipo antes de comprar.',
  },
  {
    id: 'regalo',
    pregunta: '¿Se puede regalar?',
    respuesta: 'Sí. En la ficha del juego, pulsa el icono de regalo y escribe el correo de quien lo recibe. En esta demostración el pago es simulado.',
  },
]

// Borradores legales basados en el BOE (consultado el 26 de diciembre de 2026).
// Pendientes de revisión por un abogado. Completa lo que va entre corchetes antes de publicar.
const aviso =
  'Borrador basado en normativa publicada en el BOE y consultada el 26 de diciembre de 2026. No es asesoramiento jurídico: está pendiente de revisión por un abogado. Esta maqueta no vende nada.'

export const textos = {
  terminos: {
    titulo: 'Términos de uso',
    parrafos: [aviso],
    apartados: [
      ['1. Quién vende', 'Titular: [nombre o razón social]. NIF: [NIF]. Domicilio: [dirección]. Correo: [correo de contacto] y [otro medio de contacto directo]. Datos registrales: [Registro Mercantil u otro registro]. (Ley 34/2002, art. 10.)'],
      ['2. Qué se vende', 'Juegos en formato digital, sin soporte físico. Cada ficha indica qué es el juego, sus requisitos, su compatibilidad y las medidas técnicas de protección que use.'],
      ['3. Cómo se compra', 'Eliges los juegos, revisas el carrito, donde puedes corregir errores o quitar productos, y confirmas. El botón final indicará que el pedido implica obligación de pago. El contrato se formaliza en español. [Indicar si se archiva y cómo consultarlo.] (Ley 34/2002, art. 27; RDL 1/2007, art. 98.2.)'],
      ['4. Confirmación', 'Recibirás la confirmación en un soporte que puedas guardar, como un correo, a más tardar antes de que empiece la descarga. (RDL 1/2007, art. 98.7.)'],
      ['5. Precios', 'Los precios mostrados indicarán si incluyen impuestos. Antes de pagar verás el importe total.'],
      ['6. Entrega', 'El juego se pone a tu disposición para descargarlo o acceder a él sin demora indebida. (RDL 1/2007, art. 66 bis.)'],
      ['7. Garantía', 'El contenido debe coincidir con su descripción y funcionar como cabe esperar. Respondemos de las faltas de conformidad que aparezcan en los 2 años siguientes al suministro. (RDL 1/2007, arts. 115 a 121.)'],
      ['Reseñas', 'Solo puede publicar una reseña quien compró el juego en esta tienda, una por juego. Se publican las positivas y las negativas; la tienda solo oculta insultos, spam o datos personales. Las valoraciones rotuladas «En Steam» proceden de Steam y no las verificamos.'],
      ['8. Menores', 'Para comprar debes tener capacidad para contratar. Las personas menores necesitan la autorización de quien ejerza su patria potestad o tutela.'],
      ['9. Reclamaciones', 'Escríbenos a [correo]. Vías extrajudiciales disponibles: [indicar la junta arbitral u organismo de consumo]. Nada de lo aquí escrito limita los derechos que la ley te reconoce.'],
    ],
  },
  privacidad: {
    titulo: 'Privacidad',
    parrafos: [
      aviso,
      'Si la maqueta está conectada a su base de datos, guarda lo que envías: nombre, correo, contraseña cifrada, pedidos, carrito, lista de deseos, suscripciones, reseñas (se publican con tu nombre de pila), solicitudes de reembolso, las consultas que envías al técnico desde la ayuda (pueden pasar por una herramienta de automatización, N8N) y, si haces un regalo, el correo de quien lo recibe. Usa una cookie propia, necesaria para mantener tu sesión. Las imágenes y los tráileres de los juegos se cargan desde servidores de Steam, así que tu navegador se conecta a ellos.',
    ],
    apartados: [
      ['1. Responsable', '[Nombre o razón social], NIF [NIF], [dirección], [correo de privacidad]. Delegado de protección de datos, si lo hay: [contacto].'],
      ['2. Qué datos y para qué', 'Correo electrónico, para avisos y boletín; datos de la cuenta y del pedido, para venderte y entregarte los juegos; carrito y lista de deseos, para avisarte si olvidas el carrito o hay rebajas, solo si lo aceptaste; reseñas, para informar a otros compradores; estadísticas internas de ventas y registros. [Añadir pagos y proveedores de base de datos, alojamiento y correo que se usen.]'],
      ['3. Base legal y conservación', 'Tu consentimiento para el boletín y la ejecución del contrato para las compras. Se conservan durante [plazo] o mientras la ley lo exija. (A confirmar por el abogado según el Reglamento (UE) 2016/679.)'],
      ['4. Tus derechos', 'Acceso, rectificación, supresión, limitación, portabilidad y oposición. Son gratuitos y puedes ejercerlos escribiendo a [correo]. (Ley Orgánica 3/2018, arts. 12 a 18.)'],
      ['5. Menores', 'A partir de 14 años puedes consentir el tratamiento de tus datos. Por debajo de esa edad lo debe hacer quien ejerza la patria potestad o tutela. (Ley Orgánica 3/2018, art. 7.)'],
      ['6. Reclamar', 'Puedes reclamar ante la Agencia Española de Protección de Datos o la autoridad autonómica que corresponda.'],
    ],
  },
  reembolsos: {
    titulo: 'Reembolsos',
    parrafos: [aviso],
    apartados: [
      ['1. Desistimiento', 'Tienes 14 días naturales desde la compra para desistir sin dar motivos. (RDL 1/2007, arts. 102 y 104.)'],
      ['2. Excepción en juegos digitales', 'Pierdes ese derecho si la descarga o el acceso ya ha empezado y antes aceptaste expresamente que empezara dentro de esos 14 días, sabiendo que así lo perdías, y recibiste la confirmación. Si falta alguno de estos requisitos, no tienes que pagar por el contenido. (RDL 1/2007, arts. 103.m y 108.5.)'],
      ['3. Cómo pedirlo', 'Comunícalo antes de que venza el plazo, en [correo o formulario], con cualquier declaración clara o con el modelo del anexo B de la ley. Basta con enviarlo a tiempo. (Art. 106.)'],
      ['4. Cuándo se devuelve', 'Como máximo en 14 días naturales desde que recibimos tu decisión, por el mismo medio de pago, salvo que elijas otro sin coste para ti. (Art. 107.)'],
      ['5. Si el juego falla', 'Puedes pedir que se corrija gratis y, en los casos que marca la ley, una rebaja del precio o la cancelación con devolución. Este derecho es distinto del desistimiento. (Arts. 117 a 119 quater.)'],
      ['6. Solicitud voluntaria', 'Aunque hayas renunciado al desistimiento, puedes solicitar un reembolso desde «Tu cuenta» dentro de los 14 días. La tienda lo estudia caso por caso; que la clave no esté activada es una condición para aprobarlo. Esto no sustituye ni recorta tus derechos legales.'],
    ],
  },
  contacto: {
    titulo: 'Contacto',
    parrafos: ['Datos pendientes de completar antes de publicar.'],
    apartados: [['Titular', '[Nombre o razón social] · [dirección] · [correo de contacto] · [teléfono u otro medio directo].']],
  },
}
