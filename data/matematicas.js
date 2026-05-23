window.quizData = window.quizData || {};

window.quizData.matematicas = [
    // La centena y números del 100 al 500
    { q: 'Si contamos de 10 en 10, después del 90 sigue el número que representa "una centena". ¿Qué número es?', g: '💯', options: ['91', '100', '110', '1000'], correct: 1, exp: '¡Excelente! Diez decenas forman una centena, es decir, el número cien.' },
    { q: '¿Cuántas unidades hay en 3 centenas?', g: '📦', options: ['3', '30', '300', '3000'], correct: 2, exp: '¡Correcto! Si 1 centena son 100, entonces 3 centenas son 300 unidades.' },
    { q: 'Lee este número: Doscientos cuarenta y cinco. ¿Cómo se escribe en números?', g: '🔢', options: ['245', '254', '425', '542'], correct: 0, exp: '¡Muy bien! El dos, el cuatro y el cinco forman el 245.' },
    { q: '¿Qué número va exactamente DESPUÉS del 399?', g: '➡️', options: ['398', '400', '401', '390'], correct: 1, exp: '¡Así es! Al sumarle uno a 399 llegamos al 400.' },
    { q: 'Si tienes 4 billetes de 100 pesos, ¿Cuánto dinero tienes en total?', g: '💵', options: ['4 pesos', '40 pesos', '400 pesos', '4000 pesos'], correct: 2, exp: '¡Fácil! 100 + 100 + 100 + 100 = 400.' },
    { q: 'Observa la secuencia: 100, 200, 300... ¿Qué número falta?', g: '🔍', options: ['350', '400', '500', '301'], correct: 1, exp: '¡Correcto! Estamos contando de cien en cien.' },
    { q: '¿Qué número está formado por 1 centena, 5 decenas y 8 unidades?', g: '🧮', options: ['851', '158', '518', '185'], correct: 1, exp: '¡Muy bien! Centena 1, decena 5, unidad 8: ciento cincuenta y ocho.' },

    // Mayor que, menor que
    { q: 'Compara estos dos números: 420 y 380. ¿Cuál afirmación es correcta?', g: '⚖️', options: ['420 es menor que 380', '420 es igual a 380', '420 es mayor que 380', 'Los dos son el mismo número'], correct: 2, exp: '¡Excelente! Cuatrocientos veinte es un número más grande.' },
    { q: '¿Qué símbolo debemos usar para completar correctamente: 150 ____ 210 ?', g: '🐊', options: ['< (menor que)', '> (mayor que)', '= (igual a)', '+ (más)'], correct: 0, exp: '¡Correcto! La boquita del cocodrilo siempre se come al número más grande, así que 150 es menor que (<) 210.' },
    { q: 'Ordena de MENOR a MAYOR los siguientes números: 450, 120, 300.', g: '📈', options: ['450 - 300 - 120', '300 - 120 - 450', '120 - 300 - 450', '120 - 450 - 300'], correct: 2, exp: '¡Muy bien! El más pequeño es 120, luego 300 y por último 450.' },
    { q: '¿Cuál de estos números es MENOR que 300?', g: '⬇️', options: ['301', '400', '500', '299'], correct: 3, exp: '¡Exacto! El 299 está justo un pasito antes del 300.' },
    { q: 'Lee con atención: Carlos tiene 250 canicas y María tiene 280. ¿Quién tiene MÁS canicas?', g: '👦👧', options: ['Carlos', 'María', 'Tienen igual cantidad', 'Ninguno'], correct: 1, exp: '¡Sí! 280 es mayor que 250, por lo tanto María tiene más.' },

    // Adición sin reagrupar
    { q: 'Resuelve la siguiente suma: 200 + 100 = ?', g: '➕', options: ['200', '300', '400', '500'], correct: 1, exp: '¡Muy fácil! Dos más uno es tres, así que doscientos más cien es trescientos.' },
    { q: 'En la granja hay 120 gallinas blancas y 130 gallinas marrones. ¿Cuántas gallinas hay en total?', g: '🐔', options: ['250', '240', '260', '300'], correct: 0, exp: '¡Excelente! 100+100=200, y 20+30=50. En total 250.' },
    { q: 'Suma sin reagrupar: 142 + 215 = ?', g: '✏️', options: ['357', '347', '457', '350'], correct: 0, exp: '¡Correcto! 2+5=7, 4+1=5, 1+2=3. Da 357.' },
    { q: 'Lee este problema: "Mateo tenía 310 tazos y su amigo le regaló 50 más". ¿Cuántos tazos tiene ahora?', g: '🕹️', options: ['350', '360', '370', '400'], correct: 1, exp: '¡Muy bien! 310 más 50 nos da 360.' },
    { q: 'Suma las unidades, decenas y centenas: 234 + 121 = ?', g: '➕', options: ['355', '365', '345', '455'], correct: 0, exp: '¡Perfecto! Sumando cada posición tenemos 355.' },

    // Adición con reagrupar (llevando)
    { q: 'Resuelve esta suma llevando: 150 + 160 = ?', g: '🤯', options: ['210', '310', '211', '400'], correct: 1, exp: '¡Correcto! 50 más 60 son 110. Al sumarlo a los 200 de las centenas, nos da 310.' },
    { q: 'Un tren llevó ayer 285 pasajeros y hoy llevó 125. ¿Cuántos pasajeros llevó en total?', g: '🚂', options: ['410', '310', '400', '390'], correct: 0, exp: '¡Exacto! 5+5=10 (llevas 1). 8+2+1=11 (llevas 1). 2+1+1=4. Total 410.' },
    { q: 'Suma: 248 + 134 = ?', g: '📝', options: ['382', '372', '392', '482'], correct: 0, exp: '¡Muy bien! 8+4=12, llevas una. 4+3+1=8. 2+1=3. El resultado es 382.' },
    { q: 'Lee el problema: Ana ahorró 175 pesos y luego guardó 235 pesos más. ¿Cuánto dinero ahorró?', g: '🐖', options: ['410 pesos', '400 pesos', '310 pesos', '300 pesos'], correct: 0, exp: '¡Excelente suma! Al llevar las decenas y centenas, nos da 410.' },
    { q: 'Suma: 199 + 1 = ?', g: '➕', options: ['100', '190', '200', '210'], correct: 2, exp: '¡Súper fácil! Un pasito después de 199 está el 200.' },
    { q: 'Suma: 387 + 45 = ?', g: '✏️', options: ['432', '422', '442', '532'], correct: 0, exp: '¡Muy bien! 7+5=12, llevas 1. 8+4+1=13, llevas 1. 3+1=4. Resultado: 432.' },

    // Números Ordinales
    { q: 'Si en una carrera llegas en la posición número 1, se dice que llegaste de...', g: '🥇', options: ['Segundo', 'Último', 'Primero', 'Tercero'], correct: 2, exp: '¡Felicidades! Ser el número 1 significa ser el primero.' },
    { q: 'En la fila para comprar helado, Pedro está detrás del cuarto (4°). ¿En qué posición está Pedro?', g: '🍦', options: ['En el tercero (3°)', 'En el quinto (5°)', 'En el sexto (6°)', 'En el primero (1°)'], correct: 1, exp: '¡Correcto! El número que sigue del cuarto es el quinto.' },
    { q: 'Lee: "La semana tiene varios días. El lunes es el primer día". ¿Cuál es el tercer (3°) día de la semana?', g: '📅', options: ['Martes', 'Miércoles', 'Jueves', 'Viernes'], correct: 1, exp: '¡Exacto! Lunes (1), Martes (2), Miércoles (3).' },
    { q: '¿Qué significa llegar en 2° lugar?', g: '🥈', options: ['Segundo', 'Quinto', 'Décimo', 'Primero'], correct: 0, exp: '¡Sí! El número 2° se lee como "segundo".' },

    // Figuras Planas
    { q: '¿Qué figura plana tiene exactamente TRES lados?', g: '📐', options: ['El círculo', 'El cuadrado', 'El triángulo', 'El rectángulo'], correct: 2, exp: '¡Perfecto! La palabra tri-ángulo nos recuerda que tiene tres lados.' },
    { q: 'Lee con atención: "Soy una figura plana que tiene cuatro lados exactamente iguales". ¿Quién soy?', g: '🟩', options: ['Un círculo', 'Un triángulo', 'Un rectángulo', 'Un cuadrado'], correct: 3, exp: '¡Muy bien! El cuadrado tiene todos sus lados igualitos.' },
    { q: '¿Cuál figura es completamente redonda y NO tiene lados rectos ni esquinas?', g: '🔴', options: ['El rombo', 'El triángulo', 'El círculo', 'El cuadrado'], correct: 2, exp: '¡Correcto! El círculo es redondito.' },
    { q: 'La puerta de tu salón de clases tiene dos lados largos y dos lados más cortos. ¿A qué figura plana se parece?', g: '🚪', options: ['A un círculo', 'A un rectángulo', 'A un triángulo', 'A un cuadrado'], correct: 1, exp: '¡Excelente observación! El rectángulo tiene lados de diferentes tamaños.' }
];
