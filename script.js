const questions = [
    // Animales
    { q: '¿Cómo se dice "Perro"?', g: '🐶', options: ['Cat', 'Dog', 'Pig', 'Cow'], correct: 1 },
    { q: '¿Cómo se dice "Gato"?', g: '🐱', options: ['Dog', 'Mouse', 'Cat', 'Fish'], correct: 2 },
    { q: '¿Cómo se dice "Vaca"?', g: '🐮', options: ['Cow', 'Horse', 'Pig', 'Duck'], correct: 0 },
    { q: '¿Cómo se dice "Cerdo"?', g: '🐷', options: ['Sheep', 'Pig', 'Cow', 'Rabbit'], correct: 1 },
    { q: '¿Cómo se dice "Caballo"?', g: '🐴', options: ['Duck', 'Chicken', 'Horse', 'Bird'], correct: 2 },
    { q: '¿Cómo se dice "Pájaro"?', g: '🐦', options: ['Bird', 'Fish', 'Frog', 'Dog'], correct: 0 },
    { q: '¿Cómo se dice "Pez"?', g: '🐟', options: ['Turtle', 'Fish', 'Shark', 'Cat'], correct: 1 },
    { q: '¿Cómo se dice "Ratón"?', g: '🐭', options: ['Mouse', 'Monkey', 'Pig', 'Bear'], correct: 0 },
    { q: '¿Cómo se dice "Oso"?', g: '🐻', options: ['Lion', 'Tiger', 'Bear', 'Wolf'], correct: 2 },
    { q: '¿Cómo se dice "León"?', g: '🦁', options: ['Zebra', 'Lion', 'Elephant', 'Monkey'], correct: 1 },
    
    // Colores
    { q: '¿Qué color es "Rojo"?', g: '🔴', options: ['Blue', 'Green', 'Red', 'Yellow'], correct: 2 },
    { q: '¿Qué color es "Azul"?', g: '🔵', options: ['Blue', 'Red', 'Black', 'White'], correct: 0 },
    { q: '¿Qué color es "Amarillo"?', g: '🟡', options: ['Green', 'Orange', 'Yellow', 'Purple'], correct: 2 },
    { q: '¿Qué color es "Verde"?', g: '🟢', options: ['Red', 'Green', 'Brown', 'Blue'], correct: 1 },
    { q: '¿Qué color es "Naranja"?', g: '🟠', options: ['Pink', 'Yellow', 'Orange', 'Red'], correct: 2 },
    
    // Números
    { q: '¿Cómo se dice "Uno"?', g: '1️⃣', options: ['Two', 'One', 'Three', 'Four'], correct: 1 },
    { q: '¿Cómo se dice "Dos"?', g: '2️⃣', options: ['Two', 'Five', 'Six', 'Ten'], correct: 0 },
    { q: '¿Cómo se dice "Tres"?', g: '3️⃣', options: ['Four', 'Eight', 'Three', 'Seven'], correct: 2 },
    { q: '¿Cómo se dice "Cinco"?', g: '5️⃣', options: ['Five', 'Nine', 'One', 'Six'], correct: 0 },
    { q: '¿Cómo se dice "Diez"?', g: '🔟', options: ['Eight', 'Ten', 'Two', 'Four'], correct: 1 },
    
    // Comida / Frutas
    { q: '¿Cómo se dice "Manzana"?', g: '🍎', options: ['Banana', 'Orange', 'Apple', 'Grape'], correct: 2 },
    { q: '¿Cómo se dice "Plátano"?', g: '🍌', options: ['Banana', 'Pear', 'Apple', 'Melon'], correct: 0 },
    { q: '¿Cómo se dice "Uvas"?', g: '🍇', options: ['Strawberry', 'Grapes', 'Cherry', 'Lemon'], correct: 1 },
    { q: '¿Cómo se dice "Naranja"?', g: '🍊', options: ['Orange', 'Apple', 'Mango', 'Peach'], correct: 0 },
    { q: '¿Cómo se dice "Queso"?', g: '🧀', options: ['Bread', 'Milk', 'Cheese', 'Egg'], correct: 2 },
    
    // Familia
    { q: '¿Cómo se dice "Mamá"?', g: '👩', options: ['Dad', 'Mom', 'Brother', 'Sister'], correct: 1 },
    { q: '¿Cómo se dice "Papá"?', g: '👨', options: ['Dad', 'Grandpa', 'Mom', 'Uncle'], correct: 0 },
    { q: '¿Cómo se dice "Hermano"?', g: '👦', options: ['Sister', 'Brother', 'Dad', 'Baby'], correct: 1 },
    { q: '¿Cómo se dice "Hermana"?', g: '👧', options: ['Aunt', 'Cousin', 'Sister', 'Mom'], correct: 2 },
    { q: '¿Cómo se dice "Bebé"?', g: '👶', options: ['Baby', 'Grandma', 'Brother', 'Dad'], correct: 0 },
    
    // Partes del Cuerpo
    { q: '¿Cómo se dice "Mano"?', g: '🖐️', options: ['Foot', 'Hand', 'Head', 'Arm'], correct: 1 },
    { q: '¿Cómo se dice "Ojo"?', g: '👁️', options: ['Nose', 'Ear', 'Eye', 'Mouth'], correct: 2 },
    { q: '¿Cómo se dice "Nariz"?', g: '👃', options: ['Nose', 'Hair', 'Eye', 'Hand'], correct: 0 },
    { q: '¿Cómo se dice "Boca"?', g: '👄', options: ['Ear', 'Mouth', 'Foot', 'Leg'], correct: 1 },
    { q: '¿Cómo se dice "Oreja"?', g: '👂', options: ['Eye', 'Nose', 'Arm', 'Ear'], correct: 3 },
    
    // Objetos y Clima
    { q: '¿Cómo se dice "Sol"?', g: '☀️', options: ['Sun', 'Moon', 'Star', 'Cloud'], correct: 0 },
    { q: '¿Cómo se dice "Luna"?', g: '🌙', options: ['Rain', 'Moon', 'Sun', 'Sky'], correct: 1 },
    { q: '¿Cómo se dice "Estrella"?', g: '⭐', options: ['Cloud', 'Earth', 'Star', 'Sun'], correct: 2 },
    { q: '¿Cómo se dice "Carro" o "Coche"?', g: '🚗', options: ['Train', 'Bike', 'Bus', 'Car'], correct: 3 },
    { q: '¿Cómo se dice "Casa"?', g: '🏠', options: ['House', 'School', 'Park', 'Store'], correct: 0 }
];

let currentQuestionIndex = 0;
let score = 0;

const questionText = document.getElementById('question-text');
const graphic = document.getElementById('graphic');
const optionsContainer = document.getElementById('options-container');
const progress = document.getElementById('progress');
const questionCounter = document.getElementById('question-counter');
const quizContainer = document.getElementById('quiz-container');
const resultScreen = document.getElementById('result-screen');
const scoreDisplay = document.getElementById('score');
const finalMessage = document.getElementById('final-message');

// Nuevos elementos para la explicación
const explanationContainer = document.getElementById('explanation-container');
const explanationTitle = document.getElementById('explanation-title');
const explanationText = document.getElementById('explanation-text');
const pronounceBtn = document.getElementById('pronounce-btn');
const nextBtn = document.getElementById('next-btn');

// Función de pronunciación (Web Speech API)
function playPronunciation(word) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.8; // Más lento para que los niños escuchen bien
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Tu navegador no soporta la función de sonido 😔");
    }
}

function initQuiz() {
    questions.sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    score = 0;
    quizContainer.classList.remove('hidden');
    resultScreen.classList.add('hidden');
    loadQuestion();
}

function loadQuestion() {
    const currentQ = questions[currentQuestionIndex];
    questionText.textContent = currentQ.q;
    graphic.textContent = currentQ.g;
    
    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progress.style.width = `${progressPercent}%`;
    questionCounter.textContent = `Pregunta ${currentQuestionIndex + 1} de ${questions.length}`;

    optionsContainer.innerHTML = '';
    explanationContainer.classList.add('hidden'); // Ocultar explicación al cargar

    currentQ.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.onclick = () => selectOption(index, currentQ.correct, button);
        optionsContainer.appendChild(button);
    });
}

function selectOption(selectedIndex, correctIndex, buttonElement) {
    const allButtons = optionsContainer.querySelectorAll('.option-btn');
    allButtons.forEach(btn => {
        btn.disabled = true;
    });

    const currentQ = questions[currentQuestionIndex];
    const correctWord = currentQ.options[correctIndex];

    if (selectedIndex === correctIndex) {
        buttonElement.classList.add('correct');
        score++;
        explanationTitle.textContent = '¡Correcto! 🌟';
        explanationTitle.style.color = '#2ED573';
        explanationText.textContent = `¡Muy bien! Se dice "${correctWord}".`;
    } else {
        buttonElement.classList.add('wrong');
        allButtons[correctIndex].classList.add('correct');
        explanationTitle.textContent = '¡Casi lo logras! 😅';
        explanationTitle.style.color = '#FF4757';
        explanationText.textContent = `La respuesta correcta es "${correctWord}".`;
    }

    // Mostrar explicación
    explanationContainer.classList.remove('hidden');
    
    // Pronunciar automáticamente la respuesta correcta
    playPronunciation(correctWord);

    // Asignar funciones a los botones
    pronounceBtn.onclick = () => playPronunciation(correctWord);
    
    nextBtn.onclick = () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    };
}

function showResults() {
    quizContainer.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    scoreDisplay.textContent = score;
    
    progress.style.width = '100%';
    questionCounter.textContent = '¡Completado!';

    if (score === questions.length) {
        finalMessage.textContent = '¡Perfecto! Eres un genio 🌟';
    } else if (score >= questions.length * 0.8) {
        finalMessage.textContent = '¡Excelente trabajo! 🎉';
    } else if (score >= questions.length * 0.5) {
        finalMessage.textContent = '¡Muy bien! Sigue practicando 👍';
    } else {
        finalMessage.textContent = '¡Buen intento! Puedes hacerlo mejor 💪';
    }
}

function restartQuiz() {
    initQuiz();
}

window.onload = initQuiz;
