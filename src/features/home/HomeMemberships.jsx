import { Link } from 'react-router'
import { memberships } from '../../data/fitness.js'

export default function HomeMemberships() {
  const club = memberships.find(plan => plan.name === 'Club')

  return (
    <section className="bg-surface-raised" aria-labelledby="plans-title">
      <div className="home-inner home-plans">
        <div>
          <h2 id="plans-title">Memberships</h2>
          <p>Club is the lowest-priced plan with classes at £{club.monthly} a month. No joining fee.</p>
        </div>
        <ul>
          {memberships.map(plan => (
            <li key={plan.name}>
              <h3>{plan.name}</h3>
              <p><strong>£{plan.monthly}</strong> / month</p>
              <p>{plan.benefits}</p>
            </li>
          ))}
        </ul>
        <Link className="home-link" to="/memberships">Compare memberships</Link>
      </div>
    </section>
  )
}
