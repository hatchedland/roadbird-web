import type { Metadata } from 'next'
import { Arrive, Footer, Moment, Next, Top } from '@/components/ui'
import { MemoryScene, PhotosScene } from '@/components/scenes'

export const metadata: Metadata = { title: 'After the ride', description: 'Every spot, photo and song from your ride, kept on the road where it happened.', alternates: { canonical: '/after-the-ride' } }
export default function Page() {
  return <><Top here="/after-the-ride" title="The ride, kept whole" text="Photos, songs, places and people, all on the road where they happened." />
    <main id="main" className="panels wrap">
      <Moment top title="Every photo finds its ride" photo="/img/stop-river.webp" alt="Two friends cast a fishing net across a shallow river in the forest of Coorg, one standing on a rock." scene={<PhotosScene />}>
        <p>Add photos after the ride. Each lands where it was taken.</p>
      </Moment>
      <Moment flip title="Tap the road, get the memory" photo="/img/ride-beach-dusk-hd.webp" alt="Three motorcycles parked on a wet beach at dusk, a rider standing by them, palm trees behind." scene={<MemoryScene />}>
        <p>The photos from a stop. The song from a stretch.</p>
        <p className="fine">Songs from the Music app on iPhone, any music app on Android.</p>
      </Moment>
      <Next href="/together" text="Next stop" title="Together" /><Arrive />
    </main><Footer /></>
}
