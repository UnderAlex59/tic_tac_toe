import type { Player } from '../types'

type WinnerModalProps = {
  winner: Player | null
  onRestart: () => void
}

const WinnerModal = ({ winner, onRestart }: WinnerModalProps) => {
  if (!winner) return null

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card winner-modal">
        <p className="pill pill--soft">Игра завершена</p>
        <h2 className="winner-title">
          Победил игрок {winner} <span>Поздравляем!</span>
        </h2>
        <p className="muted">
          Можно сыграть еще раз и попробовать другую стратегию. Этот проект — тренировка, поэтому не
          бойтесь экспериментировать с ходами.
        </p>
        <div className="winner-modal__actions">
          <button className="primary-button" onClick={onRestart}>
            Сыграть еще раз
          </button>
        </div>
      </div>
    </div>
  )
}

export default WinnerModal
