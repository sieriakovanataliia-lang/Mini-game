// Variables
let quiz = [];            // 10 questions for this game
let current = 0;        // number of the current question (starts from 0)
let score = 0;          // player's points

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

// Connections to the clicks

startBtn.addEventListener("click", startGame);

option0.addEventListener("click", () => answer(0));
option1.addEventListener("click", () => answer(1));
option2.addEventListener("click", () => answer(2));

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
function showQuestion() {
  const item = quiz[current];   // get the question from the quiz list

  // Show the question
  progressLbl.textContent = `Question ${current + 1} of ${quiz.length}`;
  questionText.textContent = item.q;

  // Put each option text on its button
  option0.textContent = item.options[0];
  option1.textContent = item.options[1];
  option2.textContent = item.options[2];
}

// Player clicks an option: check it and go on
  function answer(index) {
    if (index === quiz[current].answer) {
      score = score + 10;
    }
    current = current + 1;
    if (current < 10) {
      showQuestion();
    } else {
      quizScreen.classList.add("hidden");
      resultScreen.classList.remove("hidden");
      scoreText.textContent = `Your result is ${score} out of 100`;
    }
  }



