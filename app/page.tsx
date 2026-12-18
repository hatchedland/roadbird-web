import type { Metadata } from 'next'
import Link from 'next/link'
import { Arrive, Chapter, Footer, Icon, IconList, Join, Nav, Road } from '@/components/ui'
import { communityRiders } from '@/lib/riders'
import { JoinScene, MemoryScene, RidingScene, RoutesScene, TrailScene, TrimScene, WeatherScene } from '@/components/scenes'

export const metadata: Metadata = { alternates: { canonical: '/' } }

/**
 * The home page's story (design/marketing/landing-story.md in the app repo): you passed it, you said it,
 * it's kept, you took the gang back, and everyone's version is on one map. Then: join us.
 */
export default function Home() {
  const riders = communityRiders()
  return <>
    <header className="top"><Nav />
      <div className="hero wrap">
        <div>
          <p className="kicker">That waterfall in the mist, gone in a second.</p>
          <h1>Say “Mark spot”. Keep riding.</h1>
          <p>The riders’ app that remembers every place worth stopping for.</p>
          <Join />
          <p className="hero__fine">Hands-free with a Bluetooth headset and your phone’s assistant.</p>
        </div>
        <RidingScene />
      </div></header><Road />
    <main id="main" className="panels wrap">
      <figure className="moment">
        <img src="/img/ride-munnar.webp" width={1600} height={900} alt="A rider in a helmet sits on his motorcycle at a roadside wall, looking out over misty green hills in Munnar." />
        <figcaption><Icon name="spot.png" /><span><b>Viewpoint above Munnar</b>Saved at 6:40 am · named over chai</span></figcaption>
      </figure>
      <Chapter time="7:00 pm" line="That song was playing when the valley opened up." title="The ride, kept whole" tone="sand" href="/after-the-ride" scene={<MemoryScene />} bleed>
        <IconList label="Kept on the road where it happened" items={[['spot.png', 'Spots'], ['photo.svg', 'Photos'], ['song.svg', 'Songs'], ['friends.png', 'Who came']]} />
      </Chapter>

      <Chapter size="panel--half" time="Next ride" title="Leave before the rain" tone="yellow" href="/on-the-road" scene={<WeatherScene />}>
        <p>When to leave to beat the rain and the dark.</p>
      </Chapter>
      <Chapter size="panel--half" bleed time="Next ride" title="Take the road past your places" href="/on-the-road" scene={<RoutesScene />}>
        <p>The road past your wishlist, if it’s not much longer.</p>
      </Chapter>

      <section className="gang asphalt" aria-labelledby="gang">
        <div className="gang__head">
          <p className="chapter__time">The gang</p>
          <h2 id="gang">Go back, and bring everyone</h2>
          <p>Plan it, ride it, keep it. Together.</p>
        </div>
        <div className="step">
          <div className="step__text">
            <p className="chapter__time">Saturday night</p>
            <p className="chapter__line">“Sunrise at Nandi Hills. Who’s in?”</p>
            <h3>Host it. They join in one tap.</h3>
            <IconList label="What a hosted ride says" items={[['spot.png', 'Meeting point'], ['time.svg', 'Time'], ['pace.svg', 'Pace'], ['friends.png', 'Friends or public']]} />
          </div>
          <div className="step__scene"><JoinScene riders={riders} /></div>
        </div>
        <figure className="step step--photo">
          <img src="/img/ride-group.webp" width={1600} height={700} loading="lazy" alt="Five riders in helmets ride in a line along an open highway, one of them waving." />
          <figcaption><p className="chapter__time">Sunday, on the road</p><p>One map, one quiet line: <b>“Asha 1.4 km behind.”</b></p></figcaption>
        </figure>
        <div className="step step--flip">
          <div className="step__text">
            <p className="chapter__time">Sunday evening</p>
            <p className="chapter__line">“Same road, and everyone remembers a different part of it.”</p>
            <h3>Same road, everyone’s story</h3>
            <p>Every rider’s spots and songs on one map. Tap a rider to see it their way.</p>
            <Link className="more" href="/together">More about riding together</Link>
          </div>
          <div className="step__scene step__scene--map"><TrailScene riders={riders} /></div>
        </div>
      </section>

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
