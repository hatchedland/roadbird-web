import type { Metadata } from 'next'
import { Arrive, Footer, Moment, Next, Top } from '@/components/ui'
import { AskScene, GroupScene, JoinScene, TrimScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'Together', description: 'Host a ride, ride it as a group and keep it for everyone who came. Your home stays yours.', alternates: { canonical: '/together' } }
export default function Page() {
  return <><Top here="/together" title="Good roads are better shared" text="Find a ride, ride it as a group, and keep your home to yourself." />
    <main id="main" className="panels wrap">
      <Moment title="Host a ride, or join one" photo="/img/gang-hero.webp" alt="Three riders stand by their motorcycles on a tree-lined road, helmets in hand." scene={<JoinScene />}>
        <p>A meeting point, a time, a pace. Others join in one tap.</p>
      </Moment>
      <Moment flip title="You both want to go" photo="/img/plan-phone.webp" focus="50% 35%" alt="A rider in a helmet sits on a parked motorcycle, looking at a phone." scene={<AskScene />}>
        <p>See the places you and a friend both have on your lists. Ask to ride along, and pick a day.</p>
      </Moment>
      <Moment title="Nobody gets left behind" photo="/img/ride-group.webp" alt="Five riders in helmets ride in a line along an open highway, one of them waving." scene={<GroupScene />}>
        <p>Everyone on one map. Nothing to tap.</p>
      </Moment>
      <Moment flip title="Where you live stays yours" photo="/img/stop-forest.webp" alt="Two motorcycles parked by a quiet road through the forest near Muthathi." scene={<TrimScene />}>
        <p>Shared rides hide their first and last 500 m, and your privacy zones. Your list of spots is private until you choose to show it.</p>
      </Moment>
      <Next href="/on-the-road" text="From the start" title="On the road" /><Arrive />
    </main><Footer /></>
}
