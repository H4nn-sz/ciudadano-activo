/* =========================================================
   almacen.js — Persistencia local. El sitio es estático
   (GitHub Pages), por eso la "base de datos" vive en el
   navegador de cada persona (localStorage).
   ========================================================= */
class Almacen {
  constructor(clave) {
    this.clave = clave;
    this.datos = null;
  }

  cargar() {
    var guardado = null;
    try {
      guardado = JSON.parse(window.localStorage.getItem(this.clave));
    } catch (e) {
      guardado = null;   // almacenamiento bloqueado o dañado: se usa memoria
    }
    if (guardado && (guardado.version === 3 || guardado.version === 4)) {
      this.datos = guardado;
      this.sanear();
      this.migrar();
      return Promise.resolve();
    }
    return this.sembrar();
  }

  /* Lo guardado en el navegador no es de confianza: otra página del mismo origen
     podría alterarlo. Antes de usarlo se limpian identificadores y direcciones. */
  sanear() {
    var POSTURAS = ["Respaldo", "Observo", "Rechazo", "Observación de otro distrito"];
    function recorrer(o) {
      if (!o || typeof o !== "object") { return; }
      Object.keys(o).forEach(function (k) {
        var v = o[k];
        if (typeof v === "string") {
          if (/^(id|iniciativaId|propuestaId)$/.test(k)) { o[k] = v.replace(/[^A-Za-z0-9_.:\-]/g, ""); }
          else if (/^(foto|url|imagen|enlace)$/.test(k) && v && !CA.util.direccionValida(v)) { o[k] = ""; }
          else if (k === "postura" && v && POSTURAS.indexOf(v) === -1) { o[k] = "Observo"; }
        } else if (k === "fotos" && Array.isArray(v)) {
          o[k] = v.filter(CA.util.direccionValida);
        } else {
          if (k === "articulo" && v && typeof v === "object") { return; }
          recorrer(v);
        }
      });
      if (typeof o.articulo === "string" && o.iniciativaId !== undefined) { o.articulo = Number(o.articulo) || 0; }
    }
    recorrer(this.datos);
  }

  /* Añade las iniciativas distritales nuevas sin borrar cuentas ni posturas guardadas */
  migrar() {
    if (!this.datos.foro) { this.datos.foro = CA.crearForo(); this.guardar(); }
    var ids = {};
    this.datos.iniciativas.forEach(function (i) { ids[i.id] = true; });
    var base = CA.crearIniciativasBase(), todas = CA.iniciativasDistritales(base);
    todas = base.concat(todas);
    var nuevas = todas.filter(function (i) { return !ids[i.id]; });
    var imagenes = {};
    todas.forEach(function (i) { imagenes[i.id] = i; });
    this.datos.iniciativas.forEach(function (i) {
      if (imagenes[i.id] && JSON.stringify(i.aportes) !== JSON.stringify(imagenes[i.id].aportes)) { i.aportes = imagenes[i.id].aportes; i.cambioImagen = true; }
      if (imagenes[i.id] && i.imagen !== imagenes[i.id].imagen) { i.imagen = imagenes[i.id].imagen; i.imagenAlt = imagenes[i.id].imagenAlt; i.imagenCredito = imagenes[i.id].imagenCredito || null; i.cambioImagen = true; }
    });
    /* Nombres de demostración antiguos («Vecino 1234») pasan a nombre y apellido */
    var cambioNombres = false;
    function nuevoNombre(a) {
      var m = /^(Vecino|Vecina) (\d{4})$/.exec(a || "");
      if (!m) { return a; }
      cambioNombres = true;
      return CA.nombreDemo(m[1] === "Vecina", Number(m[2]));
    }
    this.datos.comentarios.forEach(function (c) { c.alias = nuevoNombre(c.alias); (c.respuestas || []).forEach(function (r) { r.alias = nuevoNombre(r.alias); }); });
    this.datos.usuarios.forEach(function (u) { u.alias = nuevoNombre(u.alias); });
    this.datos.propuestas.forEach(function (p) { p.autor = nuevoNombre(p.autor); (p.comentarios || []).forEach(function (c) { c.alias = nuevoNombre(c.alias); }); });
    /* Comentarios de ejemplo para las iniciativas distritales que aún no tienen */
    var conComentarios = {};
    this.datos.comentarios.forEach(function (c) { conComentarios[c.iniciativaId] = true; });
    var sinDebate = todas.filter(function (i) { return /^ORD-1\d{3}$/.test(i.id) && !conComentarios[i.id]; });
    if (sinDebate.length) { this.datos.comentarios = this.datos.comentarios.concat(CA.comentariosDistritales(sinDebate)); cambioNombres = true; }
    /* Las iniciativas nacionales se reescribieron con contexto: se actualizan sus textos */
    var sinTextos = this.datos.textos !== 1;
    if (sinTextos) {
      this.datos.iniciativas.forEach(function (i) {
        var n = imagenes[i.id];
        if (!n || !n.contexto) { return; }
        ["titulo", "ficha", "cifras", "articulos", "comparativo", "contexto", "foco", "aportes"].forEach(function (k) { i[k] = n[k]; });
      });
      this.datos.textos = 1;
    }
    /* Debates de demostración con respuestas entre personas (se añaden una sola vez) */
    var sinDebates = this.datos.debates !== 1;
    if (sinDebates) {
      this.datos.iniciativas = this.datos.iniciativas.concat(nuevas);
      nuevas = [];
      CA.completarDebates(this.datos);
      this.datos.debates = 1;
    }
    if (sinTextos || sinDebates || nuevas.length || cambioNombres || this.datos.version !== 4 || this.datos.iniciativas.some(function (i) { return i.cambioImagen; })) {
      this.datos.iniciativas.forEach(function (i) { delete i.cambioImagen; });
      this.datos.iniciativas = this.datos.iniciativas.concat(nuevas);
      this.datos.version = 4;
      this.guardar();
    }
  }

  sembrar() {
    var yo = this, iniciativasSembradas = CA.crearIniciativas();
    var sal = CA.util.nuevaSal();
    return Promise.all([CA.util.resumir("11111111"), CA.util.resumir("Demo1234", sal)])
      .catch(function (e) { CA.util.aviso(e.message, "error"); return ["", ""]; }).then(function (r) {
      yo.datos = {
        version: 4,
        usuarios: [{
          id: "u-demo", dni: r[0], clave: r[1], sal: sal, correo: "persona.prueba@example.com", nombre: "Persona de Prueba Uno",
          alias: "Diego Salazar", seudonimo: "sd-demo-2048", departamento: "Lima", provincia: "Lima",
          distrito: "Santiago de Surco", temas: ["Seguridad Ciudadana"], consentimiento: null, intentos: 0,
          bloqueadoHasta: 0, lider: null, siguiendo: [], alertas: null
        }],
        iniciativas: iniciativasSembradas,
        comentarios: CA.crearComentarios().concat(CA.comentariosDistritales(iniciativasSembradas.filter(function (i) { return /^ORD-1\d{3}$/.test(i.id); }))),
        propuestas: CA.crearPropuestas(),
        foro: CA.crearForo(),
        posturas: [],
        notificaciones: [],
        correos: [],
        auditoria: [],
        reportes: [],
        borradores: []
      };
      CA.completarDebates(yo.datos);
      yo.datos.debates = 1;
      yo.datos.textos = 1;
      yo.guardar();
    });
  }

  guardar() {
    try {
      window.localStorage.setItem(this.clave, JSON.stringify(this.datos));
    } catch (e) {
      CA.util.aviso("El navegador no permite guardar datos; los cambios se perderán al recargar.", "info");
    }
  }

  restablecer() {
    try { window.localStorage.removeItem(this.clave); window.localStorage.removeItem("ciudadanoActivo.limites"); window.localStorage.removeItem("ciudadanoActivo.terminos"); } catch (e) { /* sin almacenamiento */ }
    return this.sembrar();
  }

  iniciativa(id) {
    return this.datos.iniciativas.filter(function (i) { return i.id === id; })[0];
  }

  propuesta(id) {
    return this.datos.propuestas.filter(function (p) { return p.id === id; })[0];
  }

  autoridad(id) {
    return CA.autoridades.filter(function (a) { return a.id === id; })[0];
  }

  /* Totales agregados de una iniciativa: base de demostración + posturas registradas */
  resultados(iniciativaId) {
    var ini = this.iniciativa(iniciativaId);
    var distritos = {};
    $.each(ini.base || {}, function (d, v) { distritos[d] = [v[0], v[1], v[2]]; });
    $.each(this.datos.posturas, function (i, p) {
      if (p.iniciativaId !== iniciativaId) { return; }
      distritos[p.distrito] = distritos[p.distrito] || [0, 0, 0];
      distritos[p.distrito][["Respaldo", "Observo", "Rechazo"].indexOf(p.postura)]++;
    });
    var total = [0, 0, 0];
    $.each(distritos, function (d, v) {
      for (var k = 0; k < 3; k++) { total[k] += v[k]; }
    });
    return { distritos: distritos, total: total, participantes: total[0] + total[1] + total[2] };
  }

  /* Posturas asociadas a cada artículo (aportes) y «postura general» (el resto de
     participantes), de modo que la suma siempre coincide con los participantes verificados */
  aportes(iniciativaId) {
    var ini = this.iniciativa(iniciativaId), r = this.resultados(iniciativaId);
    var suma = [0, 0, 0], tipos = ["Respaldo", "Observo", "Rechazo"];
    var filas = ini.articulos.map(function (art, k) {
      return { articulo: art, valores: ((ini.aportes && ini.aportes[k]) || [0, 0, 0]).slice() };
    });
    this.datos.comentarios.forEach(function (c) {
      if (c.iniciativaId !== iniciativaId || c.externo) { return; }
      filas.forEach(function (f) { if (f.articulo.n === c.articulo) { f.valores[tipos.indexOf(c.postura)]++; } });
    });
    filas.forEach(function (f) { for (var k = 0; k < 3; k++) { suma[k] += f.valores[k]; } });
    var general = [0, 1, 2].map(function (k) { return Math.max(0, r.total[k] - suma[k]); });
    var aportes = suma[0] + suma[1] + suma[2];
    return { filas: filas, general: general, total: r.total, participantes: r.participantes, aportes: aportes };
  }

  /* Aplica k-anonimato: solo se detallan distritos con 30 o más participantes (HU-032) */
  desglose(iniciativaId) {
    var r = this.resultados(iniciativaId);
    var visibles = [], reservada = { distritos: 0, total: 0 };
    $.each(r.distritos, function (d, v) {
      var n = v[0] + v[1] + v[2];
      if (n >= CA.config.minimoAnonimato) {
        visibles.push({ distrito: d, valores: v, n: n });
      } else if (n > 0) {
        reservada.distritos++;
        reservada.total += n;
      }
    });
    visibles.sort(function (a, b) { return b.n - a.n; });
    return { visibles: visibles, reservada: reservada, general: r };
  }
}

CA.bd = new Almacen("ciudadanoActivo.v3");
