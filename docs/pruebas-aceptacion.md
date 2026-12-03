# Pruebas de aceptación

- **Versión probada:** sitio publicado en https://h4nn-sz.github.io/ciudadano-activo/ (código del commit `4a54e3d`).
- **Fecha:** 3 de diciembre de 2026.
- **Método:** ejecución automatizada de `tests/aceptacion.js` en un navegador Chromium, en escritorio (1366 px) y en vista móvil (390 px, emulada).
- **Alcance:** usa datos de demostración y una cámara simulada. No reemplaza las pruebas con usuarios, el SUS ni una prueba en un celular físico.

## 30 Historias de Usuario core

| ID prueba | HU | Criterio / escenario | Acción | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|---|
| PA-01 | HU-001 | Registro válido con OTP y bloqueo de DNI duplicado | Registrar un DNI del padrón con fotos y verificación simulada; repetir el DNI, usar datos errados y un menor | Activa la cuenta con código; rechaza duplicado, datos que no coinciden y menor; bloquea al 3.er intento | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-02 | HU-002 | Inicio de sesión y bloqueo tras 5 intentos | Ingresar con credenciales válidas y fallar 5 veces | Abre el panel; bloquea el acceso, también en cuentas inexistentes | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-03 | HU-003 | Acreditación de líder y rechazo de formato | Enviar un .exe y luego un PDF como acreditación | Rechaza el .exe; el PDF queda «En revisión» con plazo de 48 horas | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-04 | HU-004 | Acceso institucional 2FA y rechazo de correo comercial | Probar correo comercial, código 2FA errado y datos ajenos; luego ingresar bien | Rechaza cada error y solo abre el panel tras completar la verificación | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-05 | HU-005 | Preferencias en cascada y distrito obligatorio | Guardar preferencias sin distrito y luego con distrito y tema | Exige el distrito y prioriza sus iniciativas | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-06 | HU-007 | Consentimiento obligatorio antes de participar | Opinar sin consentimiento, aceptarlo y descargar la constancia | Pide consentimiento, registra la fecha, no guarda el DNI en la postura y descarga la constancia | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-07 | HU-008 | Cierre manual y expiración por inactividad | Cerrar sesión y dejar vencer la inactividad | Vuelve al inicio sin datos privados y avisa que la sesión expiró | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-08 | HU-009 | Búsqueda por palabra, código y sin resultados | Buscar «tra», «transporte» y un código inexistente | Sugiere, ordena por relevancia y avisa que no hay resultados | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-09 | HU-010 | Filtro geográfico en cascada | Filtrar por departamento, provincia y distrito | Muestra solo lo que aplica y reinicia los niveles al limpiar | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-10 | HU-011 | Chips de tema y retiro con un clic | Elegir y quitar un tema | Filtra por el tema y restablece el catálogo con un clic | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-11 | HU-012 | Activar y desactivar alertas | Activar la alerta semanal y desactivar el correo | Guarda la alerta con enlace y desactiva solo lo elegido | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-12 | HU-013 | Orden por participación y cierre próximo | Ordenar por participación y por cierre | Reordena la lista y marca la urgencia | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-13 | HU-017 | Ficha en tres bloques y salto al texto | Abrir la ficha y saltar al texto | Muestra los tres bloques en lenguaje claro y lleva al articulado | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-14 | HU-018 | Comparativo simétrico e independiente | Abrir el comparativo e intentar editarlo como autoridad | Argumentos simétricos con evidencia; la edición queda bloqueada | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-15 | HU-019 | Artículos colapsables | Expandir y contraer un artículo | Cambia el estado y muestra el conteo de comentarios | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-16 | HU-021 | Descarga del PDF y archivo no disponible | Descargar el PDF y pedir uno no disponible | Indica el peso y descarga; avisa cuando no está disponible | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-17 | HU-024 | Línea de tiempo por etapa | Abrir iniciativas en distintas etapas | La línea de tiempo resalta la etapa y sus fechas | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-18 | HU-025 | Postura única y modificable | Votar y cambiar la postura | Cuenta una sola vez, permite modificarla y avisa que no es vinculante | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-19 | HU-026 | Comentario por artículo y mínimo de 20 caracteres | Comentar un artículo con texto breve y válido | Rechaza menos de 20 caracteres y publica bajo el artículo con seudónimo | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-20 | HU-029 | Bloqueo de ofensas y crítica respetuosa | Publicar un insulto y una crítica respetuosa | Bloquea el insulto sin guardar el texto y publica la crítica | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-21 | HU-030 | Duplicados y máximo de 3 por minuto | Enviar duplicados, cuatro aportes seguidos y publicidad | Rechaza el duplicado, limita a 3 por minuto y detecta publicidad | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-22 | HU-032 | Totales agregados y k-anonimato | Abrir los resultados por distrito | Muestra agregados y reserva los grupos menores de 30 | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-23 | HU-033 | Publicar propuesta y campos obligatorios | Publicar una propuesta incompleta y completa; eliminarla | Exige los campos, la publica «Reuniendo apoyos» y deja eliminar la propia | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-24 | HU-034 | Adhesión única | Apoyar una propuesta e intentar repetir o apoyar sin sesión | Pide confirmación, suma una sola vez y exige sesión | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-25 | HU-035 | Barra de progreso y meta alcanzada | Revisar el avance y completar la meta | Muestra cifra, porcentaje y días; cambia de estado y llega a la autoridad del distrito | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-26 | HU-037 | Evidencias con vista previa y límite de 5 MB | Subir un PDF de 12 MB y una imagen | Rechaza el exceso de 5 MB y muestra la miniatura con texto alternativo | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-27 | HU-041 | Publicar borrador y plazo mínimo | Publicar un borrador con plazo corto y válido | Exige 5 días hábiles, pasa a revisión editorial y abre la consulta al validarse | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-28 | HU-042 | Métricas por artículo con anonimato | Consultar las métricas por artículo | Los agregados por artículo suman el total de participantes | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-29 | HU-045 | Respuesta oficial con sustento | Responder sin sustento y con sustento | Exige explicar lo no acogido y marca «Con respuesta oficial» | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-30 | HU-046 | Notificación y acceso directo | Abrir la notificación de respuesta | Lleva directo al pronunciamiento oficial | Igual a lo esperado en escritorio y móvil | Cumple |

**Síntesis:** 30 HU implementadas → 30 cumplen → 0 no cumplen en esta ejecución.

## Escenarios adicionales y de seguridad

| ID prueba | HU | Criterio / escenario | Acción | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|---|
| PA-31 | HU-010 | Al menos 3 iniciativas por distrito, origen visible y tema «Todos» | Revisar iniciativas por distrito y el chip «Todos» | Al menos 3 por distrito, con lugar visible; «Todos» quita el filtro | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-32 | HU-025 | Solo los vecinos del distrito votan, comentan y apoyan | Opinar en un distrito ajeno | No suma votos ni apoyos; permite una observación marcada como externa | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-33 | HU-026 | Tras la postura se pregunta «¿Por qué?» y se publica en el debate | Votar y responder «¿Por qué?» | Publica el fundamento en el debate general | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-34 | HU-033 | Una propuesta por semana y solo para el distrito propio | Proponer para otro distrito y dos veces en una semana | Solo permite el distrito propio y una propuesta cada 7 días | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-35 | HU-005 | Perfil con foto genérica, resumen y distrito junto a los aportes | Completar el perfil y activar o quitar su visibilidad | Muestra ocupación y distrito solo con autorización | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-36 | HU-005 | El distrito de residencia solo se cambia una vez al mes | Cambiar de distrito dos veces seguidas | Permite un cambio al mes | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-37 | HU-030 | Texto de relleno rechazado y sin desbordar la pantalla | Publicar texto de relleno muy largo | Lo rechaza y no desborda la pantalla | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-38 | HU-007 | Términos obligatorios al primer ingreso y en el registro | Ingresar sin aceptar los términos | No permite continuar hasta marcar la casilla | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-39 | HU-011 | Contacto con motivo, límite de texto y sin estirar | Enviar el contacto sin motivo y con texto corto | Valida los campos, limita el texto y confirma el envío simulado | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-40 | HU-001 | Fechas imposibles se rechazan en el registro | Ingresar fechas imposibles o fuera de rango | Las rechaza y marca el campo | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-41 | SEG-V03 | Datos alterados no ejecutan código y la CSP bloquea el código en línea | Insertar datos alterados y código en línea | No se ejecuta código; los datos se limpian y la política CSP bloquea | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-42 | SEG-V05 | La dirección de la página no cambia el plazo de inactividad | Alterar el parámetro de inactividad en la dirección | El plazo de sesión no cambia | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-43 | SEG-V07 | Cada contraseña tiene su propia sal y las cuentas antiguas se actualizan | Revisar el resumen de contraseñas y una cuenta antigua | Sal propia por cuenta y actualización automática | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-44 | SEG-V08 | Se rechaza un archivo cuyo contenido no coincide con su extensión | Subir un archivo con extensión falsa | Lo rechaza por su contenido | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-45 | HU-029 | Debates con varias personas en iniciativas y propuestas | Revisar los debates de iniciativas y propuestas | Hay conversación; se puede comentar, responder y borrar lo propio | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-46 | HU-029 | Útil, no útil y respuestas en el debate | Votar útil o no útil, responder y eliminar | Actualiza los conteos y pide confirmación para borrar | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-47 | HU-009 | Directorio de municipalidades con ficha por distrito | Buscar un distrito y abrir su ficha | Lista los distritos y muestra municipalidad, autoridad y foro | Igual a lo esperado en escritorio y móvil | Cumple |
| PA-48 | HU-045 | Foro del distrito con revisión previa del encargado | Reportar en el foro y revisar como moderación | Queda en revisión; solo se publica si se aprueba y el rechazo exige motivo | Igual a lo esperado en escritorio y móvil | Cumple |

**Síntesis:** 18 escenarios adicionales → 18 cumplen → 0 no cumplen.

**Resultado final:** 48 de 48 casos cumplen.

## Proxy de IA

`node tests/worker.test.mjs` ejecuta 14 comprobaciones en local, con el servicio de IA simulado: 14 cumplen.
