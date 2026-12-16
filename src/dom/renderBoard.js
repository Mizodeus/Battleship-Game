import createCell from "./createCell.js";

export default function renderBoard(gameboard, grid) {
  grid.innerHTML = "";
  for (let i = 0; i < gameboard.size; i++) {
    for (let j = 0; j < gameboard.size; j++) {
      let cell = createCell(gameboard.board[i][j]);

      cell.dataset.x = j;
      cell.dataset.y = i;

      grid.appendChild(cell);
    }
  }
}
