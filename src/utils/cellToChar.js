export default function cellToChar(cell, hideShips) {
    if (cell.isShot()) {
        if (cell.value === null) return 'o'
        if (cell.value.isSunk()) return '#'
        else return 'X'
    } else {
        if (cell.value !== null && !hideShips) return 'S'
        return '~'
    }
}