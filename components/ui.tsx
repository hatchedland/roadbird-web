import Link from 'next/link'
import type { ReactNode } from 'react'
import { MotionToggle } from './scene'

const PAGES = [['/on-the-road', 'On the road'], ['/after-the-ride', 'After the ride'], ['/together', 'Together']] as const

export function Nav({ here }: { here?: string }) {
  return (
    <nav className="nav wrap" aria-label="Main">
      <a className="skip" href="#main">Skip to content</a>
      <Link className="brand" href="/"><img src="/icon-512.png" alt="" width="34" height="34" />Roadbird</Link>
      {PAGES.map(([href, name]) => <Link key={href} href={href} aria-current={here === href ? 'page' : undefined}>{name}</Link>)}
    </nav>
  )
}
export const Road = () => <div className="road" aria-hidden="true"><i className="rider" /></div>

export function Top({ here, title, text }: { here: string; title: string; text: string }) {
  return <><header className="top"><Nav here={here} /><div className="lead wrap"><h1>{title}</h1><p>{text}</p></div></header><Road /></>
}

export function Panel({ title, children, scene, size = '', tone = '', bleed, href, more }: {
  title: string; children: ReactNode; scene: ReactNode; size?: string; tone?: string; bleed?: boolean; href?: string; more?: string
}) {
  const inner = <>
    <div className="panel__text"><h2>{title}</h2>{children}{more && <span className="more">{more}</span>}</div>
    <div className={`panel__scene${bleed ? ' panel__scene--bleed' : ''}`}>{scene}</div>
  </>
  const cls = `panel ${size} ${tone}`
  return href ? <Link className={cls} href={href}>{inner}</Link> : <section className={cls}>{inner}</section>
}

/** One part of the ride day on the home page: when, what the rider is thinking, and what Roadbird does about it. */
export function Chapter({ time, line, title, children, scene, tone = '', size = 'panel--side', bleed, flip, href }: {
  time: string; line?: string; title: string; children: ReactNode; scene: ReactNode; tone?: string; size?: string; bleed?: boolean; flip?: boolean; href: string
}) {
  return (
    <section className={`panel ${size} chapter${flip ? ' chapter--flip' : ''} ${tone}`}>
      <div className="panel__text">
        <p className="chapter__time">{time}</p>
        {line && <p className="chapter__line">“{line}”</p>}
        <h2>{title}</h2>{children}
        <Link className="more" href={href}>More about this</Link>
      </div>
      <div className={`panel__scene${bleed ? ' panel__scene--bleed' : ''}`}>{scene}</div>
    </section>
  )
}

/** One of the app's own icons (public/img/icons), tinted with the text colour. */
export const Icon = ({ name }: { name: string }) => <i className="icon" aria-hidden="true" style={{ ['--icon' as string]: `url(/img/icons/${name})` }} />

/** A short list of things, each with its icon: only for lists, never for sentences. */
export const IconList = ({ items, label }: { items: [string, string][]; label: string }) => (
  <ul className="kept" aria-label={label}>{items.map(([icon, name]) => <li key={name}><Icon name={icon} />{name}</li>)}</ul>
)

export const Next = ({ href, title, text }: { href: string; title: string; text: string }) => (
  <Link className="next" href={href}><span><small>{text}</small>{title}</span>
    <svg viewBox="0 0 34 24" aria-hidden="true" fill="none" stroke="#F5C400" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h29M22 3l9 9-9 9" /></svg></Link>
)

export const Join = () => (
  <a className="community" href="https://chat.whatsapp.com/KbCqhhS8Ij9HJz9FYepK4N" target="_blank" rel="noopener noreferrer">
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-6l-4.5 3.5V17H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM8 10.5h.01M12 10.5h.01M16 10.5h.01" /></svg>
    <span><strong>Join our community</strong><small>on WhatsApp</small></span></a>
)
export const Arrive = () => <section className="arrive"><div><h2>Ride along with us</h2><p>Not out yet. Join riders on WhatsApp and tell us what you’d want.</p></div><Join /></section>

export const Footer = ({ animated = true }: { animated?: boolean }) => (
  <footer><div className="wrap">
    <span>© 2026 Roadbird</span><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link>{animated && <MotionToggle />}
    {animated && <span className="credit">The animations are drawings of the app, with made-up riders and rides. Photo: <a href="https://commons.wikimedia.org/wiki/File:Nandi_hills_breathtaking_sky_view.jpg">Nandi Hills</a> by Zlanat123, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, cropped.</span>}
  </div></footer>
)
