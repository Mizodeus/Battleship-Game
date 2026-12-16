export default function getCellState(cell) {
  if (cell.value === null && cell.isShot()) {
    return "miss";
  } else if (cell.value !== null && cell.value.isSunk()) {
    return "sunk";
  } else if (cell.value !== null && cell.isShot()) {
    return "shot";
  } else if (cell.value !== null && !cell.isShot()) {
    return "ship";
  }
  return "empty";
}
