import './Badge.css'

/** variant: 'brand' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' */
export function Badge({ variant = 'neutral', children }) {
  return <span className={`u-badge u-badge--${variant}`}>{children}</span>
}
