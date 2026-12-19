import type { Metadata } from 'next'
import { Arrive, Footer, Icon, Moment, Next, Top } from '@/components/ui'
import { RidingScene, WeatherScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'On the road', description: 'Mark a spot by voice and leave before the rain. SOS held for two seconds, and it records with no signal. Your eyes stay on the road.', alternates: { canonical: '/on-the-road' } }
export default function Page() {
  return <><Top here="/on-the-road" title="Eyes on the road" text="Plan it before you leave, then forget the phone. The riding screen never asks for your attention." />
    <main id="main" className="panels wrap">
      <Moment portrait title="Mark a spot without looking" photo="/img/stop-flatlay-close.webp" focus="50% 30%" alt="Seen from above, a rider in full gear lies on a red tiled floor beside his loaded adventure motorcycle." scene={<RidingScene />}>
        <p>Say “Mark spot in Roadbird” through your headset. A chime says it’s saved.</p>
      </Moment>
      <Moment title="Leave before the rain" photo="/img/kannur-beach.webp" alt="Two riders on their motorcycles face each other on a wet beach under a grey sky." scene={<WeatherScene />}>
        <p>When to leave to beat the rain and arrive in daylight.</p>
      </Moment>
      <ul className="promises" aria-label="Also">
        <li><Icon name="call.svg" /><span><b>SOS, held for 2 s.</b> Call 112, or send where you are.</span></li>
        <li><Icon name="no-signal.svg" /><span><b>No signal?</b> It keeps recording.</span></li>
      </ul>
      <Next href="/after-the-ride" text="Next stop" title="After the ride" /><Arrive />
    </main><Footer /></>
}
