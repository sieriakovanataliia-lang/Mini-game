// Variables
let quiz = [];            // 10 questions for this game
let current = 0;        // number of the current question (starts from 0)
let score = 0;          // player's points
let selected = null;       // which option the player chose (0, 1 or 2)

const pointsPerAnswer = 10;

// Page elements
const startScreen  = document.getElementById("start-screen");
const quizScreen   = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const progressLbl  = document.getElementById("progress-label");
const questionText = document.getElementById("question-text");

const option0 = document.getElementById("option-0");
const option1 = document.getElementById("option-1");
const option2 = document.getElementById("option-2");

const scoreText    = document.getElementById("score");

const startBtn     = document.getElementById("start-btn");
const nextBtn      = document.getElementById("next-btn");

// Connections to the clicks

startBtn.addEventListener("click", startGame);
nextBtn.addEventListener("click", nextQuestion);

option0.addEventListener("click", () => selectOption(0, option0));
option1.addEventListener("click", () => selectOption(1, option1));
option2.addEventListener("click", () => selectOption(2, option2));

// _______________________Functions____________________________________________
  //Start a new game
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
    // get question from quiz list
function showQuestion() {
  const item = quiz[current];

  progressLbl.textContent = `Question ${current + 1} of ${quiz.length}`;
  questionText.textContent = item.q;

  // show options
  // Put each option text on its button
  option0.textContent = item.options[0];
  option1.textContent = item.options[1];
  option2.textContent = item.options[2];

// Remove the highlight left from the previous question
  option0.classList.remove("selected");
  option1.classList.remove("selected");
  option2.classList.remove("selected");

  btn.classList.add("selected");


  nextBtn.disabled = false;
}
  // Player clicks an option
  // Player clicks "Next question"
  // Show the final score


