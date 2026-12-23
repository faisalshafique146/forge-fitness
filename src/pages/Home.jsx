import HomeHero from '../features/home/HomeHero.jsx'
import HomeClubs from '../features/home/HomeClubs.jsx'
import HomeTimetable from '../features/home/HomeTimetable.jsx'
import HomeMemberships from '../features/home/HomeMemberships.jsx'
import HomeTrialInvitation from '../features/home/HomeTrialInvitation.jsx'

import '../features/home/home.css'

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeClubs />
      <HomeTimetable />
      <HomeMemberships />
      <HomeTrialInvitation />
    </>
  )
}
