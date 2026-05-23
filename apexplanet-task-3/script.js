document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    initQuiz();
    fetchJoke();

    // Setup joke fetch button
    document.getElementById('fetchJokeBtn').addEventListener('click', fetchJoke);
});

/* ========================================================
   1. EXternal API Fetching (Joke API)
   ======================================================== */
async function fetchJoke() {
    const jokeText = document.getElementById('jokeText');
    const jokePunchline = document.getElementById('jokePunchline');
    const fetchBtn = document.getElementById('fetchJokeBtn');

    jokeText.textContent = 'Loading a joke...';
    jokePunchline.classList.remove('show');
    jokePunchline.classList.add('hidden');
    fetchBtn.disabled = true;

    try {
        const response = await fetch('https://v2.jokeapi.dev/joke/Any?type=twopart');
        if (!response.ok) throw new Error('API fetching failed');
        
        const data = await response.json();
        
        jokeText.textContent = data.setup;
        jokePunchline.textContent = data.delivery;
        jokePunchline.classList.remove('hidden');
        
        // Slight delay for the punchline effect
        setTimeout(() => {
            jokePunchline.classList.add('show');
        }, 500);
        
    } catch (error) {
        jokeText.textContent = 'Oops! Could not fetch a joke right now.';
        console.error(error);
    } finally {
        fetchBtn.disabled = false;
    }
}

/* ========================================================
   2. Interactive Quiz Module
   ======================================================== */
const quizData = [
    {
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets", "Creative Style Sheets"],
        answer: 0
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<script>", "<style>", "<css>", "<link>"],
        answer: 1
    },
    {
        question: "How do you call a function named 'myFunction' in JavaScript?",
        options: ["call function myFunction()", "myFunction()", "call myFunction", "execute.myFunction()"],
        answer: 1
    },
    {
        question: "What does API stand for?",
        options: ["Apple Programming Interface", "Application Protocol Interface", "Application Programming Interface", "Advanced Program Integration"],
        answer: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;

function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById('quizContainer').classList.remove('hidden');
    document.getElementById('quizResult').classList.add('hidden');
    document.getElementById('nextQuestionBtn').classList.add('hidden');
    document.getElementById('restartQuizBtn').addEventListener('click', initQuiz);
    document.getElementById('nextQuestionBtn').addEventListener('click', loadNextQuestion);
    
    loadQuestion();
}

function loadQuestion() {
    const questionEl = document.getElementById('questionText');
    const optionsList = document.getElementById('optionsList');
    const nextBtn = document.getElementById('nextQuestionBtn');
    
    // Reset state
    optionsList.innerHTML = '';
    nextBtn.classList.add('hidden');
    
    const currentQuestion = quizData[currentQuestionIndex];
    questionEl.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
    
    currentQuestion.options.forEach((option, index) => {
        const li = document.createElement('li');
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.addEventListener('click', () => selectOption(button, index, currentQuestion.answer));
        li.appendChild(button);
        optionsList.appendChild(li);
    });
}

function selectOption(selectedBtn, selectedIndex, correctIndex) {
    const buttons = document.querySelectorAll('.option-btn');
    
    // Disable all options
    buttons.forEach(btn => btn.disabled = true);
    
    if (selectedIndex === correctIndex) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('wrong');
        // Highlight correct option
        buttons[correctIndex].classList.add('correct');
    }
    
    document.getElementById('nextQuestionBtn').classList.remove('hidden');
}

function loadNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    document.getElementById('quizContainer').classList.add('hidden');
    const resultEl = document.getElementById('quizResult');
    const scoreText = document.getElementById('scoreText');
    
    scoreText.textContent = `You scored ${score} out of ${quizData.length}`;
    resultEl.classList.remove('hidden');
}


/* ========================================================
   3. Image Carousel Module
   ======================================================== */
function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nav = document.getElementById('carouselNav');
    const dots = Array.from(nav.children);
    
    let currentSlideIndex = 0;

    // Arrange slides next to each other implicitly since we're using opacity crossfade instead of transform translation for simpler code, but wait, the CSS uses absolute positioning and opacity for crossfade which is smoother!
    // No explicit JS arranging needed for crossfade.

    const moveToSlide = (targetIndex) => {
        // Remove current class
        slides[currentSlideIndex].classList.remove('current-slide');
        dots[currentSlideIndex].classList.remove('current-indicator');
        
        // Update index
        currentSlideIndex = targetIndex;
        
        // Add current class
        slides[currentSlideIndex].classList.add('current-slide');
        dots[currentSlideIndex].classList.add('current-indicator');
    };

    nextBtn.addEventListener('click', () => {
        let nextIndex = currentSlideIndex + 1;
        if (nextIndex >= slides.length) nextIndex = 0; // Loop back
        moveToSlide(nextIndex);
    });

    prevBtn.addEventListener('click', () => {
        let prevIndex = currentSlideIndex - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1; // Loop to end
        moveToSlide(prevIndex);
    });

    nav.addEventListener('click', e => {
        const targetDot = e.target.closest('button');
        if (!targetDot) return;
        
        const targetIndex = dots.findIndex(dot => dot === targetDot);
        moveToSlide(targetIndex);
    });
}
