import "./style.css";

import dom from "./dom/dom.js";
import renderGame from "./dom/renderGame.js";
import Gamecontroller from "./classes/Gamecontroller.js";
import addBoardListeners from "./dom/events.js";

const game = new Gamecontroller()

addBoardListeners(dom.playerTwo__grid, (x, y) => {
    const result = game.attack(x, y);

    if (result.success) {
        renderGame(game, dom);
    }
});

renderGame(game, dom);