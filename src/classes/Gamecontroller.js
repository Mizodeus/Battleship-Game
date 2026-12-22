import Player from "./Player.js";

export default class Gamecontroller {
  constructor() {
    this.playerOne = new Player("Player One");
    this.playerTwo = new Player("Player Two");
    this.players = [this.playerOne, this.playerTwo];
    this.activePlayer = this.players[0];
    this.gameOver = false;
  }
  getCurrentPlayer() {
    return this.activePlayer;
  }
  getOpponent() {
    return this.activePlayer === this.players[0]
      ? this.players[1]
      : this.players[0];
  }

  switchTurn() {
    this.activePlayer =
      this.activePlayer === this.players[0] ? this.players[1] : this.players[0];
  }

  attack(x, y) {
    if (this.gameOver) return { success: false, status: "gameover" };
    const opponent = this.getOpponent();
    const attack = opponent.board.receiveAttack(x, y);

    if (attack.shotResult === "shot" || attack.shotResult === "invalid")
      return { success: false, status: attack.shotResult };

    if (opponent.board.allSunk()) {
      this.gameOver = true;
      return { success: true, ship: attack.ship, gameOver: true };
    }

    if (attack.shotResult === "miss") {
      this.switchTurn();
      return { success: true, status: attack.shotResult };
    }

    return { success: true, ship: attack.ship, status: attack.shotResult };
  }
  getGameboards() {
    return { playerOne: this.playerOne.board, playerTwo: this.playerTwo.board };
  }
}
