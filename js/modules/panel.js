/* =========================================================
   panel.js — Mi panel del ciudadano (HU-003, HU-005, HU-007,
   HU-012, HU-046) y de la autoridad (HU-018, HU-041, HU-042,
   HU-045).
   ========================================================= */
CA.panel = (function () {
  var U = CA.util, V = CA.validar;
  var pestana = "resumen";
  var metrica = "";
  var preseleccion = "";      // expediente que se abre ya elegido en «Responder»

  var CIUDADANO = [["resumen", "Resumen"], ["perfil", "Mi perfil"], ["preferencias", "Preferencias"], ["alertas", "Alertas"], ["notificaciones", "Notificaciones"], ["privacidad", "Privacidad"], ["liderazgo", "Líder vecinal"]];
  var AUTORIDAD = [["resumen", "Bandeja"], ["publicar", "Publicar borrador"], ["metricas", "Métricas"], ["responder", "Responder"]];

  function mias() {
    var u = CA.sesion.usuario();
    return CA.bd.datos.notificaciones.filter(function (n) { return u && n.seudonimo === u.seudonimo; })
      .sort(function (a, b) { return new Date(b.fecha) - new Date(a.fecha); });
  }

  function listaAvisos(lista) {
    if (!lista.length) { return "<li class='nota'>Todavía no tienes notificaciones.</li>"; }
    return lista.map(function (n) {
      return "<li class='" + (n.leida ? "" : "sin-leer") + "'><a href='" + U.urlSegura(n.enlace) + "' data-notificacion='" + n.id + "'><strong>" + U.esc(n.texto) + "</strong><span>" + U.esc(n.detalle) + " · " + U.formatoFechaHora(n.fecha) + (n.leida ? "" : " · Nueva") + "</span></a></li>";
    }).join("");
  }

  function campana() {
    var lista = mias();
    var nuevas = lista.filter(function (n) { return !n.leida; }).length;
    $("#contador-notificaciones").text(nuevas).prop("hidden", !nuevas);
    $("#btn-campana .solo-lector").text("Notificaciones, " + nuevas + " sin leer");
    $("#lista-campana").html(listaAvisos(lista));
  }

  /* ---------------- Ciudadano ---------------- */
  var vistas = {};

  vistas.resumen = function (u) {
    var seguidas = u.siguiendo.map(function (id) { return CA.bd.iniciativa(id); }).filter(Boolean);
    var delDistrito = CA.bd.datos.iniciativas.filter(function (i) { return i.distrito && i.distrito === u.distrito; });
    return "<div class='kpis'><div><strong>" + CA.bd.datos.posturas.filter(function (p) { return p.seudonimo === u.seudonimo; }).length + "</strong><span>Posturas registradas</span></div>" +
      "<div><strong>" + CA.bd.datos.comentarios.filter(function (c) { return c.autor === u.seudonimo; }).length + "</strong><span>Aportes publicados</span></div>" +
      "<div><strong>" + seguidas.length + "</strong><span>Iniciativas seguidas</span></div></div>" +
      "<h2>" + (u.distrito ? "En " + U.esc(u.distrito) : "Configura tu distrito") + "</h2>" +
      (u.distrito ? "<div class='rejilla'>" + (delDistrito.length ? delDistrito.map(CA.iniciativas.tarjeta).join("") : "<p class='nota'>No hay iniciativas locales por ahora.</p>") + "</div>" :
        "<p><a class='btn btn--principal' href='#/panel/preferencias'>Elegir distrito y temas</a></p>") +
      "<h2>Mis seguimientos</h2><div class='rejilla'>" + (seguidas.length ? seguidas.map(CA.iniciativas.tarjeta).join("") : "<p class='nota'>Usa «Seguir iniciativa» para guardarlas aquí.</p>") + "</div>";
  };

  var OCUPACIONES = ["Estudiante", "Docente o educación", "Salud (medicina, enfermería, obstetricia)", "Ingeniería y tecnología", "Derecho y administración", "Comercio o emprendimiento", "Transporte", "Construcción, obrero o técnico", "Seguridad y servicios", "Trabajo del hogar o cuidado familiar", "Persona jubilada", "Trabajo independiente", "Busco trabajo", "Otro"];

  vistas.perfil = function (u) {
    var pf = u.perfil || {};
    return "<form class='tarjeta formulario formulario--medio' id='form-perfil' novalidate><h2>Mi perfil</h2>" +
      "<p class='ayuda'>Cuenta quién eres para que otros vecinos entiendan desde dónde opinas. Todo es opcional y solo se muestra si lo autorizas.</p>" +
      "<div class='perfil__foto'><span id='perfil-vista'>" + U.avatar(pf.foto, "avatar--grande") + "</span><div>" +
      "<label class='btn btn--secundario' for='perfil-archivo'>" + CA.icono("image") + "Subir foto</label><input type='file' id='perfil-archivo' accept='image/jpeg,image/png,image/webp' class='solo-lector'>" +
      (pf.foto ? " <button type='button' class='btn btn--texto' id='perfil-quitar-foto'>Quitar foto</button>" : "") +
      "<p class='ayuda'>JPG, PNG o WebP de hasta " + CA.config.maximoMB + " MB. Se recorta en cuadrado.</p><p class='error' id='perfil-archivo-error'></p></div></div>" +
      "<div class='campos-dos'><div class='campo'><label for='perfil-categoria'>¿A qué te dedicas?</label><select id='perfil-categoria'><option value=''>Prefiero no decirlo</option>" +
      OCUPACIONES.map(function (o) { return "<option" + (pf.categoria === o ? " selected" : "") + ">" + o + "</option>"; }).join("") + "</select></div>" +
      "<div class='campo'><label for='perfil-detalle'>Detalle (opcional)</label><input type='text' id='perfil-detalle' maxlength='50' value='" + U.esc(pf.detalle || "") + "' placeholder='Ej.: Ingeniería de Sistemas, UPC'></div></div>" +
      "<div class='campo'><label for='perfil-resumen'>Sobre ti (máximo 140 caracteres)</label><textarea id='perfil-resumen' rows='2' maxlength='140' placeholder='Ej.: Vivo en el distrito desde hace 12 años y uso el transporte público a diario.'>" + U.esc(pf.resumen || "") + "</textarea></div>" +
      "<p class='ayuda'>Distrito: <strong>" + U.esc(u.distrito || "sin registrar") + "</strong> (se muestra junto a tus aportes como «Vecino de…»).</p>" +
      "<label class='opcion'><input type='checkbox' id='perfil-publico'" + (pf.publico ? " checked" : "") + "> Mostrar mi foto y resumen junto a mis aportes y propuestas</label>" +
      "<p class='mensaje-formulario' id='perfil-mensaje' role='alert'></p><button type='submit' class='btn btn--principal'>Guardar perfil</button></form>";
  };

  vistas.preferencias = function (u) {
    return "<form class='tarjeta formulario formulario--medio' id='form-preferencias' novalidate><h2>Distrito e intereses</h2><div class='campos-tres'>" +
      "<div class='campo'><label for='pref-dep'>Departamento</label><select id='pref-dep'></select></div><div class='campo'><label for='pref-prov'>Provincia</label><select id='pref-prov'></select></div>" +
      "<div class='campo'><label for='pref-dist'>Distrito</label><select id='pref-dist'></select><p class='error' id='pref-dist-error'></p></div></div>" +
      "<fieldset><legend>Temas de interés</legend><div class='opciones'>" + CA.temas.map(function (t) {
        return "<label class='opcion'><input type='checkbox' name='tema' value='" + t + "'" + (u.temas.indexOf(t) !== -1 ? " checked" : "") + "> " + t + "</label>";
      }).join("") + "</div></fieldset><p class='mensaje-formulario' id='pref-mensaje' role='alert'></p><button type='submit' class='btn btn--principal'>Guardar preferencias</button></form>";
  };

  vistas.alertas = function (u) {
    var a = u.alertas || { distrito: false, temas: [], frecuencia: "inmediata", correo: false };
    var correos = CA.bd.datos.correos.filter(function (c) { return c.para === u.correo; }).slice(-3).reverse();
    return "<form class='tarjeta formulario formulario--medio' id='form-alertas' novalidate><h2>Alertas de iniciativas</h2>" +
      "<label class='opcion'><input type='checkbox' id='alerta-correo'" + (a.correo ? " checked" : "") + "> Recibir alertas por correo</label>" +
      "<label class='opcion'><input type='checkbox' id='alerta-distrito'" + (a.distrito ? " checked" : "") + "> Mi distrito" + (u.distrito ? " (" + U.esc(u.distrito) + ")" : "") + "</label>" +
      "<fieldset><legend>Temas</legend><div class='opciones'>" + CA.temas.map(function (t) { return "<label class='opcion'><input type='checkbox' name='alerta-tema' value='" + t + "'" + (a.temas.indexOf(t) !== -1 ? " checked" : "") + "> " + t + "</label>"; }).join("") + "</div></fieldset>" +
      "<div class='campo'><label for='alerta-frecuencia'>Frecuencia</label><select id='alerta-frecuencia'><option value='inmediata'" + (a.frecuencia === "inmediata" ? " selected" : "") + ">Inmediata</option><option value='semanal'" + (a.frecuencia === "semanal" ? " selected" : "") + ">Resumen semanal</option></select></div>" +
      "<p class='mensaje-formulario' id='alerta-mensaje' role='alert'></p><button type='submit' class='btn btn--principal'>Guardar alertas</button></form>" +
      "<h2>Correos simulados</h2><ul class='lista-avisos'>" + (correos.length ? correos.map(function (c) { return "<li><a href='" + U.urlSegura(c.enlace) + "'><strong>" + U.esc(c.asunto) + "</strong><span>" + U.esc(c.cuerpo) + "</span></a></li>"; }).join("") : "<li class='nota'>Aún no se enviaron correos.</li>") + "</ul>";
  };

  vistas.notificaciones = function () { return "<h2>Notificaciones</h2><ul class='lista-avisos'>" + listaAvisos(mias()) + "</ul>"; };

  vistas.privacidad = function (u) {
    var c = u.consentimiento;
    return "<div class='tarjeta formulario--medio'><h2>Privacidad (Ley N.° 29733)</h2>" +
      (c ? "<p class='resultado'>Consentimiento registrado el " + U.formatoFechaHora(c.fecha) + ".</p><div class='grupo-botones'><button type='button' class='btn btn--secundario' id='btn-constancia'>Descargar constancia</button><button type='button' class='btn btn--texto' id='btn-revocar'>Revocar consentimiento</button></div>" :
        "<p>Aún no otorgaste tu consentimiento. Sin él no puedes registrar posturas ni comentarios.</p><button type='button' class='btn btn--principal' id='btn-consentir'>Revisar y aceptar</button>") +
      "<h3>Cómo protegemos tu postura</h3><ul><li>Tu DNI se guarda como resumen criptográfico.</li><li>La postura usa un identificador seudónimo separado: <code>" + U.esc(u.seudonimo.slice(0, 10)) + "…</code></li><li>Los reportes solo muestran totales.</li></ul></div>";
  };

  vistas.liderazgo = function (u) {
    var l = u.lider;
    if (l && l.estado === "Aprobado") {
      return "<div class='tarjeta formulario--medio'><p class='insignia'>Líder Vecinal Verificado</p><p><strong>" + U.esc(l.organizacion) + "</strong></p></div>";
    }
    if (l) {
      return "<div class='tarjeta formulario--medio'><h2>Solicitud en revisión</h2><p><strong>Estado: En revisión.</strong> El equipo administrador responderá en un plazo máximo de 48 horas hábiles.</p><p class='meta'>Archivo: " + U.esc(l.archivo) + " · " + U.formatoFechaHora(l.fecha) + "</p><button type='button' class='btn btn--texto' id='btn-aprobar-lider'>Demostración: simular aprobación del administrador</button></div>";
    }
    return "<form class='tarjeta formulario formulario--medio' id='form-lider' novalidate><h2>Acreditación de líder vecinal</h2>" +
      "<div class='campo'><label for='lider-organizacion'>Nombre de tu junta u organización</label><input type='text' id='lider-organizacion'><p class='error' id='lider-organizacion-error'></p></div>" +
      "<div class='campo'><label for='lider-archivo'>Resolución o acta (PDF, PNG o JPG, máx. 5 MB)</label><input type='file' id='lider-archivo' accept='.pdf,.png,.jpg,.jpeg'><p class='error' id='lider-archivo-error'></p></div>" +
      "<button type='submit' class='btn btn--principal'>Enviar solicitud de verificación</button></form>";
  };

  /* ---------------- Autoridad ---------------- */
  var oficiales = {};

  function propias(a) {
    return CA.bd.datos.iniciativas.filter(function (i) { return i.autoridad === a.id; });
  }

  /* Las propuestas vecinales son distritales: solo las recibe la alcaldía de su distrito */
  function propuestasDe(a) {
    if (a.cargo !== "Alcalde distrital") { return []; }
    return CA.bd.datos.propuestas.filter(function (p) { return p.estado !== "Reuniendo apoyos" && p.distrito === a.jurisdiccion; })
      .sort(function (x, y) { return (!!x.respuesta - !!y.respuesta) || y.apoyos - x.apoyos; });
  }

  function prefijo(a) { return a.cargo === "Alcalde distrital" ? "ORD" : "PL"; }

  /* Código de expediente sugerido: siguiente número libre con el prefijo del despacho */
  function siguienteCodigo(a) {
    var pre = prefijo(a), mayor = 0, re = new RegExp("^" + pre + "-(\\d+)$");
    CA.bd.datos.iniciativas.map(function (i) { return i.id; })
      .concat(CA.bd.datos.borradores.map(function (b) { return b.codigo; }))
      .forEach(function (c) { var m = re.exec(c); if (m) { mayor = Math.max(mayor, Number(m[1])); } });
    return pre + "-" + ("00000" + (mayor + 1)).slice(pre === "PL" ? -5 : -4);
  }

  oficiales.moderacion = function (a) { return CA.distritos.moderacionHtml(a); };

  oficiales.resumen = function (a) {
    var metas = propuestasDe(a);
    var borradores = CA.bd.datos.borradores.filter(function (b) { return b.autoridad === a.id; });
    var distrital = a.cargo === "Alcalde distrital";
    return "<div class='tarjeta'><p class='insignia'>Cuenta institucional verificada</p><p><strong>" + U.esc(a.nombre) + "</strong> · " + U.esc(a.cargo) + " · " + U.esc(a.jurisdiccion) + (a.comision ? " · " + U.esc(a.comision) : "") + "</p></div>" +
      "<h2>Mis consultas</h2><div class='tabla-desliza'><table><thead><tr><th scope='col'>Iniciativa</th><th scope='col'>Estado</th><th scope='col'>Participantes</th><th scope='col'>Acciones</th></tr></thead><tbody>" +
      propias(a).map(function (i) {
        var revision = CA.iniciativas.estado(i).clase === "revision", titulo = i.id + " · " + U.esc(i.titulo);
        return "<tr><th scope='row'>" + (revision ? "<a href='#/panel/responder/" + U.esc(i.id) + "'>" + titulo + "</a>" : titulo) + "</th><td>" + CA.iniciativas.estado(i).texto + "</td><td>" + CA.bd.resultados(i.id).participantes + "</td><td><a href='#/iniciativas/" + U.esc(i.id) + "'>Ver</a>" +
          (revision ? " · <a href='#/panel/responder/" + U.esc(i.id) + "'>Responder</a>" : "") + " · <button type='button' class='enlace' data-editar-comparativo='" + i.id + "'>Editar comparativo</button></td></tr>";
      }).join("") + "</tbody></table></div>" +
      (borradores.length ? "<h2>Borradores en revisión editorial</h2><ul class='lista-avisos'>" + borradores.map(function (b) {
        return "<li><div><strong>" + U.esc(b.codigo + " · " + b.titulo) + "</strong><span>En revisión editorial independiente · apertura programada al validarse · cierre " + U.formatoFecha(b.cierre) + "</span></div><button type='button' class='btn btn--texto' data-validar='" + b.codigo + "'>Demostración: validar ficha editorial</button></li>";
      }).join("") + "</ul>" : "") +
      "<h2>Propuestas vecinales con meta alcanzada</h2><ul class='lista-avisos'>" + (metas.length ? metas.map(function (p) {
        var info = "<strong>" + U.esc(p.titulo) + "</strong><span>" + U.numero(p.apoyos) + " apoyos · " + U.esc(p.distrito) + " · " + U.esc(p.estado) + "</span>";
        return "<li class='fila-accion'><a href='#/muro/" + U.esc(p.id) + "'>" + info + "</a>" +
          (p.respuesta ? "<span class='etiqueta etiqueta--respondida'>Respondida</span>" : "<a class='btn btn--secundario' href='#/panel/responder/" + U.esc(p.id) + "'>Responder<span class='solo-lector'> a " + U.esc(p.titulo) + "</span></a>") + "</li>";
      }).join("") : "<li class='nota'>" + (distrital ? "Ninguna por ahora." : "Las propuestas vecinales son distritales: las atiende la alcaldía de cada distrito, por eso este despacho no las recibe.") + "</li>") + "</ul>";
  };

  oficiales.publicar = function (a) {
    var codigo = siguienteCodigo(a);
    return "<form class='tarjeta formulario formulario--medio' id='form-borrador' novalidate><h2>Publicar borrador para consulta previa</h2><div class='campos-dos'>" +
      "<div class='campo'><label for='bor-titulo'>Título</label><input type='text' id='bor-titulo'><p class='error' id='bor-titulo-error'></p></div>" +
      "<div class='campo'><label for='bor-codigo'>Código de expediente</label><input type='text' id='bor-codigo' value='" + codigo + "' placeholder='" + codigo + "' aria-describedby='bor-codigo-ayuda bor-codigo-error'><p class='ayuda' id='bor-codigo-ayuda'>Sugerido con el prefijo " + prefijo(a) + "-; puedes modificarlo.</p><p class='error' id='bor-codigo-error'></p></div></div>" +
      "<div class='campos-dos'><div class='campo'><label for='bor-tema'>Tema</label><select id='bor-tema'></select><p class='error' id='bor-tema-error'></p></div>" +
      "<div class='campo'><label for='bor-ambito'>Ámbito territorial</label><select id='bor-ambito'></select><p class='error' id='bor-ambito-error'></p></div></div>" +
      "<div class='campo'><label for='bor-cierre'>Fecha límite de consulta (mínimo 5 días hábiles)</label><input type='date' id='bor-cierre' max='2099-12-31'><p class='error' id='bor-cierre-error'></p></div>" +
      "<div class='campo'><label for='bor-pdf'>Texto articulado en PDF (máx. 5 MB)</label><input type='file' id='bor-pdf' accept='.pdf'><p class='error' id='bor-pdf-error'></p></div>" +
      "<fieldset><legend>Borrador de ficha en lenguaje claro</legend><div class='campo'><label for='bor-propone'>¿Qué propone?</label><textarea id='bor-propone' rows='2' maxlength='600'></textarea><p class='error' id='bor-propone-error'></p></div>" +
      "<div class='campo'><label for='bor-afecta'>¿A quién afecta?</label><textarea id='bor-afecta' rows='2' maxlength='600'></textarea><p class='error' id='bor-afecta-error'></p></div>" +
      "<div class='campo'><label for='bor-costo'>¿Cuál es su impacto o costo?</label><textarea id='bor-costo' rows='2' maxlength='600'></textarea><p class='error' id='bor-costo-error'></p></div></fieldset>" +
      "<button type='submit' class='btn btn--principal'>Enviar a consulta pública</button></form>";
  };

  oficiales.metricas = function (a) {
    var lista = propias(a);
    if (!lista.length) { return "<p class='nota'>Aún no tienes consultas.</p>"; }
    if (!lista.some(function (i) { return i.id === metrica; })) { metrica = lista[0].id; }
    var d = CA.bd.desglose(metrica), ap = CA.bd.aportes(metrica), p = CA.iniciativas.porcentajes(d.general.total);
    function fila(nombre, v) {
      var q = CA.iniciativas.porcentajes(v), n = v[0] + v[1] + v[2];
      return "<tr><th scope='row'>" + U.esc(nombre) + "</th><td>" + n + "</td><td>" + (n ? q[0] + " %" : "—") + "</td><td>" + (n ? q[1] + " %" : "—") + "</td><td>" + (n ? q[2] + " %" : "—") + "</td></tr>";
    }
    function filaAporte(nombre, v, clase) {
      var q = CA.iniciativas.porcentajes(v), n = v[0] + v[1] + v[2];
      return "<tr" + (clase ? " class='" + clase + "'" : "") + "><th scope='row'>" + U.esc(nombre) + "</th><td>" + n + "</td>" + [0, 1, 2].map(function (k) { return "<td>" + v[k] + (n ? " (" + q[k] + " %)" : "") + "</td>"; }).join("") + "</tr>";
    }
    var cab = "<thead><tr><th scope='col'></th><th scope='col'>Participantes</th><th scope='col'>Respaldo</th><th scope='col'>Observo</th><th scope='col'>Rechazo</th></tr></thead>";
    return "<div class='campo formulario--medio'><label for='metrica-iniciativa'>Norma en consulta</label><select id='metrica-iniciativa'>" + lista.map(function (x) { return "<option value='" + x.id + "'" + (x.id === metrica ? " selected" : "") + ">" + x.id + " · " + U.esc(x.titulo) + "</option>"; }).join("") + "</select></div>" +
      "<div class='kpis'><div><strong>" + d.general.participantes + "</strong><span>Participantes verificados</span></div><div><strong>" + p[0] + " %</strong><span>Respaldo</span></div><div><strong>" + p[1] + " %</strong><span>Observo</span></div><div><strong>" + p[2] + " %</strong><span>Rechazo</span></div></div>" +
      "<div class='tabla-desliza'><table id='tabla-aportes'><caption>Posturas por artículo. Quienes no opinaron sobre un artículo concreto se agrupan en «Postura general», así el total coincide con los participantes verificados.</caption>" + cab + "<tbody>" +
      ap.filas.map(function (f) { return filaAporte("Artículo " + f.articulo.n + ". " + f.articulo.titulo, f.valores); }).join("") +
      filaAporte("Postura general (sin artículo específico)", ap.general) +
      filaAporte("Total de participantes verificados", ap.total, "total") + "</tbody></table></div>" +
      "<div class='tabla-desliza'><table><caption>Participación territorial (k ≥ " + CA.config.minimoAnonimato + ")</caption><thead><tr><th scope='col'>Distrito</th><th scope='col'>Participantes</th><th scope='col'>Respaldo</th><th scope='col'>Observo</th><th scope='col'>Rechazo</th></tr></thead><tbody>" +
      d.visibles.map(function (f) { return fila(f.distrito, f.valores); }).join("") +
      (d.reservada.distritos ? "<tr class='reservada'><th scope='row'>Otros distritos / Muestra reservada</th><td>" + d.reservada.total + "</td><td colspan='3'>Muestra agrupada para proteger el anonimato</td></tr>" : "") + "</tbody></table></div>";
  };

  /* Elementos que la autoridad puede responder: consultas cerradas y propuestas con meta */
  function porResponder(a) {
    return {
      consultas: propias(a).filter(function (i) { return !CA.iniciativas.enConsulta(i) && !i.respuesta; }),
      propuestas: propuestasDe(a).filter(function (p) { return !p.respuesta; })
    };
  }

  var TIPOS = ["Respaldo", "Observo", "Rechazo"];
  var filtroAporte = "Todos";

  /* Comentarios y observaciones recibidos, para revisarlos y citarlos sin salir de la pestaña */
  function aportesDe(id) {
    var esPropuesta = /^PV-/.test(id), cuerpo, resumen;
    if (esPropuesta) {
      var p = CA.bd.propuesta(id);
      resumen = "<p><strong>" + U.numero(p.apoyos) + " apoyos</strong> de una meta de " + U.numero(p.meta) + " · " + U.esc(p.distrito) + "</p><p><strong>Problema:</strong> " + U.esc(p.problema) + "</p><p><strong>Solución propuesta:</strong> " + U.esc(p.solucion) + "</p>";
      var cs = (p.comentarios || []).map(function (c, k) { return { clave: id + ":" + k, alias: c.alias, postura: "", articulo: 0, fecha: c.fecha, texto: c.texto }; });
      cuerpo = cs.length ? cs : null;
    } else {
      var d = CA.bd.aportes(id), pc = CA.iniciativas.porcentajes(d.total);
      resumen = "<p><strong>" + U.numero(d.participantes) + " participantes</strong> · Respaldo " + pc[0] + " % · Observo " + pc[1] + " % · Rechazo " + pc[2] + " %</p>";
      var lista = CA.bd.datos.comentarios.filter(function (c) { return c.iniciativaId === id && (filtroAporte === "Todos" || c.postura === filtroAporte); })
        .sort(function (x, y) { return y.utiles.length - x.utiles.length; });
      cuerpo = lista.map(function (c) { return { clave: c.id, alias: c.alias, postura: c.postura, articulo: c.articulo, fecha: c.fecha, texto: c.texto, utiles: c.utiles.length }; });
      resumen += "<p class='meta'>Se muestran " + cuerpo.length + " comentarios publicados de " + U.numero(d.aportes) + " aportes por artículo.</p>";
    }
    var filtro = esPropuesta ? "" : "<div class='campo campo--linea'><label for='res-filtro-aportes'>Mostrar</label><select id='res-filtro-aportes'>" +
      ["Todos"].concat(TIPOS).map(function (t) { return "<option" + (t === filtroAporte ? " selected" : "") + ">" + t + "</option>"; }).join("") + "</select></div>";
    return "<h3>Aportes ciudadanos recibidos</h3>" + resumen + filtro +
      (cuerpo && cuerpo.length ? "<ul class='aportes__lista'>" + cuerpo.map(function (c) {
        return "<li class='aporte'><p class='aporte__cabecera'><strong>" + U.esc(c.alias) + "</strong>" + (c.postura ? " <span class='etiqueta etiqueta--p" + TIPOS.indexOf(c.postura) + "'>" + c.postura + "</span>" : "") +
          "<span class='meta'>" + (c.articulo ? "Artículo " + c.articulo + " · " : "") + U.formatoFecha(c.fecha) + "</span></p><p>" + U.esc(c.texto) + "</p>" +
          "<div class='aporte__acciones'><button type='button' class='btn btn--texto' data-citar='acogidos' data-aporte='" + U.esc(c.clave) + "'>Citar en aportes acogidos</button>" +
          "<button type='button' class='btn btn--texto' data-citar='noacogidos' data-aporte='" + U.esc(c.clave) + "'>Citar en sustento</button></div></li>";
      }).join("") + "</ul>" : "<p class='nota'>" + (esPropuesta ? "Esta propuesta aún no tiene comentarios; el respaldo vecinal es la evidencia principal." : "No hay comentarios con este filtro.") + "</p>");
  }

  function buscarAporte(clave) {
    if (/^PV-/.test(clave)) {
      var m = clave.split(":"), c = CA.bd.propuesta(m[0]).comentarios[Number(m[1])];
      return { alias: c.alias, texto: c.texto, articulo: 0 };
    }
    return CA.bd.datos.comentarios.filter(function (c) { return c.id === clave; })[0];
  }

  oficiales.responder = function (a) {
    var pend = porResponder(a);
    if (!pend.consultas.length && !pend.propuestas.length) { return "<p class='nota'>No tienes consultas cerradas ni propuestas vecinales con meta alcanzada pendientes de respuesta.</p>"; }
    var ids = pend.consultas.map(function (i) { return i.id; }).concat(pend.propuestas.map(function (p) { return p.id; }));
    var elegido = ids.indexOf(preseleccion) !== -1 ? preseleccion : ids[0];
    function opcion(id, texto) { return "<option value='" + id + "'" + (id === elegido ? " selected" : "") + ">" + id + " · " + U.esc(texto) + "</option>"; }
    return "<div class='responder'><form class='tarjeta formulario' id='form-respuesta' novalidate><h2>Respuesta oficial</h2>" +
      "<div class='campo'><label for='res-iniciativa'>Consulta cerrada</label><select id='res-iniciativa'>" +
      (pend.consultas.length ? "<optgroup label='Consultas cerradas'>" + pend.consultas.map(function (i) { return opcion(i.id, i.titulo); }).join("") + "</optgroup>" : "") +
      (pend.propuestas.length ? "<optgroup label='Propuestas vecinales con meta alcanzada'>" + pend.propuestas.map(function (p) { return opcion(p.id, p.titulo); }).join("") + "</optgroup>" : "") + "</select></div>" +
      "<div class='campo'><label for='res-resumen'>Resumen de la decisión</label><textarea id='res-resumen' rows='2' maxlength='800'></textarea><p class='error' id='res-resumen-error'></p></div>" +
      "<div class='campo'><label for='res-acogidos'>Aportes acogidos</label><textarea id='res-acogidos' rows='3' maxlength='1200'></textarea><p class='error' id='res-acogidos-error'></p></div>" +
      "<div class='campo'><label for='res-noacogidos'>Sustento técnico de las observaciones no acogidas</label><textarea id='res-noacogidos' rows='3' maxlength='1200'></textarea><p class='error' id='res-noacogidos-error'></p></div>" +
      "<div class='campo'><label for='res-documento'>Documento de respaldo (opcional, PDF)</label><input type='file' id='res-documento' accept='.pdf'><p class='error' id='res-documento-error'></p></div>" +
      "<button type='submit' class='btn btn--principal'>Publicar respuesta oficial</button></form>" +
      "<aside class='tarjeta aportes' id='res-aportes' aria-label='Aportes ciudadanos recibidos'>" + aportesDe(elegido) + "</aside></div>";
  };

  function pintar(nueva, seleccion) {
    var u = CA.sesion.usuario(), a = CA.sesion.autoridad();
    if (!u && !a) { return; }
    if (seleccion !== undefined) { preseleccion = seleccion; }
    var menu = u ? CIUDADANO : AUTORIDAD.concat(CA.distritos.puedeModerar(a) ? [["moderacion", "Moderación (" + CA.distritos.pendientesDe(a).length + ")"]] : []);
    if (nueva) { pestana = nueva; }
    if (!menu.some(function (m) { return m[0] === pestana; })) { pestana = "resumen"; }
    $("#titulo-panel").text(u ? "Mi panel" : "Panel de autoridad");
    $("#subtitulo-panel").text(u ? "Sesión de " + u.alias + (u.distrito ? " · " + u.distrito : "") : a.cargo + " · " + a.jurisdiccion);
    $("#pestanas-panel").html(menu.map(function (m) { return "<button type='button' role='tab' data-panel='" + m[0] + "' aria-selected='" + (m[0] === pestana) + "'>" + m[1] + "</button>"; }).join(""));
    $("#contenido-panel").html(u ? vistas[pestana](u) : oficiales[pestana](a));
    if (pestana === "preferencias" && u) {
      U.cascada("pref-dep", "pref-prov", "pref-dist", "Selecciona");
      U.fijarUbicacion("pref-dep", "pref-prov", "pref-dist", u);
    }
    if (pestana === "publicar" && a) {
      U.opciones($("#bor-tema"), CA.temas, "Selecciona");
      var ambitos = a.cargo === "Alcalde distrital" ? [a.jurisdiccion] : ["Nacional"];
      U.opciones($("#bor-ambito"), ambitos, "Selecciona");
    }
    campana();
  }

  /* Avisa por correo simulado a quienes tienen alertas que coinciden (HU-012) */
  function avisarSuscritos(ini) {
    CA.bd.datos.usuarios.forEach(function (u) {
      var a = u.alertas;
      if (!a || !((a.distrito && ini.distrito === u.distrito) || a.temas.indexOf(ini.tema) !== -1)) { return; }
      var enlace = "#/iniciativas/" + ini.id;
      CA.bd.datos.notificaciones.push({ id: U.identificador("n"), seudonimo: u.seudonimo, texto: "Nueva consulta que te interesa", detalle: ini.titulo, enlace: enlace, fecha: new Date().toISOString(), leida: false });
      if (a.correo) { CA.bd.datos.correos.push({ para: u.correo, asunto: (a.frecuencia === "semanal" ? "Resumen semanal: " : "Nueva consulta: ") + ini.titulo, cuerpo: "Abre la ficha en lenguaje claro: " + enlace, enlace: enlace }); }
    });
  }

  function enviarBorrador(e) {
    e.preventDefault();
    var a = CA.sesion.autoridad();
    U.limpiarErrores($(this));
    var d = { titulo: $.trim($("#bor-titulo").val()), codigo: $.trim($("#bor-codigo").val()).toUpperCase(), tema: $("#bor-tema").val(), ambito: $("#bor-ambito").val(), cierre: $("#bor-cierre").val(), propone: $.trim($("#bor-propone").val()), afecta: $.trim($("#bor-afecta").val()), costo: $.trim($("#bor-costo").val()) };
    var archivo = $("#bor-pdf")[0].files[0];
    function largo(t, nombre) {
      if (!t) { return "Completa el bloque " + nombre + "."; }
      return t.split(/\s+/).length > 120 ? "Cada bloque admite 120 palabras como máximo." : "";
    }
    var errorCodigo = V.obligatorio(d.codigo, "Código de expediente");
    if (!errorCodigo && (CA.bd.iniciativa(d.codigo) || CA.bd.datos.borradores.some(function (b) { return b.codigo === d.codigo; }))) { errorCodigo = "Ese código ya está registrado."; }
    if (!errorCodigo && !/^[A-Z]{2,4}-\d{3,6}$/.test(d.codigo)) { errorCodigo = "Usa un formato como ORD-0300 o PL-05000."; }
    if (!errorCodigo && d.codigo.indexOf(prefijo(a) + "-") !== 0) { errorCodigo = "Los expedientes de tu despacho usan el prefijo " + prefijo(a) + "- (por ejemplo " + siguienteCodigo(a) + ")."; }
    var errorCierre = !d.cierre ? "Define la fecha límite." : (U.diasHabiles(d.cierre) < 5 ? "El plazo mínimo es de 5 días hábiles para garantizar la participación ciudadana." : "");
    var ok = [
      U.marcarError("bor-titulo", V.obligatorio(d.titulo, "Título")), U.marcarError("bor-codigo", errorCodigo),
      U.marcarError("bor-tema", V.obligatorio(d.tema, "Tema")), U.marcarError("bor-ambito", V.obligatorio(d.ambito, "Ámbito territorial")),
      U.marcarError("bor-cierre", (d.cierre && V.fecha(d.cierre, "la fecha límite", V.hoy(), (new Date().getFullYear() + 2) + "-12-31")) || errorCierre),
      U.marcarError("bor-pdf", archivo ? V.archivo(archivo, ["pdf"], "El articulado debe ser un PDF.") : "Adjunta el texto articulado en PDF."),
      U.marcarError("bor-propone", largo(d.propone, "¿Qué propone?")), U.marcarError("bor-afecta", largo(d.afecta, "¿A quién afecta?")), U.marcarError("bor-costo", largo(d.costo, "de impacto o costo"))
    ].every(Boolean);
    if (!ok) { $("#form-borrador [aria-invalid='true']").first().trigger("focus"); return; }
    d.autoridad = a.id;
    d.cierre = new Date(d.cierre + "T23:59:00").toISOString();
    d.archivo = archivo.name;
    V.contenido(archivo).then(function (problema) {
      if (problema) { U.marcarError("bor-pdf", problema); return null; }
      return leerPdf(archivo);
    }).then(function (contenido) {
      if (contenido === null) { return; }
      d.pdf = contenido;
      CA.bd.datos.borradores.push(d);
      CA.bd.guardar();
      pintar("resumen");
      U.aviso("Borrador registrado. Se notificó al equipo editorial independiente y su apertura quedó programada.");
    });
  }

  /* El navegador solo puede conservar documentos pequeños (menos de 1 MB) */
  function leerPdf(archivo) {
    return new Promise(function (resolver) {
      if (archivo.size > 1048576) { resolver(""); return; }
      var lector = new FileReader();
      lector.onload = function () { resolver(lector.result); };
      lector.onerror = function () { resolver(""); };
      lector.readAsDataURL(archivo);
    });
  }

  /* El equipo editorial valida la ficha y se abre la consulta (HU-041 CA3) */
  function validarBorrador(codigo) {
    var k = -1;
    CA.bd.datos.borradores.forEach(function (b, n) { if (b.codigo === codigo) { k = n; } });
    if (k === -1) { return; }
    var b = CA.bd.datos.borradores.splice(k, 1)[0], local = b.ambito !== "Nacional";
    var ubicacion = { departamento: "", provincia: "" };
    $.each(CA.ubigeo, function (dep, ps) { $.each(ps, function (prov, ds) { if (ds.indexOf(b.ambito) !== -1) { ubicacion = { departamento: dep, provincia: prov }; } }); });
    var ahora = new Date().toISOString();
    var ini = {
      id: b.codigo, tipo: local ? "Ordenanza" : "Proyecto de ley", titulo: b.titulo, tema: b.tema, departamento: ubicacion.departamento, provincia: ubicacion.provincia, distrito: local ? b.ambito : "",
      autoridad: b.autoridad, cierre: b.cierre, etapas: { publicada: ahora, consulta: ahora, revision: null, respuesta: null, final: null }, respuesta: null, pdf: b.pdf || "./assets/docs/expediente-no-disponible.pdf",
      ficha: { propone: b.propone, afecta: b.afecta, costo: b.costo },
      articulos: [{ n: 1, titulo: "Texto presentado", texto: "El articulado completo se encuentra en el documento adjunto: " + b.archivo + "." }],
      comparativo: { respaldo: [{ texto: b.propone, fuente: "Documento presentado, revisado por el equipo editorial (demostración)" }], observacion: [{ texto: "Pendiente de contrastar costos y alcance con la ciudadanía.", fuente: "Equipo editorial independiente (demostración)" }] },
      base: {}
    };
    CA.bd.datos.iniciativas.push(ini);
    avisarSuscritos(ini);
    CA.bd.guardar();
    pintar("resumen");
    U.aviso("Ficha editorial validada: la consulta " + ini.id + " está abierta hasta el " + U.formatoFecha(ini.cierre) + ".");
  }

  /* HU-045 y HU-046: respuesta oficial y notificación a participantes */
  function responder(e) {
    e.preventDefault();
    var a = CA.sesion.autoridad();
    U.limpiarErrores($(this));
    var id = $("#res-iniciativa").val(), archivo = $("#res-documento")[0].files[0];
    var r = { resumen: $.trim($("#res-resumen").val()), acogidos: $.trim($("#res-acogidos").val()), noAcogidos: $.trim($("#res-noacogidos").val()) };
    var ok = [
      U.marcarError("res-resumen", V.obligatorio(r.resumen, "Resumen de la decisión")),
      U.marcarError("res-acogidos", V.obligatorio(r.acogidos, "Aportes acogidos")),
      U.marcarError("res-noacogidos", r.noAcogidos.length >= 20 ? "" : "Explica por qué no se acogen las observaciones (mínimo 20 caracteres) para garantizar transparencia."),
      U.marcarError("res-documento", archivo ? V.archivo(archivo, ["pdf"], "El documento debe ser un PDF.") : "")
    ].every(Boolean);
    if (!ok) { return; }
    (archivo ? V.contenido(archivo) : Promise.resolve("")).then(function (problema) {
      if (problema) { U.marcarError("res-documento", problema); return; }
      enviarRespuesta(a, id, archivo, r);
    });
  }

  function enviarRespuesta(a, id, archivo, r) {
    var ahora = new Date().toISOString(), firma = a.nombre + " · " + a.cargo + " · " + (a.comision || a.jurisdiccion);
    if (/^PV-/.test(id)) {
      var prop = CA.bd.propuesta(id);
      if (!prop || porResponder(a).propuestas.indexOf(prop) === -1) { U.aviso("Esa propuesta no corresponde a tu jurisdicción.", "error"); return; }
      prop.respuesta = $.extend(r, { documento: archivo ? archivo.name : "", autoridad: firma, fecha: ahora });
      prop.estado = CA.muro.RESPONDIDA;
      var interesados = {};
      (prop.apoyadaPor || []).forEach(function (sd) { interesados[sd] = true; });
      if (prop.autorSeudonimo) { interesados[prop.autorSeudonimo] = true; }
      Object.keys(interesados).forEach(function (sd) {
        CA.bd.datos.notificaciones.push({ id: U.identificador("n"), seudonimo: sd, texto: "La autoridad respondió a la propuesta vecinal que apoyaste", detalle: prop.titulo, enlace: "#/muro/" + id, fecha: ahora, leida: false });
      });
      CA.bd.guardar();
      pintar("resumen", "");
      U.aviso("Respuesta oficial publicada en la propuesta. Personas notificadas: " + Object.keys(interesados).length + ".");
      return;
    }
    var ini = CA.bd.iniciativa(id);
    ini.respuesta = $.extend(r, { documento: archivo ? archivo.name : "", autoridad: firma, fecha: ahora });
    ini.etapas.revision = ini.etapas.revision || ini.cierre;
    ini.etapas.respuesta = ahora;
    var destinos = {};
    CA.bd.datos.posturas.forEach(function (p) { if (p.iniciativaId === id) { destinos[p.seudonimo] = true; } });
    CA.bd.datos.comentarios.forEach(function (c) { if (c.iniciativaId === id) { destinos[c.autor] = true; } });
    CA.bd.datos.usuarios.forEach(function (u) { if (u.siguiendo.indexOf(id) !== -1) { destinos[u.seudonimo] = true; } });
    Object.keys(destinos).forEach(function (s) {
      CA.bd.datos.notificaciones.push({ id: U.identificador("n"), seudonimo: s, texto: "La autoridad publicó una respuesta oficial sobre la iniciativa", detalle: ini.titulo, enlace: "#/iniciativas/" + id + "/respuesta", fecha: ahora, leida: false });
    });
    CA.bd.guardar();
    pintar("resumen");
    U.aviso("Respuesta oficial publicada. Participantes notificados: " + Object.keys(destinos).length + ".");
  }

  function iniciarModulo() {
    var $p = $("#vista-panel");
    $p.on("click", "[data-panel]", function () { window.location.hash = "#/panel/" + $(this).data("panel"); });
    var fotoPerfil = null;     // undefined: sin cambios · "": quitar · "data:...": nueva
    $p.on("change", "#perfil-archivo", function () {
      var a = this.files && this.files[0];
      U.marcarError("perfil-archivo", "");
      if (!a) { return; }
      if (["image/jpeg", "image/png", "image/webp"].indexOf(a.type) === -1) { U.marcarError("perfil-archivo", "Usa una imagen JPG, PNG o WebP."); return; }
      if (a.size > CA.config.maximoMB * 1048576) { U.marcarError("perfil-archivo", "La imagen supera " + CA.config.maximoMB + " MB."); return; }
      var url = URL.createObjectURL(a), img = new Image();
      img.onload = function () {
        var lado = Math.min(img.width, img.height), c = document.createElement("canvas");
        c.width = c.height = 192;
        c.getContext("2d").drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, 192, 192);
        fotoPerfil = c.toDataURL("image/jpeg", 0.82);
        URL.revokeObjectURL(url);
        $("#perfil-vista").html(U.avatar(fotoPerfil, "avatar--grande"));
      };
      img.onerror = function () { URL.revokeObjectURL(url); U.marcarError("perfil-archivo", "No se pudo leer la imagen."); };
      img.src = url;
    });
    $p.on("click", "#perfil-quitar-foto", function () { fotoPerfil = ""; $("#perfil-vista").html(U.avatar("", "avatar--grande")); $(this).remove(); });
    $p.on("submit", "#form-perfil", function (e) {
      e.preventDefault();
      var u = CA.sesion.usuario(), pf = u.perfil || {};
      var categoria = $("#perfil-categoria").val() || "", detalle = $.trim($("#perfil-detalle").val()), resumen = $.trim($("#perfil-resumen").val());
      var ocupacion = [categoria, detalle].filter(Boolean).join(" · ");
      if (CA.moderador.esOfensivo(detalle + " " + resumen)) { $("#perfil-mensaje").text("Revisa el texto: contiene expresiones ofensivas."); return; }
      u.perfil = { foto: fotoPerfil === null || fotoPerfil === undefined ? pf.foto || "" : fotoPerfil, categoria: categoria, detalle: detalle, ocupacion: ocupacion, resumen: resumen, publico: $("#perfil-publico").prop("checked") };
      fotoPerfil = null;
      CA.bd.guardar();
      $(document).trigger("sesion:cambio");
      pintar();
      U.aviso(u.perfil.publico ? "Perfil guardado. Se mostrará junto a tus aportes." : "Perfil guardado. Por ahora es privado.");
    });
    $p.on("submit", "#form-preferencias", function (e) {
      e.preventDefault();
      var u = CA.sesion.usuario(), distrito = $("#pref-dist").val();
      var temas = $("input[name='tema']:checked").map(function () { return this.value; }).get();
      $("#pref-mensaje").text("");
      if (!U.marcarError("pref-dist", distrito ? "" : "Selecciona tu distrito de residencia.")) { $("#pref-dist").trigger("focus"); return; }
      if (!temas.length) { $("#pref-mensaje").text("Marca al menos un tema de interés."); return; }
      if (u.distrito && distrito !== u.distrito && u.distritoCambiado) {
        var libre = new Date(new Date(u.distritoCambiado).getTime() + CA.config.diasCambioDistrito * 86400000);
        if (libre > new Date()) {
          $("#pref-mensaje").text("Cambiaste de distrito hace poco. Podrás volver a cambiarlo desde el " + U.formatoFecha(libre.toISOString()) + ". Este límite evita que se cambie de distrito solo para opinar en otro.");
          return;
        }
      }
      if (u.distrito && distrito !== u.distrito) { u.distritoCambiado = new Date().toISOString(); }
      u.departamento = $("#pref-dep").val(); u.provincia = $("#pref-prov").val(); u.distrito = distrito; u.temas = temas;
      CA.bd.guardar();
      $("#orden-iniciativas").val("relevancia");
      CA.iniciativas.pintar(); CA.muro.pintar(); pintar();
      U.aviso("Preferencias guardadas: priorizamos " + distrito + " y tus temas.");
    });
    $p.on("submit", "#form-alertas", function (e) {
      e.preventDefault();
      var u = CA.sesion.usuario();
      var a = { correo: $("#alerta-correo").prop("checked"), distrito: $("#alerta-distrito").prop("checked"), temas: $("input[name='alerta-tema']:checked").map(function () { return this.value; }).get(), frecuencia: $("#alerta-frecuencia").val() };
      $("#alerta-mensaje").text("");
      if (a.distrito && !u.distrito) { $("#alerta-mensaje").text("Registra tu distrito en Preferencias para activar sus alertas."); return; }
      if (a.correo && !a.distrito && !a.temas.length) { $("#alerta-mensaje").text("Elige tu distrito o al menos un tema."); return; }
      var antes = u.alertas && u.alertas.correo;
      u.alertas = a;
      if (a.correo) {
        var ini = CA.bd.datos.iniciativas.filter(function (i) { return CA.iniciativas.enConsulta(i) && ((a.distrito && i.distrito === u.distrito) || a.temas.indexOf(i.tema) !== -1); })[0];
        if (ini) { CA.bd.datos.correos.push({ para: u.correo, asunto: (a.frecuencia === "semanal" ? "Resumen semanal: " : "Alerta: ") + ini.titulo, cuerpo: "Abre la ficha en lenguaje claro: #/iniciativas/" + ini.id, enlace: "#/iniciativas/" + ini.id }); }
      }
      CA.bd.guardar();
      pintar();
      U.aviso(a.correo ? "Alertas activadas (" + (a.frecuencia === "semanal" ? "resumen semanal" : "inmediatas") + ")." : (antes ? "Correos desactivados; las notificaciones internas se mantienen." : "Preferencias de alertas guardadas."));
    });
    $p.on("click", "#btn-consentir", function () { CA.sesion.exigirConsentimiento(); });
    $p.on("click", "#btn-constancia", function () {
      var u = CA.sesion.usuario();
      U.descargarTexto("constancia-consentimiento.txt", "CIUDADANO ACTIVO — Constancia de consentimiento\r\nAlias: " + u.alias + "\r\nIdentificador seudónimo: " + u.seudonimo + "\r\nNorma: Ley N.° 29733\r\nFecha de aceptación: " + U.formatoFechaHora(u.consentimiento.fecha) + "\r\n");
    });
    $p.on("click", "#btn-revocar", function () {
      CA.sesion.usuario().consentimiento = null;
      CA.bd.guardar();
      pintar();
      U.aviso("Consentimiento revocado. No podrás registrar nuevas posturas hasta aceptarlo otra vez.", "info");
    });
    /* HU-003: el archivo se valida al seleccionarlo */
    $p.on("change", "#lider-archivo", function () {
      var a = this.files[0];
      var error = a ? V.archivo(a, ["pdf", "png", "jpg", "jpeg"], "Solo se permiten archivos en formato PDF, PNG o JPG") : "";
      U.marcarError("lider-archivo", error);
      $(this).siblings(".vista-adjunto").remove();
      if (error) { this.value = ""; return; }
      if (!a) { return; }
      var entrada = this;
      V.contenido(a).then(function (problema) {
        if (problema) { U.marcarError("lider-archivo", problema); entrada.value = ""; return; }
        if (/^image\//.test(a.type)) {
          var lector = new FileReader();
          lector.onload = function () { $(entrada).after($("<img class='vista-adjunto' alt='Vista previa del documento'>").attr("src", lector.result)); };
          lector.readAsDataURL(a);
        }
      });
    });
    $p.on("submit", "#form-lider", function (e) {
      e.preventDefault();
      var org = $.trim($("#lider-organizacion").val()), a = $("#lider-archivo")[0].files[0];
      var ok = [U.marcarError("lider-organizacion", V.obligatorio(org, "Nombre de la organización")),
        U.marcarError("lider-archivo", a ? V.archivo(a, ["pdf", "png", "jpg", "jpeg"], "Solo se permiten archivos en formato PDF, PNG o JPG") : "Adjunta tu resolución o acta.")].every(Boolean);
      if (!ok) { return; }
      V.contenido(a).then(function (problema) {
        if (problema) { U.marcarError("lider-archivo", problema); return; }
        CA.sesion.usuario().lider = { estado: "En revisión", organizacion: org, archivo: a.name, fecha: new Date().toISOString() };
        CA.bd.guardar();
        pintar();
        U.aviso("Solicitud enviada: En revisión. Plazo máximo de 48 horas hábiles.");
      });
    });
    $p.on("click", "#btn-aprobar-lider", function () { CA.sesion.usuario().lider.estado = "Aprobado"; CA.bd.guardar(); pintar(); U.aviso("Perfil verificado como Líder Vecinal."); });
    $p.on("click", "[data-editar-comparativo]", function () {
      var id = $(this).data("editar-comparativo");
      U.mensaje("Edición bloqueada", "<p>El cuadro comparativo de <strong>" + U.esc(id) + "</strong> lo redacta un equipo editorial independiente. Como autoridad proponente no puedes editarlo; solo puedes enviar documentación técnica para su evaluación.</p><form id='form-documentacion' class='formulario' novalidate><div class='campo'><label for='doc-tecnico'>Documento técnico (PDF)</label><input type='file' id='doc-tecnico' accept='.pdf'><p class='error' id='doc-tecnico-error'></p></div><button type='submit' class='btn btn--secundario'>Enviar a evaluación editorial</button></form>");
    });
    $(document).on("submit", "#form-documentacion", function (e) {
      e.preventDefault();
      var a = $("#doc-tecnico")[0].files[0];
      if (!U.marcarError("doc-tecnico", a ? V.archivo(a, ["pdf"], "El documento debe ser un PDF.") : "Adjunta el documento técnico.")) { return; }
      V.contenido(a).then(function (problema) {
        if (problema) { U.marcarError("doc-tecnico", problema); return; }
        CA.bd.datos.reportes.push({ fecha: new Date().toISOString(), documento: a.name });
        CA.bd.guardar();
        U.cerrarModal("modal-mensaje");
        U.aviso("Documentación enviada al equipo editorial.");
      });
    });
    $p.on("submit", "#form-borrador", enviarBorrador);
    $p.on("click", "[data-validar]", function () { validarBorrador($(this).data("validar")); });
    $p.on("change", "#metrica-iniciativa", function () { metrica = this.value; pintar(); $("#metrica-iniciativa").trigger("focus"); });
    $p.on("submit", "#form-respuesta", responder);
    $p.on("change", "#res-iniciativa", function () {
      preseleccion = this.value;
      if (window.history && window.history.replaceState) { window.history.replaceState(null, "", "#/panel/responder/" + this.value); }
      $("#res-aportes").html(aportesDe(this.value));
    });
    $p.on("change", "#res-filtro-aportes", function () {
      filtroAporte = this.value;
      $("#res-aportes").html(aportesDe($("#res-iniciativa").val()));
      $("#res-filtro-aportes").trigger("focus");
    });
    $p.on("click", "[data-citar]", function () {
      var c = buscarAporte($(this).data("aporte")), destino = $("#res-" + $(this).data("citar"));
      var cita = "«" + c.texto + "» — " + c.alias + (c.articulo ? ", Art. " + c.articulo : "");
      destino.val($.trim(destino.val()) ? destino.val().replace(/\s+$/, "") + "\n" + cita : cita).trigger("focus");
      U.aviso("Aporte citado en el campo correspondiente.", "info");
    });
    $(document).on("click", "[data-notificacion]", function () {
      var id = $(this).data("notificacion");
      CA.bd.datos.notificaciones.forEach(function (n) { if (n.id === id) { n.leida = true; } });
      CA.bd.guardar();
      $("#panel-campana").prop("hidden", true);
      $("#btn-campana").attr("aria-expanded", "false");
      campana();
    });
  }

  return { iniciarModulo: iniciarModulo, pintar: pintar, campana: campana };
})();
