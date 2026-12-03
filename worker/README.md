# Cívica con IA (Groq) — cómo activarla

GitHub Pages es un sitio estático: si pones la clave de Groq en el JavaScript, cualquiera puede copiarla.
Por eso la clave vive en un **proxy gratuito** (Cloudflare Worker) y el sitio solo llama al proxy.

1. Crea una clave en https://console.groq.com/keys (plan gratuito).
2. En https://dash.cloudflare.com → Workers → Create → pega `groq-proxy.js`.
3. Settings → Variables and Secrets → añade el secreto `GROQ_API_KEY` con tu clave.
4. Despliega y copia la URL (`https://civica.<tu-usuario>.workers.dev`).
5. Pega esa URL en `js/config.js` (`asistenteURL`) y publica el sitio.

El proxy solo acepta peticiones de `https://h4nn-sz.github.io`, limita a 12 mensajes por minuto por IP, rechaza cuerpos de más de 24 000 caracteres, recorta el historial y no devuelve detalles internos de los errores.

Opcional:
- Para probar Cívica desde `localhost:8080`, añade la variable `PERMITIR_LOCAL` con valor `si` (quítala al terminar).
- Para un límite que no dependa de la memoria del Worker, despliega con Wrangler y añade un enlace de Rate Limiting llamado `LIMITADOR`.
- En la consola de Groq, revisa el consumo y rota la clave si ves un uso anómalo.
Si el proxy falla o no está configurado, Cívica vuelve automáticamente a sus respuestas por reglas.
