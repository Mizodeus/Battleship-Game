import cellToChar from '../utils/cellToChar.js'
import render from '../utils/render.js'
import parseCoords from '../utils/parseCoords.js'
import Cell from '../classes/Cell.js'
import Ship from '../classes/Ship.js'
import Gameboard from '../classes/Gameboard.js'

describe('cellToChar', () => {
    test('returns ~ for an empty unshot cell', () => {
        const cell = new Cell()

        expect(cellToChar(cell, true)).toBe('~')
    })

    test('returns S for a hidden ship when ships are visible', () => {
        const cell = new Cell()
        cell.addShip(new Ship(0, 0, 'horizontal', 2))

        expect(cellToChar(cell, false)).toBe('S')
    })

    test('returns ~ for an unshot ship when ships are hidden', () => {
        const cell = new Cell()
        cell.addShip(new Ship(0, 0, 'horizontal', 2))

        expect(cellToChar(cell, true)).toBe('~')
    })

    test('returns o for a missed shot', () => {
        const cell = new Cell()
        cell.shot = true

        expect(cellToChar(cell, true)).toBe('o')
    })

    test('returns X for a hit ship', () => {
        const cell = new Cell()
        const ship = new Ship(0, 0, 'horizontal', 2)
        cell.addShip(ship)
        cell.shot = true

        expect(cellToChar(cell, true)).toBe('X')
    })

    test('returns # for a sunk ship', () => {
        const cell = new Cell()
        const ship = new Ship(0, 0, 'horizontal', 1)
        ship.hit()
        cell.addShip(ship)
        cell.shot = true

        expect(cellToChar(cell, true)).toBe('#')
    })
})

describe('render', () => {
    test('returns a board with 10 rows and a header', () => {
        const board = new Gameboard()
        const output = render(board, true)
        const lines = output.split('\n')

        expect(lines).toHaveLength(11)
        expect(lines[0]).toBe('  | A B C D E F G H I J')
    })

    test('includes row numbers', () => {
        const board = new Gameboard()
        const output = render(board, true)

        expect(output).toContain('1 |')
        expect(output).toContain('10 |')
    })
})

describe('parseCoords', () => {
    test('parses valid coordinates', () => {
        expect(parseCoords('A1')).toEqual({ x: 0, y: 0 })
        expect(parseCoords('J10')).toEqual({ x: 9, y: 9 })
        expect(parseCoords('E5')).toEqual({ x: 4, y: 4 })
    })

    test('accepts lowercase input', () => {
        expect(parseCoords('a1')).toEqual({ x: 0, y: 0 })
    })

    test('accepts surrounding whitespace', () => {
        expect(parseCoords(' A1 ')).toEqual({ x: 0, y: 0 })
    })

    test('rejects invalid letters', () => {
        expect(parseCoords('K1')).toBeNull()
        expect(parseCoords('Z5')).toBeNull()
    })

    test('rejects invalid numbers', () => {
        expect(parseCoords('A0')).toBeNull()
        expect(parseCoords('A11')).toBeNull()
    })

    test('rejects malformed input', () => {
        expect(parseCoords('')).toBeNull()
        expect(parseCoords('A')).toBeNull()
        expect(parseCoords('123')).toBeNull()
        expect(parseCoords('A1B')).toBeNull()
        expect(parseCoords(123)).toBeNull()
        expect(parseCoords(null)).toBeNull()
    })
})