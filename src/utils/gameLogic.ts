import type { CellValue, Player } from '../types'

export const winningLines: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export const createEmptyBoard = (): CellValue[] => Array<CellValue>(9).fill('')

export const findWinner = (board: CellValue[]): Player | null => {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a] as Player
    }
  }
  return null
}

export const findWinningLine = (board: CellValue[]): number[] | null => {
  for (const line of winningLines) {
    const [a, b, c] = line
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return line
    }
  }
  return null
}

export const isDraw = (board: CellValue[]) => board.every((cell) => cell !== '')
