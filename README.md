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
│   ├── base.css            Variables, estilos generales y accesibilidad
│   ├── layout.css          Cabecera, portada, rejillas y pie
│   ├── componentes.css     Botones, formularios, tarjetas, modales y tablas
│   └── responsive.css      Adaptación a tableta y móvil
├── js/
│   ├── datos.js            Datos de demostración
│   ├── util.js             Avisos, errores, modales y utilidades
│   ├── almacen.js          Persistencia y cálculos agregados
│   ├── validaciones.js     Reglas de formularios, moderación y spam
│   ├── autenticacion.js    Registro, sesión, 2FA y consentimiento
│   ├── iniciativas.js      Exploración, lectura, postura y debate
│   ├── muro.js             Propuestas vecinales, apoyos y evidencias
│   ├── panel.js            Paneles de ciudadano y autoridad
│   ├── contenido.js        Portada, directorio, aprendizaje y contacto
│   └── app.js              Navegación y arranque
├── assets/
│   ├── img/                Isotipo e ilustración
│   └── docs/               Documentos PDF de demostración
├── tests/aceptacion.js     Pruebas de aceptación de las 30 historias core
└── docs/                   Trazabilidad y resultados de pruebas
```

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
| Alcaldía | `alcaldia@surco.gob.pe` · `Demo1234` + código 2FA mostrado en pantalla |
| Parlamento | `despacho@congreso.gob.pe` · `Demo1234` + código 2FA mostrado en pantalla |

El botón **Restablecer datos de prueba** (pie de página) devuelve el sitio a su estado inicial.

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
