import { useLayoutEffect, useRef } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import {
  clubs,
  days,
  week,
  types,
  sessions,
  nextClass,
  filterSessions,
  bookingStatus,
  member,
} from '../data/fitness.js'
import { useDemo } from '../components/useDemo.js'
import { Band, Invitation, Pair } from '../components/SiteUI.jsx'
import { Missing } from './Public.jsx'

const levels = [...new Set(sessions.map((s) => s.level))]
const options = {
  club: Object.entries(clubs).map(([id, c]) => [id, c.name]),
  type: Object.entries(types).map(([id, [title]]) => [id, title]),
  level: levels.map((l) => [l, l]),
}
const labels = { club: 'Club', type: 'Class', level: 'Level' }

export function Listing({ session: s }) {
  const { bookings, places } = useDemo()
  const location = useLocation()
  const club = clubs[s.club]
  return (
    <article className="listing line">
      <div>
        <time className="time" dateTime={s.date + 'T' + s.time}>
          {s.time}
        </time>
        <small>{days[s.day - 8].short.slice(0, -4)}</small>
      </div>
      <div>
        <h3>{s.title}</h3>
        <small>
          {club.name} / {club.coach}
        </small>
      </div>
      <div>
        <b>{s.level}</b>
        <small>{s.minutes} min</small>
      </div>
      {bookings.includes(s.id) ? (
        <div>
          <b>Booked</b>
          <small>{places(s)}</small>
        </div>
      ) : (
        <b>{places(s)}</b>
      )}
      <Link className="link" to={'/classes/' + s.id} state={{ filters: location.search }}>
        Class details
        <span className="sr-only">
          {' '}
          for {s.title} at {s.time}
        </span>
      </Link>
    </article>
  )
}

export function Timetable() {
  const { active } = useDemo()
  const [params, setParams] = useSearchParams()
  function valid(key) {
    return options[key].find(([id]) => id === params.get(key))?.[0] || ''
  }
  const club = valid('club')
  const current =
    days.find((d) => String(d.day) === params.get('day')) ?? days[(nextClass(club)?.day ?? 8) - 8]
  const filters = { club, day: current.day, type: valid('type'), level: valid('level') }
  const results = filterSessions(filters)
  const any = sessions.some((s) => s.day === current.day)
  const next = days[current.day - 7]
  const dateHeading = useRef(null)
  const revealResults = useRef(false)
  useLayoutEffect(() => {
    if (!revealResults.current) return
    revealResults.current = false
    dateHeading.current.focus({ preventScroll: true })
    dateHeading.current.scrollIntoView({ block: 'start' })
  }, [params])

  function showResults(updated) {
    revealResults.current = true
    setParams(updated)
  }

  function change(key, value, reveal = false) {
    const updated = new URLSearchParams()
    for (const [k, v] of Object.entries({ ...filters, [key]: value })) if (v) updated.set(k, v)
    if (reveal) showResults(updated)
    else setParams(updated)
  }
  return (
    <>
      <Band>
        <div className="stack">
          <div className="row vertical">
            <h1 tabIndex={-1}>Timetable</h1>
            <p>{week}</p>
          </div>
          {active ? (
            <div className="row">
              <p>
                {member.name} · {member.plan} at {clubs[member.club].name}
              </p>
              <Link className="link" to="/member/bookings">
                My bookings
              </Link>
            </div>
          ) : (
            <p>These are group classes. Free trials have separate times.</p>
          )}
        </div>
      </Band>
      <Band tone="light">
        <div className="stack">
          <div role="group" aria-label="Class day" className="week">
            {days.map((d) => (
              <button
                key={d.day}
                aria-label={d.name + ' ' + d.day + ' March'}
                aria-pressed={d === current}
                className={'day ' + (d === current ? 'selected' : '')}
                onClick={() => change('day', d.day)}
              >
                {d.name.slice(0, 3)}
                <b>{d.day}</b>
              </button>
            ))}
          </div>
          <div className="filters">
            {Object.entries(labels).map(([key, label]) => (
              <label className="tight" key={key}>
                <b>{label}</b>
                <select
                  className="field"
                  value={filters[key]}
                  onChange={(e) => change(key, e.target.value)}
                >
                  <option value="">
                    {key === 'level' ? 'Any level' : key === 'type' ? 'All classes' : 'All clubs'}
                  </option>
                  {options[key].map(([id, text]) => (
                    <option value={id} key={id}>
                      {text}
                    </option>
                  ))}
                </select>
                {filters[key] && (
                  <span aria-hidden="true" className="filter-value">
                    {options[key].find(([id]) => id === filters[key])[1]}
                  </span>
                )}
              </label>
            ))}
          </div>
          <div className="row">
            <h2 className="schedule-date" tabIndex={-1} ref={dateHeading}>
              {current.name} {current.day} March
            </h2>
            <button className="link" onClick={() => setParams({})}>
              Reset filters
            </button>
          </div>
          <div role="status" className="sr-only">
            {current.short}, {results.length} matching classes
          </div>
          {results.length ? (
            <div>
              {results.map((s) => (
                <Listing key={s.id} session={s} />
              ))}
            </div>
          ) : (
            <div className="line stack">
              <h2>{any ? 'No matching classes' : 'No classes on this day'}</h2>
              <p>
                {any
                  ? 'Try a different club, class or level, or clear your filters.'
                  : 'Choose another day in the sample week.'}
              </p>
              <button className="link" onClick={() => showResults({ day: any ? current.day : 11 })}>
                {any ? 'Show all ' + current.name + ' classes' : 'Show Thursday 11 March'}
              </button>
            </div>
          )}
          {next && (
            <button className="link" onClick={() => change('day', next.day, true)}>
              {next.name} {next.day} March →
            </button>
          )}
        </div>
      </Band>
      {!active && (
        <Invitation title="Looking for a free trial?">
          Trial appointments are separate from group classes.
        </Invitation>
      )}
    </>
  )
}

export function ClassDetails() {
  const { id } = useParams()
  const { active, bookings, places, dispatch } = useDemo()
  const navigate = useNavigate()
  const { state } = useLocation()
  const s = sessions.find((item) => item.id === id)
  if (!s) return <Missing session />
  const c = clubs[s.club]
  const status = bookingStatus(s, bookings)
  const alternative = sessions.find(
    (item) => item.club === s.club && bookingStatus(item, bookings) === 'eligible',
  )
  const back = state?.filters ?? '?day=' + s.day + '&club=' + s.club
  function book() {
    dispatch({ type: 'book', id })
    navigate('/member/bookings', { state: { success: id } })
  }
  return (
    <>
      <Band>
        <div className="stack">
          <Link className="link" to={'/timetable' + back}>
            ← Back to timetable
          </Link>
          <p className="muted">{week}</p>
          <h1 tabIndex={-1} className="detail">
            {s.title}
            <span className="sr-only">
              {' at ' + c.name + ', ' + days[s.day - 8].short + ' ' + s.time}
            </span>
          </h1>
          <p className="intro">{s.description}</p>
        </div>
      </Band>
      <Band tone="light">
        <div className="split">
          <div>
            <Pair label="When">
              {days[s.day - 8].short} · {s.time}
            </Pair>
            <Pair label="Duration">{s.minutes} min</Pair>
            <Pair label="Club">{c.name}</Pair>
            <Pair label="Coach">{c.coach}</Pair>
            <Pair label="Level">{s.level}</Pair>
          </div>
          <div className="stack">
            <h2>
              {status === 'full' ? 'Class full' : status === 'booked' ? 'You’re booked' : places(s)}
            </h2>
            {status === 'full' ? (
              <>
                <p>
                  No places left.
                  {alternative &&
                    ' Try ' +
                      alternative.title +
                      ' at ' +
                      c.name +
                      ' on ' +
                      days[alternative.day - 8].short +
                      ' at ' +
                      alternative.time +
                      '.'}
                </p>
                {alternative ? (
                  <Link className="link" to={'/classes/' + alternative.id} state={{ filters: back }}>
                    View available class
                  </Link>
                ) : (
                  <Link className="link" to="/timetable">
                    Reset filters
                  </Link>
                )}
              </>
            ) : !active ? (
              <>
                <p>Members can book a class in the demo.</p>
                <Link className="link" to="/member" state={{ session: id, filters: back }}>
                  Enter member demo
                </Link>
              </>
            ) : status === 'restricted' ? (
              <>
                <p>
                  Your {member.plan} plan covers {clubs[member.club].name}. This class is at {c.name}.
                </p>
                <Link className="link" to={'/timetable?club=' + member.club}>
                  See Shoreditch classes
                </Link>
              </>
            ) : status === 'booked' ? (
              <>
                <p>{places(s)}. Your place is already included.</p>
                <Link className="link" to="/member/bookings">
                  Manage booking
                </Link>
              </>
            ) : (
              <>
                <p>
                  {member.name} · {member.plan} at {c.name}
                </p>
                <button className="cta action-primary" onClick={book}>
                  Book this class
                </button>
                <p>Demo only. No real booking will be made.</p>
              </>
            )}
          </div>
        </div>
      </Band>
      {!active && (
        <Invitation title="First visit?">Your free trial has a separate appointment time.</Invitation>
      )}
    </>
  )
}
