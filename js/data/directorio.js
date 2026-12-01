/* =========================================================
   directorio.js — Autoridades del periodo 2026–2031 según
   Wikipedia en español y notas de prensa, consultadas el
   1 de diciembre de 2026; fotografías de Wikimedia Commons.
   El prototipo NO atribuye iniciativas ni opiniones a estas
   personas.
   ========================================================= */
CA.fuenteListas = "https://es.wikipedia.org/wiki/Periodo_parlamentario_2026-2031_del_Congreso_de_la_Rep%C3%BAblica_del_Per%C3%BA";

/* Grupos parlamentarios, ordenados por número de escaños */
CA.bancadas = [{"id": "fp", "nombre": "Fuerza Popular", "color": "#e9511b"}, {"id": "jp", "nombre": "Juntos por el Perú", "color": "#4a9a0c"}, {"id": "pbg", "nombre": "Partido del Buen Gobierno", "color": "#d9b400"}, {"id": "rp", "nombre": "Renovación Popular", "color": "#07769f"}, {"id": "obras", "nombre": "Partido Cívico OBRAS", "color": "#146b2e"}, {"id": "an", "nombre": "Ahora Nación", "color": "#d10f0f"}, {"id": "ind", "nombre": "Independiente", "color": "#8a8f98"}];

CA.gobierno = [
 {
  "id": "keiko-fujimori",
  "nombre": "Keiko Fujimori",
  "cargo": "Presidenta de la República (2026–2031)",
  "foto": "./assets/images/autoridades/keiko-fujimori.jpg",
  "resena": "Nació en Lima en 1975 y es administradora. Lidera Fuerza Popular y fue congresista entre 2006 y 2011. Es la primera mujer elegida por voto popular para la Presidencia del Perú.",
  "fuente": "https://es.wikipedia.org/wiki/Keiko_Fujimori",
  "partido": "fp"
 },
 {
  "id": "luis-galarreta",
  "nombre": "Luis Galarreta",
  "cargo": "Primer vicepresidente · Presidente del Consejo de Ministros",
  "foto": "./assets/images/autoridades/luis-galarreta.jpg",
  "resena": "Abogado y empresario limeño. Fue congresista por Lima y presidió el Congreso en el periodo 2017–2018.",
  "fuente": "https://es.wikipedia.org/wiki/Luis_Galarreta",
  "partido": "fp"
 },
 {
  "ref": "miguel-angel-torres-morales"
 },
 {
  "ref": "oscar-de-jesus-reto-otero"
 },
 {
  "id": "renzo-reggiardo",
  "nombre": "Renzo Reggiardo",
  "cargo": "Alcalde metropolitano de Lima (desde octubre de 2025)",
  "foto": "./assets/images/autoridades/renzo-reggiardo.jpg",
  "resena": "Empresario limeño. Fue congresista entre 2006 y 2016.",
  "fuente": "https://es.wikipedia.org/wiki/Renzo_Reggiardo"
 }
];

CA.legisladores = [
  {"id": "miguel-angel-torres-morales", "nombre": "Miguel Torres Morales", "camara": "Senado", "bancada": "fp", "distrito": "Distrito nacional", "cargo": "Presidente del Senado (2026–2027) · Segundo vicepresidente de la República", "foto": "./assets/images/autoridades/miguel-torres.jpg", "resena": "Abogado limeño. Fue congresista por Lima entre 2016 y 2020.", "fuente": "https://es.wikipedia.org/wiki/Miki_Torres"},
  {"id": "martha-gladys-chavez-cossio", "nombre": "Martha Chávez", "camara": "Senado", "bancada": "fp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Martha_Ch%C3%A1vez"},
  {"id": "fernando-miguel-rospigliosi-capurro", "nombre": "Fernando Rospigliosi", "camara": "Senado", "bancada": "fp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Fernando_Rospigliosi"},
  {"id": "carmen-patricia-juarez-gallegos", "nombre": "Patricia Juárez", "camara": "Senado", "bancada": "fp", "distrito": "Distrito nacional", "portavoz": true, "foto": "./assets/images/autoridades/patricia-juarez.jpg", "resena": "Abogada nacida en Marcona (Ica). Fue teniente alcaldesa de Lima entre 2015 y 2018 y congresista en 2021–2026.", "fuente": "https://es.wikipedia.org/wiki/Patricia_Ju%C3%A1rez"},
  {"id": "martha-lupe-moyano-delgado", "nombre": "Martha Moyano", "camara": "Senado", "bancada": "fp", "distrito": "Distrito nacional", "foto": "./assets/images/autoridades/martha-moyano.jpg", "resena": "Política del Callao con varios periodos parlamentarios.", "fuente": "https://es.wikipedia.org/wiki/Martha_Moyano"},
  {"id": "cesar-augusto-astudillo-salcedo", "nombre": "César Astudillo Salcedo", "camara": "Senado", "bancada": "fp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/C%C3%A9sar_Astudillo_Salcedo"},
  {"id": "carlos-fernando-mesia-ramirez", "nombre": "Carlos Mesía", "camara": "Senado", "bancada": "fp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Carlos_Mes%C3%ADa"},
  {"id": "jose-mercedes-castillo-terrones", "nombre": "Mercedes Castillo", "camara": "Senado", "bancada": "jp", "distrito": "Distrito nacional", "portavoz": true, "foto": "./assets/images/autoridades/mercedes-castillo.jpg", "resena": "Agricultor y ganadero cajamarquino.", "fuente": "https://es.wikipedia.org/wiki/Mercedes_Castillo"},
  {"id": "silvana-emperatriz-robles-araujo", "nombre": "Silvana Robles", "camara": "Senado", "bancada": "jp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Silvana_Robles"},
  {"id": "bernardo-jaime-quito-sarmiento", "nombre": "Jaime Quito", "camara": "Senado", "bancada": "jp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Jaime_Quito"},
  {"id": "saul-andres-armacanqui-morales", "nombre": "Saúl Armacanqui", "camara": "Senado", "bancada": "jp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Sa%C3%BAl_Armacanqui"},
  {"id": "iber-antenor-maravi-olarte", "nombre": "Íber Maraví", "camara": "Senado", "bancada": "jp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/%C3%8Dber_Marav%C3%AD"},
  {"id": "alejandro-munante-barrios", "nombre": "Alejandro Muñante", "camara": "Senado", "bancada": "rp", "distrito": "Distrito nacional", "foto": "./assets/images/autoridades/alejandro-munante.jpg", "resena": "Abogado nacido en Iquitos.", "fuente": "https://es.wikipedia.org/wiki/Alejandro_Mu%C3%B1ante"},
  {"id": "katherine-milagros-ampuero-meza", "nombre": "Katherine Ampuero", "camara": "Senado", "bancada": "rp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Katherine_Ampuero"},
  {"id": "maria-lourdes-pia-alcorta-suero", "nombre": "Lourdes Alcorta", "camara": "Senado", "bancada": "rp", "distrito": "Distrito nacional", "portavoz": true, "foto": "./assets/images/autoridades/lourdes-alcorta.jpg", "resena": "Publicista y comunicadora social. Fue congresista durante tres periodos.", "fuente": "https://es.wikipedia.org/wiki/Lourdes_Alcorta"},
  {"id": "estanislao-edgar-mancha-pineda", "nombre": "Edgar Mancha", "camara": "Senado", "bancada": "rp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Edgar_Mancha"},
  {"id": "absalon-vasquez-villanueva", "nombre": "Absalón Vásquez", "camara": "Senado", "bancada": "rp", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Absal%C3%B3n_V%C3%A1squez"},
  {"id": "flavio-felipe-figallo-rivadeneyra", "nombre": "Flavio Figallo", "camara": "Senado", "bancada": "pbg", "distrito": "Distrito nacional", "portavoz": true, "foto": "./assets/images/autoridades/flavio-figallo.jpg", "resena": "Sociólogo y catedrático. Fue viceministro de Gestión Pedagógica entre 2014 y 2016.", "fuente": "https://es.wikipedia.org/wiki/Flavio_Figallo"},
  {"id": "patricia-milagros-iturregui-byrne", "nombre": "Patricia Iturregui", "camara": "Senado", "bancada": "pbg", "distrito": "Distrito nacional"},
  {"id": "susana-flor-de-maria-matute-charun", "nombre": "Susana Matute", "camara": "Senado", "bancada": "pbg", "distrito": "Distrito nacional"},
  {"id": "carlos-david-caballero-leon", "nombre": "David Caballero León", "camara": "Senado", "bancada": "pbg", "distrito": "Distrito nacional"},
  {"id": "jorge-octavio-gavidia-rodriguez", "nombre": "Jorge Gavidia", "camara": "Senado", "bancada": "ind", "distrito": "Distrito nacional"},
  {"id": "daniel-hugo-barragan-coloma", "nombre": "Daniel Barragán", "camara": "Senado", "bancada": "obras", "distrito": "Distrito nacional", "portavoz": true, "foto": "./assets/images/autoridades/daniel-barragan.jpg", "resena": "Militar en retiro. Fue ministro de Defensa en 2022.", "fuente": "https://es.wikipedia.org/wiki/Daniel_Barrag%C3%A1n"},
  {"id": "agripina-maria-del-pilar-flores-cordova", "nombre": "Agripina Flores", "camara": "Senado", "bancada": "obras", "distrito": "Distrito nacional"},
  {"id": "walter-francisco-gago-rodriguez", "nombre": "Walter Gagó", "camara": "Senado", "bancada": "obras", "distrito": "Distrito nacional"},
  {"id": "roger-miguel-astucuri-laura", "nombre": "Roger Astucuri", "camara": "Senado", "bancada": "obras", "distrito": "Distrito nacional"},
  {"id": "pablo-alfonso-lopez-chau-nava", "nombre": "Alfonso López-Chau", "camara": "Senado", "bancada": "an", "distrito": "Distrito nacional", "portavoz": true, "foto": "./assets/images/autoridades/alfonso-lopez-chau.jpg", "resena": "Economista. Fue director del Banco Central de Reserva (2006–2012) y rector de la Universidad Nacional de Ingeniería (2021–2025). Lidera Ahora Nación.", "fuente": "https://es.wikipedia.org/wiki/Alfonso_L%C3%B3pez-Chau"},
  {"id": "jaime-ricardo-delgado-zegarra", "nombre": "Jaime Delgado Zegarra", "camara": "Senado", "bancada": "an", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Jaime_Delgado_Zegarra"},
  {"id": "ruth-luque-ibarra", "nombre": "Ruth Luque", "camara": "Senado", "bancada": "an", "distrito": "Distrito nacional", "foto": "./assets/images/autoridades/ruth-luque.jpg", "resena": "Abogada cusqueña. Fue congresista en 2021–2026.", "fuente": "https://es.wikipedia.org/wiki/Ruth_Luque"},
  {"id": "mirtha-esther-vasquez-chuquilin", "nombre": "Mirtha Vásquez", "camara": "Senado", "bancada": "an", "distrito": "Distrito nacional", "fuente": "https://es.wikipedia.org/wiki/Mirtha_V%C3%A1squez"},
  {"id": "jose-berley-arista-arbildo", "nombre": "José Arista", "camara": "Senado", "bancada": "fp", "distrito": "Amazonas", "fuente": "https://es.wikipedia.org/wiki/Jos%C3%A9_Arista"},
  {"id": "nilza-merly-chacon-trujillo", "nombre": "Nilza Chacón", "camara": "Senado", "bancada": "fp", "distrito": "Áncash", "fuente": "https://es.wikipedia.org/wiki/Nilza_Chac%C3%B3n"},
  {"id": "andres-avelino-ramos-huillcas", "nombre": "Andrés Ramos Huillcas", "camara": "Senado", "bancada": "jp", "distrito": "Apurímac", "fuente": "https://es.wikipedia.org/wiki/Andr%C3%A9s_Ramos_Huillcas"},
  {"id": "juver-nilson-flores", "nombre": "Juver Nilson", "camara": "Senado", "bancada": "pbg", "distrito": "Arequipa"},
  {"id": "edyson-humberto-morales-ramirez", "nombre": "Humberto Morales", "camara": "Senado", "bancada": "jp", "distrito": "Ayacucho", "fuente": "https://es.wikipedia.org/wiki/Humberto_Morales"},
  {"id": "segundo-leocadio-tapia-bernal", "nombre": "Segundo Tapia", "camara": "Senado", "bancada": "fp", "distrito": "Cajamarca", "fuente": "https://es.wikipedia.org/wiki/Segundo_Tapia_Bernal"},
  {"id": "jacques-salomon-rodrich-ackerman", "nombre": "Jacques Rodrich", "camara": "Senado", "bancada": "fp", "distrito": "Callao", "fuente": "https://es.wikipedia.org/wiki/Jacques_Rodrich"},
  {"id": "wilfredo-verano-saravia", "nombre": "Wilfredo Verano", "camara": "Senado", "bancada": "jp", "distrito": "Cusco"},
  {"id": "joaquin-yauri-tunque", "nombre": "Joaquín Yauri", "camara": "Senado", "bancada": "jp", "distrito": "Huancavelica"},
  {"id": "serafin-andres-lujan", "nombre": "Serafín Andrés Luján", "camara": "Senado", "bancada": "jp", "distrito": "Huánuco", "fuente": "https://es.wikipedia.org/wiki/Seraf%C3%ADn_Andr%C3%A9s_Luj%C3%A1n"},
  {"id": "rafael-gustavo-yamashiro-ore", "nombre": "Rafael Yamashiro", "camara": "Senado", "bancada": "fp", "distrito": "Ica", "fuente": "https://es.wikipedia.org/wiki/Rafael_Yamashiro"},
  {"id": "david-julio-jimenez-heredia", "nombre": "David Jiménez Heredia", "camara": "Senado", "bancada": "fp", "distrito": "Junín"},
  {"id": "victor-seferino-flores-ruiz", "nombre": "Víctor Flores Ruíz", "camara": "Senado", "bancada": "fp", "distrito": "La Libertad"},
  {"id": "alejandro-aurelio-aguinaga-recuenco", "nombre": "Alejandro Aguinaga", "camara": "Senado", "bancada": "fp", "distrito": "Lambayeque", "foto": "./assets/images/autoridades/alejandro-aguinaga.jpg", "resena": "Médico cirujano trujillano. Representa a Lambayeque.", "fuente": "https://es.wikipedia.org/wiki/Alejandro_Aguinaga"},
  {"id": "francisco-jose-calisto-giampietri", "nombre": "Francisco Calisto Giampietri", "camara": "Senado", "bancada": "rp", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Francisco_Calisto_Giampietri"},
  {"id": "maria-de-los-milagros-jackeline-jauregui-martinez-de-aguayo", "nombre": "Milagros Jáuregui", "camara": "Senado", "bancada": "rp", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Milagros_J%C3%A1uregui"},
  {"id": "nora-bonifaz-carmona", "nombre": "Nora Bonifaz", "camara": "Senado", "bancada": "pbg", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Nora_Bonifaz"},
  {"id": "marco-enrique-miyashiro-arashiro", "nombre": "Marco Miyashiro", "camara": "Senado", "bancada": "fp", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Marco_Miyashiro"},
  {"id": "elard-galo-melgar-valdez", "nombre": "Elard Melgar Valdez", "camara": "Senado", "bancada": "fp", "distrito": "Lima Provincias", "fuente": "https://es.wikipedia.org/wiki/Elard_Melgar_Valdez"},
  {"id": "juan-carlos-del-aguila-cardenas", "nombre": "Juan Carlos del Águila Cárdenas", "camara": "Senado", "bancada": "fp", "distrito": "Loreto", "fuente": "https://es.wikipedia.org/wiki/Juan_Carlos_del_%C3%81guila"},
  {"id": "hugo-isaac-ccahuana-aymachoque", "nombre": "Hugo Ccahuana", "camara": "Senado", "bancada": "jp", "distrito": "Loreto"},
  {"id": "victor-raul-cutipa-ccama", "nombre": "Víctor Cutipa Ccama", "camara": "Senado", "bancada": "jp", "distrito": "Moquegua", "fuente": "https://es.wikipedia.org/wiki/V%C3%ADctor_Cutipa_Ccama"},
  {"id": "percy-herbert-osorio-palpan", "nombre": "Percy Osorio", "camara": "Senado", "bancada": "jp", "distrito": "Pasco"},
  {"id": "karla-melisa-schaefer-cuculiza", "nombre": "Karla Schaefer", "camara": "Senado", "bancada": "fp", "distrito": "Piura", "fuente": "https://es.wikipedia.org/wiki/Karla_Schaefer"},
  {"id": "jose-moises-chipana-chipana", "nombre": "Moisés Chipana", "camara": "Senado", "bancada": "jp", "distrito": "Puno", "fuente": "https://es.wikipedia.org/wiki/Mois%C3%A9s_Chipana"},
  {"id": "victor-manuel-noriega-reategui", "nombre": "Víctor Noriega Reátegui", "camara": "Senado", "bancada": "fp", "distrito": "San Martín", "fuente": "https://es.wikipedia.org/wiki/V%C3%ADctor_Noriega_Re%C3%A1tegui"},
  {"id": "juana-guisella-ticona-cohaila", "nombre": "Guisella Ticona", "camara": "Senado", "bancada": "obras", "distrito": "Tacna"},
  {"id": "hector-jose-ventura-angel", "nombre": "Héctor Ventura", "camara": "Senado", "bancada": "fp", "distrito": "Tumbes", "fuente": "https://es.wikipedia.org/wiki/H%C3%A9ctor_Ventura"},
  {"id": "jorge-velasquez-portocarrero", "nombre": "Jorge Velásquez Portocarrero", "camara": "Senado", "bancada": "fp", "distrito": "Ucayali", "fuente": "https://es.wikipedia.org/wiki/Jorge_Vel%C3%A1squez_Portocarrero"},
  {"id": "miguel-angel-velazquez-garcia", "nombre": "Miguel Ángel Velázquez", "camara": "Senado", "bancada": "rp", "distrito": "Extranjero"},
  {"id": "royser-castro-grandez", "nombre": "Royser Castro", "camara": "Diputados", "bancada": "fp", "distrito": "Amazonas"},
  {"id": "mery-eliana-infantes-castaneda", "nombre": "Mery Infantes", "camara": "Diputados", "bancada": "fp", "distrito": "Amazonas"},
  {"id": "luzmila-maria-del-carmen-gamarra-pita", "nombre": "Maka Gamarra", "camara": "Diputados", "bancada": "fp", "distrito": "Áncash"},
  {"id": "carlos-alberto-dominguez-herrera", "nombre": "Carlos Domínguez Herrera", "camara": "Diputados", "bancada": "fp", "distrito": "Áncash", "fuente": "https://es.wikipedia.org/wiki/Carlos_Dom%C3%ADnguez_Herrera"},
  {"id": "daniel-jefferson-varas-seguin", "nombre": "Daniel Varas", "camara": "Diputados", "bancada": "jp", "distrito": "Áncash"},
  {"id": "jose-miguel-marcelo-salazar", "nombre": "José Marcelo Salazar", "camara": "Diputados", "bancada": "an", "distrito": "Áncash"},
  {"id": "edgar-adrian-alvaron-de-la-cruz", "nombre": "Edgar Adrián Alvaron de la Cruz", "camara": "Diputados", "bancada": "obras", "distrito": "Áncash"},
  {"id": "jesus-perez-alccahuaman", "nombre": "Jesús Pérez Alccahuamán", "camara": "Diputados", "bancada": "jp", "distrito": "Apurímac", "fuente": "https://es.wikipedia.org/wiki/Jes%C3%BAs_P%C3%A9rez_Alccahuam%C3%A1n"},
  {"id": "luz-merida-soto-ferrari", "nombre": "Luz Mérida Soto", "camara": "Diputados", "bancada": "jp", "distrito": "Apurímac"},
  {"id": "edgar-gonzalez-polar", "nombre": "Édgar Demver González Polar", "camara": "Diputados", "bancada": "pbg", "distrito": "Arequipa"},
  {"id": "gloria-charito-hirache-pizarro", "nombre": "Gloria Charito Hirache Pizarro", "camara": "Diputados", "bancada": "pbg", "distrito": "Arequipa"},
  {"id": "amalia-emilia-palomino-pacheco", "nombre": "Amalia Emilia Palomino Pacheco", "camara": "Diputados", "bancada": "jp", "distrito": "Arequipa"},
  {"id": "mary-bibiana-armenta-valencia", "nombre": "Mary Bibiana Armenta Valencia", "camara": "Diputados", "bancada": "an", "distrito": "Arequipa"},
  {"id": "christian-aranda-vazquez", "nombre": "Christian Aranda", "camara": "Diputados", "bancada": "rp", "distrito": "Arequipa"},
  {"id": "luis-aurelio-masco-caceres", "nombre": "Luis Aurelio Masco Cáceres", "camara": "Diputados", "bancada": "obras", "distrito": "Arequipa"},
  {"id": "alejandro-jose-manay-pillaca", "nombre": "Alejandro Manay", "camara": "Diputados", "bancada": "jp", "distrito": "Ayacucho"},
  {"id": "pilar-sulca-castillo", "nombre": "Pilar Sulca Castillo", "camara": "Diputados", "bancada": "jp", "distrito": "Ayacucho"},
  {"id": "freshman-bruitron-martinez", "nombre": "Freshman Bruitrón Martínez", "camara": "Diputados", "bancada": "an", "distrito": "Ayacucho"},
  {"id": "yenifer-noelia-paredes-navarro", "nombre": "Yenifer Paredes", "camara": "Diputados", "bancada": "jp", "distrito": "Cajamarca", "fuente": "https://es.wikipedia.org/wiki/Yenifer_Paredes"},
  {"id": "gabriel-robertino-gonzales-delgado", "nombre": "Gabriel Gonzáles Delgado", "camara": "Diputados", "bancada": "jp", "distrito": "Cajamarca"},
  {"id": "jessica-roxana-guevara-ramirez", "nombre": "Jessica Guevara Ramírez", "camara": "Diputados", "bancada": "jp", "distrito": "Cajamarca"},
  {"id": "luis-angel-jibaja-ramos", "nombre": "Luis Ángel Jibaja Ramos", "camara": "Diputados", "bancada": "jp", "distrito": "Cajamarca"},
  {"id": "juan-amilcar-villanueva-calderon", "nombre": "Juan Amilcar Villanueva Calderón", "camara": "Diputados", "bancada": "jp", "distrito": "Cajamarca"},
  {"id": "segundo-senovio-ticlla-rafael", "nombre": "Segundo Ticlla", "camara": "Diputados", "bancada": "fp", "distrito": "Cajamarca", "fuente": "https://es.wikipedia.org/wiki/Segundo_Ticlla"},
  {"id": "auristela-ana-obando-morgan", "nombre": "Auristela Obando Morgan", "camara": "Diputados", "bancada": "fp", "distrito": "Callao", "fuente": "https://es.wikipedia.org/wiki/Auristela_Obando"},
  {"id": "angel-bruno-bobadilla-galindo", "nombre": "Ángel Bruno Bobadilla Galindo", "camara": "Diputados", "bancada": "fp", "distrito": "Callao"},
  {"id": "fernando-alberto-garcia-huby", "nombre": "Fernando Alberto García Huby", "camara": "Diputados", "bancada": "pbg", "distrito": "Callao"},
  {"id": "carlos-alberto-yalta-sotelo", "nombre": "Carlos Yalta Sotelo", "camara": "Diputados", "bancada": "rp", "distrito": "Callao"},
  {"id": "anali-marquez-huanca", "nombre": "Analí Márquez", "camara": "Diputados", "bancada": "jp", "distrito": "Cusco", "fuente": "https://es.wikipedia.org/wiki/Anal%C3%AD_M%C3%A1rquez"},
  {"id": "julian-luis-perez-mallqui", "nombre": "Julián Pérez Mallqui", "camara": "Diputados", "bancada": "jp", "distrito": "Cusco", "fuente": "https://es.wikipedia.org/wiki/Juli%C3%A1n_P%C3%A9rez_Mallqui"},
  {"id": "cesar-augusto-holguin-loaiza", "nombre": "César Augusto Holguín Loaiza", "camara": "Diputados", "bancada": "an", "distrito": "Cusco", "portavoz": true, "fuente": "https://es.wikipedia.org/wiki/C%C3%A9sar_Augusto_Holgu%C3%ADn_Loaiza"},
  {"id": "heber-lopez-letona", "nombre": "Heber López Letona", "camara": "Diputados", "bancada": "obras", "distrito": "Cusco"},
  {"id": "edwin-espinoza-huillca", "nombre": "Edwin Espinoza Huillca", "camara": "Diputados", "bancada": "pbg", "distrito": "Cusco"},
  {"id": "catherin-norma-palomino-casavilca", "nombre": "Catherin Palomino", "camara": "Diputados", "bancada": "jp", "distrito": "Huancavelica", "fuente": "https://es.wikipedia.org/wiki/Catherin_Palomino"},
  {"id": "hector-guillen-valencia", "nombre": "Héctor Guillén Valencia", "camara": "Diputados", "bancada": "jp", "distrito": "Huancavelica"},
  {"id": "yuli-liliana-ambrosio-dominguez", "nombre": "Yuli Ambrosio", "camara": "Diputados", "bancada": "jp", "distrito": "Huánuco"},
  {"id": "marco-antonio-flores-valdizan", "nombre": "Marco Flores Valdizán", "camara": "Diputados", "bancada": "jp", "distrito": "Huánuco"},
  {"id": "karina-juliza-beteta-rubin", "nombre": "Karina Beteta", "camara": "Diputados", "bancada": "fp", "distrito": "Huánuco", "fuente": "https://es.wikipedia.org/wiki/Karina_Beteta"},
  {"id": "carlos-alberto-zegarra-sanchez", "nombre": "Carlos Zegarra Sánchez", "camara": "Diputados", "bancada": "fp", "distrito": "Ica", "fuente": "https://es.wikipedia.org/wiki/Carlos_Zegarra_S%C3%A1nchez"},
  {"id": "jose-ricardo-yataco-torrealva", "nombre": "José Yataco", "camara": "Diputados", "bancada": "obras", "distrito": "Ica", "fuente": "https://es.wikipedia.org/wiki/Jos%C3%A9_Yataco"},
  {"id": "lila-marianela-prado-vallejos", "nombre": "Lila Prado", "camara": "Diputados", "bancada": "pbg", "distrito": "Ica", "fuente": "https://es.wikipedia.org/wiki/Lila_Prado"},
  {"id": "mady-veronica-yonz-nunez", "nombre": "Verónica Yonz", "camara": "Diputados", "bancada": "rp", "distrito": "Ica", "fuente": "https://es.wikipedia.org/wiki/Ver%C3%B3nica_Yonz"},
  {"id": "ana-bertha-patino-urco", "nombre": "Ana Patiño Urco", "camara": "Diputados", "bancada": "fp", "distrito": "Junín"},
  {"id": "cesar-augusto-muedas-balbiese", "nombre": "César Muedas", "camara": "Diputados", "bancada": "an", "distrito": "Junín"},
  {"id": "marlon-alberto-aguirre-ramos", "nombre": "Marlon Aguirre", "camara": "Diputados", "bancada": "jp", "distrito": "Junín"},
  {"id": "maximo-peralta-jorpa", "nombre": "Máximo Peralta", "camara": "Diputados", "bancada": "obras", "distrito": "Junín", "fuente": "https://es.wikipedia.org/wiki/M%C3%A1ximo_Peralta"},
  {"id": "carmen-georgina-duarte-patino-de-pezet", "nombre": "Gina Duarte", "camara": "Diputados", "bancada": "pbg", "distrito": "Junín"},
  {"id": "gilmer-trujillo-zegarra", "nombre": "Gilmer Trujillo", "camara": "Diputados", "bancada": "fp", "distrito": "La Libertad", "fuente": "https://es.wikipedia.org/wiki/Gilmer_Trujillo"},
  {"id": "leticia-maruja-leyva-baylon", "nombre": "Leticia Maruja Leyva Baylón", "camara": "Diputados", "bancada": "fp", "distrito": "La Libertad"},
  {"id": "geanmarco-antonio-quezada-castro", "nombre": "Geanmarco Antonio Quezada Castro", "camara": "Diputados", "bancada": "fp", "distrito": "La Libertad"},
  {"id": "marino-teofilo-lavado-valdivia", "nombre": "Marino Lavado", "camara": "Diputados", "bancada": "jp", "distrito": "La Libertad"},
  {"id": "nora-maria-llaque-linares", "nombre": "Nora María Llaque Linares", "camara": "Diputados", "bancada": "pbg", "distrito": "La Libertad"},
  {"id": "diego-alonso-fernando-bazan-calderon", "nombre": "Diego Bazán", "camara": "Diputados", "bancada": "rp", "distrito": "La Libertad", "foto": "./assets/images/autoridades/diego-bazan.jpg", "resena": "Empresario trujillano. Fue congresista en 2021–2026.", "fuente": "https://es.wikipedia.org/wiki/Diego_Baz%C3%A1n"},
  {"id": "demetrio-flavio-vallqui-calderon", "nombre": "Demetrio Flavio Vallqui Calderón", "camara": "Diputados", "bancada": "obras", "distrito": "La Libertad"},
  {"id": "jose-marvin-palma-mendoza", "nombre": "Marvin Palma", "camara": "Diputados", "bancada": "fp", "distrito": "Lambayeque", "fuente": "https://es.wikipedia.org/wiki/Marvin_Palma"},
  {"id": "javier-alejandro-castro-cruz", "nombre": "Javier Castro Cruz", "camara": "Diputados", "bancada": "fp", "distrito": "Lambayeque", "fuente": "https://es.wikipedia.org/wiki/Javier_Castro_Cruz"},
  {"id": "liliana-milagros-takayama-jimenez", "nombre": "Milagros Takayama", "camara": "Diputados", "bancada": "fp", "distrito": "Lambayeque", "fuente": "https://es.wikipedia.org/wiki/Milagros_Takayama"},
  {"id": "ernesto-alonzo-zunini-yerren", "nombre": "Ernesto Zunini Yerrén", "camara": "Diputados", "bancada": "jp", "distrito": "Lambayeque", "portavoz": true, "fuente": "https://es.wikipedia.org/wiki/Ernesto_Zunini"},
  {"id": "segundo-juan-castrejon-fernandez", "nombre": "Segundo Juan Castrejón Fernández", "camara": "Diputados", "bancada": "pbg", "distrito": "Lambayeque", "fuente": "https://es.wikipedia.org/wiki/Segundo_Castrej%C3%B3n"},
  {"id": "norma-martina-yarrow-lumbreras", "nombre": "Norma Yarrow", "camara": "Diputados", "bancada": "rp", "distrito": "Lima", "foto": "./assets/images/autoridades/norma-yarrow.jpg", "resena": "Arquitecta y empresaria. Fue congresista en 2021–2026.", "fuente": "https://es.wikipedia.org/wiki/Norma_Yarrow"},
  {"id": "jose-isidro-baella-malca", "nombre": "José Baella", "camara": "Diputados", "bancada": "rp", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Jos%C3%A9_Baella"},
  {"id": "roxana-maria-rocha-gallegos", "nombre": "Roxana Rocha", "camara": "Diputados", "bancada": "rp", "distrito": "Lima", "portavoz": true, "fuente": "https://es.wikipedia.org/wiki/Roxana_Rocha"},
  {"id": "javier-jose-luis-cipriani-thorne", "nombre": "Javier Cipriani", "camara": "Diputados", "bancada": "rp", "distrito": "Lima"},
  {"id": "gustavo-alexander-segura-figueroa", "nombre": "Alex Segura Figueroa", "camara": "Diputados", "bancada": "rp", "distrito": "Lima"},
  {"id": "frank-krklec-torres", "nombre": "Frank Krklec", "camara": "Diputados", "bancada": "rp", "distrito": "Lima"},
  {"id": "paola-isabel-martinez-paitan", "nombre": "Paola Martínez", "camara": "Diputados", "bancada": "rp", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Paola_Mart%C3%ADnez"},
  {"id": "leo-miguel-de-paz-lancho", "nombre": "Leo Miguel De Paz Lancho", "camara": "Diputados", "bancada": "rp", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Leo_De_Paz"},
  {"id": "aldo-antonio-bravo-quispe", "nombre": "Aldo Antonio Bravo Quispe", "camara": "Diputados", "bancada": "rp", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Aldo_Bravo"},
  {"id": "oscar-de-jesus-reto-otero", "nombre": "Óscar Reto", "camara": "Diputados", "bancada": "pbg", "distrito": "Lima", "cargo": "Presidente de la Cámara de Diputados (2026–2027)", "resena": "Militar y politólogo nacido en Zorritos (Tumbes).", "fuente": "https://es.wikipedia.org/wiki/%C3%93scar_Reto"},
  {"id": "nathaly-milagros-molina-soto", "nombre": "Nathaly Molina", "camara": "Diputados", "bancada": "pbg", "distrito": "Lima"},
  {"id": "luis-eliseo-quispe-candia", "nombre": "Luis Quispe", "camara": "Diputados", "bancada": "pbg", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Luis_Quispe"},
  {"id": "hilda-judit-fernandez-de-la-torre", "nombre": "Hilda Fernández de la Torre", "camara": "Diputados", "bancada": "pbg", "distrito": "Lima"},
  {"id": "jessica-benitez-barrionuevo", "nombre": "Jessica Benítez Barrionuevo", "camara": "Diputados", "bancada": "pbg", "distrito": "Lima"},
  {"id": "rossana-herminia-alayza-maccera", "nombre": "Rossana Herminia Alayza Maccera", "camara": "Diputados", "bancada": "pbg", "distrito": "Lima"},
  {"id": "romina-alejandra-uribe-saenz", "nombre": "Romina Uribe", "camara": "Diputados", "bancada": "pbg", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Romina_Uribe"},
  {"id": "cecilia-isabel-chacon-de-vettori", "nombre": "Cecilia Chacón", "camara": "Diputados", "bancada": "fp", "distrito": "Lima", "portavoz": true, "foto": "./assets/images/autoridades/cecilia-chacon.jpg", "resena": "Política nacida en Chiclayo. Fue congresista durante tres periodos.", "fuente": "https://es.wikipedia.org/wiki/Cecilia_Chac%C3%B3n"},
  {"id": "diethell-columbus-murata", "nombre": "Diethell Columbus", "camara": "Diputados", "bancada": "fp", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Diethell_Columbus"},
  {"id": "rosangella-andrea-barbaran-reyes", "nombre": "Rosangella Barbarán", "camara": "Diputados", "bancada": "fp", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Rosangella_Barbar%C3%A1n"},
  {"id": "pier-paolo-figari-mendoza", "nombre": "Pier Figari", "camara": "Diputados", "bancada": "fp", "distrito": "Lima"},
  {"id": "marco-antonio-pacheco-quispe", "nombre": "Marco Pacheco Quispe", "camara": "Diputados", "bancada": "fp", "distrito": "Lima"},
  {"id": "pierangeli-daniela-dodero-jovich", "nombre": "Pierangeli Dodero", "camara": "Diputados", "bancada": "fp", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Pierangeli_Dodero"},
  {"id": "flor-de-jesus-meza-rivera", "nombre": "Flor de Jesús Meza Rivera", "camara": "Diputados", "bancada": "fp", "distrito": "Lima"},
  {"id": "harvey-julio-colchado-huamani", "nombre": "Harvey Colchado", "camara": "Diputados", "bancada": "an", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Harvey_Colchado"},
  {"id": "indira-isabel-huilca-flores", "nombre": "Indira Huilca", "camara": "Diputados", "bancada": "an", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Indira_Huilca"},
  {"id": "bernardino-jair-manrique-olivera", "nombre": "Jair Manrique", "camara": "Diputados", "bancada": "an", "distrito": "Lima", "fuente": "https://es.wikipedia.org/wiki/Jair_Manrique"},
  {"id": "angel-renato-meneses-crispin", "nombre": "Ángel Meneses", "camara": "Diputados", "bancada": "an", "distrito": "Lima"},
  {"id": "jenny-cristina-samanez-gonzales-vigil", "nombre": "Jenny Samanez", "camara": "Diputados", "bancada": "obras", "distrito": "Lima"},
  {"id": "victor-eduardo-pinan-mamani", "nombre": "Víctor Piñan", "camara": "Diputados", "bancada": "obras", "distrito": "Lima", "portavoz": true},
  {"id": "andrea-dayna-medina-stein", "nombre": "Andrea Dayna Medina Stein", "camara": "Diputados", "bancada": "obras", "distrito": "Lima"},
  {"id": "raul-jesus-camargo-porta", "nombre": "Raúl Jesús Camargo Porta", "camara": "Diputados", "bancada": "obras", "distrito": "Lima"},
  {"id": "giannina-iris-avendano-vilca", "nombre": "Giannina Iris Avendaño Vilca", "camara": "Diputados", "bancada": "jp", "distrito": "Lima"},
  {"id": "gladys-griselda-andrade-salguero-de-alvarez", "nombre": "Gladys Andrade", "camara": "Diputados", "bancada": "fp", "distrito": "Lima Provincias"},
  {"id": "alexander-salas-rivera", "nombre": "Alexander Salas Rivera", "camara": "Diputados", "bancada": "fp", "distrito": "Lima Provincias"},
  {"id": "arturo-cesar-eusebio-padilla", "nombre": "Arturo César Eusebio Padilla", "camara": "Diputados", "bancada": "obras", "distrito": "Lima Provincias"},
  {"id": "milagros-karina-santana-vera", "nombre": "Milagros Karina Santana Vera", "camara": "Diputados", "bancada": "pbg", "distrito": "Lima Provincias"},
  {"id": "nary-benvinda-pinasco-montenegro", "nombre": "Nary Pinasco", "camara": "Diputados", "bancada": "fp", "distrito": "Loreto", "fuente": "https://es.wikipedia.org/wiki/Nary_Pinasco"},
  {"id": "cesar-manuel-vidaurre-floridas", "nombre": "César Manuel Vidaurre Floridas", "camara": "Diputados", "bancada": "fp", "distrito": "Loreto"},
  {"id": "ana-luisa-yufra-lugo", "nombre": "Ana Luisa Yufra Lugo", "camara": "Diputados", "bancada": "fp", "distrito": "Loreto"},
  {"id": "azucena-isla-rojas", "nombre": "Azucena Isla Rojas", "camara": "Diputados", "bancada": "jp", "distrito": "Loreto"},
  {"id": "james-arturo-holguin-aguirre", "nombre": "James Holguín Aguirre", "camara": "Diputados", "bancada": "jp", "distrito": "Madre de Dios"},
  {"id": "haydee-celinda-poma-huamani", "nombre": "Haydee Celinda Poma Huamani", "camara": "Diputados", "bancada": "jp", "distrito": "Madre de Dios"},
  {"id": "graciela-chipana-condori", "nombre": "Graciela Chipana Condori", "camara": "Diputados", "bancada": "jp", "distrito": "Moquegua"},
  {"id": "nery-rodolfo-fernandez-nina", "nombre": "Nery Rodolfo Fernández Nina", "camara": "Diputados", "bancada": "pbg", "distrito": "Moquegua", "portavoz": true},
  {"id": "jhonn-brayam-valqui-ordonez", "nombre": "Jhonn Brayam Valqui Ordoñez", "camara": "Diputados", "bancada": "fp", "distrito": "Pasco"},
  {"id": "kim-tami-munoz-yurivilca", "nombre": "Kim Tami Muñoz Yurivilca", "camara": "Diputados", "bancada": "fp", "distrito": "Pasco"},
  {"id": "cesar-manuel-revilla-villanueva", "nombre": "César Revilla", "camara": "Diputados", "bancada": "fp", "distrito": "Piura", "fuente": "https://es.wikipedia.org/wiki/C%C3%A9sar_Revilla"},
  {"id": "eduardo-enrique-castillo-rivas", "nombre": "Eduardo Enrique Castillo Rivas", "camara": "Diputados", "bancada": "fp", "distrito": "Piura", "fuente": "https://es.wikipedia.org/wiki/Eduardo_Castillo_%28pol%C3%ADtico%29"},
  {"id": "carmela-paucara-paxi", "nombre": "Carmela Paucará", "camara": "Diputados", "bancada": "fp", "distrito": "Piura", "fuente": "https://es.wikipedia.org/wiki/Carmela_Paucar%C3%A1"},
  {"id": "maria-luisa-silupu-inga", "nombre": "María Luisa Silupú Inga", "camara": "Diputados", "bancada": "fp", "distrito": "Piura", "fuente": "https://es.wikipedia.org/wiki/Mar%C3%ADa_Luisa_Silup%C3%BA_Inga"},
  {"id": "miguel-felix-huaman-cornejo", "nombre": "Miguel Huamán", "camara": "Diputados", "bancada": "pbg", "distrito": "Piura", "fuente": "https://es.wikipedia.org/wiki/Miguel_Huam%C3%A1n"},
  {"id": "felix-see-hung-chang-apuy", "nombre": "Félix Chang", "camara": "Diputados", "bancada": "rp", "distrito": "Piura", "fuente": "https://es.wikipedia.org/wiki/F%C3%A9lix_Chang"},
  {"id": "henry-antonio-albanil-carmona", "nombre": "Henry Albañil", "camara": "Diputados", "bancada": "obras", "distrito": "Piura", "fuente": "https://es.wikipedia.org/wiki/Henry_Alba%C3%B1il"},
  {"id": "jessica-sadith-perez-quispe", "nombre": "Sadith Pérez", "camara": "Diputados", "bancada": "jp", "distrito": "Puno"},
  {"id": "cesar-hugo-tito-rojas", "nombre": "César Tito Rojas", "camara": "Diputados", "bancada": "jp", "distrito": "Puno", "fuente": "https://es.wikipedia.org/wiki/C%C3%A9sar_Tito_Rojas"},
  {"id": "remigio-condori-flores", "nombre": "Remigio Condori Flores", "camara": "Diputados", "bancada": "jp", "distrito": "Puno", "fuente": "https://es.wikipedia.org/wiki/Remigio_Condori_Flores"},
  {"id": "helard-bladimir-sonco-villanueva", "nombre": "Bladimir Sonco", "camara": "Diputados", "bancada": "an", "distrito": "Puno"},
  {"id": "dina-irene-hancco-hancco", "nombre": "Dina Hancco", "camara": "Diputados", "bancada": "obras", "distrito": "Puno"},
  {"id": "olver-pena-cordova", "nombre": "Olver Peña Córdova", "camara": "Diputados", "bancada": "jp", "distrito": "San Martín"},
  {"id": "jacqueline-viviana-tapullima-insapillo", "nombre": "Jacqueline Viviana Tapullima Insapillo", "camara": "Diputados", "bancada": "jp", "distrito": "San Martín"},
  {"id": "luis-arturo-alegria-garcia", "nombre": "Arturo Alegría", "camara": "Diputados", "bancada": "fp", "distrito": "San Martín", "fuente": "https://es.wikipedia.org/wiki/Arturo_Alegr%C3%ADa"},
  {"id": "francisco-javier-gatica-vega", "nombre": "Francisco Javier Gatica Vega", "camara": "Diputados", "bancada": "fp", "distrito": "San Martín"},
  {"id": "juan-cesar-cabrera-nieto", "nombre": "Juan César Cabrera Nieto", "camara": "Diputados", "bancada": "obras", "distrito": "Tacna"},
  {"id": "svieta-valia-fernandez-gonzalez", "nombre": "Svieta Fernández", "camara": "Diputados", "bancada": "jp", "distrito": "Tacna"},
  {"id": "rafael-aldo-celiz-castillo", "nombre": "Rafael Aldo Celiz Castillo", "camara": "Diputados", "bancada": "fp", "distrito": "Tumbes"},
  {"id": "maria-candelaria-ramos-rosales", "nombre": "María Ramos Rosales", "camara": "Diputados", "bancada": "fp", "distrito": "Tumbes", "fuente": "https://es.wikipedia.org/wiki/Mar%C3%ADa_Ramos_Rosales"},
  {"id": "jessica-lizbeth-navas-sanchez", "nombre": "Jessica Navas", "camara": "Diputados", "bancada": "fp", "distrito": "Ucayali"},
  {"id": "jaime-americo-abensur-pinasco", "nombre": "Jaime Américo Abensur Pinasco", "camara": "Diputados", "bancada": "fp", "distrito": "Ucayali"},
  {"id": "oswar-elbis-cahuaza-mitivire", "nombre": "Oswar Elbis Cahuaza Mitivire", "camara": "Diputados", "bancada": "jp", "distrito": "Ucayali"},
  {"id": "jorge-arturo-zeballos-aponte", "nombre": "Jorge Zeballos Aponte", "camara": "Diputados", "bancada": "rp", "distrito": "Extranjero"},
  {"id": "liz-huli-mendoza-bernedo", "nombre": "Liz Huli Mendoza Bernedo", "camara": "Diputados", "bancada": "fp", "distrito": "Extranjero"}
];

CA.creditos = [
 {
  "archivo": "assets/images/lugares/congreso.jpg",
  "titulo": "Palacio del congreso de la República del Perú.jpg",
  "autor": "Herwarth Morales",
  "licencia": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Palacio_del_congreso_de_la_Rep%C3%BAblica_del_Per%C3%BA.jpg"
 },
 {
  "archivo": "assets/images/lugares/hemiciclo.jpg",
  "titulo": "Vista panorámica del Hemiciclo de sesiones del Congreso del Peru.jpg",
  "autor": "Congreso de la República del Perú from Lima, Perú",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Vista_panor%C3%A1mica_del_Hemiciclo_de_sesiones_del_Congreso_del_Peru.jpg"
 },
 {
  "archivo": "assets/images/lugares/parque-surco.jpg",
  "titulo": "Patio de comidas del Parque de la Amistad de Santiago de Surco.jpg",
  "autor": "Angel Olin",
  "licencia": "CC BY-SA 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Patio_de_comidas_del_Parque_de_la_Amistad_de_Santiago_de_Surco.jpg"
 },
 {
  "archivo": "assets/images/lugares/malecon-miraflores.jpg",
  "titulo": "Malecón de Miraflores - Lima.jpg",
  "autor": "Angela Vanessa Ortiz",
  "licencia": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Malec%C3%B3n_de_Miraflores_-_Lima.jpg"
 },
 {
  "archivo": "assets/images/lugares/metropolitano.jpg",
  "titulo": "Estación Plaza de Flores del Metropolitano.jpg",
  "autor": "TomasVial",
  "licencia": "CC0",
  "url": "https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_Plaza_de_Flores_del_Metropolitano.jpg"
 },
 {
  "archivo": "assets/images/lugares/escuela-rural.jpg",
  "titulo": "Nivín. De mañana en la escuela rural.jpg",
  "autor": "Escuela de Nivín",
  "licencia": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Niv%C3%ADn._De_ma%C3%B1ana_en_la_escuela_rural.jpg"
 },
 {
  "archivo": "assets/images/lugares/ciclovia.jpg",
  "titulo": "Ciclovía Salaverry 2024.jpg",
  "autor": "(SVPG)",
  "licencia": "CC BY 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Ciclov%C3%ADa_Salaverry_2024.jpg"
 },
 {
  "archivo": "assets/images/lugares/mercado.jpg",
  "titulo": "Mercado Central de Lima 12.jpg",
  "autor": "Ovruni",
  "licencia": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Mercado_Central_de_Lima_12.jpg"
 },
 {
  "archivo": "assets/images/lugares/cusco.jpg",
  "titulo": "Catedral, Plaza de Armas, Cusco, Perú, 2015-07-31, DD 77.JPG",
  "autor": "Diego Delso",
  "licencia": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Catedral,_Plaza_de_Armas,_Cusco,_Per%C3%BA,_2015-07-31,_DD_77.JPG"
 },
 {
  "archivo": "assets/images/lugares/yanahuara.jpg",
  "titulo": "Mirador of Yanahuara, Arequipa.jpg",
  "autor": "Filipe Fortes",
  "licencia": "CC BY-SA 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Mirador_of_Yanahuara,_Arequipa.jpg"
 },
 {
  "archivo": "assets/images/lugares/serenazgo.jpg",
  "titulo": "2017 Lima - Automóvil del Serenazgo de Lima - Plaza Francia.jpg",
  "autor": "Felipe Restrpo Acosta",
  "licencia": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:2017_Lima_-_Autom%C3%B3vil_del_Serenazgo_de_Lima_-_Plaza_Francia.jpg"
 },
 {
  "archivo": "assets/images/lugares/parque-kennedy.jpg",
  "titulo": "Parque Kennedy Miraflores (3912337253).jpg",
  "autor": "Francisco Anzola",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Parque_Kennedy_Miraflores_(3912337253).jpg"
 },
 {
  "archivo": "assets/images/autoridades/miguel-torres.jpg",
  "titulo": "Miki Torres, Presidente del Congreso (cropped).jpg",
  "autor": "Ministerio de Relaciones Exteriores",
  "licencia": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Miki_Torres,_Presidente_del_Congreso_(cropped).jpg"
 },
 {
  "archivo": "assets/images/autoridades/alejandro-munante.jpg",
  "titulo": "Alejandro Muñante (cropped).jpg",
  "autor": "Ministerio de Defensa del Perú",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Alejandro_Mu%C3%B1ante_(cropped).jpg"
 },
 {
  "archivo": "assets/images/autoridades/ruth-luque.jpg",
  "titulo": "Ministro de la Producción expone ante el Senado la agenda estratégica y acciones del sector frente al FEN - 55518936715 (cropped).jpg",
  "autor": "Ministerio de la Producción",
  "licencia": "Public domain",
  "url": "https://commons.wikimedia.org/wiki/File:Ministro_de_la_Producci%C3%B3n_expone_ante_el_Senado_la_agenda_estrat%C3%A9gica_y_acciones_del_sector_frente_al_FEN_-_55518936715_(cropped).jpg"
 },
 {
  "archivo": "assets/images/autoridades/alejandro-aguinaga.jpg",
  "titulo": "Alejandro Aguinaga 2.jpg",
  "autor": "Alejandro_Aguinaga.jpg: Congreso de la República del Perú derivative work: Athenchen (talk)",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Alejandro_Aguinaga_2.jpg"
 },
 {
  "archivo": "assets/images/autoridades/patricia-juarez.jpg",
  "titulo": "Patricia Juárez.jpg",
  "autor": "Ministerio de Relaciones Exteriores del Perú",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Patricia_Ju%C3%A1rez.jpg"
 },
 {
  "archivo": "assets/images/autoridades/martha-moyano.jpg",
  "titulo": "Martha Moyano en 2010.jpg",
  "autor": "Congreso de la República del Perú",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Martha_Moyano_en_2010.jpg"
 },
 {
  "archivo": "assets/images/autoridades/diego-bazan.jpg",
  "titulo": "Diego Bazán Calderón.jpg",
  "autor": "Robertfloresc",
  "licencia": "CC BY-SA 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Diego_Baz%C3%A1n_Calder%C3%B3n.jpg"
 },
 {
  "archivo": "assets/images/autoridades/renzo-reggiardo.jpg",
  "titulo": "Renzo Reggiardo 2.jpg",
  "autor": "Renzo_Reggiardo.jpg: Congreso de la República del Perú derivative work: Athenchen (talk)",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Renzo_Reggiardo_2.jpg"
 },
 {
  "archivo": "assets/images/autoridades/keiko-fujimori.jpg",
  "titulo": "Presidenta Keiko Fujimori.jpg",
  "autor": "Isaac Castillo/Presidencia de la República",
  "licencia": "Public domain",
  "url": "https://commons.wikimedia.org/wiki/File:Presidenta_Keiko_Fujimori.jpg"
 },
 {
  "archivo": "assets/images/autoridades/luis-galarreta.jpg",
  "titulo": "Luis Galarreta 2019.jpg",
  "autor": "總統府",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Luis_Galarreta_2019.jpg"
 },
 {
  "archivo": "assets/images/autoridades/mercedes-castillo.jpg",
  "titulo": "Congresista José Mercedes Castillo.jpg",
  "autor": "Ministerio de la Producción",
  "licencia": "Public domain",
  "url": "https://commons.wikimedia.org/wiki/File:Congresista_Jos%C3%A9_Mercedes_Castillo.jpg"
 },
 {
  "archivo": "assets/images/autoridades/flavio-figallo.jpg",
  "titulo": "Flavio Felipe Figallo Rivadeneyra.jpg",
  "autor": "Santi Chuco",
  "licencia": "CC BY 4.0",
  "url": "https://commons.wikimedia.org/wiki/File:Flavio_Felipe_Figallo_Rivadeneyra.jpg"
 },
 {
  "archivo": "assets/images/autoridades/lourdes-alcorta.jpg",
  "titulo": "Lourdes Alcorta 2.jpg",
  "autor": "Congreso de la República del Perú",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Lourdes_Alcorta_2.jpg"
 },
 {
  "archivo": "assets/images/autoridades/daniel-barragan.jpg",
  "titulo": "Daniel Barragán Coloma (cropped).jpg",
  "autor": "Ministerio de Defensa del Perú",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Daniel_Barrag%C3%A1n_Coloma_(cropped).jpg"
 },
 {
  "archivo": "assets/images/autoridades/alfonso-lopez-chau.jpg",
  "titulo": "Alfonso López-Chau.jpg",
  "autor": "UCH Peru",
  "licencia": "CC BY 3.0",
  "url": "https://commons.wikimedia.org/wiki/File:Alfonso_L%C3%B3pez-Chau.jpg"
 },
 {
  "archivo": "assets/images/autoridades/cecilia-chacon.jpg",
  "titulo": "Cecilia Chacón2.jpg",
  "autor": "Cecilia_Chacón.jpg: Congreso de la República del Perú derivative work: Athenchen (talk)",
  "licencia": "CC BY 2.0",
  "url": "https://commons.wikimedia.org/wiki/File:Cecilia_Chac%C3%B3n2.jpg"
 },
 {
  "archivo": "assets/images/autoridades/norma-yarrow.jpg",
  "titulo": "Norma Yarrow en 2021.jpg",
  "autor": "Andrés Hurtado",
  "licencia": "CC BY 3.0",
  "url": "https://commons.wikimedia.org/wiki/File:Norma_Yarrow_en_2021.jpg"
 }
];
