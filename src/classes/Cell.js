export default class Cell {
    constructor() {
        this.value = null
        this.shot = false
    }
    addShip(ship) {
        this.value = ship
    }
    isShot() {
        return this.shot
    }
}