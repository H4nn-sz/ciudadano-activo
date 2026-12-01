/* =========================================================
   datos.js — Datos de demostración (todos ficticios).
   Ninguna persona, expediente o cifra corresponde a la realidad.
   ========================================================= */
var CA = window.CA || {};

CA.config = {
  minutosInactividad: 20,      // HU-008
  minutosBloqueo: 15,          // HU-002
  intentosMaximos: 5,
  minimoAnonimato: 30,         // HU-032
  maximoMB: 5                  // HU-003 y HU-037
};

CA.temas = ["Salud", "Educación", "Seguridad Ciudadana", "Transporte", "Ambiente", "Presupuesto"];

CA.iconosTema = {
  "Salud": "✚", "Educación": "✎", "Seguridad Ciudadana": "⛨",
  "Transporte": "➔", "Ambiente": "❀", "Presupuesto": "◎"
};

/* Departamento > provincia > distrito (muestra) */
CA.ubigeo = {
  "Lima": { "Lima": ["Santiago de Surco", "Miraflores", "San Miguel", "San Isidro"] },
  "Cusco": { "Cusco": ["Cusco", "Wanchaq"], "Urubamba": ["Urubamba"] },
  "Arequipa": { "Arequipa": ["Cayma", "Yanahuara"] }
};

/* Población referencial de demostración: define el umbral de apoyos (HU-033) */
CA.poblacion = {
  "Santiago de Surco": 360000, "Miraflores": 98000, "San Miguel": 160000, "San Isidro": 60000,
  "Cusco": 115000, "Wanchaq": 65000, "Urubamba": 22000, "Cayma": 105000, "Yanahuara": 27000
};

/* Padrón simulado del servicio oficial de identidad (HU-001) */
CA.padron = {
  "11111111": { digito: "1", emision: "2020-03-15", nombre: "Persona de Prueba Uno" },
  "22222222": { digito: "2", emision: "2021-05-10", nombre: "Persona de Prueba Dos" },
  "33333333": { digito: "3", emision: "2019-08-22", nombre: "Persona de Prueba Tres" },
  "44444444": { digito: "4", emision: "2022-11-03", nombre: "Persona de Prueba Cuatro" }
};

CA.autoridades = [
  { id: "a1", nombre: "Alcaldía de demostración", cargo: "Alcalde distrital", jurisdiccion: "Santiago de Surco", comision: "", correo: "alcaldia@surco.gob.pe" },
  { id: "a2", nombre: "Despacho de demostración", cargo: "Diputado", jurisdiccion: "Lima", comision: "Comisión de Transporte", correo: "despacho@congreso.gob.pe" },
  { id: "a3", nombre: "Alcaldesa de ejemplo", cargo: "Alcalde distrital", jurisdiccion: "Miraflores", comision: "", correo: "" },
  { id: "a4", nombre: "Alcalde de ejemplo", cargo: "Alcalde distrital", jurisdiccion: "San Miguel", comision: "", correo: "" },
  { id: "a5", nombre: "Senadora de ejemplo", cargo: "Senador", jurisdiccion: "Nacional", comision: "Comisión de Educación", correo: "" },
  { id: "a6", nombre: "Diputado de ejemplo", cargo: "Diputado", jurisdiccion: "Cusco", comision: "Comisión de Presupuesto", correo: "" }
];

/* Genera una fecha ISO desplazada "dias" respecto de hoy */
CA.fecha = function (dias) {
  var d = new Date();
  d.setDate(d.getDate() + dias);
  d.setHours(23, 59, 0, 0);
  return d.toISOString();
};

CA.crearIniciativas = function () {
  /* Constructor de una iniciativa de demostración */
  function iniciativa(o) {
    var base = {
      etapas: { publicada: CA.fecha(o.inicio), consulta: CA.fecha(o.inicio + 1), revision: null, respuesta: null, final: null },
      respuesta: null,
      pdf: "./assets/docs/" + o.id + ".pdf",
      proyecta: o.autoridad
    };
    return $.extend(base, o);
  }

  function comparativo(pros, contras) {
    return { respaldo: pros, observacion: contras };
  }

  return [
    iniciativa({
      id: "ORD-0142", tipo: "Ordenanza", titulo: "Iluminación y cámaras en parques del distrito",
      tema: "Seguridad Ciudadana", departamento: "Lima", provincia: "Lima", distrito: "Santiago de Surco",
      autoridad: "a1", inicio: -10, cierre: CA.fecha(12),
      ficha: {
        propone: "Instalar luces LED y cámaras conectadas a la central de serenazgo en los parques con más incidencias.",
        afecta: "A vecinos que usan los parques, sobre todo entre las 7 p. m. y la medianoche, y a comercios cercanos.",
        costo: "Inversión distrital estimada para la demostración: S/ 1,2 millones en dos etapas, con mantenimiento anual."
      },
      articulos: [
        { n: 1, titulo: "Objeto", texto: "Declárase de interés distrital la renovación del alumbrado y la videovigilancia en las áreas verdes de uso público." },
        { n: 2, titulo: "Priorización", texto: "La gerencia de seguridad ciudadana elaborará en 30 días el padrón de parques priorizados según incidencias registradas." },
        { n: 3, titulo: "Protección de datos", texto: "Las grabaciones se conservarán por 30 días y solo accederá a ellas personal autorizado, conforme a la Ley N.° 29733." },
        { n: 4, titulo: "Financiamiento", texto: "El gasto se financia con el presupuesto institucional y no genera nuevos arbitrios." }
      ],
      comparativo: comparativo(
        [{ texto: "Mejor iluminación reduce zonas oscuras de tránsito.", fuente: "Informe técnico municipal de demostración" },
         { texto: "Las cámaras ayudan a la respuesta del serenazgo.", fuente: "Aporte de junta vecinal (demostración)" }],
        [{ texto: "Falta precisar quién revisa las grabaciones.", fuente: "Colectivo vecinal (demostración)" },
         { texto: "El mantenimiento podría superar lo presupuestado.", fuente: "Revisión presupuestal de demostración" }]),
      base: { "Santiago de Surco": [82, 21, 14], "Miraflores": [5, 2, 1], "San Isidro": [3, 3, 2] }
    }),
    iniciativa({
      id: "PL-04521", tipo: "Proyecto de ley", titulo: "Transporte público accesible para personas con movilidad reducida",
      tema: "Transporte", departamento: "", provincia: "", distrito: "", autoridad: "a2", inicio: -28, cierre: CA.fecha(2),
      ficha: {
        propone: "Exigir de forma gradual que las unidades de transporte público tengan rampa o piso bajo y señalización accesible.",
        afecta: "A personas con movilidad reducida, adultos mayores, familias con coches de bebé y empresas de transporte.",
        costo: "La adecuación se reparte en cinco años; las empresas asumen la renovación y el Estado fiscaliza."
      },
      articulos: [
        { n: 1, titulo: "Objeto", texto: "La ley garantiza el acceso al transporte público a las personas con movilidad reducida." },
        { n: 2, titulo: "Plazos", texto: "Las unidades se adecuarán de forma progresiva en un plazo máximo de cinco años." },
        { n: 3, titulo: "Fiscalización", texto: "La autoridad de transporte verificará el cumplimiento y publicará un reporte anual." }
      ],
      comparativo: comparativo(
        [{ texto: "Permite viajar con autonomía a más personas.", fuente: "Consejo de personas con discapacidad (demostración)" },
         { texto: "El plazo gradual facilita la renovación de flota.", fuente: "Informe de comisión de demostración" }],
        [{ texto: "Las rutas pequeñas podrían no costear la renovación.", fuente: "Gremio de transportistas (demostración)" },
         { texto: "No se detalla la adecuación de paraderos.", fuente: "Revisión técnica de demostración" }]),
      base: { "Santiago de Surco": [31, 9, 4], "San Miguel": [38, 6, 5], "Cusco": [12, 3, 1] }
    }),
    iniciativa({
      id: "ORD-0087", tipo: "Ordenanza", titulo: "Puntos de hidratación y sombra en espacios públicos",
      tema: "Salud", departamento: "Lima", provincia: "Lima", distrito: "Miraflores", autoridad: "a3", inicio: -5, cierre: CA.fecha(18),
      ficha: {
        propone: "Colocar bebederos con filtro y estructuras de sombra en parques y malecones.",
        afecta: "A adultos mayores, deportistas y personas que trabajan en la vía pública.",
        costo: "30 bebederos y 12 estructuras de sombra con presupuesto distrital (cifra de demostración)."
      },
      articulos: [
        { n: 1, titulo: "Objeto", texto: "Dispónese la instalación de puntos de hidratación y sombra en espacios públicos del distrito." },
        { n: 2, titulo: "Ubicación", texto: "Se priorizan lugares con alta afluencia de adultos mayores." },
        { n: 3, titulo: "Mantenimiento", texto: "Los filtros se revisan cada mes y el resultado se publica." }
      ],
      comparativo: comparativo(
        [{ texto: "Previene golpes de calor.", fuente: "Posta de salud (demostración)" }],
        [{ texto: "Requiere limpieza frecuente para evitar riesgos.", fuente: "Vecinos organizados (demostración)" }]),
      base: { "Miraflores": [27, 5, 3] }
    }),
    iniciativa({
      id: "PL-03310", tipo: "Proyecto de ley", titulo: "Conectividad obligatoria en colegios públicos rurales",
      tema: "Educación", departamento: "", provincia: "", distrito: "", autoridad: "a5", inicio: -2, cierre: CA.fecha(25),
      ficha: {
        propone: "Garantizar internet funcional en colegios públicos rurales y publicar el avance cada seis meses.",
        afecta: "A estudiantes y docentes de zonas rurales.",
        costo: "Financiamiento progresivo del sector Educación (sin cifra definida en la demostración)."
      },
      articulos: [
        { n: 1, titulo: "Objeto", texto: "El Estado garantiza conectividad en las instituciones educativas públicas rurales." },
        { n: 2, titulo: "Reporte", texto: "Se publicará un reporte semestral del avance por región." }
      ],
      comparativo: comparativo(
        [{ texto: "Reduce la brecha digital entre estudiantes.", fuente: "Informe educativo de demostración" }],
        [{ texto: "Algunas zonas carecen de energía eléctrica estable.", fuente: "Docentes rurales (demostración)" }]),
      base: { "Cusco": [44, 4, 2], "Urubamba": [6, 1, 0] }
    }),
    iniciativa({
      id: "ORD-0201", tipo: "Ordenanza", titulo: "Ciclovía protegida en avenida principal de San Miguel",
      tema: "Transporte", departamento: "Lima", provincia: "Lima", distrito: "San Miguel", autoridad: "a1", inicio: -40, cierre: CA.fecha(-3),
      etapas: { publicada: CA.fecha(-40), consulta: CA.fecha(-39), revision: CA.fecha(-3), respuesta: null, final: null },
      ficha: {
        propone: "Separar con elementos físicos una ciclovía en la avenida principal.",
        afecta: "A ciclistas, conductores y negocios de la avenida.",
        costo: "Obra por tramos con fondos distritales (demostración)."
      },
      articulos: [
        { n: 1, titulo: "Objeto", texto: "Se aprueba el diseño de una ciclovía protegida en la avenida principal." },
        { n: 2, titulo: "Obra", texto: "La obra se ejecuta por tramos sin cerrar totalmente la vía." }
      ],
      comparativo: comparativo(
        [{ texto: "Aumenta la seguridad de ciclistas.", fuente: "Estudio vial de demostración" }],
        [{ texto: "Reduce espacios de estacionamiento.", fuente: "Comerciantes (demostración)" }]),
      base: { "San Miguel": [51, 17, 22] }
    }),
    iniciativa({
      id: "PL-02876", tipo: "Proyecto de ley", titulo: "Reducción de plásticos de un solo uso en entidades públicas",
      tema: "Ambiente", departamento: "", provincia: "", distrito: "", autoridad: "a2", inicio: -90, cierre: CA.fecha(-45),
      etapas: { publicada: CA.fecha(-90), consulta: CA.fecha(-89), revision: CA.fecha(-45), respuesta: CA.fecha(-20), final: null },
      respuesta: {
        resumen: "Se acoge la propuesta con una excepción para establecimientos de salud.",
        acogidos: "Excepción para emergencias sanitarias y plazo de adecuación de un año.",
        noAcogidos: "No se amplía al sector privado porque requiere una norma distinta.",
        documento: "", autoridad: "Despacho de demostración · Diputado · Comisión de Transporte", fecha: CA.fecha(-20)
      },
      ficha: {
        propone: "Prohibir la compra estatal de vasos y cubiertos de plástico de un solo uso.",
        afecta: "A entidades públicas y proveedores del Estado.",
        costo: "Costo neutro estimado a mediano plazo (demostración)."
      },
      articulos: [
        { n: 1, titulo: "Prohibición", texto: "Las entidades públicas no adquirirán plásticos de un solo uso." },
        { n: 2, titulo: "Excepciones", texto: "Se exceptúan los casos de salud y emergencia." }
      ],
      comparativo: comparativo(
        [{ texto: "Disminuye residuos en entidades.", fuente: "Informe ambiental de demostración" }],
        [{ texto: "Necesita alternativas disponibles en provincias.", fuente: "Proveedores (demostración)" }]),
      base: { "Santiago de Surco": [40, 6, 3], "Cayma": [9, 2, 1] }
    }),
    iniciativa({
      id: "ORD-0055", tipo: "Ordenanza", titulo: "Presupuesto participativo con seguimiento público",
      tema: "Presupuesto", departamento: "Cusco", provincia: "Cusco", distrito: "Wanchaq", autoridad: "a6", inicio: -8, cierre: CA.fecha(9),
      pdf: "./assets/docs/expediente-no-disponible.pdf",
      ficha: {
        propone: "Publicar cada mes el avance de las obras elegidas en el presupuesto participativo.",
        afecta: "A vecinos que priorizan obras y a las gerencias municipales.",
        costo: "Se implementa con personal existente (demostración)."
      },
      articulos: [
        { n: 1, titulo: "Seguimiento", texto: "La municipalidad publicará el avance físico y financiero de cada obra." },
        { n: 2, titulo: "Rendición", texto: "Habrá una audiencia de rendición cada semestre." }
      ],
      comparativo: comparativo(
        [{ texto: "Permite controlar el uso del presupuesto.", fuente: "Comité de vigilancia (demostración)" }],
        [{ texto: "Aumenta la carga administrativa.", fuente: "Gerencia municipal (demostración)" }]),
      base: { "Wanchaq": [8, 0, 0] }
    })
  ];
};

CA.crearComentarios = function () {
  return [
    { id: "c1", iniciativaId: "ORD-0142", articulo: 3, postura: "Observo", alias: "Vecina 4821", autor: "demo-1", fecha: CA.fecha(-4), utiles: [ "demo-2", "demo-3" ], texto: "De acuerdo con las cámaras, pero el plazo de conservación debería publicarse en cada parque." },
    { id: "c2", iniciativaId: "ORD-0142", articulo: 1, postura: "Respaldo", alias: "Vecino 1093", autor: "demo-2", fecha: CA.fecha(-3), utiles: [ "demo-1" ], texto: "El parque frente a mi cuadra lleva mucho tiempo sin focos; esta mejora hace falta." },
    { id: "c3", iniciativaId: "ORD-0142", articulo: 4, postura: "Rechazo", alias: "Vecino 7755", autor: "demo-3", fecha: CA.fecha(-2), utiles: [], texto: "Prefiero que ese presupuesto se destine primero a más serenos caminando por la zona." },
    { id: "c4", iniciativaId: "ORD-0201", articulo: 2, postura: "Observo", alias: "Vecina 5120", autor: "demo-4", fecha: CA.fecha(-8), utiles: [], texto: "La obra por tramos debe coordinarse con los comerciantes para no bloquear sus ingresos." }
  ];
};

CA.crearPropuestas = function () {
  function p(o) { return $.extend({ evidencias: [], pdf: "", comentarios: [], apoyadaPor: [], estado: "Reuniendo apoyos", agenda: "" }, o); }
  return [
    p({ id: "PV-001", titulo: "Semáforo peatonal frente a colegios", categoria: "Transporte", distrito: "San Isidro", apoyos: 375, meta: 500, creada: CA.fecha(-12), cierre: CA.fecha(18), autor: "Vecinos organizados", problema: "Los escolares cruzan una avenida de alto tránsito sin control.", solucion: "Instalar un semáforo peatonal con botón de llamada." }),
    p({ id: "PV-002", titulo: "Recuperar el área verde del pasaje central", categoria: "Ambiente", distrito: "Yanahuara", apoyos: 499, meta: 500, creada: CA.fecha(-25), cierre: CA.fecha(5), autor: "Junta del pasaje", problema: "El área verde se usa como depósito de desmonte.", solucion: "Retirar el desmonte y sembrar árboles con riego tecnificado." }),
    p({ id: "PV-003", titulo: "Alumbrado en la ruta al paradero", categoria: "Seguridad Ciudadana", distrito: "Santiago de Surco", apoyos: 1640, meta: 2000, creada: CA.fecha(-6), cierre: CA.fecha(24), autor: "Comité vecinal", problema: "El recorrido hacia el paradero está a oscuras.", solucion: "Instalar postes LED en tres cuadras." }),
    p({ id: "PV-004", titulo: "Campaña de vacunación en parques", categoria: "Salud", distrito: "Miraflores", apoyos: 500, meta: 500, creada: CA.fecha(-30), cierre: CA.fecha(-1), autor: "Adultos mayores del distrito", estado: "Meta alcanzada – Pendiente de respuesta", problema: "Muchos adultos mayores no llegan al centro de salud.", solucion: "Programar módulos de vacunación los fines de semana." })
  ];
};

CA.faq = [
  { p: "¿Mi postura es un voto?", r: "No. Es una opinión ciudadana no vinculante que ayuda a la autoridad a decidir con evidencia." },
  { p: "¿Quién puede ver qué opiné?", r: "Nadie ve tu postura individual. Se guarda con un seudónimo separado de tu DNI y solo se publican totales." },
  { p: "¿Quién redacta los pros y contras?", r: "Un equipo editorial cívico independiente. La autoridad que propone la norma no puede editarlos." },
  { p: "¿Qué pasa cuando una propuesta alcanza la meta?", r: "Pasa a la bandeja de la autoridad con el estado «Meta alcanzada – Pendiente de respuesta»." }
];

CA.quiz = [
  { p: "¿Cuáles son las tres posturas disponibles?", o: ["A favor, en contra y abstención", "Respaldo, Observo y Rechazo", "Me gusta y no me gusta"], c: 1 },
  { p: "¿Desde cuántos participantes se detalla un distrito?", o: ["Desde 5", "Desde 30", "Desde 500"], c: 1 },
  { p: "¿Qué ley protege tu opinión política como dato sensible?", o: ["Ley N.° 29733", "Ninguna", "Una ordenanza distrital"], c: 0 }
];
