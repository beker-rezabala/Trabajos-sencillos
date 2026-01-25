let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const resetBtn = document.getElementById("resetBtn");

guessBtn.addEventListener("click", checkGuess);
resetBtn.addEventListener("click", resetGame);

function checkGuess() {
  const userGuess = Number(guessInput.value);
  if (!userGuess) return;

  attempts++;
  attemptsText.textContent = attempts;

  if (userGuess === secretNumber) {
    message.textContent = "🎉 ¡Correcto! Adivinaste el número.";
    message.style.color = "#7CFC00";
  } else if (userGuess > secretNumber) {
    message.textContent = "📉 Muy alto";
  } else {
    message.textContent = "📈 Muy bajo";
  }

  guessInput.value = "";
}

function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptsText.textContent = attempts;
  message.textContent = "";
}

