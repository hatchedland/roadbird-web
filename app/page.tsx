import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Arrive, Footer, Icon, Join, Nav, Road } from '@/components/ui'
import { communityRiders } from '@/lib/riders'
import { AfterPhone, FindPhone, NearPhone, PlanPhone, StoryPhone } from '@/components/screens'
import './home.css'

export const metadata: Metadata = { alternates: { canonical: '/' } }
export const viewport: Viewport = { themeColor: '#F5C400' }

/** One moment of the ride: a field of colour from edge to edge, the words, and the app in a phone rising from its lower edge. */
function Band({ id, tone, flip, time, title, children, phone }: { id: string; tone: string; flip?: boolean; time: string; title: string; children: ReactNode; phone: ReactNode }) {
  return (
    <section id={id} className={`band band--${tone}${flip ? ' band--flip' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="wrap band__in">
        <div className="band__text"><p className="band__time">{time}</p><h2 id={`${id}-title`}>{title}</h2>{children}</div>
        <div className="band__phone">{phone}</div>
      </div>
    </section>
  )
}

/**
 * The home page (phones since 2026-12-29): find a ride, plan it, places near you, ride, and everyone's story after.
 * Phones show the app's own screens in its light theme. The riding screen is always dark in the app, so that part is a
 * photo of riders with the app's messages on it, never a light riding screen that doesn't exist.
 */
export default function Home() {
  const riders = communityRiders()
  return <div className="home">
    <Nav />
    <header className="hero2">
      <div className="wrap band__in">
        <div className="band__text">
          <p className="hero2__soon">Coming soon to iPhone and Android</p>
          <h1><span>Ride together.</span> <span>Remember it together.</span></h1>
          <p>Bring your gang, or find riders near you. Plan the stops, ride on one map, and come home with everyone’s spots on the same road.</p>
          <Join />
          <p className="hero2__fine">Not on the stores yet. Join and you’ll hear the day it’s out.</p>
        </div>
        <div className="band__phone"><StoryPhone riders={riders} /></div>
      </div>
    </header>
    <Road />
    <main id="main">
      <Band id="find" tone="chalk" flip time="No gang yet?" title="Find a ride near you. Join in one tap." phone={<FindPhone riders={riders} />}>
        <p>Riders post open rides: where they meet, when, and how fast. Tap Join and you’re in the group.</p>
        <p>See who’s out riding near you right now, and find riders who like the roads you do.</p>
      </Band>
      <Band id="before" tone="sand" time="Saturday night" title="Plan the stops together" phone={<PlanPhone />}>
        <p>Riders suggest stops and vote. The host picks.</p>
      </Band>
      <Band id="near" tone="white" flip time="Near you" title="Stops riders loved, right where you are" phone={<NearPhone />}>
        <p>Roadbird shows places worth riding to that you haven’t been, and says why: a friend gave it 5 stars, or riders stopped there.</p>
      </Band>

      <section id="ride" className="road-photo" aria-labelledby="ride-title">
        <img className="road-photo__img" src="/img/ride-group.webp" loading="lazy" alt="Five riders in helmets ride in a line along an open highway, one of them waving." />
        <div className="wrap road-photo__in">
          <div className="band__text"><p className="band__time">Sunday, on the road</p><h2 id="ride-title">One map. Eyes up.</h2>
            <p>One quiet line says who has dropped back. Saw something? Say “Mark spot” and keep riding. Name it later, over chai.</p></div>
          <ul className="road-photo__says" aria-label="What Roadbird shows and hears on the road">
            <li><b className="ava">R</b><span><b>3 riding</b><small>Rajan 1.4 km behind</small></span></li>
            <li><span><b>“Mark spot in Roadbird”</b><small>You, through your headset</small></span></li>
            <li><i className="tick tick--ink"><Icon name="spot.png" /></i><span><b>Spot saved</b><small>Name it later</small></span></li>
          </ul>
        </div>
      </section>

      <Band id="after" tone="chalk" time="Sunday evening" title="Everyone’s story, on one map" phone={<AfterPhone />}>
        <p>Everyone’s spots and photos, where they happened.</p>
      </Band>

      <div className="home__end"><div className="wrap">
        <ul className="promises" aria-label="Also">
          <li><Icon name="rain.svg" /><span><b>Rain on the way?</b> It tells you when to leave.</span></li>
          <li><Icon name="home.svg" /><span><b>Your home stays hidden.</b> Shared rides skip the first and last 500 m.</span></li>
          <li><Icon name="no-signal.svg" /><span><b>No signal?</b> It keeps recording.</span></li>
          <li><Icon name="call.svg" /><span><b>SOS:</b> hold for 2 s, call 112.</span></li>
        </ul>
      </div></div>
      <div className="home__join"><div className="wrap"><Arrive riders={riders} /></div></div>
    </main><Footer /></div>
}
