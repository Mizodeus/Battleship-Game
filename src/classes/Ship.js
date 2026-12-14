export default class Ship {
    constructor(startX, startY, orientation, length) {
        this.startX = startX
        this.startY = startY
        this.orientation = orientation
        this.length = length
        this.hits = 0
    }
    hit() { this.hits++ }
    isSunk() { return this.hits >= this.length }
    getCells() {
        const cells = []
        for (let i = 0; i < this.length; i++) {
            if (this.orientation === "horizontal") {
                cells.push([this.startX + i, this.startY])
            } else {
                cells.push([this.startX, this.startY + i])
            }
        }
        return cells
    }
}