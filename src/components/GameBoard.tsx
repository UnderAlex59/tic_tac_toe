import type { CellValue } from '../types'

type GameBoardProps = {
  board: CellValue[]
  winningLine: number[] | null
  onCellClick: (index: number) => void
}

const GameBoard = ({ board, winningLine, onCellClick }: GameBoardProps) => (
  <div className="board" role="grid" aria-label="Игровое поле 3 на 3">
    {board.map((cell, index) => {
      const isWinning = winningLine?.includes(index)

      return (
        <button
          key={index}
          className={`cell ${cell ? 'cell--filled' : ''} ${cell === 'X' ? 'cell--x' : ''} ${
            cell === 'O' ? 'cell--o' : ''
          } ${isWinning ? 'cell--win' : ''}`}
          onClick={() => onCellClick(index)}
          aria-label={`Клетка ${index + 1}`}
        >
          {cell}
        </button>
      )
    })}
  </div>
)

export default GameBoard
