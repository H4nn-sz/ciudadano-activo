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
  return {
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
