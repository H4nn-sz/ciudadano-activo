# Ciudadano Activo — Landing Page

Plataforma de deliberación ciudadano-legislativa. **Prototipo académico** del curso 1ASI0784 HCI for UX Design (UPC), Grupo 03. No es un servicio del Estado peruano y todos sus datos son ficticios.

**Sitio publicado:** https://h4nn-sz.github.io/ciudadano-activo/

## Tecnologías

- HTML5 semántico
- CSS3 con variables, Flexbox, Grid y media queries
- JavaScript con jQuery 3.7.1 (CDN de Google)
- Almacenamiento local del navegador (la web es estática, sin servidor propio)
- Cloudflare Worker como intermediario del asistente con IA (API de Groq)
- GitHub Pages

## Estructura del proyecto

```
ciudadano-activo/
├── index.html              Única Landing Page (todas las secciones)
├── css/
│   ├── styles.css          Sistema visual y componentes
│   └── responsive.css      Adaptación a tableta y móvil
├── js/
│   ├── app.js              Navegación y arranque
│   ├── config.js           Dirección del asistente con IA (sin claves)
│   ├── core/               Utilidades, almacenamiento, validaciones, iconos, PDF e inicio
│   ├── data/               Datos de demostración y directorio
│   └── modules/            Autenticación, cámara, iniciativas, muro, paneles, distritos,
│                           contenidos, asistente y términos
├── assets/
│   ├── images/             brand (logotipo), autoridades y lugares
│   └── docs/               Documentos PDF de demostración
├── worker/                 Proxy de IA para Cloudflare y su guía
├── tests/                  Pruebas de aceptación (navegador) y del Worker (Node)
├── docs/                   Trazabilidad y resultados de pruebas
└── CREDITOS.md             Autoría y licencia de cada fotografía
```

## Diseño

Sigue la guía de estilo del informe: Azul Cívico `#0B3B60`, Dorado Participativo `#D4A243`, tipografía Inter e iconos de línea.

## Fotografías y personas reales

El directorio muestra el Poder Ejecutivo y los 190 legisladores del periodo 2026–2031, agrupados por bancada, según Wikipedia (consulta del 1 de diciembre de 2026), con fotografías de Wikimedia Commons ([créditos](CREDITOS.md)). El prototipo **no les atribuye** iniciativas, opiniones ni respuestas: las consultas pertenecen a despachos ficticios.

## Asistente virtual

El botón de **Cívica** responde dudas sobre el uso de la plataforma y sobre lo que se está viendo. Algunas preguntas se contestan con respuestas escritas por el equipo; las demás se envían a un modelo de lenguaje de **Groq** a través de un Cloudflare Worker que guarda la clave ([guía](worker/README.md)). Si la IA no responde, se usa la base de respuestas.

A la IA se envían los últimos mensajes del chat y un contexto de la pantalla (fecha, sección, seudónimo, distrito y contenido de la iniciativa). No se envían DNI, contraseña, correo ni fotografías. Sus respuestas pueden equivocarse y no son asesoría legal ni política.

## Ejecutar en local

```bash
python -m http.server 8000
```

Luego abre http://localhost:8000. Se recomienda un servidor local (o Live Server de Visual Studio Code) porque la descarga de documentos usa rutas del sitio.

## Cuentas de prueba

| Perfil | Acceso |
|---|---|
| Ciudadano | DNI `11111111` · contraseña `Demo1234` |
| Registro nuevo | DNI `22222222`, dígito `2`, emisión `10/05/2021`, nacimiento `25/07/1998` |
| Registro nuevo | DNI `33333333`, dígito `3`, emisión `22/08/2019`, nacimiento `03/11/1990` |
| Registro nuevo | DNI `55555555`, dígito `5`, emisión `18/01/2023`, nacimiento `09/09/2001` |
| Menor de edad (se rechaza) | DNI `44444444`, dígito `4`, emisión `03/11/2022`, nacimiento `20/05/2012` |
| Alcaldía | `alcaldia@surco.gob.pe` · `Demo1234` + código 2FA en pantalla + DNI `10203040`, nacimiento `18/06/1974` + verificación facial y videoconfirmación simuladas |
| Parlamento | `despacho@congreso.gob.pe` · `Demo1234` + código 2FA en pantalla + DNI `40302010`, nacimiento `02/09/1971` + verificación facial y videoconfirmación simuladas |
| Moderación del foro | `moderacion@municipalidad-demo.gob.pe` · `Demo1234` + código 2FA en pantalla + DNI `50607080`, nacimiento `12/04/1990` + verificación facial y videoconfirmación simuladas |

El botón **Restablecer datos de prueba** (pie de página) devuelve el sitio a su estado inicial.

## Cómo se valida el DNI (simulado)

1. Datos: DNI de 8 dígitos, dígito verificador, fecha de emisión, **fecha de nacimiento**, correo y contraseña (mínimo 8 caracteres, una mayúscula y un número).
2. Los cuatro datos del DNI deben coincidir con un **padrón de demostración** (`CA.padron`). No hay conexión con RENIEC.
3. **3 intentos fallidos** bloquean el registro 15 minutos en ese navegador (el inicio de sesión se bloquea tras 5).
4. Solo mayores de 18 años, fechas reales dentro de un rango lógico, y una sola cuenta por DNI y por correo.
5. **Verificación de identidad:** fotos de la parte delantera y trasera del DNI (no se guardan ni se envían), cámara con análisis facial **simulado** y declaración de que el DNI es propio.
6. Código de activación mostrado en pantalla; **3 códigos incorrectos** obligan a empezar de nuevo.
7. El DNI y la contraseña se guardan como resumen PBKDF2-SHA256; cada contraseña usa una sal propia.

Límite honesto: todo ocurre en el navegador, así que alguien con conocimientos técnicos podría saltarse estos controles. Una versión real debe verificar la identidad en un servidor contra el servicio oficial.

## Qué está simulado

Al ser un sitio estático, las siguientes funciones se representan en el navegador y **no** deben usarse con datos reales:

- Verificación de identidad contra un padrón de demostración.
- Envío de correos (activación y alertas) y código 2FA, que se muestran en pantalla.
- Aprobación del líder vecinal y validación editorial (botones de demostración).
- La seudonimización y el resumen criptográfico ocurren en el cliente; una versión real requiere un servidor.
- Los datos no se comparten entre dispositivos.
- Las evidencias en imagen se reducen y los documentos grandes no se conservan.

## Accesibilidad (referencia WCAG 2.1 AA)

Enlace para saltar al contenido, navegación por teclado, foco visible, etiquetas y errores asociados a cada campo (`aria-invalid`, `aria-describedby`), regiones `role="status"`, ventanas con foco atrapado y tecla Escape, estados con ícono y texto, alto contraste, texto grande y áreas táctiles de 44 px.

## Pruebas

Aceptación (30 historias core y escenarios adicionales): con el sitio abierto, ejecuta en la consola del navegador. Restablece los datos de prueba de ese navegador.

```js
var s = document.createElement("script"); s.src = "./tests/aceptacion.js"; s.onload = () => CA_PRUEBAS.ejecutar().then(console.table); document.body.append(s);
```

Proxy de IA (Node, sin llamar al servicio real):

```bash
node tests/worker.test.mjs
```

Ver [resultados](docs/pruebas-aceptacion.md) y [trazabilidad](docs/trazabilidad.md).

## Ciberseguridad

- [Informe Red Team](docs/informe-red-team.pdf): hallazgos, evidencia y gravedad.
- [Informe Blue Team](docs/informe-blue-team.pdf): defensas, verificación y riesgo residual.
