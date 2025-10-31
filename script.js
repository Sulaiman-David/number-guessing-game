let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 10;
const input = document.getElementById("guessInput");
const feedback = document.getElementById("feedback");
const attemptsLeft = document.getElementById("attemptsLeft");
const restartBtn = document.getElementById("restartBtn");

document.getElementById("submitGuess").addEventListener("click", () => {
  const guess = Number(input.value);

  if (!guess || guess < 1 || guess > 100) {
    feedback.textContent = "⚠️ Please enter a number between 1 and 100.";
    feedback.style.color = "red";
    return;
  }

  attempts--;
  attemptsLeft.textContent = attempts;

  if (guess === secretNumber) {
    feedback.textContent = `🎉 Correct! The number was ${secretNumber}.`;
    feedback.style.color = "green";
    endGame();
  } else if (guess > secretNumber) {
    feedback.textContent = "📉 Too high! Try again.";
    feedback.style.color = "orange";
  } else {
    feedback.textContent = "📈 Too low! Try again.";
    feedback.style.color = "orange";
  }

  if (attempts === 0 && guess !== secretNumber) {
    feedback.textContent = `❌ Game over! The number was ${secretNumber}.`;
    feedback.style.color = "red";
    endGame();
  }

  input.value = "";
});

function endGame() {
  input.disabled = true;
  document.getElementById("submitGuess").disabled = true;
  restartBtn.classList.remove("hidden");
}

restartBtn.addEventListener("click", () => {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 10;
  attemptsLeft.textContent = attempts;
  feedback.textContent = "";
  input.disabled = false;
  document.getElementById("submitGuess").disabled = false;
  input.value = "";
  restartBtn.classList.add("hidden");
});