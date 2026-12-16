import cellToChar from "./cellToChar.js"

export default function render(gameboard, hideShips) {
    const header = '  | A B C D E F G H I J'
    const lines = [header]
    for (let y = 0; y < gameboard.size; y++) {
        let row = `${y + 1} |`
        for (let x = 0; x < gameboard.size; x++) {
            row += cellToChar(gameboard.board[y][x], hideShips) + ' '
        }
        lines.push(row)
    }
    return lines.join('\n')
}