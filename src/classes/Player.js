import Gameboard from "./Gameboard.js"

export default class Player{
    constructor(name) {
        this.name = name
        this.board = new Gameboard()
    }
}