import type { Metadata } from 'next'
import Link from 'next/link'
import { Arrive, Chapter, Feature, Footer, Icon, IconList, Join, Nav, Photo, Road } from '@/components/ui'
import { communityRiders } from '@/lib/riders'
import { GroupScene, JoinScene, NearbyScene, PlanScene, RidingScene, RoutesScene, TrailScene, TrimScene, WeatherScene } from '@/components/scenes'

export const metadata: Metadata = { alternates: { canonical: '/' } }

/**
 * The home page's story (design/marketing/landing-story.md in the app repo, group-first since 2026-12-19):
 * a ride with your gang, small on purpose. Plan the stops before, find the places riders loved near you,
 * ride on one map with your eyes up, and keep everyone's story on one map after. Then: join us.
 * Every section pairs a real photo of riders with the app's own animation; icons only for lists.
 */
export default function Home() {
  const riders = communityRiders()
  return <>
    <header className="top"><Nav />
      <div className="hero hero--gang wrap">
        <div>
          <p className="kicker">Saturday, 6 am · Nandi Hills · <span className="kicker__seats">1 seat left</span></p>
          <h1>Ride together. Remember it together.</h1>
          <p>Plan the stops with your gang, ride on one map, and come home with everyone’s spots on the same road.</p>
          <Join />
          <p className="hero__fine">Small on purpose: 8 riders a ride. When it’s full, it’s full.</p>
        </div>
        <div className="hero__media">
          <img className="hero__photo" src="/img/gang-hero.webp" width={900} height={1200} fetchPriority="high" alt="Three riders stand by their motorcycles on a tree-lined road, helmets in hand." />
          <div className="hero__card"><JoinScene riders={riders} /></div>
        </div>
      </div></header><Road />
    <main id="main" className="panels wrap">
      <nav className="arc" aria-label="A group ride, start to finish">
        <a href="#before"><Icon name="time.svg" /><span><b>Before</b>Plan the stops</span></a>
        <a href="#near"><Icon name="spot.png" /><span><b>Near you</b>Stops riders loved</span></a>
        <a href="#ride"><Icon name="friends.png" /><span><b>On the road</b>One map, eyes up</span></a>
        <a href="#after"><Icon name="photo.svg" /><span><b>After</b>Everyone’s story</span></a>
      </nav>

      <Feature id="before" tone="yellow" time="Before · Saturday night" line="Who knows a good chai stop on the way?" title="Plan the stops together" href="/together"
        photo={<Photo src="/img/plan-phone.webp" w={900} h={1350} alt="A rider in a helmet, stopped on his motorcycle at the edge of a field, checks his phone." place="Hebbal flyover" from="Meeting point · 5:30 am" />}
        scene={<PlanScene />}>
        <p>Riders who joined suggest stops and roads, and vote. The host picks what goes on the route.</p>
        <IconList label="What a hosted ride says" items={[['spot.png', 'Meeting point'], ['time.svg', 'Time'], ['pace.svg', 'Pace'], ['friends.png', '8 seats']]} />
      </Feature>

      <section id="near" className="feature feature--feed" aria-labelledby="near-title">
        <div className="feature__text">
          <p className="chapter__time">Near you</p>
          <p className="chapter__line">“Where do riders stop around here?”</p>
          <h2 id="near-title">Stops riders loved, right where you are</h2>
          <p>Explore shows the places riders marked on rides they shared, nearest first, and who’s out riding now. Ride there, or host a ride to it.</p>
          <Link className="more" href="/together">More about this</Link>
        </div>
        <div className="feature__scene"><NearbyScene /></div>
        <div className="feed" role="list" aria-label="From rides riders shared">
          <div role="listitem"><Photo src="/img/stop-kmstone.webp" w={900} h={1200} alt="A smiling rider in riding gear sits on a km-stone beside an empty mountain highway." place="Km-stone on the Leh road" from="From Ashish’s ride" /></div>
          <div role="listitem"><Photo src="/img/stop-meadow.webp" w={900} h={1350} alt="A rider leans on his motorcycle in a meadow at the edge of a pine forest, helmet on the mirror." place="Meadow off the forest road" from="From Meera’s ride" /></div>
          <div role="listitem"><Photo className="photo--forest" src="/img/stop-forest.webp" w={1000} h={750} alt="Two motorcycles parked by a quiet road through the forest near Muthathi, a rider in a helmet standing at one of them." place="Forest road to Muthathi" from="From Rajan’s ride" /></div>
        </div>
      </section>

      <section id="ride" className="gang asphalt" aria-labelledby="ride-title">
        <figure className="step step--photo">
          <img src="/img/ride-group.webp" width={1600} height={700} loading="lazy" alt="Five riders in helmets ride in a line along an open highway, one of them waving." />
          <figcaption><p className="chapter__time">On the road · Sunday</p><h2 id="ride-title">Eyes up, together</h2></figcaption>
        </figure>
        <div className="pair">
          <div className="pair__cell">
            <h3>One map. One quiet line.</h3>
            <p>Talk over your intercom. Roadbird keeps everyone on one map and tells you who has dropped back. Nothing to tap.</p>
            <div className="pair__scene"><GroupScene /></div>
          </div>
          <div className="pair__cell">
            <h3>Saw something? Say “Mark spot”.</h3>
            <p>Keep riding; the place is kept. Name it over chai.</p>
            <p className="fine">Hands-free with a Bluetooth headset and your phone’s assistant.</p>
            <div className="pair__scene pair__scene--phone"><RidingScene /></div>
          </div>
        </div>
      </section>

      <Feature id="after" flip time="After · Sunday evening" line="Same road, and everyone remembers a different part of it." title="Everyone’s story, on one map" href="/together"
        photo={<Photo src="/img/ride-spiti.webp" w={1400} h={936} alt="A motorcycle with its riders on a gravel road below snow-dusted mountains in Spiti." place="Spiti, day three" from="Spots from 4 riders" />}
        scene={<TrailScene riders={riders} />}>
        <p>Every rider’s spots and songs land on the road where they happened. Tap a rider to see the ride their way.</p>
        <IconList label="Kept on the road where it happened" items={[['spot.png', 'Spots'], ['photo.svg', 'Photos'], ['song.svg', 'Songs'], ['friends.png', 'Who came']]} />
      </Feature>

      <Chapter size="panel--half" time="Every ride" title="Leave before the rain" tone="sand" href="/on-the-road" scene={<WeatherScene />}>
        <p>When to leave to beat the rain and the dark.</p>
      </Chapter>
      <Chapter size="panel--half" bleed time="Every ride" title="Take the road past your places" href="/on-the-road" scene={<RoutesScene />}>
        <p>The road past your wishlist, if it’s not much longer.</p>
      </Chapter>

      <Chapter flip bleed time="Always" line="Share the road you loved, not the gate you left from." title="Your home stays yours" href="/together" scene={<TrimScene />}>
        <p>Shared rides hide their first and last 500 m, and your privacy zones.</p>
      </Chapter>
      <ul className="promises" aria-label="Also">
        <li><Icon name="no-signal.svg" /><span><b>No signal?</b> It keeps recording.</span></li>
        <li><Icon name="call.svg" /><span><b>SOS:</b> hold for 2 s, call 112.</span></li>
      </ul>
      <Arrive riders={riders} />
    </main><Footer /></>
}
