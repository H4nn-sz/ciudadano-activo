/* =========================================================
   debates.js — Conversaciones de demostración (personas
   inventadas): cada iniciativa y cada propuesta del muro
   tiene al menos 4 comentarios, y varias incluyen un ida
   y vuelta en el que unas personas responden a otras.
   ========================================================= */

/* Iniciativas del equipo: [artículo, postura, nombre, texto, respuestas[[nombre, a quién, texto]]] */
CA.debatesIniciativas = {
  "PL-05340": [
    [3, "Observo", "José Paredes", "La protección suena bien, pero reubicar de ruta al chofer no sirve si la banda sabe dónde vive. Falta pensar en la familia.", [
      ["María Huamán", "José", "José, entiendo, pero peor es no hacer nada. Hoy ni siquiera existe a quién pedirle protección."],
      ["José Paredes", "María", "De acuerdo, María. No pido botarla, pido que el artículo incluya medidas para la familia cuando haya amenazas directas."],
      ["Miguel Torres", "José", "Eso se puede resolver en el reglamento. Si lo metemos todo en la ley, nunca se aprueba."],
      ["María Huamán", "Miguel", "Miguel, el reglamento puede tardar meses. Al menos que la ley fije el plazo para publicarlo."]]],
    [5, "Respaldo", "Karen Aguilar", "Publicar cuántas denuncias se atienden cada trimestre es lo que permite saber si esto funciona o es solo anuncio.", []]
  ],
  "PL-04521": [
    [3, "Rechazo", "Ricardo Soto", "Los anuncios sonoros en todos los paraderos principales van a molestar a quienes viven al lado. Preferiría avisos en el celular.", [
      ["Elena Cruz", "Ricardo", "Ricardo, no todas las personas con baja visión tienen un celular moderno. El anuncio puede sonar con volumen regulado."],
      ["Ricardo Soto", "Elena", "Si se regula el volumen y se apaga de madrugada, cambio mi opinión."],
      ["Fiorella Díaz", "Ricardo", "Hay paraderos que solo suenan cuando alguien presiona un botón. Podría ser la solución para los dos."]]]
  ],
  "ORD-0087": [
    [1, "Rechazo", "Andrés Salas", "Antes que bebederos nuevos habría que arreglar los baños públicos del malecón, que casi siempre están cerrados.", [
      ["Valeria Castro", "Andrés", "Andrés, son cosas distintas: en verano la gente mayor necesita agua aunque el baño funcione."],
      ["Andrés Salas", "Valeria", "Valeria, lo sé, pero el presupuesto es uno solo. Que se publique cuánto cuesta cada cosa y decidimos."]]],
    [4, "Respaldo", "Daniela Núñez", "Que haya una salida a la altura de la silla de ruedas está muy bien pensado. Pocas veces lo consideran.", []]
  ],
  "PL-03310": [
    [1, "Respaldo", "Milagros Mamani", "Mi hermana enseña en un colegio rural y para subir notas camina hasta encontrar señal. Esto cambiaría su trabajo.", [
      ["Luis Quispe", "Milagros", "Milagros, ¿y en su colegio hay luz todo el día? En el de mi pueblo se va varias horas."],
      ["Milagros Mamani", "Luis", "No siempre, Luis. Por eso me parece clave lo de los paneles solares del artículo 2."]]],
    [3, "Observo", "Javier Gutiérrez", "El soporte técnico debe poder llegar en persona. Un formulario en línea no sirve si justo lo que falla es el internet.", []],
    [4, "Observo", "Gabriela Rojas", "El reporte semestral debería decir qué colegios siguen sin conexión, no solo el porcentaje por región.", []]
  ],
  "PL-05102": [
    [2, "Respaldo", "Sofía Campos", "Esperé tres meses por una cita de psicología. Fijar quince días como máximo ya sería un cambio enorme.", [
      ["Jorge Delgado", "Sofía", "Sofía, el plazo está bien, pero sin más profesionales en las postas no se va a poder cumplir."],
      ["Sofía Campos", "Jorge", "Entonces la ley debería venir con presupuesto para contratarlos, Jorge. Ahí coincidimos."],
      ["Carmen Vega", "Jorge", "También ayudaría la atención por videollamada para los controles que no necesiten ir en persona."]]],
    [3, "Respaldo", "Mateo Ríos", "En mi colegio nadie hablaba de ansiedad. Que el centro de salud coordine charlas me parece muy necesario.", []],
    [4, "Observo", "Patricia Medina", "Los tiempos de espera deberían publicarse por centro de salud, porque el promedio regional esconde los casos graves.", []]
  ],
  "ORD-0160": [
    [2, "Respaldo", "Rosa Chávez", "Vendo en el mercado hace doce años. Con un horario claro de recojo se acabarían los olores de la tarde.", [
      ["Carlos Vargas", "Rosa", "Rosa, como cliente lo apoyo, pero ¿quién controla que todos los puestos separen la basura?"],
      ["Rosa Chávez", "Carlos", "Entre los mismos comerciantes podemos turnarnos, Carlos, si la municipalidad pone los contenedores."]]],
    [3, "Respaldo", "Elena Flores", "Con mi coche de bebé no paso por los pasillos. Fijar un ancho mínimo es justo lo que hacía falta.", []],
    [4, "Observo", "Héctor Aguilar", "Que las obras no paren la venta suena bien, pero se necesita un cronograma por pasillo con fechas.", []]
  ],
  "ORD-0175": [
    [2, "Observo", "Diego Núñez", "Diez minutos de meta está bien, pero hay que decir desde cuándo se cuenta: desde la llamada o desde que sale la unidad.", [
      ["Camila Soto", "Diego", "Buen punto. Para el vecino lo único que importa es desde que llama."],
      ["Luis Paredes", "Camila", "Camila, entonces también hay que medir las llamadas que nadie contesta, si no el promedio sale bonito."],
      ["Diego Núñez", "Luis", "Sumaría las dos cosas al artículo 1: llamadas sin respuesta y tiempo total."]]],
    [1, "Respaldo", "Andrea Torres", "Publicarlo cada mes obliga a mejorar. Hoy no tenemos cómo reclamar con datos.", []],
    [3, "Respaldo", "Sergio Mendoza", "Me parece bien que no se identifique a nadie; con la zona y la hora basta para analizar.", []]
  ],
  "ORD-0188": [
    [3, "Respaldo", "Lucía Campos", "Mi abuelo dejó de ir al mirador por las gradas. Senderos con pendiente accesible serían una alegría.", []],
    [2, "Observo", "Javier Cruz", "El riego tecnificado necesita mantenimiento. ¿Quién repone las mangueras cuando las rompan?", [
      ["Camila Rojas", "Javier", "Javier, puede incluirse en el contrato de áreas verdes que ya paga la municipalidad."],
      ["Javier Cruz", "Camila", "Si queda escrito en la ordenanza, Camila, la apoyo sin problema."]]],
    [1, "Respaldo", "Daniela Ramos", "Cuidar los miradores también ayuda a los negocios pequeños que viven de las visitas.", []]
  ],
  "ORD-0201": [
    [1, "Rechazo", "Ricardo Medina", "La avenida ya está saturada. Quitar un carril para la ciclovía va a empeorar el tráfico en horas punta.", [
      ["Valeria Quispe", "Ricardo", "Ricardo, yo voy en bici y hoy me juego la vida entre los micros. Con separador habría menos accidentes."],
      ["Ricardo Medina", "Valeria", "No niego el riesgo, Valeria. Quisiera ver un estudio de tráfico antes de aprobarlo."],
      ["Mateo Salas", "Ricardo", "Pedir el estudio me parece justo, y que se publique para que todos lo podamos leer."]]],
    [3, "Respaldo", "Carmen Díaz", "Los semáforos para ciclistas en los cruces son lo más importante; ahí es donde más miedo da pasar.", []],
    [2, "Observo", "Jorge Flores", "Si la obra va por tramos, que cada tramo se termine antes de abrir el siguiente.", []]
  ],
  "PL-02876": [
    [1, "Respaldo", "Gabriela Vega", "El Estado compra muchísimo; si empieza por casa, los proveedores van a ofrecer alternativas.", [
      ["Miguel Rojas", "Gabriela", "Gabriela, las alternativas suelen costar más. Habría que ver cuánto sube el gasto."],
      ["Gabriela Vega", "Miguel", "Con tazas y botellones reutilizables se ahorra a mediano plazo, Miguel."]]],
    [2, "Observo", "Karen Huamán", "La excepción por salud está bien, pero hay que definirla para que no se use como excusa.", []],
    [1, "Rechazo", "Sergio Gutiérrez", "Sin un periodo de transición, muchas oficinas pequeñas no van a poder cumplir a tiempo.", []]
  ],
  "ORD-0055": [
    [1, "Respaldo", "Milagros Torres", "En mi zona hay una losa deportiva a medio hacer desde el año pasado. Con avance publicado podríamos reclamar.", [
      ["Andrés Mamani", "Milagros", "Milagros, publicar no basta si nadie actualiza los datos. Debe haber una fecha fija cada mes."],
      ["Milagros Torres", "Andrés", "Tienes razón, Andrés. Y un responsable con nombre del área."]]],
    [2, "Respaldo", "Patricia Soto", "Una audiencia cada semestre permite preguntar de frente. Ojalá sea en horario en que podamos asistir.", []],
    [2, "Observo", "Luis Vargas", "La audiencia debería transmitirse por internet para quienes trabajan lejos del distrito.", []]
  ]
};

/* Continuaciones de conversaciones que ya existían */
CA.debatesContinuacion = {
  "c3": [["Iván Delgado", "Lucía", "Lucía, puede ser, pero entonces que se diga cuántos serenos habrá por parque además de las cámaras."]],
  "c12": [["Rosa Huamán", "Jorge", "Jorge, ojalá. Mi hijo es cobrador y no denuncia porque no confía en que su nombre se guarde."],
    ["Jorge Ramírez", "Rosa", "Por eso el código de seguimiento sin nombre es lo que más me convence, Rosa."]]
};

/* Plantillas distritales (en el mismo orden): dos aportes por tema y un posible ida y vuelta.
   {A}, {B} y {C} se reemplazan por los nombres de quienes participan. */
CA.debatesPlantillas = [
  { aportes: [[2, "Observo", "Las alarmas deberían ir primero a las cuadras donde ya hubo asaltos, no donde vive quien más reclama."], [3, "Respaldo", "Si el serenazgo publica en cuánto tiempo llega, por fin podremos saber si la alarma sirve."]],
    hilo: [["B", "A", "{A}, las juntas vecinales conocen mejor las cuadras peligrosas que cualquier mapa."], ["A", "B", "{B}, que se usen las dos cosas: reportes de la junta y denuncias registradas."], ["C", "A", "Y que se pruebe la alarma cada mes, porque una que no suena da falsa confianza."]] },
  { aportes: [[2, "Observo", "El padrón de puntos oscuros debe poder corregirse: en mi pasaje hay tres postes apagados que nadie anotó."], [3, "Respaldo", "Un plazo máximo para reparar es lo que faltaba. Ahora un foco quemado puede quedarse meses."]],
    hilo: [["B", "A", "{A}, ¿lo reportaste a la municipalidad? A nosotros nos respondieron con foto y código."], ["A", "B", "Dos veces, {B}. Nunca llegó respuesta, por eso pido que se vea el estado en línea."], ["C", "B", "Si cada reporte queda visible, ya nadie puede decir que no se enteró."]] },
  { aportes: [[3, "Observo", "Mover un paradero puede alejarlo de colegios o postas. Hay que preguntar antes de reubicar."], [2, "Respaldo", "Rampa y asiento en el paradero parecen detalles, pero para una persona mayor lo cambian todo."]],
    hilo: [["B", "A", "{A}, el aviso previo está en el artículo 3, aunque no dice con cuántos días."], ["A", "B", "Justo eso, {B}: que sean al menos quince días y se pueda opinar."], ["C", "A", "También pondría luz en cada paradero, de noche no se ve ni el micro."]] },
  { aportes: [[2, "Rechazo", "Como está, la ciclovía puede quitar espacio de carga a las bodegas. Falta ver ese detalle."], [3, "Respaldo", "Con separadores recién me animaría a mandar a mi hijo en bicicleta al colegio."]],
    hilo: [["B", "A", "{A}, se pueden fijar horas de carga y descarga junto a la ciclovía."], ["A", "B", "Si se coordina con las bodegas antes de la obra, {B}, cambiaría mi postura."], ["C", "A", "Yo tengo un negocio y desde que pasan más bicicletas también entra más gente."]] },
  { aportes: [[2, "Observo", "Si el camión no pasa a la hora publicada, la gente vuelve a mezclar todo. La puntualidad es clave."], [3, "Respaldo", "Que participen los recicladores formales ordena el trabajo y les da seguridad."]],
    hilo: [["B", "A", "{A}, en mi cuadra empezó a funcionar cuando pegaron el horario en cada puerta."], ["A", "B", "Buena idea, {B}. Y que avisen cuando haya cambios por feriados."], ["C", "B", "Faltarían puntos de acopio para quienes salen de casa antes de que pase el camión."]] },
  { aportes: [[3, "Observo", "Sembrar es fácil; lo difícil es regar los primeros dos años. Pido un plan de cuidado."], [2, "Respaldo", "Las especies nativas gastan menos agua y atraen aves. Me parece una decisión sensata."]],
    hilo: [["B", "A", "{A}, yo me apunto como voluntario si la municipalidad pone el agua y las herramientas."], ["A", "B", "{B}, ojalá seamos varios, pero el responsable principal tiene que ser el municipio."], ["C", "A", "Que publiquen cuántos árboles se secan, así se sabe si el plan funciona."]] },
  { aportes: [[2, "Observo", "Una campaña sin derivación no sirve de mucho: si detectan algo, deben dar la cita ahí mismo."], [3, "Respaldo", "Publicar el calendario con un mes de anticipación permite organizarse y llevar a los abuelos."]],
    hilo: [["B", "A", "{A}, en la última campaña a mi madre sí le sacaron cita para la posta."], ["A", "B", "Qué bueno, {B}. Que eso sea la regla y no cuestión de suerte."], ["C", "A", "Sumaría un horario de sábado para quienes trabajamos toda la semana."]] },
  { aportes: [[2, "Observo", "Hacer obras por pasillos está bien, pero hay que decir dónde venden los puestos afectados."], [3, "Respaldo", "La revisión mensual de higiene con resultados publicados da confianza a quienes compramos."]],
    hilo: [["B", "A", "{A}, podrían habilitar un espacio temporal en la entrada mientras dura cada tramo."], ["A", "B", "Si queda por escrito, {B}, la mayoría de comerciantes va a apoyar."], ["C", "B", "Y que los comerciantes elijan a un delegado para revisar el avance de la obra."]] },
  { aportes: [[2, "Observo", "Los voluntarios rotan mucho. Haría falta al menos una persona fija que coordine."], [3, "Respaldo", "Los sábados serían perfectos: entre semana no puedo acompañar a mis hijos."]],
    hilo: [["B", "A", "{A}, como universitario yo iría, pero necesitaría saber el horario con tiempo."], ["A", "B", "Por eso pido una coordinación fija, {B}, que arme los turnos del mes."], ["C", "A", "También se pueden pedir libros donados a los vecinos para empezar la biblioteca."]] },
  { aportes: [[2, "Observo", "Una velocidad mínima suena bien, pero deben decir qué pasa si el proveedor no la cumple."], [3, "Respaldo", "Los filtros para menores me dan tranquilidad, mi hija hace tareas en el parque."]],
    hilo: [["B", "A", "{A}, debería haber una penalidad descontada del pago al proveedor."], ["A", "B", "Exacto, {B}, y que la medición mensual la pueda ver cualquiera."], ["C", "B", "Antes de poner internet en el parque, que aseguren que haya serenazgo cerca."]] },
  { aportes: [[3, "Observo", "La consulta abierta debe tener también mesas presenciales; no todos votan por internet."], [2, "Respaldo", "Con ficha, monto y fotos de cada obra ya no habrá obras que solo existen en el papel."]],
    hilo: [["B", "A", "{A}, las mesas podrían ponerse en el mercado y en la puerta de los colegios."], ["A", "B", "Me gusta, {B}. Así participan también quienes nunca van a la municipalidad."], ["C", "A", "Lo que importa es que expliquen por qué un proyecto votado no se ejecuta."]] },
  { aportes: [[3, "Observo", "Una audiencia en horario de oficina deja fuera a casi todos. Debe ser de noche o sábado."], [4, "Respaldo", "Datos descargables permiten que estudiantes y periodistas revisen las cuentas."]],
    hilo: [["B", "A", "{A}, se podría transmitir en vivo y recibir preguntas por escrito antes."], ["A", "B", "Que sea además de la presencial, {B}, no en su reemplazo."], ["C", "B", "Y un resumen de una página en palabras simples, porque el informe completo nadie lo lee."]] },
  { aportes: [[3, "Observo", "Debería haber alguien con primeros auxilios en cada clase, no solo un botiquín."], [2, "Respaldo", "Las mañanas son ideales: mi padre sale a caminar y así tendría compañía."]],
    hilo: [["B", "A", "{A}, el artículo 3 habla de personal capacitado, quizá solo falta decirlo más claro."], ["A", "B", "Sí, {B}: que diga capacitado en primeros auxilios y listo."], ["C", "A", "Mi mamá va a un taller así en otro parque y se le nota el cambio de ánimo."]] }
];

/* Debate de las propuestas del muro: [nombre, texto, días, respuestas[[nombre, a quién, texto]]] */
CA.debatesMuro = {
  "PV-001": [
    ["María Ramos", "Mi hija cruza esa avenida a las 7:30 y los autos no bajan la velocidad.", 11, [
      ["José Vargas", "María", "María, ¿no bastaría con un policía de tránsito en la hora de entrada?"],
      ["María Ramos", "José", "José, hubo uno dos semanas y no volvió. El semáforo está todos los días."],
      ["José Vargas", "María", "Es cierto. Entonces lo apoyo, pero pediría que el botón tenga tiempo suficiente para los más pequeños."]]],
    ["Elena Paredes", "Además del semáforo pondría reductores de velocidad una cuadra antes.", 9, []],
    ["Carlos Núñez", "Habrá que coordinar la fase con el semáforo de la esquina para no armar una cola eterna.", 6, []],
    ["Daniela Flores", "Como profesora lo veo a diario. Cuenten conmigo para recoger apoyos en la puerta del colegio.", 3, []]
  ],
  "PV-002": [
    ["Lucía Ramos", "El desmonte tapa la acequia y en verano se acumulan los zancudos.", 20, [
      ["Miguel Castro", "Lucía", "Lucía, ¿ya averiguaron quién lo está botando? Si no, vuelven a llenarlo en una semana."],
      ["Lucía Ramos", "Miguel", "Son camionetas de noche, Miguel. Por eso hace falta cerrar el acceso y sembrar rápido."]]],
    ["Ricardo Vargas", "Podemos aportar mano de obra el fin de semana si el distrito pone el transporte.", 12, [
      ["Camila Torres", "Ricardo", "Me sumo, Ricardo. En mi cuadra tenemos palas y carretillas."]]],
    ["Sofía Quispe", "Con árboles y dos bancas ese pasaje volvería a ser un lugar para los niños.", 8, []],
    ["Andrés Delgado", "El riego tecnificado está bien, pero que se diga quién paga el agua.", 4, []]
  ],
  "PV-003": [
    ["Valeria Soto", "Salgo de clases a las 9 p. m. y hago ese tramo casi corriendo.", 5, []],
    ["José Mendoza", "Tres cuadras de postes está bien, pero primero hay que podar: la luz que ya existe no llega al piso.", 5, [
      ["María Cruz", "José", "José, la poda ayuda, pero en la segunda cuadra directamente no hay poste."],
      ["José Mendoza", "María", "Tienes razón, María. Que se haga la poda ya y los postes en la segunda etapa."],
      ["Javier Rojas", "María", "Yo mediría la luz de noche con los vecinos y mandaría las fotos como evidencia."]]],
    ["Patricia Campos", "Pido que incluyan una cámara en el paradero, ahí fue el último robo.", 3, []],
    ["Mateo Aguilar", "Que sean postes LED con reparación garantizada, no focos que duran un mes.", 1, []]
  ],
  "PV-004": [
    ["Rocío Mamani", "Mi mamá no puede caminar hasta el centro de salud; un módulo en el parque le ayudaría mucho.", 26, []],
    ["Gustavo Medina", "Pido que se avise con anticipación el horario y las vacunas disponibles.", 18, [
      ["Carmen Salas", "Gustavo", "Gustavo, podrían anunciarlo en la parroquia y en el mercado, no solo en redes."],
      ["Gustavo Medina", "Carmen", "Buena idea, Carmen. Muchos adultos mayores no usan redes sociales."]]],
    ["Rosa Huamán", "Sería bueno contar con sillas de espera y sombra para las personas mayores.", 9, []],
    ["Luis Chávez", "Que lleven personal suficiente; la última vez la cola daba la vuelta al parque.", 5, []]
  ],
  "PV-005": [
    ["Diego Vega", "Dejé de ir en bici a la estación porque me robaron una rueda.", 8, [
      ["Karen Díaz", "Diego", "Diego, ¿vigilados con persona o con cámara? Cambia mucho el costo."],
      ["Diego Vega", "Karen", "Para empezar, cámara y buena luz, Karen. Si se usa mucho, un vigilante en hora punta."]]],
    ["Gabriela Ríos", "Que haya espacio para bicicletas con silla de niño, son más largas.", 6, []],
    ["Sergio Paredes", "Preferiría que no se ocupe la vereda; ya es angosta junto a la estación.", 4, [
      ["Milagros Flores", "Sergio", "Sergio, se pueden poner en la zona donde hoy estacionan autos mal."]]],
    ["Andrea Gutiérrez", "Apoyado. Una bici menos en el micro es un asiento más para alguien.", 2, []]
  ],
  "PV-006": [
    ["Carmen Quispe", "Los contenedores por color ayudan, pero hay que enseñar qué va en cada uno.", 3, [
      ["Luis Torres", "Carmen", "Carmen, un cartel con dibujos en cada punto resolvería la mitad del problema."]]],
    ["Jorge Salas", "Como comerciante, necesito que el recojo sea antes de abrir.", 2, [
      ["Valeria Mamani", "Jorge", "Jorge, a las 6 a. m. sería ideal; así los clientes no ven las bolsas acumuladas."],
      ["Jorge Salas", "Valeria", "A esa hora sí, Valeria. Los puestos de verdura ya estamos ahí."]]],
    ["Elena Rojas", "Los residuos orgánicos podrían ir a compost para los parques del distrito.", 2, []],
    ["Mateo Castro", "Que publiquen cuánto se recicla cada mes para ver si vale la pena ampliarlo.", 1, []]
  ],
  "PV-007": [
    ["Álvaro Campos", "Trabajo hasta las 7 p. m. y la biblioteca ya está cerrada cuando llego.", 22, [
      ["Sofía Delgado", "Álvaro", "Álvaro, a mí me pasa igual. Los sábados por la tarde también servirían."],
      ["Álvaro Campos", "Sofía", "Sería perfecto, Sofía. Podríamos pedir las dos cosas."]]],
    ["Gabriela Núñez", "Más horario también serviría para quienes preparan exámenes de admisión.", 15, []],
    ["Ricardo Cruz", "Habrá que ver la seguridad a la salida; a las 10 p. m. esa calle está vacía.", 10, [
      ["Daniela Vargas", "Ricardo", "Se puede pedir una ronda del serenazgo a la hora de cierre, Ricardo."]]],
    ["Camila Huamán", "Con enchufes y buen internet se llenaría todas las noches.", 6, []]
  ],
  "PV-008": [
    ["Patricia Aguilar", "Uso silla de ruedas y hay dos cuadras por las que simplemente no puedo pasar.", 13, [
      ["Javier Medina", "Patricia", "Patricia, ¿cuáles son? Podríamos adjuntar fotos para que se prioricen."],
      ["Patricia Aguilar", "Javier", "Las dos que están detrás de la municipalidad, Javier. Hoy subo las fotos."]]],
    ["Héctor Soto", "Que las rampas tengan la pendiente correcta; algunas nuevas son imposibles de subir.", 10, []],
    ["Lucía Gutiérrez", "También ayudaría a los coches de bebé y a los adultos mayores.", 7, []],
    ["Carlos Ramos", "De acuerdo, siempre que se publique qué cuadras entran en el presupuesto y cuáles no.", 3, []]
  ],
  "PV-009": [
    ["Andrea Salas", "Dos árboles secos de mi cuadra pueden caerse con el viento; llevamos años pidiendo que los retiren.", 30, []],
    ["Raúl Cárdenas", "Propongo que la poda se haga fuera de la temporada de nidos de las aves.", 21, [
      ["Elena Chávez", "Raúl", "Raúl, de acuerdo, pero los árboles que ya tapan el alumbrado no pueden esperar."],
      ["Raúl Cárdenas", "Elena", "Entonces poda de emergencia solo en esos, Elena, revisando que no haya nidos."]]],
    ["Lucía Ramos", "Que se publique el cronograma por cuadras para que podamos hacer seguimiento.", 11, []],
    ["Miguel Díaz", "Por cada árbol retirado deberían sembrar uno nuevo en el mismo sitio.", 7, []]
  ]
};

/* Completa los debates sin borrar nada de lo que ya escribieron las personas usuarias */
CA.completarDebates = function (datos) {
  var HORA = 3600000;

  function votos(n, prefijo) { var v = []; for (var k = 0; k < n; k++) { v.push("demo-" + (prefijo || "") + k); } return v; }

  /* Fecha dentro del periodo en que la consulta estuvo abierta (fraccion entre 0 y 1) */
  function fechaEn(i, fraccion) {
    var fin = Math.min(Date.now(), new Date(i.cierre).getTime()) - HORA;
    var inicio = Math.min(new Date((i.etapas && i.etapas.publicada) || fin - 240 * HORA).getTime(), fin - 12 * HORA);
    return new Date(inicio + (fin - inicio) * Math.min(0.98, fraccion)).toISOString();
  }

  function existe(id) { return datos.comentarios.some(function (c) { return c.id === id; }); }

  function respuesta(c, k, alias, para, texto, fecha) {
    var id = c.id + "-d" + (k + 1);
    c.respuestas = c.respuestas || [];
    if (c.respuestas.some(function (r) { return r.id === id; })) { return; }
    c.respuestas.push({ id: id, autor: "demo-debate-" + id, alias: alias, para: para, fecha: fecha, texto: texto, distrito: c.distrito });
  }

  /* Fecha de la respuesta número k, siempre posterior al comentario y nunca futura */
  function despues(fecha, k, total) {
    var base = new Date(fecha).getTime(), margen = Math.max(0, Date.now() - base);
    return new Date(base + margen * (k + 1) / (total + 1)).toISOString();
  }

  function comentario(i, id, articulo, postura, alias, texto, fraccion, utiles) {
    var c = { id: id, iniciativaId: i.id, articulo: articulo, postura: postura, alias: alias, autor: "demo-debate-" + id, fecha: fechaEn(i, fraccion),
      utiles: votos(utiles), noUtiles: votos(utiles % 4, "nu-"), respuestas: [], texto: texto, distrito: i.distrito || "Lima" };
    datos.comentarios.push(c);
    return c;
  }

  /* 1. Iniciativas del equipo */
  var DISTRITOS = ["Lince", "Comas", "San Juan de Lurigancho", "Los Olivos", "Jesús María", "Villa El Salvador", "Ate", "Surquillo"];
  $.each(CA.debatesIniciativas, function (id, aportes) {
    var i = datos.iniciativas.filter(function (x) { return x.id === id; })[0];
    if (!i) { return; }
    aportes.forEach(function (a, q) {
      var cid = "db-" + id + "-" + (q + 1);
      if (existe(cid)) { return; }
      var c = comentario(i, cid, a[0], a[1], a[2], a[3], 0.15 + q * 0.2, a[4].length ? 30 - q * 3 : 7 + q * 2);
      if (!i.distrito) { c.distrito = DISTRITOS[(id.length + q * 3 + Number(id.slice(-2))) % DISTRITOS.length]; }
      a[4].forEach(function (r, k) { respuesta(c, k, r[0], r[1], r[2], despues(c.fecha, k, a[4].length)); });
    });
  });

  /* 2. Conversaciones anteriores que continúan */
  $.each(CA.debatesContinuacion, function (cid, lista) {
    var c = datos.comentarios.filter(function (x) { return x.id === cid; })[0];
    if (!c) { return; }
    var desde = (c.respuestas || []).reduce(function (m, r) { return r.fecha > m ? r.fecha : m; }, c.fecha);
    lista.forEach(function (r, k) { respuesta(c, k, r[0], r[1], r[2], despues(desde, k, lista.length)); });
  });

  /* 3. Iniciativas distritales: dos aportes propios del tema y, en una de cada dos, un ida y vuelta */
  var NOMBRES = ["María Quispe", "José Ramos", "Miguel Flores", "Ana Huamán", "Pedro Rojas", "Lucero Castro", "Renzo Mendoza", "Fabiola Vega", "Julio Salas", "Nadia Paredes", "Víctor Núñez", "Teresa Cruz", "Kevin Torres", "Yesenia Gutiérrez", "Óscar Díaz", "Pilar Vargas", "Hugo Mamani", "Iris Chávez", "Marco Aguilar", "Noelia Soto"];
  datos.iniciativas.filter(function (i) { return /^ORD-1\d{3}$/.test(i.id) && typeof i.plantilla === "number"; }).forEach(function (i) {
    var t = CA.debatesPlantillas[i.plantilla], n = Number(i.id.slice(4));
    if (!t || existe("db-" + i.id + "-1")) { return; }
    function persona(k) { return NOMBRES[(n * 3 + k * 7) % NOMBRES.length]; }
    var quienes = { A: persona(0), B: persona(1), C: persona(2) };
    function primero(nombre) { return nombre.split(" ")[0]; }
    function llenar(texto) { return texto.replace(/\{([ABC])\}/g, function (m, l) { return primero(quienes[l]); }); }
    var principal = comentario(i, "db-" + i.id + "-1", t.aportes[0][0], t.aportes[0][1], quienes.A, t.aportes[0][2], 0.3, n % 2 ? 29 + (n % 7) : 8 + (n % 9));
    comentario(i, "db-" + i.id + "-2", t.aportes[1][0], t.aportes[1][1], persona(3), t.aportes[1][2], 0.6, 5 + (n % 11));
    if (n % 2) {
      var largo = n % 3 === 0 ? 2 : t.hilo.length;
      t.hilo.slice(0, largo).forEach(function (r, k) { respuesta(principal, k, quienes[r[0]], primero(quienes[r[1]]), llenar(r[2]), despues(principal.fecha, k, largo)); });
    }
  });

  /* 4. Propuestas del muro (solo las de demostración) */
  datos.propuestas.forEach(function (p) {
    p.comentarios = p.comentarios || [];
    var semilla = CA.debatesMuro[p.id];
    if (!semilla || p.autorSeudonimo || p.comentarios.some(function (c) { return /^dm-/.test(c.id || ""); })) { return; }
    var nuevos = semilla.map(function (s, q) {
      var c = { id: "dm-" + p.id + "-" + (q + 1), autor: "demo-muro-" + p.id + q, alias: s[0], texto: s[1], fecha: CA.fecha(-s[2]), distrito: p.distrito,
        utiles: votos(s[3].length ? 18 - q : 4 + q), respuestas: [] };
      s[3].forEach(function (r, k) { respuesta(c, k, r[0], r[1], r[2], despues(c.fecha, k, s[3].length)); });
      return c;
    });
    /* Los comentarios antiguos de ejemplo no tenían identificador: se reemplazan por la conversación completa */
    p.comentarios = nuevos.concat(p.comentarios.filter(function (c) { return !!c.id; }));
  });
};
