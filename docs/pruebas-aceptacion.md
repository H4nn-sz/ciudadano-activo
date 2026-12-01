# Pruebas de aceptación — 30 Historias de Usuario core

- **Versión probada:** sitio publicado en https://h4nn-sz.github.io/ciudadano-activo/ (commit `66c2c7c`).
- **Fecha:** 1 de diciembre de 2026.
- **Método:** ejecución automatizada de `tests/aceptacion.js` en un navegador Chromium, en escritorio sobre el sitio publicado y en vista móvil antes de publicar. Antes de publicar, los mismos casos pasaron en local.
- **Alcance:** comprueba los escenarios Gherkin con datos de demostración. No reemplaza las pruebas con usuarios ni el SUS.

| ID prueba | HU | Escenarios evaluados | Resultado | Estado |
|---|---|---|---|---|
| PA-01 | HU-001 | Registro válido con OTP y bloqueo de DNI duplicado | Obtenido según lo esperado | Cumple |
| PA-02 | HU-002 | Inicio de sesión y bloqueo tras 5 intentos | Obtenido según lo esperado | Cumple |
| PA-03 | HU-003 | Acreditación de líder y rechazo de formato | Obtenido según lo esperado | Cumple |
| PA-04 | HU-004 | Acceso institucional 2FA y rechazo de correo comercial | Obtenido según lo esperado | Cumple |
| PA-05 | HU-005 | Preferencias en cascada y distrito obligatorio | Obtenido según lo esperado | Cumple |
| PA-06 | HU-007 | Consentimiento obligatorio antes de participar | Obtenido según lo esperado | Cumple |
| PA-07 | HU-008 | Cierre manual y expiración por inactividad | Obtenido según lo esperado | Cumple |
| PA-08 | HU-009 | Búsqueda por palabra, código y sin resultados | Obtenido según lo esperado | Cumple |
| PA-09 | HU-010 | Filtro geográfico en cascada | Obtenido según lo esperado | Cumple |
| PA-10 | HU-011 | Chips de tema y retiro con un clic | Obtenido según lo esperado | Cumple |
| PA-11 | HU-012 | Activar y desactivar alertas | Obtenido según lo esperado | Cumple |
| PA-12 | HU-013 | Orden por participación y cierre próximo | Obtenido según lo esperado | Cumple |
| PA-13 | HU-017 | Ficha en tres bloques y salto al texto | Obtenido según lo esperado | Cumple |
| PA-14 | HU-018 | Comparativo simétrico e independiente | Obtenido según lo esperado | Cumple |
| PA-15 | HU-019 | Artículos colapsables | Obtenido según lo esperado | Cumple |
| PA-16 | HU-021 | Descarga del PDF y archivo no disponible | Obtenido según lo esperado | Cumple |
| PA-17 | HU-024 | Línea de tiempo por etapa | Obtenido según lo esperado | Cumple |
| PA-18 | HU-025 | Postura única y modificable | Obtenido según lo esperado | Cumple |
| PA-19 | HU-026 | Comentario por artículo y mínimo de 20 caracteres | Obtenido según lo esperado | Cumple |
| PA-20 | HU-029 | Bloqueo de ofensas y crítica respetuosa | Obtenido según lo esperado | Cumple |
| PA-21 | HU-030 | Duplicados y máximo de 3 por minuto | Obtenido según lo esperado | Cumple |
| PA-22 | HU-032 | Totales agregados y k-anonimato | Obtenido según lo esperado | Cumple |
| PA-23 | HU-033 | Publicar propuesta y campos obligatorios | Obtenido según lo esperado | Cumple |
| PA-24 | HU-034 | Adhesión única | Obtenido según lo esperado | Cumple |
| PA-25 | HU-035 | Barra de progreso y meta alcanzada | Obtenido según lo esperado | Cumple |
| PA-26 | HU-037 | Evidencias con vista previa y límite de 5 MB | Obtenido según lo esperado | Cumple |
| PA-27 | HU-041 | Publicar borrador y plazo mínimo | Obtenido según lo esperado | Cumple |
| PA-28 | HU-042 | Métricas por artículo con anonimato | Obtenido según lo esperado | Cumple |
| PA-29 | HU-045 | Respuesta oficial con sustento | Obtenido según lo esperado | Cumple |
| PA-30 | HU-046 | Notificación y acceso directo | Obtenido según lo esperado | Cumple |

**Síntesis:** 30 HU implementadas → 30 cumplen → 0 no cumplen en esta ejecución.
