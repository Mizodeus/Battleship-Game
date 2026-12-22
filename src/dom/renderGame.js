import renderBoard from "./renderBoard.js";
import renderMessage from "./renderMessage.js";

export default function renderGame(game, dom) {
    const playerOne = game.playerOne;
    const playerTwo = game.playerTwo;
    const currentPlayer = game.getCurrentPlayer();

    renderBoard(
        playerOne.board,
        dom.playerOne__grid,
        true
    );

    renderBoard(
        playerTwo.board,
        dom.playerTwo__grid,
        currentPlayer === playerOne
    );

    const playerOneName = currentPlayer === playerOne
        ? "Player One — your turn"
        : "Player One";

    const playerTwoName = currentPlayer === playerTwo
        ? "Player Two — your turn"
        : "Player Two";

    renderMessage(playerOneName, dom.playerOne__name);
    renderMessage(playerTwoName, dom.playerTwo__name);
}