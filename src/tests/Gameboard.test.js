import Gameboard from '../classes/Gameboard.js'
import Ship from '../classes/Ship.js'

describe('Gameboard', () => {
    let board

    beforeEach(() => {
        board = new Gameboard()
    })

    test('initializes a 10x10 board', () => {
        expect(board.board).toHaveLength(10)

        board.board.forEach(row => {
            expect(row).toHaveLength(10)
        })
    })

    test('initializes with no ships', () => {
        expect(board.ships).toHaveLength(0)
    })

    describe('placeShip', () => {
        test('places a horizontal ship', () => {
            const ship = new Ship(0, 0, 'horizontal', 3)

            expect(board.placeShip(ship)).toBe(true)
            expect(board.board[0][0].value).toBe(ship)
            expect(board.board[0][1].value).toBe(ship)
            expect(board.board[0][2].value).toBe(ship)
        })

        test('places a vertical ship', () => {
            const ship = new Ship(2, 3, 'vertical', 3)

            expect(board.placeShip(ship)).toBe(true)
            expect(board.board[3][2].value).toBe(ship)
            expect(board.board[4][2].value).toBe(ship)
            expect(board.board[5][2].value).toBe(ship)
        })

        test('adds placed ship to ships array', () => {
            const ship = new Ship(0, 0, 'horizontal', 3)

            board.placeShip(ship)

            expect(board.ships).toContain(ship)
        })

        test('rejects ship outside board boundaries', () => {
            const ship = new Ship(8, 0, 'horizontal', 3)

            expect(board.placeShip(ship)).toBe(false)
            expect(board.ships).toHaveLength(0)
        })

        test('rejects overlapping ships', () => {
            const firstShip = new Ship(0, 0, 'horizontal', 3)
            const secondShip = new Ship(1, 0, 'horizontal', 3)

            board.placeShip(firstShip)

            expect(board.placeShip(secondShip)).toBe(false)
        })

        test('rejects adjacent ships', () => {
            const firstShip = new Ship(0, 0, 'horizontal', 3)
            const secondShip = new Ship(0, 1, 'horizontal', 3)

            board.placeShip(firstShip)

            expect(board.placeShip(secondShip)).toBe(false)
        })

        test('allows ships with one empty cell between them', () => {
            const firstShip = new Ship(0, 0, 'horizontal', 3)
            const secondShip = new Ship(0, 2, 'horizontal', 3)

            board.placeShip(firstShip)

            expect(board.placeShip(secondShip)).toBe(true)
        })
    })

    describe('receiveAttack', () => {
        test('returns miss when attacking an empty cell', () => {
            expect(board.receiveAttack(0, 0)).toEqual({
                shotResult: 'miss'
            })
        })

        test('returns hit when attacking a ship', () => {
            const ship = new Ship(0, 0, 'horizontal', 3)
            board.placeShip(ship)

            expect(board.receiveAttack(0, 0)).toEqual({
                shotResult: 'hit',
                ship
            })
        })

        test('increases ship hits after successful attack', () => {
            const ship = new Ship(0, 0, 'horizontal', 3)
            board.placeShip(ship)

            board.receiveAttack(0, 0)

            expect(ship.hits).toBe(1)
        })

        test('returns sunk when ship receives enough hits', () => {
            const ship = new Ship(0, 0, 'horizontal', 2)
            board.placeShip(ship)

            board.receiveAttack(0, 0)
            const result = board.receiveAttack(1, 0)

            expect(result).toEqual({
                shotResult: 'sunk',
                ship
            })
        })

        test('rejects repeated attacks', () => {
            board.receiveAttack(0, 0)

            expect(board.receiveAttack(0, 0)).toEqual({
                shotResult: 'shot'
            })
        })

        test('rejects attacks outside board boundaries', () => {
            expect(board.receiveAttack(-1, 0)).toEqual({
                shotResult: 'invalid'
            })

            expect(board.receiveAttack(10, 0)).toEqual({
                shotResult: 'invalid'
            })
        })
    })

    describe('allSunk', () => {
        test('returns false when there are no ships', () => {
            expect(board.allSunk()).toBe(false)
        })

        test('returns false when at least one ship is not sunk', () => {
            const ship = new Ship(0, 0, 'horizontal', 2)
            board.placeShip(ship)

            expect(board.allSunk()).toBe(false)
        })

        test('returns true when all ships are sunk', () => {
            const ship = new Ship(0, 0, 'horizontal', 2)
            board.placeShip(ship)

            ship.hit()
            ship.hit()

            expect(board.allSunk()).toBe(true)
        })
    })
})