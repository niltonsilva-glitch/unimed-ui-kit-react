import './Button.css'

/**
 * Botão do Unimed Design System.
 * variant: 'primary' | 'secondary' | 'outline' | 'danger'
 * size: 'sm' | 'md' | 'lg'
 */
export function Button({ variant = 'primary', size = 'md', children, ...props }) {
  return (
    <button className={`u-btn u-btn--${variant} u-btn--${size}`} {...props}>
      {children}
    </button>
  )
}
