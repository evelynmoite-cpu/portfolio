const colors = ["red", "blue", "green", "yellow", "purple"];
const colorWord = document.getElementById("color-word");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");

const overlay = document.getElementById("overlay");
const congratsCard = document.getElementById("congrats-card");
const finalScoreEl = document.getElementById("final-score");
const highScoreEl = document.getElementById("high-score");
const durationEl = document.getElementById("duration");
const starsEl = document.getElementById("stars");

let score = 0;
let timeLeft = 30;
let countdownInterval;
let currentColor = "";
let startTime;
let isPlaying = false;

function randomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

function newRound() {
  const wordColor = randomColor();
  const textColor = randomColor();
  currentColor = wordColor;
  colorWord.textContent = wordColor.toUpperCase();
  colorWord.style.color = textColor;
}

function startGame() {
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = "Score: " + score;
  timerDisplay.textContent = "Time: " + timeLeft;
  startBtn.disabled = true;
  isPlaying = true;
  startTime = Date.now();

  newRound();

  countdownInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = "Time: " + timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function endGame() {
  clearInterval(countdownInterval);
  startBtn.disabled = false;
  isPlaying = false;
  showCongrats();
}

function showCongrats() {
  const endTime = Date.now();
  const duration = Math.round((endTime - startTime) / 1000);
  let highScore = localStorage.getItem("highScore") || 0;
  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
  }

  let stars = "";
  if (score < 5) stars = "⭐";
  else if (score < 10) stars = "⭐⭐";
  else stars = "⭐⭐⭐";

  finalScoreEl.textContent = `Your Score: ${score}`;
  highScoreEl.textContent = `High Score: ${highScore}`;
  durationEl.textContent = `Duration: ${duration} sec`;
  starsEl.textContent = stars;

  overlay.style.display = "block";
  congratsCard.classList.add("show");
}

function closePopup() {
  overlay.style.display = "none";
  congratsCard.classList.remove("show");
  colorWord.textContent = "Press Start!";
}

document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!isPlaying) return;
    if (btn.id === currentColor) {
      score++;
      scoreDisplay.textContent = "Score: " + score;
    } else {
      timeLeft = Math.max(0, timeLeft - 2);
    }
    newRound();
  });
});

startBtn.addEventListener("click", startGame);
