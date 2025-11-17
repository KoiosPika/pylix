// 6x6 Sudoku (numbers 1–6) with 2x3 blocks

const SIZE = 6;

// Full valid solution
const solutionGrid = [
  [1, 2, 3, 4, 5, 6],
  [4, 5, 6, 1, 2, 3],
  [2, 3, 4, 5, 6, 1],
  [5, 6, 1, 2, 3, 4],
  [3, 4, 5, 6, 1, 2],
  [6, 1, 2, 3, 4, 5],
];

// Puzzle (0 = empty)
const puzzleGrid = [
  [1, 0, 0, 4, 0, 6],
  [0, 5, 6, 0, 2, 0],
  [2, 0, 4, 0, 6, 1],
  [5, 6, 0, 2, 0, 4],
  [0, 4, 5, 6, 0, 2],
  [6, 1, 0, 0, 4, 0],
];

let cellInputs = []; // 2D array of <input> elements

document.addEventListener("DOMContentLoaded", () => {
  const gridElement = document.getElementById("sudoku-grid");
  const checkBtn = document.getElementById("check-btn");
  const clearBtn = document.getElementById("clear-btn");
  const resetBtn = document.getElementById("reset-btn");

  renderGrid(gridElement);

  checkBtn.addEventListener("click", handleCheck);
  clearBtn.addEventListener("click", clearErrors);
  resetBtn.addEventListener("click", resetPuzzle);
});

function renderGrid(gridElement) {
  gridElement.innerHTML = "";
  cellInputs = [];

  for (let r = 0; r < SIZE; r++) {
    const row = document.createElement("tr");
    const rowInputs = [];

    for (let c = 0; c < SIZE; c++) {
      const cell = document.createElement("td");
      const input = document.createElement("input");
      input.setAttribute("maxlength", "1");
      input.dataset.row = r.toString();
      input.dataset.col = c.toString();

      const value = puzzleGrid[r][c];

      if (value !== 0) {
        input.value = value;
        input.classList.add("fixed");
        input.readOnly = true;
      } else {
        input.addEventListener("input", handleInput);
      }

      cell.appendChild(input);
      row.appendChild(cell);
      rowInputs.push(input);
    }

    gridElement.appendChild(row);
    cellInputs.push(rowInputs);
  }
}

function handleInput(e) {
  const input = e.target;
  const val = input.value.trim();

  // Only allow digits 1–6
  if (!/^[1-6]$/.test(val)) {
    input.value = "";
  }
  // Remove previous feedback color if user is editing
  input.classList.remove("correct", "incorrect");
  showMessage("");
}

function handleCheck() {
  let allFilled = true;
  let allCorrect = true;

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const input = cellInputs[r][c];

      // Skip fixed cells; they are always correct
      if (input.classList.contains("fixed")) continue;

      const val = input.value.trim();
      if (val === "") {
        allFilled = false;
        input.classList.remove("correct", "incorrect");
        continue;
      }

      const num = parseInt(val, 10);
      if (num === solutionGrid[r][c]) {
        input.classList.add("correct");
        input.classList.remove("incorrect");
      } else {
        input.classList.add("incorrect");
        input.classList.remove("correct");
        allCorrect = false;
      }
    }
  }

  if (!allFilled) {
    showMessage("Some cells are still empty.", "warn");
  } else if (allCorrect) {
    showMessage("🎉 Great job! You solved the puzzle!", "success");
  } else {
    showMessage("There are some mistakes. Red cells are incorrect.", "error");
  }
}

function clearErrors() {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const input = cellInputs[r][c];
      if (input.classList.contains("incorrect")) {
        input.value = "";
      }
      input.classList.remove("incorrect", "correct");
    }
  }
  showMessage("");
}

function resetPuzzle() {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const input = cellInputs[r][c];
      const initialVal = puzzleGrid[r][c];

      if (initialVal !== 0) {
        input.value = initialVal;
        input.classList.add("fixed");
        input.readOnly = true;
      } else {
        input.value = "";
        input.readOnly = false;
        input.classList.remove("fixed");
      }
      input.classList.remove("incorrect", "correct");
    }
  }
  showMessage("");
}

function showMessage(text, type = "") {
  const msg = document.getElementById("message");
  msg.textContent = text;

  // Simple color feedback
  if (type === "success") {
    msg.style.color = "#16a34a";
  } else if (type === "error") {
    msg.style.color = "#dc2626";
  } else if (type === "warn") {
    msg.style.color = "#ca8a04";
  } else {
    msg.style.color = "#111827";
  }
}