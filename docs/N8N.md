# Ayuda con N8N

El asistente de la tienda (botón «¿Ayuda?») responde con botones, sin IA. Cuando el cliente pide un técnico y escribe el problema:

1. La tienda envía la consulta a tu webhook de N8N.
2. N8N manda el correo al técnico (con «Responder a» puesto en el correo del cliente).
3. Si N8N no está configurado o no contesta, la tienda la envía ella (con SMTP) o la deja guardada. Siempre queda una copia en el panel, en «Correos».

## Conectarlo

Necesitas N8N funcionando (n8n.cloud o instalado en un servidor) y una cuenta de correo con SMTP.

1. En N8N: **Workflows → Import from File** y elige `docs/n8n/umbral-soporte.json`.
2. En el nodo **Consulta de la tienda**, crea una credencial *Header Auth*: nombre `x-umbral-clave` y, como valor, una clave larga que inventes.
3. En el nodo **Correo al técnico**, crea la credencial SMTP y cambia `tienda@tu-dominio.com` y `tecnico@tu-dominio.com`.
4. Activa el flujo y copia la **Production URL** del webhook.
5. En el archivo `.env` de la tienda:

```
N8N_WEBHOOK_URL=la dirección que copiaste
N8N_WEBHOOK_CLAVE=la misma clave del paso 2
SOPORTE_CORREO=correo del técnico (respaldo si N8N falla)
```

6. Reinicia la tienda (`npm run dev`) y manda una consulta de prueba.

El `.env` no se sube a GitHub. No escribas la clave en ningún otro archivo.

## Cambiar las preguntas

Están en `src/data/ayuda.js`. Cada entrada es una pregunta con botones (`opciones`) o una respuesta.
