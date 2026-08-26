import './Card.css'

export function Card({ title, children }) {
  return (
    <div className="u-card">
      {title && <div className="u-card__title">{title}</div>}
      <div className="u-card__body">{children}</div>
    </div>
  )
}
