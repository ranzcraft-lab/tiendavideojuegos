# Umbral · Prompts de imágenes

> **Actualización:** la tienda usa juegos reales de Steam con su arte oficial, también en los géneros. Estos prompts ya no se usan y se conservan por si quieres volver al catálogo inventado. Los del logo están en `PROMPTS-LOGO.md`.

24 imágenes con un mismo estilo. Cada una trae su **prompt**, su **negativo**, su tamaño y el nombre exacto con el que debes guardarla.

## Cómo trabajar

1. Copia el prompt y el negativo en tu generador.
2. Guarda el resultado con el nombre indicado, en `.webp`, `.png` o `.jpg`.
3. Ponlo en la carpeta indicada. La página lo detecta sola; no hay que tocar código.

- **Si tu generador no tiene campo de negativo**, añade al final del prompt: `Avoid: ` y pega el negativo.
- **En Midjourney**, usa `--no` seguido del negativo y `--ar` con la proporción.
- **Los tamaños son los ideales.** Si el generador da menos, respeta la proporción y amplía después.
- **Peso:** intenta que cada archivo quede por debajo de 500 KB (por ejemplo, exportando a WebP con squoosh.app).
- **Un solo nombre por imagen.** Si hay `hero-01.png` y `hero-01.jpg` a la vez, gana el `.webp`, luego `.png` y luego `.jpg`.

## El estilo único: «gouache de dos luces»

| Regla | Qué significa |
|---|---|
| Técnica | Pintura gouache cinematográfica, pincel seco visible y grano fino |
| Luz | Dos luces siempre: coral cálida de frente y un filo azul hielo por detrás |
| Sombras | Negro vino, nunca negro puro |
| Motivo | Un arco, puerta o umbral en la escena |
| Color | `#14080D` `#FF4D3D` `#FFB38A` `#8FE3F2` |
| Prohibido | Texto, logos, neón morado, render plástico 3D, personajes de juegos existentes |

**Consejo de coherencia:** genera primero `hero-01`, `hero-02` y `hero-03`. Si tu herramienta admite imagen de referencia, úsalas para las portadas del mismo juego y como referencia de estilo para todas las demás.

## Lista de control

| Prioridad | Carpeta (dentro de `src/assets/imagenes/`) | Archivos | Proporción | Tamaño |
|---|---|---|---|---|
| 1 | `hero/` | 3 | 16:9 | 2560×1440 |
| 2 | `juegos/` | 8 | 4:5 | 1200×1500 |
| 3 | `oferta/` | 1 | 1:1 | 1600×1600 |
| 4 | `generos/` | 5 | 2:3 | 1000×1500 |
| 5 | `lanzamientos/` | 4 | 16:10 | 1600×1000 |
| 6 | `comunidad/` | 3 | 4:3 | 1200×900 |

---

## 1. Hero

El hero hace zoom hasta recortar un 10 % por cada borde y en el móvil recorta los lados. Deja lo importante dentro del **80 % central** y el personaje en el **tercio derecho**; la izquierda va oscura y tranquila para el texto.

### `hero/hero-01` · Ceniza Carmesí (acción)

**Prompt**
```text
Cinematic gouache painting, visible dry brush texture and fine film grain. A lone armored wanderer with a torn ember-red cloak stands on the right third of the frame, seen from a low three-quarter angle, holding a long curved blade pointed at the ground, before a colossal broken stone archway. Beyond the arch, a burning valley under falling ash. Warm coral key light coming through the arch, thin ice-blue rim light from behind, deep wine-black shadows. The left half is calm, dark and uncluttered. Palette: wine black #14080D, ember coral #FF4D3D, soft peach #FFB38A, small touches of ice blue #8FE3F2. Original character design, wide establishing shot, 16:9.
```

**Negativo**
```text
text, letters, logo, watermark, signature, UI, frame, border, purple neon, cyberpunk city, plastic 3D render, anime, photorealistic face, existing game characters, extra fingers, extra limbs, deformed hands, blurry, low resolution, oversaturated, centered subject, cluttered left side
```

### `hero/hero-02` · Bajo la Sal (aventura submarina)

**Prompt**
```text
Cinematic gouache painting, visible dry brush texture and fine film grain. A diver in a weathered brass-and-canvas diving suit floats on the right third of the frame, holding a lantern that glows warm coral, in front of a giant submerged stone arch covered in shells and coral. Through the arch, the silhouette of a sleeping drowned city with tiny warm windows. Warm coral light from the lantern, thin ice-blue light filtering from the surface, deep wine-black water. The left half is calm open water, dark and uncluttered. Palette: wine black #14080D, ember coral #FF4D3D, soft peach #FFB38A, ice blue #8FE3F2. Original character design, wide shot, 16:9.
```

**Negativo**
```text
text, letters, logo, watermark, signature, UI, frame, border, purple neon, bright tropical turquoise water, cartoon fish, plastic 3D render, anime, existing game characters, extra limbs, deformed hands, blurry, low resolution, oversaturated, centered subject, cluttered left side
```

### `hero/hero-03` · Última Órbita (estrategia espacial)

**Prompt**
```text
Cinematic gouache painting, visible dry brush texture and fine film grain. An astronaut in a patched off-white suit stands on the right third of the frame, back partly turned, inside a huge circular airlock arch of an old space station. Outside, a dying coral-red planet fills the view, with a broken orbital ring. Warm coral light reflected from the planet, thin ice-blue light from the station instruments, deep wine-black shadows. The left half is quiet dark interior, uncluttered. Palette: wine black #14080D, ember coral #FF4D3D, soft peach #FFB38A, ice blue #8FE3F2. Original character design, wide cinematic shot, 16:9.
```

**Negativo**
```text
text, letters, logo, watermark, signature, UI, frame, border, purple neon, blue-only color grading, glossy sci-fi render, lens flare overload, anime, existing movie or game designs, extra limbs, deformed hands, blurry, low resolution, centered subject, cluttered left side
```

---

## 2. Portadas de juegos (4:5)

Deja el **tercio inferior** más oscuro: encima van el nombre y el precio.

### `juegos/ceniza-carmesi`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. Close three-quarter portrait of an armored wanderer with a torn ember-red cloak and a scratched helmet, framed by a broken stone arch, ash falling around. Warm coral key light, thin ice-blue rim light, wine-black shadows. Lower third dark and simple. Palette: wine black, ember coral, soft peach, ice blue. Original character design, vertical 4:5.
```

**Negativo**
```text
text, letters, logo, watermark, UI, frame, purple neon, plastic 3D render, anime, existing game characters, extra fingers, deformed hands, blurry, low resolution, busy bottom area
```

### `juegos/bajo-la-sal`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A diver in a brass-and-canvas suit seen from above, descending with a coral-glowing lantern toward an arched doorway of a sunken temple. Ice-blue light from the surface, warm coral light from the lantern, wine-black depths. Lower third dark and simple. Palette: wine black, ember coral, soft peach, ice blue. Original design, vertical 4:5.
```

**Negativo**
```text
text, letters, logo, watermark, UI, frame, purple neon, cartoon fish, tropical postcard colors, plastic 3D render, anime, existing game characters, extra limbs, blurry, low resolution, busy bottom area
```

### `juegos/ultima-orbita`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. Close view of an astronaut helmet, the visor reflecting a coral-red planet and the arched window of a space station. Warm coral reflection, thin ice-blue instrument light, wine-black background. Lower third dark and simple. Palette: wine black, ember coral, soft peach, ice blue. Original design, vertical 4:5.
```

**Negativo**
```text
text, letters, logo, watermark, UI, frame, purple neon, visible human face, glossy 3D render, anime, existing movie designs, blurry, low resolution, busy bottom area
```

### `juegos/el-bosque-hueco`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A child with a coral raincoat and a paper lantern standing before an enormous hollow tree whose opening forms a tall arch, pale ice-blue fireflies inside, a gentle antlered forest spirit watching from the dark. Warm coral lantern light, ice-blue glow, wine-black forest. Lower third dark and simple. Original characters, storybook mood, vertical 4:5.
```

**Negativo**
```text
text, letters, logo, watermark, UI, frame, purple neon, horror gore, sharp teeth, plastic 3D render, anime, existing game characters, extra limbs, deformed hands, blurry, low resolution, busy bottom area
```

### `juegos/kilometro-rojo`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A fictional boxy 1980s-style rally coupe drifting out of an arched desert tunnel at dusk, dust exploding behind it. Coral sunset light on the bodywork, thin ice-blue headlights, wine-black rock shadows. Low dynamic camera angle. Lower third dark and simple. No brand features, vertical 4:5.
```

**Negativo**
```text
text, letters, numbers on car, logo, car brand emblem, watermark, UI, frame, purple neon, synthwave grid, plastic 3D render, anime, deformed wheels, extra wheels, blurry, low resolution
```

### `juegos/motin-de-papel`

**Prompt**
```text
Cinematic gouache painting mixed with layered cut-paper look, fine film grain. A tiny army of folded paper soldiers and paper ships marching across a wooden war table toward a paper archway gate, one coral-red paper general in front. Warm coral candle light, ice-blue window light from behind, wine-black room. Lower third dark and simple. Original designs, vertical 4:5.
```

**Negativo**
```text
text, letters, printed newspaper, logo, watermark, UI, frame, purple neon, real weapons, plastic toys, 3D render, anime, blurry, low resolution, busy bottom area
```

### `juegos/vecinos-del-faro`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A cozy coastal village at twilight seen through a stone arch: small houses with coral roofs, a lighthouse casting an ice-blue beam, neighbors carrying baskets and fishing gear. Warm coral window light, wine-black cliffs. Calm and welcoming mood. Lower third dark and simple. Original designs, vertical 4:5.
```

**Negativo**
```text
text, letters, signs with writing, logo, watermark, UI, frame, purple neon, storm disaster, plastic 3D render, anime, existing game characters, deformed hands, blurry, low resolution, busy bottom area
```

### `juegos/septimo-asalto`

**Prompt**
```text
Cinematic gouache painting, expressive dry brush strokes, fine film grain. Two original martial artists facing each other in an underground arena under a brick arch, one with coral hand wraps, one with ice-blue wraps, frozen a second before impact. Strong warm coral light on one side, ice-blue rim light on the other, wine-black crowd silhouettes. Lower third dark and simple. Vertical 4:5.
```

**Negativo**
```text
text, letters, logo, watermark, UI, health bars, frame, purple neon, blood, gore, existing fighting game characters, plastic 3D render, anime, extra arms, extra fingers, deformed hands, blurry, low resolution
```

---

## 3. Oferta de la semana (1:1)

Se muestra dentro de un arco sobre un bloque color durazno. El personaje va **centrado**, con aire arriba.

### `oferta/oferta-semana`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. The gentle antlered forest spirit of a hollow forest stepping out of a tall arched tree opening, coming toward the viewer, small ice-blue fireflies around its antlers, a child in a coral raincoat beside its leg for scale. Bright warm coral backlight, ice-blue rim light, rich wine-black bark. Centered composition with headroom above the antlers. Original creature design, square 1:1.
```

**Negativo**
```text
text, letters, logo, watermark, UI, frame, purple neon, horror, gore, skull face, plastic 3D render, anime, existing creature designs, extra legs, extra limbs, blurry, low resolution, cropped antlers
```

---

## 4. Géneros (2:3)

Franjas verticales muy estrechas cuando están cerradas: el elemento principal va **justo en el centro**.

### `generos/accion`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A warrior leaping through a shattering stone arch, coral sparks and debris, strong diagonal motion, main figure exactly in the center. Warm coral light, ice-blue rim, wine-black shadows. Vertical 2:3.
```

**Negativo**
```text
text, letters, logo, watermark, frame, purple neon, gore, anime, 3D render, existing characters, extra limbs, blurry, low resolution, subject near edges
```

### `generos/aventura`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. An explorer with a backpack seen from behind at the top of stone stairs, looking through a natural rock arch at an unknown valley with a coral sunrise, figure exactly in the center. Ice-blue mist, wine-black foreground. Vertical 2:3.
```

**Negativo**
```text
text, letters, logo, watermark, frame, purple neon, modern city, anime, 3D render, existing characters, extra limbs, blurry, low resolution, subject near edges
```

### `generos/carreras`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A fictional race car seen head-on exiting an arched tunnel at night, coral tail light trails and ice-blue headlights, wet road reflections, car exactly in the center. Wine-black shadows. Vertical 2:3.
```

**Negativo**
```text
text, letters, numbers, logo, car brand emblem, watermark, frame, purple neon, synthwave grid, 3D render, anime, deformed wheels, blurry, low resolution, subject near edges
```

### `generos/estrategia`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A commander's hand placing a coral-red wooden piece on a huge relief map with miniature mountains and an arched fortress gate, piece exactly in the center. Warm candle light, ice-blue window light, wine-black room. Vertical 2:3.
```

**Negativo**
```text
text, letters, map labels, logo, watermark, frame, purple neon, chess brand, 3D render, anime, extra fingers, deformed hands, blurry, low resolution, subject near edges
```

### `generos/simulacion`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A small greenhouse workshop with a tall arched glass door, a person watering plants at golden coral dusk, cat on the table, person exactly in the center. Ice-blue evening sky outside, wine-black interior corners. Calm mood. Vertical 2:3.
```

**Negativo**
```text
text, letters, logo, watermark, frame, purple neon, cluttered chaos, 3D render, anime, existing characters, extra fingers, deformed hands, blurry, low resolution, subject near edges
```

---

## 5. Próximos lanzamientos (16:10)

### `lanzamientos/reino-vertical`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A kingdom built upward on a single impossibly tall rock spire, stacked arched bridges and houses, a tiny climber with a coral scarf in the foreground. Coral dusk, ice-blue clouds below, wine-black rock. Wide 16:10.
```

**Negativo**
```text
text, letters, logo, watermark, UI, frame, purple neon, 3D render, anime, existing fantasy franchises, extra limbs, blurry, low resolution
```

### `lanzamientos/frecuencia-13`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A night radio operator alone at an old console, headphones on, looking at an arched doorway where a coral light spills in and a long shadow waits. Ice-blue dial glow, wine-black room, quiet suspense. Wide 16:10.
```

**Negativo**
```text
text, letters, numbers on dials, logo, watermark, UI, frame, purple neon, gore, monster face, 3D render, anime, extra fingers, deformed hands, blurry, low resolution
```

### `lanzamientos/naufragos-de-vidrio`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. Survivors on a raft sailing toward a gigantic arch made of sea glass rising from a calm ocean, translucent shards catching coral sunset light, ice-blue reflections, wine-black water. Wide 16:10, original designs.
```

**Negativo**
```text
text, letters, logo, watermark, UI, frame, purple neon, modern ship, disaster gore, 3D render, anime, extra limbs, blurry, low resolution
```

### `lanzamientos/dos-linternas`

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. Two friends in a cave, one holding a coral lantern and the other an ice-blue lantern, their lights meeting on an ancient arched stone door with carved symbols. Wine-black cave, cooperative adventure mood. Wide 16:10.
```

**Negativo**
```text
text, letters, readable runes, logo, watermark, UI, frame, purple neon, 3D render, anime, existing characters, extra fingers, deformed hands, blurry, low resolution
```

---

## 6. Comunidad (4:3)

### `comunidad/evento-01` · Noche de cooperativo

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. Four friends playing together on a sofa in a warm living room, seen through an arched doorway, game screen light in coral, ice-blue night in the window, wine-black corners, natural laughter. 4:3.
```

**Negativo**
```text
text, letters, logo, console brand, watermark, UI, frame, purple neon, RGB gaming room, photorealistic faces, 3D render, extra fingers, deformed hands, blurry, low resolution
```

### `comunidad/evento-02` · Torneo Séptimo Asalto

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. Two players seen from behind at an arcade cabinet in a brick-arched hall, crowd cheering around them, coral spotlights, ice-blue screen glow, wine-black shadows. 4:3.
```

**Negativo**
```text
text, letters, banners with writing, logo, brand, watermark, frame, purple neon, photorealistic faces, 3D render, extra arms, deformed hands, blurry, low resolution
```

### `comunidad/evento-03` · Taller: crea tu primer nivel

**Prompt**
```text
Cinematic gouache painting, dry brush texture, fine film grain. A small workshop table with people sketching game levels on paper, a tiny paper model of an arched gate in the middle, coral desk lamp, ice-blue laptop light, wine-black background. 4:3.
```

**Negativo**
```text
text, readable writing, letters, logo, brand, watermark, frame, purple neon, corporate stock photo, photorealistic faces, 3D render, extra fingers, deformed hands, blurry, low resolution
```
