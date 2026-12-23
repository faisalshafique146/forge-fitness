import { Link } from 'react-router'

// Some touch browsers defer :active until the tap has already ended.
function trackTouch(event) {
  if (event.pointerType === 'touch' && event.isPrimary) {
    event.currentTarget.toggleAttribute('data-touch-pressed', event.type === 'pointerdown')
  }
}

export default function ActionLink({ to, primary = false, children, className = '' }) {
  const style = primary
    ? 'action-primary min-h-control rounded-control bg-action-primary px-6 py-3 text-action font-bold text-on-action'
    : 'action-secondary min-h-touch text-nav font-semibold text-link-secondary underline'

  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center underline-offset-4 ${style} ${className}`}
      onPointerDown={primary ? trackTouch : undefined}
      onPointerUp={primary ? trackTouch : undefined}
      onPointerCancel={primary ? trackTouch : undefined}
    >
      {children}
    </Link>
  )
}
