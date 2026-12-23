import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Pair } from '../components/SiteUI.jsx'
import { clubs, memberships, trialDays, times, available, sample, validate } from '../data/fitness.js'

const headings = [
  'Choose a club',
  'Choose a time',
  'Your details',
  'Review your visit',
  'Your trial summary',
]

function Details({ details, save, back, remember }) {
  const first = useRef(null)
  const email = useRef(null)
  const [errors, setErrors] = useState({})
  function fill() {
    first.current.value = sample.first
    email.current.value = sample.email
    remember({ first: true, email: true })
    setErrors({})
    first.current.focus()
  }
  function check(event) {
    event.preventDefault()
    const issues = validate({ first: first.current.value, email: email.current.value })
    setErrors(issues)
    if (issues.first || issues.email) {
      const field = issues.first ? first : email
      requestAnimationFrame(() => field.current?.focus())
    } else save()
  }
  return (
    <form noValidate autoComplete="off" className="stack" onSubmit={check}>
      <h2>Who’s visiting?</h2>
      <p>Demo only. Use Sam and sam@example.test. Please don’t enter personal information.</p>
      {['first', 'email'].map((key) => (
        <div className="tight" key={key}>
          <label htmlFor={key}>
            <b>{key === 'first' ? 'First name' : 'Email address'}</b>
          </label>
          <input
            className="field"
            required
            id={key}
            ref={key === 'first' ? first : email}
            defaultValue={details[key] ? sample[key] : ''}
            type={key === 'first' ? 'text' : 'email'}
            aria-invalid={!!errors[key]}
            aria-describedby={errors[key] ? key + '-error' : undefined}
            onInput={(event) => {
              const valid = event.currentTarget.value === sample[key]
              remember((old) => ({ ...old, [key]: valid }))
              setErrors((old) => ({ ...old, [key]: null }))
            }}
          />
          {errors[key] && (
            <b role="alert" className="field-error" id={key + '-error'}>
              Error: {errors[key]}
            </b>
          )}
        </div>
      ))}
      <button className="link" type="button" onClick={fill}>
        Use sample details
      </button>
      <div className="actions">
        <button className="cta action-primary">Review visit</button>
        <button type="button" className="link" onClick={back}>
          Back to times
        </button>
      </div>
    </form>
  )
}

export default function Trial() {
  const [params, setParams] = useSearchParams()
  const [club, setClub] = useState(Object.hasOwn(clubs, params.get('club')) ? params.get('club') : '')
  const [day, setDay] = useState(9)
  const [time, setTime] = useState('')
  // Keep only flags for the two allowed demo values, never user-entered strings.
  const [fields, setFields] = useState({})
  const details = fields.first && fields.email
  const [plan, setPlan] = useState(memberships.find((m) => m.name === params.get('plan'))?.name || '')
  const slots = useRef(null)
  const interest = memberships.find((m) => m.name === plan)
  const [notice, setNotice] = useState('')
  const [complete, setComplete] = useState(false)
  const requested = Number(params.get('step'))
  const maxStep = !club ? 1 : !available(club, day, time) ? 2 : !details ? 3 : complete ? 5 : 4
  const step = Math.min([1, 2, 3, 4, 5].includes(requested) ? requested : 1, maxStep)
  const date = trialDays.find((d) => d.day === day)
  const full = times.every((t) => !available(club, day, t))
  const other = trialDays.find((d) => d.day > day && times.some((t) => available(club, d.day, t)))
  function go(n) {
    setParams({ step: String(n) })
  }
  function chooseClub(id) {
    setClub(id)
    setComplete(false)
    if (time && !available(id, day, time)) {
      setTime('')
      setNotice('Your previous time is no longer available. Choose another appointment.')
    } else setNotice('')
  }
  function chooseDay(n) {
    if (day === n) return
    setDay(n)
    setTime('')
    setComplete(false)
    setNotice('You changed the date. Choose a time to continue.')
  }
  function edit(label, value, n) {
    return (
      <div className="row line">
        <div className="tight">
          <small>{label}</small>
          <b>{value}</b>
        </div>
        <button className="link" onClick={() => go(n)}>
          Edit<span className="sr-only"> {label}</span>
        </button>
      </div>
    )
  }
  return (
    <div className="step">
      <div className="coal">
        <p>Free trial · {step === 5 ? 'Demo complete' : 'Step ' + step + ' of 4'}</p>
        <div className="rail" aria-hidden="true">
          {[1, 2, 3, 4].map((i) => (
            <i key={i} className={i <= step ? 'done' : ''} />
          ))}
        </div>
        <div className="stack">
          <h1 tabIndex={-1}>{headings[step - 1]}</h1>
          <p className="intro">45 minutes with a coach. No card needed.</p>
          <p className="muted">No subscription starts after your trial.</p>
        </div>
      </div>
      <div className="light stack">
        {step === 1 && (
          <>
            <h2>Where would you like to train?</h2>
            {Object.entries(clubs).map(([id, c]) => (
              <button
                key={id}
                aria-pressed={id === club}
                className={'field ' + (id === club ? 'picked' : '')}
                onClick={() => chooseClub(id)}
              >
                <span className="tight">
                  <span className="branch-name">{c.name}</span>
                  <span className="block">{c.focus}</span>
                </span>
                <b>{id === club ? 'Selected' : 'Select'}</b>
              </button>
            ))}
            {club ? (
              <button className="cta action-primary" onClick={() => go(2)}>
                Choose a time
              </button>
            ) : (
              <p>Select a club to see trial times.</p>
            )}
          </>
        )}
        {step === 2 && (
          <>
            <div className="row">
              <h2>{clubs[club].name}</h2>
              <button className="link" onClick={() => go(1)}>
                Edit club
              </button>
            </div>
            <p>Sample appointments · March 2027 · London time</p>
            <div role="group" aria-label="Trial date" className="dates">
              {trialDays.map((d) => (
                <button
                  key={d.day}
                  className={'box ' + (day === d.day ? 'selected' : '')}
                  aria-pressed={day === d.day}
                  onClick={() => chooseDay(d.day)}
                >
                  {d.short.slice(0, -4)}
                </button>
              ))}
            </div>
            <h3>Trial times</h3>
            <div className="slots" ref={slots}>
              {times.map((t) => (
                <button
                  key={t}
                  disabled={!available(club, day, t)}
                  aria-pressed={t === time}
                  className={'box ' + (t === time ? 'picked' : '')}
                  onClick={() => {
                    setTime(t)
                    setNotice('')
                    setComplete(false)
                  }}
                >
                  {t}
                  {!available(club, day, t) ? ' · Full' : t === time ? ' ✓' : ''}
                </button>
              ))}
            </div>
            <div role="status">
              {full ? (
                <p className="note">Both appointments are full. Choose another day or club.</p>
              ) : notice ? (
                <p className="note">{notice}</p>
              ) : (
                <p>Group classes are booked separately.</p>
              )}
            </div>
            {full && other && (
              <button
                className="link"
                onClick={() => {
                  chooseDay(other.day)
                  requestAnimationFrame(() => slots.current?.querySelector('button:enabled')?.focus())
                }}
              >
                See {other.name}’s times
              </button>
            )}
            {time && (
              <button className="cta action-primary" onClick={() => go(details ? 4 : 3)}>
                {details ? 'Review visit' : 'Continue to details'}
              </button>
            )}
            <button className="link" onClick={() => go(1)}>
              Back to clubs
            </button>
          </>
        )}
        {step === 3 && (
          <Details
            details={fields}
            remember={setFields}
            back={() => go(2)}
            save={() => {
              setComplete(false)
              go(4)
            }}
          />
        )}
        {step === 4 && (
          <>
            <h2>Check your details</h2>
            <div>
              {edit('Club', clubs[club].name, 1)}
              {edit(date.name + ' ' + day + ' March 2027', time + ' · 45 minutes', 2)}
              {edit(
                'Visitor',
                <>
                  {sample.first}
                  <br />
                  {sample.email}
                </>,
                3,
              )}
            </div>
            <div className="row">
              <label className="tight">
                <b>Plan interest (optional)</b>
                <select
                  id="plan-interest"
                  className="field"
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                >
                  <option value="">No preference</option>
                  {memberships.map((m) => (
                    <option key={m.name}>{m.name}</option>
                  ))}
                </select>
              </label>
              {plan && (
                <button
                  className="link"
                  onClick={() => {
                    setPlan('')
                    document.getElementById('plan-interest').focus()
                  }}
                >
                  Remove
                </button>
              )}
            </div>
            {interest && (
              <p role="status">
                {interest.name} £{interest.monthly}/month. {interest.benefits}. No subscription starts.
              </p>
            )}
            <p>Meet at reception. Bring trainers and water.</p>
            <b>Demo only. No booking or email will be sent.</b>
            <button
              className="cta action-primary"
              onClick={() => {
                setComplete(true)
                go(5)
              }}
            >
              Confirm demo visit
            </button>
          </>
        )}
        {step === 5 && (
          <>
            <h2>Demo complete. No booking was sent.</h2>
            <p>No email will arrive.</p>
            <div>
              <Pair label="Club">{clubs[club].name}</Pair>
              <Pair label="Date">{date.short} 2027</Pair>
              <Pair label="Time">{time} · 45 min</Pair>
            </div>
            <p>Meet your coach at reception. Bring trainers and water.</p>
            <Link className="link" to="/">
              Back to home
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
