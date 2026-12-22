export default function addBoardListeners(grid, onCellClick) {
    grid.addEventListener("click", (event) => {
        const cell = event.target.closest(".cell")

        if (!cell || !grid.contains(cell)) return;

        const x = Number(cell.dataset.x)
        const y = Number(cell.dataset.y)

        onCellClick(x, y)
    })
}