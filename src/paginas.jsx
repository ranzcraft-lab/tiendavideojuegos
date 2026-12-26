// Una página por apartado. La dirección es #/nombre; sin nombre (o desconocido) es la portada.
import Generos from './components/secciones/Generos.jsx'
import Catalogo from './components/secciones/Catalogo.jsx'
import Recomendados from './components/secciones/Recomendados.jsx'
import Top100 from './components/secciones/Top100.jsx'
import Oferta from './components/secciones/Oferta.jsx'
import Lanzamientos from './components/secciones/Lanzamientos.jsx'
import ComoFunciona from './components/secciones/ComoFunciona.jsx'
import Plataformas from './components/secciones/Plataformas.jsx'
import Biblioteca from './components/secciones/Biblioteca.jsx'
import Cuenta from './components/secciones/Cuenta.jsx'
import { Preguntas } from './components/secciones/Cierre.jsx'

export const paginas = {
  generos: { titulo: 'Géneros', Contenido: Generos },
  catalogo: {
    titulo: 'Catálogo',
    Contenido: () => (
      <>
        <Catalogo />
        <Recomendados />
      </>
    ),
  },
  top: { titulo: 'Top 100', Contenido: Top100 },
  oferta: { titulo: 'Oferta de la semana', Contenido: Oferta },
  lanzamientos: { titulo: 'Lanzamientos', Contenido: Lanzamientos },
  biblioteca: { titulo: 'Mi biblioteca', Contenido: Biblioteca },
  cuenta: { titulo: 'Mi cuenta', Contenido: Cuenta },
  ayuda: {
    titulo: 'Ayuda',
    Contenido: () => (
      <>
        <Preguntas />
        <ComoFunciona />
        <Plataformas />
      </>
    ),
  },
}
