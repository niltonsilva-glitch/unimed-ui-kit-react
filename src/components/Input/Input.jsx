import './Input.css'

export function Input({ label, hint, error, id, ...props }) {
  const fieldId = id || label?.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className={`u-field${error ? ' u-field--error' : ''}`}>
      {label && <label className="u-field__label" htmlFor={fieldId}>{label}</label>}
      <input id={fieldId} className="u-field__input" {...props} />
      {(hint || error) && <span className="u-field__hint">{error || hint}</span>}
    </div>
  )
}
