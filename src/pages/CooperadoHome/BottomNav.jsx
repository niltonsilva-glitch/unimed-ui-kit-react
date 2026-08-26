import './BottomNav.css'

const items = [
  { icon: 'house', style: 'regular', label: 'Início', active: true },
  { icon: 'user-md', style: 'solid', label: 'Minha área profissional' },
  { icon: 'users', style: 'solid', label: 'Minha cooperativa' },
  { icon: 'gift', style: 'solid', label: 'Meus benefícios' },
  { icon: 'headset', style: 'solid', label: 'Canais de atendimento' },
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
            <i className={`ch-bottomnav__icon fa-${it.style} fa-${it.icon}`} aria-hidden="true" />
            <span>{it.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
