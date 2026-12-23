import ActionLink from '../../components/ui/ActionLink.jsx'
import { trial } from '../../components/navigation/destinations.js'

export default function HomeTrialInvitation() {
  return (
    <section className="home-inner home-invite" aria-labelledby="invite-title">
      <div>
        <h2 id="invite-title">Train with a coach</h2>
        <p>Your 45-minute trial won't start a subscription.</p>
      </div>
      <ActionLink primary to={trial.to}>Book a Free Trial</ActionLink>
    </section>
  )
}
