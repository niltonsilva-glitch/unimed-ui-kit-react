import './SearchInput.css'

export function SearchInput({ label, placeholder = 'Buscar', compact = false, ...props }) {
  return (
    <div className={`u-search${compact ? ' u-search--compact' : ''}`}>
      {label && <label className="u-search__label">{label}</label>}
      <div className="u-search__field">
        <svg className="u-search__icon" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" />
          <line x1="13.5" y1="13.5" x2="18" y2="18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <input className="u-search__input" type="search" placeholder={placeholder} {...props} />
      </div>
    </div>
  )
}
