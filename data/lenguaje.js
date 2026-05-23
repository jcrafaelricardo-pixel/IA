window.quizData = window.quizData || {};

window.quizData.lenguaje = [
    // La palabra y la oración
    { q: 'Las letras se unen para formar sílabas, y las sílabas se unen para formar...', g: '🔤', options: ['Puntos', 'Oraciones', 'Palabras', 'Números'], correct: 2, exp: '¡Excelente! Al unir varias sílabas (como pe - lo - ta) formamos una palabra.' },
    { q: 'Varias palabras ordenadas que expresan una idea completa forman...', g: '✍️', options: ['Una oración', 'Una letra', 'Un dibujo', 'Un número'], correct: 0, exp: '¡Muy bien! Una oración nos cuenta algo con sentido, por ejemplo: "El sol brilla".' },
    { q: 'Lee con atención: "El perro juega en el parque". ¿Qué es esto?', g: '🐶', options: ['Una sola sílaba', 'Una oración completa', 'Una letra', 'Un trabalenguas'], correct: 1, exp: '¡Correcto! Es un grupo de palabras que nos da un mensaje completo.' },
    { q: '¿Con qué tipo de letra DEBE empezar siempre una oración?', g: '🅰️', options: ['Con letra minúscula', 'Con un número', 'Con letra mayúscula', 'Con una coma'], correct: 2, exp: '¡Exacto! Siempre empezamos a escribir una oración con letra Mayúscula.' },
    { q: '¿Qué signo debemos poner siempre al FINAL de una oración para indicar que terminamos de escribir la idea?', g: '🛑', options: ['Una coma (,)', 'Un punto (.)', 'Un guion (-)', 'Un número'], correct: 1, exp: '¡Muy bien! El punto nos indica que la oración terminó.' },

    // Combinaciones (CR, CL, FR, FL, GR, GL)
    { q: '¿Qué palabra se escribe con la combinación "CR"?', g: '✏️', options: ['Clavo', 'Crayola', 'Fresa', 'Globo'], correct: 1, exp: '¡Así es! "Crayola" tiene el sonido CR.' },
    { q: '¿Qué palabra se escribe con la combinación "CL"?', g: '🔨', options: ['Crema', 'Clavo', 'Grillo', 'Fruta'], correct: 1, exp: '¡Correcto! "Clavo" lleva la combinación CL.' },
    { q: 'Lee la palabra: "Fresa". ¿Qué combinación de letras tiene al principio?', g: '🍓', options: ['FR', 'FL', 'CR', 'GL'], correct: 0, exp: '¡Muy bien! Tiene la F y la R.' },
    { q: '¿Cuál de las siguientes palabras usa la combinación "FL"?', g: '🌸', options: ['Fresa', 'Frito', 'Flor', 'Crema'], correct: 2, exp: '¡Exacto! "Flor" tiene el sonido FL.' },
    { q: 'Un animal de color verde, que salta y canta "cri cri" en la noche, lleva la combinación "GR". ¿Qué animal es?', g: '🦗', options: ['Grillo', 'Globo', 'Clavo', 'Tigre'], correct: 0, exp: '¡Sí! El "Grillo" usa la G con la R.' },
    { q: 'En las fiestas inflamos muchos de estos para decorar, su nombre lleva la combinación "GL".', g: '🎈', options: ['Granos', 'Globos', 'Clavos', 'Fresas'], correct: 1, exp: '¡Correcto! Los "Globos" llevan la G y la L.' },
    { q: 'Señala la palabra que tiene la sílaba "cre".', g: '🧁', options: ['Clima', 'Crema', 'Cromo', 'Cruz'], correct: 1, exp: '¡Delicioso! "Crema" es la respuesta correcta.' },
    { q: 'Señala la palabra que tiene la sílaba "glo".', g: '🌎', options: ['Globo', 'Grito', 'Granja', 'Gladiador'], correct: 0, exp: '¡Muy bien! Globo lleva "glo".' },
    { q: '¿Con qué silaba empieza la palabra "FRÍO"?', g: '🥶', options: ['Fra', 'Fre', 'Fri', 'Fro'], correct: 2, exp: '¡Así es! Empieza con la silaba "Fri".' },
    { q: 'Para barrer el piso usamos algo que también lleva combinación. No es escoba... lleva "TR".', g: '🧹', options: ['Trapero', 'Globo', 'Grillo', 'Clavo'], correct: 0, exp: '¡Exacto! Trapero lleva "TR".' },

    // La sílaba
    { q: 'Al separar la palabra "GATO" en sílabas dando aplausos, ¿cuántas sílabas tiene?', g: '🐱', options: ['1 (Gato)', '2 (Ga - to)', '3 (Ga - ti - to)', '4 (G - a - t - o)'], correct: 1, exp: '¡Excelente! Damos dos aplausos: GA - TO.' },
    { q: 'Separa en sílabas la palabra "MARIPOSA":', g: '🦋', options: ['Mar - ipo - sa', 'Ma - ri - po - sa', 'Mari - posa', 'Ma - r - i - p - o - s - a'], correct: 1, exp: '¡Muy bien! Son 4 sílabas: Ma - ri - po - sa.' },
    { q: '¿Qué palabra tiene solo UNA sílaba (damos un solo aplauso)?', g: '☀️', options: ['Casa', 'Sol', 'Pelota', 'Perro'], correct: 1, exp: '¡Correcto! La palabra "Sol" se dice en un solo golpe de voz.' },
    { q: 'Lee: "CA - MA - RO - TE". ¿Cuántas sílabas tiene esta palabra?', g: '🛏️', options: ['Dos', 'Tres', 'Cuatro', 'Cinco'], correct: 2, exp: '¡Así es! Tiene 4 sílabas.' },
    { q: 'Al unir las sílabas "ZAPA" + "TO", ¿qué palabra formamos?', g: '👞', options: ['Pato', 'Zapote', 'Zapato', 'Zapatilla'], correct: 2, exp: '¡Fácil! Formamos la palabra zapato.' },

    // La narración y sus partes
    { q: 'Un cuento o narración siempre tiene tres partes importantes: Inicio, Nudo y...', g: '📖', options: ['Letras', 'Desenlace o Final', 'Dibujos', 'Título'], correct: 1, exp: '¡Muy bien! Todo cuento tiene un inicio, un nudo y un desenlace (el final).' },
    { q: 'En un cuento, la parte donde se presenta el problema o la aventura de los personajes se llama:', g: '🧗', options: ['Inicio', 'Nudo (problema)', 'Final', 'Título'], correct: 1, exp: '¡Correcto! El nudo es la parte más emocionante donde pasa la aventura principal.' },
    { q: 'Lee con atención: "Había una vez una princesa que vivía en un castillo...". ¿A qué parte del cuento pertenece esto?', g: '🏰', options: ['Al inicio', 'Al nudo', 'Al final', 'A la moraleja'], correct: 0, exp: '¡Exacto! "Había una vez" nos indica que el cuento apenas está comenzando.' },
    { q: 'Lee: "...y vivieron felices para siempre". ¿Qué parte del cuento es esta?', g: '❤️', options: ['El inicio', 'El nudo', 'El desenlace o final', 'La portada'], correct: 2, exp: '¡Muy bien! Es la forma clásica de terminar o finalizar un cuento.' },
    { q: 'En las narraciones siempre hay personas, animales o seres mágicos que viven la aventura. ¿Cómo se les llama?', g: '🦸‍♂️', options: ['Lugares', 'Personajes', 'Títulos', 'Palabras'], correct: 1, exp: '¡Sí! Los personajes son los que realizan las acciones en el cuento.' },

    // Cuento vs. Fábula y Canto
    { q: 'Una narración cortita donde los animales hablan y que siempre nos deja una enseñanza o lección se llama:', g: '🦊', options: ['Cuento de hadas', 'Noticia', 'Fábula', 'Receta'], correct: 2, exp: '¡Excelente! Las fábulas siempre nos dejan una enseñanza.' },
    { q: '¿Cómo se le llama a la enseñanza o consejo que nos deja una fábula al final?', g: '💡', options: ['Moraleja', 'Inicio', 'Canción', 'Poema'], correct: 0, exp: '¡Correcto! La moraleja es el mensaje bueno que aprendemos de la fábula.' },
    { q: 'Lee: "La tortuga le ganó a la liebre porque fue constante y no se rindió. Moraleja: La pereza te hace perder". Esto es un ejemplo de...', g: '🐢', options: ['Una carta', 'Una fábula', 'Un poema', 'Un trabalenguas'], correct: 1, exp: '¡Muy bien! Es la famosa fábula de la liebre y la tortuga.' },
    { q: 'Las canciones y los poemas tienen palabras que suenan parecido al final, como "gato" y "pato". A esto se le llama...', g: '🎵', options: ['Rima', 'Cuento', 'Punto', 'Sílaba'], correct: 0, exp: '¡Así es! Las rimas hacen que las canciones y poemas suenen musicales.' },
    { q: 'Cuando leemos un canto o un poema, lo hacemos con un tono de voz diferente, con más ritmo y...', g: '🎤', options: ['Llorando', 'Con sueño', 'Musicalidad y emoción', 'Gritando feo'], correct: 2, exp: '¡Perfecto! Los cantos y poemas se recitan con emoción.' },

    // La descripción
    { q: 'Decir cómo es una persona, animal o cosa (su color, tamaño, forma) es hacer una...', g: '🗣️', options: ['Resta', 'Descripción', 'Pregunta', 'Canción'], correct: 1, exp: '¡Correcto! Describir es pintar con palabras cómo es algo.' },
    { q: 'Lee y descubre de qué hablamos: "Es redondo, amarillo, está en el cielo y da mucho calor".', g: '☀️', options: ['El mar', 'El árbol', 'El sol', 'La luna'], correct: 2, exp: '¡Muy bien! Esa es la descripción perfecta del sol.' },
    { q: 'Las palabras que usamos para describir, como "alto", "rojo", "bonito", "peludo", se llaman...', g: '🎨', options: ['Adjetivos', 'Números', 'Puntos', 'Verbos'], correct: 0, exp: '¡Excelente! Los adjetivos califican o nos dicen cómo es el sustantivo.' },
    { q: 'Lee la oración: "El perro juguetón muerde el hueso". ¿Cuál es el adjetivo que describe al perro?', g: '🦴', options: ['Muerde', 'Juguetón', 'Hueso', 'El'], correct: 1, exp: '¡Exacto! "Juguetón" nos dice cómo es el perro.' },
    { q: 'Si te digo que mi pelota es "grande, roja y salta mucho", estoy haciendo una...', g: '⚽', options: ['Descripción', 'Fábula', 'Suma', 'Carta'], correct: 0, exp: '¡Sí! Estás describiendo tu pelota.' },

    // Signos de interrogación y exclamación
    { q: '¿Qué signos usamos al principio y al final de una oración cuando queremos hacer una PREGUNTA?', g: '❓', options: ['Los signos de exclamación (¡ !)', 'Las comillas (" ")', 'Los signos de interrogación (¿ ?)', 'Los puntos (...)'], correct: 2, exp: '¡Muy bien! Los signos ¿ ? se usan para preguntar.' },
    { q: '¿Cuál de las siguientes oraciones es una PREGUNTA y usa bien los signos?', g: '🤔', options: ['¡Qué lindo día!', '¿Cómo te llamas?', 'Me llamo Juan.', 'Hoy es lunes'], correct: 1, exp: '¡Correcto! "¿Cómo te llamas?" es una pregunta.' },
    { q: 'Cuando estamos muy felices, asustados o queremos gritar algo con emoción, usamos los signos de...', g: '❗', options: ['Interrogación (¿ ?)', 'Suma (+)', 'Exclamación o admiración (¡ !)', 'Resta (-)'], correct: 2, exp: '¡Exacto! Los signos ¡ ! le dan emoción a la oración.' },
    { q: 'Lee las oraciones. ¿Cuál de ellas muestra SORPRESA o EMOCIÓN?', g: '😲', options: ['El gato duerme.', '¿Dónde está el gato?', '¡Ay, qué susto me dio el gato!', 'El gato come.'], correct: 2, exp: '¡Muy bien! Al tener signos de exclamación, se lee con emoción.' },
    { q: 'Completa con el signo correcto: ___Qué golazo___', g: '🥅', options: ['¿ ?', '¡ !', '( )', ', ,'], correct: 1, exp: '¡Claro! Al gritar un gol usamos los signos de exclamación: ¡Qué golazo!' },
    
    // Comprensión Lectora (10 preguntas extras)
    { q: 'Lee el texto: "Había una vez un osito goloso que se comió toda la miel de las abejas. Las abejas se enojaron y lo persiguieron hasta el río". ¿Quién es el personaje principal?', g: '🐻', options: ['El río', 'Las abejas', 'El osito goloso', 'El bosque'], correct: 2, exp: '¡Correcto! El cuento se trata sobre el osito.' },
    { q: 'Del cuento anterior: ¿Qué se comió el osito?', g: '🍯', options: ['Unas manzanas', 'La miel de las abejas', 'Un pez', 'Las flores'], correct: 1, exp: '¡Así es! El osito se comió la rica miel.' },
    { q: 'Del cuento del osito: ¿Por qué se enojaron las abejas?', g: '🐝', options: ['Porque el oso no las saludó', 'Porque el oso les robó la miel', 'Porque el río estaba frío', 'Porque querían jugar'], correct: 1, exp: '¡Excelente comprensión! Se enojaron porque les quitó su comida.' },
    { q: 'Del cuento del osito: ¿Hacia dónde persiguieron las abejas al osito?', g: '🌊', options: ['Hasta el río', 'Hasta su cueva', 'Hasta la montaña', 'Hasta el colegio'], correct: 0, exp: '¡Muy bien! Lo persiguieron hasta que llegó al río.' },
    { q: 'Lee la oración: "Ana tiene un vestido rojo con flores amarillas". ¿De qué color son las flores del vestido?', g: '👗', options: ['Rojas', 'Azules', 'Amarillas', 'Verdes'], correct: 2, exp: '¡Correcto! La oración dice claramente que las flores son amarillas.' },
    { q: '¿Qué palabra rima con "LUNA"?', g: '🌙', options: ['Sol', 'Cuna', 'Estrella', 'Cielo'], correct: 1, exp: '¡Así es! Lu-na rima con Cu-na porque terminan igual.' },
    { q: '¿Qué palabra rima con "CANCIÓN"?', g: '🎶', options: ['Piano', 'León', 'Música', 'Gato'], correct: 1, exp: '¡Excelente! Can-ción rima con Le-ón.' },
    { q: 'Lee: "Mi gata Pelusa es muy dormilona. Todo el día duerme en el sofá". ¿Dónde duerme Pelusa?', g: '🛋️', options: ['En la cama', 'En el techo', 'En el sofá', 'En el jardín'], correct: 2, exp: '¡Correcto! Pelusa duerme cómodamente en el sofá.' },
    { q: 'De la lectura anterior, ¿cómo se llama la gata?', g: '🐈', options: ['Michi', 'Sofá', 'Dormilona', 'Pelusa'], correct: 3, exp: '¡Muy bien! El nombre propio de la gata es Pelusa.' },
    { q: '¿Cuál de estos es un sustantivo propio (el nombre de una persona o ciudad) y debe ir con Mayúscula?', g: '🏙️', options: ['perro', 'barranquilla', 'mesa', 'lápiz'], correct: 1, exp: '¡Exacto! Barranquilla es el nombre de una ciudad, por lo que debe escribirse con B mayúscula.' }
];
