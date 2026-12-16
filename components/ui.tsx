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

export const Next = ({ href, title, text }: { href: string; title: string; text: string }) => (
  <Link className="next" href={href}><span><small>{text}</small>{title}</span>
    <svg viewBox="0 0 34 24" aria-hidden="true" fill="none" stroke="#F5C400" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h29M22 3l9 9-9 9" /></svg></Link>
)

export const Stores = () => (
  <ul className="stores" aria-label="Availability">
    <li className="store"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.4-1-2.4-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z" /></svg><span><small>Coming soon to the</small><strong>App Store</strong></span></li>
    <li className="store"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 2.6c-.3.3-.4.7-.4 1.2v16.4c0 .5.1.9.4 1.2l9.2-9.4L4 2.6zm10.3 8.3 2.7-2.7L6 1.9c-.4-.2-.8-.3-1.1-.2l9.4 9.2zm0 2.2-9.4 9.2c.3.1.7 0 1.1-.2l11-6.3-2.7-2.7zm6.1-2.3-2.4-1.4-3 3 3 3 2.4-1.4c1.2-.7 1.2-2.5 0-3.2z" /></svg><span><small>Coming soon to</small><strong>Google Play</strong></span></li>
  </ul>
)
export const Arrive = () => <section className="arrive"><div><h2>Coming soon</h2><p>Roadbird is on its way to iPhone and Android.</p></div><Stores /></section>

export const Footer = ({ animated = true }: { animated?: boolean }) => (
  <footer><div className="wrap">
    <span>© 2026 Roadbird</span><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link>{animated && <MotionToggle />}
    {animated && <span className="credit">The animations are drawings of the app, with made-up riders and rides. Photo: <a href="https://commons.wikimedia.org/wiki/File:Nandi_hills_breathtaking_sky_view.jpg">Nandi Hills</a> by Zlanat123, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, cropped.</span>}
  </div></footer>
)
