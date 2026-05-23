window.quizData = window.quizData || {};

window.quizData.sociales = [
    // Así soy yo
    { q: 'Lee con atención: Todos los niños son especiales y únicos. Tienen un nombre que los identifica. ¿Para qué sirve nuestro nombre?', g: '👦👧', options: ['Para saber cómo nos llamamos y que nos reconozcan', 'Para que los profesores no nos llamen', 'Para escondernos de los amigos', 'No sirve para nada'], correct: 0, exp: '¡Excelente! Nuestro nombre es nuestra identidad y nos hace únicos.' },
    { q: 'Además de tu nombre, tú tienes algo que te diferencia de otros niños, como tus juegos favoritos o tu comida preferida. A esto le llamamos:', g: '💖', options: ['Mis gustos e intereses', 'Mis tareas', 'Mis cuadernos', 'Mis zapatos'], correct: 0, exp: '¡Correcto! Cada persona tiene gustos diferentes.' },
    { q: 'Cuando te miras al espejo, puedes ver el color de tus ojos y de tu cabello. Estas son tus características...', g: '🪞', options: ['Mágicas', 'Físicas', 'Mentales', 'Invisibles'], correct: 1, exp: '¡Muy bien! Las características físicas son las que podemos ver en nuestro cuerpo.' },
    { q: 'En la familia, todos tenemos un documento muy importante donde dice cuándo nacimos y el nombre de nuestros padres. Se llama:', g: '📄', options: ['El boletín de notas', 'La receta médica', 'El registro civil', 'La factura de la luz'], correct: 2, exp: '¡Así es! El registro civil de nacimiento es tu primer documento de identidad.' },
    { q: 'Lee esto: "Me llamo Luis, tengo 6 años y me encanta jugar al fútbol". ¿Qué nos está contando Luis?', g: '⚽', options: ['Un chiste', 'Cómo es él y qué le gusta', 'Un cuento de miedo', 'Una adivinanza'], correct: 1, exp: '¡Exacto! Luis se está describiendo a sí mismo.' },

    // Mi colegio
    { q: 'El lugar donde vas todos los días a aprender, jugar y compartir con otros niños se llama:', g: '🏫', options: ['El hospital', 'El supermercado', 'El colegio', 'El cine'], correct: 2, exp: '¡Correcto! El colegio es tu segundo hogar donde aprendes cosas nuevas.' },
    { q: 'En el colegio existen normas para que todos podamos convivir en paz. ¿Cuál de estas es una buena norma del colegio?', g: '🤝', options: ['Pelear en el recreo', 'Levantar la mano para hablar', 'Gritar en la biblioteca', 'Rayar los pupitres'], correct: 1, exp: '¡Muy bien! Levantar la mano muestra respeto por el profesor y los compañeros.' },
    { q: 'La persona que te enseña a leer, escribir y sumar en el colegio es:', g: '👩‍🏫', options: ['El doctor', 'El policía', 'El profesor o maestro', 'El bombero'], correct: 2, exp: '¡Sí! Los profesores te guían en tu aprendizaje.' },
    { q: '¿Qué lugar del colegio usamos especialmente para correr, jugar fútbol y descansar en el recreo?', g: '🛝', options: ['El patio', 'La rectoría', 'El baño', 'El tablero'], correct: 0, exp: '¡Perfecto! El patio es el lugar ideal para jugar y divertirse en el descanso.' },
    { q: 'Lee: "En mi colegio hay que cuidar las plantas y botar la basura en su lugar". Esto nos enseña a:', g: '🗑️', options: ['Ser desordenados', 'Cuidar nuestro entorno', 'No ir al colegio', 'Romper las cosas'], correct: 1, exp: '¡Claro que sí! Cuidar el colegio es responsabilidad de todos.' },

    // El tiempo y las actividades
    { q: 'El día se divide en varias partes. ¿En qué momento del día sale el sol y te despiertas para ir al colegio?', g: '🌅', options: ['En la noche', 'En la tarde', 'En la mañana', 'En la madrugada oscura'], correct: 2, exp: '¡Correcto! Por la mañana comienza un nuevo día.' },
    { q: '¿En qué momento del día el cielo se pone oscuro y sale la luna para ir a dormir?', g: '🌌', options: ['En la tarde', 'En el mediodía', 'En la mañana', 'En la noche'], correct: 3, exp: '¡Muy bien! La noche es para descansar.' },
    { q: '¿Qué actividad solemos hacer en la hora del almuerzo, hacia el mediodía?', g: '🍲', options: ['Dormir con pijama', 'Almorzar y comer la sopita', 'Desayunar cereales', 'Ir a la cama'], correct: 1, exp: '¡Exacto! El almuerzo se come al mediodía.' },
    { q: 'Lee: "Pedro hace sus tareas después de almorzar, cuando el sol empieza a bajar". ¿En qué parte del día hace las tareas Pedro?', g: '🌇', options: ['En la madrugada', 'En la mañana', 'En la noche', 'En la tarde'], correct: 3, exp: '¡Sí! Después del almuerzo comienza la tarde.' },
    { q: 'Organiza las partes del día: primero la _____, luego la ____ y por último la ____.', g: '⏱️', options: ['Mañana - Tarde - Noche', 'Noche - Mañana - Tarde', 'Tarde - Noche - Mañana', 'Mañana - Noche - Tarde'], correct: 0, exp: '¡Excelente! El orden correcto del día es mañana, tarde y noche.' },

    // La semana
    { q: 'La semana tiene varios días en los que hacemos diferentes actividades. ¿Cuántos días tiene una semana?', g: '📅', options: ['5 días', '10 días', '7 días', '2 días'], correct: 2, exp: '¡Muy bien! La semana tiene 7 días: de lunes a domingo.' },
    { q: '¿Cuáles son los dos días de la semana que llamamos "fin de semana" y no vamos al colegio?', g: '🎉', options: ['Lunes y martes', 'Sábado y domingo', 'Jueves y viernes', 'Miércoles y sábado'], correct: 1, exp: '¡Correcto! El fin de semana es para descansar y jugar con la familia.' },
    { q: 'Lee: "Hoy es martes. Ayer tuve clase de matemáticas". ¿Qué día fue AYER?', g: '🔙', options: ['Jueves', 'Domingo', 'Miércoles', 'Lunes'], correct: 3, exp: '¡Exacto! El día antes del martes es el lunes.' },
    { q: 'Si hoy es viernes... ¿Qué día será MAÑANA?', g: '🔜', options: ['Sábado', 'Lunes', 'Jueves', 'Domingo'], correct: 0, exp: '¡Sí! Después del viernes viene el sábado.' },
    { q: 'Por lo general, ¿qué día es el PRIMER día de clases en el colegio?', g: '🎒', options: ['Domingo', 'Lunes', 'Sábado', 'Miércoles'], correct: 1, exp: '¡Correcto! El lunes comenzamos nuestra semana escolar.' },

    // Pasado, presente, futuro
    { q: 'Lo que está ocurriendo justo AHORA, en este mismo momento, se llama:', g: '⏱️', options: ['Pasado', 'Futuro', 'Presente', 'Historia'], correct: 2, exp: '¡Muy bien! El presente es lo que vives hoy.' },
    { q: 'Las cosas que ya ocurrieron, como tu cumpleaños del año anterior, pertenecen al...', g: '📸', options: ['Futuro', 'Presente', 'Día', 'Pasado'], correct: 3, exp: '¡Exacto! El pasado ya quedó atrás, en nuestros recuerdos.' },
    { q: 'Lo que todavía no ha pasado, como el grado al que pasarás el próximo año, se llama:', g: '🚀', options: ['Presente', 'Pasado', 'Futuro', 'Mañana'], correct: 2, exp: '¡Sí! El futuro es lo que está por venir.' },
    { q: 'Lee la frase: "Cuando yo sea grande, seré astronauta". Esta frase está escrita en...', g: '👨‍🚀', options: ['Pasado', 'Futuro', 'Presente', 'Ayer'], correct: 1, exp: '¡Correcto! Habla de algo que pasará más adelante.' },
    { q: 'Lee la frase: "Ayer fui al parque a jugar con mis primos". Esta frase está escrita en...', g: '🎠', options: ['Futuro', 'Pasado', 'Presente', 'Hoy'], correct: 1, exp: '¡Muy bien! La palabra "ayer" nos indica que ya sucedió.' },

    // Cátedra Barranquilla
    { q: 'Barranquilla es una ciudad hermosa de Colombia. ¿En qué región natural se encuentra nuestra ciudad?', g: '🏖️', options: ['Región Andina', 'Región Pacífica', 'Región Caribe', 'Región Amazónica'], correct: 2, exp: '¡Excelente! Barranquilla es la Puerta de Oro de la Región Caribe.' },
    { q: '¿Qué gran río baña las costas de Barranquilla antes de llegar al mar?', g: '🌊', options: ['Río Amazonas', 'Río Magdalena', 'Río Cauca', 'Río Bogotá'], correct: 1, exp: '¡Así es! El grandioso Río Magdalena desemboca cerca de Barranquilla (Bocas de Ceniza).' },
    { q: 'En Barranquilla celebramos una gran fiesta llena de color, disfraces, marimondas y cumbia. ¿Cómo se llama esta fiesta?', g: '🎭', options: ['Carnaval de Negros y Blancos', 'Feria de las Flores', 'Carnaval de Barranquilla', 'Fiesta del Mar'], correct: 2, exp: '¡Quien lo vive es quien lo goza! El Carnaval de Barranquilla es nuestra fiesta mayor.' },
    { q: 'Lee: "Es el equipo de fútbol amado por todos los barranquilleros, sus colores son rojo y blanco, y juega en el estadio Metropolitano". ¿De qué equipo hablamos?', g: '⚽🦈', options: ['Nacional', 'Junior de Barranquilla', 'Millonarios', 'América'], correct: 1, exp: '¡Tu papá! El Junior es el orgullo deportivo de la ciudad.' },
    { q: '¿Cuál de los siguientes es un plato típico o comida tradicional muy famosa en Barranquilla?', g: '🥣', options: ['Bandeja paisa', 'Arroz de lisa con bollo', 'Ajiaco', 'Lechona'], correct: 1, exp: '¡Qué rico! El arroz de lisa acompañado de bollo es muy típico de nuestra región.' }
];
