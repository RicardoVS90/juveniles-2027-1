/* Lecciones 1 a 4 · Enero
   En los textos, [[CLAVE|texto]] se convierte en un botón que abre el versículo. */
const LECCIONES = [];

/* =========================== LECCIÓN 1 =========================== */
LECCIONES.push({
  n:1, mes:"Enero", titulo:"Caminos de dos mundos",
  tema:"Tanto la creación del mundo como la caída de Lucifer inician la historia del plan de redención de la humanidad.",
  imgAlt:"Varias manos abrazan un globo terráqueo",
  relato:[["ISA.14","Isaías 14"],["REV.12","Apocalipsis 12"],["GEN.1","Génesis 1"],["GEN.2","Génesis 2"]],
  comentario:"Patriarcas y profetas, capítulos 1 y 2",
  clave:"REV.12.7-9",
  pasaje:[["ISA.14.12-15","Isaías 14:12-15"],["REV.12.7-9","Apocalipsis 12:7-9"],["GEN.1","Génesis 1"],["GEN.2.1-3","Génesis 2:1-3"]],
  hola:"¡Bienvenido al trimestre! 🎉 Empezamos por el principio: <b>dos mundos</b> y una gran batalla.",
  sabias:`<p>Según un estudio del año 2009 del grupo Barna, la mayoría de los norteamericanos considera que Satanás no es un ser real, sino solo un símbolo del mal. Apenas un <b>27 %</b> cree firmemente que el diablo existe y puede afectar la vida de las personas.</p><p class="mut">El grupo más inclinado a creer en su existencia fueron los mormones (60 %), y los menos persuadidos, católicos, episcopales y metodistas (solo una quinta parte). <i>Fuente citada por la lección: www.barna.org</i></p>`,
  opinas:{tipo:"rank",
    intro:"Quizás la pregunta más desafiante para un cristiano es <b>por qué Dios permitió que el pecado corrompiera su mundo perfecto</b>. ¿A cuál de estas personas te costaría más explicárselo? Ordenalas con ▲▼: arriba la más difícil, abajo la más fácil.",
    items:["Un ateo de mente abierta que busca una respuesta lógica a los grandes problemas de la vida","Una joven de 17 años que contrajo el virus del sida por una transfusión de sangre","Un padre que descubre que un familiar lejano abusó sexualmente de su hijo de seis años","Un empleado acusado falsamente y despedido por su raza","Un socorrista voluntario que todos los días enfrenta los traumas de los desastres naturales"],
    top:"Más difícil", bottom:"Más fácil",
    fb:"No hay un orden «correcto». Si te costó, es normal: el sufrimiento es real y duele. Pero la Biblia muestra que el mal no vino de Dios: empezó con la rebelión de Lucifer, y Dios lo permite por un tiempo para que todos vean la diferencia entre su gobierno de amor y el de Satanás. Jesús lo resumió así: el ladrón vino a destruir; él vino a dar vida en abundancia ([[JHN.10.10]]).",
    preguntas:["¿Por qué crees que este ejercicio es tan difícil?","¿Qué creencias básicas hacen falta para entender este asunto?","¿Qué evidencia o testimonio darías para explicar por qué un Dios de amor permitiría esta clase de tragedia?","¿Qué persona de la lista se beneficiaría más con una comprensión profunda del propósito de la creación?"]},
  escenas:[
    ["👑","Lucero, el querubín perfecto","Antes de que existiera la Tierra, en el cielo había un ángel brillante y hermoso, un querubín protector. Era perfecto en todos sus caminos… hasta que se halló maldad en él.","EZK.28.13-15"],
    ["🪞","«Seré semejante al Altísimo»","En su corazón decidió subir, poner su trono sobre las estrellas de Dios y ser como el Altísimo. Fijate cuántas veces dice «yo»: el orgullo fue la raíz de su caída.","ISA.14.12-14"],
    ["⚔️","Guerra en el cielo","Miguel y sus ángeles lucharon contra el dragón y los suyos. Satanás perdió su lugar en el cielo y fue arrojado a la Tierra junto con sus ángeles.","REV.12.7-9"],
    ["🌍","Dios crea un mundo nuevo","En seis días Dios llenó la Tierra de vida. Los cielos todavía cuentan su gloria.","PSA.19.1"],
    ["🧑‍🤝‍🧑","A imagen de Dios","Como obra maestra, Dios creó al ser humano, varón y mujer, a su imagen y semejanza, y le dio dominio sobre la creación.","GEN.1.26-27"],
    ["🌅","El primer sábado","Dios vio que todo era bueno en gran manera. El séptimo día reposó, lo bendijo y lo santificó: un regalo que existía antes del pecado.","GEN.1.31-2.3"]
  ],
  notaHistoria:"<b>🔎 Dato de Lumi:</b> el sábado, el matrimonio, el trabajo y las caminatas con Dios ya existían <b>antes</b> de que entrara el pecado. ¡Son parte del diseño original de Dios para nuestra felicidad!",
  explica:[
    ["¿Qué datos de estos pasajes indican quién fue Lucifer? ¿Qué papel desempeñaba en el cielo? ¿Cómo era? ¿Qué le causó la caída? ¿Qué deseaba más que cualquier otra cosa? ¿Cuál fue la respuesta de Dios?","Leé [[EZK.28.13-15]] (cómo era y qué papel tenía) e [[ISA.14.12-14]] (qué deseaba). La respuesta de Dios está en [[REV.12.7-9]]."],
    ["En tu opinión, ¿qué significa haber sido creado a imagen de Dios?","Pensá en capacidades que nos distinguen: pensar, elegir, amar, crear, relacionarnos con Dios ([[GEN.1.26-27]])."],
    ["¿Qué es lo más significativo del hecho de que los humanos hayamos sido creados a imagen de Dios?","Si llevás la imagen de Dios, tu valor no depende de lo que hacés ni de lo que otros dicen de vos. Mirá [[PSA.139.14-18]]."],
    ["¿Qué crees que significa el hecho de que el sábado, el matrimonio, el trabajo y las largas caminatas con Dios existieran antes de que el pecado entrara en el mundo?","Son regalos del diseño original, no «parches» después del pecado. Leé [[GEN.1.31-2.3]]."],
    ["Mencioná algunas ideas sobresalientes de esta lectura que hayas notado por primera vez.","Volvé a leer las escenas y anotá cualquier detalle que te sorprenda: el nombre «Lucero», el querubín protector, la guerra en el cielo…"],
    ["¿Cuál es el versículo que consideras la parte más importante de la historia? ¿Por qué?","No hay una sola respuesta. Muchos eligen [[GEN.1.26-27]] o [[REV.12.7-9]]. ¿Cuál te habla más a vos?"],
    ["¿Qué piensas que es más importante entender: por qué permitió Dios que siguiera el pecado, o qué pensaba el Señor cuando creó el mundo y la humanidad? Explica tu respuesta.","Las dos preguntas se responden mirando el carácter de Dios: un Dios que creó por amor y que quiere ser servido por amor (mirá la cita de «Más luz»)."]
  ],
  impacto:[["EZK.28.13-15","Perfecto eras… hasta que se halló en ti maldad"],["EPH.1.3-4","Nos escogió antes de la fundación del mundo"],["PSA.139.14-18","Formidables, maravillosas son tus obras"],["JHN.10.10","He venido para que tengan vida en abundancia"],["1PE.5.8","El diablo anda como león rugiente"]],
  luz:{t:"Dios desea de todas sus criaturas el servicio que nace del amor, de la comprensión y del aprecio de su carácter. No halla placer en una obediencia forzada, y otorga a todos libre albedrío para que puedan servirle voluntariamente.",c:"Patriarcas y profetas, pp. 12-13"},
  vista:[["El pecado tendría pocos adeptos si sus consecuencias ocurrieran de inmediato.","W. T. Purkiser, erudito, escritor y predicador norteamericano del siglo XX"],["El pecado te mantendrá alejado de la presencia de Dios o la presencia de Dios te mantendrá alejado del pecado.","Autor desconocido"]],
  dias:[
    ["Sábado","¿A quién le costaría más explicarlo?","<p>En «¿Qué opinas?» ordenaste a varias personas según lo difícil que sería explicarles por qué Dios permitió que siguiera el pecado. ¿Con quién te costaría más y por qué? ¿Cómo responderías? ¿Qué puntos clave usarías con esa persona?</p><p>Leé [[JHN.10.10]]: ¿cómo describe Jesús el plan de Dios y el de Satanás para la vida en la tierra? Imaginá que Lucifer hubiera desaparecido del cielo sin ninguna explicación: ¿cómo habrían afectado los rumores la relación de los demás con Dios?</p>"],
    ["Domingo","Lo hermoso del carácter de Dios","<p>Leé la caída de Lucifer en «La historia» y respondé las preguntas de «Explica la historia». ¿Qué verdades hermosas sobre el carácter de Dios ves en cómo trató la rebelión y en cómo creó a la humanidad? ¿Qué aspectos de esta historia te siguen resultando difíciles de entender?</p>"],
    ["Lunes","Un enemigo real","<p>Leé el Texto clave ([[REV.12.7-9]]) e imaginá la escena. Aunque muchos dicen que Satanás es solo un símbolo (como viste en «¿Lo sabías?»), la Biblia lo presenta como un adversario real y actual. ¿Cuáles son las buenas noticias que hay en este texto? ¿Cómo debería impactar tu manera de vivir saber que existe un diablo literal?</p>"],
    ["Martes","Servir por amor","<p>¿Por qué crees que el estilo de gobierno de Dios y su deseo de que lo sirvamos por amor nos resulta tan extraño? La cita de «Más luz» destaca el libre albedrío. Pensá en alguien que sirve a Dios libremente y con devoción, y en alguien que lo hace por temor u obligación. ¿Cómo te ayuda la actitud del primero en tu relación con Jesús? ¿Qué evidencias ves en su vida? ¿Te parece una actitud poco común?</p>"],
    ["Miércoles","Parafraseá un versículo","<p>Leé los «Puntos de impacto» y fijate en las frases clave que un amigo podría entender. Elegí el versículo que más te impactó y parafraseálo sin usar sus palabras principales. Preparate para explicar cómo empezó el mal y cómo Dios siguió adelante con su plan por amor a la humanidad. ¿Conocés a alguien confundido sobre el origen del pecado? Pedile a Dios que te muestre cómo compartir lo que aprendiste.</p>"],
    ["Jueves","Lectura: Patriarcas y profetas","<p>Si lo tenés a mano, leé los capítulos 1 y 2 de <i>Patriarcas y profetas</i> con la Biblia abierta. Mientras Elena G. de White comenta la caída de Lucifer y la semana de la creación, anotá las ideas que son nuevas para vos.</p>"],
    ["Viernes","«No puedo evitar ser asombroso»","<p>Una camiseta cristiana dice: «No puedo evitar ser asombroso — Génesis 1:26-27», porque fuimos creados a imagen de Dios ([[GEN.1.26-27]]). ¿Cómo eleva esto tu sentido de valor? ¿Podemos concentrarnos tanto en la creación que perdamos de vista al Creador?</p><p>Leé [[ISA.14.13-14|Isaías 14:13-14]] y [[EZK.28.17|Ezequiel 28:17]]: ¿qué causó la caída de Lucifer? ¿Dónde ves esa misma concentración egoísta hoy? ¿Qué vas a hacer esta semana para estar consciente del gran conflicto y adorar a Dios libremente?</p>"]
  ],
  juego:{tipo:"order",titulo:"Del cielo a la creación",items:[
    ["Lucero es creado como un querubín perfecto","EZK.28.13-15"],["Se halla maldad en él: quiere ser semejante al Altísimo","ISA.14.12-14"],["Hay una gran batalla en el cielo","REV.12.7-9"],["Satanás y sus ángeles son arrojados a la tierra","REV.12.7-9"],["Dios crea al ser humano a su imagen","GEN.1.26-27"],["Dios reposa el séptimo día y lo santifica","GEN.1.31-2.3"]]},
  quiz:[
    {q:"¿Quién luchó contra el dragón en la batalla del cielo?",o:["Gabriel y sus ángeles","Miguel y sus ángeles","Adán y Eva","Los profetas"],a:1,h:"Está en el Texto clave.",e:"«Miguel y sus ángeles luchaban contra el dragón» [[REV.12.7-9]]."},
    {q:"¿Qué quería Lucero según Isaías 14?",o:["Servir a los seres humanos","Esconderse de Dios","Ser semejante al Altísimo","Crear su propio mundo"],a:2,h:"Fijate cuántas veces dice «subiré».",e:"«Subiré… y seré semejante al Altísimo» [[ISA.14.12-14]]. El orgullo fue la raíz de su caída."},
    {q:"Según Ezequiel 28, ¿cómo era Lucero cuando fue creado?",o:["Malo desde el principio","Perfecto en todos sus caminos","Un ser humano","Un animal del Edén"],a:1,h:"«…desde el día que fuiste creado…»",e:"«Perfecto eras en todos tus caminos desde el día que fuiste creado, hasta que se halló en ti maldad» [[EZK.28.13-15]]."},
    {q:"¿Qué significa que fuimos creados «a imagen de Dios»?",o:["Que somos dioses","Que tenemos el mismo poder que Dios","Que reflejamos su carácter y podemos pensar, elegir y amar","Que no podemos pecar"],a:2,h:"Pensá en lo que nos diferencia de los animales.",e:"Fuimos creados para reflejar a Dios y relacionarnos con él [[GEN.1.26-27]]."},
    {q:"¿Qué existía ya antes de que entrara el pecado?",o:["El sábado y el matrimonio","Las enfermedades","La muerte","Las guerras"],a:0,h:"Revisá el «Dato de Lumi» de la historia.",e:"El sábado, el matrimonio y el trabajo son parte del diseño original de Dios [[GEN.1.31-2.3]]."},
    {q:"Según «Más luz», ¿qué clase de servicio desea Dios?",o:["Uno forzado","El que nace del amor","Uno por miedo al castigo","Uno solo de los ángeles"],a:1,h:"Dios «no halla placer en una obediencia forzada».",e:"Dios desea el servicio que nace del amor y otorga libre albedrío (Patriarcas y profetas, pp. 12-13)."},
    {q:"Según Juan 10:10, ¿para qué vino Jesús?",o:["Para juzgar al mundo","Para que tengamos vida en abundancia","Para fundar una ciudad","Para destruir"],a:1,h:"El ladrón viene a destruir; Jesús…",e:"«Yo he venido para que tengan vida, y para que la tengan en abundancia» [[JHN.10.10]]."},
    {q:"Según el estudio citado en «¿Lo sabías?», ¿qué porcentaje cree firmemente que Satanás es real?",o:["El 80 %","El 50 %","El 27 %","El 5 %"],a:2,h:"Apenas una cuarta parte.",e:"Solo un 27 % cree firmemente que Satanás es real; la mayoría lo considera un símbolo."}
  ],
  resumen:{gran:"El mal no vino de Dios: empezó con el orgullo de Lucifer. Pero Dios, por amor, creó un mundo perfecto y nos hizo a su imagen para que lo sirvamos libremente.",
    puntos:[["👑","El origen del mal","Lucero era un querubín perfecto, pero el orgullo lo llevó a querer ser como Dios.","ISA.14.12-14"],["⚔️","Una batalla real","Satanás fue expulsado del cielo y hoy sigue siendo un enemigo real que engaña al mundo.","REV.12.7-9"],["🌍","Creados con propósito","Dios nos hizo a su imagen: tenemos un valor enorme a sus ojos.","GEN.1.26-27"],["🌅","Regalos del Edén","El sábado, el matrimonio y el trabajo existían antes del pecado.","GEN.1.31-2.3"],["❤️","Libres para amar","Dios no quiere obediencia forzada: quiere un servicio que nazca del amor.",""]],
    memo:"JHN.10.10",pregunta:"¿Servís a Dios porque lo amás o solo por costumbre u obligación?"}
});

/* =========================== LECCIÓN 2 =========================== */
LECCIONES.push({
  n:2, mes:"Enero", titulo:"La ley inflexible se une con el amor inquebrantable",
  tema:"Adán y Eva quebrantan la confianza en su Creador.",
  imgAlt:"Dos jóvenes miran al cielo mientras alguien levanta un cordero",
  relato:[["GEN.3","Génesis 3"]], comentario:"Patriarcas y profetas, capítulos 3 y 4",
  clave:"GEN.3.8-9",
  pasaje:[["GEN.3","Génesis 3 (completo)"]],
  hola:"Esta semana: el día en que todo cambió en el Edén… y la pregunta de Dios: <b>«¿Dónde estás tú?»</b>",
  sabias:`<p>El grupo de investigación Barna publicó los resultados de dos preguntas de una encuesta:</p><p><b>1. Si una persona es buena o hace suficientes obras buenas, ¿se ganará un lugar en el cielo?</b><br>31 % firmemente de acuerdo · 20 % ligeramente de acuerdo · 11 % en ligero desacuerdo · 31 % en firme desacuerdo · 7 % no sabe.</p><p><b>2. El concepto del pecado es anticuado.</b><br>7 % firmemente de acuerdo · 6 % ligeramente de acuerdo · 15 % en ligero desacuerdo · 68 % en firme desacuerdo · 5 % no sabe.</p><p class="mut">¿Qué nos dicen estas cifras sobre cómo entiende la gente el pecado y la salvación?</p>`,
  opinas:{tipo:"poll",opciones:["De acuerdo","En desacuerdo"],
    intro:"¿Estás de acuerdo o en desacuerdo? Pensá en una razón para tu respuesta.",
    items:[
      ["El verdadero pecado en el jardín no consistió en escuchar la mentira de la serpiente, sino en desconfiar de lo que Dios ya había dicho.","La serpiente sembró una duda: «¿Conque Dios os ha dicho…?» ([[GEN.3.1]]). Comer el fruto fue el resultado de dejar de confiar en la palabra y en el amor de Dios."],
      ["El plan de salvación nos capacita para estar más cerca de Dios de lo que estuvieron Adán y Eva antes de la caída.","Elena G. de White escribió que en Cristo llegamos a estar «más íntimamente unidos a Dios que si nunca hubiéramos pecado» (mirá «Puntos de vista»)."],
      ["El hecho de que Cristo murió para pagar la deuda del pecado es evidencia de que la ley de amor de Dios es inflexible.","La ley no podía cambiarse («la paga del pecado es muerte», [[ROM.6.23]]), pero el amor de Dios tampoco: Jesús pagó la deuda por nosotros."]
    ],fb:"Fijate cómo se unen la ley que no se dobla y el amor que no se rompe. Esa es justamente la idea del título de la lección."},
  escenas:[
    ["🐍","La duda","La serpiente, más astuta que los demás animales, le habla a Eva y pone en duda lo que Dios había dicho.","GEN.3.1"],
    ["🍎","La mentira y la decisión","«No moriréis… seréis como Dios.» Eva ve el fruto, lo desea, come y le da a Adán.","GEN.3.4-5"],
    ["🍃","Desnudos y escondidos","Se les abren los ojos, se cubren con hojas de higuera y se esconden entre los árboles cuando oyen la voz de Dios.","GEN.3.8-9"],
    ["❓","«¿Dónde estás tú?»","Dios no llega gritando: busca y pregunta. Adán confiesa que tuvo miedo y se escondió.","GEN.3.8-9"],
    ["👉","Las excusas","Adán culpa a la mujer «que me diste»; la mujer culpa a la serpiente. Nadie quiere hacerse cargo.","GEN.3.12-13"],
    ["🐑","Túnicas de pieles","Dios mismo los viste. Para eso tuvo que morir un animal: una primera imagen del sacrificio de Jesús.","GEN.3.21"],
    ["🔥","Fuera del Edén","Para que no comieran del árbol de la vida y vivieran para siempre en pecado, Dios los saca del huerto y pone querubines a la entrada.",""]
  ],
  notaHistoria:"<b>🔎 Dato de Lumi:</b> en Génesis 3:15 Dios ya promete que la simiente de la mujer aplastaría la cabeza de la serpiente. ¡El plan de salvación empezó el mismo día de la caída!",
  explica:[
    ["¿Encontraste en esta historia palabras o frases que para ti son nuevas?","Volvé a leer Génesis 3 con calma: «astuta», «delantales», «al aire del día», «querubines»…"],
    ["¿Quiénes son los protagonistas principales de esta historia?","Hay cinco: la serpiente, Eva, Adán, Dios… y no te olvides de los querubines del final."],
    ["Subraya todas las preguntas que se hacen en la historia. ¿Qué es lo más significativo de cada pregunta?","La serpiente pregunta para sembrar duda ([[GEN.3.1]]); Dios pregunta para buscar y restaurar ([[GEN.3.8-9]])."],
    ["¿Qué palabras clave, frases y emociones son medulares en esta historia? ¿Por qué piensas que son importantes?","Miedo, vergüenza, culpa, esconderse… y del lado de Dios: búsqueda, cuidado, ropa nueva."],
    ["Divide la historia en al menos cuatro escenas y crea un título apropiado para cada una.","Podés usar las escenas de esta página como ejemplo, ¡pero ponele tus propios títulos!"],
    ["Al leer esta historia, ¿percibes una advertencia que obedecer, un ejemplo que seguir, una oración que elevar, una promesa que reclamar, un pecado que confesar o una verdad que creer?","Puede ser más de una. Por ejemplo: la advertencia de no dialogar con la tentación, y la promesa de [[GEN.3.21]]."],
    ["Si tuvieras que escoger tres versículos de esta lectura, clave para comprender el plan de Dios para redimirnos, ¿cuáles elegirías?","Pistas: la pregunta de Dios ([[GEN.3.8-9]]), las túnicas de pieles ([[GEN.3.21]]) y la promesa de Génesis 3:15."]
  ],
  impacto:[["ROM.5.18-19","Por la obediencia de uno, los muchos serán justos"],["ROM.6.23","La dádiva de Dios es vida eterna"],["JHN.12.31-32","A todos atraeré a mí mismo"],["GEN.1.14-15","Lumbreras para separar el día de la noche"],["ROM.5.17","Reinarán en vida por uno solo, Jesucristo"],["ROM.6.22-23","Liberados del pecado y hechos siervos de Dios"]],
  luz:{t:"Pidió a la hueste angélica que concordase con el plan que su Padre había aceptado, y que se regocijaran en que mediante su muerte el hombre caído podría reconciliarse con Dios. Entonces un indecible regocijo llenó el cielo. La gloria y la bendición de un mundo redimido excedió a la misma angustia y al sacrificio del Príncipe de la vida.",c:"Patriarcas y profetas, p. 51"},
  vista:[["Era el propósito de Satanás conseguir una eterna separación entre Dios y el hombre; pero en Cristo llegamos a estar más íntimamente unidos a Dios que si nunca hubiéramos pecado.","Elena G. de White, escritora inspirada del siglo XIX y cofundadora de la iglesia"],["La gracia salvadora hace que un hombre esté tan dispuesto a dejar su lascivia como un esclavo está a dejar su galera, o un prisionero su calabozo, o un ladrón sus cerrojos, o un indigente sus harapos.","Thomas Brooks, predicador inglés del siglo XVII"]],
  dias:[
    ["Sábado","Por uno vino… por uno vendrá","<p>En «¿Qué opinas?» respondiste si estabas de acuerdo o en desacuerdo. Ahora leé [[ROM.5.18-19]]. Para vos, ¿cuál es la parte más significativa de este pasaje? ¿Por qué?</p><p>Pensá en alguna vez que creíste una mentira sobre otra persona sin saberlo. ¿Qué sentiste al descubrir la verdad? Hacé una lista de las emociones que crees que sintieron Adán y Eva después de desobedecer.</p>"],
    ["Domingo","¿Dónde estás tú?","<p>Leé la historia en «La historia». ¿Qué frases son las más importantes? ¿Por qué crees que Dios preguntó «¿Dónde estás tú?» si ya lo sabía? ¿Qué habría pasado si Adán y Eva nunca hubieran salido de su escondite? ¿Qué emociones sentían escondidos entre los arbustos?</p><p>¿Conocés a alguien que se está alejando de la gracia de Dios porque siente vergüenza o se siente solo en su pecado? ¿Qué podés hacer para ayudarlo? ¿Una carta, una llamada, una oración?</p>"],
    ["Lunes","Mientras andabas lejos","<p>Leé el Texto clave en distintas traducciones si podés, y escribilo con tus palabras incluyendo las emociones de Adán y Eva. Después leé [[ROM.5.8|Romanos 5:8]] y conectalo con lo que pasó en el Edén. ¿Cuándo tocó Dios tu corazón «mientras» andabas lejos de él?</p>"],
    ["Martes","Ver el cuadro completo","<p>Leé «Más luz». Fijate en esta frase: «La gloria y la bendición de un mundo redimido excedió a la misma angustia y al sacrificio del Príncipe de la vida». Los ángeles pudieron alegrarse porque vieron el panorama completo. ¿Conocés a alguien que sabe ver el panorama amplio de la vida? ¿Cómo te ayudó a ver el cuadro completo?</p>"],
    ["Miércoles","Versículos para regalar","<p>Leé los «Puntos de impacto» y buscá la frase que más consuelo te da. ¿Cuál te hace pensar en tu relación con Dios ahora mismo? ¿Conocés a alguien que necesite experimentar el amor de Cristo esta semana? Orá por esa persona, escribí dos o tres de estos versículos y buscá la forma de compartirlos.</p>"],
    ["Jueves","Lectura: las emociones de Dios","<p>Si lo tenés a mano, leé los capítulos 3 y 4 de <i>Patriarcas y profetas</i> y hacé una lista de las palabras que describen las emociones de Dios. ¿Qué comentarios de Elena G. de White se relacionan con tu vida hoy? Preguntale a alguien que realmente aceptó el regalo de la salvación cómo aprendió a descansar en la gracia de Dios.</p>"],
    ["Viernes","Tu respuesta a Dios","<p>Si tuvieras que responder hoy la pregunta «¿Dónde estás tú?», ¿qué dirías? Escribí una oración como respuesta a un Dios que te ofrece la misma salvación que les ofreció a Adán y Eva. ¿De qué aspectos del carácter de Dios estás completamente seguro? ¿Sobre cuáles tenés preguntas?</p><p>Una promesa para hoy: [[ROM.8.1]].</p>"]
  ],
  juego:{tipo:"wb",ref:"GEN.3.8-9",piezas:["Mas Jehová Dios","llamó al hombre,","y le dijo:","¿Dónde estás tú?"]},
  quiz:[
    {q:"¿Qué pregunta le hizo la serpiente a la mujer?",o:["«¿Tenés hambre?»","«¿Conque Dios os ha dicho: No comáis de todo árbol del huerto?»","«¿Dónde está Adán?»","«¿Querés ser feliz?»"],a:1,h:"Una pregunta para sembrar duda.",e:"[[GEN.3.1]]: la serpiente torció lo que Dios había dicho."},
    {q:"¿Qué mentira le dijo la serpiente?",o:["«No moriréis»","«Dios os ama»","«Comed de todo árbol»","«Salid del huerto»"],a:0,h:"Contradijo directamente a Dios.",e:"«No moriréis; sino que… seréis como Dios» [[GEN.3.4-5]]."},
    {q:"¿Qué hicieron Adán y Eva cuando oyeron la voz de Dios?",o:["Corrieron a abrazarlo","Se escondieron entre los árboles","Le pidieron perdón enseguida","Se fueron del huerto"],a:1,h:"Está en el Texto clave.",e:"«Se escondieron de la presencia de Jehová Dios entre los árboles del huerto» [[GEN.3.8-9]]."},
    {q:"¿Qué pregunta les hizo Dios?",o:["«¿Por qué lo hicieron?»","«¿Dónde estás tú?»","«¿Quién fue?»","«¿Están bien?»"],a:1,h:"Tres palabras… y el título del juego de armar.",e:"«¿Dónde estás tú?» [[GEN.3.8-9]]: Dios busca al pecador."},
    {q:"¿A quién culpó Adán?",o:["A la serpiente","A sí mismo","A la mujer que Dios le dio","A los ángeles"],a:2,h:"«La mujer que me diste…»",e:"[[GEN.3.12-13]]: Adán culpó a la mujer (¡y en parte a Dios!), y la mujer a la serpiente."},
    {q:"¿Con qué vistió Dios a Adán y Eva?",o:["Hojas de higuera","Túnicas de pieles","Lino blanco","Nada"],a:1,h:"Para hacerlas, tuvo que morir un animal.",e:"«Jehová Dios hizo al hombre y a su mujer túnicas de pieles» [[GEN.3.21]]."},
    {q:"Según «Más luz», ¿qué llenó el cielo cuando se aceptó el plan de salvación?",o:["Tristeza","Silencio","Un indecible regocijo","Temor"],a:2,h:"Los ángeles se alegraron.",e:"«Entonces un indecible regocijo llenó el cielo» (Patriarcas y profetas, p. 51)."},
    {q:"Según Romanos 6:23, ¿cuál es la dádiva de Dios?",o:["Riquezas","Vida eterna en Cristo Jesús","Una ley nueva","Un jardín"],a:1,h:"Lo opuesto a la paga del pecado.",e:"«La dádiva de Dios es vida eterna en Cristo Jesús Señor nuestro» [[ROM.6.23]]."}
  ],
  resumen:{gran:"La ley de Dios no se dobla, pero su amor tampoco se rompe: el mismo día del pecado, Dios salió a buscar al ser humano con un plan para salvarlo.",
    puntos:[["🐍","Todo empezó con una duda","El primer pecado fue desconfiar de lo que Dios había dicho.","GEN.3.1"],["🍃","El pecado esconde","La culpa y la vergüenza nos llevan a escondernos de Dios y a culpar a otros.","GEN.3.12-13"],["❓","Dios nos busca","«¿Dónde estás tú?» no es una amenaza: es la voz de un Padre que busca.","GEN.3.8-9"],["🐑","Un sustituto","Las túnicas de pieles apuntan al sacrificio de Jesús, que cubre nuestro pecado.","GEN.3.21"],["🎁","Más cerca que antes","En Cristo podemos estar todavía más unidos a Dios.","ROM.5.18-19"]],
    memo:"ROM.6.23",pregunta:"Si Dios te preguntara hoy «¿Dónde estás tú?», ¿qué le responderías?"}
});

/* =========================== LECCIÓN 3 =========================== */
LECCIONES.push({
  n:3, mes:"Enero", titulo:"Fuera de control",
  tema:"La historia de Caín y Abel muestra el primer contraste registrado entre los obedientes y los desobedientes.",
  imgAlt:"Un joven de traje entre los bancos de una iglesia",
  relato:[["GEN.4.1-15","Génesis 4:1-15"]], comentario:"Patriarcas y profetas, capítulo 5",
  clave:"GEN.4.6-7",
  pasaje:[["GEN.4.1-15","Génesis 4:1-15"]],
  hola:"Hoy: dos hermanos, dos ofrendas… y un enojo que se sale de control. 😬",
  sabias:`<p>Cuando Dios rechazó el sacrificio de Caín, le advirtió: «el pecado está a la puerta; con todo esto, a ti será su deseo, y <b>tú te enseñorearás de él</b>» ([[GEN.4.6-7|Génesis 4:7]]).</p><p>La palabra hebrea traducida «enseñorear» es <b>mashal</b>: mandar, reinar o gobernar con una autoridad que fue concedida. Es decir, Dios le dio a Caín la opción y el poder de vencer el orgullo porfiado de su corazón.</p><p class="mut">La Biblia vuelve sobre esta historia en [[1JN.3.12]].</p>`,
  opinas:{tipo:"rank",
    intro:"¿En cuál de estas situaciones sería <b>más difícil</b> reconocer tu culpa y cambiar de actitud? Ordenalas con ▲▼: arriba la más difícil, abajo la más fácil.",
    items:["Copiar en un examen","Mirar material explícito en internet","Reconocer ante alguien que lo criticaste a sus espaldas","Mentirle a un amigo","Reconocer ante un compañero que no sos bueno con él porque le tenés envidia"],
    top:"Más difícil", bottom:"Más fácil",
    fb:"Reconocer un pecado concreto cuesta: da vergüenza y a veces esperamos que «se pase solo». Caín tuvo esa oportunidad y la dejó pasar. Dios le habló con paciencia antes y después de su pecado ([[GEN.4.6-7]]). Esa misma paciencia te espera a vos."},
  escenas:[
    ["👶","Dos hermanos","Eva da a luz a Caín y después a Abel. Abel es pastor de ovejas y Caín, labrador.",""],
    ["🔥","Dos ofrendas","Caín trae frutos de la tierra; Abel, los primogénitos de sus ovejas. Dios acepta la de Abel, pero no la de Caín, que se enoja muchísimo.","GEN.4.3-5"],
    ["🚪","«El pecado está a la puerta»","Dios le habla a Caín con cariño: si hace lo bueno, será aceptado; si no, el pecado lo acecha… pero él puede dominarlo.","GEN.4.6-7"],
    ["💔","Fuera de control","Caín invita a su hermano al campo y allí lo mata.","GEN.4.8"],
    ["❓","«¿Soy yo guarda de mi hermano?»","Dios pregunta por Abel y Caín responde con una mentira y una excusa.","GEN.4.9"],
    ["🛡️","Una señal de misericordia","Aunque Caín merecía morir, Dios lo protege con una señal para que nadie lo mate.","GEN.4.15"]
  ],
  notaHistoria:"<b>🔎 Dato de Lumi:</b> la ofrenda de Abel era un corderito del rebaño: así mostraba su fe en el Redentor prometido, el verdadero Cordero de Dios ([[HEB.11.4]]).",
  explica:[
    ["¿Qué partes de la historia son claves?","Fijate especialmente en el diálogo de Dios con Caín ([[GEN.4.6-7]]) y en la pregunta «¿Dónde está Abel?» ([[GEN.4.9]])."],
    ["¿Qué aspectos o detalles de la historia son nuevos para ti?","Por ejemplo: que Dios le habló a Caín antes del crimen, o que lo protegió después."],
    ["¿Qué palabras o frases captan mejor las diferentes emociones de esta historia?","«Se ensañó en gran manera», «decayó su semblante», «grande es mi castigo»…"],
    ["¿Qué emociones, acciones o adjetivos enriquecen esta historia?","Pensá en el enojo, la envidia, la mentira, el miedo de Caín… y en la paciencia de Dios."],
    ["¿Cuál es la lección principal de esta historia? Es decir, ¿por qué crees que fue incluida en las Escrituras?","Una pista: el pecado empieza en el corazón mucho antes de convertirse en una acción. Mirá [[1JN.3.12]]."],
    ["¿Qué otras lecciones ves que surgen de esta historia?","Sobre la adoración, la envidia, la responsabilidad por nuestro hermano y la misericordia de Dios."],
    ["Si tuvieras que capturar esta historia en cinco palabras o menos, ¿cuáles serían?","Ejemplo: «El enojo no dominado destruye». ¡Inventá la tuya!"]
  ],
  impacto:[["JOB.5.2","Al necio lo mata la ira"],["PRO.19.3","La insensatez tuerce su camino"],["PRO.29.10","Los sanguinarios aborrecen al perfecto"],["LUK.22.31-32","He rogado por ti, que tu fe no falte"],["HEB.11.4","Por la fe Abel ofreció más excelente sacrificio"],["ACT.4.12","En ningún otro hay salvación"],["REV.12.11","Le han vencido por la sangre del Cordero"]],
  luz:{t:"Aunque Caín merecía la sentencia de muerte por sus crímenes, el misericordioso Creador le perdonó la vida y le dio oportunidad para arrepentirse. Pero Caín vivió solo para endurecer su corazón, para alentar la rebelión contra la divina autoridad, y para convertirse en jefe de un linaje de osados y réprobos pecadores.",c:"Patriarcas y profetas, p. 64"},
  vista:[["El odio nace cuando los hombres le dicen a lo malo bueno. Y como una serpiente pequeña que sale de su cascarón, nunca más podrá ser confinada en un espacio tan pequeño.","Calvin Miller, poeta, predicador y escritor norteamericano"],["Habla con enojo, y darás el mejor discurso que alguna vez te vayas a reprochar.","Laurence J. Peter, educador y escritor norteamericano del siglo XX"]],
  dias:[
    ["Sábado","Lo difícil de reconocer","<p>Completá «¿Qué opinas?». ¿Por qué sería difícil confesar esa falta en particular? ¿Qué hace tan difícil reconocer un pecado concreto: la vergüenza, o la idea de que el sentimiento se va a pasar con el tiempo? ¿Qué beneficios trae una confesión honesta ante Dios y ante los demás? Al ver la pendiente resbalosa que llevó a Caín a caer, ¿qué advertencia encontrás para vos?</p>"],
    ["Domingo","La pendiente resbalosa","<p>Leé la historia de Caín y Abel y respondé las preguntas de «Explica la historia». ¿Cuáles son las lecciones principales? ¿Cómo se ve hoy entre tus compañeros esa misma rebeldía que creció en Caín? ¿Qué aspecto tiene esa pendiente resbalosa en la vida de los jóvenes de tu entorno?</p>"],
    ["Lunes","Dios te está hablando","<p>Leé el Texto clave ([[GEN.4.6-7]]) y fijate cuánto se esforzó Dios para que Caín dejara su enojo y se arrepintiera. Mirá cada frase y la actitud de Dios hacia él. ¿Estará Dios queriendo llamar tu atención sobre un área donde podés perder el control? Hablale hoy de tus debilidades y confesáselas. Recordá: si confesamos nuestros pecados, él es fiel para cubrirnos con su gracia.</p>"],
    ["Martes","Confesar enseguida","<p>«Más luz» muestra que el pecado de Caín fue tanto su resistencia persistente y su orgullo como el haber matado a su hermano. Su rebelión se parece a la de Lucifer y muestra la gracia paciente de Dios. Pensá en alguien que reconoce enseguida sus errores. ¿Cómo lo ven los demás? ¿Qué aprendiste de esa persona para responder rápido a la voz de Dios?</p>"],
    ["Miércoles","Dar la vuelta a tiempo","<p>Leé los «Puntos de impacto» y elegí el versículo que más tiene que ver con tu vida hoy. ¿Qué te quiere decir Dios? ¿Hay un área en la que perdiste (o estás por perder) el control? ¿Qué necesitás hacer para dar la vuelta? Dios le advirtió a Caín que su respuesta sería un momento decisivo. ¿Conocés a alguien que va cuesta abajo? Orá por esa persona y pensá en escribirle para decirle que estás orando por ella.</p>"],
    ["Jueves","Lectura: los pasos de una caída","<p>Si lo tenés, leé el capítulo 5 de <i>Patriarcas y profetas</i> y anotá los pasos de la caída de Caín. Por ejemplo: su ofrenda egocéntrica nació del enojo contra Dios por haber echado a sus padres del Edén; empezaba cada día pensando en lo injusto que era Dios. ¿Cómo moldea nuestra idea de Dios la manera en que nos relacionamos con él cada día?</p>"],
    ["Viernes","La voz de la razón","<p>A pesar de la rebelión de Caín, Dios siguió trabajando con él (lo viste en «Más luz»). ¿Quién ha sido la voz de la razón en tu vida, advirtiéndote antes de que fueras demasiado lejos? Escribile una nota para agradecerle, y pensá para quién podrías ser vos esa voz de precaución, llena de gracia, esta semana.</p>"]
  ],
  juego:{tipo:"tf",items:[
    ["Dios rechazó la ofrenda de Caín simplemente porque no le gustaban las frutas.",false,"Falso. El problema estaba en el corazón y la fe de Caín. Abel ofreció «por la fe» un cordero que apuntaba al Redentor ([[HEB.11.4]])."],
    ["Antes del crimen, Dios le habló a Caín para advertirle.",true,"Verdadero. «El pecado está a la puerta… tú te enseñorearás de él» ([[GEN.4.6-7]])."],
    ["La palabra hebrea mashal significa «huir».",false,"Falso. Significa mandar, reinar o gobernar con autoridad concedida."],
    ["Cuando Dios le preguntó por Abel, Caín dijo la verdad.",false,"Falso. Respondió «No sé. ¿Soy yo acaso guarda de mi hermano?» ([[GEN.4.9]])."],
    ["Dios puso una señal en Caín para protegerlo.",true,"Verdadero. Una muestra de misericordia aun con el culpable ([[GEN.4.15]])."],
    ["La Biblia dice que Caín «era del maligno».",true,"Verdadero. Lo dice [[1JN.3.12]]."]
  ]},
  quiz:[
    {q:"¿Qué oficio tenía Abel?",o:["Labrador de la tierra","Pastor de ovejas","Constructor","Cazador"],a:1,h:"Su ofrenda fue un animal.",e:"«Abel fue pastor de ovejas, y Caín fue labrador de la tierra»."},
    {q:"¿Qué ofreció Caín?",o:["Un cordero","Del fruto de la tierra","Oro","Nada"],a:1,h:"Lo que él mismo cultivaba.",e:"«Caín trajo del fruto de la tierra una ofrenda a Jehová» [[GEN.4.3-5]]."},
    {q:"¿Qué le dijo Dios a Caín sobre el pecado?",o:["Que no existía","Que estaba a la puerta y él podía dominarlo","Que era culpa de Abel","Que no importaba"],a:1,h:"Está en el Texto clave.",e:"«El pecado está a la puerta… y tú te enseñorearás de él» [[GEN.4.6-7]]."},
    {q:"¿Qué respondió Caín cuando Dios le preguntó por Abel?",o:["«Lo maté, perdóname»","«No sé. ¿Soy yo acaso guarda de mi hermano?»","«Está en el campo»","No respondió"],a:1,h:"Una mentira y una excusa.",e:"[[GEN.4.9]]."},
    {q:"¿Qué hizo Dios para proteger a Caín?",o:["Lo escondió en una cueva","Puso una señal en él","Lo llevó al cielo","Le dio un ejército"],a:1,h:"Algo para que nadie lo matara.",e:"«Jehová puso señal en Caín, para que no lo matase cualquiera que le hallara» [[GEN.4.15]]."},
    {q:"Según Hebreos 11:4, ¿cómo ofreció Abel su sacrificio?",o:["Por obligación","Por la fe","Por miedo","Por competencia"],a:1,h:"El capítulo de los héroes de la fe.",e:"«Por la fe Abel ofreció a Dios más excelente sacrificio que Caín» [[HEB.11.4]]."},
    {q:"Según «Más luz», ¿qué hizo Caín con la oportunidad de arrepentirse?",o:["La aprovechó","Endureció su corazón","Se la dio a Abel","Construyó un altar"],a:1,h:"Vivió para…",e:"«Caín vivió solo para endurecer su corazón» (Patriarcas y profetas, p. 64)."},
    {q:"¿Qué significa la palabra hebrea «mashal»?",o:["Esconder","Gobernar o enseñorear","Ofrecer","Matar"],a:1,h:"Lo viste en «¿Lo sabías?».",e:"Mashal significa mandar, reinar o gobernar con autoridad concedida."}
  ],
  resumen:{gran:"El pecado empieza en el corazón como un enojo o una envidia que no dominamos. Dios nos advierte con paciencia y nos da poder para vencerlo antes de que nos controle.",
    puntos:[["🔥","La adoración verdadera","Abel ofreció con fe un cordero que apuntaba a Jesús; Caín ofreció a su manera.","HEB.11.4"],["🚪","El pecado está a la puerta","Dios avisó a tiempo y le dio a Caín el poder de dominar su enojo.","GEN.4.6-7"],["📉","La pendiente resbalosa","El orgullo y la envidia no confesados terminaron en un crimen.","GEN.4.8"],["🛡️","Misericordia aun después","Dios protegió a Caín y le dio tiempo para arrepentirse.","GEN.4.15"]],
    memo:"GEN.4.6-7",pregunta:"¿Hay algún enojo o envidia en tu corazón que necesites entregarle hoy a Dios antes de que crezca?"}
});

/* =========================== LECCIÓN 4 =========================== */
LECCIONES.push({
  n:4, mes:"Enero", titulo:"Una caminata con Dios",
  tema:"La vida de Enoc ilustra cuánto anhela Dios relacionarse con nosotros.",
  imgAlt:"Una multitud de jóvenes caminando por la calle",
  relato:[["GEN.5","Génesis 5"]], comentario:"Patriarcas y profetas, capítulo 6",
  clave:"GEN.5.21-24",
  pasaje:[["GEN.5.1-24","Génesis 5:1-24"]],
  hola:"Hoy conocemos a alguien que caminó tan cerca de Dios… ¡que un día siguió caminando con él al cielo! 🚶‍♂️✨",
  sabias:`<p>Adán vivió <b>930 años</b> ([[GEN.5.5]]) y muchos de sus descendientes vivieron varios siglos. Como Adán y Eva convivieron con muchas generaciones, gran parte de sus descendientes escucharon de primera mano la historia del Edén, la serpiente y la promesa de la gracia.</p><p class="mut">Es difícil de imaginar, pero en vida Adán llegó a ser tatara-tatara-tatara-tatara-tatara-tatara-tatara-tatarabuelo. ¡Mirá la línea de tiempo en la sección de juegos!</p>`,
  opinas:{tipo:"list",opciones:["De acuerdo","En desacuerdo"],
    intro:"Pensá en tu familia: ¿qué cualidades de carácter o rasgos se repiten? Pueden ser físicos, de personalidad, creencias o valores.",
    campos:["Rasgos o cualidades de tu familia","¿Cómo se transmiten? (genes, ejemplo, costumbres…)"],
    items:[["La tendencia de vivir plenamente para Dios es algo que se te enseña más que algo que heredas por los genes de la familia.","Los genes transmiten rasgos físicos y algunas tendencias, pero la relación con Dios no se hereda: cada uno decide caminar con él. ¡Enoc empezó a caminar con Dios a los 65 años, después de ser padre!"]],
    fb:"Algunas cosas se heredan y otras se aprenden en el ambiente donde crecemos. Pero caminar con Dios es una decisión personal: nadie puede hacerlo por vos, aunque el ejemplo de tu familia ayuda mucho.",
    preguntas:["¿Por qué respondiste lo que respondiste?","¿Qué cosas se transmiten genéticamente de generación en generación y cuáles se aprenden al crecer en cierto ambiente?"]},
  escenas:[
    ["📜","El libro de las generaciones","Génesis 5 recuerda que Dios creó al ser humano a su semejanza, y comienza la lista de los descendientes de Adán.","GEN.5.1-2"],
    ["👨‍👦","De Adán a Jared","Set, Enós, Cainán, Mahalaleel, Jared… cada uno vive cientos de años, tiene hijos e hijas… y la frase se repite: «y murió».","GEN.5.3"],
    ["👶","Nace Matusalén","A los 65 años, Enoc tiene un hijo. Ese momento cambia su vida para siempre.",""],
    ["🚶","Caminó con Dios","Durante 300 años, Enoc camina con Dios en medio de un mundo cada vez más malo.","GEN.5.21-24"],
    ["✨","«Le llevó Dios»","En lugar de «y murió», de Enoc se dice: «desapareció, porque le llevó Dios». ¡Fue llevado al cielo sin ver la muerte!","GEN.5.24"]
  ],
  notaHistoria:"<b>📌 Nota:</b> en la revista impresa, el Texto clave de esta lección aparece con otro versículo por error. La sección «Aplícala a tu vida» indica que el Texto clave es <b>Génesis 5:21-24</b>, y ese es el que usamos acá.",
  explica:[
    ["Leé el pasaje entero acerca del linaje de Enoc. ¿Cuáles son algunas de las ideas iniciales que tuviste al leerlo?","Tranquilo: las genealogías parecen aburridas, pero están llenas de detalles. ¿Qué frase se repite? ¿Cuál se rompe con Enoc?"],
    ["¿Qué nombres se te hacen más conocidos? ¿Cuáles son nuevos para ti?","Seguro conocías a Adán, Set, Enoc y Matusalén. ¿Y Cainán o Mahalaleel?"],
    ["Traza una línea de tiempo que muestre cuánto vivió cada persona y cuánto se superpusieron las generaciones. ¿Cuántos descendientes listados en el pasaje nacieron mientras Adán aún vivía?","¡Ya la armamos por vos! Está en la sección de juegos. Fijate qué barras empiezan antes de la muerte de Adán (año 930)."],
    ["¿Qué lecciones crees que se pasaron de generación en generación? Si pudieras pasar un consejo piadoso a la próxima generación, ¿qué dirías (en 20 palabras o menos)?","Adán podía contar en persona la historia del Edén y la promesa del Salvador. ¿Qué te gustaría contarles vos a los que vienen?"],
    ["¿Cuándo comenzó Enoc a caminar con Dios? ¿Crees que el nacimiento de Matusalén pudo haber sido tan significativo?","Leé [[GEN.5.21-24]] y la cita de «Más luz»."],
    ["¿Qué crees que significa que Enoc «caminó con Dios»? ¿Cómo se vería eso en la vida de una persona hoy?","Caminar con alguien implica ir en la misma dirección, al mismo ritmo, conversando. Mirá [[1JN.2.6]]."],
    ["¿Por qué crees que «le llevó Dios» a Enoc, cuando no se llevó a otros que también fueron fieles?","Una pista: en un mundo desanimado por la muerte, Enoc fue una señal de esperanza (mirá la cita del viernes)."]
  ],
  impacto:[["MAT.5.8","Los de limpio corazón verán a Dios"],["HEB.11.5-6","Sin fe es imposible agradar a Dios"],["JHN.15.5","Separados de mí nada podéis hacer"],["1JN.2.6","Debe andar como él anduvo"],["JUD.1.14-15","Profetizó Enoc, séptimo desde Adán"]],
  luz:{t:"Pero después del nacimiento de su primer hijo, Enoc alcanzó una experiencia más elevada, fue atraído a más íntima relación con Dios. Comprendió más cabalmente sus propias obligaciones y responsabilidades como hijo de Dios. Cuando conoció el amor de su hijo hacia él, y la sencilla confianza del niño en su protección; cuando sintió la profunda y anhelante ternura de su corazón hacia su primogénito, aprendió la preciosa lección del maravilloso amor de Dios hacia el hombre manifestado en la dádiva de su Hijo, y la confianza que los hijos de Dios podían tener en el Padre celestial.",c:"Patriarcas y profetas, pp. 71-72"},
  vista:[["Apúntale al cielo, la tierra estará incluida también. Apúntale a la tierra y no recibirás ninguno.","C. S. Lewis, escritor y erudito cristiano inglés del siglo XX"],["Carácter es lo que eres en la oscuridad.","D. L. Moody, evangelista norteamericano del siglo XIX"],["Qué diferencia abismal existe entre conocer a Dios y amarlo.","Blaise Pascal, matemático y filósofo francés del siglo XVII"]],
  dias:[
    ["Sábado","Lo que pasa de generación en generación","<p>Completá «¿Qué opinas?». ¿Cómo se transmiten las cualidades de carácter? ¿Son solo genes o se aprenden viviendo? ¿Qué cualidad de tu familia te gustaría conservar y pasarles algún día a tus hijos?</p><p>Leé [[ROM.12.2]]. ¿Qué patrones de tu vida te gustaría cambiar? Empezá hoy con oración, dejando que Dios renueve tu mente.</p>"],
    ["Domingo","Una genealogía que habla","<p>Leé Génesis 5 sin empantanarte por ser una genealogía: buscá con cuidado y vas a encontrar ideas nuevas. Seguí las preguntas de «Explica la historia». La Biblia dice que Dios creó al ser humano a su semejanza ([[GEN.5.1-2]]): ¿qué significa eso para vos? ¿Qué mensaje crees que Dios te quiere dar hoy con este pasaje?</p>"],
    ["Lunes","Un rumbo nuevo","<p>Leé el Texto clave ([[GEN.5.21-24]]) y pensá en los momentos decisivos de tu vida. El nacimiento del hijo de Enoc marcó el comienzo de una caminata totalmente nueva con Dios. ¿Estás en un momento de transición? Escribile una oración a Dios: pedile que hoy sea el primer día de un rumbo nuevo.</p>"],
    ["Martes","Lo que se aprende siendo hijo","<p>Leé «Más luz» sobre el momento decisivo que fue el nacimiento de Matusalén. ¿Qué aprende la gente sobre Dios cuando llega a ser padre o madre? ¿Y qué aprendés vos sobre Dios desde el lugar de hijo? Preguntale a alguien que tenga una relación real con Dios qué lo mantiene cerca de él y qué personaje bíblico más lo inspira a caminar con el Señor.</p>"],
    ["Miércoles","El versículo urgente","<p>Leé los «Puntos de impacto» y elegí el versículo que te habla con más urgencia. ¿Por qué será? Marcá las frases que más te impresionan y pensá en una persona con quien compartirlas. Pedile a Dios la oportunidad y el valor de decir palabras que sean de bendición para alguien esta semana.</p>"],
    ["Jueves","Lectura: el mundo de Enoc","<p>Si lo tenés, leé el capítulo 6 de <i>Patriarcas y profetas</i>. El mundo de Enoc se parece mucho al nuestro en su forma de pensar y actuar. Elegí la lección más importante para vos en este momento, escribila en una o dos frases y contale a alguien por qué es tan importante.</p>"],
    ["Viernes","¿Por dónde vas a caminar hoy?","<p>Pensá en los momentos en que te sentiste muy cerca de Dios y en los que lo sentiste lejos. ¿Qué cosas te distancian de él? «El que dice que permanece en él, debe andar como él anduvo» ([[1JN.2.6]]). ¿Por qué lugares, con qué personas y hacia qué cosas vas a caminar hoy? ¿Cómo caminaría Jesús allí? Invitalo a mostrarte su manera de andar.</p><p class=\"mut\">Elena G. de White explica que con la traslación de Enoc, Dios quiso dar esperanza a una humanidad desanimada por la muerte: así como por Adán vino la muerte, por el Redentor prometido vendrían la vida y la inmortalidad (<i>Patriarcas y profetas</i>, p. 76).</p>"]
  ],
  juego:{tipo:"wb",ref:"GEN.5.24",piezas:["Caminó, pues,","Enoc con Dios,","y desapareció,","porque le llevó Dios."],timeline:true},
  quiz:[
    {q:"¿Cuántos años vivió Adán?",o:["365","930","969","120"],a:1,h:"Lo viste en «¿Lo sabías?».",e:"«Fueron todos los días que vivió Adán novecientos treinta años» [[GEN.5.5]]."},
    {q:"¿Cuántos años tenía Enoc cuando nació Matusalén?",o:["65","100","300","930"],a:0,h:"Es un número bastante «joven» para aquella época.",e:"«Vivió Enoc sesenta y cinco años, y engendró a Matusalén» [[GEN.5.21-24]]."},
    {q:"¿Durante cuántos años caminó Enoc con Dios después del nacimiento de Matusalén?",o:["40","100","300","365"],a:2,h:"Tres siglos.",e:"«Caminó Enoc con Dios, después que engendró a Matusalén, trescientos años» [[GEN.5.21-24]]."},
    {q:"¿Qué frase se repite en Génesis 5 y NO se dice de Enoc?",o:["«Engendró hijos e hijas»","«Y murió»","«Vivió… años»","«Fueron todos los días»"],a:1,h:"De Enoc se dice que Dios se lo llevó.",e:"De todos se dice «y murió», pero de Enoc: «desapareció, porque le llevó Dios» [[GEN.5.24]]."},
    {q:"Según Hebreos 11:5-6, ¿sin qué es imposible agradar a Dios?",o:["Sin dinero","Sin fe","Sin hijos","Sin templo"],a:1,h:"El capítulo de la fe.",e:"«Sin fe es imposible agradar a Dios» [[HEB.11.5-6]]."},
    {q:"Según «Más luz», ¿qué lección aprendió Enoc al ser padre?",o:["Que trabajar es lo más importante","El maravilloso amor de Dios manifestado en la dádiva de su Hijo","Que los hijos dan mucho trabajo","Que debía mudarse"],a:1,h:"Al amar a su hijo, entendió mejor el amor del Padre.",e:"Aprendió «la preciosa lección del maravilloso amor de Dios hacia el hombre manifestado en la dádiva de su Hijo» (Patriarcas y profetas, pp. 71-72)."},
    {q:"Según 1 Juan 2:6, el que dice que permanece en Jesús debe…",o:["Hablar como él habló","Andar como él anduvo","Vestirse como él","Vivir en Galilea"],a:1,h:"Tiene que ver con caminar.",e:"«El que dice que permanece en él, debe andar como él anduvo» [[1JN.2.6]]."},
    {q:"¿Quién dijo «Carácter es lo que eres en la oscuridad»?",o:["C. S. Lewis","D. L. Moody","Blaise Pascal","Elena G. de White"],a:1,h:"Un evangelista del siglo XIX.",e:"D. L. Moody, evangelista norteamericano del siglo XIX."}
  ],
  resumen:{gran:"Dios anhela caminar con nosotros todos los días. Enoc lo hizo en un mundo malo, y su vida muestra que esa amistad puede empezar en cualquier momento y durar para siempre.",
    puntos:[["👨‍👩‍👦","La fe no se hereda","El ejemplo de la familia ayuda, pero cada uno decide caminar con Dios.",""],["👶","Un momento decisivo","Ser padre le enseñó a Enoc cuánto lo amaba Dios, y su caminata cambió.","GEN.5.21-24"],["🚶","Caminar es diario","Caminar con Dios es ir en su misma dirección, todos los días, como Jesús anduvo.","1JN.2.6"],["✨","Una señal de esperanza","Enoc fue llevado al cielo sin ver la muerte: la muerte no tiene la última palabra.","GEN.5.24"]],
    memo:"GEN.5.24",pregunta:"Si Jesús caminara hoy a tu lado por los lugares a los que vas, ¿qué cambiaría?"}
});
