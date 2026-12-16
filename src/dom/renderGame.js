import renderBoard from "./renderBoard.js";

export default function renderGame(game, grid) {
  renderBoard(game.playerOne, grid.playerOne);
  renderBoard(game.playerTwo, grid.playerTwo);
}
