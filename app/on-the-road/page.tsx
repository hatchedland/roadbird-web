import type { Metadata } from 'next'
import { Arrive, Footer, Next, Panel, Top } from '@/components/ui'
import { OfflineScene, RidingScene, RoutesScene, SosScene, WeatherScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'On the road', description: 'Mark a spot by voice, leave before the rain and take the road past your places. Your eyes stay on the road.', alternates: { canonical: '/on-the-road' } }
export default function Page() {
  return <><Top here="/on-the-road" title="Eyes on the road" text="Plan it before you leave, then forget the phone. The riding screen never asks for your attention." />
    <main id="main" className="panels wrap">
      <Panel size="panel--side" tone="yellow" title="Leave before the rain" scene={<WeatherScene />}><p>Rain, storms, wind, heat and nightfall for the next twelve hours, with what to do about them.</p><p>It counts down to sunset, works out how long the ride takes at your own pace, stops included, and when to leave to make it in daylight.</p></Panel>
      <Panel size="panel--side" bleed title="Take the road with the good stops" scene={<RoutesScene />}><p>Up to three routes, and Roadbird opens on the Rider’s pick: the one past your wishlist, places you loved and where other riders stop, as long as it’s not much longer than the fastest.</p><p>Tap another road to ride that one instead.</p></Panel>
      <Panel size="panel--side" tone="asphalt" title="Mark a spot without looking" scene={<RidingScene />}><p>Say “Mark spot in Roadbird” to your phone’s assistant, through your helmet headset. A chime tells you it’s saved. Name it later, over chai.</p><p>Stop, and a big Mark spot button grows between Back and End. On the move it stays out of the way: your speed, the road behind you and the weather coming.</p><p>Back pauses the ride and tucks it into a small bar above the tabs. Ride off and it carries on recording; when you pause, it asks you to name the spots you just marked.</p></Panel>
      <Panel size="panel--half" tone="sand" bleed title="SOS, held for two seconds" scene={<SosScene />}><p>Long enough that a bump can't set it off. Then call 112, or send someone exactly where you are.</p></Panel>
      <Panel size="panel--half" bleed title="No signal, no problem" scene={<OfflineScene />}><p>Rides keep recording in the ghats and the hills, and sync when you're back in range.</p></Panel>
      <Next href="/after-the-ride" text="Next stop" title="After the ride" /><Arrive />
    </main><Footer /></>
}
