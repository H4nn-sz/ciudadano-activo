/* =========================================================
   pdf.js — Genera en el navegador el expediente en PDF de una
   iniciativa: portada con fotografías, índice, exposición de motivos, autoridad
   del ámbito, artículos desarrollados, argumentos y fuentes.
   Escritor de PDF propio y pequeño (texto real con fuentes
   Helvetica e imágenes JPEG), sin librerías externas.
   ========================================================= */
CA.pdf = (function () {
  var A = 595, H = 842, M = 46;
  var AZUL = [11, 59, 96], DORADO = [212, 162, 67], TEXTO = [30, 41, 59], SUAVE = [91, 102, 117], BLANCO = [255, 255, 255], FONDO = [238, 244, 249];
  var medidor = document.createElement("canvas").getContext("2d");

  /* ---------- Texto ---------- */
  var ESPECIALES = { "€": 128, "…": 133, "‘": 145, "’": 146, "“": 147, "”": 148, "•": 149, "–": 150, "—": 151 };
  function limpiar(t) { return String(t === undefined || t === null ? "" : t).replace(/≈/g, "aprox.").replace(/→/g, "->").replace(/[‐-‒]/g, "-").replace(/[  ]/g, " "); }
  function codificar(t) {
    var s = "", k, c, n;
    t = limpiar(t);
    for (k = 0; k < t.length; k++) {
      c = t.charAt(k); n = c.charCodeAt(0);
      if (ESPECIALES[c]) { n = ESPECIALES[c]; } else if (n > 255) { n = 63; }
      s += (n === 40 || n === 41 || n === 92) ? "\\" + String.fromCharCode(n) : String.fromCharCode(n);
    }
    return s;
  }
  function ancho(t, tam, negrita) {
    medidor.font = (negrita ? "bold " : "") + "100px Helvetica, Arial, sans-serif";
    return medidor.measureText(limpiar(t)).width * tam / 100 * 1.01;
  }
  function partir(t, max, tam, negrita) {
    var lineas = [], actual = "";
    limpiar(t).split(/\s+/).forEach(function (p) {
      var prueba = actual ? actual + " " + p : p;
      if (ancho(prueba, tam, negrita) > max && actual) { lineas.push(actual); actual = p; } else { actual = prueba; }
    });
    if (actual) { lineas.push(actual); }
    return lineas;
  }

  /* ---------- Imágenes: se recortan al tamaño pedido y se pasan a JPEG ---------- */
  function cargarImagen(src, w, h) {
    return new Promise(function (ok) {
      if (!src) { ok(null); return; }
      var img = new Image();
      img.onload = function () {
        var c = document.createElement("canvas"), escala = 2;
        c.width = Math.round(w * escala); c.height = Math.round(h * escala);
        var x = c.getContext("2d");
        x.fillStyle = "#ffffff"; x.fillRect(0, 0, c.width, c.height);
        var k = Math.max(c.width / img.width, c.height / img.height), iw = img.width * k, ih = img.height * k;
        x.drawImage(img, (c.width - iw) / 2, (c.height - ih) / (h >= w ? 6 : 2), iw, ih);
        try {
          var bin = window.atob(c.toDataURL("image/jpeg", 0.82).split(",")[1]);
          ok({ datos: bin, w: c.width, h: c.height });
        } catch (e) { ok(null); }
      };
      img.onerror = function () { ok(null); };
      img.src = src;
    });
  }

  /* ---------- Documento ---------- */
  function Documento() { this.paginas = []; this.imagenes = []; this.p = null; this.y = M; this.indice = []; this.encabezado = ""; }
  Documento.prototype.nueva = function () { this.p = { ops: [], enlaces: [] }; this.paginas.push(this.p); this.y = M + 22; return this.p; };
  /* Sección numerada en página nueva; queda registrada para el índice */
  Documento.prototype.seccion = function (t) {
    var romanos = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
    this.nueva();
    var n = romanos[this.indice.length];
    this.indice.push({ n: n, t: t, pagina: this.paginas.length });
    this.titulo(n + ". " + t);
  };
  Documento.prototype.subtitulo = function (t) { this.asegurar(60); this.y += 4; this.parrafo(t, { tam: 12, negrita: true, color: AZUL, despues: 4 }); };
  Documento.prototype.texto2 = function (lista) { var yo = this; lista.forEach(function (t) { yo.parrafo(t, { tam: 10.5, salto: 16, despues: 9 }); }); };
  Documento.prototype.vinetas = function (lista) {
    var yo = this;
    lista.forEach(function (t) { yo.asegurar(28); yo.caja(M + 4, yo.y + 5, 4, 4, DORADO); yo.parrafo(t, { x: M + 18, w: A - 2 * M - 18, salto: 15.5, despues: 5 }); });
    this.y += 4;
  };
  Documento.prototype.tabla = function (anchos, filas) {
    var yo = this;
    filas.forEach(function (fila, k) {
      var cab = k === 0, celdas = fila.map(function (t, c) { return partir(t, anchos[c] - 12, 9, cab); });
      var alto = Math.max.apply(null, celdas.map(function (l) { return l.length; })) * 12.5 + 11;
      if (yo.asegurar(alto) && !cab) {
        var x0 = M; yo.caja(M, yo.y, A - 2 * M, 24, AZUL);
        filas[0].forEach(function (t, c) { yo.texto(t, x0 + 6, yo.y + 15, 9, true, BLANCO); x0 += anchos[c]; }); yo.y += 24;
      }
      if (cab) { yo.caja(M, yo.y, A - 2 * M, alto, AZUL); } else if (k % 2 === 0) { yo.caja(M, yo.y, A - 2 * M, alto, FONDO); }
      var x = M;
      celdas.forEach(function (lineas, c) { lineas.forEach(function (l, m) { yo.texto(l, x + 6, yo.y + 14 + m * 12.5, 9, cab, cab ? BLANCO : TEXTO); }); x += anchos[c]; });
      yo.y += alto;
      yo.caja(M, yo.y, A - 2 * M, 0.5, DORADO);
    });
    this.y += 14;
  };
  function rgb(c) { return (c[0] / 255).toFixed(3) + " " + (c[1] / 255).toFixed(3) + " " + (c[2] / 255).toFixed(3); }
  Documento.prototype.caja = function (x, y, w, h, color, transparente) {
    this.p.ops.push("q " + (transparente ? "/GS1 gs " : "") + rgb(color) + " rg " + x + " " + (H - y - h) + " " + w + " " + h + " re f Q");
  };
  Documento.prototype.texto = function (t, x, y, tam, negrita, color) {
    this.p.ops.push("BT /" + (negrita ? "F2" : "F1") + " " + tam + " Tf " + rgb(color || TEXTO) + " rg " + x.toFixed(2) + " " + (H - y).toFixed(2) + " Td (" + codificar(t) + ") Tj ET");
  };
  Documento.prototype.imagen = function (img, x, y, w, h) {
    if (!img) { this.caja(x, y, w, h, FONDO); return; }
    var n = this.imagenes.indexOf(img);
    if (n === -1) { n = this.imagenes.push(img) - 1; }
    this.p.ops.push("q " + w + " 0 0 " + h + " " + x + " " + (H - y - h) + " cm /Im" + n + " Do Q");
  };
  /* Párrafo con salto de página automático */
  Documento.prototype.asegurar = function (alto) { if (this.y + alto > H - 62) { this.nueva(); return true; } return false; };
  Documento.prototype.parrafo = function (t, op) {
    op = op || {};
    var x = op.x || M, w = op.w || A - 2 * M, tam = op.tam || 10.5, salto = op.salto || tam * 1.45, yo = this;
    partir(t, w, tam, op.negrita).forEach(function (l) {
      yo.asegurar(salto);
      yo.texto(l, x, yo.y + tam, tam, op.negrita, op.color);
      yo.y += salto;
    });
    this.y += op.despues === undefined ? 6 : op.despues;
  };
  Documento.prototype.titulo = function (t) {
    this.asegurar(70);
    this.caja(M, this.y + 2, 5, 20, DORADO);
    this.texto(t, M + 14, this.y + 18, 16, true, AZUL);
    this.y += 36;
  };

  Documento.prototype.generar = function (pie) {
    var total = this.paginas.length, yo = this;
    this.paginas.forEach(function (p, k) {
      yo.p = p;
      if (k > 0) {
        yo.caja(0, 0, A, 12, AZUL); yo.caja(0, 12, A, 3, DORADO);
        yo.texto("CIUDADANO ACTIVO", M, 34, 7.5, true, AZUL);
        var enc = yo.encabezado || "";
        yo.texto(enc, A - M - ancho(enc, 7.5), 34, 7.5, false, SUAVE);
      }
      yo.caja(M, H - 40, A - 2 * M, 0.6, DORADO);
      yo.texto(pie, M, H - 26, 7.5, false, SUAVE);
      var n = "Página " + (k + 1) + " de " + total;
      yo.texto(n, A - M - ancho(n, 7.5), H - 26, 7.5, false, SUAVE);
    });
    var objetos = [], nImg = this.imagenes.length, base = 6 + nImg;
    objetos[1] = "<< /Type /Catalog /Pages 2 0 R /Lang (es-PE) >>";
    var hijos = this.paginas.map(function (p, k) { return (base + 2 * k + 1) + " 0 R"; });
    objetos[2] = "<< /Type /Pages /Kids [" + hijos.join(" ") + "] /Count " + total + " >>";
    objetos[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
    objetos[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
    objetos[5] = "<< /Type /ExtGState /ca 0.80 >>";
    this.imagenes.forEach(function (im, n) {
      objetos[6 + n] = "<< /Type /XObject /Subtype /Image /Width " + im.w + " /Height " + im.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + im.datos.length + " >>\nstream\n" + im.datos + "\nendstream";
    });
    var xobj = this.imagenes.map(function (im, n) { return "/Im" + n + " " + (6 + n) + " 0 R"; }).join(" ");
    this.paginas.forEach(function (p, k) {
      var contenido = p.ops.join("\n");
      objetos[base + 2 * k] = "<< /Length " + contenido.length + " >>\nstream\n" + contenido + "\nendstream";
      objetos[base + 2 * k + 1] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + A + " " + H + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /ExtGState << /GS1 5 0 R >> /XObject << " + xobj + " >> >> /Contents " + (base + 2 * k) + " 0 R >>";
    });
    var salida = "%PDF-1.4\n%âãÏÓ\n", posiciones = [];
    for (var i = 1; i < objetos.length; i++) { posiciones[i] = salida.length; salida += i + " 0 obj\n" + objetos[i] + "\nendobj\n"; }
    var xref = salida.length;
    salida += "xref\n0 " + objetos.length + "\n0000000000 65535 f \n";
    for (var j = 1; j < objetos.length; j++) { salida += ("0000000000" + posiciones[j]).slice(-10) + " 00000 n \n"; }
    salida += "trailer\n<< /Size " + objetos.length + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
    var bytes = new Uint8Array(salida.length);
    for (var b = 0; b < salida.length; b++) { bytes[b] = salida.charCodeAt(b) & 255; }
    return new Blob([bytes], { type: "application/pdf" });
  };

  /* ---------- Expediente de una iniciativa ---------- */
  function sinMarcas(t) { return String(t || "").replace(/\s*Las cifras de esta consulta son de demostración\./g, "").replace(/\s*\(demo\)/gi, ""); }

  function crear(i) {
    var U = CA.util, aut = CA.autoridadDelAmbito(i);
    var fondo = i.distrito ? (aut.info.imagen || "./assets/images/hero/congreso-fachada.jpg") : "./assets/images/hero/congreso-fachada.jpg";
    return Promise.all([
      cargarImagen(fondo, A, 330), cargarImagen(i.imagen, A - 2 * M, 215), cargarImagen("./assets/images/brand/isotipo.png", 30, 35), cargarImagen(aut.foto, 82, 82),
      cargarImagen(i.distrito ? fondo : "./assets/images/hero/congreso-hemiciclo.jpg", A - 2 * M, 170), cargarImagen(i.imagen, A - 2 * M, 150)
    ]).then(function (img) {
      var d = new Documento();
      var r = CA.bd.resultados(i.id), p = CA.iniciativas.porcentajes(r.total), ap = CA.bd.aportes(i.id);
      var estado = CA.iniciativas.enConsulta(i) ? "En consulta hasta el " + U.formatoFecha(i.cierre) : "Consulta cerrada el " + U.formatoFecha(i.cierre);
      var tema = CA.temasExtensos[i.tema] || CA.temasExtensos["Presupuesto"];
      var tipo = i.distrito ? "Proyecto de ordenanza distrital" : "Proyecto de ley";
      var ambito = i.distrito ? "el distrito de " + i.distrito : "todo el territorio nacional";
      var responsable = i.distrito ? "la Municipalidad de " + i.distrito : "la entidad competente del Estado";
      var propone = sinMarcas(i.ficha.propone), afecta = sinMarcas(i.ficha.afecta), costo = sinMarcas(i.ficha.costo);
      var favor = i.comparativo.respaldo, riesgos = i.comparativo.observacion;
      var cifras = i.cifras.map(function (c) { return c[0] + " " + c[1]; }).join("; ");
      d.encabezado = i.id + "  |  " + tipo;

      /* Portada */
      d.nueva();
      d.imagen(img[0], 0, 0, A, 330);
      d.caja(0, 0, A, 330, AZUL, true);
      d.caja(M - 6, 30, 42, 47, BLANCO);
      d.imagen(img[2], M, 36, 30, 35);
      d.texto("CIUDADANO ACTIVO", M + 48, 52, 15, true, BLANCO);
      d.texto("Plataforma de deliberación ciudadana", M + 48, 68, 9, false, BLANCO);
      d.caja(M, 104, 60, 3, DORADO);
      d.texto("EXPEDIENTE DE CONSULTA CIUDADANA", M, 128, 10, true, BLANCO);
      d.texto(i.id + "  |  " + tipo + "  |  " + i.tema, M, 160, 11, true, DORADO);
      var y = 190;
      partir(i.titulo, A - 2 * M, 25, true).slice(0, 4).forEach(function (l) { d.texto(l, M, y, 25, true, BLANCO); y += 31; });
      d.texto(i.distrito ? "Distrito de " + i.distrito + ", Lima Metropolitana" : "Alcance nacional", M, Math.min(y + 8, 312), 12, false, BLANCO);
      d.imagen(img[1], M, 352, A - 2 * M, 215);
      var datos = [["ÁMBITO", i.distrito ? "Distrito de " + i.distrito : "Nacional"], [aut.cargo.toUpperCase(), aut.nombre], ["ELABORADO POR", "Equipo editorial de Ciudadano Activo"],
        ["ESTADO", estado], ["PARTICIPACIÓN", U.numero(r.participantes) + " posturas, " + p[0] + " % respalda"], ["PUBLICADA", U.formatoFecha(i.etapas.publicada)]];
      datos.forEach(function (x, k) {
        var cx = M + (k % 2) * ((A - 2 * M) / 2 + 4), cy = 586 + Math.floor(k / 2) * 62, cw = (A - 2 * M) / 2 - 4;
        d.caja(cx, cy, cw, 54, FONDO); d.caja(cx, cy, 3, 54, DORADO);
        d.texto(partir(x[0], cw - 20, 7.5, true)[0], cx + 12, cy + 16, 7.5, true, SUAVE);
        partir(x[1], cw - 20, 10, true).slice(0, 2).forEach(function (l, n) { d.texto(l, cx + 12, cy + 31 + n * 12, 10, true, AZUL); });
      });

      /* Índice (se completa al final) */
      var paginaIndice = d.nueva();

      d.seccion("Presentación y resumen ejecutivo");
      d.texto2([
        "El presente expediente reúne en un solo documento la información necesaria para comprender, discutir y valorar la iniciativa «" + i.titulo + "», identificada con el código " + i.id + ". Su propósito es que cualquier persona, sin necesidad de formación jurídica, pueda saber qué se propone, a quién alcanza, cuánto costaría, cómo se aplicaría y qué argumentos existen a favor y en contra.",
        "La iniciativa se enmarca en el tema de " + i.tema.toLowerCase() + " y tiene como ámbito " + ambito + ". En síntesis, plantea lo siguiente: " + propone,
        "Las principales cifras de referencia son: " + cifras + ". Estas magnitudes permiten dimensionar el alcance de la propuesta y sirven como punto de partida para el seguimiento posterior.",
        "A la fecha de generación de este documento la consulta registra " + U.numero(r.participantes) + " posturas ciudadanas: " + p[0] + " % respalda, " + p[1] + " % observa y " + p[2] + " % rechaza. La consulta es de carácter no vinculante; su valor está en mostrar qué respaldo tiene la propuesta, qué artículos generan dudas y qué cambios sugieren quienes se verían afectados.",
        "El documento se organiza en capítulos que van del problema que se busca atender a las reglas concretas que se proponen, su implementación, su financiamiento, los riesgos identificados y la forma de comprobar los resultados. Se recomienda leer primero este resumen y la exposición de motivos, y luego revisar el articulado."
      ]);
      d.asegurar(80);
      var cw = (A - 2 * M - 16) / 3;
      i.cifras.slice(0, 3).forEach(function (c, k) {
        var cx = M + k * (cw + 8);
        d.caja(cx, d.y, cw, 60, AZUL);
        d.texto(c[0], cx + 12, d.y + 27, 17, true, DORADO);
        partir(c[1], cw - 20, 8.5).slice(0, 2).forEach(function (l, n) { d.texto(l, cx + 12, d.y + 43 + n * 10, 8.5, false, BLANCO); });
      });
      d.y += 76;

      d.seccion("Exposición de motivos");
      d.subtitulo("El problema que se busca atender");
      d.texto2([tema.problema, "En " + ambito + ", la iniciativa identifica como población afectada: " + afecta + " Reconocer quiénes viven el problema es el primer paso para diseñar una respuesta proporcionada y para saber a quién consultar durante su ejecución."]);
      d.subtitulo("Por qué es necesario actuar");
      d.texto2([tema.justificacion, "Frente a esa situación, la propuesta consiste en lo siguiente: " + propone + " No se trata de una medida aislada, sino de un conjunto de reglas que asignan responsables, fijan condiciones y establecen cómo informar a la ciudadanía.",
        "De no adoptarse medidas, es razonable esperar que las dificultades descritas se mantengan o se agraven, que los esfuerzos sigan dependiendo de acciones puntuales y que no exista una forma ordenada de exigir resultados. La iniciativa busca precisamente dar continuidad y hacer verificable la respuesta pública."]);
      d.subtitulo("Aportes esperados");
      d.vinetas(favor.map(function (c) { return c.texto + " (" + c.fuente + ")"; }));

      d.seccion(i.distrito ? "El distrito y su autoridad" : "Ámbito nacional y conducción");
      d.imagen(img[4], M, d.y, A - 2 * M, 170); d.y += 188;
      var tx = img[3] ? M + 98 : M, arriba = d.y;
      if (img[3]) { d.imagen(img[3], M, arriba, 82, 82); }
      d.texto(aut.cargo, tx, arriba + 12, 9, true, SUAVE);
      d.texto(partir(aut.nombre, A - M - tx, 14, true)[0], tx, arriba + 31, 14, true, AZUL);
      if (aut.detalle) { d.texto(partir(aut.detalle, A - M - tx, 9.5)[0], tx, arriba + 47, 9.5, false, TEXTO); }
      var extra = i.distrito ? [aut.info.poblacion ? "Población aproximada: " + U.numero(aut.info.poblacion) + " habitantes" : "", aut.info.superficie ? "Superficie: " + aut.info.superficie + " km2" : ""].filter(Boolean).join("  |  ") : "Los proyectos de ley se debaten en la Cámara de Diputados y el Senado.";
      d.texto(partir(extra, A - M - tx, 9.5)[0] || "", tx, arriba + 63, 9.5, false, TEXTO);
      d.y = arriba + 100;
      d.texto2(i.distrito ? [
        aut.info.resena || ("El distrito de " + i.distrito + " forma parte de Lima Metropolitana."),
        "La alcaldía dirige la municipalidad, preside el concejo municipal y conduce la ejecución de las ordenanzas que este aprueba. La figura del alcalde o alcaldesa se menciona aquí como referencia del ámbito: no es autora de este expediente ni se le atribuye apoyo u oposición a la iniciativa.",
        "Una ordenanza distrital es aprobada por el concejo municipal y rige dentro del distrito. Por ello, en la plataforma solo los vecinos registrados en " + i.distrito + " dan postura sobre esta consulta; quienes residen en otros distritos pueden aportar observaciones."
      ] : [
        "Un proyecto de ley se debate en el Congreso de la República, conformado en el periodo 2026–2031 por una Cámara de Diputados y un Senado. Las comisiones especializadas estudian la propuesta, recogen opiniones y emiten dictamen antes de su discusión.",
        "Las autoridades mencionadas conducen las cámaras; no son autoras de este expediente ni se les atribuye apoyo u oposición a la iniciativa. Al tratarse de una norma de alcance nacional, cualquier persona registrada puede dar su postura."
      ]);

      d.seccion("Marco normativo de referencia");
      d.texto2(["La iniciativa debe leerse en armonía con el ordenamiento peruano. A continuación se señalan las principales normas de referencia; la lista es orientativa y no reemplaza un informe legal."]);
      var marco = [["Norma", "Relación con la iniciativa"],
        ["Constitución Política del Perú, artículos 2 (inciso 17) y 31", "Reconocen el derecho a participar en los asuntos públicos."],
        i.distrito ? ["Constitución Política del Perú, artículo 194", "Reconoce a las municipalidades como órganos de gobierno local con autonomía."] : ["Constitución Política del Perú, artículo 102", "Señala las atribuciones del Congreso, entre ellas dar leyes."],
        i.distrito ? ["Ley N.° 27972, Orgánica de Municipalidades", "Regula competencias municipales y la aprobación de ordenanzas."] : ["Reglamentos de las Cámaras del Congreso", "Ordenan el trámite de los proyectos de ley."],
        ["Ley N.° 26300, de los Derechos de Participación y Control Ciudadanos", "Desarrolla mecanismos de participación y control."],
        ["Ley N.° 27806, de Transparencia y Acceso a la Información Pública", "Obliga a publicar y entregar información pública."],
        ["Ley N.° 29733, de Protección de Datos Personales", "Protege los datos de las personas, incluida la opinión política como dato sensible."],
        ["Ley N.° 29973, General de la Persona con Discapacidad", "Exige condiciones de accesibilidad y no discriminación."]];
      tema.marco.forEach(function (m) { var q = m.split(", "); marco.push([q[0] + (q.length > 1 ? ", " + q.slice(1).join(", ") : ""), "Norma sectorial vinculada al tema de " + i.tema.toLowerCase() + "."]); });
      d.tabla([250, A - 2 * M - 250], marco);
      d.texto2(["Antes de cualquier aprobación corresponde que las áreas legales competentes verifiquen la vigencia de estas normas, sus modificaciones y reglamentos, así como la competencia de la entidad que ejecutaría la medida.",
        "El principio de legalidad exige que " + responsable + " actúe solo dentro de sus atribuciones. Cuando una parte de la iniciativa requiera la intervención de otra entidad, deberá preverse la coordinación correspondiente."]);

      d.seccion("Objetivos, alcance y beneficiarios");
      d.subtitulo("Objetivo general");
      d.texto2([propone]);
      d.subtitulo("Objetivos específicos");
      d.vinetas(i.articulos.map(function (a) { return "Regular " + a.titulo.toLowerCase() + ": " + a.texto; }));
      d.subtitulo("Alcance");
      d.texto2(["La iniciativa se aplica en " + ambito + ". Comprende las acciones descritas en el articulado, las áreas responsables de ejecutarlas y los mecanismos de información y participación asociados. Quedan fuera de su alcance las materias reservadas por ley a otras entidades."]);
      d.subtitulo("Población beneficiaria y afectada");
      d.texto2([afecta + " Se recomienda prestar especial atención a niñas, niños, personas adultas mayores, personas con discapacidad y quienes tienen menos posibilidades de hacerse oír por los canales habituales."]);

      d.seccion("Texto de la iniciativa, artículo por artículo");
      d.parrafo("En cada artículo, el primer numeral es el texto sometido a consulta; los numerales siguientes y los apartados lo desarrollan con fines explicativos.", { tam: 9, color: SUAVE, despues: 12 });
      i.articulos.forEach(function (a, k) {
        var x = CA.articuloExtenso(i, a), v = ap.filas[k].valores, n = v[0] + v[1] + v[2], q = CA.iniciativas.porcentajes(v);
        if (k > 0) { d.nueva(); }
        d.caja(M, d.y, A - 2 * M, 28, AZUL);
        d.texto(partir("Artículo " + a.n + ". " + a.titulo, A - 2 * M - 24, 13, true)[0], M + 12, d.y + 19, 13, true, BLANCO);
        d.y += 42;
        x.incisos.forEach(function (t, m) {
          d.asegurar(32);
          d.texto(a.n + "." + (m + 1), M, d.y + 10.5, 10.5, true, AZUL);
          d.parrafo(sinMarcas(t), { x: M + 32, w: A - 2 * M - 32, negrita: m === 0, salto: 15.5, despues: 5 });
        });
        d.subtitulo("Explicación");
        d.texto2([x.simple]);
        d.subtitulo("Aplicación");
        d.texto2(x.aplicacion.map(sinMarcas));
        d.subtitulo("Verificación del cumplimiento");
        d.vinetas(x.verificacion);
        d.parrafo(n ? "Opiniones registradas sobre este artículo: " + U.numero(n) + " (Respaldo " + q[0] + " %, Observo " + q[1] + " %, Rechazo " + q[2] + " %)." : "Aún no hay opiniones registradas sobre este artículo.", { tam: 9.5, color: AZUL, negrita: true });
      });

      d.seccion("Plan de implementación");
      d.texto2(["Se propone una implementación gradual en cuatro etapas. Los plazos se cuentan desde la aprobación y deben ajustarse al diagnóstico inicial y a la disponibilidad presupuestal."]);
      d.tabla([95, 230, 100, A - 2 * M - 425], [["Etapa", "Actividades principales", "Responsable", "Plazo"],
        ["1. Preparación", "Designación del área responsable, diagnóstico de la situación de partida, identificación de recursos y publicación del cronograma.", "Gerencia o área designada", "Meses 1 y 2"],
        ["2. Diseño participativo", "Reuniones con las personas afectadas, definición de prioridades, indicadores y metas, y respuesta a las observaciones recibidas.", "Área responsable y organizaciones", "Meses 2 y 3"],
        ["3. Ejecución", "Desarrollo de las acciones previstas en el articulado, empezando por las prioritarias, con supervisión y registro de avances.", "Área ejecutora", "Meses 4 a 9"],
        ["4. Evaluación y ajuste", "Medición de indicadores, informe público, correcciones y decisión sobre continuidad o ampliación.", "Alta dirección y ciudadanía", "Meses 10 a 12"]]);
      d.subtitulo("Coordinaciones necesarias");
      d.texto2(["La ejecución requiere coordinación entre las áreas de planificación, presupuesto, logística, comunicación y la unidad temática competente. Cuando intervengan entidades externas, conviene formalizar acuerdos que precisen responsabilidades, intercambio de información y plazos.",
        "Se recomienda constituir un espacio de seguimiento con representantes vecinales o sociales que se reúna periódicamente, reciba reportes y formule recomendaciones. Sus actas deben ser públicas."]);

      d.seccion("Presupuesto y financiamiento");
      d.texto2([costo, "El presupuesto detallado debe distinguir la inversión inicial de los gastos de operación y mantenimiento. Es habitual que las iniciativas fracasen no por su costo inicial, sino porque no se previó quién sostiene su funcionamiento en los años siguientes."]);
      d.tabla([170, A - 2 * M - 170], [["Componente de costo", "Qué incluye y cómo se controla"],
        ["Estudios y diagnóstico", "Levantamiento de información, consultas y diseño técnico. Se controla con entregables verificables."],
        ["Inversión inicial", "Obras, equipos o implementación del servicio. Se controla con contratos, actas de recepción y fotografías."],
        ["Operación", "Personal, insumos y servicios necesarios cada año. Se controla con reportes de ejecución del gasto."],
        ["Mantenimiento", "Reparaciones y reposiciones. Se controla con un plan y tiempos máximos de atención."],
        ["Comunicación y participación", "Difusión en lenguaje claro y atención de consultas. Se controla con registros de atención."]]);
      d.texto2(["Antes de aprobar la iniciativa corresponde contar con la certificación o previsión presupuestal respectiva y evaluar fuentes complementarias, como convenios o programas existentes, sin trasladar cobros no previstos a la ciudadanía."]);

      d.seccion("Riesgos identificados y medidas de mitigación");
      d.texto2(["Las observaciones recogidas en la consulta se tratan como riesgos que conviene atender antes y durante la ejecución."]);
      var mitig = ["Precisar responsables, protocolos y auditoría periódica, con informes públicos.", "Prever el gasto en el presupuesto multianual y publicar el plan de mantenimiento.", "Revisar los criterios con las personas afectadas y corregirlos con datos actualizados.", "Definir indicadores, metas intermedias y consecuencias ante el incumplimiento."];
      d.tabla([32, 210, 85, A - 2 * M - 327], [["N.°", "Riesgo u observación", "Planteado por", "Mitigación propuesta"]].concat(riesgos.map(function (c, k) { return ["R" + (k + 1), c.texto, c.fuente, mitig[k % mitig.length]]; })));
      d.subtitulo("Otros riesgos habituales de implementación");
      d.vinetas(["Cambios de gestión que interrumpan el cronograma: se mitiga aprobando responsables por función y publicando el estado de avance.", "Baja participación ciudadana: se mitiga con convocatorias en lenguaje claro, horarios accesibles y respuesta visible a los aportes.", "Información desactualizada: se mitiga fijando una frecuencia obligatoria de publicación.", "Exclusión de grupos con menor acceso digital: se mitiga con canales presenciales complementarios."]);

      d.seccion("Seguimiento, indicadores y rendición de cuentas");
      d.texto2(["Toda iniciativa debe poder comprobarse. El indicador central sugerido para este tema es: " + tema.indicador + ". A partir de él se proponen las siguientes mediciones."]);
      d.tabla([150, 190, 90, A - 2 * M - 430], [["Indicador", "Cómo se mide", "Frecuencia", "Meta"],
        ["Avance del cronograma", "Actividades cumplidas sobre actividades programadas.", "Mensual", "90 % o más"],
        ["Ejecución del gasto", "Monto ejecutado sobre monto previsto.", "Trimestral", "Según plan"],
        ["Resultado del tema", tema.indicador.charAt(0).toUpperCase() + tema.indicador.slice(1) + ".", "Trimestral", "Mejora frente a la línea de base"],
        ["Atención de reportes", "Reportes ciudadanos respondidos en plazo.", "Mensual", "95 % o más"],
        ["Satisfacción", "Encuesta breve a personas usuarias o afectadas.", "Semestral", "Tendencia positiva"]]);
      d.texto2(["Los resultados deben publicarse en lenguaje claro y en formato descargable, con la fuente de cada dato. Cuando una meta no se cumpla, el informe explicará las causas y las medidas correctivas.",
        "La rendición de cuentas incluye al menos un espacio anual de preguntas abiertas. Las respuestas se publican junto con los compromisos asumidos, para que puedan revisarse en el siguiente periodo."]);

      d.seccion("Participación ciudadana: resultados de la consulta");
      d.texto2(["La consulta registra " + U.numero(r.participantes) + " posturas. La distribución general es: Respaldo " + p[0] + " %, Observo " + p[1] + " % y Rechazo " + p[2] + " %."]);
      var barraY = d.y, total = A - 2 * M, x0 = M;
      [[p[0], [30, 126, 52]], [p[1], DORADO], [p[2], [192, 57, 43]]].forEach(function (s) { var w = total * s[0] / 100; if (w > 0) { d.caja(x0, barraY, w, 16, s[1]); x0 += w; } });
      d.y += 32;
      d.tabla([225, 70, 70, 70, A - 2 * M - 435], [["Artículo", "Respaldo", "Observo", "Rechazo", "Total"]].concat(ap.filas.map(function (f) { var v = f.valores; return ["Art. " + f.articulo.n + ". " + f.articulo.titulo, String(v[0]), String(v[1]), String(v[2]), String(v[0] + v[1] + v[2])]; })));
      d.texto2(["Estas cifras no equivalen a una votación ni obligan a aprobar o rechazar la propuesta. Sirven para identificar acuerdos, dudas y puntos que requieren mayor explicación o cambios.",
        "Los datos se publican de forma agregada. La postura de cada persona se registra con un seudónimo, separada de su documento de identidad, y los segmentos con pocas respuestas se reservan para proteger el anonimato."]);
      var coms = CA.bd.datos.comentarios.filter(function (c) { return c.iniciativaId === i.id; }).sort(function (a, b) { return b.utiles.length - a.utiles.length; }).slice(0, 6);
      if (coms.length) {
        d.subtitulo("Aportes destacados del debate");
        coms.forEach(function (c) {
          d.parrafo("«" + c.texto + "»", { salto: 15, despues: 1 });
          d.parrafo(c.alias + "  |  " + (c.externo ? "Observación de otro distrito" : c.postura) + "  |  " + (c.articulo ? "Artículo " + c.articulo : "General"), { tam: 8.5, color: SUAVE, despues: 9 });
        });
      }

      d.seccion("Análisis de argumentos");
      d.imagen(img[5], M, d.y, A - 2 * M, 150); d.y += 166;
      [["A favor", favor, "A"], ["Observaciones y riesgos", riesgos, "R"]].forEach(function (g) {
        d.subtitulo(g[0]);
        g[1].forEach(function (c, k) {
          d.asegurar(60);
          d.texto(g[2] + (k + 1), M, d.y + 10.5, 10.5, true, DORADO);
          d.parrafo(c.texto, { x: M + 30, w: A - 2 * M - 30, negrita: true, despues: 1 });
          d.parrafo("Fuente: " + c.fuente + ". " + (g[2] === "A" ? "Para sostener este argumento conviene contar con datos de la situación actual y comparar los resultados después de aplicar la medida." : "Para atender esta observación conviene precisarla en el articulado o en el reglamento, asignando un responsable y un plazo."), { x: M + 30, w: A - 2 * M - 30, tam: 9.5, despues: 9 });
        });
      });

      d.seccion("Preguntas frecuentes y glosario");
      [["¿Esta consulta aprueba la norma?", "No. Es una consulta ciudadana no vinculante. La aprobación corresponde al órgano competente siguiendo su procedimiento."],
       ["¿Quién puede dar su postura?", i.distrito ? "Los vecinos registrados en " + i.distrito + ". Personas de otros distritos pueden aportar observaciones que no suman a los votos." : "Cualquier persona registrada, por tratarse de una iniciativa de alcance nacional."],
       ["¿Puedo cambiar mi postura?", "Sí, hasta el cierre de la consulta. Solo se cuenta una vez."],
       ["¿Se publica mi nombre?", "No, salvo que lo autorices. Los aportes se publican con un nombre inventado."],
       ["¿Cómo sabré qué pasó después?", "Desde la plataforma puedes seguir la iniciativa y recibir aviso cuando exista una respuesta."]].forEach(function (q) { d.subtitulo(q[0]); d.texto2([q[1]]); });
      d.subtitulo("Glosario");
      d.tabla([150, A - 2 * M - 150], [["Término", "Significado"]].concat([[i.distrito ? "Ordenanza" : "Proyecto de ley", i.distrito ? "Norma que aprueba el concejo municipal y rige en el distrito." : "Propuesta de norma que se presenta al Congreso para su debate."], ["Postura", "Opinión ciudadana: Respaldo, Observo o Rechazo."], ["Línea de base", "Situación medida antes de aplicar la iniciativa."], ["Indicador", "Dato que permite comprobar un avance o resultado."], ["Rendición de cuentas", "Informar y responder por lo hecho con recursos públicos."]], tema.glosario));

      d.seccion("Fuentes y referencias");
      var fuentes = [];
      favor.concat(riesgos).forEach(function (c) { if (fuentes.indexOf(c.fuente) === -1) { fuentes.push(c.fuente); } });
      var refs = ["Fuentes citadas en la consulta: " + fuentes.join(", ") + ".", "Constitución Política del Perú y normas señaladas en el capítulo de marco normativo."];
      if (i.distrito && aut.info.fuente) { refs.push("Datos del distrito: Wikipedia, " + decodeURIComponent(aut.info.fuente)); }
      if (i.distrito && aut.info.fotoPagina) { refs.push("Fotografía de la alcaldía: " + aut.info.fotoPagina); }
      else if (i.distrito && aut.info.fotoFuente) { refs.push("Fotografía de la alcaldía: " + aut.info.fotoFuente + "."); }
      if (i.imagenCredito) { refs.push("Fotografía de la iniciativa: " + i.imagenCredito.titulo + ", " + (i.imagenCredito.autor || "autoría en la fuente") + ", " + i.imagenCredito.licencia + " (Wikimedia Commons)."); }
      else { refs.push("Fotografía de la iniciativa: imagen ilustrativa; ver créditos de imágenes en el sitio."); }
      refs.push("Consulta en línea: https://h4nn-sz.github.io/ciudadano-activo/#/iniciativas/" + i.id);
      d.vinetas(refs);
      d.y += 14;
      d.subtitulo("Sobre este documento");
      d.texto2(["Expediente elaborado por Ciudadano Activo, proyecto académico de la Universidad Peruana de Ciencias Aplicadas, con fines de aprendizaje y deliberación. No es una norma aprobada ni un documento emitido por una municipalidad o por el Congreso de la República. El contenido de la iniciativa, sus cifras y argumentos fueron preparados para la plataforma; los datos de autoridades provienen de fuentes públicas y no se les atribuye esta propuesta."]);

      /* Índice */
      d.p = paginaIndice; d.y = M + 22;
      d.titulo("Contenido");
      d.indice.forEach(function (s) {
        d.texto(s.n + ".", M, d.y + 12, 11, true, DORADO);
        d.texto(s.t, M + 34, d.y + 12, 11, false, TEXTO);
        d.texto(String(s.pagina), A - M - ancho(String(s.pagina), 11, true), d.y + 12, 11, true, AZUL);
        d.caja(M, d.y + 22, A - 2 * M, 0.4, DORADO);
        d.y += 31;
      });
      d.y += 10;
      d.imagen(img[5], M, d.y, A - 2 * M, 150);

      return d.generar("Ciudadano Activo  |  " + i.id + "  |  Proyecto académico, documento no oficial");
    });
  }

  return { crear: crear };
})();
