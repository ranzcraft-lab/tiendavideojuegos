// Árbol del asistente de ayuda. Sin IA: cada botón lleva a otro nodo.
// Un nodo con `opciones` pregunta; uno sin ellas es una respuesta.
// `opciones`: [texto del botón, id del nodo]. `ir`: [id de página, texto del botón].
export const nodos = {
  inicio: {
    texto: '¿Con qué te ayudo?',
    opciones: [
      ['Mi compra o mi clave', 'compra'],
      ['Reembolsos', 'reembolsos'],
      ['Mi cuenta o contraseña', 'cuenta'],
      ['Descargar y jugar', 'jugar'],
      ['Regalos y cupones', 'regalos'],
    ],
  },

  compra: {
    texto: '¿Qué pasó con tu compra?',
    opciones: [
      ['No encuentro mi juego', 'sinJuego'],
      ['No me llegó la clave', 'sinClave'],
      ['Tengo una duda con el pago', 'pago'],
    ],
  },
  sinJuego: {
    texto: 'Entra con la misma cuenta con la que compraste y abre «Mi biblioteca». Si lo compraste como regalo, no aparece en tu biblioteca: es de quien lo recibe.',
    ir: ['biblioteca', 'Ir a mi biblioteca'],
  },
  sinClave: {
    texto: 'La clave aparece en pantalla al terminar la compra y va en el correo de confirmación. Revisa también la carpeta de correo no deseado. El pedido queda en «Mi cuenta», en «Mis compras».',
    ir: ['cuenta', 'Ir a mi cuenta'],
  },
  pago: {
    texto: 'Esta tienda es una demostración: los pagos son simulados y no se cobra dinero.',
  },

  reembolsos: {
    texto: '¿Qué necesitas saber del reembolso?',
    opciones: [
      ['Cómo pedirlo', 'pedirReembolso'],
      ['Ya lo pedí, ¿en qué va?', 'estadoReembolso'],
      ['Pasaron más de 14 días', 'fueraDePlazo'],
    ],
  },
  pedirReembolso: {
    texto: 'En «Mi cuenta», abre «Mis compras» y pulsa «Pedir reembolso» junto al juego. Tienes 14 días desde la compra y lo revisamos caso por caso.',
    ir: ['cuenta', 'Ir a mi cuenta'],
  },
  estadoReembolso: {
    texto: 'En «Mi cuenta», dentro de «Mis compras», cada juego muestra si está en revisión, reembolsado o no aprobado. Al decidirlo te escribimos un correo.',
    ir: ['cuenta', 'Ver mis compras'],
  },
  fueraDePlazo: {
    texto: 'La solicitud desde la tienda solo está disponible durante 14 días. Si crees que tu caso es especial o el juego tiene un fallo, cuéntaselo a un técnico.',
  },

  cuenta: {
    texto: '¿Qué pasa con tu cuenta?',
    opciones: [
      ['Olvidé mi contraseña', 'olvide'],
      ['Quiero cambiar mi contraseña', 'cambiarClave'],
      ['No puedo entrar', 'noEntra'],
      ['Quiero dejar de recibir avisos', 'avisos'],
    ],
  },
  olvide: {
    texto: 'En «Mi cuenta», pulsa «Olvidé mi contraseña» y escribe tu correo. El enlace caduca en 30 minutos y sirve una sola vez.',
    ir: ['cuenta', 'Ir a mi cuenta'],
  },
  cambiarClave: {
    texto: 'Con la sesión abierta, en «Mi cuenta» pulsa «Cambiar contraseña» y te llegará un enlace.',
    ir: ['cuenta', 'Ir a mi cuenta'],
  },
  noEntra: {
    texto: 'Comprueba que el correo esté bien escrito y prueba «Olvidé mi contraseña». Tras varios intentos fallidos hay que esperar unos minutos.',
    ir: ['cuenta', 'Intentar de nuevo'],
  },
  avisos: {
    texto: 'En «Mi cuenta», desmarca «Recibir avisos de mi carrito y de rebajas en mi lista de deseos».',
    ir: ['cuenta', 'Ir a mi cuenta'],
  },

  jugar: {
    texto: '¿Qué ocurre con el juego?',
    opciones: [
      ['Cómo lo descargo', 'descargar'],
      ['¿Funciona en mi equipo?', 'requisitos'],
      ['No arranca o va mal', 'noArranca'],
    ],
  },
  descargar: {
    texto: 'Abre «Mi biblioteca» y pulsa el icono de descarga junto al juego. En esta demostración la descarga es simulada.',
    ir: ['biblioteca', 'Ir a mi biblioteca'],
  },
  requisitos: {
    texto: 'Abre la ficha del juego y entra en la pestaña «Requisitos».',
    ir: ['catalogo', 'Ver el catálogo'],
  },
  noArranca: {
    texto: 'Compara los requisitos de la ficha con tu equipo, actualiza los controladores de la tarjeta gráfica y reinicia. Si sigue igual, escribe a un técnico y dile qué equipo tienes y qué error ves.',
  },

  regalos: {
    texto: '¿Regalos o cupones?',
    opciones: [
      ['Quiero regalar un juego', 'regalar'],
      ['A quien regalé no le llegó', 'regaloPerdido'],
      ['Mi cupón no funciona', 'cupon'],
    ],
  },
  regalar: {
    texto: 'Abre la ficha del juego, pulsa el icono de regalo y escribe el correo de quien lo recibe.',
    ir: ['catalogo', 'Ver el catálogo'],
  },
  regaloPerdido: {
    texto: 'Pide a esa persona que revise el correo no deseado y confirma en «Mis compras» a qué dirección se envió.',
    ir: ['cuenta', 'Ver mis compras'],
  },
  cupon: {
    texto: 'Escríbelo en la pantalla de pago y pulsa «Aplicar». El mensaje que aparece dice por qué no vale: puede estar mal escrito, caducado o agotado.',
  },
}
