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

// center of each cell on the 300x300 svg
// cells are 100px wide, so centers are at 50, 150, 250
function cellCenter(i) {
  var col = i % 3;
  var row = Math.floor(i / 3);
  return { x: col * 100 + 50, y: row * 100 + 50 };
}

var board = ["", "", "", "", "", "", "", "", ""];
var turn = "X";
var locked = false;

var xWins = 0;
var oWins = 0;
var draws = 0;

var cells = document.querySelectorAll(".cell");
var statusEl = document.getElementById("status");
var resetBtn = document.getElementById("resetBtn");
var winlineEl = document.getElementById("winline");
var winSeg = document.getElementById("winsegment");

var xWinsEl = document.getElementById("xWins");
var oWinsEl = document.getElementById("oWins");
var drawsEl = document.getElementById("draws");

cells.forEach(function(c) {
  c.addEventListener("click", function() {
    if (locked) return;
    var i = parseInt(c.getAttribute("data-i"), 10);
    if (board[i] !== "") return;

    board[i] = turn;
    c.innerText = turn;
    c.classList.add("taken");
    c.classList.add(turn === "X" ? "x" : "o");

    var winLine = findWin();
    if (winLine) {
      locked = true;
      drawWinLine(winLine);
      if (turn === "X") {
        xWins = xWins + 1;
        statusEl.innerText = "X wins";
      } else {
        oWins = oWins + 1;
        statusEl.innerText = "O wins";
      }
      updateTally();
      return;
    }

    if (isFull()) {
      locked = true;
      draws = draws + 1;
      statusEl.innerText = "draw";
      updateTally();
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
    c.classList.remove("taken", "x", "o");
  });
  winlineEl.classList.remove("show");
  winSeg.setAttribute("x1", 0);
  winSeg.setAttribute("y1", 0);
  winSeg.setAttribute("x2", 0);
  winSeg.setAttribute("y2", 0);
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

function isFull() {
  for (var i = 0; i < 9; i++) {
    if (board[i] === "") return false;
  }
  return true;
}

function drawWinLine(line) {
  var p1 = cellCenter(line[0]);
  var p2 = cellCenter(line[2]);
  winSeg.setAttribute("x1", p1.x);
  winSeg.setAttribute("y1", p1.y);
  winSeg.setAttribute("x2", p2.x);
  winSeg.setAttribute("y2", p2.y);
  // force reflow so the animation runs every round
  void winlineEl.getBoundingClientRect();
  winlineEl.classList.add("show");
}

function updateTally() {
  xWinsEl.innerText = xWins;
  oWinsEl.innerText = oWins;
  drawsEl.innerText = draws;
}
