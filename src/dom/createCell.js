import getCellState from "./getCellState.js";

export default function createCell(cell, hide) {
  let div = document.createElement("div");
  div.className = "cell";

  let current = getCellState(cell, hide);
  div.classList.add(`cell--${current}`);

  return div;
}
