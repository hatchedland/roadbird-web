import type { Metadata } from 'next'
import { Arrive, Footer, Icon, Join, Moment, Nav, Photo, Road } from '@/components/ui'
import { communityRiders } from '@/lib/riders'
import { GroupScene, JoinScene, PlanScene, RidingScene, TrailScene } from '@/components/scenes'

export const metadata: Metadata = { alternates: { canonical: '/' } }

/**
 * The home page's story (design/marketing/landing-story.md in the app repo, group-first since 2026-12-19):
 * a ride with your gang, small on purpose, or a ride near you with riders you haven't met yet. Plan the stops before, find the places riders loved near you,
 * ride on one map with your eyes up, and keep everyone's story on one map after. Then: join us.
 * Every section pairs a real photo of riders with the app's own animation; icons only for lists.
 */
export default function Home() {
  const riders = communityRiders()
  return <>
    <Nav /><header className="top">
      <div className="hero hero--gang wrap">
        <div>
          <p className="kicker">Coming soon · iPhone and Android</p>
          <h1><span>Ride together.</span> <span>Remember it together.</span></h1>
          <p>Bring your gang, or find riders near you. Plan the stops, ride on one map, and come home with everyone’s spots on the same road.</p>
          <Join />
          <p className="soon">Not on the stores yet. Join and you’ll hear the day it’s out.</p>
        </div>
        <div className="hero__media">
          <img className="hero__photo" src="/img/kannur-beach.webp" width={1280} height={960} fetchPriority="high" alt="Two riders on their motorcycles face each other on a wet beach, the sea behind them." />
        </div>
      </div></header><Road />
    <main id="main" className="panels wrap">

      <Moment id="find" flip time="No gang yet?" title="Find a ride near you. Join in one tap." photo="/img/gang-hero.webp" alt="Three riders stand by their motorcycles on a tree-lined road, helmets in hand." scene={<JoinScene riders={riders} />}>
        <p>Riders post open rides: where they meet, when, and how fast. Tap Join and you’re in the group.</p>
        <p>See who’s out riding near you right now, and find riders who like the roads you do.</p>
      </Moment>

      <Moment id="before" time="Saturday night" title="Plan the stops together" photo="/img/plan-vstrom.webp" focus="50% 62%" alt="A rider in a helmet checks his phone beside three adventure motorcycles parked by a pine forest." scene={<PlanScene />}>
        <p>Riders suggest stops and vote. The host picks.</p>
      </Moment>

      <section id="near" className="feature feature--feed" aria-labelledby="near-title">
        <div className="feature__text">
          <p className="chapter__time">Near you</p>
          <h2 id="near-title">Stops riders loved, right where you are</h2>
          <p>Roadbird shows places worth riding to that you haven’t been, and says why: a friend gave it 5 stars, or riders stopped there.</p>
        </div>
        <div className="feed" role="list" aria-label="From rides riders shared">
          <div role="listitem"><Photo src="/img/stop-lake-sandeep.webp" w={1200} h={1600} alt="A rider with arms wide open on red earth by a lake, clouds low over the hills." place="Lake under the clouds" from="From Sandeep’s ride" /></div>
          <div role="listitem"><Photo src="/img/stop-waterfall.webp" w={900} h={1200} alt="A rider in a rain jacket looks down at a tall waterfall falling into a green gorge." place="Waterfall off the ghat road" from="From Ashish’s ride" /></div>
          <div role="listitem"><Photo className="photo--forest" src="/img/stop-forest.webp" w={1000} h={750} alt="Two motorcycles parked by a quiet road through the forest near Muthathi, a rider in a helmet standing at one of them." place="Forest road to Muthathi" from="From Rajan’s ride" /></div>
        </div>
      </section>

      <Moment id="ride" flip time="Sunday, on the road" title="One map. Eyes up." photo="/img/ride-group.webp" alt="Five riders in helmets ride in a line along an open highway, one of them waving." scene={<GroupScene />}>
        <p>One quiet line says who has dropped back.</p>
      </Moment>

      <Moment time="Saw something?" title="Say “Mark spot”. Keep riding." photo="/img/kannur-beach.webp" alt="Two riders on their motorcycles face each other on a wet beach, the sea behind them." scene={<RidingScene />}>
        <p>Name it later, over chai.</p>
      </Moment>

      <Moment id="after" stacked time="Sunday evening" title="Everyone’s story, on one map" photo="/img/gang-five.webp" alt="Five riders in helmets sit on their adventure motorcycles side by side on a road lined with palm trees." scene={<TrailScene riders={riders} />}>
        <p>Everyone’s spots and photos, where they happened.</p>
      </Moment>

      <ul className="promises" aria-label="Also">
        <li><Icon name="rain.svg" /><span><b>Rain on the way?</b> It tells you when to leave.</span></li>
        <li><Icon name="home.svg" /><span><b>Your home stays hidden.</b> Shared rides skip the first and last 500 m.</span></li>
        <li><Icon name="no-signal.svg" /><span><b>No signal?</b> It keeps recording.</span></li>
        <li><Icon name="call.svg" /><span><b>SOS:</b> hold for 2 s, call 112.</span></li>
      </ul>
      <Arrive riders={riders} />
    </main><Footer /></>
}
