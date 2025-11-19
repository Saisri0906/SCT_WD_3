const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let gameState = Array(9).fill("");
let currentPlayer = "X";
let isGameActive = true;

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function initBoard() {
  boardEl.innerHTML = "";

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleClick);
    boardEl.appendChild(cell);
  }
}

function handleClick(e) {
  const index = e.target.dataset.index;

  if (!isGameActive || gameState[index] !== "") return;

  gameState[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  const winner = checkWinner();
  if (winner) {
    statusEl.textContent = `Player ${winner} Wins!`;
    isGameActive = false;
    highlightWinner(winner);
    return;
  }

  if (gameState.every(cell => cell !== "")) {
    statusEl.textContent = "It's a Draw!";
    isGameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus();
}

function updateStatus() {
  statusEl.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
  for (let combo of winningCombos) {
    const [a, b, c] = combo;

    if (
      gameState[a] !== "" &&
      gameState[a] === gameState[b] &&
      gameState[a] === gameState[c]
    ) {
      return gameState[a];
    }
  }
  return null;
}

function highlightWinner(player) {
  winningCombos.forEach(combo => {
    const [a, b, c] = combo;

    if (
      gameState[a] === player &&
      gameState[b] === player &&
      gameState[c] === player
    ) {
      document.querySelector(`[data-index="${a}"]`).classList.add("win");
      document.querySelector(`[data-index="${b}"]`).classList.add("win");
      document.querySelector(`[data-index="${c}"]`).classList.add("win");
    }
  });
}

restartBtn.addEventListener("click", () => {
  gameState = Array(9).fill("");
  currentPlayer = "X";
  isGameActive = true;
  initBoard();
  updateStatus();
});

initBoard();
