import { Arrive, Footer, Join, Nav, Panel, Road } from '@/components/ui'
import { GroupScene, PhotosScene, RidingScene, WeatherScene } from '@/components/scenes'

export default function Home() {
  return <>
    <header className="top"><Nav />
      <div className="hero wrap">
        <div><h1>Remember every place worth stopping for</h1><p>Roadbird is a ride app for motorcycles and scooters. Say “Mark spot” as you ride and keep your eyes on the road. Back home, the whole ride is waiting.</p><Join /></div>
        <RidingScene />
      </div></header><Road />
    <main id="main" className="panels wrap">
      <Panel href="/on-the-road" more="See it on the road" size="panel--side" tone="yellow" title="Know what the road will do" scene={<WeatherScene />}>
        <p>The next twelve hours, drawn as a road. Roadbird tells you what to pack and when to leave to arrive in daylight.</p></Panel>
      <Panel href="/after-the-ride" more="See what's kept" size="panel--half" tone="sand" title="Every photo finds its ride" scene={<PhotosScene />}>
        <p>Add your photos after the ride. Each one lands on the road where you took it.</p></Panel>
      <Panel href="/together" more="See riding together" size="panel--half" tone="asphalt" bleed title="Ride as a group, look at the road" scene={<GroupScene />}>
        <p>Everyone is on one map. One quiet line tells you who has dropped behind.</p></Panel>
      <Arrive />
    </main><Footer /></>
}
