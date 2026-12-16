import type { Metadata } from 'next'
import { Arrive, Footer, Next, Panel, Top } from '@/components/ui'
import { MemoryScene, PhotosScene, WishScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'After the ride', description: 'Photos, songs and places, all kept on the road where they happened.' }
export default function Page() {
  return <><Top here="/after-the-ride" title="The ride, kept whole" text="Photos, songs, places and people, all on the road where they happened." />
    <main id="main" className="panels wrap">
      <Panel size="panel--side" tone="sand" title="Every photo finds its ride" scene={<PhotosScene />}><p>Photos and videos you take between Start and End belong to that ride. Nothing to sort, nothing to upload.</p><p>Each ride opens with them, then tells you where you went, how long it took and who came along.</p></Panel>
      <Panel size="panel--wide" bleed title="Tap the road, get the memory" scene={<MemoryScene />}><p>Tap a stop for the photos you took there. Tap a note for the songs you played on that stretch.</p></Panel>
      <Panel size="panel--slim" tone="yellow" bleed title="A wishlist that ticks itself off" scene={<WishScene />}><p>Stop for two minutes, or take a photo, and it's marked visited. Riding past doesn't count.</p></Panel>
      <Next href="/together" text="Next stop" title="Together" /><Arrive />
    </main><Footer /></>
}
