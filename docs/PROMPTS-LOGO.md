# Umbral · Logo de agujero negro

Tres estilos de logo y un prompt de video para la animación de entrada. Los prompts van en inglés, que suele dar mejor resultado.

## Antes de generar

- **Genera solo el símbolo, sin la palabra.** Los generadores suelen escribir mal las letras. «Umbral» lo pone la página con su propia tipografía.
- **Fondo verde liso `#00FF00`** en los logos y en el video, para poder quitarlo.
- **Sin azules ni verdes en el logo.** El azul hielo de la página se parece demasiado al verde al recortar y se perderían partes.
- **Bordes definidos.** Los brillos difusos sobre verde dejan un halo verdoso.

| Color | Código | Dónde |
|---|---|---|
| Vino casi negro | `#14080D` | Centro del agujero |
| Coral | `#FF4D3D` | Disco de materia |
| Durazno | `#FFB38A` | Luz secundaria |
| Crema | `#FBEFEA` | Punto más brillante |

---

## Logo 1 · Horizonte

**Estilo:** vectorial, plano y geométrico. Es el que mejor se lee en tamaño pequeño.

**Prompt:**

```
Minimal flat vector logo mark of a black hole. A perfect solid circle in very dark wine black (#14080D) at the center, surrounded by one crisp thin ring in ember coral (#FF4D3D). A single tilted accretion disk crosses in front as a sharp tapered band in soft peach (#FFB38A), with one small cream (#FBEFEA) highlight. Geometric, symmetrical, bold simple shapes, clean hard edges, readable at 32 pixels. Centered, square 1:1, generous margin, flat solid chroma key green background (#00FF00).
```

**Negativo:**

```
text, letters, watermark, gradient background, soft glow, blur, bloom, drop shadow, 3D render, photorealism, stars, planets, spaceship, blue, cyan, teal, purple, green inside the logo, thin hairlines, complex detail, frame, mockup
```

**Archivo:** `src/assets/imagenes/logo/logo-horizonte.png`

---

## Logo 2 · Lente

**Estilo:** cinematográfico y pintado, con la luz doblándose por arriba y por debajo del agujero. Combina con el gouache de las imágenes de la página.

**Prompt:**

```
Logo emblem of a black hole with gravitational lensing, cinematic gouache painting with visible dry brush strokes and fine grain. A pure dark sphere (#14080D) with a thin bright photon ring, the accretion disk seen almost edge-on as a horizontal blade of light across the middle, and its light bent into an arc over the top and under the bottom of the sphere. Palette only ember coral (#FF4D3D), soft peach (#FFB38A) and warm cream (#FBEFEA). Compact silhouette with crisp outer edges, centered, square 1:1, generous margin, flat solid chroma key green background (#00FF00).
```

**Negativo:**

```
text, letters, watermark, starfield, nebula, outer glow, haze, smoke, soft edges into the background, lens flare, blue, cyan, teal, purple, neon, green reflections on the object, green spill, astronaut, spaceship, movie poster, frame
```

**Archivo:** `src/assets/imagenes/logo/logo-lente.png`

---

## Logo 3 · Portal

**Estilo:** el agujero negro convertido en el arco de Umbral, una puerta que se traga la luz. Es el más ligado al nombre.

**Prompt:**

```
Logo mark merging a black hole with an arched doorway. A tall rounded arch whose interior is a deep dark void (#14080D). Around it, three bold curved streaks of light spiral inward and are swallowed through the threshold, in ember coral (#FF4D3D) and soft peach (#FFB38A), with a tiny cream (#FBEFEA) point of light deep inside. Flat illustration with a subtle paper grain, strong simple silhouette, clean hard edges, readable at small size. Centered, square 1:1, generous margin, flat solid chroma key green background (#00FF00).
```

**Negativo:**

```
text, letters, watermark, realistic door, wood, handle, bricks, stone texture, soft glow, blur, drop shadow, stars, blue, cyan, teal, purple, green inside the logo, too many thin lines, clutter, frame, mockup
```

**Archivo:** `src/assets/imagenes/logo/logo-portal.png`

---

## Video · Animación de entrada

**Cómo usarlo:** genera primero el logo que más te guste. Después, en el generador de video, sube esa imagen como **fotograma final**. Así el video termina exactamente en tu logo.

**Estilo:** materia que gira, cae al agujero y se asienta en el logo. 5 segundos, formato cuadrado, sin sonido.

**Prompt:**

```
Logo reveal animation, 5 seconds, locked static camera, flat solid chroma key green background (#00FF00) that never changes. It starts as an empty green screen with a single tiny dark point at the exact center. 0-1s: the point swells into a dark circular void. 1-3s: thin streaks and fragments of ember coral (#FF4D3D) and soft peach (#FFB38A) light rush in from all sides, spiraling faster around the void, stretched by gravity, forming an accretion disk. 3-4s: the disk tightens and flashes once in warm cream (#FBEFEA). 4-5s: everything settles smoothly into the exact logo from the reference image and holds perfectly still. Crisp edges against the green, everything stays inside the center of the frame.
```

**Negativo:**

```
camera movement, zoom, changing background, gradient on background, shadows on the green, green reflections, green spill, outer glow, haze, smoke, motion blur trails fading into the green, starfield, text, letters, watermark, blue, cyan, teal, purple, objects leaving the frame, flickering, morphing of the final logo
```

**Archivo:** `src/assets/video/logo-intro.mp4`

> Si tu herramienta solo admite **fotograma inicial**, sube el logo ahí y cambia la secuencia del prompt por: «the logo from the reference image spins up, pulls light streaks into itself, flashes, and returns to exactly the same still pose».

---

## Qué hago yo cuando los tengas

1. Pongo el logo elegido en la barra, el pie y la pestaña del navegador, sin el fondo verde.
2. Al cargar la página, la animación se ve una sola vez, con el verde quitado, y el logo queda en la barra.
3. Se podrá saltar con un clic, y no se mostrará a quien tenga activada la opción de reducir movimiento.
