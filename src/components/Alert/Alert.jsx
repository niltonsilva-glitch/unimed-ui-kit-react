import './Alert.css'

/** variant: 'info' | 'success' | 'warning' | 'danger' */
export function Alert({ variant = 'info', title, children }) {
  return (
    <div className={`u-alert u-alert--${variant}`} role="alert">
      <div>
        {title && <strong>{title}</strong>}
        <span>{children}</span>
      </div>
    </div>
  )
}
