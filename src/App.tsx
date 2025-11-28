import { useMemo, useState } from 'react'
import './App.css'

type Player = 'X' | 'O'
type CellValue = Player | ''

const emptyBoard: CellValue[] = Array(9).fill('')

const winningLines: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

const findWinner = (board: CellValue[]): Player | null => {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a] as Player
    }
  }
  return null
}

const findWinningLine = (board: CellValue[]): number[] | null => {
  for (const line of winningLines) {
    const [a, b, c] = line
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return line
    }
  }
  return null
}

const isDraw = (board: CellValue[]) => board.every((cell) => cell !== '')

type RulesModalProps = {
  open: boolean
  onClose: () => void
}

type RuleVisualProps = {
  title: string
  highlight: number[]
}

type WinnerModalProps = {
  winner: Player | null
  onRestart: () => void
}

const RuleVisual = ({ title, highlight }: RuleVisualProps) => (
  <div className="rule-visual">
    <div className="rule-visual__title">{title}</div>
    <div className="mini-visual-board" aria-hidden="true">
      {Array.from({ length: 9 }).map((_, index) => (
        <span
          key={index}
          className={`mini-cell ${highlight.includes(index) ? 'mini-cell--active' : ''}`}
        >
          {highlight.includes(index) ? 'X' : ''}
        </span>
      ))}
    </div>
  </div>
)

const RulesModal = ({ open, onClose }: RulesModalProps) => {
  if (!open) return null

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <p className="pill pill--soft">Напоминание</p>
            <h3>Правила игры</h3>
          </div>
          <button
            className="ghost-button"
            aria-label="Закрыть правила"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <p className="muted">
          Классика на одном экране: ставьте <strong>X</strong> и <strong>O</strong> по очереди,
          собирайте линию из трёх и не отдавайте сопернику свободные клетки.
        </p>

        <ol className="rule-list">
          <li>Игрок X ходит первым, затем игроки делают ходы по очереди.</li>
          <li>Ставьте свой знак в любую свободную клетку поля 3 × 3.</li>
          <li>Побеждает тот, кто первым соберёт линию из трёх символов: по вертикали, горизонтали или диагонали.</li>
          <li>Если свободных клеток нет, а победителя нет — фиксируется ничья, можно начать новую партию.</li>
        </ol>

        <div className="rule-visuals">
          <RuleVisual title="Линия по горизонтали" highlight={[0, 1, 2]} />
          <RuleVisual title="Диагональ" highlight={[0, 4, 8]} />
          <RuleVisual title="Линия по вертикали" highlight={[1, 4, 7]} />
        </div>

        <div className="modal-actions">
          <button className="primary-button" onClick={onClose}>
            Понятно
          </button>
          <button className="ghost-button" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </div>
  )
}

const WinnerModal = ({ winner, onRestart }: WinnerModalProps) => {
  if (!winner) return null

  const label = winner === 'X' ? 'Крестики' : 'Нолики'

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card winner-modal">
        <p className="pill pill--soft">Есть победитель</p>
        <h2 className="winner-title">
          {label} <span>победили!</span>
        </h2>
        <p className="muted">
          Перезагрузите поле и сыграйте ещё один раунд, чтобы подтвердить превосходство.
        </p>
        <div className="winner-modal__actions">
          <button className="primary-button" onClick={onRestart}>
            Начать новую игру
          </button>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [view, setView] = useState<'menu' | 'game'>('menu')
  const [board, setBoard] = useState<CellValue[]>(emptyBoard)
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X')
  const [winner, setWinner] = useState<Player | 'draw' | null>(null)
  const [showRules, setShowRules] = useState(false)

  const winningLine = useMemo(
    () => (winner && winner !== 'draw' ? findWinningLine(board) : null),
    [board, winner],
  )

  const statusMessage = useMemo(() => {
    if (winner === 'draw') return 'Ничья — поле заполнено'
    if (winner) return `Победил игрок ${winner}`
    return `Ходит игрок ${currentPlayer}`
  }, [currentPlayer, winner])

  const helperMessage = winner
    ? 'Начните новую партию, чтобы сыграть ещё раз.'
    : 'Выбирайте любую свободную клетку и следите за линиями соперника.'

  const resetBoard = () => {
    setBoard(emptyBoard)
    setCurrentPlayer('X')
    setWinner(null)
  }

  const handleStart = () => {
    resetBoard()
    setView('game')
  }

  const handleCellClick = (index: number) => {
    if (winner || board[index]) return

    setBoard((prev) => {
      if (prev[index]) return prev

      const updated = [...prev]
      updated[index] = currentPlayer

      const currentWinner = findWinner(updated)
      if (currentWinner) {
        setWinner(currentWinner)
      } else if (isDraw(updated)) {
        setWinner('draw')
      } else {
        setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
      }

      return updated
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
          <p className="pill">Локальная партия</p>
          <h1>Крестики-нолики</h1>
          <p className="muted">
            Мини-игра для двух игроков на одном устройстве. Включите мозг, стройте линии,
            блокируйте соперника и ловите момент для победы.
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
              <span key={idx} className={`hero-cell ${cell === 'X' ? 'hero-cell--x' : ''} ${cell === 'O' ? 'hero-cell--o' : ''}`}>
                {cell}
              </span>
            ))}
          </div>
          <p className="muted small">Пример хода: X может выиграть по диагонали.</p>
        </div>
      </header>

      {view === 'menu' ? (
        <section className="menu-grid">
          <div className="card">
            <h2>О режиме</h2>
            <p className="muted">
              Играйте вдвоём за одним устройством: лаконичная сетка, подсветка победы и быстрый рестарт партии.
            </p>
            <ul className="feature-list">
              <li>Подсветка выигрышной линии для мгновенного результата.</li>
              <li>Мгновенный рестарт для серии быстрых дуэлей.</li>
              <li>Адаптивная сетка: удобно на телефоне и ноутбуке.</li>
            </ul>
            <div className="card__actions">
              <button className="primary-button" onClick={handleStart}>
                Играть сейчас
              </button>
              <button className="ghost-button" onClick={() => setShowRules(true)}>
                Читать правила
              </button>
            </div>
          </div>
          <div className="card secondary">
            <h3>Готовы к дуэли?</h3>
            <p className="muted">Выберите, кто ставит X и кто играет за O. Первый ход всегда за X.</p>
            <div className="badge-grid">
              <div className="badge-card">
                <span className="pill pill--x">X</span>
                <p>Атакуйте и ловите диагонали.</p>
              </div>
              <div className="badge-card">
                <span className="pill pill--o">O</span>
                <p>Блокируйте ходы и стройте свои линии.</p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="game-card">
          <div className="game-header">
            <div>
              <p className="muted small">Статус партии</p>
              <h2>{statusMessage}</h2>
              <p className="muted">{helperMessage}</p>
            </div>
            <div className="game-header__actions">
              <button className="ghost-button" onClick={exitToMenu}>
                В меню
              </button>
              <button className="primary-button" onClick={resetBoard}>
                Новая партия
              </button>
            </div>
          </div>

          <div className="players">
            <span className={`pill pill--x ${currentPlayer === 'X' && !winner ? 'pill--active' : ''}`}>
              Ход X
            </span>
            <span className={`pill pill--o ${currentPlayer === 'O' && !winner ? 'pill--active' : ''}`}>
              Ход O
            </span>
          </div>

          <div className="board" role="grid" aria-label="Игровое поле 3 на 3">
            {board.map((cell, index) => {
              const isWinning = winningLine?.includes(index)
              return (
                <button
                  key={index}
                  className={`cell ${cell ? 'cell--filled' : ''} ${cell === 'X' ? 'cell--x' : ''} ${
                    cell === 'O' ? 'cell--o' : ''
                  } ${isWinning ? 'cell--win' : ''}`}
                  onClick={() => handleCellClick(index)}
                  aria-label={`Клетка ${index + 1}`}
                >
                  {cell}
                </button>
              )
            })}
          </div>
        </section>
      )}

      <RulesModal open={showRules} onClose={() => setShowRules(false)} />
      <WinnerModal winner={winner && winner !== 'draw' ? winner : null} onRestart={resetBoard} />
    </div>
  )
}

export default App
