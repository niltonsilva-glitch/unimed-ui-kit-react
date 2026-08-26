import { Button } from '../../components'
import './Header.css'

function NavIcon({ children }) {
  return <span className="ch-navbtn__icon" aria-hidden="true">{children}</span>
}

function NavButton({ active, children, ...props }) {
  return (
    <button type="button" className={`ch-navbtn${active ? ' ch-navbtn--active' : ''}`} {...props}>
      {children}
    </button>
  )
}

export function Header() {
  return (
    <>
      {/* Desktop / tablet */}
      <header className="ch-header ch-header--desktop">
        <div className="ch-header__logo">
          <div className="ch-header__mark"><span>U</span></div>
          <div className="ch-header__divider" />
          <div className="ch-header__lockup">
            <span>COOPERADO</span>
            <span>ONLINE</span>
          </div>
        </div>

        <div className="ch-header__main">
          <div className="ch-header__row">
            <div className="ch-header__utility">
              <NavButton><NavIcon>📞</NavIcon> 0800 510 4747</NavButton>
              <NavButton>👤 Analista de relacionamento ⌄</NavButton>
              <NavButton>Canis de contato ⌄</NavButton>
            </div>
            <div className="ch-search">🔍 Faça sua busca</div>
          </div>

          <div className="ch-header__rule" />

          <div className="ch-header__navrow">
            <nav className="ch-header__nav">
              <NavButton active>🏠 Início</NavButton>
              <NavButton>🩺 Minha área profissional</NavButton>
              <NavButton>👥 Minha cooperativa</NavButton>
              <NavButton>🎁 Meu benefícios</NavButton>
            </nav>
            <Button variant="outline" size="sm">Dra. teste ⌄</Button>
          </div>
        </div>
      </header>

      {/* Mobile */}
      <header className="ch-header ch-header--mobile">
        <div className="ch-header__logo ch-header__logo--compact">
          <div className="ch-header__mark ch-header__mark--sm"><span>U</span></div>
          <div className="ch-header__divider" />
          <div className="ch-header__lockup ch-header__lockup--compact">
            <span>COOPERADO</span>
            <span>ONLINE</span>
          </div>
        </div>
        <div className="ch-header__mobile-actions">
          <button type="button" className="ch-header__icon-btn" aria-label="Buscar">🔍</button>
          <button type="button" className="ch-header__chip">👤 Dra. teste ⌄</button>
        </div>
      </header>
    </>
  )
}
