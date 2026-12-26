// Cada tipo de ventana: su contenido, su título y su ancho.
import VentanaJuego from './VentanaJuego.jsx'
import VentanaCarrito from './VentanaCarrito.jsx'
import VentanaRegalo from './VentanaRegalo.jsx'
import VentanaCompra from './VentanaCompra.jsx'
import VentanaBusqueda from './VentanaBusqueda.jsx'
import VentanaAcceso from './VentanaAcceso.jsx'
import VentanaMenu from './VentanaMenu.jsx'
import VentanaGenero from './VentanaGenero.jsx'
import VentanaOferta from './VentanaOferta.jsx'
import VentanaLanzamiento from './VentanaLanzamiento.jsx'
import VentanaEvento from './VentanaEvento.jsx'
import VentanaInstalado from './VentanaInstalado.jsx'
import { VentanaPaso, VentanaPlataforma, VentanaPregunta, VentanaTexto, VentanaSuscripcion } from './VentanasInfo.jsx'
import { juegoPorId } from '../../data/juegos.js'
import { generos } from '../../data/generos.js'
import { lanzamientos } from '../../data/lanzamientos.js'
import { eventos } from '../../data/eventos.js'
import { pasos, plataformas, preguntas, textos } from '../../data/contenido.js'

const de = (lista, id) => lista.find((x) => x.id === id)
const nombreJuego = (d) => juegoPorId(d.id).nombre

export const registro = {
  juego: { Contenido: VentanaJuego, titulo: nombreJuego, ancho: '54rem' },
  regalo: { Contenido: VentanaRegalo, titulo: (d) => `Regalar ${nombreJuego(d)}`, ancho: '30rem' },
  carrito: { Contenido: VentanaCarrito, titulo: 'Tu carrito', ancho: '32rem' },
  compra: { Contenido: VentanaCompra, titulo: 'Finalizar compra', ancho: '32rem' },
  busqueda: { Contenido: VentanaBusqueda, titulo: 'Buscar', ancho: '38rem' },
  acceso: { Contenido: VentanaAcceso, titulo: 'Tu cuenta', ancho: '28rem' },
  menu: { Contenido: VentanaMenu, titulo: 'Menú', ancho: '28rem' },
  genero: { Contenido: VentanaGenero, titulo: (d) => de(generos, d.id).nombre, ancho: '38rem' },
  oferta: { Contenido: VentanaOferta, titulo: 'Oferta de la semana', ancho: '32rem' },
  lanzamiento: { Contenido: VentanaLanzamiento, titulo: (d) => de(lanzamientos, d.id).nombre, ancho: '38rem' },
  evento: { Contenido: VentanaEvento, titulo: (d) => de(eventos, d.id).nombre, ancho: '36rem' },
  instalado: { Contenido: VentanaInstalado, titulo: nombreJuego, ancho: '32rem' },
  paso: { Contenido: VentanaPaso, titulo: (d) => de(pasos, d.id).nombre, ancho: '30rem' },
  plataforma: { Contenido: VentanaPlataforma, titulo: (d) => de(plataformas, d.id).nombre, ancho: '30rem' },
  pregunta: { Contenido: VentanaPregunta, titulo: (d) => de(preguntas, d.id).pregunta, ancho: '32rem' },
  texto: { Contenido: VentanaTexto, titulo: (d) => textos[d.clave].titulo, ancho: '36rem' },
  suscripcion: { Contenido: VentanaSuscripcion, titulo: 'Boletín', ancho: '28rem' },
}
