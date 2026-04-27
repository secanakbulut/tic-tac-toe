# tic-tac-toe

<p align="center">
  <img src="docs/screenshot.png" width="48%"/>
  <img src="docs/screenshot-2.png" width="48%"/>
</p>

two-player tic tac toe i put together one weekend. X starts, take turns, the winning row gets a green line drawn through it. a tally at the bottom keeps score across rounds.

no AI in this one, you need a friend (or two browser tabs). maybe later.

## what it does

- 3x3 grid, click an empty cell to place your mark
- X always starts, then turns alternate
- detects wins on rows, columns, and both diagonals
- animates a line through the winning three cells
- detects draws when the board fills with no winner
- running tally of X wins, O wins, and draws across rounds
- "new round" button to clear the board, the tally stays

## the 8 lines

i hardcoded the winning lines as index triples instead of looping over rows/cols/diagonals separately. it ends up shorter and easier to read:

```
[0,1,2] [3,4,5] [6,7,8]   rows
[0,3,6] [1,4,7] [2,5,8]   cols
[0,4,8] [2,4,6]           diagonals
```

after each move it just walks those 8 triples and checks if all three cells match.

## run it

no build step, just open the html file.

```
git clone https://github.com/secanakbulut/tic-tac-toe.git
cd tic-tac-toe
open index.html
```

## files

- `index.html`
- `style.css`
- `script.js`

Released under PolyForm Noncommercial 1.0.0, see LICENSE.
