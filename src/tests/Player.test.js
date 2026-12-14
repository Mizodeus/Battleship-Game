import Player from '../classes/Player.js'
import Gameboard from '../classes/Gameboard.js'

describe('Player', () => {
    test('initializes with a Gameboard', () => {
        const player = new Player()

        expect(player.board).toBeInstanceOf(Gameboard)
    })

    test('creates an independent Gameboard for each player', () => {
        const playerOne = new Player()
        const playerTwo = new Player()

        expect(playerOne.board).not.toBe(playerTwo.board)
    })
})