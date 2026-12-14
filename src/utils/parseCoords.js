export default function parseCoords(input) {
    if (typeof input !== 'string') return null

    const s = input.trim().toUpperCase()
    if (s.length < 2 || s.length > 3) return null

    const x = "ABCDEFGHIJ".indexOf(s[0])
    if (x === -1) return null

    const n = Number(s.slice(1))
    if (Number.isNaN(n) || !Number.isInteger(n) || n < 1 || n > 10) return null

    return { x, y: n - 1 }
}