import ActionLink from '../../components/ui/ActionLink.jsx'
import { timetable, trial } from '../../components/navigation/destinations.js'

import HeroMedia from './HeroMedia.jsx'
import './hero.css'

export default function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="home-hero relative isolate px-gutter">
      <HeroMedia />
      <div className="hero-content mx-auto max-w-mobile text-center cinematic:mx-0 cinematic:max-w-none cinematic:text-left">
        <h1 id="hero-title" className="hero-title">
          Your first lift starts here.
        </h1>
        <p className="hero-copy mx-auto mt-5 max-w-[29ch] text-lead text-balance cinematic:mx-0 cinematic:max-w-copy cinematic:text-pretty">
          A coach will show you around and guide your first session at one of our three London clubs.
        </p>
        <div className="hero-actions mt-6 flex flex-col items-center gap-y-3 cinematic:flex-row cinematic:flex-wrap">
          <ActionLink to={trial.to} primary className="hero-trial w-full max-w-[18rem] cinematic:w-auto">
            Book a Free Trial
          </ActionLink>
          <p className="font-medium cinematic:order-last cinematic:w-full">
            45 minutes. No card needed.
          </p>
          <ActionLink to={timetable.to}>View timetable</ActionLink>
        </div>
      </div>
    </section>
  )
}
