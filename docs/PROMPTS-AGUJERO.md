# Umbral · Agujero negro de «Cruza al otro lado»

Al pulsar el agujero, la pantalla entera cae dentro y se entra en otra. Primero genera la imagen base y luego el video a partir de ella.

## 1. Imagen base

**Formato:** 16:9, 2560×1440. El agujero va en el centro para que también sirva en el móvil.

**Prompt:**

```
Cinematic space scene of a supermassive black hole with strong gravitational lensing, realistic scientific look inspired by modern space cinema. A perfectly black sphere exactly at the center, a razor-thin bright photon ring, a wide accretion disk seen almost edge-on crossing horizontally in front, its light bent into a tall arc above and a smaller arc below the sphere. Disk colors only ember coral (#FF4D3D), soft peach (#FFB38A) and warm cream (#FBEFEA), fine turbulent filaments. Deep wine-black space (#14080D) with very few faint stars. Calm dark margins, centered symmetrical composition, high detail, fine film grain, 16:9.
```

**Negativo:**

```
text, letters, logo, watermark, planets, spaceship, astronaut, nebula clouds, blue, cyan, teal, purple, green, neon, cartoon, flat vector, lens flare streaks, frame, border, off-center, cropped disk, blurry, low resolution
```

**Archivo:** `src/assets/imagenes/agujero/agujero-base.png` (también vale `.webp` o `.jpg`)

## 2. Video

**Cómo usarlo:** sube la imagen base como **fotograma inicial**. 5 segundos, 16:9, sin sonido.

**Prompt:**

```
5 second cinematic shot starting from the reference image. The accretion disk rotates faster and faster, filaments of coral and peach light spiral inward and stretch as gravity pulls them in. The camera moves smoothly and steadily forward, straight toward the center. 0-2s: slow rotation and first streaks falling in. 2-4s: the camera accelerates, light bends and wraps around the frame, everything is dragged into the hole. 4-5s: the black sphere grows until it fills the whole frame, ending on a completely solid wine-black screen (#14080D). One continuous take, no cuts.
```

**Negativo:**

```
cuts, scene change, camera shake, sideways drift, explosion, white flash, spaceship, astronaut, planets, text, letters, watermark, blue, cyan, teal, purple, green, cartoon, flickering, warped or broken sphere, ending on a bright frame
```

**Archivo:** `src/assets/video/agujero.mp4`

## Qué pasa cuando los pongas

Los archivos se detectan solos: la imagen sustituye al agujero dibujado y el video se ve entre la caída y la pantalla siguiente. Se puede saltar. Con «reducir movimiento» activado no hay caída ni video.

Los prompts del logo están en [PROMPTS-LOGO.md](PROMPTS-LOGO.md).
