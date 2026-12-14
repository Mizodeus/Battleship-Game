import Ship from '../classes/Ship.js'

describe('Ship', () => {
    let ship

    beforeEach(() => {
        ship = new Ship(2, 3, 'horizontal', 3)
    })

    test('initializes with correct properties', () => {
        expect(ship.startX).toBe(2)
        expect(ship.startY).toBe(3)
        expect(ship.orientation).toBe('horizontal')
        expect(ship.length).toBe(3)
        expect(ship.hits).toBe(0)
    })

    test('hit increases hits by 1', () => {
        ship.hit()
        expect(ship.hits).toBe(1)
    })

    test('is not sunk before receiving enough hits', () => {
        ship.hit()
        ship.hit()
        expect(ship.isSunk()).toBe(false)
    })

    test('is sunk after receiving enough hits', () => {
        ship.hit()
        ship.hit()
        ship.hit()
        expect(ship.isSunk()).toBe(true)
    })

    test('returns horizontal coordinates', () => {
        expect(ship.getCells()).toEqual([
            [2, 3],
            [3, 3],
            [4, 3]
        ])
    })

    test('returns vertical coordinates', () => {
        const verticalShip = new Ship(2, 3, 'vertical', 3)

        expect(verticalShip.getCells()).toEqual([
            [2, 3],
            [2, 4],
            [2, 5]
        ])
    })
})