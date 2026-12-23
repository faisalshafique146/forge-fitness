import { Link } from 'react-router'
import { navigation } from './destinations.js'

const groups = {
  Explore: ['/clubs', '/coaches', '/memberships'],
  Training: ['/timetable', '/member'],
}

export default function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="home-inner footer-inner">
        <div>
          <div className="footer-mark">FORGE</div>
          <p>Built Through Discipline.</p>
        </div>
        <nav aria-label="Footer">
          {Object.entries(groups).map(([group, routes]) => (
            <div key={group}>
              <p className="text-text-muted">{group}</p>
              <ul>
                {routes.map(to => (
                  <li key={to}>
                    <Link className="nav-link" to={to}>
                      {navigation.find(item => item.to === to).label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="footer-end">
          <p className="text-text-muted">Prototype. No real bookings.</p>
          <a className="nav-link" href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
