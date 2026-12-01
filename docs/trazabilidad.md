# Trazabilidad de las 30 Historias de Usuario core

HU → sección de la Landing Page → archivo y función que la implementa.

| HU | Historia | Dónde verla | Código |
|---|---|---|---|
| HU-001 | Registro verificado con DNI y cuenta única | Iniciar sesión › Registrarme | `autenticacion.js` · `registrar`, `activar` |
| HU-002 | Inicio de sesión ciudadano con bloqueo | Iniciar sesión | `autenticacion.js` · `ingresar` |
| HU-003 | Acreditación de líder vecinal | Mi panel › Líder vecinal | `panel.js` · `vistas.liderazgo` |
| HU-004 | Acceso de autoridad con 2FA | Iniciar sesión › Autoridad | `autenticacion.js` · `ingresarAutoridad` |
| HU-005 | Distrito y temas de interés | Mi panel › Preferencias | `panel.js` · `vistas.preferencias` |
| HU-007 | Consentimiento Ley 29733 y seudonimización | Ventana de consentimiento y Mi panel › Privacidad | `autenticacion.js` · `consentir` |
| HU-008 | Cierre de sesión y expiración | Menú de usuario | `autenticacion.js` · `cerrar`, `vigilar` |
| HU-009 | Búsqueda por palabra o código | Iniciativas | `iniciativas.js` · `sugerir`, `puntajeTexto` |
| HU-010 | Filtro geográfico | Iniciativas › Ubicación | `iniciativas.js` · `coincideGeografia`; `util.js` · `cascada` |
| HU-011 | Filtro por tema | Iniciativas › chips | `iniciativas.js` · `pintarChips`, `pintarActivos` |
| HU-012 | Alertas personalizadas | Mi panel › Alertas | `panel.js` · `vistas.alertas`, `avisarSuscritos` |
| HU-013 | Tendencia y cierre próximo | Iniciativas › Ordenar | `iniciativas.js` · `ordenar`, `urgente` |
| HU-017 | Ficha en lenguaje claro | Detalle › Resumen claro | `iniciativas.js` · `panelResumen` |
| HU-018 | Comparativo neutral | Detalle › Análisis comparativo | `iniciativas.js` · `panelComparativo` |
| HU-019 | Texto por artículos | Detalle › Texto normativo | `iniciativas.js` · `panelTexto` |
| HU-021 | Descarga del PDF | Detalle › Descargar PDF oficial | `iniciativas.js` · `descargarPdf` |
| HU-024 | Línea de tiempo | Detalle | `iniciativas.js` · `lineaTiempo` |
| HU-025 | Postura verificada | Detalle › Tu postura | `iniciativas.js` · `confirmarPostura` |
| HU-026 | Comentario por artículo | Detalle › Debate | `iniciativas.js` · `publicarComentario` |
| HU-029 | Moderación de lenguaje | Detalle › Debate | `validaciones.js` · `Moderador.esOfensivo` |
| HU-030 | Anti-spam | Detalle › Debate | `validaciones.js` · `Moderador.revisar` |
| HU-032 | Estadísticas con k-anonimato | Detalle › Resultados | `almacen.js` · `desglose` |
| HU-033 | Publicar propuesta | Muro ciudadano | `muro.js` · `publicar`, `umbral` |
| HU-034 | Apoyar propuesta | Muro ciudadano | `muro.js` · `apoyar` |
| HU-035 | Barra de progreso | Muro ciudadano | `muro.js` · `progreso` |
| HU-037 | Evidencias | Muro ciudadano › Nueva propuesta | `muro.js` · `elegirImagenes`, `elegirPdf` |
| HU-041 | Publicar borrador | Panel de autoridad › Publicar borrador | `panel.js` · `enviarBorrador`, `validarBorrador` |
| HU-042 | Métricas agregadas | Panel de autoridad › Métricas | `panel.js` · `oficiales.metricas` |
| HU-045 | Respuesta oficial | Panel de autoridad › Responder | `panel.js` · `responder` |
| HU-046 | Notificación a participantes | Campana de notificaciones | `panel.js` · `responder`, `campana` |
