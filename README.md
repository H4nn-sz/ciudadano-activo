# Ciudadano Activo — Landing Page

Plataforma de deliberación ciudadano-legislativa. **Prototipo académico** del curso 1ASI0784 HCI for UX Design (UPC), Grupo 03. No es un servicio del Estado peruano y todos sus datos son ficticios.

**Sitio publicado:** https://h4nn-sz.github.io/ciudadano-activo/

## Tecnologías

- HTML5 semántico
- CSS3 con variables, Flexbox, Grid y media queries
- JavaScript con jQuery 3.7.1 (CDN de Google)
- Almacenamiento local del navegador (sitio estático, sin servidor)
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
│   ├── core/               Utilidades, almacenamiento, validaciones e iconos
│   ├── data/               Datos de demostración y directorio
│   └── modules/            Autenticación, iniciativas, muro, paneles, contenidos y mensajes
├── assets/
│   ├── images/             brand (logotipo), autoridades y lugares
│   └── docs/               Documentos PDF de demostración
├── tests/aceptacion.js     Pruebas de aceptación de las 30 historias core
├── docs/                   Trazabilidad y resultados de pruebas
└── CREDITOS.md             Autoría y licencia de cada fotografía
```

## Diseño

Sigue la guía de estilo del informe: Azul Cívico `#0B3B60`, Dorado Participativo `#D4A243`, tipografía Inter e iconos de línea.

## Fotografías y personas reales

El directorio muestra el Poder Ejecutivo y los 190 legisladores del periodo 2026–2031, agrupados por bancada, según Wikipedia (consulta del 1 de diciembre de 2026), con fotografías de Wikimedia Commons ([créditos](CREDITOS.md)). El prototipo **no les atribuye** iniciativas, opiniones ni respuestas: las consultas pertenecen a despachos ficticios.

## Asistente virtual

El botón **Asistente** abre «Cívica», que responde dudas puntuales sobre el uso de la plataforma (registro, acceso, posturas, Muro, privacidad, accesibilidad). Funciona con una base de respuestas escritas por el equipo y palabras clave: no usa un modelo de lenguaje ni ofrece asesoría legal o política.

## Ejecutar en local

```bash
python -m http.server 8000
```

Luego abre http://localhost:8000. Se recomienda un servidor local (o Live Server de Visual Studio Code) porque la descarga de documentos usa rutas del sitio.

## Cuentas de prueba

| Perfil | Acceso |
|---|---|
| Ciudadano | DNI `11111111` · contraseña `Demo1234` |
| Registro nuevo | DNI `22222222`, dígito `2`, emisión `10/05/2021` |
| Registro nuevo | DNI `33333333`, dígito `3`, emisión `22/08/2019` |
| Registro nuevo | DNI `44444444`, dígito `4`, emisión `03/11/2022` |
| Alcaldía | `alcaldia@surco.gob.pe` · `Demo1234` + código 2FA en pantalla + DNI `10203040`, nacimiento `18/06/1974` + verificación facial y videoconfirmación simuladas |
| Parlamento | `despacho@congreso.gob.pe` · `Demo1234` + código 2FA en pantalla + DNI `40302010`, nacimiento `02/09/1971` + verificación facial y videoconfirmación simuladas |
| Moderación del foro | `moderacion@municipalidad-demo.gob.pe` · `Demo1234` + código 2FA en pantalla + DNI `50607080`, nacimiento `12/04/1990` + verificación facial y videoconfirmación simuladas |

El botón **Restablecer datos de prueba** (pie de página) devuelve el sitio a su estado inicial.

## Cómo se valida el DNI (simulado)

1. El formulario exige DNI de 8 dígitos, dígito verificador, fecha de emisión, correo y contraseña (mínimo 8 caracteres, una mayúscula y un número).
2. Los tres datos del DNI se comparan con un **padrón de demostración** (`CA.padron` en `js/data/datos.js`). Si alguno no coincide, no se crea la cuenta. No hay conexión con RENIEC ni se calcula el dígito verificador.
3. Se rechaza un DNI o un correo que ya tenga cuenta (una cuenta por DNI).
4. Se pide el código de activación, que se muestra en pantalla en lugar de enviarse por correo.
5. El DNI y la contraseña no se guardan en claro: se almacena un resumen PBKDF2-SHA256.

En una versión real, la verificación la haría un servidor contra el servicio oficial de identidad.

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

Con el sitio abierto, ejecuta en la consola del navegador:

```js
$.getScript("./tests/aceptacion.js", () => CA_PRUEBAS.ejecutar().then(console.table));
```

Ver [resultados](docs/pruebas-aceptacion.md) y [trazabilidad](docs/trazabilidad.md).
