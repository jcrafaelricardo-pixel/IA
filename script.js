window.quizData = window.quizData || {};
// Variables globales
let currentSubject = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let globalScores = JSON.parse(localStorage.getItem('icfes_scores')) || {};
let subjectStates = JSON.parse(localStorage.getItem('icfes_states')) || {};

function saveState() {
    localStorage.setItem('icfes_states', JSON.stringify(subjectStates));
    localStorage.setItem('icfes_scores', JSON.stringify(globalScores));
}

// Referencias del DOM
const mainMenu = document.getElementById('main-menu');
const quizContainer = document.getElementById('quiz-container');
const resultScreen = document.getElementById('result-screen');

const subjectHeader = document.getElementById('subject-header');
const questionText = document.getElementById('question-text');
const graphic = document.getElementById('graphic');
const optionsContainer = document.getElementById('options-container');
const progress = document.getElementById('progress');
const questionCounter = document.getElementById('question-counter');

const explanationContainer = document.getElementById('explanation-container');
const explanationTitle = document.getElementById('explanation-title');
const explanationText = document.getElementById('explanation-text');
const pronounceBtn = document.getElementById('pronounce-btn');
const nextBtn = document.getElementById('next-btn');
const scoreDisplay = document.getElementById('score');
const totalQuestionsDisplay = document.getElementById('total-questions');
const finalMessage = document.getElementById('final-message');

const subjectNames = {
    'lenguaje': 'Lengua Castellana 📚',
    'matematicas': 'Matemáticas 🔢',
    'naturales': 'Ciencias Naturales 🌱',
    'sociales': 'Ciencias Sociales 🌍',
    'english': 'Inglés 🇬🇧'
};

// Iniciar una materia
function startSubject(subjectKey) {
    if (!window.quizData[subjectKey] || window.quizData[subjectKey].length === 0) {
        alert('Las preguntas para esta materia se están cargando o aún no están disponibles.');
        return;
    }
    
    currentSubject = subjectKey;
    
    // Si no tiene estado guardado o ya la había terminado, la reiniciamos
    if (!subjectStates[subjectKey] || subjectStates[subjectKey].finished) {
        subjectStates[subjectKey] = {
            questions: [...window.quizData[subjectKey]].sort(() => Math.random() - 0.5),
            currentIndex: 0,
            score: 0,
            finished: false
        };
        saveState();
    }
    
    // Cargar estado guardado
    currentQuestions = subjectStates[subjectKey].questions;
    currentQuestionIndex = subjectStates[subjectKey].currentIndex;
    score = subjectStates[subjectKey].score;
    
    subjectHeader.textContent = subjectNames[subjectKey];
    
    mainMenu.classList.add('hidden');
    resultScreen.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    
    loadQuestion();
}

function loadQuestion() {
    const currentQ = currentQuestions[currentQuestionIndex];
    questionText.textContent = currentQ.q;
    graphic.textContent = currentQ.g || '';
    
    const progressPercent = ((currentQuestionIndex) / currentQuestions.length) * 100;
    progress.style.width = `${progressPercent}%`;
    questionCounter.textContent = `Pregunta ${currentQuestionIndex + 1} de ${currentQuestions.length}`;

    optionsContainer.innerHTML = '';
    explanationContainer.classList.add('hidden');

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

    const currentQ = currentQuestions[currentQuestionIndex];
    const correctWord = currentQ.options[correctIndex];

    if (selectedIndex === correctIndex) {
        buttonElement.classList.add('correct');
        score++;
        subjectStates[currentSubject].score = score; // Guardar score
        saveState();
        explanationTitle.textContent = '¡Correcto! 🌟';
        explanationTitle.style.color = '#2ED573';
        explanationText.textContent = currentQ.exp || `¡Muy bien! La respuesta correcta es "${correctWord}".`;
    } else {
        buttonElement.classList.add('wrong');
        allButtons[correctIndex].classList.add('correct');
        explanationTitle.textContent = '¡Casi lo logras! 😅';
        explanationTitle.style.color = '#FF4757';
        explanationText.textContent = currentQ.exp || `La respuesta correcta es "${correctWord}".`;
    }

    explanationContainer.classList.remove('hidden');
    
    // Reproducir pronunciación o explicación según el idioma
    playAudio(currentQ.exp || correctWord);

    pronounceBtn.onclick = () => playAudio(currentQ.exp || correctWord);
    
    nextBtn.onclick = () => {
        currentQuestionIndex++;
        subjectStates[currentSubject].currentIndex = currentQuestionIndex; // Guardar progreso
        saveState();
        
        if (currentQuestionIndex < currentQuestions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    };
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Si la materia es inglés, hablar en inglés, de lo contrario español (CO o ES)
        if (currentSubject === 'english') {
            utterance.lang = 'en-US';
            utterance.rate = 0.8;
        } else {
            utterance.lang = 'es-CO'; // Español Colombia
            utterance.rate = 0.9;
        }
        
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Tu navegador no soporta la función de sonido 😔");
    }
}

function showResults() {
    // Marcar como finalizado para que se reinicie si vuelve a entrar
    subjectStates[currentSubject].finished = true;
    
    quizContainer.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    scoreDisplay.textContent = score;
    totalQuestionsDisplay.textContent = currentQuestions.length;
    
    globalScores[currentSubject] = {
        score: score,
        total: currentQuestions.length
    };
    saveState();
    
    progress.style.width = '100%';
    questionCounter.textContent = '¡Completado!';

    const percentage = score / currentQuestions.length;
    if (percentage === 1) {
        finalMessage.textContent = '¡Perfecto! Eres un genio 🌟';
    } else if (percentage >= 0.8) {
        finalMessage.textContent = '¡Excelente trabajo! 🎉';
    } else if (percentage >= 0.5) {
        finalMessage.textContent = '¡Muy bien! Sigue practicando 👍';
    } else {
        finalMessage.textContent = '¡Buen intento! Puedes hacerlo mejor 💪';
    }
}

function restartQuiz() {
    startSubject(currentSubject);
}

function returnToMenu() {
    // Parar el audio si está hablando
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    quizContainer.classList.add('hidden');
    resultScreen.classList.add('hidden');
    mainMenu.classList.remove('hidden');
}

const consolidatedScreen = document.getElementById('consolidated-screen');
const consolidatedList = document.getElementById('consolidated-list');

function showConsolidatedResults() {
    mainMenu.classList.add('hidden');
    consolidatedScreen.classList.remove('hidden');
    
    consolidatedList.innerHTML = '';
    let anyResult = false;
    
    for (const [key, name] of Object.entries(subjectNames)) {
        if (globalScores[key]) {
            anyResult = true;
            const div = document.createElement('div');
            div.className = 'consolidated-item';
            
            const nameSpan = document.createElement('span');
            nameSpan.className = 'subject';
            nameSpan.textContent = name;
            
            const scoreSpan = document.createElement('span');
            scoreSpan.className = 'score';
            scoreSpan.textContent = `${globalScores[key].score} / ${globalScores[key].total}`;
            
            div.appendChild(nameSpan);
            div.appendChild(scoreSpan);
            consolidatedList.appendChild(div);
        }
    }
    
    if (!anyResult) {
        consolidatedList.innerHTML = '<p style="text-align:center; color: #747D8C;">Aún no has completado ninguna materia.</p>';
    }
}

function returnToMenuFromConsolidated() {
    consolidatedScreen.classList.add('hidden');
    mainMenu.classList.remove('hidden');
}
