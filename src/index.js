import "./style.css";

import dom from "./dom/dom.js";
import renderGame from "./dom/renderGame.js";
import Gamecontroller from "./classes/Gamecontroller.js";

const game = new Gamecontroller()

renderGame(game.getGameboards(), {
    playerOne: dom.playerOne__grid,
    playerTwo: dom.playerTwo__grid
})