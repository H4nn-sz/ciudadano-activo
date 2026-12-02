# Cívica con IA (Groq) — cómo activarla

GitHub Pages es un sitio estático: si pones la clave de Groq en el JavaScript, cualquiera puede copiarla.
Por eso la clave vive en un **proxy gratuito** (Cloudflare Worker) y el sitio solo llama al proxy.

1. Crea una clave en https://console.groq.com/keys (plan gratuito).
2. En https://dash.cloudflare.com → Workers → Create → pega `groq-proxy.js`.
3. Settings → Variables and Secrets → añade el secreto `GROQ_API_KEY` con tu clave.
4. Despliega y copia la URL (`https://civica.<tu-usuario>.workers.dev`).
5. Pega esa URL en `js/config.js` (`asistenteURL`) y publica el sitio.

El proxy solo acepta peticiones de `https://h4nn-sz.github.io`, limita a 12 mensajes por minuto por IP y recorta el historial.
Si el proxy falla o no está configurado, Cívica vuelve automáticamente a sus respuestas por reglas.
