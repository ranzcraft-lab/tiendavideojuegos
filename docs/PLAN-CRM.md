# Umbral · Base de datos, cuentas, panel y analíticas

## Cómo arrancarlo (base de prueba en tu PC)

En una terminal, desde la carpeta del proyecto, y en este orden:

```powershell
npm run bd:local
```

Déjala abierta. En otra terminal, solo la primera vez:

```powershell
npm run bd:demo
```

```powershell
npm run dev
```

La tienda queda en `http://localhost:5173` y el panel en `http://localhost:5173/#/admin`. El administrador de prueba es `admin@umbral.test`; su contraseña está en `servidor/preparar.mjs`. Sin `bd:local` la tienda sigue funcionando como demostración.

## Cómo pasarlo a Supabase

1. En Supabase → **Connect** → **Session pooler** (puerto 5432), copia la cadena de conexión.
2. Ejecuta `npm run conectar` y pégala ahí; pide la contraseña sin mostrarla y la guarda en `.env`. **No la mandes por el chat.**
3. Ejecuta `npm run bd:crear`. Crea las tablas, les activa la seguridad por filas y carga el catálogo, sin datos de prueba.
4. Regístrate en la tienda y date el rol de administrador: `npm run admin -- tu-correo`.

Tu clave publicable está en `.env.local`. Hoy no se usa: el servidor entra a la base con la cadena de conexión.

## Qué está hecho

| Parte | Detalle |
|---|---|
| Cuentas | Registro, entrar, salir, recuperar y cambiar contraseña. Contraseñas cifradas (scrypt), sesión en cookie, límite de intentos |
| Roles | **cliente** (compra) y **admin** (además entra al panel). El servidor lo comprueba en cada petición |
| Compra | El precio lo calcula el servidor, con promoción y cupón. Entrega una clave si hay cargadas. El pago es simulado |
| Correos | Compra, recuperación de contraseña y carrito olvidado, en HTML. Se guardan y se ven en el panel |
| Panel | Analíticas (día, semana, mes y año, con comparación), juegos (añadir, editar, ordenar, ocultar), promociones, cupones, claves con alerta, usuarios, correos e historial |
| Tienda | Lista de deseos, suscripciones, avisos de lanzamientos e inscripciones guardadas |

### Inspirado en Steam

| Función | Cómo funciona aquí |
|---|---|
| Reseñas | Recomendado o no, solo con compra verificada. Se pueden ocultar desde el panel (solo spam, insultos o datos personales) |
| Reseñas de Steam | Las 10 en español más votadas como útiles, recortadas y con enlace a la original. Se piden a Valve al momento (`IUserReviewsService/GetAppReviews`, hoy sin clave; si Valve la exigiera, dejarían de salir). Textos de sus autores: que el abogado confirme que se pueden mostrar |
| Valoración de Steam | Porcentaje y total de reseñas reales, rotulado «En Steam». Se actualiza con `npm run steam` |
| Tráiler y capturas | Desde los servidores de Steam, para los 8 juegos del catálogo |
| Reembolsos | Solicitud en «Mis compras» durante 14 días; la aprueba o rechaza un administrador |
| Regalos | La clave va al correo de otra persona. Sin SMTP, se muestra a quien compra para entregarla |
| Aviso de rebajas | Correo al crear una promoción de un juego de la lista de deseos, solo si la persona aceptó avisos |
| Recomendaciones | Según los géneros de la biblioteca, deseos y carrito |
| Búsqueda | Por texto, género y precio, con orden por precio o valoración |

No incluidas, porque necesitan un programa instalado que ejecute los juegos: logros, guardado en la nube, amigos, chat y horas jugadas reales.

Las contraseñas las gestiona nuestro servidor, no Supabase Auth: así funciona igual en local y en Supabase sin más claves.

## Para que los correos salgan de verdad

Rellena en `.env` los datos `SMTP_*` de un proveedor de correo y reinicia. El logo de la cabecera ya está puesto. Si cambias de logo, sustituye `logo-original.webp` en `src/assets/imagenes/logo/` y ejecuta `node servidor/quitar-verde.mjs`.

## Antes de vender de verdad

- Pasarela de pago. Sin ella las ventas son de prueba.
- Un servidor propio: hoy la API vive dentro del servidor de desarrollo (`npm run dev`), no en la versión compilada.
- Verificación en dos pasos para administradores y confirmación del correo al registrarse.
- Botón de desistimiento en línea (art. 106 bis TRLGDCU, desde el 25 de enero de 2027).
- Permiso de los editores para usar el arte de los juegos.
- Revisar la política de privacidad y los términos con tu abogado.
