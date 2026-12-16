import Cell from "./Cell.js"

export default class Gameboard {
    constructor() {
        this.size = 10
        this.ships = []
        this.board = this.clearBoard()
    }

    clearBoard() {
        const board = []
        for (let i = 0; i < this.size; i++) {
            board[i] = []
            for (let j = 0; j < this.size; j++) {
                board[i].push(new Cell())
            }
        }
        return board
    }

    placeShip(ship) {
        const cells = ship.getCells()

        const directions = [
            [-1, 1], [-1, 0], [-1, -1],
            [0, 1],           [0, -1],
            [1, 1],  [1, 0],  [1, -1]
        ]

        // check edges
        for (const [cx, cy] of cells) {
            if (cx < 0 || cx >= this.size || cy < 0 || cy >= this.size) return false
        }

        // check other ships
        for (const [cx, cy] of cells) {
            if (this.board[cy][cx].value !== null) return false
        }

        // check near coords
        const own = new Set(cells.map(([x, y]) => `${x}:${y}`))
        for (const [cx, cy] of cells) {
            for (const [dx, dy] of directions) {
                const nx = cx + dx
                const ny = cy + dy
                if (nx < 0 || nx >= this.size || ny < 0 || ny >= this.size) continue
                if (own.has(`${nx}:${ny}`)) continue
                if (this.board[ny][nx].value !== null) return false
            }
        }

        // write
        for (const [cx, cy] of cells) {
            this.board[cy][cx].addShip(ship)
        }
        this.ships.push(ship)
        return true
    }

    receiveAttack(x, y) {
        if (x < 0 || x >= this.size || y < 0 || y >= this.size) return {shotResult: "invalid"}
        const cell = this.board[y][x]

        if (cell.isShot()) return {shotResult: "shot"}

        cell.shot = true

        if (cell.value === null) return {shotResult: "miss"}

        const ship = cell.value
        ship.hit()
        if (ship.isSunk()) return {shotResult: "sunk", ship}
        return {shotResult: "hit", ship}
    }

    allSunk() {
        return this.ships.length > 0 && this.ships.every(ship => ship.isSunk())
    }
}