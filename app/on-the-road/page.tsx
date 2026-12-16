import type { Metadata } from 'next'
import { Arrive, Footer, Next, Panel, Top } from '@/components/ui'
import { OfflineScene, RidingScene, SosScene, WeatherScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'On the road', description: 'Weather drawn as a road, one-tap spots, SOS and rides that record with no signal.' }
export default function Page() {
  return <><Top here="/on-the-road" title="Eyes on the road" text="Plan it before you leave, then forget the phone. The riding screen never asks for your attention." />
    <main id="main" className="panels wrap">
      <Panel size="panel--side" tone="yellow" title="Leave before the rain" scene={<WeatherScene />}><p>Rain, storms, wind, heat and nightfall for the next twelve hours, with what to do about them.</p><p>It also works out how long the ride takes at your own pace, stops included, and when to leave to make it in daylight.</p></Panel>
      <Panel size="panel--side" tone="asphalt" title="Mark a spot without looking" scene={<RidingScene />}><p>One big button saves where you are. Name it later, over chai.</p><p>Your speed, the road behind you and the weather coming. Nothing else moves, and nothing needs a second tap.</p></Panel>
      <Panel size="panel--half" tone="sand" bleed title="SOS, held for two seconds" scene={<SosScene />}><p>Long enough that a bump can't set it off. Then call 112, or send someone exactly where you are.</p></Panel>
      <Panel size="panel--half" bleed title="No signal, no problem" scene={<OfflineScene />}><p>Rides keep recording in the ghats and the hills, and sync when you're back in range.</p></Panel>
      <Next href="/after-the-ride" text="Next stop" title="After the ride" /><Arrive />
    </main><Footer /></>
}
