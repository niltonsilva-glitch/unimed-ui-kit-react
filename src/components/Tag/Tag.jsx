import './Tag.css'

/**
 * Tag/Pill do Unimed Design System.
 * variant: 'outline' | 'filled'
 * tone: 'accent1' | 'accent3' | 'brand' | 'neutral' | 'action-inverse'
 */
export function Tag({ variant = 'outline', tone = 'accent3', selected = false, removable = false, onClick, children }) {
  const classes = [
    'u-tag',
    `u-tag--${variant}`,
    `u-tag--${tone}`,
    selected ? 'u-tag--selected' : '',
    onClick ? 'u-tag--clickable' : '',
  ].filter(Boolean).join(' ')
  return (
    <span className={classes} onClick={onClick} role={onClick ? 'button' : undefined}>
      {children}
      {removable && <i className="u-tag__close fa-solid fa-circle-xmark" aria-hidden="true" />}
    </span>
  )
}
