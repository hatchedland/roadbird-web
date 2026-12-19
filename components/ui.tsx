import Link from 'next/link'
import type { ReactNode } from 'react'

const PAGES = [['/on-the-road', 'On the road'], ['/after-the-ride', 'After the ride'], ['/together', 'Together']] as const

export function Nav({ here }: { here?: string }) {
  return (
    <div className="bar">
      <nav className="nav wrap" aria-label="Main">
        <a className="skip" href="#main">Skip to content</a>
        <Link className="brand" href="/"><img src="/icon-512.png" alt="" width="34" height="34" />Roadbird</Link>
        <span className="nav__links">{PAGES.map(([href, name]) => <Link key={href} href={href} aria-current={here === href ? 'page' : undefined}>{name}</Link>)}</span>
        <Join small />
      </nav>
    </div>
  )
}
export const Road = () => <div className="road" aria-hidden="true"><i className="rider" /></div>

export function Top({ here, title, text }: { here: string; title: string; text: string }) {
  return <><Nav here={here} /><header className="top"><div className="lead wrap"><h1>{title}</h1><p>{text}</p></div></header><Road /></>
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

/** A real photo of riders with a caption chip, like a post under a place. */
export const Photo = ({ src, w, h, alt, place, from, className = '' }: { src: string; w: number; h: number; alt: string; place: string; from: string; className?: string }) => (
  <figure className={`photo ${className}`}><img src={src} width={w} height={h} alt={alt} loading="lazy" />
    <figcaption><Icon name="spot.png" /><span><b>{place}</b>{from}</span></figcaption></figure>
)

/** One part of a group ride on the home page: words on one side; a real photo and the app's own animation on the other. */
export function Feature({ id, time, line, title, children, scene, photo, tone = '', flip, href }: {
  id: string; time: string; line?: string; title: string; children: ReactNode; scene: ReactNode; photo?: ReactNode; tone?: string; flip?: boolean; href?: string
}) {
  return (
    <section id={id} className={`feature${flip ? ' feature--flip' : ''}${photo ? ' feature--photo' : ''} ${tone}`} aria-labelledby={`${id}-title`}>
      <div className="feature__text">
        <p className="chapter__time">{time}</p>
        {line && <p className="chapter__line">“{line}”</p>}
        <h2 id={`${id}-title`}>{title}</h2>{children}
        {href && <Link className="more" href={href}>More about this</Link>}
      </div>
      <div className="feature__media">{photo}<div className="feature__scene">{scene}</div></div>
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

/** WhatsApp's own glyph (Simple Icons, CC0), so the button says where it goes without the words. */
const WhatsApp = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
)
export const Join = ({ small }: { small?: boolean }) => (
  <a className={`community${small ? ' community--small' : ''}`} href="https://chat.whatsapp.com/KbCqhhS8Ij9HJz9FYepK4N" target="_blank" rel="noopener noreferrer">
    <WhatsApp /><strong>{small ? <>Join<span className="sr"> our community</span></> : 'Join our community'}<span className="sr"> on WhatsApp</span></strong></a>
)
/** The end of every page. With community riders, their faces show who's already in. */
export const Arrive = ({ riders = [] }: { riders?: { name: string; photo: string }[] }) => (
  <section className="arrive"><img src="/img/ride-night.webp" width={780} height={780} loading="lazy" alt="A rider in his helmet stands beside his white adventure motorcycle under a streetlight at night." />
    <div><h2>Ride along with us</h2><p>Coming soon to iPhone and Android. Join riders on WhatsApp, hear the day it’s out, and tell us what you’d want.</p>
      {riders.length > 0 && <p className="crew"><span>{riders.slice(0, 6).map((r) => <img key={r.name} src={r.photo} alt="" />)}</span>{riders.length > 2 ? `${riders[0].name}, ${riders[1].name} and others` : riders.map((r) => r.name).join(' and ')} already ride with us</p>}
    </div><Join /></section>
)

export const Footer = () => (
  <footer><div className="wrap">
    <span>© 2026 Roadbird</span><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link>
  </div></footer>
)

/** A moment of the ride: a real photo, the app's own animation on glass over it, and the words on glass. */
export function Moment({ id, time, title, children, scene, photo, alt, flip, top, portrait, stacked, focus, reel }: {
  id?: string; time?: string; title: string; children?: ReactNode; scene: ReactNode; photo: string; alt: string; flip?: boolean; top?: boolean; portrait?: boolean; stacked?: boolean; focus?: string
  /** Photos the section slides through in step with its scene (the scene moves .shot__track); the first is photo. */
  reel?: { src: string; alt: string }[]
}) {
  return (
    <section id={id} className={`shot${flip ? ' shot--flip' : ''}${top ? ' shot--top' : ''}${portrait ? ' shot--portrait' : ''}${stacked ? ' shot--stacked' : ''}`} aria-label={title}>
      {(portrait || stacked) && <img className="shot__blur" src={photo} alt="" aria-hidden="true" loading="lazy" />}
      {reel
        ? <div className="shot__photo shot__reel"><div className="shot__track" style={{ width: `${reel.length * 100}%` }}>{reel.map((r) => <img key={r.src} src={r.src} alt={r.alt} loading="lazy" />)}</div></div>
        : <img className="shot__photo" src={photo} alt={alt} loading="lazy" style={focus ? { objectPosition: focus } : undefined} />}
      <div className="shot__text glass-card">
        {time && <p className="chapter__time">{time}</p>}
        <h2>{title}</h2>{children}
      </div>
      <div className="shot__scene glass-card glass-card--light">{scene}</div>
    </section>
  )
}
