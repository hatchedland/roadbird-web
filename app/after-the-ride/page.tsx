import type { Metadata } from 'next'
import { Arrive, Footer, Next, Panel, Top } from '@/components/ui'
import { MemoryScene, PhotosScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'After the ride', description: 'Every spot, photo and song from your ride, kept on the road where it happened.', alternates: { canonical: '/after-the-ride' } }
export default function Page() {
  return <><Top here="/after-the-ride" title="The ride, kept whole" text="Photos, songs, places and people, all on the road where they happened." />
    <main id="main" className="panels wrap">
      <Panel size="panel--side" tone="sand" title="Every photo finds its ride" scene={<PhotosScene />}><p>After a ride, add the photos you want to keep. The time each one was taken puts it at the right place on the road.</p></Panel>
      <Panel size="panel--side" bleed title="Tap the road, get the memory" scene={<MemoryScene />}><p>Tap a stop for the photos you took there. Tap a note for the songs you played on that stretch.</p><p className="fine">Songs come from the Music app on iPhone, and from any music app on Android.</p></Panel>
      <Next href="/together" text="Next stop" title="Together" /><Arrive />
    </main><Footer /></>
}
