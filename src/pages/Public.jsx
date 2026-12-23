import { Link, useSearchParams } from 'react-router'
import { Action, Band, Invitation, Pair, Photo } from '../components/SiteUI.jsx'
import { clubs, nextClass, days, memberships, weekends, week } from '../data/fitness.js'

const branches = Object.entries(clubs)

export function Clubs() {
  const [query] = useSearchParams()
  const id = Object.hasOwn(clubs, query.get('club')) ? query.get('club') : 'shoreditch'
  const club = clubs[id]
  const next = nextClass(id)
  const explore = '/clubs?club=' + id
  if (query.has('compare'))
    return (
      <Band tone="light">
        <div className="stack">
          <Link to={explore} className="link">
            ← Explore clubs
          </Link>
          <h1 tabIndex={-1}>Compare clubs</h1>
          <p>All three clubs open from 08:00 to 18:00 on Saturdays and Sundays.</p>
          <div className="plans">
            {branches.map(([key, c]) => (
              <section key={key} className="line stack">
                <h2>{c.name}</h2>
                <div className="tight">
                  <small>Monday to Friday</small>
                  <h3>{c.weekdays}</h3>
                </div>
                <div className="tight">
                  <b>{c.focus}</b>
                  <p>{c.coach}</p>
                </div>
                <Link className="link" to={'/timetable?club=' + key}>
                  Classes at {c.name}
                </Link>
                <Link className="link" to={'/trial?club=' + key}>
                  Book a Free Trial<span className="sr-only"> at {c.name}</span>
                </Link>
              </section>
            ))}
          </div>
        </div>
      </Band>
    )
  return (
    <>
      <Band>
        <div className="row vertical">
          <h1 tabIndex={-1}>London clubs</h1>
          <p className="intro">Choose a club to see its opening hours, coach and next class.</p>
        </div>
        <div className="split space">
          <div>
            {branches.map(([key, c]) => (
              <Link
                key={key}
                aria-current={key === id ? 'true' : undefined}
                className={'row line club ' + (key === id ? '' : 'inactive')}
                to={'/clubs?club=' + key}
              >
                {c.name}
                <span aria-hidden="true">{key === id ? '→' : '›'}</span>
              </Link>
            ))}
            <Link className="link" to={explore + '&compare=all'}>
              Compare all clubs
            </Link>
          </div>
          <section className="light panel stack" aria-live="polite">
            <div className="tight">
              <small>{club.name}</small>
              <h2>{club.focus}</h2>
              <p>Coach {club.coach}</p>
            </div>
            <div>
              <Pair label="Mon–Fri">{club.weekdays}</Pair>
              <Pair label="Sat–Sun">{weekends}</Pair>
              <Pair label="Next sample class">
                {days[next.day - 8].short} · {next.time}
              </Pair>
            </div>
            <div className="actions">
              <Action to={'/trial?club=' + id} />
              <Link className="link" to={'/timetable?club=' + id}>
                Classes at {club.name}
              </Link>
            </div>
          </section>
        </div>
      </Band>
      <Band tone="coal">
        <div className="split">
          <Photo />
          <div className="stack">
            <h2>New to lifting?</h2>
            <p className="intro">
              Meet at reception. A coach will show you around and guide your first session.
            </p>
            <p>Bring trainers and water. Your free visit lasts 45 minutes.</p>
            <Link to="/coaches" className="link">
              Meet the coaches
            </Link>
          </div>
        </div>
      </Band>
    </>
  )
}

export function Coaching() {
  return (
    <>
      <Band>
        <div className="split equal">
          <div className="stack">
            <h1 tabIndex={-1}>Coaching</h1>
            <p className="intro">
              No lifting experience needed. A coach will meet you at reception and guide your first
              session.
            </p>
            <Action />
            <p>45 minutes. No card needed.</p>
          </div>
          <Photo />
        </div>
      </Band>
      <Band tone="light">
        <div className="stack">
          <h2>Meet your coaches</h2>
          <p>{week}</p>
          {branches.map(([key, c]) => {
            const s = nextClass(key)
            return (
              <section key={key} className="line split">
                <div className="tight">
                  <h2>{c.coach}</h2>
                  <p>
                    {c.name} · {c.focus}
                  </p>
                </div>
                <div className="row vertical">
                  <div className="tight">
                    <small>
                      Next class · {days[s.day - 8].short} at {s.time}
                    </small>
                    <h3>{s.title}</h3>
                  </div>
                  <Link className="link" to={'/classes/' + s.id}>
                    Class details<span className="sr-only"> for {s.title}</span>
                  </Link>
                </div>
              </section>
            )
          })}
        </div>
      </Band>
    </>
  )
}

export function Memberships() {
  return (
    <>
      <Band>
        <div className="stack">
          <h1 tabIndex={-1}>Memberships</h1>
          <div className="row vertical">
            <p className="intro">
              Club is the lowest-priced plan with group classes at one club. All plans are monthly with
              no joining fee. Selecting a plan only notes your interest for the free trial.
            </p>
            <small>Sample prices in GBP</small>
          </div>
        </div>
      </Band>
      <Band tone="light">
        <div className="plans">
          {memberships.map((plan) => (
            <section key={plan.name} className="stack plan line">
              <div className="row">
                <h2>{plan.name}</h2>
                <div>
                  <span className="price">£{plan.monthly}</span> / month
                </div>
              </div>
              <p>
                {plan.benefits}.{plan.name === 'Core' && ' Group classes aren’t included.'}
              </p>
              <Link className="link" to={'/trial?plan=' + encodeURIComponent(plan.name)}>
                Select {plan.name} →
              </Link>
            </section>
          ))}
        </div>
      </Band>
      <Invitation title="Try a club first">
        Choose a plan to note your interest or skip it. Your free trial won’t start a subscription.
      </Invitation>
    </>
  )
}

export function Missing({ session = false }) {
  return (
    <Band>
      <div className="narrow stack">
        <h1 tabIndex={-1}>{session ? 'Class not found' : 'Page not found'}</h1>
        <p className="intro">
          {session
            ? 'We couldn’t find this class. Choose a session from the sample timetable.'
            : 'This link doesn’t lead to a FORGE page.'}
        </p>
        <div className="actions">
          <Link className="link" to={session ? '/timetable' : '/'}>
            {session ? 'Back to timetable' : 'Back to home'}
          </Link>
          <Link className="link" to="/clubs">
            Explore clubs
          </Link>
        </div>
      </div>
    </Band>
  )
}
