import Cell from '../classes/Cell.js'
import Ship from '../classes/Ship.js'

describe('Cell', () => {
    let cell

    beforeEach(() => {
        cell = new Cell()
    })

    test('initializes with empty value and no shot', () => {
        expect(cell.value).toBeNull()
        expect(cell.shot).toBe(false)
    })

    test('addShip assigns a ship to the cell', () => {
        const ship = new Ship(0, 0, 'horizontal', 3)

        cell.addShip(ship)

        expect(cell.value).toBe(ship)
    })

    test('isShot returns false before attack', () => {
        expect(cell.isShot()).toBe(false)
    })

    test('isShot returns true after attack', () => {
        cell.shot = true

        expect(cell.isShot()).toBe(true)
    })
})