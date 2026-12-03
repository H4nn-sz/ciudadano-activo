# Trazabilidad de las 30 Historias de Usuario core

HU → sección de la Landing Page → archivo y función que la implementa.

| HU | Historia | Dónde verla | Código |
|---|---|---|---|
| HU-001 | Registro verificado con DNI y cuenta única | Iniciar sesión › Registrarme | `js/modules/autenticacion.js` · `registrar`, `activar`; `js/modules/camara.js` · `verificar` |
| HU-002 | Inicio de sesión ciudadano con bloqueo | Iniciar sesión | `js/modules/autenticacion.js` · `ingresar` |
| HU-003 | Acreditación de líder vecinal | Mi panel › Líder vecinal | `js/modules/panel.js` · `vistas.liderazgo` |
| HU-004 | Acceso de autoridad con 2FA | Iniciar sesión › Autoridad | `js/modules/autenticacion.js` · `ingresarAutoridad` |
| HU-005 | Distrito y temas de interés | Mi panel › Preferencias | `js/modules/panel.js` · `vistas.preferencias` |
| HU-007 | Consentimiento Ley 29733 y seudonimización | Ventana de consentimiento y Mi panel › Privacidad | `js/modules/autenticacion.js` · `consentir` |
| HU-008 | Cierre de sesión y expiración | Menú de usuario | `js/modules/autenticacion.js` · `cerrar`, `vigilar` |
| HU-009 | Búsqueda por palabra o código | Iniciativas | `js/modules/iniciativas.js` · `sugerir`, `puntajeTexto` |
| HU-010 | Filtro geográfico | Iniciativas › Ubicación | `js/modules/iniciativas.js` · `coincideGeografia`; `js/core/util.js` · `cascada` |
| HU-011 | Filtro por tema | Iniciativas › chips | `js/modules/iniciativas.js` · `pintarChips`, `pintarActivos` |
| HU-012 | Alertas personalizadas | Mi panel › Alertas | `js/modules/panel.js` · `vistas.alertas`, `avisarSuscritos` |
| HU-013 | Tendencia y cierre próximo | Iniciativas › Ordenar | `js/modules/iniciativas.js` · `ordenar`, `urgente` |
| HU-017 | Ficha en lenguaje claro | Detalle › Resumen claro | `js/modules/iniciativas.js` · `panelResumen` |
| HU-018 | Comparativo neutral | Detalle › A favor y en contra | `js/modules/iniciativas.js` · `panelComparativo` |
| HU-019 | Texto por artículos | Detalle › Texto | `js/modules/iniciativas.js` · `panelTexto` |
| HU-021 | Descarga del PDF | Detalle › Descargar PDF oficial | `js/modules/iniciativas.js` · `descargarPdf` |
| HU-024 | Línea de tiempo | Detalle | `js/modules/iniciativas.js` · `lineaTiempo` |
| HU-025 | Postura verificada | Detalle › Tu postura | `js/modules/iniciativas.js` · `confirmarPostura` |
| HU-026 | Comentario por artículo | Detalle › Debate | `js/modules/iniciativas.js` · `publicarComentario` |
| HU-029 | Moderación de lenguaje | Detalle › Debate | `js/core/validaciones.js` · `Moderador.esOfensivo` |
| HU-030 | Anti-spam | Detalle › Debate | `js/core/validaciones.js` · `Moderador.revisar` |
| HU-032 | Estadísticas con k-anonimato | Detalle › Resultados | `js/core/almacen.js` · `desglose` |
| HU-033 | Publicar propuesta | Muro ciudadano | `js/modules/muro.js` · `publicar`, `umbral` |
| HU-034 | Apoyar propuesta | Muro ciudadano | `js/modules/muro.js` · `apoyar` |
| HU-035 | Barra de progreso | Muro ciudadano | `js/modules/muro.js` · `progreso` |
| HU-037 | Evidencias | Muro ciudadano › Nueva propuesta | `js/modules/muro.js` · `elegirImagenes`, `elegirPdf` |
| HU-041 | Publicar borrador | Panel de autoridad › Publicar borrador | `js/modules/panel.js` · `enviarBorrador`, `validarBorrador` |
| HU-042 | Métricas agregadas | Panel de autoridad › Métricas | `js/modules/panel.js` · `oficiales.metricas` |
| HU-045 | Respuesta oficial | Panel de autoridad › Responder | `js/modules/panel.js` · `responder` |
| HU-046 | Notificación a participantes | Campana de notificaciones | `js/modules/panel.js` · `responder`, `campana` |
