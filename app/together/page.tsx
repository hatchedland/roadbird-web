import type { Metadata } from 'next'
import { Arrive, Footer, Next, Panel, Top } from '@/components/ui'
import { GroupScene, JoinScene, NumbersScene, TrimScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'Together', description: 'Host a ride, ride it as a group and keep it for everyone who came. Your home stays yours.', alternates: { canonical: '/together' } }
export default function Page() {
  return <><Top here="/together" title="Good roads are better shared" text="Find a ride, ride it as a group, and keep your home to yourself." />
    <main id="main" className="panels wrap">
      <Panel size="panel--side" tone="yellow" title="Host a ride, or join one" scene={<JoinScene />}><p>Set a meeting point, a time and a pace. Others join in one tap.</p><p>Explore also shows rides other riders made public, and any stop on them can go on your wishlist.</p></Panel>
      <Panel size="panel--half" tone="asphalt" bleed title="Nobody gets left behind" scene={<GroupScene />}><p>Everyone in the group is on one map, with one line to say who has dropped back. Nothing to tap.</p></Panel>
      <Panel size="panel--half" tone="sand" title="The group's ride, and yours" scene={<NumbersScene />}><p>Back home, see how the group did together, then each rider's own numbers.</p></Panel>
      <Panel size="panel--side" title="Where you live stays yours" bleed scene={<TrimScene />}><p>The first and last 500 m of every ride you share are removed unless you turn that off, and so is anything inside your privacy zones.</p><p>Friends only, or public: you choose for your page and for each ride.</p></Panel>
      <Next href="/on-the-road" text="From the start" title="On the road" /><Arrive />
    </main><Footer /></>
}
