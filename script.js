let randomNumber;
let attempts;
const maxAttempts = 10;

const guessField = document.querySelector('#guess');
const submitButton = document.querySelector('#button');
const restartButton = document.querySelector('#restart');

const result = document.querySelector('#result');
const previousGuesses = document.querySelector('#previous');
const remainingAttempts = document.querySelector('#remaining');

// 🚀 Initialize / Reset Game
function initGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;

  guessField.value = "";
  guessField.disabled = false;
  submitButton.disabled = false;

  result.textContent = "";
  result.classList.remove("win", "lose");

  previousGuesses.textContent = "";
  remainingAttempts.textContent = maxAttempts;

  restartButton.classList.add("hidden");
}

// 🔒 End Game
function endGame(message, status) {
  result.textContent = message;

  result.classList.remove("win", "lose");
  if (status === "win") result.classList.add("win");
  if (status === "lose") result.classList.add("lose");

  guessField.disabled = true;
  submitButton.disabled = true;

  restartButton.classList.remove("hidden");
}

// 🎯 Game Logic
function submit(e) {
  e.preventDefault();

  const number = Number(guessField.value);

  if (!number || number < 1 || number > 100) {
    result.textContent = "Enter a valid number (1–100)";
    return;
  }

  attempts++;

  previousGuesses.textContent += `${number}, `;
  remainingAttempts.textContent = maxAttempts - attempts;

  // ✅ Win
  if (number === randomNumber) {
    endGame("🎉 You guessed it right!", "win");
    return;
  }

  // ❌ Lose
  if (attempts >= maxAttempts) {
    endGame(`💀 Game Over! Number was ${randomNumber}`, "lose");
    return;
  }

  // 💡 Hint
  result.textContent = number < randomNumber
    ? "⬇️ Too low"
    : "⬆️ Too high";
}

// 🎮 Events
submitButton.addEventListener('click', submit);
restartButton.addEventListener('click', initGame);

// 🔥 Start game
initGame();