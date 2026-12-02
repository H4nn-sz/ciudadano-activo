/* =========================================================
   articulos.js — Desarrollo extenso de cada artículo para la
   página «Leer artículo completo» y el PDF descargable.
   Es un desarrollo explicativo de demostración elaborado a
   partir de los datos de la iniciativa; no es texto legal
   oficial.
   ========================================================= */
CA.tiposDeArticulo = [
  { re: /objeto/i,
    incisos: ["La medida se aplica en {ambito} y alcanza a las personas, entidades y espacios descritos en la presente iniciativa.", "Su finalidad es responder a un problema concreto: {propone}", "{responsable} es la instancia encargada de conducir su cumplimiento y de coordinar con las áreas que correspondan.", "La interpretación de los demás artículos se hace en concordancia con este objeto; en caso de duda se prefiere la lectura que más proteja a la ciudadanía."],
    simple: "Este artículo dice de qué trata la norma y para qué sirve. Todo lo demás se lee a la luz de este punto." },
  { re: /prioriz|ubicaci|selecci|tramos|reubicaci/i,
    incisos: ["{responsable} elabora un listado de los lugares o casos a atender, con criterios publicados y verificables.", "Los criterios consideran la cantidad de reportes vecinales, la población beneficiada y la presencia de niñas, niños, personas adultas mayores o con discapacidad.", "El listado se publica con la fecha de corte y el motivo de cada prioridad, y puede ser observado por cualquier vecino dentro de los quince días siguientes.", "Cada cambio en el orden de atención se justifica por escrito y se publica junto al listado actualizado."],
    simple: "Define qué se atiende primero y por qué, para que no dependa de favores ni de quién reclama más fuerte." },
  { re: /datos/i,
    incisos: ["Los datos personales se recogen solo cuando son indispensables y se usan únicamente para la finalidad de esta iniciativa.", "El tratamiento se rige por la Ley N.° 29733, de Protección de Datos Personales, y su reglamento.", "Se limita el acceso a personal autorizado y se registra cada consulta, con fecha y responsable.", "Las personas pueden pedir acceso, rectificación, cancelación u oposición respecto de sus datos ante {responsable}."],
    simple: "Protege tu información: para qué se usa, quién puede verla, cuánto tiempo se guarda y cómo reclamar." },
  { re: /financ|presupuesto/i,
    incisos: ["La ejecución se financia con el presupuesto institucional de {responsable}, sin crear tributos ni cobros nuevos a la ciudadanía.", "{costo}", "Cada gasto se registra de forma separada para que pueda seguirse desde la aprobación hasta el pago.", "Si el presupuesto no alcanza, se publica qué actividades se postergan, por cuánto tiempo y con qué criterio."],
    simple: "Explica de dónde sale el dinero y cómo se puede controlar en qué se gasta." },
  { re: /rendici|reporte|seguimiento|resultados|transparencia|ficha|formato|contenido|audiencia/i,
    incisos: ["{responsable} publica un informe periódico con lo ejecutado, lo pendiente y las razones de cualquier retraso.", "El informe se difunde en lenguaje claro y en formato descargable, junto con las cifras que lo sustentan.", "Cualquier persona puede formular preguntas; la respuesta se entrega en un plazo máximo de treinta días calendario.", "Los informes anteriores permanecen disponibles para comparar el avance en el tiempo."],
    simple: "Obliga a contar en público qué se hizo, qué no y por qué, con datos que cualquiera puede revisar." },
  { re: /plazo|meta|calendario|horario|citas/i,
    incisos: ["Se establece un cronograma con etapas, responsables y fechas límite, que se publica antes de iniciar la ejecución.", "Cada etapa tiene una meta verificable y un medio de comprobación.", "Los retrasos se comunican dentro de los diez días siguientes, indicando la causa y la nueva fecha comprometida.", "El cumplimiento de los plazos forma parte del informe que se publica a la ciudadanía."],
    simple: "Pone fechas concretas para que se pueda saber si se está cumpliendo o no." },
  { re: /fiscaliz|control|sanci|prohibici|excepci/i,
    incisos: ["{responsable} verifica el cumplimiento mediante inspecciones programadas y a partir de los reportes ciudadanos.", "Toda infracción se comunica a la persona o entidad involucrada, que puede presentar sus descargos antes de cualquier sanción.", "Las medidas aplicadas deben ser proporcionales a la gravedad de la falta y a su reiteración.", "Las excepciones, si las hubiera, se autorizan por escrito, con motivo y plazo, y se publican."],
    simple: "Dice cómo se vigila que se cumpla, qué pasa si no se cumple y cómo defenderse." },
  { re: /manten|cuidado|soporte|riego|energ|obra/i,
    incisos: ["La conservación de lo instalado o ejecutado es responsabilidad de {responsable} durante toda su vida útil.", "Se aprueba un plan de mantenimiento con frecuencia de revisión y tiempos máximos de reparación.", "La ciudadanía puede reportar fallas; cada reporte recibe un código para seguir su atención.", "El costo de mantenimiento se incluye en el presupuesto de los años siguientes."],
    simple: "Asegura que lo que se haga no quede abandonado a los pocos meses." },
  { re: /accesib|acceso|paraderos|menores|cruces/i,
    incisos: ["Las instalaciones y servicios deben poder usarse por personas con discapacidad, adultos mayores y familias con coches de bebé.", "Se aplican criterios de diseño universal: rampas, señalización visible y sonora, y espacios libres de obstáculos.", "Antes de ejecutar, se consulta a organizaciones de personas con discapacidad del ámbito.", "Las barreras que no puedan retirarse de inmediato se identifican y se programan para su eliminación."],
    simple: "Busca que cualquier persona pueda usarlo, sin barreras." },
  { re: /particip|voluntari|comerciantes|recicladores|votaci|coordinaci|canal|respuesta|protecci/i,
    incisos: ["{responsable} habilita un canal permanente para recibir aportes, consultas y denuncias vinculadas a esta medida.", "Las organizaciones vecinales, gremios y colectivos del ámbito pueden participar en su implementación y seguimiento.", "Cada comunicación recibe una respuesta con plazo definido y, cuando corresponda, con reserva de identidad.", "Los aportes acogidos y no acogidos se publican con su sustento."],
    simple: "Abre la puerta a que la gente participe y recibe respuesta sobre lo que planteó." }
];

CA.articuloExtenso = function (i, a) {
  var tipo = CA.tiposDeArticulo.filter(function (t) { return t.re.test(a.titulo); })[0] || {
    incisos: ["{responsable} adopta las medidas necesarias para aplicar este artículo en {ambito}.", "La ejecución se coordina con las áreas técnicas competentes y se documenta cada decisión.", "Los vecinos y vecinas pueden observar su aplicación y proponer ajustes.", "El avance se informa junto con el reporte general de la iniciativa."],
    simple: "Detalla una regla concreta de cómo se pondrá en marcha la iniciativa."
  };
  var responsable = i.distrito ? "la Municipalidad de " + i.distrito : "la entidad competente del Estado";
  var ambito = i.distrito ? "el distrito de " + i.distrito : "todo el territorio nacional";
  function llenar(t) {
    var s = t.replace(/\{responsable\}/g, responsable).replace(/\{ambito\}/g, ambito).replace(/\{propone\}/g, i.ficha.propone).replace(/\{costo\}/g, i.ficha.costo);
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  var tema = CA.temasExtensos[i.tema] || CA.temasExtensos["Presupuesto"];
  var nombre = a.titulo.toLowerCase();
  var aplicacion = [
    "Para aplicar el artículo sobre " + nombre + ", " + responsable + " designa un área responsable dentro de los quince días siguientes a su aprobación y publica el nombre de quien la dirige, su medio de contacto y el horario de atención. Esa área reúne la información de partida de " + ambito + ", identifica los recursos disponibles y propone un calendario de trabajo que pueda ser revisado por la ciudadanía antes de iniciar.",
    "La puesta en marcha se hace por etapas. En la primera se levanta el diagnóstico y se recogen aportes de las personas directamente afectadas; en la segunda se ejecutan las acciones prioritarias; en la tercera se corrigen las dificultades detectadas y se amplía la cobertura. En todas las etapas se documentan las decisiones tomadas y las razones que las sustentan.",
    "En materia de " + i.tema.toLowerCase() + ", la aplicación considera " + tema.enfoque + " Cuando existan situaciones no previstas en el texto, se resuelven atendiendo a la finalidad de la iniciativa y al interés de la población, dejando constancia escrita del criterio utilizado."
  ];
  var verificacion = [
    "Existe un responsable designado y publicado, con datos de contacto vigentes.",
    "El cronograma se publicó antes de iniciar y cada cambio tiene su justificación.",
    "Hay al menos un indicador medible, con línea de base y meta: " + tema.indicador + ".",
    "Las observaciones ciudadanas recibidas sobre este artículo tienen respuesta registrada.",
    "El informe periódico incluye el avance de este artículo, sus dificultades y las medidas correctivas."
  ];
  return {
    aplicacion: aplicacion, verificacion: verificacion,
    breve: a.texto.length > 120 ? a.texto.slice(0, 117).replace(/\s+\S*$/, "") + "…" : a.texto,
    incisos: [a.texto].concat(tipo.incisos.map(llenar)),
    simple: tipo.simple,
    cambia: ["A quién afecta: " + i.ficha.afecta, "Costo y financiamiento: " + i.ficha.costo, "Quién lo ejecuta: " + responsable + "."],
    preguntas: ["¿Este artículo resuelve el problema que tú ves en tu zona?", "¿Falta un plazo, un responsable o una forma de comprobar que se cumple?", "¿A quién podría perjudicar y cómo se podría evitar?"],
    responsable: responsable
  };
};

/* Quién dirige el ámbito de una iniciativa: alcaldía distrital o mesas del Congreso */
CA.autoridadDelAmbito = function (i) {
  if (i.distrito) {
    var info = (CA.distritosInfo || {})[i.distrito] || {};
    return { cargo: "Alcaldía de " + i.distrito, nombre: info.alcalde || "Sin dato", detalle: [info.partidoAlcalde, info.periodoAlcalde ? "periodo " + info.periodoAlcalde : ""].filter(Boolean).join(" · "), foto: info.fotoAlcalde || "", info: info };
  }
  var mesa = CA.gobierno.map(function (g) { return g.ref ? CA.legisladores.filter(function (l) { return l.id === g.ref; })[0] : g; }).filter(function (g) { return g && /Presidente del Senado|Diputados/i.test(g.cargo || ""); });
  return { cargo: "Congreso de la República", nombre: mesa.map(function (m) { return m.nombre; }).join(" y ") || "Congreso de la República", detalle: mesa.map(function (m) { return (m.cargo || "").split("·")[0].trim(); }).join(" · "), foto: mesa[0] && mesa[0].foto || "", info: {} };
};

/* Textos de contexto por tema, usados en el expediente y en la página de cada artículo */
CA.temasExtensos = {
  "Seguridad Ciudadana": {
    problema: "La percepción de inseguridad modifica la forma en que las personas usan su ciudad. Calles sin iluminación, tiempos de respuesta desconocidos y la falta de canales confiables de aviso hacen que muchas familias eviten parques y paraderos, que comercios cierren antes y que parte de los hechos no llegue a denunciarse.",
    justificacion: "Intervenir con información pública, infraestructura y coordinación permite actuar sobre las condiciones que facilitan el delito, no solo sobre sus consecuencias. La experiencia de gestión local muestra que lo que se mide y se publica se atiende mejor.",
    enfoque: "la prevención, la atención oportuna a las víctimas, el respeto de los derechos fundamentales y la protección de la identidad de quien reporta.",
    indicador: "tiempo de respuesta ante una alerta y número de incidencias registradas por zona",
    marco: ["Ley N.° 27933, del Sistema Nacional de Seguridad Ciudadana."],
    glosario: [["Serenazgo", "Servicio municipal de vigilancia y apoyo a la seguridad ciudadana."], ["Incidencia", "Hecho reportado que afecta la seguridad o la convivencia en un lugar determinado."]]
  },
  "Transporte": {
    problema: "Moverse por la ciudad consume tiempo, dinero y salud. Paraderos sin señalización, veredas interrumpidas y unidades sin accesibilidad afectan con mayor fuerza a quienes tienen menos alternativas: escolares, personas adultas mayores, personas con discapacidad y trabajadores que viajan de noche.",
    justificacion: "Ordenar y hacer accesible la movilidad mejora el acceso al estudio, al trabajo y a los servicios. Las intervenciones graduales, con metas visibles, permiten corregir a tiempo y repartir la inversión.",
    enfoque: "la seguridad vial, la accesibilidad universal, la prioridad de peatones y ciclistas y la coordinación entre municipalidades y operadores.",
    indicador: "porcentaje de paraderos o tramos accesibles y número de incidentes de tránsito",
    marco: ["Ley N.° 27181, General de Transporte y Tránsito Terrestre."],
    glosario: [["Paradero", "Punto autorizado para el ascenso y descenso de pasajeros."], ["Accesibilidad universal", "Condición que permite el uso de un espacio o servicio por todas las personas."]]
  },
  "Ambiente": {
    problema: "La acumulación de residuos, la pérdida de áreas verdes y el calor en las calles deterioran la salud y el uso del espacio público. Sin horarios claros, puntos de acopio ni responsables de mantenimiento, las mejoras duran poco.",
    justificacion: "La gestión ambiental cercana al vecino reduce riesgos sanitarios, ahorra recursos y crea hábitos sostenibles. Medir y publicar resultados ayuda a mantener el compromiso en el tiempo.",
    enfoque: "la reducción en la fuente, el uso eficiente del agua, la participación de recicladores formalizados y la educación ambiental.",
    indicador: "toneladas recuperadas, superficie de áreas verdes mantenidas y consumo de agua de riego",
    marco: ["Ley N.° 28611, General del Ambiente.", "Decreto Legislativo N.° 1278, Ley de Gestión Integral de Residuos Sólidos."],
    glosario: [["Residuos sólidos", "Materiales desechados que requieren manejo adecuado."], ["Especie nativa", "Planta propia de la región, adaptada a su clima."]]
  },
  "Salud": {
    problema: "Muchas personas postergan la atención por distancia, horarios o desconocimiento. La falta de controles preventivos y de espacios saludables hace que problemas tratables lleguen tarde a los establecimientos de salud.",
    justificacion: "La prevención y la promoción de la salud tienen mayor alcance cuando se realizan donde la gente vive y trabaja, coordinadas con el establecimiento más cercano y con derivación efectiva.",
    enfoque: "la prevención, la confidencialidad de la información de salud, la atención sin discriminación y la continuidad del cuidado.",
    indicador: "número de atenciones preventivas, derivaciones efectivas y cobertura por grupo de edad",
    marco: ["Ley N.° 26842, General de Salud."],
    glosario: [["Prevención", "Acciones para evitar una enfermedad o detectarla a tiempo."], ["Derivación", "Traslado de la atención de una persona a un establecimiento con mayor capacidad."]]
  },
  "Educación": {
    problema: "Las brechas de aprendizaje y de conectividad limitan oportunidades. No todos los estudiantes cuentan con un lugar para estudiar, acompañamiento o acceso estable a internet fuera del aula.",
    justificacion: "Habilitar espacios y servicios complementarios en el entorno del estudiante fortalece la permanencia escolar y reduce desigualdades, con costos moderados cuando se aprovechan locales existentes.",
    enfoque: "la protección de niñas, niños y adolescentes, la equidad, la calidad medible y el voluntariado con capacitación.",
    indicador: "asistencia, horas de uso y mejora en resultados de aprendizaje",
    marco: ["Ley N.° 28044, General de Educación."],
    glosario: [["Brecha digital", "Diferencia en el acceso y uso de tecnologías entre grupos de personas."], ["Reforzamiento", "Apoyo adicional para consolidar aprendizajes."]]
  },
  "Presupuesto": {
    problema: "Cuando el gasto público se informa tarde, en lenguaje técnico o de forma incompleta, la ciudadanía no puede saber qué obras avanzan, cuáles se detuvieron ni por qué.",
    justificacion: "La transparencia activa y el presupuesto participativo permiten priorizar con la gente, detectar retrasos y fortalecer la confianza en las instituciones.",
    enfoque: "la transparencia, el uso de datos abiertos, la rendición de cuentas y la participación informada.",
    indicador: "porcentaje de proyectos con ficha actualizada y plazo promedio de respuesta a consultas",
    marco: ["Ley N.° 28056, Marco del Presupuesto Participativo."],
    glosario: [["Presupuesto participativo", "Proceso en que la población interviene en la priorización de proyectos."], ["Dato abierto", "Información publicada en un formato que puede descargarse y reutilizarse."]]
  }
};
