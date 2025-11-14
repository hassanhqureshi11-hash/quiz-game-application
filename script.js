// QUIZ MASTER - Final Version

const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tag Management Language"],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["Python", "CSS", "C++", "HTML"],
    answer: 1
  },
  {
    question: "Which is not a JavaScript Framework?",
    options: ["React", "Angular", "Django", "Vue"],
    answer: 2
  },
  {
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Syntax", "Coded Style System"],
    answer: 0
  },
  {
    question: "Which HTML tag is used for inserting an image?",
    options: ["<img>", "<picture>", "<image>", "<photo>"],
    answer: 0
  },
  {
    question: "Inside which HTML element do we put the JavaScript?",
    options: ["<js>", "<script>", "<javascript>", "<code>"],
    answer: 1
  },
  {
    question: "Which property changes background color in CSS?",
    options: ["color", "background-color", "bgcolor", "background"],
    answer: 1
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Mozilla", "Netscape", "Microsoft", "Oracle"],
    answer: 1
  },
  {
    question: "What symbol is used for comments in JavaScript?",
    options: ["//", "/* */", "#", "<!-- -->"],
    answer: 0
  },
  {
    question: "How do you write 'Hello World' in an alert box?",
    options: ["msg('Hello World');", "alertBox('Hello World');", "msgBox('Hello World');", "alert('Hello World');"],
    answer: 3
  }
];

// DOM Elements
const screens = {
  start: document.getElementById("start-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};

const elements = {
  questionText: document.getElementById("question-text"),
  optionsList: document.getElementById("options-list"),
  nextBtn: document.getElementById("next-btn"),
  timerDisplay: document.getElementById("timer").querySelector("span"),
  progressBar: document.getElementById("progress-bar"),
  questionCounter: document.getElementById("question-counter"),
  scorePercentage: document.getElementById("score-percentage"),
  correctCount: document.getElementById("correct-count"),
  incorrectCount: document.getElementById("incorrect-count")
};

// Game State
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;
let answered = false;

// Sound Effects
const sounds = {
  click: new Audio("https://assets.mixkit.co/sfx/preview/mixkit-arcade-game-jump-coin-216.mp3"),
  correct: new Audio("https://assets.mixkit.co/sfx/preview/mixkit-correct-answer-reward-237.mp3"),
  wrong: new Audio("https://assets.mixkit.co/sfx/preview/mixkit-wrong-answer-fail-2302.mp3"),
  win: new Audio("https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3")
};

// Start Quiz
document.getElementById("start-btn").addEventListener("click", startQuiz);

function startQuiz() {
  playSound('click');
  currentQuestion = 0;
  score = 0;
  showScreen(screens.quiz);
  updateProgress();
  showQuestion();
}

// Show Question
function showQuestion() {
  answered = false;
  elements.nextBtn.disabled = true;
  elements.nextBtn.style.opacity = "0.6";

  const q = questions[currentQuestion];
  elements.questionText.textContent = q.question;
  elements.optionsList.innerHTML = "";
  elements.questionCounter.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

  q.options.forEach((option, i) => {
    const li = document.createElement("li");
    li.textContent = option;
    li.onclick = () => selectOption(i, li);
    elements.optionsList.appendChild(li);
  });

  startTimer();
  updateProgress();
}

// Select Option
function selectOption(index, li) {
  if (answered) return;
  answered = true;
  playSound(index === questions[currentQuestion].answer ? 'correct' : 'wrong');

  const correctIdx = questions[currentQuestion].answer;
  const all = elements.optionsList.querySelectorAll("li");
  all.forEach(opt => opt.style.pointerEvents = "none");

  if (index === correctIdx) {
    li.classList.add("correct");
    score++;
  } else {
    li.classList.add("incorrect");
    all[correctIdx].classList.add("correct");
  }

  elements.nextBtn.disabled = false;
  elements.nextBtn.style.opacity = "1";
}

// Timer
function startTimer() {
  timeLeft = 30;
  elements.timerDisplay.textContent = `${timeLeft}s`;
  clearInterval(timer);

  timer = setInterval(() => {
    timeLeft--;
    elements.timerDisplay.textContent = `${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      timeUp();
    }
  }, 1000);
}

function timeUp() {
  if (answered) return;
  answered = true;
  const correctIdx = questions[currentQuestion].answer;
  const all = elements.optionsList.querySelectorAll("li");
  all.forEach(opt => opt.style.pointerEvents = "none");
  all[correctIdx].classList.add("correct");
  elements.nextBtn.disabled = false;
  elements.nextBtn.style.opacity = "1";
}

// Next Question
elements.nextBtn.addEventListener("click", () => {
  playSound('click');
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Show Result
function showResult() {
  clearInterval(timer);
  showScreen(screens.result);

  const percentage = Math.round((score / questions.length) * 100);
  elements.correctCount.textContent = score;
  elements.incorrectCount.textContent = questions.length - score;
  elements.scorePercentage.textContent = `${percentage}%`;

  if (percentage >= 80) {
    playSound('win');
    setTimeout(() => confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    }), 500);
  }
}

// Play Again
document.getElementById("play-again-btn").addEventListener("click", () => {
  playSound('click');
  showScreen(screens.start);
});

// Helpers
function showScreen(screen) {
  Object.values(screens).forEach(s => s.classList.add("hidden"));
  screen.classList.remove("hidden");
}

function updateProgress() {
  const progress = ((currentQuestion) / questions.length) * 100;
  elements.progressBar.style.width = `${progress}%`;
}

function playSound(type) {
  sounds[type].currentTime = 0;
  sounds[type].play().catch(() => {});
}

// Initialize Particles Background
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 80 },
    "color": { "value": "#6366f1" },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5, "random": true },
    "size": { "value": 3, "random": true },
    "line_linked": { "enable": true, "distance": 150, "color": "#6366f1", "opacity": 0.3, "width": 1 },
    "move": { "enable": true, "speed": 2 }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": { "onhover": { "enable": true, "mode": "repulse" } }
  }
});