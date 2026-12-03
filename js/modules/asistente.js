/* =========================================================
   asistente.js — Asistente virtual «Cívica».
   Resuelve dudas puntuales sobre cómo usar Ciudadano Activo.
   Responde con reglas (palabras clave sobre una base escrita por
   el equipo) y, si CA.config.asistenteURL está configurada, con IA
   (Groq, a través de un proxy). No ofrece asesoría legal ni política.
   ========================================================= */
CA.asistente = (function () {
  var U = CA.util;
  var historial = [];          // { de: "bot"|"yo", texto, enlaces }

  var SUGERENCIAS = ["¿Cómo me registro?", "¿Cómo doy mi postura?", "¿Cómo publico una propuesta?", "¿Qué pasa con mis datos?", "¿Cómo busco una iniciativa?"];

  /* Base de conocimiento: claves ya sin tildes ni mayúsculas */
  var BASE = [
    { claves: ["registr", "crear cuenta", "crear mi cuenta", "nueva cuenta", "darme de alta", "inscrib"],
      r: "Pulsa «Iniciar sesión» y elige «Registrarme». Te pediremos tu DNI de 8 dígitos, el dígito verificador, la fecha de emisión, tu fecha de nacimiento (solo mayores de 18), un correo personal y una contraseña (mínimo 8 caracteres, con una mayúscula y un número). Después verificas tu identidad con fotos de la parte delantera y trasera del DNI (no se guardan) y un análisis de tu rostro con la cámara, que es una simulación,, y escribes el código de activación. Tras 3 intentos fallidos el registro se bloquea 15 minutos. Hay una sola cuenta por DNI.",
      ir: [["Ir a registrarme", "registro"]] },
    { claves: ["iniciar sesion", "acceder", "entrar", "ingresar", "login", "no puedo entrar"],
      r: "Pulsa «Iniciar sesión», elige «Acceder» y luego «Ciudadano» (o «Parlamentario o autoridad»). Tras 5 intentos fallidos el acceso se bloquea 15 minutos por seguridad.",
      ir: [["Iniciar sesión", "acceso"]] },
    { claves: ["contrasena", "clave", "olvide", "recuperar"],
      r: "La contraseña debe tener mínimo 8 caracteres, con una mayúscula y un número. La recuperación de contraseña aún no está habilitada: se hará verificando tu DNI y un código enviado a tu correo registrado." },
    { claves: ["postura", "respaldo", "observo", "rechazo", "opinar", "opino", "votar", "voto", "dar mi opinion"],
      r: "Abre una iniciativa y, en el cuadro «Tu postura», elige Respaldo, Observo o Rechazo y pulsa «Confirmar postura». Es una opinión ciudadana no vinculante: puedes cambiarla hasta el cierre y solo cuenta una vez. La primera vez te pediremos tu consentimiento (Ley N.° 29733).",
      ir: [["Ver iniciativas", "#/iniciativas"]] },
    { claves: ["buscar", "busco", "encontrar", "filtro", "filtrar", "codigo de", "expediente"],
      r: "En Iniciativas puedes buscar por palabra clave o código (por ejemplo PL-04521; las sugerencias aparecen desde el tercer carácter), filtrar por tema y por ubicación, y ordenar por fecha, participación o cierre próximo. Por ahora solo hay distritos de Lima.",
      ir: [["Ir a Iniciativas", "#/iniciativas"]] },
    { claves: ["distrito", "ubicacion", "region", "departamento", "provincia", "lima", "cusco", "arequipa", "otras ciudades", "otro lugar"],
      r: "Por ahora la plataforma cubre solo distritos de Lima. En tu panel puedes elegir tu distrito para ver primero lo que te corresponde.",
      ir: [["Ir a Mi panel", "#/panel/preferencias"]] },
    { claves: ["comentar", "comentario", "debate", "articulo", "opinar sobre"],
      r: "Abre una iniciativa, ve a la pestaña «Debate» o pulsa «Opinar sobre este artículo». El comentario debe tener entre 20 y 600 caracteres y una postura. Se bloquean insultos, publicidad y mensajes repetidos, y puedes publicar hasta 3 por minuto. Si te equivocas, puedes eliminar tu comentario." },
    { claves: ["pdf", "descargar", "documento oficial", "texto completo", "norma completa"],
      r: "En el detalle de cada iniciativa está el botón «Descargar PDF completo», que indica el peso del archivo antes de descargarlo." },
    { claves: ["dato", "privacidad", "privado", "ley 29733", "consentimiento", "quien ve", "anonim", "seudonim", "confidencial"],
      r: "Tu opinión política es un dato sensible (Ley N.° 29733), por eso pedimos tu consentimiento. Tu postura se guarda con un identificador seudónimo separado de tu DNI y solo se publican totales. Los distritos con menos de 30 participantes se agrupan como «Muestra reservada». Puedes revocar tu consentimiento en Mi panel.",
      ir: [["Ir a Privacidad", "#/panel/privacidad"]] },
    { claves: ["muro", "propuesta", "proponer", "publicar", "publico", "sugerencia", "iniciativa vecinal"],
      r: "En el Muro ciudadano pulsa «¿Qué propones para mejorar tu distrito?», escribe el título, el problema y la solución, elige categoría y distrito, y si quieres adjunta hasta 3 imágenes y un PDF (máx. 5 MB cada uno). Tendrás 30 días para reunir apoyos.",
      ir: [["Ir al Muro", "#/muro"]] },
    { claves: ["apoyo", "apoyar", "meta", "umbral", "firmas", "cuantos apoyos"],
      r: "Cada persona puede apoyar una propuesta una sola vez. La meta depende del tamaño del distrito: 500, 1000 o 2000 apoyos en 30 días. Al alcanzarla, pasa a la bandeja de la alcaldía de ese distrito.",
      ir: [["Ir al Muro", "#/muro"]] },
    { claves: ["eliminar", "borrar", "quitar mi", "retirar", "borro", "elimino"],
      r: "En el Muro, tus propias propuestas muestran el botón «Eliminar publicación» (mientras no tengan respuesta oficial). En el Debate de una iniciativa, tus comentarios tienen «Eliminar mi comentario»." },
    { claves: ["respuesta", "responde", "autoridad responde", "notificacion", "campana", "aviso"],
      r: "Cuando la autoridad publica su respuesta oficial, recibes una notificación en la campana y puedes verla en la propia iniciativa o propuesta, con lo que se acogió y el sustento de lo que no." },
    { claves: ["alerta", "avisen", "recibir correos", "suscrib", "seguir"],
      r: "En Mi panel › Alertas eliges si quieres recibir avisos de tu distrito o de ciertos temas, y con qué frecuencia. También puedes pulsar «Seguir iniciativa» en cualquier consulta.",
      ir: [["Ir a Alertas", "#/panel/alertas"]] },
    { claves: ["lider", "vecinal", "junta", "acreditar", "acredit"],
      r: "En Mi panel › Líder vecinal subes la resolución o acta de tu organización (PDF, PNG o JPG, máx. 5 MB). La revisión toma hasta 48 horas hábiles y, si se aprueba, tu perfil recibe la insignia de Líder Vecinal Verificado.",
      ir: [["Ir a Líder vecinal", "#/panel/liderazgo"]] },
    { claves: ["accesib", "contraste", "letra", "texto grande", "tamano", "teclado", "lector"],
      r: "El botón de accesibilidad (arriba a la derecha) activa el alto contraste y el texto más grande. Puedes recorrer toda la página con el teclado y usar «Saltar al contenido" + "» al empezar." },
    { claves: ["parlamentario", "congres", "senador", "diputado", "bancada", "partido", "presidente", "presidenta"],
      r: "En Parlamentarios encuentras al Poder Ejecutivo y a los senadores y diputados del periodo 2026–2031 agrupados por bancada, con datos de Wikipedia. La plataforma no les atribuye opiniones ni iniciativas, y ellos solo observan las consultas y propuestas ciudadanas; no reciben mensajes.",
      ir: [["Ir a Parlamentarios", "#/parlamentarios"]] },
    { claves: ["soy autoridad", "acceso institucional", "2fa", "doble factor", "verificacion facial", "biometri", "alcalde", "despacho"],
      r: "Las autoridades acceden con «Iniciar sesión › Acceder › Parlamentario o autoridad»: correo institucional (.gob.pe), contraseña, código 2FA y una verificación de identidad con DNI, fecha de nacimiento, análisis del rostro con la cámara (simulado) y videoconfirmación." },
    { claves: ["neutral", "sesgo", "pros y contras", "a favor y en contra", "imparcial", "editorial"],
      r: "El análisis «A favor y en contra» lo redacta un equipo editorial cívico independiente; la autoridad que propone la norma no puede editarlo. Si ves un posible sesgo, usa «Reportar posible sesgo editorial»." },
    { claves: ["cerrar sesion", "salir", "inactiv", "sesion expir"],
      r: "Cierras sesión desde el menú de tu cuenta, arriba a la derecha. Por seguridad, la sesión también se cierra tras 20 minutos sin actividad." },
    { claves: ["mensaje directo", "mensaje a", "mensajes a", "escribirle", "escribir a", "enviar mensaje", "enviarle", "hablar con el", "hablar con la", "chat con", "contactar a un", "comunicarme con"],
      r: "La plataforma no tiene mensajes directos a parlamentarios ni alcaldes, para evitar saturación y mensajes malintencionados. Tu forma de hacerte oír es dar tu postura (Respaldo, Observo o Rechazo) y comentar en las iniciativas, o proponer en el Muro: ellos observan esos resultados para debatir qué agregar, modificar o eliminar.",
      ir: [["Ver iniciativas", "#/iniciativas"]] },
    { claves: ["otro distrito", "de otro distrito", "no soy del distrito", "vecino de", "por que no puedo votar", "no puedo apoyar", "cambiar de distrito", "cambiar mi distrito"],
      r: "En las ordenanzas de un distrito solo dan su postura y apoyan propuestas los vecinos registrados en ese distrito, para que nadie de otro lugar favorezca o perjudique una norma que no le aplica. Desde otro distrito puedes leerla, seguirla y dejar una observación en el debate: se muestra aparte y no suma a los votos. Las leyes nacionales sí las valoran todas las personas. Tu distrito solo puede cambiarse una vez cada 30 días." },
    { claves: ["por que elegi", "fundamentar", "fundamento", "mi razon"],
      r: "Después de dar tu postura te preguntamos «¿Por qué?» para que expliques tu razón en el Debate (20 a 600 caracteres, por artículo o «General»). Es opcional, pero ayuda a que otros vecinos la lean y la debatan." },
    { claves: ["perfil", "foto de perfil", "mi foto", "ocupacion", "a que me dedico"],
      r: "En Mi panel › Mi perfil puedes subir una foto, contar a qué te dedicas y escribir un resumen breve. Solo se muestra junto a tus aportes si marcas la casilla de mostrarlo.",
      ir: [["Ir a Mi perfil", "#/panel/perfil"]] },
    { claves: ["una propuesta por semana", "cada cuanto puedo proponer", "limite de propuestas", "cuantas propuestas"],
      r: "Puedes publicar una propuesta cada 7 días, y solo para tu distrito de residencia. Es para evitar la saturación del Muro." },
    { claves: ["que ia", "inteligencia artificial", "chatgpt", "eres un robot", "eres una persona", "quien eres", "como funcionas", "tus mensajes", "guardas mis mensajes"],
      r: "Soy Cívica, la asistente virtual de Ciudadano Activo. Respondo con una base de respuestas escrita por el equipo y, cuando hay conexión, con un modelo de lenguaje de código abierto (GPT-OSS 20B, ejecutado en Groq) que puede equivocarse. Tus mensajes se envían a ese servicio para generar la respuesta, así que no escribas datos personales como tu DNI o tu contraseña." },
    { claves: ["no util", "no me gusta", "dislike", "responder un comentario", "responderle", "hilo", "respuestas a un comentario"],
      r: "En el Debate de una iniciativa puedes marcar cada comentario con «Útil» o «No útil» (una sola reacción a la vez) y pulsar «Responder» para contestarle. Las respuestas piden entre 10 y 300 caracteres, pasan el filtro de lenguaje ofensivo y puedes borrar las tuyas." },
    { claves: ["nombre falso", "alias", "por que me sale otro nombre", "nombre inventado", "mi nombre publico"],
      r: "Tus aportes se publican con un nombre inventado (nombre y apellido) para proteger tu identidad real. Si quieres mostrar tu nombre, marca «Autorizo mostrar mi nombre» al comentar. Tu foto, ocupación y resumen solo se ven si los activas en Mi panel › Mi perfil." },
    { claves: ["observacion", "observaciones", "comentar en otro distrito", "opinar en otro distrito"],
      r: "En las ordenanzas de un distrito solo dan postura y apoyan los vecinos de ese distrito. Si vives en otro, puedes dejar una observación en el debate: se muestra aparte («Observación · otro distrito») y no suma a los votos." },
    { claves: ["que es un articulo", "para que sirven los articulos", "que significan los articulos", "pestana texto", "texto de la norma", "articulos de la norma", "que dice la norma"],
      r: "Una norma se divide en artículos: cada uno es una regla concreta de lo que se aplicaría si se aprueba. En la pestaña «Texto» lees cada artículo y ves cuánta gente lo respalda, lo observa o lo rechaza; puedes opinar sobre uno en particular. Las fuentes y los argumentos están aparte, en «A favor y en contra».",
      ir: [["Ver iniciativas", "#/iniciativas"]] },
    { claves: ["municipalidad", "alcalde de", "alcaldia", "mi distrito", "datos del distrito", "cuantas personas viven", "habitantes", "poblacion"],
      r: "En «Distritos» encuentras la municipalidad de cada uno de los 43 distritos y de Lima Metropolitana: su foto, una breve reseña, los habitantes, quién dirige la alcaldía, las iniciativas del distrito y lo que más reportan los vecinos. Los datos vienen de Wikipedia.",
      ir: [["Ir a Distritos", "#/distritos"]] },
    { claves: ["foro", "subir foto", "reportar", "reporte", "queja", "denuncia", "situacion de mi barrio", "problema de mi calle", "publicar una foto"],
      r: "En la ficha de tu distrito (Distritos) está el foro: cuenta lo que ves en el día a día, con una foto si quieres. Solo publican los vecinos del distrito y un encargado revisa cada reporte antes de mostrarlo (hasta 2 reportes cada 24 horas). No subas rostros de menores, placas legibles ni datos personales.",
      ir: [["Ir a Distritos", "#/distritos"]] },
    { claves: ["articulo completo", "leer articulo", "que trae el pdf", "expediente", "adjuntar foto", "subir foto en el debate", "arrastrar"],
      r: "En la pestaña «Texto» cada artículo tiene el enlace «Leer artículo completo», con su desarrollo, explicación simple y argumentos. «Descargar PDF completo» genera un expediente con fotos, contexto, la autoridad del distrito, los artículos y las fuentes. En el Debate puedes arrastrar hasta 2 fotos a tu aporte y 1 a una respuesta.",
      ir: [["Ver iniciativas", "#/iniciativas"]] },
    { claves: ["contacto", "contactar", "escribir al equipo", "soporte", "ayuda humana", "reclamo", "problema tecnico"],
      r: "Puedes escribirnos desde Nosotros › Contáctanos.",
      ir: [["Ir a Nosotros", "#/nosotros"]] },
    { claves: ["que es", "para que sirve", "ciudadano activo", "como funciona", "de que trata"],
      r: "Ciudadano Activo conecta a la ciudadanía con sus representantes: las autoridades publican sus borradores para consulta, tú lees un resumen claro, das tu postura y comentas, y la autoridad responde. Además, puedes proponer mejoras para tu distrito en el Muro y reunir apoyos." }
  ];

  var SALUDOS = ["hola", "buenas", "buen dia", "buenos dias", "buenas tardes", "buenas noches", "hey"];
  var GRACIAS = ["gracias", "muchas gracias", "listo", "perfecto"];

  /* ---------- Contexto: qué está viendo la persona ahora ---------- */
  var VISTAS = { inicio: "Inicio", distritos: "Distritos", iniciativas: "Iniciativas", muro: "Muro ciudadano", parlamentarios: "Parlamentarios", aprendiendo: "Aprendiendo", nosotros: "Nosotros", panel: "Mi panel" };

  function ubicacion() {
    var partes = window.location.hash.replace(/^#\/?/, "").split("/");
    return { vista: VISTAS[partes[0]] ? partes[0] : "inicio", param: partes[1] || "", sub: partes[2] || "" };
  }

  function estadoTexto(i) { return CA.iniciativas.enConsulta(i) ? "en consulta (se puede opinar)" : "cerrada"; }

  function contextoPagina() {
    var l = ubicacion(), u = CA.sesion.usuario(), a = CA.sesion.autoridad(), t = [];
    t.push("Fecha de hoy: " + new Date().toLocaleDateString("es-PE") + ".");
    t.push("La persona está en la sección «" + VISTAS[l.vista] + "»" + (l.vista === "panel" && l.param ? " (pestaña " + l.param + ")" : "") + ".");
    if (u) { t.push("Sesión: ciudadano/a " + u.alias + (u.distrito ? " registrado/a en " + u.distrito : " sin distrito registrado") + "."); }
    else if (a) { t.push("Sesión: autoridad (" + a.cargo + " · " + a.jurisdiccion + ")."); }
    else { t.push("Sin sesión iniciada."); }
    var i = l.vista === "iniciativas" && l.param ? CA.bd.iniciativa(l.param) : null;
    if (i) {
      var r = CA.bd.resultados(i.id), n = r.total[0] + r.total[1] + r.total[2], vecino = !i.distrito || (u && u.distrito === i.distrito);
      t.push("Está viendo la iniciativa " + i.id + " «" + i.titulo + "» (" + (i.distrito ? "ordenanza de " + i.distrito : "proyecto de ley nacional") + ", tema " + i.tema + ", " + estadoTexto(i) + ", cierre " + U.formatoFecha(i.cierre) + ", " + n + " posturas, " + (n ? Math.round(r.total[0] * 100 / n) : 0) + " % respalda, " + i.articulos.length + " artículos).");
      t.push("Qué propone: " + i.ficha.propone);
      t.push("Artículos del texto: " + i.articulos.map(function (a) { return a.n + ") " + a.titulo + ": " + a.texto.slice(0, 140); }).join(" | "));
      t.push("Argumentos a favor: " + i.comparativo.respaldo.map(function (x) { return x.texto; }).join(" / ") + ". Riesgos u observaciones: " + i.comparativo.observacion.map(function (x) { return x.texto; }).join(" / "));
      if (u) { t.push(vecino ? "Esta persona SÍ puede dar postura y comentar en esta iniciativa." : "Esta persona NO puede dar postura aquí (es de " + (u.distrito || "otro distrito") + "), pero sí dejar una observación en el debate."); }
    }
    var d = l.vista === "distritos" && l.param ? CA.distritos.nombreDe(l.param) : "";
    if (d) { t.push("Está viendo la ficha del distrito «" + d + "» y su foro de reportes."); }
    var p = l.vista === "muro" && l.param ? CA.bd.propuesta(l.param) : null;
    if (p) { t.push("Está viendo la propuesta vecinal " + p.id + " «" + p.titulo + "» de " + p.distrito + " (" + p.apoyos + " de " + p.meta + " apoyos, " + p.estado + ")."); }
    return t.join("\n");
  }

  /* ---------- Conocimiento de TODA la plataforma (datos reales de la web) ---------- */
  var ALIAS_DISTRITOS = { "surco": "Santiago de Surco", "sjl": "San Juan de Lurigancho", "sjm": "San Juan de Miraflores", "vmt": "Villa María del Triunfo", "ves": "Villa El Salvador", "smp": "San Martín de Porres", "chosica": "Lurigancho-Chosica", "lurigancho": "Lurigancho-Chosica", "cercado": "Cercado de Lima", "la molina": "La Molina" };
  var VACIAS = ["quien", "quienes", "cual", "cuales", "como", "cuando", "donde", "cuanto", "cuantos", "cuantas", "este", "esta", "esto", "esos", "esas", "para", "pero", "sobre", "entre", "desde", "hasta", "tiene", "tienen", "hace", "hacen", "dime", "dame", "puedes", "saber", "hola", "senador", "senadora", "diputado", "diputada", "congresista", "alcalde", "alcaldesa", "presidente", "presidenta", "bancada", "partido", "distrito", "municipalidad", "congreso", "peru", "lima", "que", "del", "los", "las", "una", "uno", "por", "con", "son", "fue", "era"];

  function palabras(t) { return U.normalizar(t).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 2; }); }

  function distritoMencionado(texto) {
    var t = " " + U.normalizar(texto).replace(/[^a-z0-9]+/g, " ") + " ", mejor = "", largo = 0;
    CA.distritos.todos().concat(Object.keys(ALIAS_DISTRITOS)).forEach(function (d) {
      var n = " " + U.normalizar(d).replace(/[^a-z0-9]+/g, " ") + " ";
      if (t.indexOf(n) !== -1 && n.length > largo) { largo = n.length; mejor = ALIAS_DISTRITOS[d] || ALIAS_DISTRITOS[U.normalizar(d)] || d; }
    });
    return mejor;
  }

  function gobierno() {
    return CA.gobierno.map(function (g) { return g.ref ? CA.legisladores.filter(function (l) { return l.id === g.ref; })[0] : g; }).filter(Boolean);
  }

  function nombreBancada(id) { var b = CA.bancadas.filter(function (x) { return x.id === id; })[0]; return b ? b.nombre : ""; }

  function personasMencionadas(texto) {
    var q = palabras(texto).filter(function (w) { return VACIAS.indexOf(w) === -1; });
    if (!q.length) { return []; }
    var todos = CA.legisladores.concat(CA.gobierno.filter(function (g) { return !g.ref; }));
    var puntos = todos.map(function (x) {
      var nt = palabras(x.nombre + " " + (x.id || "").replace(/-/g, " ")), coinc = q.filter(function (w) { return nt.indexOf(w) !== -1; });
      var p = coinc.length >= 2 ? coinc.length * 3 : (coinc.length === 1 && coinc[0].length >= 6 ? 1 : 0);
      return { x: x, p: p };
    }).filter(function (r) { return r.p > 0; }).sort(function (a, b) { return b.p - a.p; });
    if (!puntos.length) { return []; }
    var tope = puntos[0].p;
    return puntos.filter(function (r) { return r.p === tope; }).slice(0, 3).map(function (r) { return r.x; });
  }

  function lineaPersona(x) {
    var cam = x.camara === "Senado" ? "senador(a)" : x.camara === "Diputados" ? "diputado(a)" : "";
    return x.nombre + (x.cargo ? " — " + x.cargo : "") + (cam ? " (" + cam + " 2026–2031" + (x.distrito && x.distrito !== "Distrito nacional" ? " por " + x.distrito : x.distrito ? ", distrito nacional" : "") + ")" : "") +
      (x.bancada ? ", bancada " + nombreBancada(x.bancada) : x.partido ? ", partido " + nombreBancada(x.partido) : "") + (x.resena ? ". " + x.resena : "");
  }

  function alcaldeDe(nombre) {
    var i = CA.distritos.info(nombre);
    if (nombre === CA.distritos.metro || nombre === "Cercado de Lima") {
      var g = CA.gobierno[CA.gobierno.length - 1];
      return { nombre: g.nombre, extra: "alcalde metropolitano de Lima desde octubre de 2025" + (nombre === "Cercado de Lima" ? " (gobierna el Cercado de Lima)" : "") };
    }
    return i.alcalde ? { nombre: i.alcalde, extra: (i.partidoAlcalde ? i.partidoAlcalde + ", " : "") + "periodo " + (i.periodoAlcalde || "2023 - 2026") } : null;
  }

  function lineaDistrito(nombre) {
    var i = CA.distritos.info(nombre), a = alcaldeDe(nombre);
    var ini = CA.bd.datos.iniciativas.filter(function (x) { return x.distrito === nombre; });
    var rep = CA.distritos.publicados(nombre === CA.distritos.metro ? "" : nombre).length;
    return nombre + ": " + (a ? "alcaldía a cargo de " + a.nombre + " (" + a.extra + "). " : "") + (i.poblacion ? "≈ " + U.numero(i.poblacion) + " habitantes. " : "") + (i.superficie ? i.superficie + " km². " : "") +
      (i.resena ? i.resena + " " : "") + (ini.length ? "Iniciativas del distrito: " + ini.slice(0, 4).map(function (x) { return x.id + " «" + x.titulo + "»"; }).join("; ") + ". " : "") + "Reportes publicados en su foro: " + rep + ".";
  }

  function iniciativaPorTexto(texto) {
    var m = /\b(pl|ord)[ -]?0*(\d{3,5})\b/i.exec(texto);
    if (m) {
      var id = m[1].toUpperCase() + "-" + ("0000" + m[2]).slice(-(m[1].toUpperCase() === "PL" ? 5 : 4));
      var hallada = CA.bd.iniciativa(id) || CA.bd.datos.iniciativas.filter(function (x) { return x.id.replace(/\D/g, "") === m[2].replace(/^0+/, "") || x.id.replace(/\D/g, "").replace(/^0+/, "") === m[2].replace(/^0+/, ""); })[0];
      if (hallada) { return hallada; }
    }
    var q = palabras(texto).filter(function (w) { return VACIAS.indexOf(w) === -1; });
    var mejor = null, punto = 0;
    CA.bd.datos.iniciativas.forEach(function (x) {
      var tt = palabras(x.titulo), p = q.filter(function (w) { return tt.indexOf(w) !== -1; }).length;
      if (p > punto) { punto = p; mejor = x; }
    });
    return punto >= 3 ? mejor : null;
  }

  function lineaIniciativa(i) {
    var r = CA.bd.resultados(i.id), n = r.total[0] + r.total[1] + r.total[2], p = CA.iniciativas.porcentajes(r.total);
    return i.id + " «" + i.titulo + "» — " + (i.distrito ? "ordenanza de " + i.distrito : "proyecto de ley nacional") + ", tema " + i.tema + ", " + (CA.iniciativas.enConsulta(i) ? "en consulta hasta el " + U.formatoFecha(i.cierre) : "consulta cerrada") +
      ", " + U.numero(n) + " posturas (" + p[0] + " % respaldo, " + p[1] + " % observo, " + p[2] + " % rechazo). Propone: " + i.ficha.propone + " Artículos: " + i.articulos.map(function (a) { return a.n + ") " + a.titulo; }).join("; ") + ".";
  }

  function tendencias() {
    var d = CA.bd.datos;
    var top = d.iniciativas.filter(CA.iniciativas.enConsulta).sort(function (a, b) { return CA.bd.resultados(b.id).participantes - CA.bd.resultados(a.id).participantes; }).slice(0, 3);
    var reportes = (d.foro || []).filter(function (r) { return r.estado === "Publicada"; }).sort(function (a, b) { return new Date(b.fecha) - new Date(a.fecha); }).slice(0, 3);
    var comentarios = d.comentarios.slice().sort(function (a, b) { return new Date(b.fecha) - new Date(a.fecha); }).slice(0, 2);
    var propuestas = d.propuestas.filter(function (p) { return p.estado === "Reuniendo apoyos"; }).sort(function (a, b) { return b.apoyos / b.meta - a.apoyos / a.meta; }).slice(0, 2);
    return "LO MÁS COMENTADO Y RECIENTE AHORA: Iniciativas con más participación: " + top.map(function (i) { return i.id + " «" + i.titulo + "» (" + U.numero(CA.bd.resultados(i.id).participantes) + " posturas)"; }).join("; ") + ". " +
      (propuestas.length ? "Propuestas del Muro más cerca de su meta: " + propuestas.map(function (p) { return p.id + " «" + p.titulo + "» en " + p.distrito + " (" + p.apoyos + " de " + p.meta + " apoyos)"; }).join("; ") + ". " : "") +
      (reportes.length ? "Últimos reportes del foro: " + reportes.map(function (r) { return "«" + r.titulo + "» en " + r.distrito; }).join("; ") + ". " : "") +
      (comentarios.length ? "Últimos comentarios en debates: " + comentarios.map(function (c) { return c.alias + " en " + c.iniciativaId; }).join("; ") + "." : "");
  }

  function resumenPlataforma() {
    var d = CA.bd.datos, sen = CA.legisladores.filter(function (l) { return l.camara === "Senado"; }).length, dip = CA.legisladores.length - sen;
    return "DATOS GENERALES DE LA PLATAFORMA: " + d.iniciativas.length + " iniciativas (" + d.iniciativas.filter(CA.iniciativas.enConsulta).length + " en consulta), " + d.propuestas.length + " propuestas vecinales en el Muro, " + CA.distritos.todos().length + " distritos de Lima Metropolitana con ficha y foro. Congreso 2026–2031: " + sen + " senadores y " + dip + " diputados en " + CA.bancadas.length + " bancadas (" +
      CA.bancadas.map(function (b) { return b.nombre + " " + CA.legisladores.filter(function (l) { return l.bancada === b.id; }).length; }).join(", ") + "). Gobierno: " + gobierno().map(function (g) { return g.nombre + " (" + g.cargo + ")"; }).join("; ") + ".";
  }

  /* Respuestas exactas sacadas de los datos: no pasan por la IA para que nunca inventen */
  function respuestaDirecta(texto) {
    var t = U.normalizar(texto), d = distritoMencionado(texto);
    var enlaces = [];
    if (/alcald/.test(t) && (d || /\blima\b|metropolitan/.test(t))) {
      var nombre = d || CA.distritos.metro, a = alcaldeDe(nombre);
      if (a) {
        enlaces.push(["Ver ficha de " + nombre, "#/distritos/" + CA.distritos.slug(nombre)]);
        return { de: "bot", kb: true, enlaces: enlaces, texto: "El alcalde" + (nombre === CA.distritos.metro ? " metropolitano de Lima" : " de " + nombre) + " es " + a.nombre + " (" + a.extra + ")." + (nombre !== CA.distritos.metro && nombre !== "Cercado de Lima" ? " Dato de Wikipedia; las elecciones municipales de octubre de 2026 renuevan las alcaldías desde enero de 2027." : "") };
      }
    }
    if (d && /(cuantos|cuantas|poblacion|habitantes|viven)/.test(t)) {
      var i = CA.distritos.info(d);
      if (i.poblacion) { return { de: "bot", kb: true, enlaces: [["Ver ficha de " + d, "#/distritos/" + CA.distritos.slug(d)]], texto: d + " tiene aproximadamente " + U.numero(i.poblacion) + " habitantes" + (i.anioPoblacion ? " (dato de " + i.anioPoblacion + ")" : "") + (i.superficie ? " y " + i.superficie + " km²" : "") + "." }; }
    }
    var cargos = gobierno().filter(function (x) { return x.cargo; }), hit = null;
    if (/vicepresiden/.test(t)) { hit = cargos.filter(function (x) { return /vicepresiden/i.test(x.cargo); }); }
    else if (/consejo de ministros|premier|primer ministro/.test(t)) { hit = cargos.filter(function (x) { return /Consejo de Ministros/i.test(x.cargo); }); }
    else if (/presiden/.test(t) && /senado/.test(t)) { hit = cargos.filter(function (x) { return /Presidente del Senado/i.test(x.cargo); }); }
    else if (/presiden/.test(t) && /(diputados|camara)/.test(t)) { hit = cargos.filter(function (x) { return /Diputados/i.test(x.cargo); }); }
    else if (/presiden/.test(t) && /(republica|peru|pais|gobierno|quien)/.test(t)) { hit = cargos.filter(function (x) { return /^Presiden.* de la Rep/i.test(x.cargo); }); }
    if (hit && hit.length) { return { de: "bot", kb: true, enlaces: [["Ver Parlamentarios y autoridades", "#/parlamentarios"]], texto: hit.map(function (x) { return x.nombre + " — " + x.cargo + (x.resena ? ". " + x.resena : ""); }).join("\n") }; }
    if (/cuantos (senadores|diputados|congresistas|parlamentarios)|cuantas bancadas|cuantos integrantes/.test(t) && !CA.bancadas.some(function (x) { return t.indexOf(U.normalizar(x.nombre)) !== -1; })) {
      var s = CA.legisladores.filter(function (l) { return l.camara === "Senado"; }).length;
      return { de: "bot", kb: true, enlaces: [["Ver Parlamentarios", "#/parlamentarios"]], texto: "El Congreso 2026–2031 tiene " + CA.legisladores.length + " integrantes: " + s + " senadores y " + (CA.legisladores.length - s) + " diputados, en " + CA.bancadas.length + " bancadas: " + CA.bancadas.map(function (b) { return b.nombre + " (" + CA.legisladores.filter(function (l) { return l.bancada === b.id; }).length + ")"; }).join(", ") + "." };
    }
    var b = CA.bancadas.filter(function (x) { return t.indexOf(U.normalizar(x.nombre)) !== -1; })[0];
    if (b && /bancada|integrantes|cuantos|quienes|partido|grupo/.test(t)) {
      var m = CA.legisladores.filter(function (l) { return l.bancada === b.id; }), voz = m.filter(function (l) { return l.portavoz; });
      return { de: "bot", kb: true, enlaces: [["Ver Parlamentarios", "#/parlamentarios"]], texto: b.nombre + " tiene " + m.length + " congresistas (" + m.filter(function (l) { return l.camara === "Senado"; }).length + " senadores y " + m.filter(function (l) { return l.camara !== "Senado"; }).length + " diputados)." + (voz.length ? " Voceros: " + voz.map(function (l) { return l.nombre; }).join(", ") + "." : "") };
    }
    var ps = personasMencionadas(texto);
    if (ps.length && ps.length <= 2 && (/quien es|quien|senador|diputad|congresista|parlamentari|bancada|biograf|informacion|datos|que hace|de que partido/.test(t) || palabras(texto).length <= 4)) {
      return { de: "bot", kb: true, enlaces: [["Ver Parlamentarios", "#/parlamentarios"]], texto: ps.map(lineaPersona).join("\n") };
    }
    var ini = iniciativaPorTexto(texto);
    if (ini && /(iniciativa|ordenanza|proyecto|pl-|ord-|que propone|de que trata|estado|cuantas posturas|cuanto apoyo|articulos)/.test(t)) {
      return { de: "bot", kb: true, enlaces: [["Abrir " + ini.id, "#/iniciativas/" + ini.id]], texto: lineaIniciativa(ini) };
    }
    if (/(ultimo|reciente|tendencia|mas comentad|mas popular|se esta hablando|se habla|que hay de nuevo|novedades|lo mas)/.test(t)) {
      return { de: "bot", kb: true, enlaces: [["Ver iniciativas", "#/iniciativas"]], texto: tendencias().replace(/^LO MÁS COMENTADO Y RECIENTE AHORA: /, "Esto es lo más comentado y reciente ahora: ") };
    }
    return null;
  }

  /* Contexto de entidades que se envía a la IA junto a la pregunta */
  function contextoEntidades(texto) {
    var partes = [], d = distritoMencionado(texto), ps = personasMencionadas(texto), ini = iniciativaPorTexto(texto);
    if (d) { partes.push("DISTRITO MENCIONADO — " + lineaDistrito(d)); }
    if (ps.length) { partes.push("PERSONAS DE LA PLATAFORMA MENCIONADAS — " + ps.map(lineaPersona).join(" | ")); }
    if (ini) { partes.push("INICIATIVA MENCIONADA — " + lineaIniciativa(ini)); }
    return partes.join("\n");
  }

  function relevantes(texto) {
    var t = U.normalizar(texto);
    return BASE.map(function (e) {
      var p = 0;
      e.claves.forEach(function (c) { if (t.indexOf(c) !== -1) { p += c.length; } });
      return { e: e, p: p };
    }).filter(function (x) { return x.p > 0; }).sort(function (a, b) { return b.p - a.p; }).slice(0, 3).map(function (x) { return x.e.r; });
  }

  function contextoIA(texto) {
    var rel = relevantes(texto), ent = contextoEntidades(texto);
    var reglas = "REGLA ESTRICTA: usa solo los datos de este contexto y de tus instrucciones. Nunca inventes nombres de personas, cifras ni fechas; si el dato no está aquí, di «No tengo ese dato en la plataforma» y sugiere dónde mirar.";
    var texto1 = [reglas, contextoPagina(), ent, resumenPlataforma(), tendencias()].filter(Boolean).join("\n\n");
    var cierre = rel.length ? "\n\nRESPUESTAS OFICIALES DEL EQUIPO RELACIONADAS (basa tu respuesta en ellas):\n- " + rel.join("\n- ") : "";
    return (texto1.slice(0, 4500 - Math.min(cierre.length, 1000)) + cierre).slice(0, 4500);
  }

  function sugerenciasPagina() {
    var l = ubicacion(), u = CA.sesion.usuario();
    if (l.vista === "iniciativas" && l.param) { return ["¿Qué significan los artículos?", "¿Puedo opinar en esta iniciativa?", "¿Qué es Observo?", "¿Cómo respondo un comentario?"]; }
    if (l.vista === "distritos") { return l.param ? ["¿Cómo publico en el foro?", "¿Quién revisa los reportes?", "¿De dónde salen estos datos?", "¿Por qué no puedo publicar aquí?"] : ["¿Qué hay en la ficha de un distrito?", "¿Cómo publico en el foro?", "¿Cuántas personas viven en mi distrito?"]; }
    if (l.vista === "muro") { return ["¿Cómo publico una propuesta?", "¿Cada cuánto puedo proponer?", "¿Quién puede apoyar?", "¿Qué pasa al llegar a la meta?"]; }
    if (l.vista === "parlamentarios") { return ["¿Puedo escribirle a un parlamentario?", "¿Qué es una bancada?", "¿De dónde son las fotos?"]; }
    if (l.vista === "panel") { return ["¿Cómo cambio mi foto de perfil?", "¿Puedo cambiar mi distrito?", "¿Qué pasa con mis datos?"]; }
    return u ? ["¿Cómo doy mi postura?", "¿Qué hay en Distritos?", "¿Cómo publico una propuesta?", "¿Qué pasa con mis datos?"] : SUGERENCIAS;
  }

  function bienvenida() {
    var l = ubicacion(), u = CA.sesion.usuario(), extra = "";
    if (l.vista === "iniciativas" && l.param && CA.bd.iniciativa(l.param)) { extra = " Veo que estás leyendo la iniciativa " + l.param + ": puedo explicarte qué propone, qué significa cada artículo o cómo dar tu postura."; }
    else if (l.vista === "distritos" && l.param) { extra = " Estás en la ficha de un distrito: te explico sus datos, el foro de reportes o cómo participar."; }
    else if (l.vista === "muro") { extra = " Estás en el Muro: te ayudo a publicar una propuesta o a entender los apoyos."; }
    return { de: "bot", texto: "¡Hola" + (u ? ", " + u.alias.split(" ")[0] : "") + "! Soy Cívica 👋, tu guía en Ciudadano Activo." + (extra || " Te ayudo a registrarte, dar tu postura, conocer tu distrito, publicar propuestas y entender cómo funciona todo.") + " ¿En qué te ayudo?" };
  }

  function responder(pregunta) {
    var t = U.normalizar(pregunta), mejor = null, puntaje = 0;
    if (!t) { return { de: "bot", texto: "Escribe tu duda y la busco." }; }
    if (SALUDOS.indexOf(t) !== -1) { return { de: "bot", texto: "¡Hola! Cuéntame tu duda sobre Ciudadano Activo o elige una de las preguntas de abajo." }; }
    if (GRACIAS.indexOf(t) !== -1) { return { de: "bot", texto: "¡Con gusto! Si tienes otra duda, aquí estoy." }; }
    BASE.forEach(function (e) {
      var p = 0;
      e.claves.forEach(function (c) { if (t.indexOf(c) !== -1) { p += c.length; } });
      if (p > puntaje) { puntaje = p; mejor = e; }
    });
    if (!mejor) {
      return { de: "bot", texto: "No tengo una respuesta exacta para eso. Puedo ayudarte con el registro, el acceso, las posturas y comentarios, el Muro ciudadano, tus datos y la accesibilidad. Si necesitas otra ayuda, escríbenos desde Nosotros › Contáctanos.",
        enlaces: [["Ir a Nosotros", "#/nosotros"]] };
    }
    return { de: "bot", texto: mejor.r, enlaces: mejor.ir || [], kb: true };
  }

  function enlace(e) {
    var destino = e[1];
    if (destino === "registro" || destino === "acceso") {
      return "<button type='button' class='btn btn--secundario' data-asistente-acceso='" + destino + "'>" + U.esc(e[0]) + "</button>";
    }
    return "<a class='btn btn--secundario' href='" + U.esc(destino) + "' data-asistente-ir>" + U.esc(e[0]) + "</a>";
  }

  function pintar() {
    $("#asistente-mensajes").html(historial.map(function (m) {
      var enlaces = m.enlaces && m.enlaces.length ? "<div class='burbuja__enlaces'>" + m.enlaces.map(enlace).join("") + "</div>" : "";
      if (m.pensando) { return "<li class='burbuja burbuja--pensando'><p><span class=\"puntos\" aria-hidden=\"true\"><i></i><i></i><i></i></span><span class=\"solo-lector\">" + U.esc(m.texto) + "</span></p></li>"; }
      return "<li class='burbuja" + (m.de === "yo" ? " burbuja--mia" : "") + "'><p>" + U.esc(m.texto) + "</p>" + enlaces + "</li>";
    }).join(""));
    var cont = document.getElementById("asistente-mensajes");
    if (cont) { cont.scrollTop = cont.scrollHeight; }
  }

  function pensando(si) {
    if (si) { historial.push({ de: "bot", pensando: true, texto: "Cívica está escribiendo…" }); }
    else { historial = historial.filter(function (m) { return !m.pensando; }); }
    pintar();
  }

  /* Consulta a la IA (Groq vía proxy). Devuelve una promesa; si falla, se usa la respuesta por reglas */
  function consultarIA(texto) {
    var mensajes = historial.filter(function (m) { return !m.pensando; }).slice(-6).map(function (m) {
      return { role: m.de === "yo" ? "user" : "assistant", content: String(m.texto).slice(0, 400) };
    });
    var ctl = window.AbortController ? new AbortController() : null;
    var corte = window.setTimeout(function () { if (ctl) { ctl.abort(); } }, 12000);
    return fetch(CA.config.asistenteURL, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mensajes: mensajes, contexto: contextoIA(texto) }), signal: ctl ? ctl.signal : undefined
    }).then(function (r) { if (!r.ok) { throw new Error("ia"); } return r.json(); })
      .then(function (d) { window.clearTimeout(corte); if (!d.respuesta) { throw new Error("vacia"); } return { de: "bot", texto: d.respuesta.replace(/\*+/g, "").replace(/^#+\s*/gm, ""), ia: true }; });
  }

  function preguntar(texto) {
    texto = $.trim(texto);
    if (!texto) { return; }
    historial.push({ de: "yo", texto: texto });
    pintar();
    pensando(true);
    var directa = respuestaDirecta(texto);
    if (directa) { window.setTimeout(function () { pensando(false); historial.push(directa); pintar(); }, 450); return; }
    var local = responder(texto);
    if (CA.config && CA.config.asistenteURL) {
      /* Si el modelo se niega a algo que la base del equipo sí responde, se usa la respuesta de la base */
      consultarIA(texto).then(function (m) { return local.kb && /^(lo siento|no puedo|disculpa)/i.test(m.texto) ? local : m; })
        .catch(function () { return local; }).then(function (m) { pensando(false); historial.push(m); pintar(); });
    } else {
      window.setTimeout(function () { pensando(false); historial.push(local); pintar(); }, 600);
    }
  }

  function abrir() {
    if (!historial.length || (historial.length === 1 && historial[0].bienvenida)) { historial = [$.extend(bienvenida(), { bienvenida: true })]; }
    pintar();
    $("#asistente-sugerencias").html(sugerenciasPagina().map(function (s) { return "<button type='button' class='chip' data-pregunta='" + U.esc(s) + "'>" + U.esc(s) + "</button>"; }).join(""));
    U.abrirModal("modal-asistente");
    window.setTimeout(function () { $("#asistente-texto").trigger("focus"); }, 60);
  }

  function iniciarModulo() {
    $("#btn-asistente").on("click", abrir);
    $("#form-asistente").on("submit", function (e) {
      e.preventDefault();
      preguntar($("#asistente-texto").val());
      $("#asistente-texto").val("").trigger("focus");
    });
    $("#asistente-sugerencias").on("click", "[data-pregunta]", function () { preguntar($(this).data("pregunta")); $("#asistente-texto").trigger("focus"); });
    var $m = $("#modal-asistente");
    $m.on("click", "[data-asistente-ir]", function () { U.cerrarModal("modal-asistente"); });
    $m.on("click", "[data-asistente-acceso]", function () {
      var vista = $(this).data("asistente-acceso") === "registro" ? "registro" : "tipo";
      U.cerrarModal("modal-asistente");
      CA.sesion.abrir(vista);
    });
  }

  return { iniciarModulo: iniciarModulo, responder: responder, abrir: abrir };
})();
