'use client'
import { along, ease, on, part, q, reveal, say, type Draw } from './scene'
import { FaceIn, Map, Route, Up, type Face } from './scenes'
import { Glyph, Lift, Phone, lift } from './phone'

/** The app's screens on the home page, in its light theme. Names, places and rides are made up. */

const CREW: Face[] = ['Rajan', 'Ashish', 'Meera', 'Dev', 'Sana', 'Vikram'].map((name) => ({ name }))
const Avatar = ({ face }: { face: Face }) => <b className="ava"><FaceIn face={face} /></b>
const Stars = () => <span className="stars">{[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 24 24"><path d="M12 2.500l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.700l-6.100 3.400 1.400-6.800L2.200 9.600l6.900-.8Z" /></svg>)}</span>
/** Colour is the type of spot, as on the app's maps. */
const Spot = ({ className, fill, kind, by }: { className: string; fill: string; kind: 'view' | 'chai' | 'fort'; by?: string }) => (
  <g className={className}><g className="pin">
    <path d="M0 0-8-13A18 18 0 1 1 8-13Z" style={{ fill }} stroke="#1B1A17" strokeWidth="5" /><path d="M0 0-8-13A18 18 0 1 1 8-13Z" style={{ fill }} stroke="#fff" strokeWidth="2.500" />
    <g className="spot__sign" transform="translate(0 -29)">{kind === 'view' ? <><path d="M-10 7-3-4 2 3 5-1 10 7Z" /><circle cx="6" cy="-6" r="2.200" /></> : kind === 'chai' ? <><path d="M-6-2H6L4.500 8h-9Z" /><path className="steam" d="M-3-9q2 2 0 4M2-9q2 2 0 4" /></> : <path d="M-9 8V0h3v-5h3v-4h6v4h3v5h3v8Z" />}</g>
    {by && <g transform="translate(14 -42)"><circle r="8" fill="#1B1A17" stroke="#fff" strokeWidth="1.500" /><text y="3.500" textAnchor="middle" className="spot__by">{by}</text></g>}
  </g></g>
)

// The ride afterwards: everyone's spots on one road, and what they said about one of them.
const PINS = [['s1', 0.24], ['s2', 0.55], ['s3', 0.7]] as const
const story: Draw = (p, el) => {
  reveal(el, '.casing,.route', p > 0.97 ? 1 : ease(part(p, 0, 0.2)))
  const pick = p < 0.62 ? 0 : p < 0.8 ? 2 : 0
  el.querySelectorAll('.who-row > span').forEach((n, i) => n.classList.toggle('on', i === pick))
  PINS.forEach(([c, at], i) => { along(el, '.map__main', `.${c}`, at); on(el, `.${c}`, p > 0.1 + i * 0.05 && (pick === 0 || c === 's1')) })
  lift(el, '.l1', p > 0.2); lift(el, '.l2', p > 0.28)
}
export const StoryPhone = ({ riders = [] }: { riders?: Face[] }) => {
  const [a, b] = [...riders, ...CREW]
  return (
    <Phone draw={story} seconds={14} still={0.4} className="p-story" label={`A finished group ride on one map: the road in yellow, with a chai stall, a fort and a viewpoint that three riders marked. A drawer shows the chai stall, with ${a.name}'s line: order the ginger chai, park at the back.`}
      lifts={<>
        <Lift className="l1"><Avatar face={a} /><span><b>“Order the ginger chai”</b><small>{a.name}, km 23</small></span></Lift>
        <Lift className="l2" photo><img src="/img/phone/stop-paddy-dusk.webp" alt="" loading="lazy" /><span>Paddy road, 6:12 PM</span></Lift>
      </>}>
      <div className="p-map p-map--full"><Map><Route /><Spot className="s1" fill="#B3470F" kind="chai" by="2" /><Spot className="s2" fill="#A3215F" kind="fort" by={b.name[0]} /><Spot className="s3" fill="#6B3FA0" kind="view" /></Map></div>
      <div className="who-row"><span><i className="who-all"><svg viewBox="0 0 24 24"><path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 2c-2.300 0-7 1.200-7 3.500V19h14v-2.500C15 14.200 10.300 13 8 13Zm8 0h-1c1.200.8 2 2 2 3.500V19h6v-2.500c0-2.300-4.700-3.500-7-3.500Z" /></svg></i>Group</span><span><Avatar face={{ name: 'You' }} />You</span><span><Avatar face={a} />{a.name}</span><span><Avatar face={b} />{b.name}</span></div>
      <div className="sheet">
        <div className="sheet__top"><i className="tile tile--round"><svg viewBox="-12 -12 24 24"><path d="M-6-2H6L4.500 8h-9ZM-3-9q2 2 0 4M2-9q2 2 0 4" /></svg></i><div><b className="t2">Chai stall, Airport Road</b><small>Food &amp; chai · km 23 · 4 photos</small></div></div>
        <div className="said"><Avatar face={{ name: 'You' }} /><div><b>You</b> <small>5:56 AM</small><span>Opens at 5, the bun maska goes first</span></div></div>
        <div className="said"><Avatar face={a} /><div><b>{a.name}</b> <small>5:58 AM</small><span>Order the ginger chai, park at the back</span></div></div>
        <div className="strip"><img src="/img/phone/stop-meadow.webp" alt="" loading="lazy" /><img src="/img/phone/stop-river.webp" alt="" loading="lazy" /><img src="/img/phone/stop-pool.webp" alt="" loading="lazy" /></div>
      </div>
    </Phone>
  )
}

// Explore's map on Rides: a hosted ride, and one tap to join it.
const HOSTED = 'M-20 300C60 270 70 210 130 216S220 270 262 232 300 140 380 128'
const find: Draw = (p, el) => {
  const going = p > 0.42 && p < 0.97
  reveal(el, '.casing,.route', 1)
  on(el, '.btn', p > 0.35 && p < 0.42, 'press')
  on(el, '.btn', going, 'done')
  say(el, '.btn span', going ? 'You’re going' : 'Join ride')
  say(el, '.count8', going ? '7 of 8 going' : '6 of 8 going')
  on(el, '.ava--you', going)
  lift(el, '.l1', p > 0.12); lift(el, '.l2', p > 0.46)
}
export const FindPhone = ({ riders = [] }: { riders?: Face[] }) => {
  const faces = [...riders, ...CREW].slice(0, 6)
  return (
    <Phone draw={find} seconds={9} still={0.7} className="p-find" label={`Explore's map of rides near you, with a ride to Kannur hosted by ${faces[0].name}: Sunday at 5:30 AM, meeting at Kengeri, steady pace. Tapping Join ride makes it 7 of 8 going.`}
      lifts={<>
        <Lift className="l1"><i className="live-dot" /><span><b>Ashish is riding</b><small>near Hosur, right now</small></span></Lift>
        <Lift className="l2"><i className="tick"><Glyph name="check" /></i><span><b>You’re going</b><small>Sunday, 5:30 AM</small></span></Lift>
      </>}>
      <div className="bar-row"><span className="seg"><i>All</i><i className="on">Map</i></span><i className="round"><Glyph name="bell" /></i></div>
      <div className="search-row"><span className="field"><Glyph name="search" />Search rides</span><i className="round round--sand"><Glyph name="filter" /></i></div>
      <div className="p-map p-map--find"><Map road={HOSTED}><Route road={HOSTED} /><g transform="translate(196 246)"><circle r="21" fill="#1B1A17" stroke="#fff" strokeWidth="3" /><g className="spot__sign" transform="translate(0 1)"><circle cx="-5" cy="-5" r="3.500" /><circle cx="5" cy="-5" r="3.500" /><path d="M-12 8q0-7 7-7t7 7ZM4 8q0-5-2-6 1-1 3-1 7 0 7 7Z" /></g></g></Map>
        <span className="seg seg--over"><i>Spots</i><i className="on">Rides</i></span></div>
      <div className="sheet">
        <b className="t1">Ride to Kannur</b>
        <div className="host"><Avatar face={faces[0]} />Hosted by {faces[0].name}<em>Public</em></div>
        <div className="btn"><span>Join ride</span></div>
        <div className="fact"><Glyph name="clock" />Sunday · 5:30 AM</div>
        <div className="fact"><Glyph name="flag" />Meet at Kengeri, Mysuru Road</div>
        <b className="t2 count8">6 of 8 going</b>
        <div className="crew-row">{faces.map((f) => <Avatar key={f.name} face={f} />)}<b className="ava ava--you">Y</b></div>
      </div>
    </Phone>
  )
}

// The night before: riders suggest stops and vote, and the host puts one on the way.
const plan: Draw = (p, el) => {
  const voted = p > 0.2 && p < 0.97, added = p > 0.52 && p < 0.97
  on(el, '.idea1 .up', voted)
  on(el, '.idea1 .up', p > 0.15 && p < 0.21, 'press')
  say(el, '.idea1 .votes', voted ? '3 votes' : '2 votes')
  on(el, '.idea1', added, 'gone'); on(el, '.way__new', added)
  lift(el, '.l1', p > 0.22); lift(el, '.l2', p > 0.34)
}
export const PlanPhone = () => (
  <Phone draw={plan} seconds={10} still={0.8} className="p-plan" label="The plan of a hosted ride to Kannur. Breakfast at Maddur gets a third vote, and the host adds it to the way between the meeting point and the beach."
    lifts={<>
      <Lift className="l1"><i className="tick tick--ink"><Up /></i><span><b>Breakfast at Maddur</b><small>Ashish’s idea · 3 votes</small></span></Lift>
      <Lift className="l2"><Avatar face={{ name: 'Meera' }} /><span><b>Ghat road via Coorg?</b><small>Meera suggests a road</small></span></Lift>
    </>}>
    <div className="back-row"><Glyph name="back" /><Glyph name="share" /></div>
    <b className="t0">Ride to Kannur</b>
    <div className="host host--page"><Avatar face={{ name: 'Rajan' }} />Hosted by Rajan · 7 going</div>
    <b className="t2 pad">On the way</b>
    <div className="way">
      <div><b>Kengeri, Mysuru Road</b><small>Meet · Sunday, 5:30 AM</small></div>
      <div className="way__new"><b>Breakfast at Maddur</b><small>Ashish’s idea</small></div>
      <div><b>Payyambalam Beach, Kannur</b><small>Arrive about 3:40 PM</small></div>
    </div>
    <b className="t2 pad">Suggestions</b>
    <div className="ideas">
      <div className="idea1"><Avatar face={{ name: 'Ashish' }} /><span><b>Breakfast at Maddur</b><small className="votes">2 votes</small></span><i className="up"><Up /></i></div>
      <div><Avatar face={{ name: 'Meera' }} /><span><b>Ghat road via Coorg</b><small>1 vote</small></span><i className="up"><Up /></i></div>
      <div><Avatar face={{ name: 'Dev' }} /><span><b>Tea at Virajpet</b><small>1 vote</small></span><i className="up"><Up /></i></div>
    </div>
  </Phone>
)

// The Ride tab's feed: places friends loved.
const near: Draw = (p, el) => {
  const y = ease(part(p, 0.4, 0.54)) - ease(part(p, 0.9, 0.99))
  q(el, '.feed-in').style.transform = `translateY(${-35 * y}em)`
  on(el, '.heart', p > 0.24 && p < 0.97)
  say(el, '.likes', p > 0.24 && p < 0.97 ? '10' : '9')
  lift(el, '.l1', p > 0.1); lift(el, '.l2', p > 0.18); lift(el, '.l3', p > 0.28)
}
const Post = ({ who, when, src, name, where, likes, first }: { who: string; when: string; src: string; name: string; where: string; likes: string; first?: boolean }) => (
  <div className="post-in"><div className="post-in__who"><Avatar face={{ name: who }} /><span><b>{who}</b><small>{when}</small></span></div>
    <img src={src} alt="" loading="lazy" /><div className="post-in__text"><b className="t2">{name}</b><small>{where}</small><Stars />
      <span className="post-in__like"><svg viewBox="0 0 24 24" className={first ? 'heart' : ''}><path d="M12 20.500S3 15.200 3 8.900C3 6 5.200 4 7.700 4 9.500 4 11 5 12 6.500 13 5 14.500 4 16.300 4 18.800 4 21 6 21 8.900c0 6.300-9 11.600-9 11.600Z" /></svg><i className={first ? 'likes' : ''}>{likes}</i></span></div></div>
)
export const NearPhone = () => (
  <Phone draw={near} seconds={12} still={0.3} className="p-near" label="The feed called From the road: Sandeep gave a lake under the clouds 5 stars, with a photo, and Ashish a waterfall off the ghat road."
    lifts={<>
      <Lift className="l1" photo><img src="/img/phone/stop-waterfall.webp" alt="" loading="lazy" /><span>Waterfall off the ghat road</span></Lift>
      <Lift className="l2" photo><img src="/img/phone/stop-forest.webp" alt="" loading="lazy" /><span>Forest road to Muthathi</span></Lift>
      <Lift className="l3"><i className="tick tick--ink"><Glyph name="star" /></i><span><b>Want to go</b><small>On your wishlist</small></span></Lift>
    </>}>
    <div className="feed-in">
      <div className="feed-in__head"><b className="t1">From the road</b><em>Share a place</em></div>
      <span className="seg seg--wide"><i className="on">All</i><i>Mine</i><i>Friends</i></span>
      <Post first who="Sandeep" when="Yesterday, 5:40 PM" src="/img/phone/stop-lake-sandeep.webp" name="Lake under the clouds" where="Viewpoint near Sakleshpur" likes="9" />
      <Post who="Ashish" when="Sunday, 11:20 AM" src="/img/phone/stop-waterfall.webp" name="Waterfall off the ghat road" where="Nature near Madikeri" likes="14" />
    </div>
  </Phone>
)

// A ride's own page: its map, its stops with everyone's photos, and how it was.
const after: Draw = (p, el) => {
  reveal(el, '.casing,.route', p > 0.97 ? 1 : ease(part(p, 0, 0.22)))
  const x = ease(part(p, 0.42, 0.5)) + ease(part(p, 0.66, 0.74)) - 2 * ease(part(p, 0.92, 0.99))
  q(el, '.stops').style.transform = `translateX(${-25.5 * x}em)`
  lift(el, '.l1', p > 0.2); lift(el, '.l2', p > 0.28)
}
const STOPS = [['/img/phone/stop-river.webp', 'km 96 · 9:10 AM', 'River crossing', 'Nature · Rajan’s spot'], ['/img/phone/stop-meadow.webp', 'km 142 · 11:25 AM', 'Meadow above the pass', 'Viewpoint · your spot'], ['/img/phone/stop-paddy-dusk.webp', 'km 231 · 6:12 PM', 'Paddy road', 'Road · Ashish’s spot']] as const
export const AfterPhone = () => (
  <Phone draw={after} seconds={13} still={0.4} className="p-after" label="A finished ride's page, Coorg via the river: the road on a map, then every stop as a card with its photos: a river crossing, a meadow above the pass and a paddy road at dusk."
    lifts={<>
      <Lift className="l1"><Avatar face={{ name: 'Ashish' }} /><span><Stars /><small>“Best Sunday this year”</small></span></Lift>
      <Lift className="l2" photo><img src="/img/phone/stop-pool.webp" alt="" loading="lazy" /><span>Rajan’s photo</span></Lift>
    </>}>
    <div className="back-row"><Glyph name="back" /><Glyph name="share" /></div>
    <b className="t0">Coorg, via the river</b>
    <div className="host host--page"><span className="stack"><Avatar face={{ name: 'You' }} /><Avatar face={{ name: 'Rajan' }} /><Avatar face={{ name: 'Ashish' }} /></span>With Rajan and Ashish</div>
    <div className="p-map p-map--ride"><Map road={HOSTED}><Route road={HOSTED} /><circle cx="130" cy="216" r="7" fill="#2E7D4F" stroke="#fff" strokeWidth="3" /><circle cx="262" cy="232" r="7" fill="#6B3FA0" stroke="#fff" strokeWidth="3" /></Map></div>
    <b className="t2 pad">Spots on this ride · 3</b>
    <div className="stops">{STOPS.map(([src, at, name, kind]) => <div key={name}><span className="stops__photo"><img src={src} alt="" loading="lazy" /><em>{at}</em></span><b className="t2">{name}</b><small>{kind}</small></div>)}</div>
  </Phone>
)
