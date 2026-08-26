import { Button } from '../../components'
import './Header.css'

function NavIcon({ icon, style = 'solid' }) {
  return <i className={`ch-navbtn__icon fa-${style} fa-${icon}`} aria-hidden="true" />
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
              <NavButton><NavIcon icon="phone" /> 0800 510 4747</NavButton>
              <NavButton><NavIcon icon="user-circle" style="regular" /> Analista de relacionamento <NavIcon icon="chevron-down" /></NavButton>
              <NavButton>Canis de contato <NavIcon icon="chevron-down" /></NavButton>
            </div>
            <div className="ch-search"><i className="fa-solid fa-magnifying-glass" aria-hidden="true" /> Faça sua busca</div>
          </div>

          <div className="ch-header__rule" />

          <div className="ch-header__navrow">
            <nav className="ch-header__nav">
              <NavButton active><NavIcon icon="house" style="regular" /> Início</NavButton>
              <NavButton><NavIcon icon="user-md" /> Minha área profissional</NavButton>
              <NavButton><NavIcon icon="users" /> Minha cooperativa</NavButton>
              <NavButton><NavIcon icon="gift" /> Meu benefícios</NavButton>
            </nav>
            <Button variant="outline" size="sm"><i className="fa-solid fa-user-md" aria-hidden="true" /> Dra. teste <i className="fa-solid fa-chevron-down" aria-hidden="true" /></Button>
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
          <button type="button" className="ch-header__icon-btn" aria-label="Buscar"><i className="fa-solid fa-magnifying-glass" aria-hidden="true" /></button>
          <button type="button" className="ch-header__chip"><i className="fa-solid fa-user-md" aria-hidden="true" /> Dra. teste <i className="fa-solid fa-chevron-down" aria-hidden="true" /></button>
        </div>
      </header>
    </>
  )
}
