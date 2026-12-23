import { useState } from 'react'
import { Link, NavLink, Navigate, useLocation, useNavigate } from 'react-router'
import { useDemo } from '../components/useDemo.js'
import { Action, Band, Pair, Photo } from '../components/SiteUI.jsx'
import { clubs, member, days, sessions, memberships } from '../data/fitness.js'
import { Listing } from './Timetable.jsx'

const home = clubs[member.club]
const schedule = '/timetable?club=' + member.club
const tabs = ['Today', 'Bookings', 'Profile']

function Entry() {
  const { dispatch } = useDemo()
  const { state } = useLocation()
  const navigate = useNavigate()
  function enter() {
    dispatch({ type: 'enter' })
    navigate('/member/today', { replace: true, state })
  }
  return (
    <Band>
      <div className="split">
        <div className="stack">
          <h1 tabIndex={-1}>Member demo</h1>
          <p className="intro">Explore the member area as {member.name}. No password needed.</p>
          <Pair label="Plan">{member.plan}</Pair>
          <Pair label="Home club">{home.name}</Pair>
          <p>Bookings are simulated. Reloading or exiting clears your demo bookings.</p>
          <button className="cta action-primary" onClick={enter}>
            Enter as {member.name}
          </button>
        </div>
        <Photo welcome />
      </div>
    </Band>
  )
}

function Booking({ session: s }) {
  return (
    <div className="line end stack">
      <div className="row vertical">
        <div className="tight">
          <small>
            {days[s.day - 8].name} {s.day} March 2027
          </small>
          <h2>{s.title}</h2>
        </div>
        <time dateTime={s.date + 'T' + s.time} className="big">
          {s.time}
        </time>
      </div>
      <p>
        {clubs[s.club].name} · {clubs[s.club].coach} · {s.level} · {s.minutes} min
      </p>
    </div>
  )
}

function Today({ next }) {
  const { state } = useLocation()
  const pending = sessions.find((s) => s.id === state?.session)
  return (
    <>
      <h1 tabIndex={-1}>{next ? 'Your next class' : 'Hello, Sam'}</h1>
      {pending && (
        <Link className="link" to={'/classes/' + pending.id} state={{ filters: state.filters }}>
          Return to {pending.title}
        </Link>
      )}
      {next ? (
        <>
          <Booking session={next} />
          <div className="actions">
            <Link className="link" to="/member/bookings">
              Manage booking
            </Link>
            <Link className="link" to={schedule}>
              View timetable
            </Link>
          </div>
        </>
      ) : (
        <>
          <p className="intro">You have no upcoming bookings.</p>
          <section className="line">
            <h2 className="schedule-date">Tonight at {home.name}</h2>
            {sessions
              .filter((s) => s.club === member.club && s.day === 8)
              .map((s) => (
                <Listing key={s.id} session={s} />
              ))}
          </section>
          <Action to={schedule}>View tonight’s timetable</Action>
        </>
      )}
    </>
  )
}

function Bookings({ upcoming }) {
  const { state } = useLocation()
  const { dispatch, places } = useDemo()
  const navigate = useNavigate()
  const success = upcoming.find((s) => s.id === state?.success)
  const selected = upcoming.find((s) => s.id === state?.cancel)
  const released = sessions.find((s) => s.id === state?.released && !upcoming.includes(s))
  const path = '/member/bookings'
  function cancel() {
    dispatch({ type: 'cancel', id: selected.id })
    navigate(path, { replace: true, state: { released: selected.id } })
  }
  if (selected)
    return (
      <>
        <h1 tabIndex={-1}>Cancel your booking?</h1>
        <Booking session={selected} />
        <p>Your place will become available to another member.</p>
        <div className="actions">
          <Action to={path} replace>
            Keep booking
          </Action>
          <button className="box" onClick={cancel}>
            Confirm cancellation
          </button>
        </div>
      </>
    )
  if (success)
    return (
      <>
        <h1 tabIndex={-1}>Place booked in the demo</h1>
        <Booking session={success} />
        <p>{places(success)}. Reloading clears your demo bookings.</p>
        <Link className="link" to={path} replace>
          View my bookings
        </Link>
      </>
    )
  if (released)
    return (
      <>
        <h1 tabIndex={-1}>Booking cancelled</h1>
        <p className="intro">
          Your place in {released.title} at {released.time} has been released.
        </p>
        <h2 className="sr-only">Released class</h2>
        <Listing session={released} />
        {upcoming.length ? (
          <Link to={path} className="link" replace>
            View remaining bookings
          </Link>
        ) : (
          <p>You have no upcoming bookings.</p>
        )}
        <Link to={schedule} className="link">
          Back to timetable
        </Link>
      </>
    )
  return (
    <>
      <h1 tabIndex={-1}>Your bookings</h1>
      {!upcoming.length && (
        <div className="line stack">
          <h2>No upcoming classes</h2>
          <p>Your booked classes will appear here.</p>
          <Action to={schedule}>Find a class</Action>
        </div>
      )}
      {upcoming.map((s) => (
        <section key={s.id} className="stack">
          <Booking session={s} />
          <p>You can cancel any time before the class starts.</p>
          <div className="actions">
            <Link className="link" to={'/classes/' + s.id}>
              Class details<span className="sr-only"> for {s.title}</span>
            </Link>
            <Link className="link" to={path} state={{ cancel: s.id }}>
              Cancel booking
              <span className="sr-only">
                {' '}
                for {s.title} on {days[s.day - 8].short}
              </span>
            </Link>
          </div>
        </section>
      ))}
    </>
  )
}

function Profile({ onExit }) {
  return (
    <>
      <h1 tabIndex={-1}>Your profile</h1>
      <div>
        <Pair label="Member">{member.name}</Pair>
        <Pair label="Home club">{home.name}</Pair>
        <Pair label="Plan">{member.plan}</Pair>
      </div>
      <p>
        {memberships.find((m) => m.name === member.plan).benefits} · {home.name}.
      </p>
      <Link className="link" to={schedule}>
        See {home.name} classes
      </Link>
      <div className="line stack">
        <h2 className="schedule-date">Leave the demo</h2>
        <p>Exiting clears all demo bookings and returns you to the public website.</p>
        <button className="box" onClick={onExit}>
          Exit demo
        </button>
      </div>
    </>
  )
}

export default function Member({ tab }) {
  const { active, bookings, dispatch } = useDemo()
  const [exiting, setExiting] = useState(false)
  if (exiting) return <Navigate replace to="/" />
  if (!active) return tab ? <Navigate replace to="/member" /> : <Entry />
  if (!tab) return <Navigate replace to="/member/today" />
  const upcoming = sessions.filter((s) => bookings.includes(s.id))
  return (
    <Band tone="light">
      <div className="member">
        <aside>
          <div className="stack">
            <strong className="schedule-date">{member.name}</strong>
            <p className="muted">
              {home.name} · {member.plan}
            </p>
            <nav aria-label="Member">
              {tabs.map((name) => (
                <NavLink
                  key={name}
                  to={'/member/' + name.toLowerCase()}
                  className={({ isActive }) => (isActive ? 'tab on' : 'tab')}
                >
                  {name}
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>
        <div className="stack">
          <small>Member demo · Mon 8 Mar 2027 · 12:00 London</small>
          {tab === 'today' ? (
            <Today next={upcoming[0]} />
          ) : tab === 'profile' ? (
            <Profile
              onExit={() => {
                setExiting(true)
                dispatch({ type: 'exit' })
              }}
            />
          ) : (
            <Bookings upcoming={upcoming} />
          )}
        </div>
      </div>
    </Band>
  )
}
