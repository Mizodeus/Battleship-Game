export default function getCellState(cell, hide) {
  if (cell.value === null && cell.isShot()) {
    return "miss";
  } else if (cell.value !== null && cell.value.isSunk()) {
    return "sunk";
  } else if (cell.value !== null && cell.isShot()) {
    return "shot";
  } else if (cell.value !== null && !cell.isShot() && !hide) {
    return "ship";
  }
  return "empty";
}
