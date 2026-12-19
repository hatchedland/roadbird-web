import type { Metadata } from 'next'
import { Arrive, Footer, Moment, Next, Top } from '@/components/ui'
import { MemoryScene, PhotosScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'After the ride', description: 'Every spot, photo and song from your ride, kept on the road where it happened.', alternates: { canonical: '/after-the-ride' } }
export default function Page() {
  return <><Top here="/after-the-ride" title="The ride, kept whole" text="Photos, songs, places and people, all on the road where they happened." />
    <main id="main" className="panels wrap">
      <Moment title="Every photo finds its ride" photo="/img/stop-meadow.webp" focus="50% 35%" alt="A rider leans on his motorcycle in a meadow at the edge of a pine forest, helmet on the mirror." scene={<PhotosScene />}>
        <p>Add photos after the ride. Each lands where it was taken.</p>
      </Moment>
      <Moment flip title="Tap the road, get the memory" photo="/img/ride-beach-dusk-hd.webp" alt="Three motorcycles parked on a wet beach at dusk, a rider standing by them, palm trees behind." scene={<MemoryScene />}>
        <p>The photos from a stop. The song from a stretch.</p>
        <p className="fine">Songs from the Music app on iPhone, any music app on Android.</p>
      </Moment>
      <Next href="/together" text="Next stop" title="Together" /><Arrive />
    </main><Footer /></>
}
