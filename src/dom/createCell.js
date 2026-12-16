import getCellState from "./getCellState.js";

export default function createCell(cell) {
  let div = document.createElement("div");
  div.className = "cell";

  let current = getCellState(cell);
  div.classList.add(`cell--${current}`);

  return div;
}
