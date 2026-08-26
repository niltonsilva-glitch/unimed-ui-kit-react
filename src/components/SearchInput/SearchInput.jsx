import './SearchInput.css'

export function SearchInput({ label, placeholder = 'Buscar', compact = false, ...props }) {
  return (
    <div className={`u-search${compact ? ' u-search--compact' : ''}`}>
      {label && <label className="u-search__label">{label}</label>}
      <div className="u-search__field">
        <i className="u-search__icon fa-solid fa-magnifying-glass" aria-hidden="true" />
        <input className="u-search__input" type="search" placeholder={placeholder} {...props} />
      </div>
    </div>
  )
}
