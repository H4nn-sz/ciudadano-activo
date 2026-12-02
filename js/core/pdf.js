/* =========================================================
   pdf.js — Genera en el navegador el expediente en PDF de una
   iniciativa: portada con fotografías, contexto, autoridad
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
  function Documento() { this.paginas = []; this.imagenes = []; this.p = null; this.y = M; }
  Documento.prototype.nueva = function () { this.p = { ops: [], enlaces: [] }; this.paginas.push(this.p); this.y = M + 18; return this.p; };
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
  Documento.prototype.asegurar = function (alto) { if (this.y + alto > H - 60) { this.nueva(); return true; } return false; };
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
      if (k > 0) { yo.caja(0, 0, A, 12, AZUL); yo.caja(0, 12, A, 3, DORADO); }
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
  function crear(i) {
    var U = CA.util, aut = CA.autoridadDelAmbito(i);
    var fondo = i.distrito ? (aut.info.imagen || "./assets/images/hero/congreso-fachada.jpg") : "./assets/images/hero/congreso-fachada.jpg";
    return Promise.all([
      cargarImagen(fondo, A, 330), cargarImagen(i.imagen, A - 2 * M, 215), cargarImagen("./assets/images/brand/isotipo.png", 30, 35), cargarImagen(aut.foto, 82, 82)
    ]).then(function (img) {
      var d = new Documento();
      var r = CA.bd.resultados(i.id), p = CA.iniciativas.porcentajes(r.total), ap = CA.bd.aportes(i.id);
      var estado = CA.iniciativas.enConsulta(i) ? "En consulta hasta el " + U.formatoFecha(i.cierre) : "Consulta cerrada el " + U.formatoFecha(i.cierre);
      var proponente = CA.bd.autoridad(i.autoridad);

      /* Portada */
      d.nueva();
      d.imagen(img[0], 0, 0, A, 330);
      d.caja(0, 0, A, 330, AZUL, true);
      d.caja(M - 6, 30, 42, 47, BLANCO);
      d.imagen(img[2], M, 36, 30, 35);
      d.texto("CIUDADANO ACTIVO", M + 48, 52, 15, true, BLANCO);
      d.texto("Expediente de consulta ciudadana", M + 48, 68, 9, false, BLANCO);
      d.caja(M, 100, 280, 18, DORADO);
      d.texto("DOCUMENTO DE DEMOSTRACIÓN - SIN VALOR OFICIAL", M + 8, 112, 8.5, true, TEXTO);
      d.texto(i.id + "  |  " + (i.distrito ? "Ordenanza distrital" : "Proyecto de ley") + "  |  " + i.tema, M, 160, 11, true, DORADO);
      var y = 190;
      partir(i.titulo, A - 2 * M, 25, true).slice(0, 4).forEach(function (l) { d.texto(l, M, y, 25, true, BLANCO); y += 31; });
      d.texto(i.distrito ? "Distrito de " + i.distrito + ", Lima Metropolitana" : "Alcance nacional", M, Math.min(y + 8, 312), 12, false, BLANCO);
      d.imagen(img[1], M, 352, A - 2 * M, 215);
      var datos = [["ÁMBITO", i.distrito ? "Distrito de " + i.distrito : "Nacional"], [aut.cargo.toUpperCase(), aut.nombre], ["PRESENTADA POR (DEMO)", proponente ? proponente.nombre : "Equipo de la plataforma"],
        ["ESTADO", estado], ["PARTICIPACIÓN", U.numero(r.participantes) + " posturas, " + p[0] + " % respalda"], ["PUBLICADA", U.formatoFecha(i.etapas.publicada)]];
      datos.forEach(function (x, k) {
        var cx = M + (k % 2) * ((A - 2 * M) / 2 + 4), cy = 586 + Math.floor(k / 2) * 62, cw = (A - 2 * M) / 2 - 4;
        d.caja(cx, cy, cw, 54, FONDO); d.caja(cx, cy, 3, 54, DORADO);
        d.texto(partir(x[0], cw - 20, 7.5, true)[0], cx + 12, cy + 16, 7.5, true, SUAVE);
        partir(x[1], cw - 20, 10, true).slice(0, 2).forEach(function (l, n) { d.texto(l, cx + 12, cy + 31 + n * 12, 10, true, AZUL); });
      });

      /* Contexto */
      d.nueva();
      d.titulo("Contexto de la iniciativa");
      [["¿Qué se propone?", i.ficha.propone], ["¿A quién afecta?", i.ficha.afecta], ["¿Cuánto cuesta y cómo se paga?", i.ficha.costo]].forEach(function (x) {
        d.parrafo(x[0], { tam: 12, negrita: true, color: AZUL, despues: 2 });
        d.parrafo(x[1], { despues: 10 });
      });
      d.asegurar(80);
      var cw = (A - 2 * M - 16) / 3;
      i.cifras.slice(0, 3).forEach(function (c, k) {
        var cx = M + k * (cw + 8);
        d.caja(cx, d.y, cw, 60, AZUL);
        d.texto(c[0], cx + 12, d.y + 27, 17, true, DORADO);
        partir(c[1], cw - 20, 8.5).slice(0, 2).forEach(function (l, n) { d.texto(l, cx + 12, d.y + 43 + n * 10, 8.5, false, BLANCO); });
      });
      d.y += 84;
      d.titulo(i.distrito ? "Quién dirige el distrito" : "Quién conduce este ámbito");
      d.asegurar(100);
      var tx = img[3] ? M + 98 : M, arriba = d.y;
      if (img[3]) { d.imagen(img[3], M, arriba, 82, 82); }
      d.texto(aut.cargo, tx, arriba + 12, 9, true, SUAVE);
      d.texto(partir(aut.nombre, A - M - tx, 14, true)[0], tx, arriba + 31, 14, true, AZUL);
      if (aut.detalle) { d.texto(partir(aut.detalle, A - M - tx, 9.5)[0], tx, arriba + 47, 9.5, false, TEXTO); }
      var extra = i.distrito ? [aut.info.poblacion ? "Población aproximada: " + U.numero(aut.info.poblacion) + " habitantes" : "", aut.info.superficie ? "Superficie: " + aut.info.superficie + " km2" : ""].filter(Boolean).join("  |  ") : "Los proyectos de ley se debaten en la Cámara de Diputados y el Senado.";
      d.texto(partir(extra, A - M - tx, 9.5)[0] || "", tx, arriba + 63, 9.5, false, TEXTO);
      d.y = arriba + 98;
      if (aut.info.resena) { d.parrafo(aut.info.resena, { tam: 9.5, color: SUAVE }); }

      /* Artículos */
      d.nueva();
      d.titulo("Texto de la iniciativa, artículo por artículo");
      d.parrafo("El primer numeral de cada artículo es el texto de la consulta; los siguientes lo desarrollan con fines explicativos.", { tam: 9, color: SUAVE, despues: 12 });
      i.articulos.forEach(function (a, k) {
        var x = CA.articuloExtenso(i, a), v = ap.filas[k].valores, n = v[0] + v[1] + v[2], q = CA.iniciativas.porcentajes(v);
        d.asegurar(120);
        d.caja(M, d.y, A - 2 * M, 26, AZUL);
        d.texto(partir("Artículo " + a.n + ". " + a.titulo, A - 2 * M - 24, 12, true)[0], M + 12, d.y + 17, 12, true, BLANCO);
        d.y += 36;
        x.incisos.forEach(function (t, m) {
          d.asegurar(30);
          d.texto(a.n + "." + (m + 1), M, d.y + 10.5, 10.5, true, AZUL);
          d.parrafo(t, { x: M + 32, w: A - 2 * M - 32, negrita: m === 0, despues: 4 });
        });
        d.asegurar(60);
        d.parrafo("En palabras simples: " + x.simple, { tam: 9.5, color: SUAVE, despues: 4 });
        d.parrafo(n ? "Opiniones sobre este artículo: " + U.numero(n) + " (Respaldo " + q[0] + " %, Observo " + q[1] + " %, Rechazo " + q[2] + " %)." : "Aún no hay opiniones sobre este artículo.", { tam: 9, color: AZUL, negrita: true, despues: 16 });
      });

      /* Argumentos */
      d.asegurar(160);
      d.titulo("Argumentos a favor, observaciones y riesgos");
      [["A favor", i.comparativo.respaldo, "A"], ["Observaciones y riesgos", i.comparativo.observacion, "R"]].forEach(function (g) {
        d.parrafo(g[0], { tam: 12, negrita: true, color: AZUL, despues: 4 });
        g[1].forEach(function (c, k) {
          d.asegurar(40);
          d.texto(g[2] + (k + 1), M, d.y + 10.5, 10.5, true, DORADO);
          d.parrafo(c.texto, { x: M + 30, w: A - 2 * M - 30, despues: 0 });
          d.parrafo("Fuente: " + c.fuente, { x: M + 30, w: A - 2 * M - 30, tam: 8.5, color: SUAVE, despues: 8 });
        });
      });

      /* Fuentes */
      d.asegurar(220);
      d.titulo("Fuentes y referencias");
      var fuentes = [];
      i.comparativo.respaldo.concat(i.comparativo.observacion).forEach(function (c) { if (fuentes.indexOf(c.fuente) === -1) { fuentes.push(c.fuente); } });
      var refs = ["Argumentos citados (fuentes de demostración): " + fuentes.join(", ") + ".",
        "Marco de referencia: Ley N.° 29733, de Protección de Datos Personales." + (i.distrito ? " Ley N.° 27972, Orgánica de Municipalidades." : " Reglamentos de las Cámaras del Congreso de la República.")];
      if (i.distrito && aut.info.fuente) { refs.push("Datos del distrito: Wikipedia, " + decodeURIComponent(aut.info.fuente)); }
      if (i.distrito && aut.info.fotoPagina) { refs.push("Fotografía de la alcaldía: " + aut.info.fotoPagina); }
      else if (i.distrito && aut.info.fotoFuente) { refs.push("Fotografía de la alcaldía: " + aut.info.fotoFuente + "."); }
      if (i.imagenCredito) { refs.push("Fotografía de la iniciativa: " + i.imagenCredito.titulo + ", " + (i.imagenCredito.autor || "autoría en la fuente") + ", " + i.imagenCredito.licencia + " (Wikimedia Commons)."); }
      else { refs.push("Fotografía de la iniciativa: imagen ilustrativa; ver créditos en el sitio."); }
      refs.push("Consulta en línea: https://h4nn-sz.github.io/ciudadano-activo/#/iniciativas/" + i.id);
      refs.forEach(function (t) { d.parrafo("• " + t, { tam: 9.5, despues: 5 }); });
      d.y += 8;
      d.parrafo("Aviso: Ciudadano Activo es un proyecto académico. Este documento es una demostración, no tiene valor legal ni representa a ninguna municipalidad ni al Congreso. Las iniciativas, cifras y argumentos son ficticios; los nombres de autoridades provienen de fuentes públicas y no se les atribuye ninguna de estas propuestas.", { tam: 8.5, color: SUAVE });

      return d.generar("Ciudadano Activo  |  " + i.id + "  |  Documento de demostración sin valor oficial");
    });
  }

  return { crear: crear };
})();
