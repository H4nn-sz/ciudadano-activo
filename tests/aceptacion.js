/* =========================================================
   aceptacion.js — Pruebas de aceptación de las 30 Historias
   de Usuario core (escenarios Gherkin 1 y 2) y escenarios
   adicionales y de seguridad.
   Uso: abrir el sitio, abrir la consola del navegador y pegar:
     var s = document.createElement("script"); s.src = "./tests/aceptacion.js"; s.onload = () => CA_PRUEBAS.ejecutar().then(console.table); document.body.append(s);
   (La política CSP impide usar $.getScript.)
   Atención: restablece los datos de prueba del navegador.
   ========================================================= */
window.CA_PRUEBAS = (function () {
  var casos = [];
  function caso(hu, nombre, fn) { casos.push({ hu: hu, nombre: nombre, fn: fn }); }

  var espera = function (ms) { return new Promise(function (r) { window.setTimeout(r, ms || 60); }); };
  function exigir(condicion, detalle) { if (!condicion) { throw new Error(detalle); } }
  var texto = function (sel) { return $(sel).text(); };
  async function ir(hash) { window.location.hash = hash; await espera(120); }
  function llenar(valores) { $.each(valores, function (id, v) { $("#" + id).val(v).trigger("input").trigger("change"); }); }
  async function enviar(sel) { $(sel).trigger("submit"); await espera(160); }
  function archivo(sel, nombre, bytes, tipo) {
    var dt = new DataTransfer();
    /* Archivo de prueba con la firma real de su tipo */
    var datos = new Uint8Array(bytes), firma = { pdf: [37, 80, 68, 70, 45], png: [137, 80, 78, 71, 13, 10, 26, 10], jpg: [255, 216, 255], jpeg: [255, 216, 255] }[nombre.split(".").pop().toLowerCase()];
    if (firma && datos.length >= firma.length) { datos.set(firma); }
    dt.items.add(new File([datos], nombre, { type: tipo }));
    $(sel)[0].files = dt.files;
    $(sel).trigger("change");
  }
  /* Cámara y fotos de DNI de prueba: la cámara real no se enciende durante las pruebas */
  function camaraDePrueba() {
    var lienzo = document.createElement("canvas"); lienzo.width = 320; lienzo.height = 240;
    lienzo.getContext("2d").fillRect(0, 0, 320, 240);
    Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: { getUserMedia: function () { return Promise.resolve(lienzo.captureStream(5)); } } });
  }
  async function fotoDni(sel, color) {
    var lienzo = document.createElement("canvas"); lienzo.width = 400; lienzo.height = 250;
    var c = lienzo.getContext("2d"); c.fillStyle = color; c.fillRect(0, 0, 400, 250);
    var blob = await new Promise(function (r) { lienzo.toBlob(r, "image/png"); });
    var dt = new DataTransfer(); dt.items.add(new File([blob], color + ".png", { type: "image/png" }));
    $(sel)[0].files = dt.files; $(sel).trigger("change"); await espera(500);
  }
  async function rostro(boton) {
    camaraDePrueba();
    $(boton).trigger("click");
    for (var k = 0; k < 40 && $(boton).text() !== "Verificado"; k++) { await espera(250); }
  }
  function salir() { if (CA.sesion.usuario() || CA.sesion.autoridad()) { CA.sesion.cerrar(); } $(".modal").each(function () { CA.util.cerrarModal(this.id); }); }
  async function ciudadano() {
    if (CA.sesion.usuario()) { return; }
    salir(); await espera();
    CA.sesion.abrir("ingreso");
    llenar({ "ingreso-dni": "11111111", "ingreso-clave": "Demo1234" });
    await enviar("#form-ingreso");
    for (var k = 0; k < 30 && !CA.sesion.usuario(); k++) { await espera(150); }   // PBKDF2 tarda según el equipo
    exigir(CA.sesion.usuario(), "no se pudo iniciar la sesión de prueba");
  }
  async function conConsentimiento() {
    await ciudadano();
    CA.sesion.usuario().consentimiento = CA.sesion.usuario().consentimiento || { fecha: new Date().toISOString() };
  }
  async function enviarLento(sel) { $(sel).trigger("submit"); await espera(500); }   // los resúmenes PBKDF2 tardan unos milisegundos
  async function autoridad(correo) {
    salir(); await espera();
    CA.sesion.abrir("autoridad");
    llenar({ "aut-correo": correo, "aut-clave": "Demo1234" });
    $("#btn-2fa").trigger("click"); await espera();
    llenar({ "aut-codigo": texto("#aut-valor") });
    await enviar("#form-autoridad");
    exigir(!$("#form-identidad").prop("hidden"), "no pidió la verificación de identidad de " + correo);
    var cuenta = CA.autoridades.filter(function (a) { return a.correo === correo; })[0];
    llenar({ "aut-dni": cuenta.dni, "aut-nacimiento": cuenta.nacimiento });
    await rostro("#btn-facial");
    $("#btn-video").trigger("click"); await espera(800);
    await enviar("#form-identidad");
    exigir(CA.sesion.autoridad(), "no ingresó la autoridad " + correo);
  }
  /* Intercepta descargas para comprobarlas sin guardar archivos */
  async function sinDescargar(accion) {
    var original = HTMLAnchorElement.prototype.click, nombres = [];
    HTMLAnchorElement.prototype.click = function () { if (this.download) { nombres.push(this.download); } else { original.call(this); } };
    try { await accion(); await espera(400); } finally { HTMLAnchorElement.prototype.click = original; }
    return nombres;
  }
  async function detalle(id, pestana) {
    await ir("#/iniciativas");
    await ir("#/iniciativas/" + id);
    if (pestana) { $("#modal-detalle [data-pestana='" + pestana + "']").first().trigger("click"); await espera(); }
  }
  function visibles() { return $("#lista-iniciativas .codigo").map(function () { return this.textContent.split(" ")[0]; }).get(); }

  /* ---------- Casos ---------- */
  caso("HU-001", "Registro válido con OTP y bloqueo de DNI duplicado", async function () {
    salir(); await espera();
    CA.sesion.abrir("registro"); $("#reg-terminos").prop("checked", true);
    var datos = { "reg-dni": "22222222", "reg-digito": "2", "reg-emision": "2021-05-10", "reg-nacimiento": "1998-07-25", "reg-correo": "nueva@example.com", "reg-clave": "Clave1234" };
    llenar(datos); await enviar("#form-registro"); await espera(300);
    exigir(!$("#form-reg-identidad").prop("hidden") && $("#form-otp").prop("hidden"), "no pidió verificar la identidad");
    await enviar("#form-reg-identidad");
    exigir(/delantera/.test(texto("#reg-foto-error")) && /trasera/.test(texto("#reg-dorso-error")), "continuó sin las fotos del DNI");
    await fotoDni("#reg-foto", "navy");
    exigir($("#btn-reg-facial").prop("disabled") && $("#form-reg-identidad .soltar__vista").length === 1, "no mostró la imagen o habilitó la cámara con una sola cara");
    await fotoDni("#reg-dorso", "olive"); await enviar("#form-reg-identidad");
    exigir(/verificación facial/.test(texto("#reg-identidad-mensaje")), "continuó sin verificación facial");
    await rostro("#btn-reg-facial"); await enviar("#form-reg-identidad");
    exigir(/declaración/.test(texto("#reg-identidad-mensaje")), "continuó sin la declaración");
    $("#reg-declaro").prop("checked", true); await enviar("#form-reg-identidad");
    exigir(!$("#form-otp").prop("hidden"), "no pidió el código OTP");
    llenar({ "otp-codigo": texto("#otp-valor") }); await enviar("#form-otp");
    exigir(CA.sesion.usuario(), "no activó la cuenta");
    var total = CA.bd.datos.usuarios.length;
    salir(); await espera(); CA.sesion.abrir("registro"); $("#reg-terminos").prop("checked", true);
    llenar($.extend({}, datos, { "reg-correo": "otra@example.com" })); await enviar("#form-registro");
    exigir(/ya tiene una cuenta/.test(texto("#reg-mensaje")) && CA.bd.datos.usuarios.length === total, "permitió duplicar el DNI");
    llenar($.extend({}, datos, { "reg-dni": "33333333", "reg-digito": "9" })); await enviar("#form-registro");
    exigir(/no coinciden/.test(texto("#reg-mensaje")) && /Intentos restantes/.test(texto("#reg-mensaje")), "aceptó datos que no coinciden");
    llenar({ "reg-dni": "44444444", "reg-digito": "4", "reg-emision": "2022-11-03", "reg-nacimiento": "2012-05-20", "reg-correo": "menor@example.com" }); await enviar("#form-registro");
    exigir(/al menos 18 años/.test(texto("#reg-mensaje")), "registró a un menor de edad");
    llenar({ "reg-dni": "33333333", "reg-digito": "9" });
    window.localStorage.removeItem("ciudadanoActivo.limites");
    for (var k = 0; k < 3; k++) { await enviar("#form-registro"); }
    exigir(/Tres intentos fallidos/.test(texto("#reg-mensaje")), "no avisó el bloqueo al tercer intento");
    llenar({ "reg-digito": "3", "reg-emision": "2019-08-22", "reg-nacimiento": "1990-11-03" }); await enviar("#form-registro");
    exigir(/bloquead/i.test(texto("#reg-mensaje")) && $("#form-reg-identidad").prop("hidden"), "no bloqueó el registro tras 3 intentos");
    window.localStorage.removeItem("ciudadanoActivo.limites");
  });

  caso("HU-002", "Inicio de sesión y bloqueo tras 5 intentos", async function () {
    salir(); await espera(); await ciudadano();
    exigir(window.location.hash.indexOf("#/panel") === 0, "no fue al panel");
    salir(); await espera(); CA.sesion.abrir("ingreso");
    for (var i = 0; i < 5; i++) { llenar({ "ingreso-dni": "11111111", "ingreso-clave": "Mala1234" }); await enviar("#form-ingreso"); }
    llenar({ "ingreso-clave": "Demo1234" }); await enviar("#form-ingreso");
    exigir(/bloqueado/i.test(texto("#ingreso-mensaje")) && !CA.sesion.usuario(), "no bloqueó el acceso");
    CA.bd.datos.usuarios[0].bloqueadoHasta = 0; CA.bd.guardar();
    salir(); await espera(); CA.sesion.abrir("ingreso");
    for (var j = 0; j < 5; j++) { llenar({ "ingreso-dni": "99999999", "ingreso-clave": "Mala1234" }); await enviarLento("#form-ingreso"); }
    llenar({ "ingreso-clave": "Otra1234" }); await enviarLento("#form-ingreso");
    exigir(/bloqueado/i.test(texto("#ingreso-mensaje")), "no bloqueó los intentos sobre una cuenta inexistente");
  });

  caso("HU-003", "Acreditación de líder y rechazo de formato", async function () {
    await ciudadano(); await ir("#/panel/liderazgo");
    archivo("#lider-archivo", "virus.exe", 100, "application/octet-stream");
    exigir(/Solo se permiten archivos en formato PDF, PNG o JPG/.test(texto("#lider-archivo-error")), "no rechazó el .exe");
    llenar({ "lider-organizacion": "Junta de prueba" });
    archivo("#lider-archivo", "acta.pdf", 2000, "application/pdf");
    await enviar("#form-lider");
    exigir(/En revisión/.test(texto("#contenido-panel")) && /48 horas/.test(texto("#contenido-panel")), "no quedó en revisión");
  });

  caso("HU-004", "Acceso institucional 2FA y rechazo de correo comercial", async function () {
    salir(); await espera(); CA.sesion.abrir("autoridad");
    llenar({ "aut-correo": "alguien@gmail.com" }); $("#btn-2fa").trigger("click"); await espera();
    exigir(/gob\.pe/.test(texto("#aut-correo-error")), "no rechazó gmail");
    salir(); await espera(); CA.sesion.abrir("autoridad");
    llenar({ "aut-correo": "alcaldia@surco.gob.pe", "aut-clave": "Demo1234", "aut-codigo": "123456" }); await enviar("#form-autoridad");
    exigir(/Solicita un código/.test(texto("#aut-codigo-error")), "no pidió generar un código antes");
    $("#btn-2fa").trigger("click"); await espera();
    llenar({ "aut-codigo": texto("#aut-valor") === "000000" ? "111111" : "000000" }); await enviar("#form-autoridad");
    exigir(/El código 2FA ingresado es incorrecto/.test(texto("#aut-codigo-error")) && !CA.sesion.autoridad(), "no avisó que el código era incorrecto");
    salir(); await espera(); CA.sesion.abrir("autoridad");
    llenar({ "aut-correo": "alcaldia@surco.gob.pe", "aut-clave": "Demo1234" }); $("#btn-2fa").trigger("click"); await espera();
    llenar({ "aut-codigo": texto("#aut-valor") }); await enviar("#form-autoridad");
    exigir(!$("#form-identidad").prop("hidden") && !CA.sesion.autoridad(), "no pidió la verificación de identidad");
    llenar({ "aut-dni": "10203040", "aut-nacimiento": "1974-06-18" }); await enviar("#form-identidad");
    exigir(/Completa la verificación facial/.test(texto("#identidad-mensaje")) && !CA.sesion.autoridad(), "dejó entrar sin verificación facial");
    await rostro("#btn-facial"); $("#btn-video").trigger("click"); await espera(800);
    llenar({ "aut-dni": "99999999" }); await enviar("#form-identidad");
    exigir(/no coinciden/.test(texto("#identidad-mensaje")) && !CA.sesion.autoridad(), "aceptó datos personales ajenos");
    await autoridad("alcaldia@surco.gob.pe");
    exigir(/Panel de autoridad/.test(texto("#titulo-panel")), "no abrió el panel");
  });

  caso("HU-005", "Preferencias en cascada y distrito obligatorio", async function () {
    await ciudadano(); await ir("#/panel/preferencias");
    llenar({ "pref-dep": "" }); await enviar("#form-preferencias");
    exigir(/Selecciona tu distrito/.test(texto("#pref-dist-error")), "no exigió el distrito");
    llenar({ "pref-dep": "Lima" }); llenar({ "pref-prov": "Lima" }); llenar({ "pref-dist": "Miraflores" });
    $("input[name='tema']").prop("checked", false); $("input[name='tema'][value='Salud']").prop("checked", true);
    await enviar("#form-preferencias");
    await ir("#/iniciativas");
    exigir(visibles()[0] === "ORD-0087", "no priorizó el distrito: " + visibles()[0]);
    CA.sesion.usuario().distrito = "Santiago de Surco"; CA.sesion.usuario().departamento = "Lima"; CA.sesion.usuario().provincia = "Lima"; CA.bd.guardar();
  });

  caso("HU-007", "Consentimiento obligatorio antes de participar", async function () {
    await ciudadano(); CA.sesion.usuario().consentimiento = null;
    await detalle("ORD-0142");
    $("#modal-detalle input[value='Respaldo']").prop("checked", true); await enviar("#form-postura");
    exigir(!$("#modal-consentimiento").prop("hidden"), "no pidió consentimiento");
    await enviar("#form-consentimiento");
    exigir(/Marca la casilla/.test(texto("#acepto-ley-error")), "aceptó sin marcar");
    $("#acepto-ley").prop("checked", true); await enviar("#form-consentimiento");
    var u = CA.sesion.usuario();
    exigir(u.consentimiento && u.consentimiento.fecha, "no registró fecha");
    var p = CA.bd.datos.posturas.filter(function (x) { return x.seudonimo === u.seudonimo; })[0];
    exigir(p && !("dni" in p), "la postura no quedó seudonimizada");
    await ir("#/panel/privacidad");
    var n = await sinDescargar(async function () { $("#btn-constancia").trigger("click"); });
    exigir(n.length === 1, "no descargó la constancia");
  });

  caso("HU-008", "Cierre manual y expiración por inactividad", async function () {
    await ciudadano(); await ir("#/panel");
    $("#btn-salir").trigger("click"); await espera(150);
    exigir(!CA.sesion.usuario() && window.location.hash === "#/inicio", "no cerró la sesión");
    await ir("#/panel");
    exigir($("#vista-panel").prop("hidden") && !$.trim(texto("#contenido-panel")), "mostró datos privados sin sesión");
    salir(); await ciudadano();
    var antes = CA.config.minutosInactividad; CA.config.minutosInactividad = 0.002;
    await espera(300); $("#btn-contraste")[0].click(); await espera(150);
    CA.config.minutosInactividad = antes;
    exigir(!CA.sesion.usuario() && /expiró por seguridad/.test(texto("#cuerpo-mensaje")), "no expiró la sesión");
    salir();
  });

  caso("HU-009", "Búsqueda por palabra, código y sin resultados", async function () {
    salir(); await ir("#/iniciativas"); $("#btn-limpiar-filtros").trigger("click");
    llenar({ "buscar-texto": "tra" });
    exigir($("#sugerencias li").length > 0, "no sugirió desde el tercer carácter");
    llenar({ "buscar-texto": "transporte" }); await enviar("#form-buscar");
    exigir(visibles().indexOf("PL-04521") === 0, "relevancia incorrecta: " + visibles());
    llenar({ "buscar-texto": "PL-99999" }); await enviar("#form-buscar");
    exigir(!$("#sin-iniciativas").prop("hidden") && /No se encontraron iniciativas/.test(texto("#sin-iniciativas")), "sin mensaje de vacío");
    $("#btn-limpiar-filtros").trigger("click");
  });

  caso("HU-010", "Filtro geográfico en cascada", async function () {
    await ir("#/iniciativas");
    llenar({ "filtro-departamento": "Lima" }); llenar({ "filtro-provincia": "Lima" }); llenar({ "filtro-distrito": "San Miguel" });
    var v = visibles();
    exigir(v.indexOf("ORD-0201") !== -1 && v.indexOf("ORD-0142") === -1, "filtro incorrecto: " + v);
    exigir($("#filtro-departamento option").length === 2 && $("#filtro-departamento option:last").val() === "Lima", "hay regiones distintas de Lima");
    llenar({ "filtro-departamento": "" });
    exigir($("#filtro-distrito").val() === "" && $("#filtro-provincia option").length === 1, "no reinició los niveles");
    $("#btn-limpiar-filtros").trigger("click");
  });

  caso("HU-011", "Chips de tema y retiro con un clic", async function () {
    await ir("#/iniciativas");
    $("#chips-tema [data-tema='Seguridad Ciudadana']").trigger("click");
    var v = visibles();
    exigir(v.indexOf("ORD-0142") !== -1 && v.every(function (id) { return CA.bd.iniciativa(id).tema === "Seguridad Ciudadana"; }), "no filtró por tema: " + v);
    $("#filtros-activos [data-quitar='tema']").trigger("click");
    exigir(visibles().length >= 7, "no restableció el catálogo");
  });

  caso("HU-012", "Activar y desactivar alertas", async function () {
    await ciudadano(); await ir("#/panel/alertas");
    $("#alerta-correo").prop("checked", true); $("#alerta-distrito").prop("checked", true); llenar({ "alerta-frecuencia": "semanal" });
    await enviar("#form-alertas");
    exigir(CA.sesion.usuario().alertas.frecuencia === "semanal" && /Resumen semanal/.test(texto("#contenido-panel")) && /#\/iniciativas\//.test(texto("#contenido-panel")), "no activó la alerta con enlace");
    $("#alerta-correo").prop("checked", false); await enviar("#form-alertas");
    exigir(CA.sesion.usuario().alertas.correo === false && CA.sesion.usuario().alertas.distrito, "no desactivó solo los correos");
  });

  caso("HU-013", "Orden por participación y cierre próximo", async function () {
    await ir("#/iniciativas"); llenar({ "orden-iniciativas": "participacion" });
    var n = visibles().map(function (id) { return CA.bd.resultados(id).participantes; });
    exigir(n.every(function (x, i) { return !i || n[i - 1] >= x; }), "orden incorrecto " + n);
    llenar({ "orden-iniciativas": "cierre" });
    exigir(visibles()[0] === "PL-04521" && /Cierra en 2 días|Cierra en 3 días/.test($("#lista-iniciativas .etiqueta--urgente").text()), "sin indicador de urgencia");
    llenar({ "orden-iniciativas": "recientes" });
  });

  caso("HU-017", "Ficha en tres bloques y salto al texto", async function () {
    await detalle("ORD-0142", "resumen");
    var t = texto("#panel-detalle");
    exigir(/¿Qué propone\?/.test(t) && /¿A quién afecta\?/.test(t) && /impacto o costo/.test(t), "faltan bloques");
    $("#panel-detalle [data-pestana='texto']").trigger("click"); await espera();
    exigir($("#panel-detalle .acordeon").length === 1, "no llevó al texto normativo");
    exigir(CA.bd.datos.iniciativas.every(function (i) { return [i.ficha.propone, i.ficha.afecta, i.ficha.costo].every(function (b) { return b.split(/\s+/).length <= 120; }); }), "bloque de más de 120 palabras");
  });

  caso("HU-018", "Comparativo simétrico e independiente", async function () {
    await detalle("ORD-0142", "comparativo");
    exigir($(".tabla-comparativa tbody th[scope='row']").filter(function () { return /^A/.test(this.textContent); }).length === $(".tabla-comparativa tbody th[scope='row']").filter(function () { return /^R/.test(this.textContent); }).length && /Evidencia/.test(texto(".tabla-comparativa")), "sin simetría o sin nivel de evidencia");
    exigir(/equipo editorial cívico independiente/.test(texto("#panel-detalle")) && $("#btn-sesgo").length === 1, "falta sello o reporte");
    await autoridad("alcaldia@surco.gob.pe"); await ir("#/panel/resumen");
    $("[data-editar-comparativo]").first().trigger("click"); await espera();
    exigir(/Edición bloqueada/.test(texto("#titulo-mensaje")), "permitió editar");
    salir();
  });

  caso("HU-019", "Artículos colapsables", async function () {
    await detalle("ORD-0142", "texto");
    var b = $("[data-articulo='3']");
    b.trigger("click"); exigir(!$("#art-3").prop("hidden") && b.attr("aria-expanded") === "true", "no expandió");
    b.trigger("click"); exigir($("#art-3").prop("hidden"), "no contrajo");
    exigir(/comentarios/.test(b.text()), "sin conteo");
  });

  caso("HU-021", "Descarga del PDF y archivo no disponible", async function () {
    await detalle("ORD-0142"); await espera(300);
    exigir(/MB/.test(texto("#peso-pdf")), "no indicó el peso");
    var n = await sinDescargar(async function () { $("#btn-pdf").trigger("click"); });
    exigir(n.indexOf("ORD-0142.pdf") !== -1, "no descargó");
    await detalle("ORD-0055"); $("#btn-pdf").trigger("click"); await espera(500);
    exigir(/no está disponible/.test(texto("#pdf-mensaje")), "sin aviso de error");
  });

  caso("HU-024", "Línea de tiempo por etapa", async function () {
    await detalle("ORD-0142");
    exigir(/En consulta/.test(texto(".linea-tiempo .es-actual")) && /Del .* al /.test(texto(".linea-tiempo .es-actual")), "etapa o fechas");
    await detalle("PL-02876");
    exigir(/Con respuesta oficial/.test(texto(".linea-tiempo .es-actual")), "no marcó la respuesta");
  });

  caso("HU-025", "Postura única y modificable", async function () {
    await conConsentimiento(); await detalle("ORD-0142");
    CA.bd.datos.posturas = CA.bd.datos.posturas.filter(function (p) { return !(p.iniciativaId === "ORD-0142" && p.seudonimo === CA.sesion.usuario().seudonimo); });
    var base = CA.bd.resultados("ORD-0142").participantes;
    $("#modal-detalle input[value='Observo']").prop("checked", true); await enviar("#form-postura");
    exigir(CA.bd.resultados("ORD-0142").participantes === base + 1, "no sumó");
    $("#modal-detalle input[value='Respaldo']").prop("checked", true); await enviar("#form-postura");
    exigir(CA.bd.resultados("ORD-0142").participantes === base + 1 && /Respaldo/.test(texto("#postura-estado")), "duplicó el conteo");
    exigir($("#modal-detalle input[name='postura']").length === 3 && /no vinculante/.test(texto("#form-postura")), "opciones o aviso");
  });

  async function comentar(t) {
    llenar({ "com-articulo": "2", "com-postura": "Observo", "com-texto": t }); await enviar("#form-comentario");
  }
  caso("HU-026", "Comentario por artículo y mínimo de 20 caracteres", async function () {
    await conConsentimiento(); CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
    await detalle("ORD-0142", "debate");
    await comentar("No me gusta");
    exigir(/al menos 20/.test(texto("#com-texto-error")), "aceptó un texto breve");
    await comentar("Propongo que el padrón de parques se publique y se actualice cada trimestre.");
    var c = CA.bd.datos.comentarios.slice(-1)[0];
    exigir(c.articulo === 2 && c.alias === CA.sesion.usuario().alias, "no quedó bajo el artículo 2 con alias");
  });

  caso("HU-029", "Bloqueo de ofensas y crítica respetuosa", async function () {
    await conConsentimiento(); CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
    await detalle("ORD-0142", "debate");
    var n = CA.bd.datos.comentarios.length;
    await comentar("Quien redactó esto es un idiota y no sirve para nada.");
    exigir(CA.bd.datos.comentarios.length === n && /ofensivas/.test(texto("#com-mensaje")), "no bloqueó");
    exigir(!JSON.stringify(CA.bd.datos.auditoria).includes("idiota"), "la auditoría guardó el texto");
    await comentar("No estoy de acuerdo: el plazo es insuficiente para evaluar cada parque.");
    exigir(CA.bd.datos.comentarios.length === n + 1, "bloqueó una crítica respetuosa");
  });

  caso("HU-030", "Duplicados y máximo de 3 por minuto", async function () {
    await conConsentimiento(); CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
    await detalle("PL-04521", "debate");
    var a = "El reglamento debe definir con claridad los plazos para cada ruta.";
    await comentar(a); await comentar(a);
    exigir(/aporte idéntico/.test(texto("#com-mensaje")), "aceptó duplicado");
    await comentar("Segundo aporte distinto sobre la fiscalización anual del servicio.");
    await comentar("Tercer aporte distinto sobre la señalización accesible en paraderos.");
    await comentar("Cuarto aporte distinto sobre el financiamiento de las unidades.");
    exigir(/máximo de 3/.test(texto("#com-mensaje")) && /Espera \d+ s/.test(texto("#btn-publicar")), "sin temporizador");
    await comentar("Visiten www.oferta-exclusiva.com para ganar premios hoy mismo.");
    exigir(/publicidad/.test(texto("#com-mensaje")), "no detectó publicidad");
    CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
  });

  caso("HU-032", "Totales agregados y k-anonimato", async function () {
    await detalle("PL-04521", "resultados");
    var t = texto("#panel-detalle");
    exigir(/Santiago de Surco/.test(t) && /Muestra reservada/.test(t), "desglose incorrecto");
    exigir($("#panel-detalle tbody th").filter(function () { return /Lince/.test(this.textContent); }).length === 0, "detalló un distrito con menos de 30");
  });

  caso("HU-033", "Publicar propuesta y campos obligatorios", async function () {
    await conConsentimiento(); await ir("#/muro");
    $("#btn-abrir-propuesta").trigger("click");
    llenar({ "prop-titulo": "Rampas en el mercado", "prop-problema": "El mercado no tiene acceso.", "prop-solucion": "", "prop-categoria": "Transporte", "prop-distrito": "Santiago de Surco" });
    var n = CA.bd.datos.propuestas.length;
    await enviar("#form-propuesta");
    exigir(CA.bd.datos.propuestas.length === n && /Propuesta de solución/.test(texto("#prop-solucion-error")), "publicó incompleta");
    llenar({ "prop-solucion": "Construir dos rampas." }); await enviar("#form-propuesta");
    var p = CA.bd.datos.propuestas.slice(-1)[0];
    exigir(CA.bd.datos.propuestas.length === n + 1 && p.estado === "Reuniendo apoyos" && p.meta === 2000, "estado o umbral");
    $("[data-eliminar='" + p.id + "']").trigger("click"); await espera();
    $("#cuerpo-mensaje [data-confirmar-eliminar]").trigger("click"); await espera();
    exigir(CA.bd.datos.propuestas.length === n && !CA.bd.propuesta(p.id), "no eliminó la propuesta propia");
    exigir($("[data-eliminar]").length === 0, "ofrece eliminar propuestas ajenas");
  });

  caso("HU-034", "Adhesión única", async function () {
    await conConsentimiento(); await ir("#/muro");
    var antes = CA.bd.propuesta("PV-003").apoyos;
    exigir($("#lista-propuestas [data-apoyar]").length === 0 && /Ver propuesta/.test(texto("#PV-003")), "la lista permite apoyar sin abrir la propuesta");
    await ir("#/muro/PV-003");
    exigir(!$("#modal-propuesta").prop("hidden") && /El problema/.test(texto("#contenido-propuesta")), "no abrió el detalle de la propuesta");
    $("#modal-propuesta [data-apoyar='PV-003']").trigger("click"); await espera();
    exigir(/Antes de apoyar/.test(texto("#titulo-mensaje")) && /una sola vez/.test(texto("#cuerpo-mensaje")) && CA.bd.propuesta("PV-003").apoyos === antes, "no mostró el aviso previo o apoyó sin confirmar");
    $("[data-confirmar-apoyo='PV-003']").trigger("click"); await espera(200);
    exigir(CA.bd.propuesta("PV-003").apoyos === antes + 1, "no sumó");
    exigir(/Ya apoyaste/.test(texto("#contenido-propuesta")) && $("#modal-propuesta [data-apoyar]").length === 0, "permite doble apoyo");
    salir(); await ir("#/muro/PV-001"); $("#modal-propuesta [data-apoyar='PV-001']").trigger("click"); await espera();
    exigir(!$("#modal-acceso").prop("hidden"), "permitió apoyar sin sesión");
    salir();
  });

  caso("HU-035", "Barra de progreso y meta alcanzada", async function () {
    await CA.bd.restablecer(); salir(); await conConsentimiento(); await ir("#/muro");
    exigir(/375 de 500 apoyos/.test(texto("#PV-001")) && /75 %/.test(texto("#PV-001")) && /Quedan \d+ días/.test(texto("#PV-001")), "cifra, porcentaje o días");
    CA.sesion.usuario().distrito = "Barranco"; CA.bd.guardar(); CA.muro.pintar();
    await ir("#/muro/PV-002");
    $("#modal-propuesta [data-apoyar='PV-002']").trigger("click"); await espera();
    $("[data-confirmar-apoyo='PV-002']").trigger("click"); await espera(200);
    CA.sesion.usuario().distrito = "Santiago de Surco"; CA.bd.guardar();
    exigir(CA.bd.propuesta("PV-002").estado === "Meta alcanzada – Pendiente de respuesta", "no cambió el estado");
    await autoridad("alcaldia@surco.gob.pe"); await ir("#/panel/resumen");
    var bandeja = texto("#contenido-panel");
    exigir(/Poda y reposición de árboles/.test(bandeja), "no llegó a la bandeja de su distrito");
    exigir(!/Recuperar el área verde|Campaña de vacunación|Horario extendido/.test(bandeja), "mostró propuestas de otros distritos");
    salir();
  });

  caso("HU-037", "Evidencias con vista previa y límite de 5 MB", async function () {
    await conConsentimiento(); await ir("#/muro");
    $("#btn-abrir-propuesta").trigger("click");
    archivo("#prop-pdf", "plano.pdf", 12 * 1048576, "application/pdf");
    exigir(/El archivo supera el límite máximo de 5 MB/.test(texto("#prop-pdf-error")), "no rechazó 12 MB");
    var lienzo = document.createElement("canvas"); lienzo.width = lienzo.height = 40;
    var blob = await new Promise(function (r) { lienzo.toBlob(r, "image/jpeg"); });
    var dt = new DataTransfer(); dt.items.add(new File([blob], "foto.jpg", { type: "image/jpeg" }));
    $("#prop-imagenes")[0].files = dt.files; $("#prop-imagenes").trigger("change"); await espera(400);
    exigir($("#miniaturas img").length === 1 && $("#miniaturas input[data-alt]").length === 1, "sin miniatura o texto alternativo");
    $("#btn-cancelar-propuesta").trigger("click");
  });

  caso("HU-041", "Publicar borrador y plazo mínimo", async function () {
    await autoridad("alcaldia@surco.gob.pe"); await ir("#/panel/publicar");
    exigir(/^ORD-\d{4}$/.test($("#bor-codigo").val()), "el código sugerido no usa ORD- en la alcaldía");
    function dia(n) { var d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
    llenar({ "bor-titulo": "Horario de recojo de residuos", "bor-codigo": "ORD-0300", "bor-tema": "Ambiente", "bor-ambito": "Santiago de Surco", "bor-cierre": dia(2), "bor-propone": "Fijar horarios.", "bor-afecta": "A los vecinos.", "bor-costo": "Sin costo adicional." });
    archivo("#bor-pdf", "articulado.pdf", 1000, "application/pdf");
    await enviar("#form-borrador");
    exigir(/5 días hábiles/.test(texto("#bor-cierre-error")), "no validó el plazo");
    llenar({ "bor-cierre": dia(15) }); await enviar("#form-borrador");
    exigir(CA.bd.datos.borradores.length === 1 && /revisión editorial/i.test(texto("#contenido-panel")), "no pasó a revisión editorial");
    exigir(!CA.bd.iniciativa("ORD-0300"), "se publicó antes de la validación");
    $("[data-validar='ORD-0300']").trigger("click"); await espera();
    exigir(CA.bd.iniciativa("ORD-0300") && CA.iniciativas.enConsulta(CA.bd.iniciativa("ORD-0300")), "no abrió la consulta");
    await autoridad("despacho@congreso.gob.pe"); await ir("#/panel/publicar");
    exigir(/^PL-\d{5}$/.test($("#bor-codigo").val()), "el código sugerido no usa PL- en el despacho del Congreso");
    llenar({ "bor-codigo": "ORD-0999" }); await enviar("#form-borrador");
    exigir(/prefijo PL-/.test(texto("#bor-codigo-error")), "aceptó ORD- en un despacho legislativo");
    await ir("#/panel/resumen");
    exigir($("#contenido-panel .fila-accion").length === 0 && /son distritales/.test(texto("#contenido-panel")), "el despacho del Congreso ve propuestas distritales");
  });

  caso("HU-042", "Métricas por artículo con anonimato", async function () {
    await autoridad("alcaldia@surco.gob.pe"); await ir("#/panel/metricas");
    llenar({ "metrica-iniciativa": "ORD-0142" }); await espera();
    var t = texto("#contenido-panel");
    exigir(/Participantes verificados/.test(t) && /Artículo 1/.test(t), "faltan métricas");
    var suma = 0; $("#tabla-aportes tbody tr:not(.total)").each(function () { suma += Number($(this).find("td").eq(0).text()); });
    exigir(suma === CA.bd.resultados("ORD-0142").participantes && /Postura general/.test(t), "el desglose por artículo no suma el total de participantes: " + suma);
  });

  caso("HU-045", "Respuesta oficial con sustento", async function () {
    await conConsentimiento(); CA.sesion.usuario().siguiendo = ["ORD-0201"]; CA.bd.guardar();
    await autoridad("alcaldia@surco.gob.pe"); await ir("#/panel/resumen");
    $("#contenido-panel a[href='#/panel/responder/ORD-0201']").get(0).click(); await espera(250);
    exigir(window.location.hash === "#/panel/responder/ORD-0201" && $("#res-iniciativa").val() === "ORD-0201", "la bandeja no abrió Responder con el expediente");
    exigir($("#res-aportes .aporte").length > 0, "no mostró los comentarios recibidos");
    $("#res-aportes [data-citar='acogidos']").first().trigger("click");
    exigir(/«.+» — /.test($("#res-acogidos").val()), "no citó el aporte");
    $("#res-acogidos").val("");
    llenar({ "res-resumen": "Se aprueba con ajustes.", "res-acogidos": "Obra por tramos.", "res-noacogidos": "" });
    await enviar("#form-respuesta");
    exigir(/Explica por qué/.test(texto("#res-noacogidos-error")), "aceptó sin sustento");
    llenar({ "res-noacogidos": "No se retira la ciclovía porque el estudio vial la recomienda." }); await enviar("#form-respuesta");
    var i = CA.bd.iniciativa("ORD-0201");
    exigir(i.respuesta && CA.iniciativas.estado(i).texto === "Con respuesta oficial", "no cambió el estado");
    await detalle("ORD-0201");
    exigir(/Respuesta Oficial de la Autoridad/.test(texto("#respuesta-oficial")), "sin sello");
    await autoridad("alcaldia@surco.gob.pe"); await ir("#/panel/responder/PV-009");
    exigir($("#res-iniciativa").val() === "PV-009" && $("#res-aportes .aporte").length > 0, "no ofreció la propuesta con meta alcanzada");
    llenar({ "res-resumen": "Se programa la poda.", "res-acogidos": "Cronograma por cuadras.", "res-noacogidos": "La reposición total se evaluará con el presupuesto del próximo año." });
    await enviar("#form-respuesta");
    var pv = CA.bd.propuesta("PV-009");
    exigir(pv.respuesta && pv.estado === CA.muro.RESPONDIDA, "no registró la respuesta de la propuesta");
    await ir("#/muro");
    exigir(/Respuesta oficial de la autoridad/.test(texto("#PV-009")), "la propuesta no muestra la respuesta");
  });

  caso("HU-046", "Notificación y acceso directo", async function () {
    salir(); await ciudadano(); await ir("#/inicio");
    var a = $("#lista-campana a").filter(function () { return /La autoridad publicó una respuesta oficial/.test(this.textContent); });
    exigir(a.length > 0 && !$("#contador-notificaciones").prop("hidden"), "sin notificación");
    await ir(a.first().attr("href")); await espera(250);
    exigir(!$("#modal-detalle").prop("hidden") && document.activeElement.id === "respuesta-oficial", "no fue al pronunciamiento");
    salir();
  });


  caso("HU-010", "Al menos 3 iniciativas por distrito, origen visible y tema «Todos»", async function () {
    await ir("#/iniciativas");
    var por = {};
    CA.bd.datos.iniciativas.forEach(function (i) { if (i.distrito) { por[i.distrito] = (por[i.distrito] || 0) + 1; } });
    var malos = CA.ubigeo.Lima.Lima.filter(function (d) { return !(por[d] >= 3); });
    exigir(!malos.length, "distritos con menos de 3 iniciativas: " + malos.join(", "));
    exigir($("#lista-iniciativas .iniciativa").length === $("#lista-iniciativas .lugar").length && /Santiago de Surco|Nacional/.test(texto("#lista-iniciativas .lugar")), "hay tarjetas sin lugar visible");
    exigir($("#chips-tema [data-tema-todos]").attr("aria-pressed") === "true", "«Todos» no está activo al inicio");
    var total = $("#lista-iniciativas .iniciativa").length;
    $("#chips-tema [data-tema='Salud']").trigger("click");
    exigir($("#lista-iniciativas .iniciativa").length < total && $("#chips-tema [data-tema-todos]").attr("aria-pressed") === "false", "el tema no filtró");
    $("#chips-tema [data-tema-todos]").trigger("click");
    exigir($("#lista-iniciativas .iniciativa").length === total, "«Todos» no quitó el filtro");
  });

  caso("HU-025", "Solo los vecinos del distrito votan, comentan y apoyan", async function () {
    await conConsentimiento(); var u = CA.sesion.usuario(); u.distrito = "Santiago de Surco"; CA.bd.guardar();
    await detalle("ORD-0087");
    exigir($("#form-postura").length === 0 && /Solo sus vecinos/.test(texto("#modal-detalle")), "dejó votar a un vecino de otro distrito");
    await detalle("ORD-0087", "debate");
    exigir($("#form-comentario").length === 1 && $("#com-postura").length === 0 && /no suma a los votos/.test(texto("#panel-detalle")), "el debate de otro distrito no ofrece solo observaciones");
    CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
    var votos = CA.bd.resultados("ORD-0087").participantes, filasAntes = JSON.stringify(CA.bd.aportes("ORD-0087").filas.map(function (f) { return f.valores; }));
    llenar({ "com-articulo": "G", "com-texto": "Desde Surco usamos ese malecón; sugiero revisar también el costo de mantenimiento." }); await enviar("#form-comentario");
    var obs = CA.bd.datos.comentarios.slice(-1)[0];
    exigir(obs.externo && obs.distrito === "Santiago de Surco" && /Observación · otro distrito/.test(texto("#panel-detalle .comentarios")), "la observación no quedó marcada como de otro distrito");
    exigir(CA.bd.resultados("ORD-0087").participantes === votos && JSON.stringify(CA.bd.aportes("ORD-0087").filas.map(function (f) { return f.valores; })) === filasAntes, "la observación alteró los resultados");
    await detalle("PL-04521");
    exigir($("#form-postura").length === 1, "no dejó votar una ley nacional");
    await ir("#/muro");
    await ir("#/muro/PV-001");
    exigir($("#modal-propuesta [data-apoyar]").length === 0 && /Solo los vecinos de San Isidro/.test(texto("#contenido-propuesta")), "apoyo a propuestas de otro distrito");
    await ir("#/muro/PV-003");
    exigir($("#modal-propuesta [data-apoyar='PV-003']").length === 1, "no deja apoyar en su propio distrito");
    var antes = CA.bd.propuesta("PV-001").apoyos; CA.muro.apoyar && CA.muro.apoyar("PV-001");
    exigir(CA.bd.propuesta("PV-001").apoyos === antes, "sumó un apoyo de otro distrito");
  });

  caso("HU-026", "Tras la postura se pregunta «¿Por qué?» y se publica en el debate", async function () {
    await conConsentimiento(); var u = CA.sesion.usuario(); u.distrito = "Santiago de Surco"; CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
    CA.bd.datos.posturas = CA.bd.datos.posturas.filter(function (p) { return !(p.iniciativaId === "PL-05102" && p.seudonimo === u.seudonimo); });
    await detalle("PL-05102");
    $("#modal-detalle input[value='Respaldo']").prop("checked", true); await enviar("#form-postura");
    exigir(/¿Por qué elegiste «Respaldo»\?/.test(texto("#titulo-porque")) && $("#com-postura").val() === "Respaldo", "no preguntó por qué");
    llenar({ "com-articulo": "G", "com-texto": "Porque reduce los residuos plásticos y ahorra dinero a las entidades públicas." }); await enviar("#form-comentario");
    var c = CA.bd.datos.comentarios.slice(-1)[0];
    exigir(c.articulo === 0 && c.postura === "Respaldo" && c.distrito === "Santiago de Surco" && $("#titulo-porque").length === 0, "el fundamento no quedó en el debate general");
    exigir(/General/.test(texto(".comentarios")), "el comentario general no se muestra");
  });

  caso("HU-033", "Una propuesta por semana y solo para el distrito propio", async function () {
    await conConsentimiento(); var u = CA.sesion.usuario(); u.distrito = "Santiago de Surco";
    CA.bd.datos.propuestas = CA.bd.datos.propuestas.filter(function (p) { return p.autorSeudonimo !== u.seudonimo; }); CA.bd.guardar();
    await ir("#/muro"); $("#btn-abrir-propuesta").trigger("click");
    llenar({ "prop-titulo": "Veredas libres", "prop-problema": "Las veredas están bloqueadas.", "prop-solucion": "Retirar los obstáculos.", "prop-categoria": "Transporte", "prop-distrito": "Miraflores" });
    await enviar("#form-propuesta");
    exigir(/Solo puedes proponer para tu distrito/.test(texto("#prop-distrito-error")), "aceptó una propuesta para otro distrito");
    llenar({ "prop-distrito": "Santiago de Surco" }); await enviar("#form-propuesta");
    var n = CA.bd.datos.propuestas.length;
    exigir(CA.bd.datos.propuestas.some(function (p) { return p.autorSeudonimo === u.seudonimo; }), "no publicó la primera propuesta");
    $("#btn-abrir-propuesta").trigger("click");
    llenar({ "prop-titulo": "Segunda propuesta", "prop-problema": "Otro problema distinto.", "prop-solucion": "Otra solución distinta.", "prop-categoria": "Ambiente", "prop-distrito": "Santiago de Surco" });
    await enviar("#form-propuesta");
    exigir(CA.bd.datos.propuestas.length === n && /una cada 7 días/.test(texto("#cuerpo-mensaje")), "no limitó a una propuesta por semana");
    CA.bd.datos.propuestas = CA.bd.datos.propuestas.filter(function (p) { return p.autorSeudonimo !== u.seudonimo; }); CA.bd.guardar();
  });

  caso("HU-005", "Perfil con foto genérica, resumen y distrito junto a los aportes", async function () {
    await conConsentimiento(); var u = CA.sesion.usuario(); u.distrito = "Santiago de Surco"; CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
    await ir("#/panel/perfil");
    exigir($("#perfil-vista .avatar--silueta").length === 1, "no muestra la silueta de «sin foto»");
    llenar({ "perfil-categoria": "Estudiante", "perfil-detalle": "Ingeniería de Sistemas", "perfil-resumen": "Vivo en el distrito desde hace diez años." });
    $("#perfil-publico").prop("checked", true); await enviar("#form-perfil");
    exigir(u.perfil && u.perfil.publico && u.perfil.ocupacion === "Estudiante · Ingeniería de Sistemas", "no guardó el perfil");
    await detalle("ORD-0142", "debate");
    await comentar("Propongo que cada parque tenga un cartel con el responsable de su mantenimiento.");
    var t = texto("#panel-detalle .comentarios");
    exigir(/Estudiante · Ingeniería de Sistemas/.test(t) && /Vecino de Santiago de Surco/.test(t), "el aporte no muestra ocupación y distrito");
    u.perfil.publico = false; CA.bd.guardar();
    await detalle("ORD-0142", "debate");
    exigir(!/Estudiante · Ingeniería de Sistemas/.test(texto("#panel-detalle .comentarios")), "mostró el perfil sin autorización");
    u.perfil = null; CA.bd.guardar();
  });

  caso("HU-005", "El distrito de residencia solo se cambia una vez al mes", async function () {
    await conConsentimiento(); var u = CA.sesion.usuario(); u.distrito = "Santiago de Surco"; u.distritoCambiado = null; CA.bd.guardar();
    await ir("#/panel/preferencias");
    llenar({ "pref-dep": "Lima" }); llenar({ "pref-prov": "Lima" }); llenar({ "pref-dist": "Miraflores" }); await enviar("#form-preferencias");
    exigir(u.distrito === "Miraflores", "no permitió el primer cambio");
    await ir("#/panel/preferencias");
    llenar({ "pref-dep": "Lima" }); llenar({ "pref-prov": "Lima" }); llenar({ "pref-dist": "Barranco" }); await enviar("#form-preferencias");
    exigir(u.distrito === "Miraflores" && /Cambiaste de distrito hace poco/.test(texto("#pref-mensaje")), "permitió cambiar de distrito dos veces seguidas");
    u.distrito = "Santiago de Surco"; u.distritoCambiado = null; CA.bd.guardar();
  });

  caso("HU-030", "Texto de relleno rechazado y sin desbordar la pantalla", async function () {
    await conConsentimiento(); var u = CA.sesion.usuario(); u.distrito = "Santiago de Surco"; CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
    await detalle("ORD-0142", "debate");
    var relleno = new Array(12).join("sdfsdffffffffffff");
    var antes = CA.bd.datos.comentarios.length;
    await comentar(relleno);
    exigir(CA.bd.datos.comentarios.length === antes && /sin espacios/.test(texto("#com-mensaje")), "publicó texto de relleno");
    CA.bd.datos.comentarios.push({ id: "largo-1", iniciativaId: "ORD-0142", articulo: 1, postura: "Respaldo", alias: "Prueba Larga", autor: u.seudonimo, fecha: new Date().toISOString(), utiles: [], noUtiles: [], respuestas: [], texto: relleno, distrito: "Santiago de Surco" });
    await detalle("ORD-0142", "resumen"); await detalle("ORD-0142", "debate");
    $("#com-orden").val("recientes").trigger("change"); await espera();
    var caja = $("[data-eliminar-comentario='largo-1']").closest("li")[0];
    exigir(caja && caja.scrollWidth <= caja.clientWidth + 1, "el texto largo se sale de su caja");
    $("[data-eliminar-comentario='largo-1']").trigger("click"); await espera();
    $("[data-confirmar-borrado]").trigger("click"); await espera();
    exigir(!CA.bd.datos.comentarios.some(function (c) { return c.id === "largo-1"; }), "no eliminó tras confirmar");
  });

  caso("HU-007", "Términos obligatorios al primer ingreso y en el registro", async function () {
    salir(); await espera();
    window.localStorage.removeItem(CA.terminos.CLAVE); CA.terminos.abrir(); await espera();
    $(document).trigger($.Event("keydown", { key: "Escape" })); await espera();
    exigir(!$("#modal-terminos").prop("hidden") && $("#contenido")[0].inert, "se pudo saltar el aviso");
    await enviar("#form-terminos");
    exigir(!$("#modal-terminos").prop("hidden") && !CA.terminos.aceptados(), "entró sin marcar la casilla");
    $("#acepto-terminos").prop("checked", true); await enviar("#form-terminos");
    exigir($("#modal-terminos").prop("hidden") && !$("#contenido")[0].inert && CA.terminos.aceptados(), "no dio acceso al aceptar");
    CA.sesion.abrir("registro"); $("#reg-terminos").prop("checked", false); await enviar("#form-registro");
    exigir(/términos/.test(texto("#reg-terminos-error")), "registró sin aceptar los términos");
  });

  caso("HU-011", "Contacto con motivo, límite de texto y sin estirar", async function () {
    await ir("#/nosotros");
    $("#btn-otro-mensaje").trigger("click"); $("#form-contacto")[0].reset();
    await enviar("#form-contacto");
    exigir(/Elige un motivo/.test(texto("#contacto-motivo-error")), "envió sin motivo");
    llenar({ "contacto-motivo": "Sugerencia", "contacto-nombre": "Ana Prueba", "contacto-correo": "ana@example.com", "contacto-mensaje": "Muy corto" });
    await enviar("#form-contacto");
    exigir(/20 caracteres/.test(texto("#contacto-mensaje-error")), "aceptó un mensaje muy corto");
    exigir($("#contacto-mensaje").attr("maxlength") === "500" && $("#contacto-mensaje").css("resize") === "none", "el campo se puede estirar o no tiene límite");
    llenar({ "contacto-mensaje": "Sería útil poder filtrar las consultas por fecha de cierre." });
    await enviar("#form-contacto");
    exigir(!$("#contacto-listo").prop("hidden") && /Gracias, Ana/.test(texto("#resultado-contacto")), "no confirmó el envío");
    $("#btn-otro-mensaje").trigger("click");
  });

  caso("HU-001", "Fechas imposibles se rechazan en el registro", async function () {
    exigir(CA.validar.fecha("202222-01-01", "la fecha", "1900-01-01", CA.validar.hoy()) !== "", "aceptó un año de 6 dígitos");
    exigir(CA.validar.fecha("2021-02-30", "la fecha", "1900-01-01", CA.validar.hoy()) !== "", "aceptó un día inexistente");
    exigir(CA.validar.fecha("2099-01-01", "la fecha", "1900-01-01", CA.validar.hoy()) !== "", "aceptó una fecha futura");
    exigir(CA.validar.fecha("2020-03-15", "la fecha", "1900-01-01", CA.validar.hoy()) === "", "rechazó una fecha válida");
    salir(); await espera(); CA.sesion.abrir("registro");
    llenar({ "reg-emision": "2050-01-01", "reg-nacimiento": "1850-01-01" }); await enviar("#form-registro");
    exigir(/entre/.test(texto("#reg-emision-error")) && /entre/.test(texto("#reg-nacimiento-error")), "no marcó las fechas fuera de rango");
    salir();
  });

  caso("SEG-V03", "Datos alterados no ejecutan código y la CSP bloquea el código en línea", async function () {
    window.__seg = 0;
    var mala = "x' onerror='window.__seg=1";
    CA.bd.datos.comentarios.push({ id: "seg'1", iniciativaId: "ORD-0142", articulo: 1, postura: "<img src=x onerror=window.__seg=2>", alias: "Prueba", autor: "z", fecha: new Date().toISOString(), utiles: [], noUtiles: [], respuestas: [], texto: "prueba", distrito: "Santiago de Surco", fotos: [mala, "javascript:window.__seg=3"] });
    await detalle("ORD-0142", "debate");
    await espera(400);
    exigir(window.__seg === 0, "se ejecutó código desde un atributo: " + window.__seg);
    CA.bd.sanear();
    var c = CA.bd.datos.comentarios[CA.bd.datos.comentarios.length - 1];
    exigir(c.id === "seg1" && !c.fotos.length && c.postura === "Observo", "no se limpiaron los datos alterados");
    CA.bd.datos.comentarios.pop();
    $("body").append("<img id='seg-img' src='./no-existe.png' onerror='window.__seg=4'>");
    await espera(500); $("#seg-img").remove();
    exigir(window.__seg === 0, "la CSP no bloqueó el manejador en línea");
    exigir(CA.util.urlSegura("javascript:alert(1)") === "" && CA.util.urlSegura("data:text/html,x") === "" && CA.util.urlSegura("./assets/a.jpg") !== "", "filtro de direcciones incorrecto");
  });

  caso("SEG-V05", "La dirección de la página no cambia el plazo de inactividad", async function () {
    var antes = window.location.pathname + window.location.search + window.location.hash;
    salir(); await espera(); window.history.replaceState(null, "", "?inactividad=1#/inicio");
    try {
      await ciudadano(); await espera(1600); $("body").trigger("click"); document.body.click(); await espera();
      exigir(CA.sesion.usuario(), "el parámetro acortó o alteró la sesión");
    } finally { window.history.replaceState(null, "", antes); }
  });

  caso("SEG-V07", "Cada contraseña tiene su propia sal y las cuentas antiguas se actualizan", async function () {
    salir(); await espera();
    var u = CA.bd.datos.usuarios.filter(function (x) { return x.id === "u-demo"; })[0];
    exigir(/^[0-9a-f]{32}$/.test(u.sal || ""), "la cuenta no tiene sal propia");
    var otra = await CA.util.resumir("Demo1234", CA.util.nuevaSal());
    exigir(otra !== u.clave, "dos cuentas con la misma contraseña tendrían el mismo resumen");
    delete u.sal; u.clave = await CA.util.resumir("Demo1234");
    await ciudadano(); await espera(900);
    exigir(u.sal && u.clave === await CA.util.resumir("Demo1234", u.sal), "no actualizó la cuenta antigua");
  });

  caso("SEG-V08", "Se rechaza un archivo cuyo contenido no coincide con su extensión", async function () {
    var falso = new File(["esto no es un pdf"], "falso.pdf", { type: "application/pdf" });
    var bueno = new File(["%PDF-1.7 prueba"], "bueno.pdf", { type: "application/pdf" });
    exigir(/no corresponde/.test(await CA.validar.contenido(falso)), "aceptó un PDF falso");
    exigir(await CA.validar.contenido(bueno) === "", "rechazó un PDF válido");
    exigir(CA.moderador.esPublicidad("visita mitienda.pe ahora"), "no detectó un dominio .pe");
  });

  caso("HU-029", "Debates con varias personas en iniciativas y propuestas", async function () {
    var pocos = CA.bd.datos.iniciativas.filter(function (i) { return i.id !== "ORD-0300" && CA.bd.datos.comentarios.filter(function (c) { return c.iniciativaId === i.id; }).length < 3; });
    exigir(!pocos.length, "iniciativas con menos de 3 comentarios: " + pocos.slice(0, 5).map(function (i) { return i.id; }).join(", "));
    var muro = CA.bd.datos.propuestas.filter(function (p) { return /^PV-00\d$/.test(p.id) && !p.autorSeudonimo && (p.comentarios || []).length < 4; });
    exigir(!muro.length, "propuestas con menos de 4 comentarios");
    await conConsentimiento(); CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
    var u = CA.sesion.usuario(); u.distrito = "Santiago de Surco";
    CA.muro.detalle("PV-003"); await espera();
    exigir(/Responde a José/.test(texto("#contenido-propuesta")), "no se ve la conversación");
    var p = CA.bd.propuesta("PV-003"), n = p.comentarios.length;
    $("#muro-comentario").val("Yo también uso esa ruta y de noche no se ve casi nada.");
    $("[data-form-comentar-muro]").trigger("submit"); await espera();
    exigir(p.comentarios.length === n + 1, "no publicó el comentario en la propuesta");
    var mio = p.comentarios[p.comentarios.length - 1];
    $("[data-responder-muro='" + mio.id + "']").trigger("click"); await espera();
    $("#muro-respuesta").val("Añado que el último poste está apagado.");
    $("[data-form-muro]").trigger("submit"); await espera();
    exigir(mio.respuestas.length === 1, "no publicó la respuesta");
    $("[data-borrar-muro='" + mio.id + "']").trigger("click"); await espera();
    $("[data-confirmar-borrado-muro]").trigger("click"); await espera();
    exigir(p.comentarios.length === n, "no eliminó el comentario propio");
    CA.util.cerrarModal("modal-propuesta");
  });

  caso("HU-029", "Útil, no útil y respuestas en el debate", async function () {
    await conConsentimiento(); var u = CA.sesion.usuario(); u.distrito = "Santiago de Surco"; CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
    await detalle("ORD-0142", "debate");
    var c = CA.bd.datos.comentarios.filter(function (x) { return x.id === "c1"; })[0], antes = (c.noUtiles || []).length, utilesAntes = c.utiles.length;
    $("[data-util='c1']").trigger("click"); await espera();
    exigir(c.utiles.length === utilesAntes + 1, "no sumó el me gusta");
    $("[data-no-util='c1']").trigger("click"); await espera();
    exigir(c.noUtiles.length === antes + 1 && c.utiles.length === utilesAntes, "no cambió de me gusta a no me gusta");
    $("[data-responder='c1']").trigger("click"); await espera();
    llenar({ "resp-texto": "ok" }); await enviar("[data-form-respuesta='c1']");
    exigir(/al menos 10/.test(texto("#resp-texto-error")), "aceptó una respuesta demasiado corta");
    var n = c.respuestas.length;
    llenar({ "resp-texto": "Estoy de acuerdo, y propongo revisar también el mantenimiento." }); await enviar("[data-form-respuesta='c1']");
    exigir(c.respuestas.length === n + 1 && /Estoy de acuerdo/.test(texto("#panel-detalle .respuestas")), "la respuesta no se publicó");
    $("[data-eliminar-respuesta]").first().trigger("click"); await espera();
    exigir(/no se puede deshacer/.test(texto("#cuerpo-mensaje")) && c.respuestas.length === n + 1, "eliminó sin pedir confirmación");
    $("[data-confirmar-borrado]").trigger("click"); await espera();
    exigir(c.respuestas.length === n, "no eliminó la respuesta propia");
    exigir(!/^Vecin[oa] \d+/.test(c.alias) && /^\S+ \S+/.test(c.alias), "los nombres de demostración no son nombre y apellido");
    c.noUtiles = c.noUtiles.filter(function (x) { return x !== u.seudonimo; }); c.utiles = c.utiles.filter(function (x) { return x !== u.seudonimo; });
  });

  caso("HU-009", "Directorio de municipalidades con ficha por distrito", async function () {
    await ir("#/distritos");
    exigir($("#lista-distritos .distrito").length === 44, "no lista los 43 distritos más Lima Metropolitana");
    llenar({ "buscar-distrito": "surco" });
    exigir($("#lista-distritos .distrito").length === 1 && /Santiago de Surco/.test(texto("#lista-distritos")), "la búsqueda no filtró");
    llenar({ "buscar-distrito": "" });
    await ir("#/distritos/santiago-de-surco");
    var t = texto("#distrito-detalle");
    exigir(/Municipalidad de Santiago de Surco/.test(t) && /Habitantes/.test(t) && /Alcaldía/.test(t) && /Autoridad del distrito/.test(t) && /Foro de Santiago de Surco/.test(t), "la ficha no muestra municipalidad, población, alcaldía, autoridad y foro");
    exigir($("#distrito-detalle .distrito-cabecera img").length === 1 && $("#distrito-detalle a[href^='#/iniciativas/']").length >= 3, "falta la foto o las iniciativas del distrito");
    await ir("#/distritos/lima-metropolitana");
    exigir(/Municipalidad Metropolitana de Lima/.test(texto("#distrito-detalle")), "no abrió Lima Metropolitana");
  });

  caso("HU-045", "Foro del distrito con revisión previa del encargado", async function () {
    await conConsentimiento(); var u = CA.sesion.usuario(); u.distrito = "Santiago de Surco"; CA.moderador.envios = []; CA.moderador.pausadoHasta = 0;
    CA.bd.datos.foro = CA.bd.datos.foro.filter(function (r) { return r.autor !== u.seudonimo; }); CA.bd.guardar();
    await ir("#/distritos/miraflores");
    exigir($("#form-reporte").length === 0 && /lo publican sus vecinos/.test(texto("#distrito-detalle")), "dejó publicar en el foro de otro distrito");
    await ir("#/distritos/santiago-de-surco");
    llenar({ "rep-titulo": "Poste inclinado", "rep-categoria": "Seguridad", "rep-texto": "x" }); await enviar("#form-reporte");
    exigir(/al menos 20/.test(texto("#rep-texto-error")), "aceptó un texto breve");
    llenar({ "rep-titulo": "Poste inclinado en la avenida", "rep-categoria": "Seguridad", "rep-texto": "El poste frente a la bodega está inclinado y podría caer sobre la vereda." }); await enviar("#form-reporte");
    var r = CA.bd.datos.foro.filter(function (x) { return x.autor === u.seudonimo; })[0];
    exigir(r && r.estado === "En revisión" && /En revisión/.test(texto("#distrito-detalle .reportes")), "no quedó en revisión para su autor");
    salir(); await espera(); await ir("#/distritos/santiago-de-surco");
    exigir(!/Poste inclinado en la avenida/.test(texto("#distrito-detalle .reportes")), "un reporte sin revisar se ve públicamente");
    await autoridad("moderacion@municipalidad-demo.gob.pe"); await ir("#/panel/moderacion");
    exigir(/Poste inclinado en la avenida/.test(texto("#contenido-panel")), "el encargado no ve el reporte pendiente");
    $("[data-aprobar='" + r.id + "']").trigger("click"); await espera();
    exigir(r.estado === "Publicada" && r.revisadoPor, "no publicó el reporte");
    salir(); await espera(); await ir("#/distritos/santiago-de-surco");
    exigir(/Poste inclinado en la avenida/.test(texto("#distrito-detalle .reportes")), "el reporte aprobado no se publicó");
    var rep2 = CA.bd.datos.foro.filter(function (x) { return x.estado === "En revisión"; })[0];
    await autoridad("moderacion@municipalidad-demo.gob.pe"); await ir("#/panel/moderacion");
    $("[data-rechazar='" + rep2.id + "']").trigger("click"); await espera();
    exigir(rep2.estado === "Rechazada" && rep2.motivo, "no rechazó con motivo");
    salir();
    CA.bd.datos.foro = CA.bd.datos.foro.filter(function (x) { return x.autor !== u.seudonimo; }); CA.bd.guardar();
  });

  async function ejecutar() {
    await CA.bd.restablecer();
    CA.terminos.aceptar();
    salir();
    var resultados = [];
    for (var i = 0; i < casos.length; i++) {
      var c = casos[i], r = { id: "PA-" + ("0" + (i + 1)).slice(-2), hu: c.hu, caso: c.nombre, estado: "Cumple", detalle: "" };
      try { await c.fn(); }
      catch (e) { r.estado = "No cumple"; r.detalle = e.message; }
      $(".modal").each(function () { CA.util.cerrarModal(this.id); });
      resultados.push(r);
    }
    await CA.bd.restablecer();
    salir();
    CA.terminos.abrir();
    window.location.hash = "#/inicio";
    $("#avisos").empty();
    return resultados;
  }

  return { ejecutar: ejecutar };
})();
