import { Link } from 'react-router'

export function Band({ children, tone = '' }) {
  return (
    <div className={tone}>
      <div className="wrap">{children}</div>
    </div>
  )
}

export function Action({ to, children = 'Book a Free Trial', ...props }) {
  return (
    <Link className="cta action-primary" to={to ?? '/trial'} {...props}>
      {children}
    </Link>
  )
}

export function Pair({ label, children }) {
  return (
    <div className="row line">
      <span className="muted">{label}</span>
      <b>{children}</b>
    </div>
  )
}

export function Invitation({ title = 'Your first visit', children }) {
  return (
    <Band>
      <div className="row vertical">
        <div className="tight">
          <h2>{title}</h2>
          <p>{children || '45 minutes with a coach. No card needed.'}</p>
        </div>
        <Action />
      </div>
    </Band>
  )
}

export function Photo({ welcome = false }) {
  const folder = welcome ? '/hero/session-' : '/clubs/coach-'
  const widths = welcome ? [648, 960, 1200, 1536] : [480, 780, 1080, 1536]
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={widths.map((w) => folder + w + '.avif ' + w + 'w').join(', ')}
        sizes="(max-width: 730px) 100vw, min(50vw, 680px)"
      />
      <img
        className="photo heroimg"
        src={welcome ? '/hero/session-1536.webp' : '/clubs/coach.webp'}
        width="1536"
        height="1024"
        alt={
          welcome
            ? 'Two people smiling beside a barbell.'
            : 'One person demonstrates a squat while another watches.'
        }
      />
    </picture>
  )
}
