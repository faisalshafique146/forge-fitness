import { Link } from 'react-router'
import { clubs } from '../../data/fitness.js'
import { timetable } from '../../components/navigation/destinations.js'

export default function HomeClubs() {
  return (
    <section className="bg-surface-raised" aria-labelledby="clubs-title">
      <div className="home-inner club-directory">
        <div>
          <h2 id="clubs-title">London clubs</h2>
          <p>No lifting experience needed. Meet at reception and a coach will guide your first visit.</p>
        </div>
        <picture>
          <source
            type="image/avif"
            srcSet="/clubs/coach-480.avif 480w, /clubs/coach-780.avif 780w, /clubs/coach-1080.avif 1080w, /clubs/coach-1536.avif 1536w"
            sizes="(min-width: 72rem) min(72vw, 67.5rem), (min-width: 34rem) and (max-height: 30rem) min(50vw, 30rem), min(100vw, 45rem)"
          />
          <img
            src="/clubs/coach.webp"
            alt="One person demonstrates a squat while another watches in the gym."
            width="1536" height="1024" loading="lazy" decoding="async"
          />
        </picture>
        <div>
          <ul>
            {Object.entries(clubs).map(([id, club]) => (
              <li key={id}>
                <div>
                  <h3>{club.name}</h3>
                  <p>{club.focus}<span>Coach {club.coach}</span></p>
                </div>
                <Link className="home-link" to={`${timetable.to}?club=${id}`}>
                  Classes<span className="sr-only"> at {club.name}</span>
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M0 10H18M10 2L18 10L10 18" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="home-link" to="/clubs">Compare clubs</Link>
        </div>
      </div>
    </section>
  )
}
