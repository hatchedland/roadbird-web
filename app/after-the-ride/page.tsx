import type { Metadata } from 'next'
import { Arrive, Footer, Moment, Next, Top } from '@/components/ui'
import { MemoryScene, PhotosScene } from '@/components/scenes'
import { RIDE_PHOTOS } from '@/lib/ride-photos'

export const metadata: Metadata = { title: 'After the ride', description: 'Every spot and photo from your ride, kept on the road where it happened.', alternates: { canonical: '/after-the-ride' } }
export default function Page() {
  return <><Top here="/after-the-ride" title="The ride, kept whole" text="Photos, places and people, all on the road where they happened." />
    <main id="main" className="panels wrap">
      <Moment top title="Every photo finds its ride" photo={RIDE_PHOTOS[0].src} alt={RIDE_PHOTOS[0].alt} reel={RIDE_PHOTOS} scene={<PhotosScene />}>
        <p>Add photos after the ride. Each lands where it was taken.</p>
      </Moment>
      <Moment flip title="Tap the road, get the memory" photo="/img/ride-beach-dusk-hd.webp" alt="Three motorcycles parked on a wet beach at dusk, a rider standing by them, palm trees behind." scene={<MemoryScene />}>
        <p>The photos from a stop, right where you took them.</p>
      </Moment>
      <Next href="/together" text="Next stop" title="Together" /><Arrive />
    </main><Footer /></>
}
