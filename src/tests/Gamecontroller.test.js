import Gamecontroller from '../classes/Gamecontroller.js'
import Ship from '../classes/Ship.js'

describe('Gamecontroller', () => {
    let game

    beforeEach(() => {
        game = new Gamecontroller()
    })

    test('initializes two players', () => {
        expect(game.players).toHaveLength(2)
        expect(game.playerOne).toBe(game.players[0])
        expect(game.playerTwo).toBe(game.players[1])
    })

    test('first player starts the game', () => {
        expect(game.getCurrentPlayer()).toBe(game.playerOne)
    })

    test('returns opponent of active player', () => {
        expect(game.getOpponent()).toBe(game.playerTwo)
    })

    test('switches active player', () => {
        game.switchTurn()

        expect(game.getCurrentPlayer()).toBe(game.playerTwo)
    })

    test('miss switches turn', () => {
        const result = game.attack(0, 0)

        expect(result).toEqual({
            success: true,
            status: 'miss'
        })

        expect(game.getCurrentPlayer()).toBe(game.playerTwo)
    })

    test('hit does not switch turn', () => {
        const ship = new Ship(0, 0, 'horizontal', 2)
        game.playerTwo.board.placeShip(ship)

        const result = game.attack(0, 0)

        expect(result.status).toBe('hit')
        expect(game.getCurrentPlayer()).toBe(game.playerOne)
    })

    test('repeated attack does not switch turn', () => {
        const game = new Gamecontroller()

        game.attack(0, 0)
        game.attack(0, 1)

        const result = game.attack(0, 0)

        expect(result).toEqual({
            success: false,
            status: 'shot'
        })

        expect(game.getCurrentPlayer()).toBe(game.playerOne)
    })

    test('invalid attack does not switch turn', () => {
        const result = game.attack(-1, 0)

        expect(result).toEqual({
            success: false,
            status: 'invalid'
        })

        expect(game.getCurrentPlayer()).toBe(game.playerOne)
    })

    test('ends game when all opponent ships are sunk', () => {
        const ship = new Ship(0, 0, 'horizontal', 1)
        game.playerTwo.board.placeShip(ship)

        const result = game.attack(0, 0)

        expect(result.gameOver).toBe(true)
        expect(game.gameOver).toBe(true)
    })

    test('does not allow attacks after game over', () => {
        const ship = new Ship(0, 0, 'horizontal', 1)
        game.playerTwo.board.placeShip(ship)

        game.attack(0, 0)

        expect(game.attack(1, 1)).toEqual({
            success: false,
            status: 'gameover'
        })
    })
})