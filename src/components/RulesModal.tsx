type RulesModalProps = {
  open: boolean
  onClose: () => void
}

type RuleVisualProps = {
  title: string
  highlight: number[]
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
            <p className="pill pill--soft">Как играть</p>
            <h3>Правила крестиков-ноликов</h3>
          </div>
          <button className="ghost-button" aria-label="Закрыть окно правил" onClick={onClose}>
            ×
          </button>
        </div>

        <p className="muted">
          Игроки ставят свои символы по очереди: X и O. Чтобы выиграть, нужно собрать линию из трех
          одинаковых символов. Если клетки закончились, а линии нет, получается ничья.
        </p>

        <ol className="rule-list">
          <li>Игрок X ходит первым, потом очередь переходит к игроку O.</li>
          <li>Ходить можно только в пустые клетки на поле 3×3.</li>
          <li>Побеждает линия из трех символов по вертикали, горизонтали или диагонали.</li>
          <li>Если поле заполнилось без линии — это ничья, можно начать заново.</li>
        </ol>

        <div className="rule-visuals">
          <RuleVisual title="Горизонтальная победа" highlight={[0, 1, 2]} />
          <RuleVisual title="Диагональ" highlight={[0, 4, 8]} />
          <RuleVisual title="Вертикальная колонка" highlight={[1, 4, 7]} />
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

export default RulesModal
