import Gameboard from "../classes/Gameboard.js"
import Ship from "../classes/Ship.js"

export default function testBoard() {
    const board = new Gameboard();

    board.placeShip(new Ship(1, 1, "horizontal", 4));
    board.placeShip(new Ship(6, 1, "vertical", 3));
    board.placeShip(new Ship(1, 6, "horizontal", 3));
    board.placeShip(new Ship(7, 5, "vertical", 4));
    board.placeShip(new Ship(4, 8, "horizontal", 2));

    board.receiveAttack(1,1)
    board.receiveAttack(1,2)
    board.receiveAttack(2,1)
    board.receiveAttack(3,1)
    board.receiveAttack(4,1)
    board.receiveAttack(1, 6)

    return board;
}