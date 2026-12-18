import type { Metadata } from 'next'
import { Arrive, Footer, Next, Panel, Top } from '@/components/ui'
import { MemoryScene, PhotosScene, WishScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'After the ride', description: 'Every spot, photo and song from your ride, kept on the road where it happened.', alternates: { canonical: '/after-the-ride' } }
export default function Page() {
  return <><Top here="/after-the-ride" title="The ride, kept whole" text="Photos, songs, places and people, all on the road where they happened." />
    <main id="main" className="panels wrap">
      <Panel size="panel--side" tone="sand" title="Every photo finds its ride" scene={<PhotosScene />}><p>After a ride, add the photos you want to keep. The time each one was taken puts it at the right place on the road.</p><p>The ride opens with them, then tells you where you went, how long it took and who came along.</p></Panel>
      <Panel size="panel--wide" bleed title="Tap the road, get the memory" scene={<MemoryScene />}><p>Tap a stop for the photos you took there. Tap a note for the songs you played on that stretch.</p><p className="fine">Songs come from the Music app on iPhone, and from any music app on Android.</p></Panel>
      <Panel size="panel--slim" tone="yellow" bleed title="A wishlist that ticks itself off" scene={<WishScene />}><p>Stop for two minutes, or add a photo you took there, and it's marked visited. Riding past doesn't count.</p></Panel>
      <Next href="/together" text="Next stop" title="Together" /><Arrive />
    </main><Footer /></>
}
