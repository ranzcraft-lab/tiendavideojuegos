# Umbral · Estructura y funcionamiento

> **Top 100:** la sección `#top` (tras el catálogo) muestra los juegos más jugados de Steam el 26 de diciembre de 2026, con buscador, filtro, orden y tandas de 20. Los datos están en `src/data/top100.js`; no se actualizan solos.

> **Cambio de estilo:** botones, tarjetas e imágenes usan las cuatro esquinas redondeadas por igual, sin arcos. Los botones de la barra se rellenan de coral con contenido oscuro al pasar el mouse. El logo de agujero negro se describe en `PROMPTS-LOGO.md`

Tienda de videojuegos digitales. Maqueta interactiva en **React + Tailwind CSS**.

> Los diagramas usan bloques `plantuml`, que dibuja la extensión [Markdown Viewer](https://github.com/markdown-viewer/skills). Debajo de cada uno hay una versión en texto por si tu editor no los muestra.

---

## 1. Qué es y qué no es

**Es:** la imagen visual completa y una página que se puede recorrer y usar: buscar, filtrar, abrir fichas, llenar el carrito, comprar en modo demostración y descargar de forma simulada.

**No es:** una tienda con cobros reales. No hay servidor, cuentas ni pasarela de pago. Todo lo que «compras» vive en la memoria de la pestaña y se borra al recargar.

---

## 2. Identidad

**Nombre:** Umbral. **Lema:** «Cruza al otro lado.»

**Idea central:** la puerta en arco entre tu mundo y el juego. Aparece en:

1. El logo (un arco con una luz dentro).
2. Las ventanas emergentes, que se abren como un arco desde el punto donde haces clic.
3. Las imágenes, que siempre incluyen un arco o puerta.

### Paleta «Nexo» (inspirada en Battle.net y Steam)

Sustituye a «Brasa y hielo». Las imágenes propias y el logo siguen con sus tonos cálidos.

| Nombre | Color | Uso |
|---|---|---|
| `noche` | `#0B1019` | Fondo de la página |
| `pizarra` | `#131C2B` | Paneles y ventanas |
| `pizarra-alta` | `#1E2B41` | Superficie elevada |
| `azul` | `#0D72DA` | Acción principal (letra blanca) |
| `cielo` | `#8FD0FF` | Enlaces, acentos, sección de oferta |
| `lima` | `#B4E65C` | Foco del teclado, «en tu biblioteca» |
| `nieve` | `#EEF4FB` | Texto principal |
| `niebla` | `#A0B2C9` | Texto secundario |

### Botones y efectos

Todos usan `.btn` (definido en `src/index.css`): esquinas de 6 px, luz que sigue al puntero, se elevan al pasar y se hunden al pulsar.

| Variante | Dónde | Al pasar el puntero |
|---|---|---|
| `.btn-azul` | Acción principal y barra | Destello que cruza y resplandor azul |
| `.btn-comprar` | Añadir al carrito, pagar, regalar | Destello y resplandor verde |
| `.btn-suave` / `.btn-claro` | Secundarios | El color entra barriendo desde la izquierda |
| `.btn-icono` | Cerrar, flechas, deseos | Borde encendido y el icono crece |
| `.btn-chip` | Filtros y pestañas | Raya que crece por debajo |
| `.tarjeta-luz` | Tarjetas de juegos | Borde de luz que sigue al puntero |

### Tipografía

| Uso | Fuente | Detalle |
|---|---|---|
| Títulos | **Anybody** (variable) | Peso 800; el ancho crece al pasar el mouse |
| Lectura | **Instrument Sans** | 16 px mínimo, interlineado 1.6, líneas de 65 caracteres como máximo |

### Voz

Tuteo, frases cortas, verbos en los botones («Añadir al carrito», «Ver ficha», «Avísame»). Sin cifras ni opiniones inventadas.

---

## 3. Mapa de la página

```plantuml
@startwbs
* Umbral
** 0 Navegación
** 1 Hero (3 imágenes)
** 2 Géneros
** 3 Catálogo
** 4 Oferta de la semana
** 5 Próximos lanzamientos
** 6 Cómo funciona
** 7 Juega donde quieras
** 8 Tu biblioteca
** 9 Comunidad
** 10 Preguntas, boletín y pie
@endwbs
```

```text
Navegación
├─ Hero
├─ ¿A qué quieres jugar hoy?
├─ Catálogo
├─ Oferta de la semana
├─ Próximos lanzamientos
├─ Cómo funciona
├─ Juega donde quieras
├─ Tu biblioteca
├─ Comunidad
└─ Preguntas · boletín · pie
```

---

## 4. Secciones

Cada una tiene una composición distinta y entra con AOS una sola vez.

### 0. Navegación

- **Composición:** barra transparente sobre el hero; al bajar se compacta y toma fondo.
- **Textos:** Géneros · Catálogo · Oferta · Lanzamientos · Comunidad · Ayuda.
- **Iconos:** lupa (gira), biblioteca (se abre), bolsa (se balancea y muestra la cantidad).
- **Ventanas:** Búsqueda, Carrito, Acceso. En móvil, menú a pantalla completa.

### 1. Hero

- **Composición:** pantalla completa, texto a la izquierda, miniaturas abajo a la derecha.
- **Textos:** «Juegos digitales, descarga inmediata».

| Fondo | Juego | Frase |
|---|---|---|
| Arte de Steam | Elden Ring | Las Tierras Intermedias no perdonan. Tampoco olvidan a quien vuelve. |
| Arte de Steam | Subnautica | Un océano alienígena, poco oxígeno y algo enorme más abajo. |
| Arte de Steam | Frostpunk | La última ciudad bajo el hielo. El calor se reparte y tú decides cómo. |

- **Botones:** «Ver ficha» (principal) y «Añadir al carrito».
- **Funcionamiento:** ver el apartado 5.

### 2. ¿A qué quieres jugar hoy?

- **Composición:** 5 franjas verticales altas; la señalada se ensancha y las demás se estrechan. En móvil se apilan.

| Género | Frase | Animación del icono |
|---|---|---|
| Acción | Reflejos primero, preguntas después. | La espada corta |
| Aventura | Mapas que se abren a tu ritmo. | La brújula gira |
| Carreras | La curva no espera. | La aguja del velocímetro sube |
| Estrategia | Piensa dos turnos antes. | La bandera ondea |
| Simulación | Una vida tranquila, o casi. | El brote crece |

- **Ventana:** el género con sus juegos; cada uno abre su ficha.

### 3. Catálogo

- **Título:** «Ocho mundos para empezar».
- **Composición:** mosaico asimétrico con tarjetas de distinto tamaño.
- **Interacción:** filtros por género, inclinación 3D suave según el mouse, el precio y el botón se revelan al pasar por encima (en táctil siempre visibles).
- **Ventana:** ficha del juego con pestañas **Historia**, **Tráiler** y **Requisitos**, precio y «Añadir al carrito».

| Juego | Géneros | Precio regular (USD) |
|---|---|---|
| Elden Ring | Acción, Aventura | 59.99 |
| Subnautica | Aventura | 29.99 |
| Frostpunk | Estrategia, Simulación | 29.99 |
| Hollow Knight | Aventura, Acción | 14.99 |
| Forza Horizon 5 | Carreras | 59.99 |
| Civilization VI | Estrategia | 59.99 |
| Stardew Valley | Simulación | 14.99 |
| Street Fighter 6 | Acción | 39.99 |

Precios y requisitos mínimos consultados en Steam el 26 de diciembre de 2026; no se actualizan solos. Las descripciones son propias. Cada ficha enlaza a su página de Steam.

### 4. Oferta de la semana

- **Composición:** bloque claro color durazno, única sección clara de la página; la imagen va en un arco que rompe el borde del bloque.
- **Textos:** «Hollow Knight, 40 % menos hasta el domingo». Es un descuento de ejemplo de la maqueta, no una oferta de Steam.
- **Interacción:** cuenta atrás con dígitos que giran (termina cada domingo a las 23:59, hora de tu equipo).
- **Botones:** «Aprovechar la oferta», «Ver ficha».

### 5. Próximos lanzamientos

- **Composición:** línea de tiempo horizontal que se arrastra con el mouse o el dedo.
- **SVG:** la línea se dibuja según avanzas; cada fecha es un arco que se enciende.

| Juego | Fecha anunciada en Steam |
|---|---|
| Witchbrook | 28 ene 2027 |
| Metro 2039 | 4 feb 2027 |
| Fable | 23 feb 2027 |
| Final Fantasy VII Revelation | 8 abr 2027 |

- **Ventana:** detalle del lanzamiento y «Avísame» (pide correo, demostración).

### 6. Cómo funciona

- **Composición:** tres paradas unidas por un único trazo SVG curvo, sin tarjetas.
- **Pasos:** «Elige tu juego» → «Recibe tu clave» → «Descarga y juega».
- **SVG:** bolsa que se llena, llave que gira, mando que vibra.
- **Ventana:** explicación de cada paso.

### 7. Juega donde quieras

- **Composición:** un dispositivo grande en SVG en el centro y selector debajo.
- **Opciones:** PC · Consola · Portátil · Nube. El dibujo se transforma al cambiar.
- **Ventana:** compatibilidad de la opción elegida.

### 8. Tu biblioteca

- **Composición:** panel tipo aplicación (inspirado en tu referencia 1): menú lateral y lista de juegos.
- **Interacción:** «Descargar» llena una barra de progreso; al terminar aparece «Jugar». Los juegos comprados se añaden aquí.
- **Ventana:** juego instalado, con horas jugadas de ejemplo.

### 9. Comunidad

- **Título:** «Quedamos para jugar».
- **Composición:** agenda en filas grandes; al pasar el mouse aparece la imagen del evento siguiendo al cursor.

| Evento | Cuándo |
|---|---|
| Noche de cooperativo | 15 ene 2027, 20:00 |
| Torneo Street Fighter 6 | 30 ene 2027, 17:00 |
| Taller: crea tu primer nivel | 13 feb 2027, 11:00 |

- **Ventana:** evento e inscripción.

### 10. Preguntas, boletín y pie

- **Composición:** acordeón, boletín y un cierre con el logo en arco gigante que se abre con el mouse.
- **Preguntas:** ¿Cómo recibo el juego? · ¿Puedo pedir reembolso? · ¿Funciona en mi equipo? · ¿Se puede regalar?
- **Ventanas:** textos legales y confirmación de suscripción.

---

## 5. El hero en detalle

```plantuml
@startuml
[*] --> Entrando
Entrando : la imagen aparece con fundido (1,2 s)
Entrando --> Acercando
Acercando : zoom de 80 % a 100 % (7 s)
Acercando --> Entrando : pasan 7 s / flecha / arrastre / miniatura
Acercando --> Pausado : botón pausa, ventana abierta o pestaña oculta
Pausado --> Acercando : se reanuda
@enduml
```

```text
Entrando (fundido 1,2 s) → Acercando (zoom 7 s) → siguiente imagen
                               ↕
                            Pausado (botón, ventana abierta, pestaña oculta)
```

| Capa (de atrás a delante) | Qué hace | Se mueve con el mouse |
|---|---|---|
| Imagen | Fundido + zoom | Poco, en sentido contrario |
| Luz | Resplandor coral suave | Sigue al cursor |
| Texto | Entra escalonado en cada cambio | Muy poco |
| Controles | Flechas, pausa y miniaturas con progreso | No |

**Sobre el zoom del 80 %:** escalar una imagen al 80 % dejaría bordes vacíos. Por eso se dibuja un 25 % más pequeña de lo que se ve al final y crece de 1 a 1,25: visualmente es el paso de 80 % a 100 %.

---

## 6. Ventanas emergentes

```plantuml
@startuml
actor Persona
participant "Elemento" as E
participant "ModalProvider" as M
participant "Ventana" as V
participant "Historial" as H
Persona -> E : clic
E -> M : abrir(tipo, datos, punto)
M -> H : pushState
M -> V : se abre en arco desde el punto
Persona -> V : X · Volver · Esc · clic fuera
V -> H : back
H -> M : popstate
M -> V : muestra la anterior o cierra
@enduml
```

```text
clic → abrir ventana → se guarda en el historial
X / Volver / Esc / clic fuera / Atrás del navegador → vuelve a la anterior (o cierra)
```

| Ventana | Se abre desde |
|---|---|
| Búsqueda | Lupa |
| Carrito | Bolsa |
| Compra (demostración) | «Pagar» en el carrito |
| Acceso | «Entrar» |
| Ficha de juego | Hero, catálogo, oferta, búsqueda, género, carrito |
| Género | Franjas |
| Lanzamiento | Línea de tiempo |
| Paso | Cómo funciona |
| Plataforma | Juega donde quieras |
| Juego instalado | Biblioteca |
| Evento | Comunidad |
| Texto | Preguntas y pie |

Al cerrar, la página queda donde estaba y el foco vuelve al elemento que pulsaste.

---

## 7. Movimiento

| Movimiento | Herramienta | Duración |
|---|---|---|
| Entrada de secciones | AOS (`once: true`) | 700 ms |
| Fundido del hero | CSS | 1200 ms |
| Zoom del hero | CSS | 7 s |
| Mouse (parallax, inclinación) | `requestAnimationFrame` + variables CSS | continuo |
| Iconos SVG | CSS en hover y foco | 250–600 ms |
| Ventanas | Web Animations API | 450 ms entrar |

Solo se animan `transform`, `opacity` y `clip-path`, salvo el ancho de las franjas de género y el trazo de los SVG.

**AOS y el mouse** usan `transform`, así que van en elementos distintos: AOS en el contenedor y el efecto en el interior.

**Reducir movimiento:** si el sistema lo pide, no hay entradas animadas, parallax ni avance automático; el contenido aparece directamente.

---

## 8. Arquitectura

```plantuml
@startuml
package "src" {
  [App] --> [secciones]
  [App] --> [context]
  [context] --> [ventanas]
  [secciones] --> [ui]
  [ventanas] --> [ui]
  [secciones] --> [data]
  [ventanas] --> [data]
  [ui] --> [assets/imagenes]
  [secciones] --> [hooks]
}
@enduml
```

```text
src/
├─ main.jsx · App.jsx · index.css
├─ config/marca.js        nombre, lema, moneda
├─ data/                  juegos, géneros, lanzamientos, eventos, preguntas
├─ context/               ventanas, carrito y biblioteca
├─ hooks/                 puntero suave, movimiento reducido
├─ components/
│  ├─ ui/                 SmartImage, iconos, logo, botones
│  ├─ secciones/          una por sección
│  └─ ventanas/           contenido de cada ventana
└─ assets/imagenes/       tus imágenes
```

---

## 9. Imágenes

El arte de los juegos, lanzamientos y eventos se carga desde los servidores de Steam; las direcciones están en `src/data/arteSteam.js`. Necesita conexión a internet: si una imagen no carga, se muestra una ilustración provisional.

Las imágenes pertenecen a sus editores. Sirven para esta maqueta; **para publicar la tienda hace falta su permiso**.

Las 5 de géneros son tuyas y siguen en `src/assets/imagenes/generos/`. El resto de imágenes generadas permanece en las carpetas sin usarse.
---

## 10. Accesibilidad y adaptación

- Todo se puede usar con teclado; el foco se ve en color hielo.
- Los iconos sin texto tienen nombre accesible.
- Objetivos táctiles de 44 px como mínimo.
- Anchos revisados: 320, 390, 768, 1024 y 1440 px.
- El hover nunca esconde información en pantallas táctiles.

---

## 11. Cómo ejecutarlo

Desde la carpeta del proyecto, en PowerShell:

```powershell
npm.cmd install
```

```powershell
npm.cmd run dev
```

Se abre en `http://localhost:5173`.
