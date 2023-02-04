// the 8 winning lines as index triples
var LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

var board = ["", "", "", "", "", "", "", "", ""];
var turn = "X";
var locked = false;

var cells = document.querySelectorAll(".cell");
var statusEl = document.getElementById("status");
var resetBtn = document.getElementById("resetBtn");

cells.forEach(function(c) {
  c.addEventListener("click", function() {
    if (locked) return;
    var i = parseInt(c.getAttribute("data-i"), 10);
    if (board[i] !== "") return;

    board[i] = turn;
    c.innerText = turn;
    c.classList.add("taken");

    var winLine = findWin();
    if (winLine) {
      locked = true;
      statusEl.innerText = turn + " wins";
      return;
    }

    turn = (turn === "X") ? "O" : "X";
    statusEl.innerText = turn + " to move";
  });
});

resetBtn.addEventListener("click", function() {
  board = ["", "", "", "", "", "", "", "", ""];
  turn = "X";
  locked = false;
  cells.forEach(function(c) {
    c.innerText = "";
    c.classList.remove("taken");
  });
  statusEl.innerText = "X to move";
});

function findWin() {
  for (var k = 0; k < LINES.length; k++) {
    var a = LINES[k][0];
    var b = LINES[k][1];
    var c = LINES[k][2];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return LINES[k];
    }
  }
  return null;
}
