import { Link, useLocation } from 'react-router'
import { navigation } from './destinations.js'

export default function PrimaryNav({ isOpen, onSelect }) {
  const { pathname } = useLocation()
  const section = pathname.startsWith('/classes/') ? '/timetable' : '/' + pathname.split('/')[1]
  return (
    <nav
      id="primary-nav"
      aria-label="Primary"
      className={`${isOpen ? 'block' : 'hidden'} absolute inset-x-0 top-full bg-surface-base px-gutter expanded:static expanded:block expanded:grow expanded:bg-transparent expanded:px-0`}
    >
      <ul className="flex flex-col border-b border-rule py-3 expanded:flex-row expanded:gap-[3.6vw] expanded:border-0 expanded:p-0">
        {navigation.map(({ label, to }) => (
          <li key={to} className="expanded:last:ml-auto">
            <Link
              to={to}
              aria-current={section === to ? "page" : undefined}
              onClick={onSelect}
              className="nav-link flex min-h-control items-center text-xl font-semibold underline-offset-4 focus-visible:underline expanded:min-h-touch expanded:text-[clamp(1rem,1.45vw,1.5rem)]"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
