import { useDemo } from '../../components/useDemo.js'
import { Link } from 'react-router'
import { clubs, sampleSessions } from '../../data/fitness.js'
import { timetable } from '../../components/navigation/destinations.js'

const day = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/London',
})

export default function HomeTimetable() {
  const { places } = useDemo()
  return (
    <section className="bg-off-white text-carbon" aria-labelledby="week-title">
      <div className="home-inner sample-week">
        <div>
          <h2 id="week-title">Timetable</h2>
          <p>
            Sample classes · <span className="inline-block">8–14 March 2027</span>
            <span className="block">Free trials have separate times.</span>
          </p>
        </div>
        <ul>
          {sampleSessions.map(session => {
            const club = clubs[session.club]
            return (
              <li key={session.id}>
                <time dateTime={`${session.date}T${session.time}`}>
                  <strong>{session.time}</strong>
                  {day.format(new Date(session.date))}
                </time>
                <div>
                  <h3>{session.title}</h3>
                  <p>{club.name} <span aria-hidden="true">/</span> {club.coach}</p>
                </div>
                <p className="session-level">{session.level}<span>{session.minutes} min</span></p>
                <p className="font-bold">{places(session)}</p>
              </li>
            )
          })}
        </ul>
        <Link className="home-link" to={timetable.to}>View timetable</Link>
      </div>
    </section>
  )
}
