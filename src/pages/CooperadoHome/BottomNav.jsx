import './BottomNav.css'

const items = [
  { icon: '🏠', label: 'Início', active: true },
  { icon: '🩺', label: 'Minha área profissional' },
  { icon: '👥', label: 'Minha cooperativa' },
  { icon: '🎁', label: 'Meus benefícios' },
  { icon: '🎧', label: 'Canais de atendimento' },
]

export function BottomNav() {
  return (
    <nav className="ch-bottomnav" aria-label="Navegação principal (mobile)">
      <div className="ch-bottomnav__row">
        {items.map((it) => (
          <button
            key={it.label}
            type="button"
            className={`ch-bottomnav__item${it.active ? ' ch-bottomnav__item--active' : ''}`}
          >
            <span className="ch-bottomnav__icon" aria-hidden="true">{it.icon}</span>
            <span>{it.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
