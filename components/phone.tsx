'use client'
import type { ReactNode } from 'react'
import { Scene, q, type Draw } from './scene'

/**
 * A phone with one of the app's screens in it, and pieces of that screen lifted out over its edge (home page, 2026-12-29).
 * Everything is drawn in the app's light theme: 1em is a 36th of the phone's width, so it scales as one drawing.
 */
export function Phone({ draw, seconds, still, label, className = '', lifts, children }: {
  draw: Draw; seconds: number; still: number; label: string; className?: string; lifts?: ReactNode; children: ReactNode
}) {
  return (
    <Scene draw={draw} seconds={seconds} still={still} label={label} className={`phone ${className}`}>
      <div className="phone__body">
        <div className="phone__screen">
          <div className="phone__status"><b>9:41</b><i className="phone__island" /><Battery /></div>
          {children}
        </div>
      </div>
      {lifts}
    </Scene>
  )
}

const Battery = () => (
  <svg viewBox="0 0 52 14" className="phone__battery" aria-hidden="true">
    <g fill="currentColor"><rect x="0" y="8" width="3" height="5" rx="1" /><rect x="4.500" y="5.500" width="3" height="7.500" rx="1" /><rect x="9" y="3" width="3" height="10" rx="1" /><rect x="13.500" y="1" width="3" height="12" rx="1" /><rect x="28" y="3" width="18" height="8" rx="2" /><rect x="50" y="5" width="1.500" height="4" rx=".75" /></g>
    <rect x="26" y="1" width="22" height="12" rx="3.500" fill="none" stroke="currentColor" opacity=".45" />
  </svg>
)

/** A piece lifted out of the screen: it rises once, the first time its moment comes, and then stays. */
export const lift = (el: Element, s: string, now: boolean) => {
  const n = q(el, s)
  if (now) n.dataset.up = '1'
  n.classList.toggle('lift--wait', !n.dataset.up)
}
export const Lift = ({ className, photo, children }: { className: string; photo?: boolean; children: ReactNode }) => (
  <div className={`lift ${photo ? 'lift--photo' : 'lift--pill'} ${className}`}>{children}</div>
)

/** One of the design system's glyphs, in the text's colour. */
export const Glyph = ({ name }: { name: string }) => <i className="glyph" style={{ ['--glyph' as string]: `url(/img/icons/ui-${name}.svg)` }} />
