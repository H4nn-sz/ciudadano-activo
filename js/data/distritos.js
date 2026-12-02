/* =========================================================
   distritos.js — Iniciativas de demostración para cada uno de
   los 43 distritos de Lima Metropolitana (3 o 4 por distrito).
   Se generan a partir de plantillas con el nombre del distrito.
   Son ficticias: no representan consultas reales de ninguna
   municipalidad.
   ========================================================= */
CA.plantillasDistritales = [
  { tema: "Seguridad Ciudadana", foto: "serenazgo", titulo: "Alarmas vecinales conectadas al serenazgo en {d}",
    propone: "Instalar alarmas comunitarias en las cuadras con más reportes y conectarlas a la central de serenazgo de {d}, con un protocolo de respuesta publicado.",
    afecta: "A vecinos y comerciantes de las zonas con más incidencias, y al personal de serenazgo que atiende las alertas.",
    costo: "Se financia con el presupuesto de seguridad ciudadana del distrito, en dos etapas, sin crear nuevos arbitrios.",
    cifras: [["40", "alarmas en la primera etapa"], ["3 min", "meta de respuesta"], ["Trimestral", "informe público"]],
    articulos: [["Objeto", "Se instalan alarmas vecinales conectadas a la central de serenazgo del distrito."], ["Ubicación", "Las alarmas se ubican según el mapa de incidencias y el aporte de las juntas vecinales."], ["Respuesta", "El serenazgo atiende cada alerta en una meta publicada y registra el resultado."], ["Transparencia", "Cada trimestre se publica el número de alertas, el tiempo de respuesta y su resultado."]],
    favor: [["Acorta el tiempo entre la alerta y la presencia del serenazgo.", "Junta vecinal"], ["Da a los vecinos un canal claro y rápido de aviso.", "Informe municipal"]],
    riesgo: [["Las falsas alarmas podrían saturar la central.", "Revisión técnica"], ["Falta definir quién mantiene los equipos después del primer año.", "Observatorio ciudadano"]] },
  { tema: "Seguridad Ciudadana", foto: ["alumbrado-calle", "alumbrado-costanera"], titulo: "Calles y paraderos mejor iluminados en {d}",
    propone: "Renovar con luces LED las calles y paraderos con más zonas oscuras de {d}, empezando por los recorridos que usan estudiantes y trabajadores de noche.",
    afecta: "A quienes caminan o esperan transporte de noche, a los comercios cercanos y a las familias de cada cuadra.",
    costo: "Inversión repartida en dos años. El ahorro de energía de las luces LED cubre parte del mantenimiento.",
    cifras: [["60", "puntos de luz priorizados"], ["30 %", "ahorro de energía estimado"], ["12 meses", "plazo de ejecución"]],
    articulos: [["Objeto", "Se renueva el alumbrado público de las calles y paraderos priorizados."], ["Priorización", "La gerencia de servicios públicos publica el padrón de puntos oscuros con base en los reportes vecinales."], ["Mantenimiento", "Las luminarias averiadas se reparan en un plazo máximo publicado."], ["Reporte", "Los vecinos pueden reportar fallas y ver el estado de cada reparación."]],
    favor: [["Reduce las zonas oscuras de tránsito peatonal.", "Informe técnico municipal"], ["Las luces LED consumen menos energía.", "Evaluación energética"]],
    riesgo: [["El mantenimiento podría quedar sin presupuesto desde el tercer año.", "Revisión presupuestal"], ["Se podrían postergar zonas con pocos reportes.", "Colectivo vecinal"]] },
  { tema: "Transporte", foto: "metropolitano", titulo: "Paraderos seguros y señalizados en {d}",
    propone: "Ordenar los paraderos de {d} con señalización clara, techo, asientos y rampas, y reubicar los que generan congestión o riesgo.",
    afecta: "A quienes usan transporte público cada día, especialmente adultos mayores, estudiantes y personas con movilidad reducida.",
    costo: "Se ejecuta por etapas con presupuesto de obras del distrito y apoyo de las empresas de transporte.",
    cifras: [["25", "paraderos intervenidos"], ["100 %", "con rampa de acceso"], ["Semestral", "reporte de avance"]],
    articulos: [["Objeto", "Se ordenan y señalizan los paraderos del distrito."], ["Accesibilidad", "Cada paradero cuenta con rampa, asientos y señal visible."], ["Reubicación", "Los paraderos conflictivos se reubican con aviso previo a los vecinos."], ["Seguimiento", "El avance se publica cada semestre con fotografías."]],
    favor: [["Reduce la congestión y los accidentes junto a las esquinas.", "Informe de tránsito"], ["Mejora la espera para quienes tienen movilidad reducida.", "Consejo de personas con discapacidad"]],
    riesgo: [["Algunas reubicaciones podrían afectar a comercios cercanos.", "Comerciantes"], ["Sin coordinación con las empresas, los paraderos nuevos podrían no usarse.", "Revisión técnica"]] },
  { tema: "Transporte", foto: "ciclovia", titulo: "Ciclovías conectadas y estacionamientos de bicicletas en {d}",
    propone: "Conectar con ciclovías los centros educativos, mercados y parques de {d} e instalar estacionamientos seguros para bicicletas.",
    afecta: "A ciclistas, estudiantes, trabajadores y vecinos que quieren moverse sin auto, y a los conductores de las vías intervenidas.",
    costo: "Obras por tramos con presupuesto de infraestructura; se publican costos y plazos de cada tramo.",
    cifras: [["8 km", "de ciclovía conectada"], ["30", "estacionamientos para bicicletas"], ["10 meses", "plazo estimado"]],
    articulos: [["Objeto", "Se construyen ciclovías que conectan equipamientos públicos del distrito."], ["Tramos", "Las obras se hacen por tramos, coordinando con los comercios para no bloquear accesos."], ["Seguridad", "Las ciclovías cuentan con separadores y señalización horizontal y vertical."], ["Evaluación", "Cada seis meses se publica el número de usuarios y de incidentes."]],
    favor: [["Ofrece una alternativa de transporte económica y saludable.", "Colectivo ciclista"], ["Disminuye el uso de vehículos en distancias cortas.", "Estudio de movilidad"]],
    riesgo: [["Las obras podrían reducir estacionamiento para los comercios.", "Gremio de comerciantes"], ["Sin mantenimiento, los separadores se deterioran pronto.", "Revisión técnica"]] },
  { tema: "Ambiente", foto: ["reciclaje-estacion", "reciclaje-recicladores"], titulo: "Recojo selectivo de residuos en {d}",
    propone: "Implementar el recojo diferenciado de residuos reciclables en {d}, con horarios fijos, puntos de acopio y apoyo a los recicladores formalizados.",
    afecta: "A todos los hogares y comercios del distrito, a los recicladores y al personal de limpieza pública.",
    costo: "Se financia con el presupuesto de limpieza pública y con la venta de material reciclable, sin nuevos arbitrios.",
    cifras: [["20", "puntos de acopio"], ["2 días", "de recojo por semana"], ["Mensual", "reporte de toneladas"]],
    articulos: [["Objeto", "Se establece el recojo selectivo de residuos reciclables en el distrito."], ["Horarios", "Los horarios y rutas se publican en el portal municipal y en cada punto de acopio."], ["Recicladores", "Los recicladores formalizados participan en la recolección y reciben apoyo."], ["Resultados", "Cada mes se publican las toneladas recuperadas."]],
    favor: [["Reduce los residuos que llegan al relleno sanitario.", "Colectivo ambiental"], ["Da ingresos formales a los recicladores.", "Asociación de recicladores"]],
    riesgo: [["Sin educación vecinal, los residuos llegan mezclados.", "Revisión técnica"], ["Los puntos de acopio podrían acumular basura si no se vacían a tiempo.", "Vecinos organizados"]] },
  { tema: "Ambiente", foto: ["arboles-olivar", "arboles-palmeras"], titulo: "Arborización con especies nativas y menos riego en {d}",
    propone: "Sembrar árboles y plantas nativas de bajo consumo de agua en las bermas y parques de {d}, con un plan de cuidado por cuadra.",
    afecta: "A los vecinos que viven junto a parques y avenidas, y al personal de áreas verdes del distrito.",
    costo: "Costo bajo por usar especies nativas; el ahorro de agua compensa gran parte del mantenimiento.",
    cifras: [["1 500", "árboles y arbustos nuevos"], ["35 %", "menos agua para riego"], ["Anual", "informe de supervivencia"]],
    articulos: [["Objeto", "Se siembran especies nativas de bajo consumo de agua en áreas verdes públicas."], ["Selección", "La gerencia de ambiente publica la lista de especies por zona."], ["Cuidado", "Cada cuadra cuenta con un responsable municipal y vecinos voluntarios."], ["Seguimiento", "Cada año se publica cuántos árboles sobreviven."]],
    favor: [["Reduce el calor en las calles y mejora el aire.", "Posta de salud"], ["Las especies nativas necesitan menos riego.", "Colectivo ambiental"]],
    riesgo: [["Los árboles mal ubicados pueden levantar veredas.", "Revisión técnica"], ["Falta definir cómo se cuidarán durante el primer año.", "Junta vecinal"]] },
  { tema: "Salud", foto: ["salud-vacunacion", "salud-posta"], titulo: "Campañas de salud preventiva en mercados y parques de {d}",
    propone: "Realizar cada mes campañas gratuitas de control de presión, glucosa y vacunación en mercados y parques de {d}, coordinadas con el establecimiento de salud más cercano.",
    afecta: "A adultos mayores, familias y comerciantes que rara vez acuden a un centro de salud.",
    costo: "Se cubre con presupuesto de salud del distrito y personal del establecimiento de salud, sin costo para el vecino.",
    cifras: [["12", "campañas al año"], ["2 000", "atenciones estimadas"], ["Gratuito", "para los vecinos"]],
    articulos: [["Objeto", "Se realizan campañas mensuales de salud preventiva en espacios públicos."], ["Coordinación", "El municipio coordina con el establecimiento de salud la atención y la derivación de casos."], ["Calendario", "El calendario se publica con un mes de anticipación."], ["Datos", "Los datos de salud se tratan conforme a la Ley N.° 29733 y no se publican con nombre."]],
    favor: [["Detecta a tiempo enfermedades que no se atienden por falta de tiempo.", "Posta de salud"], ["Acerca la atención a quienes no pueden desplazarse.", "Adultos mayores"]],
    riesgo: [["Sin seguimiento, los casos derivados podrían perderse.", "Colegio médico"], ["Los datos personales deben protegerse en cada campaña.", "Revisión legal"]] },
  { tema: "Salud", foto: "mercado", titulo: "Mercados limpios y accesibles en {d}",
    propone: "Mejorar la limpieza, la señalización y los accesos de los mercados de abastos de {d}, con rampas, pasillos libres y control sanitario periódico.",
    afecta: "A comerciantes, compradores y personas con movilidad reducida que usan los mercados.",
    costo: "Obras menores por etapas con presupuesto distrital; el control sanitario lo realiza el área de salud municipal.",
    cifras: [["5", "mercados intervenidos"], ["Mensual", "control sanitario"], ["8 meses", "plazo de ejecución"]],
    articulos: [["Objeto", "Se mejoran la limpieza y la accesibilidad de los mercados de abastos."], ["Obras", "Las obras se hacen por pasillos para que ningún comerciante deje de vender."], ["Control", "El área de salud revisa cada mes la higiene y publica los resultados."], ["Participación", "Los comerciantes participan en el plan de obras."]],
    favor: [["Reduce riesgos sanitarios para compradores y comerciantes.", "Área de salud"], ["Facilita el acceso de adultos mayores.", "Consejo de adultos mayores"]],
    riesgo: [["Las obras podrían afectar las ventas durante unas semanas.", "Gremio de comerciantes"], ["Falta definir quién paga el mantenimiento a largo plazo.", "Revisión presupuestal"]] },
  { tema: "Educación", foto: ["biblioteca-lectura", "biblioteca-computo"], titulo: "Reforzamiento escolar y biblioteca barrial en {d}",
    propone: "Abrir espacios de reforzamiento escolar gratuito y una biblioteca barrial en {d}, con apoyo de universitarios voluntarios y horarios de tarde.",
    afecta: "A estudiantes de primaria y secundaria, a sus familias y a universitarios que hacen servicio voluntario.",
    costo: "Se aprovechan locales municipales existentes; el gasto principal es material de lectura y un coordinador.",
    cifras: [["3", "locales habilitados"], ["300", "estudiantes atendidos"], ["Semestral", "evaluación de resultados"]],
    articulos: [["Objeto", "Se habilitan espacios de reforzamiento escolar y una biblioteca barrial."], ["Voluntariado", "Los universitarios voluntarios reciben capacitación y una constancia."], ["Horarios", "Los espacios atienden por las tardes y los sábados."], ["Evaluación", "Cada semestre se publican la asistencia y los resultados de aprendizaje."]],
    favor: [["Apoya a estudiantes que no cuentan con ayuda en casa.", "Docentes del distrito"], ["Da a los universitarios una experiencia de servicio.", "Universidades"]],
    riesgo: [["Depende de que haya suficientes voluntarios constantes.", "Revisión técnica"], ["Los locales podrían no ser accesibles para todos.", "Consejo de personas con discapacidad"]] },
  { tema: "Educación", foto: ["wifi-estudiantes", "biblioteca-computo"], titulo: "Internet gratuito en parques y bibliotecas de {d}",
    propone: "Ofrecer internet gratuito con velocidad mínima garantizada en parques y bibliotecas de {d}, con filtros de seguridad para menores.",
    afecta: "A estudiantes sin conexión en casa, a emprendedores y a vecinos que realizan trámites en línea.",
    costo: "Contrato con un proveedor por dos años; se publican la velocidad medida y el uso mensual.",
    cifras: [["15", "puntos de conexión"], ["10 Mbps", "velocidad mínima"], ["Mensual", "medición pública"]],
    articulos: [["Objeto", "Se instala internet gratuito en parques y bibliotecas públicas."], ["Calidad", "El proveedor garantiza una velocidad mínima y se mide cada mes."], ["Menores", "La red cuenta con filtros de contenido para menores de edad."], ["Datos", "No se registran datos personales de navegación, conforme a la Ley N.° 29733."]],
    favor: [["Cierra la brecha digital para estudiantes sin internet en casa.", "Docentes"], ["Ayuda a realizar trámites sin gastar en cabinas.", "Vecinos"]],
    riesgo: [["Los puntos saturados podrían volver lenta la conexión.", "Revisión técnica"], ["Hay que proteger la privacidad de las personas usuarias.", "Observatorio digital"]] },
  { tema: "Presupuesto", foto: "municipalidad-lima", titulo: "Presupuesto participativo con seguimiento público en {d}",
    propone: "Publicar en línea cada obra del presupuesto participativo de {d} con su monto, responsable, avance y fotografías, y permitir a los vecinos priorizar proyectos.",
    afecta: "A todos los vecinos que votan proyectos, a las juntas vecinales y a las áreas responsables de ejecutar obras.",
    costo: "Costo mínimo: se usa el portal municipal. El valor está en la transparencia del gasto.",
    cifras: [["100 %", "de obras con ficha pública"], ["Mensual", "actualización de avance"], ["30 días", "para responder dudas"]],
    articulos: [["Objeto", "Se publica el avance de cada obra del presupuesto participativo."], ["Ficha", "Cada obra tiene monto, responsable, plazo, avance y fotografías."], ["Votación", "Los vecinos priorizan proyectos mediante una consulta abierta."], ["Respuesta", "La municipalidad responde las consultas en un máximo de 30 días."]],
    favor: [["Permite a los vecinos exigir que las obras se terminen.", "Observatorio ciudadano"], ["Reduce sospechas sobre el uso del dinero público.", "Junta vecinal"]],
    riesgo: [["Si la información no se actualiza, pierde credibilidad.", "Revisión técnica"], ["La participación podría concentrarse en pocas zonas.", "Colectivo vecinal"]] },
  { tema: "Presupuesto", foto: "palacio-miraflores", titulo: "Rendición de cuentas trimestral del gasto en {d}",
    propone: "Presentar cada tres meses un informe claro del gasto de la municipalidad de {d} por área, con las obras terminadas, las pendientes y las razones de los retrasos.",
    afecta: "A todos los vecinos y a las áreas municipales que ejecutan gasto público.",
    costo: "No requiere presupuesto adicional: reorganiza información que la municipalidad ya produce.",
    cifras: [["4", "informes al año"], ["Abierto", "formato descargable"], ["1 audiencia", "pública por trimestre"]],
    articulos: [["Objeto", "La municipalidad presenta un informe trimestral del gasto por área."], ["Contenido", "El informe incluye obras terminadas, pendientes y motivos de retraso."], ["Audiencia", "Se realiza una audiencia pública para responder preguntas."], ["Formato", "Los datos se publican en formato abierto y descargable."]],
    favor: [["Hace visible en qué se gasta el presupuesto del distrito.", "Observatorio ciudadano"], ["Permite comparar lo prometido con lo ejecutado.", "Juntas vecinales"]],
    riesgo: [["Un informe muy técnico podría no ser comprensible.", "Revisión editorial"], ["Si no hay audiencia efectiva, se vuelve un trámite.", "Colectivo vecinal"]] },
  { tema: "Salud", foto: ["mayores-kennedy", "mayores-digital"], titulo: "Espacios de actividad física gratuita para adultos mayores en {d}",
    propone: "Habilitar clases gratuitas de actividad física y caminatas guiadas para adultos mayores en parques de {d}, con acompañamiento de profesionales.",
    afecta: "A adultos mayores, a sus familias y a los profesionales de salud y deporte que los acompañan.",
    costo: "Costo bajo: instructores municipales y uso de parques existentes, con implementos básicos.",
    cifras: [["10", "parques con actividades"], ["3 veces", "por semana"], ["Gratuito", "para los vecinos"]],
    articulos: [["Objeto", "Se ofrecen actividades físicas gratuitas para adultos mayores."], ["Horarios", "Las clases se realizan por las mañanas, con horarios publicados."], ["Seguridad", "Cada actividad cuenta con un botiquín y personal capacitado."], ["Evaluación", "Cada semestre se publica la asistencia y la opinión de los participantes."]],
    favor: [["Mejora la salud y reduce el aislamiento de los adultos mayores.", "Posta de salud"], ["Aprovecha espacios públicos ya existentes.", "Vecinos"]],
    riesgo: [["Se requiere supervisión médica básica para evitar accidentes.", "Colegio médico"], ["Podría haber pocos instructores disponibles.", "Revisión técnica"]] }
];

/* Genera las iniciativas distritales que faltan para que cada distrito tenga 3 o 4 */
CA.iniciativasDistritales = function (existentes) {
  var plantillas = CA.plantillasDistritales, salida = [], contador = 1000;
  var distritos = CA.ubigeo.Lima.Lima;

  function resumenSemilla(texto) { var h = 0; for (var k = 0; k < texto.length; k++) { h = (h * 31 + texto.charCodeAt(k)) % 100003; } return h; }
  function slug(d) { return CA.slug ? CA.slug(d) : d.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function llenar(t, d) { return t.replace(/\{d\}/g, d); }

  distritos.forEach(function (d, idx) {
    var yaTiene = existentes.filter(function (i) { return i.distrito === d; }).length;
    var meta = 3 + (resumenSemilla(d) % 2);          // 3 o 4 iniciativas por distrito
    var faltan = meta - yaTiene, usadas = {}, autoridad = null, j = 0;
    if (faltan <= 0) { return; }

    autoridad = CA.autoridades.filter(function (a) { return a.jurisdiccion === d && a.cargo === "Alcalde distrital"; })[0];
    if (!autoridad) {
      autoridad = { id: "d-" + slug(d), nombre: "Alcaldía de " + d + " (demo)", cargo: "Alcalde distrital", jurisdiccion: d, comision: "", correo: "" };
      CA.autoridades.push(autoridad);
    }

    for (var n = 0; n < faltan; n++) {
      var k = (idx * 3 + n * 5 + resumenSemilla(d)) % plantillas.length;
      while (usadas[k]) { k = (k + 1) % plantillas.length; }
      usadas[k] = true;
      var t = plantillas[k], poblacion = CA.poblacion[d] || 50000;
      var total = Math.min(420, Math.max(60, Math.round(poblacion / 1000 * 0.5) + (resumenSemilla(d + k) % 40)));
      var favorN = Math.round(total * (0.5 + (resumenSemilla(d + t.tema) % 20) / 100)), obsN = Math.round((total - favorN) * 0.6);
      var base = {}; base[d] = [favorN, obsN, Math.max(0, total - favorN - obsN)];
      var inicio = -(3 + (resumenSemilla(d + n) % 18));
      var cierra = 6 + (resumenSemilla(d + t.titulo) % 35);
      contador++;
      var propia = (CA.fotosIniciativas || {})["ORD-" + contador];
      salida.push({
        id: "ORD-" + contador, tipo: "Ordenanza", titulo: llenar(t.titulo, d), tema: t.tema, plantilla: k,
        imagen: propia ? propia.archivo : CA.foto(Array.isArray(t.foto) ? t.foto[resumenSemilla(d + k) % t.foto.length] : t.foto),
        imagenAlt: propia ? "Fotografía de " + d + ": " + propia.titulo.replace(/\.jpe?g$/i, "").replace(/_/g, " ") : "Imagen ilustrativa del tema, para " + d,
        imagenCredito: propia || null, departamento: "Lima", provincia: "Lima", distrito: d,
        autoridad: autoridad.id, cierre: CA.fecha(cierra),
        etapas: { publicada: CA.fecha(inicio), consulta: CA.fecha(inicio + 1), revision: null, respuesta: null, final: null },
        respuesta: null, pdf: "./assets/docs/ORD-0142.pdf",
        ficha: { propone: llenar(t.propone, d), afecta: llenar(t.afecta, d), costo: llenar(t.costo, d) },
        cifras: t.cifras,
        articulos: t.articulos.map(function (a, q) { return { n: q + 1, titulo: a[0], texto: llenar(a[1], d) }; }),
        comparativo: {
          respaldo: t.favor.map(function (a) { return { texto: a[0], fuente: a[1] }; }),
          observacion: t.riesgo.map(function (a) { return { texto: a[0], fuente: a[1] }; })
        },
        base: base,
        aportes: CA.repartirAportes(base, t.articulos.length, "ORD-" + contador)
      });
      j++;
    }
  });
  return salida;
};

/* Las iniciativas sembradas incluyen las del equipo y las distritales generadas */
CA.crearIniciativasBase = CA.crearIniciativas;
CA.crearIniciativas = function () {
  var base = CA.crearIniciativasBase();
  return base.concat(CA.iniciativasDistritales(base));
};

/* Comentarios de ejemplo para las iniciativas distritales: así el debate nunca aparece vacío */
CA.comentariosDistritales = function (iniciativas) {
  var NOMBRES = ["Lucía Ramos", "Carlos Mendoza", "Rosa Huamán", "Diego Salazar", "Camila Rojas", "Jorge Ramírez", "Valeria Castro", "Luis Quispe", "Sofía Mendoza", "Mateo Flores", "Patricia Vega", "Andrés Paredes", "Carmen Flores", "Javier Torres"];
  var OCUPACIONES = ["Estudiante", "Docente o educación", "Comercio o emprendimiento", "Persona jubilada", "Transporte", "Ingeniería y tecnología", "Salud (medicina, enfermería, obstetricia)"];
  var FRASES = {
    "Seguridad Ciudadana": [["Respaldo", "En mi cuadra hace falta justamente esto. Ojalá se priorice donde hay más reportes de los vecinos."], ["Observo", "Está bien, pero debería decir cada cuánto se revisa y quién responde si algo falla."]],
    "Transporte": [["Respaldo", "Lo uso todos los días y ayudaría mucho. Pediría que se avise con tiempo si hay obras."], ["Observo", "Falta precisar el presupuesto y el plazo de cada tramo; sin eso es fácil que se demore."]],
    "Ambiente": [["Respaldo", "Se nota la diferencia donde ya se hizo algo parecido. Que no se quede en un solo sector."], ["Observo", "Necesita un responsable del mantenimiento, si no a los pocos meses queda abandonado."]],
    "Salud": [["Respaldo", "Mucha gente mayor no va al centro de salud por falta de tiempo; esto la acerca."], ["Observo", "Pediría que los resultados se publiquen sin datos personales y con un resumen claro."]],
    "Educación": [["Respaldo", "Mis hijos lo necesitarían por las tardes. Ojalá sea gratuito y con horarios fijos."], ["Observo", "Conviene medir resultados cada semestre para saber si de verdad ayuda."]],
    "Presupuesto": [["Respaldo", "Poder ver en qué se gasta y qué obras faltan es lo mínimo que debería haber."], ["Rechazo", "Si no hay una fecha obligatoria para responder, termina siendo solo un portal más."]]
  };
  var lista = [], n = 0;
  iniciativas.forEach(function (i, k) {
    var frases = FRASES[i.tema] || FRASES["Presupuesto"];
    frases.forEach(function (f, q) {
      n++;
      var votos = [], util = 4 + ((k * 7 + q * 5) % 22);
      for (var v = 0; v < util; v++) { votos.push("demo-" + v); }
      lista.push({ id: "cd-" + i.id + "-" + (q + 1), iniciativaId: i.id, articulo: 1 + ((k + q) % i.articulos.length), postura: f[0], alias: NOMBRES[(k * 3 + q * 5) % NOMBRES.length],
        autor: "demo-distrito-" + n, fecha: CA.fecha(-(1 + ((k + q * 2) % 9))), utiles: votos, noUtiles: [], respuestas: [], texto: f[1], distrito: i.distrito, resumen: OCUPACIONES[(k + q) % OCUPACIONES.length] });
    });
  });
  return lista;
};
