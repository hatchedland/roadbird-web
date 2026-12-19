'use client'
import { Scene, along, ease, on, part, q, reveal, say, type Draw } from './scene'

const ROAD = 'M64 452C92 392 60 344 112 300S236 256 224 194 152 112 262 44'
const LANES = ['M-10 372 120 350 250 392 380 360', 'M-10 226 88 214 190 236 380 190', 'M300-10 286 120 330 250 312 460', 'M20-10 44 110 8 250', 'M-10 108 120 92 224 130 380 96', 'M150 460 190 360 180 300', 'M112 300 196 330 286 300', 'M224 194 300 214']

/** Both ends in view, for the scene about hiding them. */
const SHARED = 'M62 300C104 214 146 330 196 244S256 166 298 150'

/** A map of our own, drawn in the app's colours. */
function Map({ dark, road = ROAD, children }: { dark?: boolean; road?: string; children?: React.ReactNode }) {
  return (
    <svg className={dark ? 'map map--dark' : 'map'} viewBox="0 0 360 440" preserveAspectRatio="xMidYMid slice">
      <path className="map__green" d="M180-10C260 10 330-10 372 30V120C320 92 250 112 206 70Z" />
      <path className="map__water" d="M-10 262C30 250 44 286 24 312S-10 330-10 330Z" />
      {LANES.map((d) => <path key={d} className="map__lane" d={d} />)}
      <path className="map__main" d={road} />
      {children}
    </svg>
  )
}
const Route = ({ road = ROAD }) => <><path className="casing" d={road} pathLength={1} /><path className="route" d={road} pathLength={1} /></>
const Pin = ({ className, x, y, fill, children }: { className?: string; x?: number; y?: number; fill: string; children: React.ReactNode }) => (
  <g className={className} transform={x === undefined ? undefined : `translate(${x} ${y})`}>
    <g className="pin"><path d="M0 0-10-14A17 17 0 1 1 10-14Z" fill={fill} stroke="#fff" strokeWidth="3" />{children}</g>
  </g>
)
const Star = () => <path d="M0.00 -34.60 L1.76 -29.63 L7.04 -29.49 L2.85 -26.27 L4.35 -21.21 L0.00 -24.20 L-4.35 -21.21 L-2.85 -26.27 L-7.04 -29.49 L-1.76 -29.63Z" fill="#fff" strokeLinejoin="round" />
const Dot = ({ className, name, letter }: { className: string; name?: string; letter?: string }) => (
  <g className={className}>
    <circle r={letter ? 15 : 9} className={letter ? 'dot dot--rider' : 'dot'} />
    {letter && <text y="5" textAnchor="middle" className="dot__letter">{letter}</text>}
    {name && <text y="32" textAnchor="middle" className="dot__name">{name}</text>}
  </g>
)

/** A rider's photo when the community gave one, else their initial. */
export type Face = { name: string; photo?: string }
const FaceIn = ({ face }: { face: Face }) => face.photo ? <img className="face" src={face.photo} alt="" /> : <>{face.name[0]}</>

// The riding screen: Mark spot by voice at speed; stop, and the big button grows between Back and End.
const riding: Draw = (p, el) => {
  const ride = p < 0.6 ? p : 0.6 + 0.1 * (1 - (1 - part(p, 0.6, 0.72)) ** 2)
  const d = 0.06 + 0.86 * ride / 0.7
  reveal(el, '.casing,.route', d)
  along(el, '.map__main', '.me', d)
  along(el, '.map__main', '.spot', 0.06 + 0.86 * 0.38 / 0.7)
  const speed = p < 0.6 ? 52 + 9 * Math.sin(p * 11) : (52 + 9 * Math.sin(6.6)) * (1 - part(p, 0.6, 0.71))
  say(el, '.speed b', String(Math.round(speed)))
  say(el, '.km', (12.4 + ride * 3.7).toFixed(1))
  on(el, '.voice', p > 0.26 && p < 0.42)
  on(el, '.spot', p > 0.37)
  on(el, '.saved', p > 0.37 && p < 0.58)
  on(el, '.riding__keys', p < 0.74, 'moving')
  q(el, '.scene__in').style.opacity = String(Math.min(1, part(p, 0, 0.03), 1 - part(p, 0.97, 1)))
}
export const RidingScene = () => (
  <Scene draw={riding} seconds={12} still={0.4} className="riding" label="The riding screen at speed: the rider says Mark spot in Roadbird, a pin drops and Spot saved shows. When the bike stops, Back and End become circles and a big Mark spot button grows between them.">
    <Map dark><Route /><Pin className="spot" fill="#6B3FA0"><Star /></Pin><Dot className="me" /></Map>
    <div className="riding__band">
      <p className="speed"><b>54</b><small>km/h</small></p>
      <p className="riding__stats"><span><b className="km">12.4</b> km</span><span><b>0:21</b> h</span><span className="dim">27° · Clear</span></p>
    </div>
    <p className="saved">Spot saved<small>Name it later</small></p>
    <p className="voice">“Mark spot in Roadbird”</p>
    <div className="riding__keys moving">
      <i className="key"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg><b>Back</b></i>
      <span className="mark"><span>Mark spot</span></span>
      <i className="key key--end"><svg viewBox="0 0 24 24"><path d="M7.5 20.5v-17h10.5l-2.8 4 2.8 4H7.5" /></svg><b>End</b></i>
    </div>
  </Scene>
)

// Twelve hours as a road, sliding under the rider.
const HOURS = ['Now', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM', '8 PM', '9 PM', '10 PM', '11 PM', '12 AM', '1 AM']
const TEMPS = [27, 27, 26, 25, 22, 21, 21, 20, 20, 19, 19, 19]
const weather: Draw = (p, el) => {
  const x = ease(part(p, 0.12, 0.5)) - ease(part(p, 0.84, 0.98))
  q(el, '.hours').style.transform = `translateX(${-23 * x}em)`
  const rain = p > 0.3 && p < 0.9
  on(el, '.advice', rain)
  on(el, '.sky', rain)
}
export const WeatherScene = () => (
  <Scene draw={weather} seconds={9} still={0.6} className="card weather" label="The next twelve hours drawn as a road. Rain starts at 6 pm, and the app says to pack your rain gear.">
    <div className="weather__top"><p className="title">Rain from 6 PM</p><span className="sky"><img src="/img/clear.webp" alt="" /><img src="/img/rain.webp" alt="" /></span></div>
    <p className="advice"><b>Pack your rain gear</b>80% chance of rain</p>
    <div className="hours">
      <div className="hours__road"><i className="rainy" /><i className="night" /></div>
      <div className="hours__row">{HOURS.map((h, i) => <span key={h}>{h}<b>{TEMPS[i]}°</b><em>{i > 3 && i < 8 ? '80%' : ''}</em></span>)}</div>
    </div>
  </Scene>
)

// Up to three roads; the one past your spots and other riders' stops turns yellow: the Rider's pick.
const FASTEST = 'M70 424C124 330 196 214 262 44'
const PICK = 'M70 424C26 340 64 262 120 214S214 118 262 44'
const SLOW = 'M70 424C176 384 330 290 302 176S272 92 262 44'
const routes: Draw = (p, el) => {
  reveal(el, '.alt', ease(part(p, 0.02, 0.26)))
  along(el, '.pick-road', '.me', 0)
  along(el, '.pick-road', '.s1', 0.3)
  along(el, '.pick-road', '.s2', 0.58)
  on(el, '.s1', p > 0.3 && p < 0.97)
  on(el, '.s2', p > 0.36 && p < 0.97)
  const picked = p > 0.5 && p < 0.97
  el.querySelectorAll('.pick-road').forEach((r) => r.classList.toggle('picked', picked))
  say(el, '.line span', picked ? 'Rider’s pick · 2 spots on the way · +9 min' : '3 routes to Nandi Hills')
  q(el, '.scene__in').style.opacity = String(Math.min(part(p, 0, 0.03), 1 - part(p, 0.97, 1)))
}
export const RoutesScene = () => (
  <Scene draw={routes} seconds={9} still={0.7} className="half" label="Three routes to Nandi Hills on a map. The one passing two of your wishlist spots turns yellow: the Rider's pick, 9 minutes longer than the fastest.">
    <Map road={FASTEST}>
      <path className="alt" d={SLOW} pathLength={1} /><path className="alt" d={FASTEST} pathLength={1} />
      <path className="alt alt--casing pick-road" d={PICK} pathLength={1} /><path className="alt pick-road" d={PICK} pathLength={1} />
      <Pin className="s1" fill="#6B3FA0"><Star /></Pin><Pin className="s2" fill="#6B3FA0"><Star /></Pin>
      <Dot className="me" />
    </Map>
    <p className="line line--light"><span>3 routes to Nandi Hills</span></p>
  </Scene>
)

// Holding SOS for two seconds.
const sos: Draw = (p, el) => {
  const hold = part(p, 0.12, 0.45)
  q(el, '.ring').setAttribute('stroke-dasharray', `${p > 0.62 && p < 0.95 ? 1 : p > 0.95 ? 0 : hold} 2`)
  on(el, '.sos', hold > 0 && p < 0.5)
  on(el, '.help', p > 0.46 && p < 0.95)
}
export const SosScene = () => (
  <Scene draw={sos} seconds={7} still={0.6} className="sos-scene" label="Holding the SOS button for two seconds opens a screen to call 112 or share your location.">
    <div className="sos"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" className="track" /><circle cx="50" cy="50" r="45" className="ring" pathLength={1} transform="rotate(-90 50 50)" /></svg><b>SOS</b></div>
    <div className="help"><b>Call 112</b><span>Share my location</span><small>NH 44, near Devanahalli<br />13.2437, 77.7120</small></div>
  </Scene>
)

// Signal drops, the ride keeps recording, then syncs.
const offline: Draw = (p, el) => {
  reveal(el, '.casing,.route', 0.05 + 0.9 * part(p, 0, 0.85))
  along(el, '.map__main', '.me', 0.05 + 0.9 * part(p, 0, 0.85))
  const gone = p > 0.2 && p < 0.7
  on(el, '.signal', gone, 'off')
  say(el, '.signal span', gone ? 'No signal. Still recording' : p >= 0.85 ? 'Ride synced' : p >= 0.7 ? 'Back in range. Syncing' : 'Recording')
}
export const OfflineScene = () => (
  <Scene draw={offline} seconds={10} still={0.5} className="half" label="The phone loses signal in the hills, the ride keeps recording, and it syncs when signal returns.">
    <Map><Route /><Dot className="me" /></Map>
    <p className="signal"><i><u /><u /><u /><u /></i><span>Recording</span></p>
  </Scene>
)

// A ride opens with its photos; the road draws itself on a pane of glass.
// The section's own photo follows the card: whichever photo the card shows fills the background.
export const RIDE_PHOTOS = [
  { src: '/img/stop-river.webp', alt: 'Two friends cast a fishing net across a shallow river in the forest of Coorg, one standing on a rock.' },
  { src: '/img/stop-paddy-dusk.webp', alt: 'A rider’s view over the handlebars at dusk: a narrow road between paddy fields and coconut palms.' },
  { src: '/img/stop-pool.webp', alt: 'A rider resting at the edge of a pool after the ride, a tattooed arm on the tiles.' },
]
const follow = (el: Element, i: number) => {
  const img = el.closest('.shot')?.querySelector<HTMLImageElement>('.shot__photo')
  if (!img || img.dataset.slide === String(i)) return
  img.dataset.slide = String(i)
  img.style.opacity = '0'
  const next = new Image(); next.src = RIDE_PHOTOS[i].src
  Promise.all([next.decode().catch(() => {}), new Promise((r) => setTimeout(r, 250))]).then(() => {
    if (img.dataset.slide !== String(i)) return
    img.src = next.src; img.alt = RIDE_PHOTOS[i].alt; img.style.opacity = ''
  })
}
const photos: Draw = (p, el) => {
  const x = ease(part(p, 0.26, 0.34)) + ease(part(p, 0.54, 0.62)) - 2 * ease(part(p, 0.92, 1))
  q(el, '.reel').style.transform = `translateX(${(-100 / 3) * x}%)`
  say(el, '.count', `${Math.round(x) + 1}/3`)
  follow(el, Math.round(x))
  reveal(el, '.glass path', p > 0.96 ? 1 : ease(part(p, 0.04, 0.5)))
  say(el, '.stone-mini b', Math.round(248 * ease(part(p, 0.04, 0.5))).toString())
  on(el, '.with', p > 0.5)
}
export const PhotosScene = () => (
  <Scene draw={photos} seconds={10} still={0.85} className="card photos" label="A ride card, Coorg via the river: swiping through photos taken along the way while the route draws itself on a small glass tile. Bengaluru to Coorg, 248 km, with Rajan and Ashish.">
    <div className="window"><div className="reel">{RIDE_PHOTOS.map((ph, i) => <i key={ph.src} style={{ backgroundImage: `url("${ph.src}")`, backgroundPosition: i === 0 ? '50% 70%' : '50% 50%' }} />)}</div><span className="count">1/3</span></div>
    <div className="glass"><svg viewBox="0 0 360 440"><path className="casing" d={ROAD} pathLength={1} /><path className="route" d={ROAD} pathLength={1} /></svg></div>
    <div className="facts">
      <div className="stone-mini"><span>KM</span><b>248</b></div>
      <div><p className="title">Coorg, via the river</p><p>Bengaluru → Coorg</p><small>5h 50m · 2 stops · 3 photos</small><p className="with"><i>R</i><i>A</i>With Rajan and Ashish</p></div>
    </div>
  </Scene>
)

// Tap a stop for its photos, a note for its songs.
const memory: Draw = (p, el) => {
  reveal(el, '.casing,.route', ease(part(p, 0, 0.2)) * (p > 0.98 ? 0 : 1))
  on(el, '.cam', p > 0.18 && p < 0.98)
  on(el, '.note', p > 0.1 && p < 0.98)
  const finger = q(el, '.finger')
  const second = p > 0.58
  finger.setAttribute('transform', second ? 'translate(112 300)' : 'translate(224 176)')
  finger.classList.toggle('on', (p > 0.22 && p < 0.29) || (p > 0.6 && p < 0.67))
  on(el, '.drawer--photos', p > 0.28 && p < 0.55)
  on(el, '.drawer--songs', p > 0.66 && p < 0.93)
}
export const MemoryScene = () => (
  <Scene draw={memory} seconds={11} still={0.45} className="half tall" label="Tapping a stop on the ride's map opens the photos taken there. Tapping a note opens the songs played on that stretch.">
    <Map>
      <Route />
      <g className="note" transform="translate(112 300)"><g className="pop"><circle r="14" /><path d="M-3 5V-6l8-2V3M-3 5a3 2.4 0 1 1-1-2M5 3a3 2.4 0 1 1-1-2" /></g></g>
      <Pin className="cam" x={224} y={194} fill="#6B3FA0"><path d="M-8-31h4l2-3h4l2 3h4v12H-8Z" fill="#fff" /><circle cy="-25" r="3" fill="#6B3FA0" /></Pin>
      <g className="finger"><circle r="22" /></g>
    </Map>
    <div className="drawer drawer--photos"><p className="title">Ghat viewpoint</p><small>km 41 · 6:34 AM · 3 photos</small><div className="thumbs"><i style={{ backgroundPosition: '50% 60%' }} /><i style={{ backgroundSize: '420%', backgroundPosition: '52% 78%' }} /><i style={{ backgroundSize: '480%', backgroundPosition: '22% 100%' }} /></div></div>
    <div className="drawer drawer--songs"><p className="title">On the road</p><small>41 km · 1 h 10 min</small><ul><li>Open Throttle<span>5:42 AM</span></li><li>Chai at Dawn<span>5:56 AM</span></li><li>Last Hairpin<span>6:11 AM</span></li></ul></div>
  </Scene>
)

// Stop for two minutes and the star becomes a milestone.
const wish: Draw = (p, el) => {
  const ride = 0.62 * ease(part(p, 0.02, 0.3)) + 0.38 * ease(part(p, 0.78, 1))
  q(el, '.wish__rider').style.left = `${-14 + 114 * ride}%`
  const wait = part(p, 0.32, 0.56)
  q(el, '.ring').setAttribute('stroke-dasharray', `${wait} 2`)
  say(el, '.wish__label', p < 0.32 ? 'Want to go' : p < 0.57 ? `Stopped ${Math.floor(wait * 2)}:${String(Math.floor((wait * 120) % 60)).padStart(2, '0')}` : 'Visited')
  on(el, '.wish__mark', p >= 0.57)
}
export const WishScene = () => (
  <Scene draw={wish} seconds={9} still={0.7} className="wish" label="A rider stops at a wishlist place for two minutes, and its star turns into a visited milestone.">
    <div className="wish__mark"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" className="track" /><circle cx="50" cy="50" r="46" className="ring" pathLength={1} transform="rotate(-90 50 50)" /></svg>
      <svg className="star" viewBox="-12 -39.5 24 24"><Star /></svg><span className="stone-mini"><span>KM</span><b>98</b></span></div>
    <p className="title">Lepakshi temple</p><p className="wish__label">Want to go</p>
    <div className="wish__road"><i className="wish__rider rider" /></div>
  </Scene>
)

// Everyone on one map.
const group: Draw = (p, el) => {
  const lead = 0.2 + 0.72 * p, gap = 0.1 + 0.05 * Math.sin(p * Math.PI * 2)
  along(el, '.map__main', '.k', lead)
  along(el, '.map__main', '.me', lead - 0.1)
  along(el, '.map__main', '.a', lead - 0.1 - gap)
  reveal(el, '.casing,.route', lead - 0.1)
  say(el, '.line span', `3 riding · Rajan ${(gap * 12).toFixed(1)} km behind`)
  q(el, '.scene__in').style.opacity = String(Math.min(part(p, 0, 0.03), 1 - part(p, 0.97, 1)))
}
export const GroupScene = () => (
  <Scene draw={group} seconds={12} still={0.5} className="half" label="Three riders moving along the same road on one map, with a line saying Rajan is 1.4 km behind.">
    <Map dark><Route /><Dot className="a" letter="R" name="Rajan" /><Dot className="k" letter="A" name="Ashish" /><Dot className="me" /></Map>
    <p className="line"><span>3 riding · Rajan 1.4 km behind</span></p>
  </Scene>
)

// The group's numbers, then each rider's.
const RIDERS = [['Group', 55, 40, 74, 462], ['You', 54.5, 40, 58, 468], ['Rajan', 56.8, 44, 74, 480], ['Ashish', 53.6, 40, 68, 438]] as const
const numbers: Draw = (p, el) => {
  const at = p * 4, i = Math.floor(at) % 4, k = ease(part(at % 1, 0, 0.22)), from = RIDERS[(i + 3) % 4], to = RIDERS[i]
  el.querySelectorAll('.who > *').forEach((n, j) => n.classList.toggle('on', j === i))
  const mix = (n: 1 | 2 | 3 | 4) => from[n] + (to[n] - from[n]) * k
  say(el, '.n1', `${mix(1).toFixed(1)} km`); say(el, '.n2', `${Math.round(mix(2))} km/h`)
  say(el, '.n3', `${Math.round(mix(3))} km/h`); say(el, '.n4', `${Math.round(mix(4))} m`)
}
export const NumbersScene = () => (
  <Scene draw={numbers} seconds={10} still={0.2} className="card numbers" label="A ride's numbers for the whole group, then for each rider in turn: distance, average speed, top speed and climb.">
    <div className="who"><span className="who__group"><svg viewBox="0 0 24 24"><path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 2c-2.3 0-7 1.2-7 3.500V19h14v-2.500C15 14.200 10.300 13 8 13Zm8 0h-1c1.200.8 2 2 2 3.500V19h6v-2.500c0-2.300-4.700-3.500-7-3.500Z" /></svg><strong>3</strong><em>Group</em></span>{['You', 'Rajan', 'Ashish'].map((n) => <span key={n}><b>{n === 'You' ? 'Y' : n[0]}</b><em>{n}</em></span>)}</div>
    <dl><div><dt>Distance</dt><dd className="n1" /></div><div><dt>Avg moving</dt><dd className="n2" /></div><div><dt>Top speed</dt><dd className="n3" /></div><div><dt>Climb</dt><dd className="n4" /></div></dl>
  </Scene>
)

// Joining a hosted ride: six riders going, you make it seven.
const join: Draw = (p, el) => {
  const going = p > 0.42 && p < 0.97
  on(el, '.cta', p > 0.34 && p < 0.4)
  on(el, '.cta', going, 'done')
  say(el, '.cta', going ? 'You’re going' : 'Join ride')
  say(el, '.going', going ? '7 riders going' : '6 riders going')
  on(el, '.new', going)
}
const JOINED: Face[] = ['Rajan', 'Ashish', 'Meera', 'Dev', 'Sana', 'Vikram'].map((name) => ({ name }))
export const JoinScene = ({ riders = [] }: { riders?: Face[] }) => {
  const faces = [...riders, ...JOINED].slice(0, 6)
  return (
  <Scene draw={join} seconds={7} still={0.7} className="card join" label={`A hosted ride to Kannur with 6 riders going. Tapping Join ride changes it to You're going, and you join them: 7 riders going.`}>
    <div className="join__top"><span className="date">SAT<b>19</b></span><div><p className="title">Ride to Kannur</p><small>Hosted by {faces[0].name} · 6:00 AM</small></div></div>
    <span className="cta">Join ride</span>
    <p>Meet at Kengeri, Mysuru Road · Steady</p>
    <p className="going">6 riders going</p>
    <div className="faces">{faces.map((f) => <b key={f.name}><FaceIn face={f} /></b>)}<b className="new">Y</b></div>
  </Scene>
  )
}

// The night before: riders who joined suggest stops and vote; the host puts one on the route.
const plan: Draw = (p, el) => {
  const voted = p > 0.24 && p < 0.97
  on(el, '.idea1 .vote', voted)
  say(el, '.idea1 .votes', voted ? '3 votes' : '2 votes')
  on(el, '.idea1 .vote', p > 0.18 && p < 0.25, 'press')
  on(el, '.idea1 .add', p > 0.36 && p < 0.58)
  on(el, '.idea1 .add', p > 0.5 && p < 0.57, 'press')
  const added = p > 0.57 && p < 0.97
  on(el, '.idea1', added, 'gone')
  on(el, '.plan__added', added)
  q(el, '.scene__in').style.opacity = String(Math.min(1, part(p, 0, 0.03), 1 - part(p, 0.97, 1)))
}
const Up = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
export const PlanScene = () => (
  <Scene draw={plan} seconds={9} still={0.75} className="card plan" label="A hosted ride's plan the night before. Riders suggest stops and vote: Breakfast at Maddur gets a third vote, and the host adds it to the route between the meeting point and Kannur.">
    <div className="join__top"><span className="date">SAT<b>19</b></span><div><p className="title">Ride to Kannur</p><small>7 riders going · you suggest, Rajan picks</small></div></div>
    <p className="plan__h">On the way</p>
    <ol className="plan__way">
      <li>Kengeri, Mysuru Road<small>Meet · 5:30 AM</small></li>
      <li className="plan__added">Breakfast at Maddur<small>Ashish’s idea · 3 votes</small></li>
      <li>Payyambalam Beach, Kannur<small>Arrive 3:40 PM</small></li>
    </ol>
    <p className="plan__h">Suggestions</p>
    <ul className="plan__ideas">
      <li className="idea1"><div><b>Breakfast at Maddur</b><small>From Ashish · <span className="votes">2 votes</span></small></div><span className="add">Add to plan</span><span className="vote"><Up /></span></li>
      <li><div><b>Ghat road via Coorg</b><small>From Meera · 1 vote</small></div><span className="vote"><Up /></span></li>
    </ul>
  </Scene>
)

// Explore near you: other riders' stops, smaller than yours, and who's out riding now. Tap one: ride there, or host a ride.
const STOPS = [['n1', 96, 150], ['n2', 262, 118], ['n3', 236, 300], ['n4', 92, 352], ['n5', 300, 214]] as const
const nearby: Draw = (p, el) => {
  STOPS.forEach(([cls], i) => on(el, `.${cls}`, p > 0.06 + i * 0.04 && p < 0.97))
  q(el, '.finger').setAttribute('transform', 'translate(236 286)')
  on(el, '.finger', p > 0.34 && p < 0.42)
  on(el, '.n3', p > 0.4 && p < 0.93, 'picked')
  on(el, '.drawer', p > 0.41 && p < 0.93)
  say(el, '.live span', p < 0.5 ? 'Live now · Ashish, riding near Hosur' : 'Live now · Meera, riding near Kolar')
  q(el, '.scene__in').style.opacity = String(Math.min(1, part(p, 0, 0.03), 1 - part(p, 0.97, 1)))
}
export const NearbyScene = () => (
  <Scene draw={nearby} seconds={10} still={0.6} className="half tall nearby" label="A map around you with the stops other riders marked. Live now says Ashish is riding near Hosur. Tapping a stop opens it: Sunrise point, 4.2 km away, from Rajan's ride, with Ride solo and Host a ride.">
    <Map>
      {STOPS.map(([cls, x, y]) => <Pin key={cls} className={`${cls} other`} x={x} y={y} fill="#6B3FA0"><circle cy="-24" r="4.5" fill="#fff" /></Pin>)}
      <g transform="translate(176 236)"><Dot className="me" /></g>
      <g className="finger"><circle r="22" /></g>
    </Map>
    <p className="line line--light live"><i className="live__dot" /><span>Live now · Ashish, riding near Hosur</span></p>
    <div className="drawer"><p className="title">Sunrise point</p><small>4.2 km away · From Rajan’s ride, Sunday</small>
      <p className="drawer__keys"><b>Ride solo</b><b>Host a ride</b></p></div>
  </Scene>
)

// What others see: the first and last 500 m are gone.
const trim: Draw = (p, el) => {
  const cut = ease(part(p, 0.3, 0.5)) - ease(part(p, 0.92, 1))
  el.querySelectorAll('.casing,.route').forEach((r) => { r.setAttribute('stroke-dasharray', `${1 - 0.3 * cut} 2`); r.setAttribute('stroke-dashoffset', String(-0.15 * cut)) })
  on(el, '.homes', cut > 0.5)
  say(el, '.line span', cut > 0.5 ? 'What others see' : 'What you see')
}
export const TrimScene = () => (
  <Scene draw={trim} seconds={8} still={0.7} className="half" label="A shared ride with its first and last stretch removed, so its start and end stay hidden.">
    <Map road={SHARED}><Route road={SHARED} /><g className="homes"><circle cx="72" cy="286" r="34" /><circle cx="286" cy="156" r="34" /></g></Map>
    <p className="line line--light"><span>What you see</span></p>
  </Scene>
)

// A group ride's map afterwards: every rider's spots on one road; a rider's chip shows the ride their way.
// Whose spot each pin is: 0 is you, 1 and 2 the two riders with you.
const TRAIL = [['t1', 0.12, 0], ['t2', 0.3, 1], ['t3', 0.45, 2], ['t4', 0.6, 0], ['t5', 0.76, 1], ['t6', 0.9, 2]] as const
const COLOURS = ['#3B82F6', '#D9480F', '#2F9E44']
const WITH: Face[] = [{ name: 'Rajan' }, { name: 'Ashish' }]
const trail: Draw = (p, el) => {
  reveal(el, '.casing,.route', ease(part(p, 0, 0.14)))
  const pick = p < 0.4 ? 0 : p < 0.55 ? 1 : p < 0.78 ? 2 : p < 0.9 ? 3 : 0
  el.querySelectorAll('.trail__who span').forEach((n, i) => n.classList.toggle('on', i === pick))
  TRAIL.forEach(([cls, share, who], i) => {
    along(el, '.map__main', `.${cls}`, share)
    const mine = pick === 0 || who === pick - 1
    on(el, `.${cls}`, p > 0.14 + i * 0.03 && p < 0.98 && mine)
  })
  on(el, '.trail__tip', p > 0.6 && p < 0.77)
}
export const TrailScene = ({ riders = [] }: { riders?: Face[] }) => {
  const [first, second] = [...riders, ...WITH]
  const letters = ['Y', first.name[0], second.name[0]]
  return (
  <Scene draw={trail} seconds={12} still={0.65} className="half tall trail" label={`A group ride's map afterwards: every rider's marked spots on the same road. Picking ${first.name} shows only their spots, and their line on one of them: filter coffee at the third hairpin.`}>
    <Map>
      <Route />
      {TRAIL.map(([cls, , who]) => (
        <g key={cls} className={cls}><g className="pin"><path d="M0 0-10-14A17 17 0 1 1 10-14Z" style={{ fill: COLOURS[who] }} stroke="#fff" strokeWidth="3" /><text y="-22" textAnchor="middle" className="pin__letter">{letters[who]}</text></g></g>
      ))}
    </Map>
    <p className="trail__who"><span>Group</span><span>You</span>{[first, second].map((f) => <span key={f.name}>{f.photo && <img className="face" src={f.photo} alt="" />}{f.name}</span>)}</p>
    <p className="drawer trail__tip"><b>“Filter coffee at the third hairpin.”</b><small>{first.name} · What’s good here</small></p>
  </Scene>
  )
}
