/* =========================================================
   foro.js — Reportes de ejemplo del foro de cada distrito.
   Son ficticios: sirven para mostrar cómo se ve el foro y la
   revisión previa del encargado.
   ========================================================= */
CA.crearForo = function () {
  var n = 0;
  function r(distrito, titulo, categoria, texto, foto, alt, dias, alias, apoyos, estado) {
    var yo = [];
    n++;
    for (var k = 0; k < apoyos; k++) { yo.push("demo-yo-" + n + "-" + k); }
    return { id: "R-demo-" + n, distrito: distrito, titulo: titulo, categoria: categoria, texto: texto, foto: foto ? CA.foto(foto) : "", alt: foto ? alt : "",
      autor: "demo-foro-" + n, alias: alias, fecha: CA.fecha(-dias), estado: estado || "Publicada", motivo: "", yoTambien: yo,
      revisadoPor: estado === "En revisión" ? "" : "Equipo de moderación", fechaRevision: CA.fecha(-dias + 1) };
  }
  return [
    r("Santiago de Surco", "Foco quemado en el parque de la cuadra 5", "Seguridad", "Desde hace dos semanas el parque queda a oscuras después de las 7 p. m. y varios vecinos ya no lo cruzan de noche.", "alumbrado-calle", "Calle con alumbrado público encendido de noche", 3, "Camila Rojas", 18),
    r("Santiago de Surco", "Bolsas de basura acumuladas junto al mercado", "Limpieza y residuos", "El recojo no pasa los domingos y las bolsas se acumulan en la esquina hasta el lunes.", "reciclaje-recicladores", "Personas clasificando bolsas de material reciclable", 5, "Luis Quispe", 11),
    r("Santiago de Surco", "Vereda rota frente al paradero", "Transporte y vías", "La vereda tiene un hueco profundo y varias personas mayores casi se caen al bajar del bus.", "metropolitano", "Paradero de transporte público con vereda frente a la pista", 0, "Valeria Castro", 0, "En revisión"),
    r("Lince", "Falta señalización en la ciclovía", "Transporte y vías", "En la cuadra 12 la ciclovía no tiene señal vertical y los autos se estacionan encima.", "ciclovia", "Ciclovía separada en una avenida de Lima", 4, "Mateo Flores", 9),
    r("Miraflores", "Árboles del parque sin riego", "Ambiente y áreas verdes", "Varios árboles jóvenes del parque se están secando porque el riego no llega a esa zona.", "arboles-olivar", "Árboles en un parque de Lima", 6, "Sofía Mendoza", 14),
    r("Comas", "Posta con colas desde la madrugada", "Infraestructura y servicios", "Las personas empiezan a hacer cola a las 4 a. m. para conseguir cita; hace falta más atención por la mañana.", "salud-posta", "Posta médica en un distrito de Lima", 7, "Carmen Flores", 32),
    r("Villa El Salvador", "Mercado sin puntos de agua", "Infraestructura y servicios", "Los comerciantes del sector B no tienen agua corriente y deben cargarla desde otro puesto.", "mercado", "Puestos de un mercado de abastos", 8, "Jorge Ramírez", 21),
    r("San Juan de Lurigancho", "Desmonte acumulado en la avenida principal", "Limpieza y residuos", "Hay desmonte desde hace un mes y los vecinos temen que obstruya el paso de ambulancias.", "", "", 2, "Rosa Huamán", 27),
    r("Cercado de Lima", "Cables colgando en el jirón", "Seguridad", "Hay cables sueltos a baja altura frente a una escuela, a pocos metros de donde pasan niños.", "", "", 9, "Andrea Salas", 16)
  ];
};
