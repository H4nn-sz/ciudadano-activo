/* =========================================================
   datos.js — Datos de demostración. Las consultas, cifras,
   despachos, alias y comentarios son ficticios.
   ========================================================= */
var CA = window.CA || {};

CA.config = $.extend({
  minutosInactividad: 20,      // HU-008
  minutosBloqueo: 15,          // HU-002
  intentosMaximos: 5,
  edadMinima: 18,
  intentosCodigo: 3,
  intentosRegistro: 3,
  minimoAnonimato: 30,         // HU-032
  maximoMB: 5,                 // HU-003 y HU-037
  diasEntrePropuestas: 7,      // una propuesta vecinal por semana
  reportesPorDia: 2,           // reportes del foro por persona cada 24 horas
  diasCambioDistrito: 30       // el distrito de residencia solo se cambia una vez al mes
}, CA.config || {});

CA.temas = ["Salud", "Educación", "Seguridad Ciudadana", "Transporte", "Ambiente", "Presupuesto"];

CA.iconosTema = {
  "Salud": "heart", "Educación": "book", "Seguridad Ciudadana": "shield",
  "Transporte": "bus", "Ambiente": "leaf", "Presupuesto": "wallet"
};

CA.foto = function (nombre) { return "./assets/images/lugares/" + nombre + ".jpg"; };

/* Departamento > provincia > distritos de Lima Metropolitana (43) */
CA.ubigeo = {
  "Lima": { "Lima": [
    "Ancón", "Ate", "Barranco", "Breña", "Carabayllo",
    "Cercado de Lima", "Chaclacayo", "Chorrillos", "Cieneguilla", "Comas",
    "El Agustino", "Independencia", "Jesús María", "La Molina", "La Victoria",
    "Lince", "Los Olivos", "Lurigancho-Chosica", "Lurín", "Magdalena del Mar",
    "Miraflores", "Pachacámac", "Pucusana", "Pueblo Libre", "Puente Piedra",
    "Punta Hermosa", "Punta Negra", "Rímac", "San Bartolo", "San Borja",
    "San Isidro", "San Juan de Lurigancho", "San Juan de Miraflores", "San Luis", "San Martín de Porres",
    "San Miguel", "Santa Anita", "Santa María del Mar", "Santa Rosa", "Santiago de Surco",
    "Surquillo", "Villa El Salvador", "Villa María del Triunfo"
  ] }
};

/* Población referencial de demostración: define el umbral de apoyos (HU-033) */
CA.poblacion = {
  "Ancón": 43000, "Ate": 700000, "Barranco": 29000, "Breña": 82000,
  "Carabayllo": 215000, "Cercado de Lima": 270000, "Chaclacayo": 43000, "Chorrillos": 330000,
  "Cieneguilla": 40000, "Comas": 520000, "El Agustino": 190000, "Independencia": 210000,
  "Jesús María": 70000, "La Molina": 180000, "La Victoria": 170000, "Lince": 55000,
  "Los Olivos": 380000, "Lurigancho-Chosica": 240000, "Lurín": 85000, "Magdalena del Mar": 55000,
  "Miraflores": 98000, "Pachacámac": 130000, "Pucusana": 15000, "Pueblo Libre": 80000,
  "Puente Piedra": 350000, "Punta Hermosa": 7000, "Punta Negra": 8000, "Rímac": 165000,
  "San Bartolo": 8000, "San Borja": 112000, "San Isidro": 60000, "San Juan de Lurigancho": 1100000,
  "San Juan de Miraflores": 400000, "San Luis": 57000, "San Martín de Porres": 700000, "San Miguel": 160000,
  "Santa Anita": 220000, "Santa María del Mar": 1500, "Santa Rosa": 20000, "Santiago de Surco": 360000,
  "Surquillo": 90000, "Villa El Salvador": 400000, "Villa María del Triunfo": 440000
};

/* Padrón simulado del servicio oficial de identidad (HU-001) */
CA.padron = {
  "11111111": { digito: "1", emision: "2020-03-15", nacimiento: "1995-04-12", nombre: "Persona de Prueba Uno" },
  "22222222": { digito: "2", emision: "2021-05-10", nacimiento: "1998-07-25", nombre: "Persona de Prueba Dos" },
  "33333333": { digito: "3", emision: "2019-08-22", nacimiento: "1990-11-03", nombre: "Persona de Prueba Tres" },
  "55555555": { digito: "5", emision: "2023-01-18", nacimiento: "2001-09-09", nombre: "Persona de Prueba Cinco" },
  "44444444": { digito: "4", emision: "2022-11-03", nacimiento: "2012-05-20", nombre: "Persona de Prueba Cuatro" }
};

/* Despachos ficticios que publican las consultas */
CA.autoridades = [
  { id: "a1", nombre: "Alcaldía de demostración", cargo: "Alcalde distrital", jurisdiccion: "Santiago de Surco", comision: "", correo: "alcaldia@surco.gob.pe", dni: "10203040", nacimiento: "1974-06-18" },
  { id: "a2", nombre: "Despacho de demostración", cargo: "Diputado", jurisdiccion: "Lima", comision: "Comisión de Transporte", correo: "despacho@congreso.gob.pe", dni: "40302010", nacimiento: "1971-09-02" },
  { id: "a3", nombre: "Alcaldía Miraflores (demo)", cargo: "Alcalde distrital", jurisdiccion: "Miraflores", comision: "", correo: "" },
  { id: "a4", nombre: "Alcaldía San Miguel (demo)", cargo: "Alcalde distrital", jurisdiccion: "San Miguel", comision: "", correo: "" },
  { id: "a5", nombre: "Despacho de Educación (demo)", cargo: "Senador", jurisdiccion: "Nacional", comision: "Comisión de Educación", correo: "" },
  { id: "a6", nombre: "Alcaldía Villa María del Triunfo (demo)", cargo: "Alcalde distrital", jurisdiccion: "Villa María del Triunfo", comision: "", correo: "" },
  { id: "a7", nombre: "Alcaldía Barranco (demo)", cargo: "Alcalde distrital", jurisdiccion: "Barranco", comision: "", correo: "" },
  { id: "a8", nombre: "Equipo de moderación (demo)", cargo: "Moderador", jurisdiccion: "Lima Metropolitana", comision: "", correo: "moderacion@municipalidad-demo.gob.pe", dni: "50607080", nacimiento: "1990-04-12" }
];

/* Genera una fecha ISO desplazada "dias" respecto de hoy */
CA.fecha = function (dias) {
  var d = new Date();
  d.setDate(d.getDate() + dias);
  d.setHours(23, 59, 0, 0);
  return d.toISOString();
};

/* Reparte, de forma determinista, una parte de las posturas entre los artículos
   (aportes asociados a cada artículo). El resto queda como «postura general». */
CA.repartirAportes = function (base, n, id) {
  var total = [0, 0, 0], semilla = 0, pesos = [], suma = 0, k, j;
  $.each(base || {}, function (d, v) { for (j = 0; j < 3; j++) { total[j] += v[j]; } });
  for (k = 0; k < id.length; k++) { semilla += id.charCodeAt(k); }
  for (k = 0; k < n; k++) { pesos.push(((semilla * (k * k + 3) + k * 7) % 7) + 2); suma += pesos[k]; }
  return pesos.map(function (w, a) {
    return total.map(function (t, p) {
      var sesgo = 0.65 + ((semilla + a * 13 + p * 5) % 8) / 10;      // cada artículo tiene su propio reparto de posturas
      return Math.floor(t * 0.42 * w / suma * sesgo);
    });
  });
};

CA.crearIniciativas = function () {
  /* Constructor compacto de una iniciativa de demostración */
  function iniciativa(o) {
    var u = o.distrito ? ["Lima", "Lima"] : ["", ""];
    /* Una ordenanza distrital solo cuenta posturas de vecinos de su propio distrito */
    var base = o.base;
    if (o.distrito && o.base[o.distrito]) { base = {}; base[o.distrito] = o.base[o.distrito]; }
    return {
      id: o.id, tipo: o.distrito ? "Ordenanza" : "Proyecto de ley", titulo: o.titulo, tema: o.tema,
      imagen: CA.foto(o.foto), imagenAlt: o.alt, departamento: u[0], provincia: u[1], distrito: o.distrito || "",
      autoridad: o.autoridad, cierre: CA.fecha(o.cierra),
      etapas: $.extend({ publicada: CA.fecha(o.inicio), consulta: CA.fecha(o.inicio + 1), revision: null, respuesta: null, final: null }, o.etapas),
      respuesta: o.respuesta || null,
      pdf: o.pdf || "./assets/docs/" + o.id + ".pdf",
      ficha: { propone: o.ficha[0], afecta: o.ficha[1], costo: o.ficha[2] },
      cifras: o.cifras,
      articulos: o.articulos.map(function (a, k) { return { n: k + 1, titulo: a[0], texto: a[1] }; }),
      comparativo: {
        respaldo: o.favor.map(function (a) { return { texto: a[0], fuente: a[1] }; }),
        observacion: o.riesgo.map(function (a) { return { texto: a[0], fuente: a[1] }; })
      },
      contexto: o.contexto ? { problema: o.contexto[0], primero: o.contexto[1], limite: o.contexto[2] } : null,
      foco: o.foco || "",
      base: base,
      aportes: CA.repartirAportes(base, o.articulos.length, o.id)
    };
  }

  return [
    iniciativa({
      id: "ORD-0142", titulo: "Parques iluminados y seguros en Surco", tema: "Seguridad Ciudadana",
      foto: "parque-surco", alt: "Parque público en Santiago de Surco", distrito: "Santiago de Surco", autoridad: "a1", inicio: -10, cierra: 12,
      ficha: [
        "Renovar el alumbrado con luces LED y conectar cámaras a la central de serenazgo en los 24 parques con más incidencias, empezando por los que hoy quedan a oscuras después de las 7 p. m.",
        "A vecinos que usan los parques para caminar, hacer deporte o volver a casa, a personas que pasean mascotas de noche y a los comercios de las calles cercanas.",
        "Inversión estimada de S/ 1,2 millones en dos etapas. El mantenimiento anual se cubre con el presupuesto institucional, sin crear nuevos arbitrios."
      ],
      cifras: [["24", "parques priorizados"], ["S/ 1,2 M", "inversión estimada"], ["8 meses", "plazo de ejecución"]],
      articulos: [
        ["Objeto", "Declárase de interés distrital la renovación del alumbrado y la videovigilancia en las áreas verdes de uso público."],
        ["Priorización", "La gerencia de seguridad ciudadana elaborará en 30 días el padrón de parques priorizados según las incidencias registradas y lo publicará en su portal."],
        ["Protección de datos", "Las grabaciones se conservarán por 30 días y solo accederá a ellas personal autorizado, conforme a la Ley N.° 29733. Cada parque contará con un aviso visible."],
        ["Financiamiento", "El gasto se financia con el presupuesto institucional y no genera nuevos arbitrios."],
        ["Rendición de cuentas", "Cada trimestre se publicará el avance de las obras, el estado de las luminarias y la variación de incidencias por parque."]
      ],
      favor: [
        ["Una mejor iluminación reduce las zonas oscuras de tránsito peatonal.", "Informe técnico municipal"],
        ["Las cámaras conectadas acortan el tiempo de respuesta del serenazgo.", "Aporte de junta vecinal"],
        ["Las luminarias LED consumen menos energía que las actuales.", "Evaluación de eficiencia energética"]
      ],
      riesgo: [
        ["No se precisa quién revisa las grabaciones ni cómo se audita ese acceso.", "Colectivo vecinal"],
        ["El mantenimiento podría superar lo presupuestado desde el tercer año.", "Revisión presupuestal"],
        ["La priorización por incidencias puede postergar parques con subregistro.", "Observatorio ciudadano"]
      ],
      base: { "Santiago de Surco": [560, 260, 190], "San Miguel": [88, 40, 30], "Miraflores": [5, 2, 1], "San Isidro": [3, 3, 2] }
    }),
    iniciativa({
      id: "PL-04521", titulo: "Transporte público accesible, empezando por las rutas más usadas", tema: "Transporte",
      foto: "metropolitano", alt: "Estación del Metropolitano de Lima", autoridad: "a2", inicio: -28, cierra: 2,
      foco: "Primero rutas troncales y paraderos junto a hospitales",
      contexto: [
        "Quien usa silla de ruedas, bastón o va con un coche de bebé depende de que alguien lo ayude a subir. Renovar toda la flota de golpe no es realista para las empresas pequeñas.",
        "Primero las rutas con más pasajeros y los paraderos cercanos a hospitales, postas y colegios; las rutas pequeñas entran en los años siguientes.",
        "No cambia las tarifas ni financia por sí sola veredas o rampas fuera de los paraderos."
      ],
      ficha: [
        "Exigir de forma gradual que las unidades de transporte público tengan rampa o piso bajo, espacios reservados y señalización visual y sonora en cada paradero principal.",
        "A personas con movilidad reducida, adultos mayores, familias con coches de bebé, empresas de transporte y municipalidades que administran paraderos.",
        "La adecuación se reparte en cinco años. Las empresas asumen la renovación de flota con incentivos y el Estado fiscaliza el cumplimiento."
      ],
      cifras: [["5 años", "plazo de adecuación"], ["100 %", "de rutas nuevas accesibles"], ["Anual", "reporte público"]],
      articulos: [
        ["Objeto", "La ley garantiza el acceso al transporte público a las personas con movilidad reducida."],
        ["Plazos", "Las unidades se adecuarán de forma progresiva en un plazo máximo de cinco años, con metas anuales verificables."],
        ["Paraderos", "Los paraderos principales contarán con rampas, señalización en braille y anuncios sonoros."],
        ["Fiscalización", "La autoridad de transporte verificará el cumplimiento y publicará un reporte anual por ruta."]
      ],
      favor: [
        ["Permite viajar con autonomía a más personas.", "Consejo de personas con discapacidad"],
        ["El plazo gradual facilita la renovación de la flota.", "Informe de comisión"],
        ["La señalización sonora beneficia también a quienes tienen baja visión.", "Especialistas en accesibilidad"]
      ],
      riesgo: [
        ["Las rutas pequeñas podrían no costear la renovación sin apoyo.", "Gremio de transportistas"],
        ["No se detalla el presupuesto para adecuar paraderos.", "Revisión técnica"],
        ["Sin sanciones claras, las metas anuales pueden incumplirse.", "Observatorio de movilidad"]
      ],
      base: { "Santiago de Surco": [260, 120, 60], "San Miguel": [210, 95, 50], "San Borja": [120, 40, 30], "Lince": [14, 6, 4] }
    }),
    iniciativa({
      id: "PL-05340", titulo: "Protección del transporte público contra la extorsión", tema: "Seguridad Ciudadana",
      foto: "metropolitano", alt: "Bus del transporte público en un corredor de Lima", autoridad: "a2", inicio: -12, cierra: 21, pdf: "./assets/docs/ORD-0142.pdf",
      foco: "Denuncia reservada y protección en rutas amenazadas",
      contexto: [
        "Choferes y cobradores sufren cobros ilegales bajo amenaza y muchos no denuncian porque temen ser identificados.",
        "Primero las rutas y paraderos con amenazas reportadas, porque la Policía no puede custodiar todas las unidades al mismo tiempo.",
        "No reemplaza la investigación policial y fiscal, ni garantiza custodia permanente a cada unidad."
      ],
      ficha: [
        "Crear un canal de denuncia reservada para choferes, cobradores y empresas de transporte que sufren cobros ilegales, con protección para quien denuncia y sanciones más severas para quienes extorsionan.",
        "A choferes, cobradores y empresas de transporte, a las personas que usan el servicio cada día, a los comercios de los paraderos y a la Policía y la Fiscalía que atienden las denuncias.",
        "Se financia con el presupuesto del sector Interior y no crea nuevos impuestos. Las cifras de esta consulta son de demostración."
      ],
      cifras: [["24 h", "respuesta a cada denuncia"], ["Reservada", "identidad de quien denuncia"], ["Trimestral", "reporte público de casos"]],
      articulos: [
        ["Objeto", "La ley protege a las personas y empresas del transporte público que son víctimas de extorsión y facilita que denuncien sin temor."],
        ["Canal de denuncia reservada", "Se habilita una línea y un formulario en línea con identidad reservada. Cada denuncia recibe un código de seguimiento y una primera respuesta en 24 horas."],
        ["Protección a quien denuncia", "Los choferes y cobradores que denuncian pueden acceder a medidas de protección, como reubicación temporal de ruta y acompañamiento policial."],
        ["Sanciones", "La extorsión contra el transporte público se sanciona con una pena mayor cuando pone en riesgo a pasajeros o paraliza el servicio."],
        ["Rendición de cuentas", "Cada trimestre se publica el número de denuncias recibidas, atendidas y derivadas, sin revelar datos personales."]
      ],
      favor: [
        ["Un canal reservado reduce el miedo a denunciar y permite identificar a las bandas.", "Gremio de transportistas"],
        ["La protección a choferes y cobradores evita que dejen de trabajar por amenazas.", "Defensoría del Pueblo"],
        ["Publicar cifras trimestrales permite exigir resultados a la Policía y la Fiscalía.", "Observatorio ciudadano"]
      ],
      riesgo: [
        ["Sin presupuesto suficiente, la protección de testigos podría quedarse en el papel.", "Revisión presupuestal"],
        ["Una pena mayor por sí sola no basta si la Fiscalía no investiga con rapidez.", "Especialistas en seguridad"],
        ["El canal debe resguardar los datos de quien denuncia para no exponerlo.", "Colectivo de protección de datos"]
      ],
      base: { "San Juan de Lurigancho": [1450, 160, 90], "Comas": [980, 120, 70], "Ate": [860, 110, 60], "Villa El Salvador": [790, 90, 55], "San Martín de Porres": [920, 100, 65], "Los Olivos": [720, 80, 45], "Santiago de Surco": [610, 70, 40], "Lima": [540, 60, 35] }
    }),
    iniciativa({
      id: "ORD-0087", titulo: "Agua y sombra en parques y malecones", tema: "Salud",
      foto: "malecon-miraflores", alt: "Malecón de Miraflores frente al mar", distrito: "Miraflores", autoridad: "a3", inicio: -5, cierra: 18,
      ficha: [
        "Instalar bebederos con filtro y estructuras de sombra en parques y malecones, priorizando los puntos con mayor afluencia de adultos mayores y deportistas.",
        "A adultos mayores, deportistas, niñas y niños, y a quienes trabajan en la vía pública durante las horas de más calor.",
        "30 bebederos y 12 estructuras de sombra financiados con presupuesto distrital, con revisión mensual de filtros."
      ],
      cifras: [["30", "bebederos"], ["12", "puntos de sombra"], ["Mensual", "control del agua"]],
      articulos: [
        ["Objeto", "Dispónese la instalación de puntos de hidratación y sombra en espacios públicos del distrito."],
        ["Ubicación", "Se priorizan lugares con alta afluencia de adultos mayores y zonas deportivas."],
        ["Mantenimiento", "Los filtros se revisan cada mes y el resultado se publica."],
        ["Accesibilidad", "Cada bebedero tendrá una salida a la altura de personas usuarias de silla de ruedas."]
      ],
      favor: [
        ["Previene golpes de calor y deshidratación.", "Posta de salud"],
        ["Reduce la compra de botellas de un solo uso.", "Colectivo ambiental"],
        ["Invita a permanecer y usar más el espacio público.", "Junta vecinal"]
      ],
      riesgo: [
        ["Requiere limpieza frecuente para evitar riesgos sanitarios.", "Vecinos organizados"],
        ["Las estructuras pueden afectar la vista al mar en algunos tramos.", "Residentes del malecón"],
        ["Falta estimar el consumo de agua en verano.", "Revisión técnica"]
      ],
      base: { "Miraflores": [300, 160, 110], "San Isidro": [18, 4, 2], "Santiago de Surco": [20, 10, 6] }
    }),
    iniciativa({
      id: "PL-03310", titulo: "Conectar primero los colegios rurales que no tienen señal", tema: "Educación",
      foto: "escuela-rural", alt: "Escuela rural peruana en la mañana", autoridad: "a5", inicio: -2, cierra: 25,
      foco: "Por etapas · primero los colegios sin señal",
      contexto: [
        "Decir «internet para todos» no basta: el dinero y los técnicos son limitados, incluso en las ciudades hay colegios mal conectados, y en el campo muchos locales ni siquiera tienen energía estable.",
        "Primero los colegios rurales sin ninguna señal y más alejados; después los que tienen una conexión intermitente; al final los que solo necesitan más velocidad.",
        "No promete conectar a todos de inmediato ni reemplaza otras necesidades del local escolar, como agua, techo o docentes."
      ],
      ficha: [
        "No conectar todo a la vez: ordenar los colegios públicos rurales según su aislamiento y atender primero los que no tienen ninguna señal. Mientras llega la conexión, entregarles contenidos educativos que funcionen sin internet.",
        "A estudiantes y docentes de zonas rurales, a las direcciones regionales de educación y a las comunidades que podrían compartir la conexión fuera del horario de clases.",
        "El presupuesto del sector Educación no alcanza para todo en un solo año: se reparte en tres etapas, publicando qué colegios entran en cada una y cuánto cuesta."
      ],
      cifras: [["3 etapas", "según aislamiento"], ["Sin señal", "se atiende primero"], ["Semestral", "avance por colegio"]],
      articulos: [
        ["Objeto", "El Estado conecta por etapas las instituciones educativas públicas rurales, empezando por las que no tienen ninguna señal y están más lejos de la capital provincial."],
        ["Energía", "Antes de instalar la conexión se verifica la energía del local. Donde no sea estable se presupuestan paneles solares y baterías en el mismo proyecto."],
        ["Soporte", "Cada red de colegios cuenta con un técnico que puede acudir en persona, un plazo máximo de reparación y capacitación para docentes."],
        ["Reporte", "Cada seis meses se publica, colegio por colegio, cuáles tienen conexión, a qué velocidad, cuáles siguen pendientes y por qué."],
        ["Etapas y presupuesto", "Mientras un colegio espera su turno recibe contenidos que funcionan sin internet. No se inicia una etapa sin presupuesto asegurado para operar y mantener la anterior."]
      ],
      favor: [
        ["Reduce la brecha digital entre estudiantes.", "Informe educativo"],
        ["Facilita la capacitación continua de docentes.", "Red de maestros rurales"],
        ["La conexión puede servir también a la comunidad.", "Organizaciones comunales"]
      ],
      riesgo: [
        ["El presupuesto es limitado y también hay colegios urbanos con mala conexión que competirán por los mismos recursos.", "Revisión presupuestal"],
        ["Sin energía estable ni mantenimiento, los equipos pueden quedar sin uso.", "Docentes rurales"],
        ["Las zonas más aisladas son las más caras de conectar y podrían volver a postergarse.", "Especialistas en telecomunicaciones"]
      ],
      base: { "San Juan de Lurigancho": [300, 110, 90], "Comas": [170, 70, 60], "Ate": [95, 40, 35], "Lince": [12, 4, 3] }
    }),
    iniciativa({
      id: "PL-05102", titulo: "Salud mental en postas: primera cita en 15 días donde más se espera", tema: "Salud",
      foto: "salud-posta", alt: "Posta médica de atención primaria en Lima", autoridad: "a5", inicio: -15, cierra: 9,
      foco: "Primero las zonas con esperas más largas",
      contexto: [
        "Pedir ayuda y recibir cita semanas o meses después hace que muchas personas abandonen. No hay psicólogos suficientes para cubrir todos los establecimientos a la vez.",
        "Primero los centros de salud con mayor demanda y esperas más largas, y la derivación desde colegios.",
        "No crea hospitales psiquiátricos ni asegura el plazo en todo el país desde el primer año."
      ],
      ficha: [
        "Asegurar atención psicológica en los centros de salud de primer nivel, con citas oportunas, derivación clara y acompañamiento a escuelas.",
        "A pacientes y familias, estudiantes, personal de salud y centros comunitarios.",
        "Implementación por etapas durante tres años, empezando por las zonas con mayor demanda."
      ],
      cifras: [["3 años", "implementación"], ["15 días", "plazo máximo de cita"], ["Anual", "evaluación"]],
      articulos: [
        ["Objeto", "La ley fortalece la atención de salud mental en el primer nivel."],
        ["Citas", "La primera atención se programará en un plazo máximo de 15 días."],
        ["Escuelas", "Los centros coordinarán actividades de prevención con las instituciones educativas."],
        ["Evaluación", "El sector Salud publicará cada año los tiempos de espera por región."]
      ],
      favor: [
        ["Acerca la atención al lugar donde viven las personas.", "Colegio profesional"],
        ["Permite detectar problemas antes de que se agraven.", "Especialistas en prevención"],
        ["Los plazos medibles facilitan el seguimiento.", "Defensa del paciente"]
      ],
      riesgo: [
        ["No hay suficientes profesionales en varias regiones.", "Gremio de salud"],
        ["El plazo de 15 días puede ser difícil sin más presupuesto.", "Revisión presupuestal"],
        ["Falta definir la protección de las historias clínicas.", "Colectivo de pacientes"]
      ],
      base: { "Santiago de Surco": [230, 90, 50], "Chorrillos": [140, 70, 40], "San Miguel": [110, 60, 35] }
    }),
    iniciativa({
      id: "ORD-0160", titulo: "Mercados de abastos ordenados y accesibles", tema: "Salud",
      foto: "mercado", alt: "Puestos de un mercado de abastos en Lima", distrito: "Santiago de Surco", autoridad: "a1", inicio: -7, cierra: 15,
      ficha: [
        "Ordenar pasillos, mejorar el manejo de residuos y habilitar rampas y señalización en los mercados de abastos del distrito.",
        "A comerciantes, compradores, personas con movilidad reducida y vecinos de las zonas de descarga.",
        "Programa de 12 meses con cofinanciamiento municipal y facilidades para los comerciantes."
      ],
      cifras: [["6", "mercados"], ["12 meses", "de programa"], ["50 %", "cofinanciado"]],
      articulos: [
        ["Objeto", "Aprobar el programa de ordenamiento y accesibilidad de mercados de abastos."],
        ["Residuos", "Cada mercado contará con puntos de segregación y un horario de recojo."],
        ["Accesos", "Se habilitarán rampas y pasillos con un ancho libre mínimo."],
        ["Comerciantes", "Las obras se programarán sin suspender la actividad comercial."]
      ],
      favor: [
        ["Mejora la higiene de los alimentos y del entorno.", "Inspección sanitaria"],
        ["Los accesos permiten comprar con autonomía.", "Asociación de adultos mayores"],
        ["Un mercado ordenado atrae más compradores.", "Junta de comerciantes"]
      ],
      riesgo: [
        ["Los puestos pequeños temen asumir costos altos.", "Comerciantes minoristas"],
        ["Las obras pueden reducir las ventas durante meses.", "Vendedores del sector"],
        ["No se indica quién fiscaliza el horario de residuos.", "Vecinos de la zona"]
      ],
      base: { "Santiago de Surco": [210, 120, 90], "Miraflores": [14, 6, 5] }
    }),
    iniciativa({
      id: "ORD-0175", titulo: "Serenazgo con tiempos de respuesta publicados", tema: "Seguridad Ciudadana",
      foto: "serenazgo", alt: "Vehículo de serenazgo en una plaza de Lima", distrito: "San Miguel", autoridad: "a4", inicio: -4, cierra: 20,
      ficha: [
        "Publicar cada mes los tiempos de respuesta del serenazgo por zona y fijar una meta de atención para las llamadas de emergencia.",
        "A residentes, comercios, personal de serenazgo y juntas vecinales.",
        "Se implementa con el sistema de registro actual y capacitación del personal."
      ],
      cifras: [["10 min", "meta de respuesta"], ["Mensual", "publicación"], ["8", "zonas"]],
      articulos: [
        ["Objeto", "Establecer la publicación mensual de los tiempos de respuesta del serenazgo."],
        ["Meta", "La meta de atención de una emergencia es de 10 minutos."],
        ["Datos", "Los reportes se publican sin información que identifique a personas."]
      ],
      favor: [
        ["Permite saber qué zonas necesitan refuerzo.", "Junta vecinal"],
        ["La publicación mensual incentiva a mejorar.", "Observatorio ciudadano"]
      ],
      riesgo: [
        ["Una meta única no considera las distancias de cada zona.", "Personal de serenazgo"],
        ["Los datos pueden registrarse de forma incompleta.", "Revisión técnica"]
      ],
      base: { "San Miguel": [300, 110, 60], "Santiago de Surco": [18, 6, 4] }
    }),
    iniciativa({
      id: "ORD-0188", titulo: "Miradores y áreas verdes de Barranco", tema: "Ambiente",
      foto: "malecon-miraflores", alt: "Malecón con áreas verdes frente al mar en Lima", distrito: "Barranco", autoridad: "a7", inicio: -12, cierra: 6,
      ficha: [
        "Recuperar áreas verdes alrededor de los miradores con riego tecnificado, especies de bajo consumo de agua y senderos accesibles.",
        "A vecinos, visitantes, artesanos y comercios del entorno.",
        "Obra en tres etapas con presupuesto distrital y participación de voluntarios."
      ],
      cifras: [["3", "etapas"], ["40 %", "menos agua"], ["2 km", "de senderos"]],
      articulos: [
        ["Objeto", "Declarar de interés la recuperación ambiental del entorno de los miradores."],
        ["Riego", "Se instalará riego tecnificado y se priorizarán especies nativas."],
        ["Accesos", "Los senderos tendrán pendientes accesibles y señalización."]
      ],
      favor: [
        ["Disminuye el consumo de agua en una zona de poca lluvia.", "Informe ambiental"],
        ["Mejora la experiencia de visitantes y vecinos.", "Asociación de artesanos"]
      ],
      riesgo: [
        ["Las obras pueden afectar la temporada turística.", "Comerciantes"],
        ["Requiere un plan de mantenimiento a largo plazo.", "Revisión técnica"]
      ],
      base: { "Barranco": [150, 48, 32], "Miraflores": [18, 5, 3] }
    }),
    iniciativa({
      id: "ORD-0201", titulo: "Ciclovía protegida en la avenida principal", tema: "Transporte",
      foto: "ciclovia", alt: "Ciclovía separada en una avenida de Lima", distrito: "San Miguel", autoridad: "a1", inicio: -40, cierra: -3,
      etapas: { revision: CA.fecha(-3) },
      ficha: [
        "Separar con elementos físicos una ciclovía en la avenida principal y mejorar los cruces con semáforos y pintura de alta visibilidad.",
        "A ciclistas, peatones, conductores y negocios de la avenida.",
        "Obra por tramos con fondos distritales, sin cerrar por completo la vía."
      ],
      cifras: [["3,4 km", "de recorrido"], ["4 tramos", "de obra"], ["11", "cruces mejorados"]],
      articulos: [
        ["Objeto", "Se aprueba el diseño de una ciclovía protegida en la avenida principal."],
        ["Obra", "La obra se ejecuta por tramos sin cerrar totalmente la vía."],
        ["Cruces", "Los cruces tendrán señalización y fases semafóricas para ciclistas."]
      ],
      favor: [
        ["Aumenta la seguridad de quienes van en bicicleta.", "Estudio vial"],
        ["Ofrece una alternativa de transporte de bajo costo.", "Colectivo ciclista"]
      ],
      riesgo: [
        ["Reduce espacios de estacionamiento.", "Comerciantes"],
        ["Puede aumentar la congestión en horas punta.", "Conductores del sector"]
      ],
      base: { "San Miguel": [330, 140, 230], "Miraflores": [18, 10, 12] }
    }),
    iniciativa({
      id: "PL-02876", titulo: "Entidades públicas sin descartables de plástico, con un año para adaptarse", tema: "Ambiente",
      foto: "reciclaje-estacion", alt: "Estación de reciclaje con contenedores por tipo de residuo", autoridad: "a2", inicio: -90, cierra: -45,
      etapas: { revision: CA.fecha(-45), respuesta: CA.fecha(-20) },
      respuesta: {
        resumen: "Se acoge la propuesta con una excepción para establecimientos de salud.",
        acogidos: "Excepción para emergencias sanitarias y plazo de adecuación de un año.",
        noAcogidos: "No se amplía al sector privado porque requiere una norma distinta.",
        documento: "", autoridad: "Despacho de demostración · Diputado · Comisión de Transporte", fecha: CA.fecha(-20)
      },
      foco: "Solo compras del Estado · un año de adecuación",
      contexto: [
        "Las oficinas públicas compran descartables que se usan unos minutos, aunque existan alternativas reutilizables para gran parte de esos usos.",
        "Primero vasos, cubiertos y envases de comedores y reuniones, que son los más fáciles de reemplazar; salud y emergencias quedan exceptuados.",
        "No obliga a empresas privadas ni a las familias."
      ],
      ficha: [
        "Dejar de comprar vasos, cubiertos y envases de plástico de un solo uso en las entidades públicas y reemplazarlos por alternativas reutilizables.",
        "A entidades públicas, su personal y las empresas proveedoras del Estado.",
        "Costo neutro estimado a mediano plazo, con un año de adecuación."
      ],
      cifras: [["1 año", "de adecuación"], ["Estatal", "alcance"], ["Respondida", "estado"]],
      articulos: [
        ["Prohibición", "Las entidades públicas no adquirirán plásticos de un solo uso."],
        ["Excepciones", "Se exceptúan los casos de salud y emergencia."]
      ],
      favor: [
        ["Disminuye los residuos en las entidades.", "Informe ambiental"],
        ["El Estado puede impulsar a proveedores sostenibles.", "Red de reciclaje"]
      ],
      riesgo: [
        ["Necesita alternativas disponibles en provincias.", "Proveedores"],
        ["El lavado de reutilizables eleva el consumo de agua.", "Revisión técnica"]
      ],
      base: { "Santiago de Surco": [380, 110, 80], "Jesús María": [70, 20, 15] }
    }),
    iniciativa({
      id: "ORD-0055", titulo: "Presupuesto participativo con seguimiento público", tema: "Presupuesto",
      foto: "municipalidad-lima", alt: "Municipalidad de Lima, sede de la gestión municipal", distrito: "Villa María del Triunfo", autoridad: "a6", inicio: -8, cierra: 9,
      pdf: "./assets/docs/expediente-no-disponible.pdf",
      ficha: [
        "Publicar cada mes el avance físico y financiero de las obras elegidas en el presupuesto participativo.",
        "A vecinos que priorizan obras, comités de vigilancia y gerencias municipales.",
        "Se implementa con personal existente."
      ],
      cifras: [["Mensual", "publicación"], ["2", "audiencias al año"], ["S/ 0", "costo adicional"]],
      articulos: [
        ["Seguimiento", "La municipalidad publicará el avance físico y financiero de cada obra."],
        ["Rendición", "Habrá una audiencia de rendición cada semestre."]
      ],
      favor: [
        ["Permite controlar el uso del presupuesto.", "Comité de vigilancia"],
        ["Genera confianza en el proceso participativo.", "Organizaciones sociales"]
      ],
      riesgo: [
        ["Aumenta la carga administrativa.", "Gerencia municipal"],
        ["Los reportes técnicos pueden ser difíciles de entender.", "Vecinos del distrito"]
      ],
      base: { "Villa María del Triunfo": [140, 55, 40] }
    })
  ];
};

CA.crearComentarios = function () {
  var n = 0;
  function c(iniciativa, articulo, postura, alias, dias, utiles, texto) {
    var votos = [];
    for (var k = 0; k < utiles; k++) { votos.push("demo-" + k); }
    n++;
    var roles = ["Estudiante de Ingeniería", "Docente de primaria", "Comerciante de mercado", "Técnica o técnico de enfermería", "Contabilidad y finanzas", "Familia con hijos en edad escolar", "Persona jubilada", "Arquitectura y urbanismo", "Medicina, UNMSM", "Transporte público", "Diseño gráfico", "Estudiante de Derecho"];
    var lugares = { "ORD-0142": "Santiago de Surco", "ORD-0087": "Miraflores", "ORD-0160": "Santiago de Surco", "ORD-0175": "San Miguel", "ORD-0188": "Barranco", "ORD-0201": "San Miguel", "PL-04521": "Lince", "PL-03310": "Comas", "PL-05102": "San Juan de Lurigancho" };
    var contras = [];
    for (var q = 0; q < (n * 7) % 4; q++) { contras.push("demo-nu-" + q); }
    return { id: "c" + n, iniciativaId: iniciativa, articulo: articulo, postura: postura, alias: alias, autor: "demo-autor-" + n, fecha: CA.fecha(-dias), utiles: votos, noUtiles: contras, respuestas: [], texto: texto,
      distrito: lugares[iniciativa] || "Lima", resumen: roles[(n * 5) % roles.length] };
  }
  var lista = [
    c("ORD-0142", 3, "Observo", "Lucía Ramos", 4, 34, "De acuerdo con las cámaras, pero el plazo de conservación debería publicarse en cada parque junto con el nombre del área responsable."),
    c("ORD-0142", 1, "Respaldo", "Raúl Cárdenas", 3, 27, "El parque frente a mi cuadra lleva mucho tiempo sin focos y los fines de semana nadie quiere cruzarlo. Esta mejora hace falta."),
    c("ORD-0142", 4, "Rechazo", "Iván Delgado", 2, 8, "Prefiero que ese presupuesto se destine primero a más serenos caminando por la zona y después a cámaras."),
    c("ORD-0142", 2, "Observo", "Patricia Vega", 2, 19, "La priorización debería considerar también los reportes de las juntas vecinales, porque muchos hechos no se denuncian."),
    c("ORD-0142", 5, "Respaldo", "Sergio Chávez", 1, 11, "Publicar el estado de las luminarias cada trimestre permitiría exigir que se reparen a tiempo."),
    c("PL-04521", 3, "Respaldo", "Fiorella Díaz", 6, 41, "Los anuncios sonoros en paraderos ayudarían muchísimo a mi padre, que tiene baja visión."),
    c("PL-04521", 2, "Observo", "Héctor Ríos", 5, 22, "Cinco años es razonable, pero deberían exigirse metas desde el primer año para no dejar todo al final."),
    c("PL-04521", 4, "Observo", "Elena Cruz", 3, 15, "El reporte anual debería mostrar los resultados por empresa y por ruta."),
    c("ORD-0087", 2, "Respaldo", "Carlos Mendoza", 2, 17, "En verano el malecón no tiene casi sombra; los puntos de agua serían muy usados."),
    c("ORD-0087", 3, "Observo", "Valeria Castro", 1, 9, "Propongo que el resultado del control de los filtros tenga un código QR en cada bebedero."),
    c("PL-03310", 2, "Respaldo", "Rosa Huamán", 1, 12, "Sin paneles solares muchas escuelas no podrán usar la conexión, así que este artículo es clave."),
    c("PL-05340", 2, "Respaldo", "Jorge Ramírez", 2, 38, "Manejo una combi y llevo meses pagando cupos por miedo. Poder denunciar sin dar mi nombre sería un alivio para toda mi ruta."),
    c("PL-05340", 3, "Observo", "Rosa Huamán", 1, 24, "La protección está bien, pero debe decir quién la da y por cuánto tiempo; si no, el chofer denuncia y queda expuesto."),
    c("PL-05340", 4, "Respaldo", "Luis Quispe", 1, 17, "Una pena mayor ayuda, siempre que las denuncias terminen en investigaciones y no se archiven."),
    c("PL-05102", 2, "Observo", "Pedro Castillo", 4, 25, "El plazo de quince días debería ser menor para adolescentes derivados desde el colegio."),
    c("ORD-0160", 4, "Observo", "Natalia Soto", 3, 13, "Las obras deberían hacerse por pasillos para que ningún comerciante deje de vender."),
    c("ORD-0175", 2, "Respaldo", "Gustavo Medina", 1, 6, "Tener una meta pública ayuda a saber si el servicio está mejorando."),
    c("ORD-0201", 2, "Observo", "María Quispe", 8, 14, "La obra por tramos debe coordinarse con los comerciantes para no bloquear sus ingresos."),
    c("ORD-0188", 2, "Respaldo", "Camila Rojas", 5, 10, "Las especies nativas necesitan menos riego y conservan el carácter del mirador.")
  ];
  /* Respuestas de ejemplo: así el debate muestra una conversación */
  function responder(id, alias, dias, texto) {
    var com = lista.filter(function (x) { return x.id === id; })[0];
    com.respuestas.push({ id: id + "-r" + (com.respuestas.length + 1), autor: "demo-resp-" + id + com.respuestas.length, alias: alias, fecha: CA.fecha(-dias), texto: texto, distrito: com.distrito });
  }
  responder("c1", "Rosa Huamán", 3, "Coincido: además el cartel podría decir a qué número llamar si falla una cámara.");
  responder("c1", "Diego Salazar", 2, "Yo agregaría que el plazo de 30 días se cumpla; en mi parque ya borraron las grabaciones antes.");
  responder("c3", "Lucía Ramos", 1, "Pero sin cámaras los serenos tampoco pueden probar nada. Creo que se necesitan las dos cosas.");
  responder("c6", "Carlos Mendoza", 4, "Mi padre también usa el transporte con bastón; los anuncios sonoros sí marcan la diferencia.");
  responder("c9", "Sofía Mendoza", 1, "En Miraflores ya hay bebederos en el parque Kennedy y se usan bastante.");
  return lista;
};

CA.crearPropuestas = function () {
  function p(o) {
    var evidencias = o.foto ? [{ url: CA.foto(o.foto), alt: o.alt }] : [];
    delete o.foto; delete o.alt;
    return $.extend({ evidencias: evidencias, pdf: "", comentarios: [], apoyadaPor: [], estado: "Reuniendo apoyos", agenda: "" }, o);
  }
  var lista = [
    p({ id: "PV-001", titulo: "Semáforo peatonal frente a los colegios", categoria: "Transporte", distrito: "San Isidro", apoyos: 375, meta: 500, creada: CA.fecha(-12), cierre: CA.fecha(18), autor: "Comité de familias", problema: "Cientos de escolares cruzan cada mañana una avenida de alto tránsito sin ningún control.", solucion: "Instalar un semáforo peatonal con botón de llamada y pintar el cruce con alta visibilidad." }),
    p({ id: "PV-002", titulo: "Recuperar el área verde del pasaje central", categoria: "Ambiente", distrito: "Barranco", apoyos: 499, meta: 500, creada: CA.fecha(-25), cierre: CA.fecha(5), autor: "Junta del pasaje", foto: "malecon-miraflores", alt: "Zona verde frente al mar en un distrito de Lima", problema: "El área verde se usa como depósito de desmonte y ya no puede disfrutarse.", solucion: "Retirar el desmonte y sembrar árboles con riego tecnificado." }),
    p({ id: "PV-003", titulo: "Alumbrado en la ruta hacia el paradero", categoria: "Seguridad Ciudadana", distrito: "Santiago de Surco", apoyos: 1640, meta: 2000, creada: CA.fecha(-6), cierre: CA.fecha(24), autor: "Comité vecinal", foto: "alumbrado-calle", alt: "Calle de Lima de noche con alumbrado público", problema: "El recorrido entre el parque y el paradero está a oscuras desde las 6 p. m.", solucion: "Instalar postes LED en tres cuadras y podar los árboles que tapan la luz." }),
    p({ id: "PV-004", titulo: "Campaña de vacunación en parques", categoria: "Salud", distrito: "Miraflores", apoyos: 500, meta: 500, creada: CA.fecha(-30), cierre: CA.fecha(-1), autor: "Adultos mayores del distrito", estado: "Meta alcanzada – Pendiente de respuesta", foto: "salud-vacunacion", alt: "Ingreso a un centro de vacunación en Lima", problema: "Muchos adultos mayores no logran llegar al centro de salud.", solucion: "Programar módulos de vacunación los fines de semana en parques céntricos." }),
    p({ id: "PV-005", titulo: "Estacionamientos para bicicletas en estaciones", categoria: "Transporte", distrito: "Miraflores", apoyos: 312, meta: 500, creada: CA.fecha(-9), cierre: CA.fecha(21), autor: "Colectivo ciclista", foto: "ciclovia", alt: "Ciclovía en una avenida de Lima", problema: "Quienes van en bicicleta no tienen dónde dejarla de forma segura.", solucion: "Colocar estacionamientos vigilados junto a las estaciones de transporte." }),
    p({ id: "PV-006", titulo: "Puntos de reciclaje en el mercado", categoria: "Ambiente", distrito: "Santiago de Surco", apoyos: 884, meta: 2000, creada: CA.fecha(-3), cierre: CA.fecha(27), autor: "Comerciantes del sector", foto: "mercado", alt: "Puesto de verduras en un mercado de abastos de Lima", problema: "Los residuos orgánicos se mezclan con cartón y plástico.", solucion: "Habilitar contenedores diferenciados y un horario de recojo selectivo." }),
    p({ id: "PV-007", titulo: "Horario extendido en la biblioteca municipal", categoria: "Educación", distrito: "Villa María del Triunfo", apoyos: 500, meta: 500, creada: CA.fecha(-28), cierre: CA.fecha(2), autor: "Estudiantes del distrito", estado: "Meta alcanzada – Pendiente de respuesta", problema: "La biblioteca cierra antes de que salgan quienes estudian y trabajan.", solucion: "Ampliar la atención hasta las 10 p. m. de lunes a viernes." }),
    p({ id: "PV-008", titulo: "Veredas continuas y rampas cerca de la municipalidad", categoria: "Presupuesto", distrito: "Jesús María", apoyos: 421, meta: 1000, creada: CA.fecha(-14), cierre: CA.fecha(16), autor: "Vecinos del centro", foto: "parque-kennedy", alt: "Parque y veredas de un distrito de Lima", problema: "Las veredas rotas dificultan caminar y usar silla de ruedas.", solucion: "Priorizar en el presupuesto participativo la reparación de veredas y rampas." }),
    p({ id: "PV-009", titulo: "Poda y reposición de árboles en las avenidas", categoria: "Ambiente", distrito: "Santiago de Surco", apoyos: 2000, meta: 2000, creada: CA.fecha(-33), cierre: CA.fecha(-3), autor: "Comité de vecinos de Surco", estado: "Meta alcanzada – Pendiente de respuesta", foto: "parque-surco", alt: "Árboles junto a un parque de Santiago de Surco", problema: "Las ramas sin podar tapan el alumbrado y varias avenidas tienen árboles secos.", solucion: "Programar una poda técnica anual y reponer los ejemplares secos con especies de bajo consumo de agua." })
  ];
  /* Comentarios vecinales que acompañan a las propuestas (datos de demostración) */
  var comentarios = {
    "PV-002": [["Lucía Ramos", 20, "El desmonte tapa la acequia y en verano se acumulan los zancudos."], ["Ricardo Vargas", 12, "Podemos aportar mano de obra el fin de semana si el distrito pone el transporte."]],
    "PV-004": [["Rocío Mamani", 26, "Mi mamá no puede caminar hasta el centro de salud; un módulo en el parque le ayudaría mucho."], ["Gustavo Medina", 18, "Pido que se avise con anticipación el horario y las vacunas disponibles."], ["Rosa Huamán", 9, "Sería bueno contar con una silla de espera y sombra para las personas mayores."]],
    "PV-007": [["Álvaro Campos", 22, "Trabajo hasta las 7 p. m. y la biblioteca ya está cerrada cuando llego."], ["Gabriela Núñez", 15, "Más horario también serviría para los estudiantes que preparan exámenes de admisión."]],
    "PV-009": [["Andrea Salas", 30, "Dos árboles secos de mi cuadra pueden caerse con el viento; llevamos años pidiendo que los retiren."], ["Raúl Cárdenas", 21, "Propongo que la poda se haga fuera de la temporada de nidos de las aves."], ["Lucía Ramos", 11, "Que se publique el cronograma por cuadras para que podamos hacer seguimiento."]]
  };
  lista.forEach(function (x) {
    (comentarios[x.id] || []).forEach(function (c) { x.comentarios.push({ alias: c[0], fecha: CA.fecha(-c[1]), texto: c[2] }); });
  });
  return lista;
};

CA.faq = [
  { p: "¿Mi postura es un voto?", r: "No. Es una opinión ciudadana no vinculante que ayuda a la autoridad a decidir con evidencia." },
  { p: "¿Quién puede ver qué opiné?", r: "Nadie ve tu postura individual. Se guarda con un seudónimo separado de tu DNI y solo se publican totales." },
  { p: "¿Quién redacta los pros y contras?", r: "Un equipo editorial cívico independiente. La autoridad que propone la norma no puede editarlos." },
  { p: "¿Puedo escribirle a un parlamentario?", r: "No hay mensajes directos: se saturarían y se prestarían a abusos. Tu respaldo, observación o rechazo en cada iniciativa y propuesta es la forma de hacerte oír; alcaldes y parlamentarios observan esos resultados para debatir qué agregar, modificar o eliminar." },
  { p: "¿Qué pasa cuando una propuesta alcanza la meta?", r: "Pasa a la bandeja de la autoridad con el estado «Meta alcanzada – Pendiente de respuesta»." }
];

CA.quiz = [
  { p: "¿Cuáles son las tres posturas disponibles?", o: ["A favor, en contra y abstención", "Respaldo, Observo y Rechazo", "Me gusta y no me gusta"], c: 1, e: "Respaldo, Observo y Rechazo: expresan tu opinión sin reducirla a un voto." },
  { p: "¿Desde cuántos participantes se detalla un distrito?", o: ["Desde 5", "Desde 30", "Desde 500"], c: 1, e: "Con menos de 30 participantes verificados el distrito se agrupa en «Otros distritos» para proteger tu privacidad." },
  { p: "¿Qué ley protege tu opinión política como dato sensible?", o: ["Ley N.° 29733", "Ninguna", "Una ordenanza distrital"], c: 0, e: "La Ley N.° 29733 de Protección de Datos Personales." },
  { p: "¿Puedes escribirle directamente a un parlamentario desde la plataforma?", o: ["Sí, por mensaje directo", "No: ellos solo observan las consultas y propuestas", "Solo si tu propuesta tiene más de 100 apoyos"], c: 1, e: "No hay mensajes directos: la plataforma es una guía y las autoridades solo observan." },
  { p: "¿Qué ocurre cuando una propuesta vecinal alcanza su meta de apoyos?", o: ["Se elimina", "Pasa a la bandeja de la autoridad para responder", "Se convierte en ley automáticamente"], c: 1, e: "Pasa a la bandeja de la autoridad de su distrito, que debe responder públicamente." }
];
