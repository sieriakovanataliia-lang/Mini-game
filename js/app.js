// Variables
let quiz = [];            // 10 questions for this game
let current = 0;        // number of the current question (starts from 0)
let score = 0;          // player's points
let selected = null;       // which option the player chose (0, 1 or 2)

const POINTS_PER_ANSWER = 10;

// Page elements
const startScreen  = document.getElementById("start-screen");
const quizScreen   = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const progressLbl  = document.getElementById("progress-label");
const questionText = document.getElementById("question-text");
const optionsBox   = document.getElementById("options");
const scoreText    = document.getElementById("score");

const startBtn     = document.getElementById("start-btn");
const nextBtn      = document.getElementById("next-btn");

// Buttons (what happens on click)

startBtn.addEventListener("click", startGame);

// Functions
  // Start a new game
function startGame() {
  quiz= [];     // empty list
  current = 0;  // start from the first question
  score = 0;    // score starts from 0
  //Loop to get 10 questions from data base
  while(quiz.length < 10) {
    const randomIndex = Math.floor(Math.random() * questions.length);// random number out of 100
    const question = questions[randomIndex]; // take question with this number
    if (!quiz.includes(question)){           // check if it is not already chosen
      quiz.push(question);                   // add question
    }
  }
  startScreen.classList.add("hidden"); // hide start screen
  quizScreen.classList.remove("hidden"); // show quiz screen
  showQuestion(); // show 1st question

}
  // Show the current question and its options
function showQuestion() {
  const item = quiz[current];

  progressLbl.textContent = `Question ${current + 1} of ${quiz.length}`;
  questionText.textContent = item.q;

  nextBtn.disabled = false;
}
  // Player clicks an option
  // Player clicks "Next question"
  // Show the final score


