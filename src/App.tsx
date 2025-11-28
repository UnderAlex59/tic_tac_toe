import { useMemo, useState } from 'react'
import './App.css'
import GameBoard from './components/GameBoard'
import RulesModal from './components/RulesModal'
import WinnerModal from './components/WinnerModal'
import type { CellValue, Player } from './types'
import { createEmptyBoard, findWinner, findWinningLine, isDraw } from './utils/gameLogic'

function App() {
  const [view, setView] = useState<'menu' | 'game'>('menu')
  const [board, setBoard] = useState<CellValue[]>(createEmptyBoard())
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X')
  const [winner, setWinner] = useState<Player | 'draw' | null>(null)
  const [showRules, setShowRules] = useState(false)

  const winningLine = useMemo(
    () => (winner && winner !== 'draw' ? findWinningLine(board) : null),
    [board, winner],
  )

  const statusMessage = useMemo(() => {
    if (winner === 'draw') return 'Ничья — поле заполнено'
    if (winner) return `Победа: ${winner}`
    return `Ход игрока ${currentPlayer}`
  }, [currentPlayer, winner])

  const helperMessage = winner
    ? 'Можно начать новую партию, чтобы попробовать другую стратегию.'
    : 'Нажмите на пустую клетку, чтобы поставить свой символ.'

  const resetBoard = () => {
    setBoard(createEmptyBoard())
    setCurrentPlayer('X')
    setWinner(null)
  }

  const handleStart = () => {
    resetBoard()
    setView('game')
  }

  const handleCellClick = (index: number) => {
    if (winner || board[index]) return

    setBoard((prevBoard) => {
      if (prevBoard[index]) return prevBoard

      const updatedBoard = [...prevBoard]
      updatedBoard[index] = currentPlayer

      const currentWinner = findWinner(updatedBoard)
      if (currentWinner) {
        setWinner(currentWinner)
      } else if (isDraw(updatedBoard)) {
        setWinner('draw')
      } else {
        setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
      }

      return updatedBoard
    })
  }

  const exitToMenu = () => {
    resetBoard()
    setView('menu')
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero__text">
          <p className="pill">Мини-игра на перемене</p>
          <h1>Крестики-нолики</h1>
          <p className="muted">
            Небольшая практика React и TypeScript. Ходы делаются по очереди, кто первым соберет
            линию из трех символов — победил. Если поле заполнится, будет ничья.
          </p>
          <div className="hero__actions">
            <button className="primary-button" onClick={handleStart}>
              Начать игру
            </button>
            <button className="ghost-button" onClick={() => setShowRules(true)}>
              Правила
            </button>
          </div>
        </div>
        <div className="hero__card">
          <div className="hero-board" aria-hidden="true">
            {['X', '', 'O', '', 'X', '', 'O', '', ''].map((cell, idx) => (
              <span
                key={idx}
                className={`hero-cell ${cell === 'X' ? 'hero-cell--x' : ''} ${
                  cell === 'O' ? 'hero-cell--o' : ''
                }`}
              >
                {cell}
              </span>
            ))}
          </div>
          <p className="muted small">Подсказка: X ходит первым, O отвечает на следующий ход.</p>
        </div>
      </header>

      {view === 'menu' ? (
        <section className="menu-grid">
          <div className="card">
            <h2>Зачем эта страница</h2>
            <p className="muted">
              Простая игра, чтобы разобраться с состояниями, пропсами и хуками. Здесь есть старт,
              сброс и всплывающие окна с подсказками.
            </p>
            <ul className="feature-list">
              <li>Отдельные компоненты доски и модальных окон, чтобы код было легче читать.</li>
              <li>Чистая типизация игроков и клеток, чтобы не запутаться в состояниях.</li>
              <li>Подсказки на русском помогают следить за ходом партии.</li>
            </ul>
            <div className="card__actions">
              <button className="primary-button" onClick={handleStart}>
                Запустить партию
              </button>
              <button className="ghost-button" onClick={() => setShowRules(true)}>
                Прочитать правила
              </button>
            </div>
          </div>
          <div className="card secondary">
            <h3>Кто ходит первым?</h3>
            <p className="muted">
              По умолчанию первым ходит X, потом игроки чередуются. Можно договориться и поменяться
              местами в начале партии.
            </p>
            <div className="badge-grid">
              <div className="badge-card">
                <span className="pill pill--x">X</span>
                <p>Стартует игру и ставит крестики.</p>
              </div>
              <div className="badge-card">
                <span className="pill pill--o">O</span>
                <p>Ходит вторым и старается закрыть линии соперника.</p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="game-card">
          <div className="game-header">
            <div>
              <p className="muted small">Текущая партия</p>
              <h2>{statusMessage}</h2>
              <p className="muted">{helperMessage}</p>
            </div>
            <div className="game-header__actions">
              <button className="ghost-button" onClick={exitToMenu}>
                В меню
              </button>
              <button className="primary-button" onClick={resetBoard}>
                Очистить поле
              </button>
            </div>
          </div>

          <div className="players">
            <span className={`pill pill--x ${currentPlayer === 'X' && !winner ? 'pill--active' : ''}`}>
              Игрок X
            </span>
            <span className={`pill pill--o ${currentPlayer === 'O' && !winner ? 'pill--active' : ''}`}>
              Игрок O
            </span>
          </div>

          <GameBoard board={board} winningLine={winningLine} onCellClick={handleCellClick} />
        </section>
      )}

      <RulesModal open={showRules} onClose={() => setShowRules(false)} />
      <WinnerModal winner={winner && winner !== 'draw' ? winner : null} onRestart={resetBoard} />
    </div>
  )
}

export default App
