let currentPage = 0;
const totalPages = 8;

function nextPage() {
  if (currentPage < totalPages) {
    document.getElementById(`page${currentPage}`).classList.remove("active");
    currentPage++;
    document.getElementById(`page${currentPage}`).classList.add("active");
  }
}

/* =========================
   ROMPECABEZAS RESPONSIVE
========================= */

const size = 3;
const container = document.getElementById("puzzle-container");
let firstSelected = null;

// Crear piezas
function createPuzzle() {
  container.innerHTML = "";

  for (let i = 0; i < size * size; i++) {
    const piece = document.createElement("div");
    piece.classList.add("piece");
    piece.dataset.index = i;

    const x = i % size;
    const y = Math.floor(i / size);

    piece.style.backgroundPosition = `${(x / (size - 1)) * 100}% ${(y / (size - 1)) * 100}%`;

    container.appendChild(piece);
  }

  shufflePieces();
  addEvents();
}

function shufflePieces() {
  const pieces = Array.from(container.children);
  pieces.sort(() => Math.random() - 0.5);
  pieces.forEach(p => container.appendChild(p));
}

function addEvents() {
  const pieces = container.querySelectorAll(".piece");

  pieces.forEach(piece => {
    // CLICK (PC)
    piece.addEventListener("click", () => selectPiece(piece));

    // TOUCH (Móvil)
    piece.addEventListener("touchstart", (e) => {
      e.preventDefault();
      selectPiece(piece);
    });
  });
}

function selectPiece(piece) {
  if (!firstSelected) {
    firstSelected = piece;
    piece.style.outline = "3px solid #ff4d6d";
  } else {
    swapPieces(firstSelected, piece);
    firstSelected.style.outline = "none";
    firstSelected = null;
    checkWin();
  }
}

function swapPieces(a, b) {
  const temp = document.createElement("div");
  container.insertBefore(temp, a);
  container.insertBefore(a, b);
  container.insertBefore(b, temp);
  container.removeChild(temp);
}

function checkWin() {
  const pieces = Array.from(container.children);
  const win = pieces.every((piece, index) => piece.dataset.index == index);

  if (win) {
    const message = document.getElementById("message");
    message.style.display = "flex";
  }
}

// Inicializar
createPuzzle();

function continueAfterWin() {
  document.getElementById("message").style.display = "none";
  nextPage();
}