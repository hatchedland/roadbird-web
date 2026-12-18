import type { Metadata } from 'next'
import { Arrive, Footer, Icon, Next, Panel, Top } from '@/components/ui'
import { RidingScene, WeatherScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'On the road', description: 'Mark a spot by voice and leave before the rain. SOS held for two seconds, and it records with no signal. Your eyes stay on the road.', alternates: { canonical: '/on-the-road' } }
export default function Page() {
  return <><Top here="/on-the-road" title="Eyes on the road" text="Plan it before you leave, then forget the phone. The riding screen never asks for your attention." />
    <main id="main" className="panels wrap">
      <Panel size="panel--side" tone="asphalt" title="Mark a spot without looking" scene={<RidingScene />}><p>Say “Mark spot in Roadbird” to your phone’s assistant, through your helmet headset. A chime tells you it’s saved. Name it later, over chai.</p><p>Stop, and a big Mark spot button grows on the screen. On the move it stays out of the way.</p></Panel>
      <Panel size="panel--side" tone="yellow" title="Leave before the rain" scene={<WeatherScene />}><p>Rain, storms, wind, heat and nightfall for the next twelve hours. It works out how long the ride takes at your own pace, stops included, and when to leave to arrive in daylight.</p></Panel>
      <ul className="promises" aria-label="Also">
        <li><Icon name="call.svg" /><span><b>SOS, held for 2 s</b> so a bump can’t set it off. Then call 112, or send where you are.</span></li>
        <li><Icon name="no-signal.svg" /><span><b>No signal?</b> It keeps recording in the ghats, and syncs back in range.</span></li>
      </ul>
      <Next href="/after-the-ride" text="Next stop" title="After the ride" /><Arrive />
    </main><Footer /></>
}
