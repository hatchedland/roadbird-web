'use client'
import { useEffect, useRef, type ReactNode } from 'react'

/** One loop for every animated scene: each draws itself from its progress (0–1), only while on screen. */
export type Draw = (p: number, el: HTMLElement) => void
type Entry = { el: HTMLElement; draw: Draw; seconds: number; still: number; t: number; seen: boolean }

const scenes = new Set<Entry>()
let frame = 0, last = 0

function tick(now: number) {
  frame = 0
  const dt = Math.min(0.1, (now - last) / 1000)
  last = now
  for (const s of scenes) if (s.seen) { s.t += dt; s.draw((s.t / s.seconds) % 1, s.el) }
  run()
}
function run() {
  if (frame || ![...scenes].some((s) => s.seen)) return
  frame = requestAnimationFrame((now) => { if (now - last > 200) last = now; tick(now) })
}

/** `still` is the moment shown with motion turned off; `label` is what a screen reader hears instead. */
export function Scene({ draw, seconds, still, label, className = '', children }: {
  draw: Draw; seconds: number; still: number; label: string; className?: string; children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    const entry: Entry = { el, draw, seconds, still, t: seconds * 0.04, seen: false }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(still, el); return }
    draw(0.04, el)
    scenes.add(entry)
    const io = new IntersectionObserver(([e]) => { entry.seen = e.isIntersecting; run() }, { threshold: 0.25 })
    io.observe(el)
    return () => { io.disconnect(); scenes.delete(entry) }
  }, [draw, seconds, still])
  return (
    <div className="scene-box">
      <div ref={ref} className={`scene ${className}`} role="img" aria-label={label}><div aria-hidden="true" className="scene__in">{children}</div></div>
    </div>
  )
}

// Helpers for drawing
export const part = (p: number, a: number, b: number) => Math.max(0, Math.min(1, (p - a) / (b - a)))
export const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2)
export const q = <T extends Element = HTMLElement>(el: Element, s: string) => el.querySelector(s) as T
export const on = (el: Element, s: string, yes: boolean, name = 'on') => q(el, s).classList.toggle(name, yes)
export const say = (el: Element, s: string, text: string) => { const n = q(el, s); if (n.textContent !== text) n.textContent = text }
/** Sets an attribute only when it changes: scenes draw every frame, and the browser restyles SVG on every write. */
const put = (n: Element, name: string, value: string) => { if (n.getAttribute(name) !== value) n.setAttribute(name, value) }
const lengths = new WeakMap<Element, number>()
const placed = new WeakMap<Element, number>()
/** Puts an SVG marker a share of the way along a road; measuring a road is slow, so a marker that hasn't moved is left alone. */
export function along(el: Element, road: string, marker: string, share: number) {
  const n = q(el, marker)
  if (placed.get(n) === share) return
  placed.set(n, share)
  const path = q<SVGPathElement>(el, road)
  let length = lengths.get(path)
  if (length === undefined) lengths.set(path, length = path.getTotalLength())
  const at = path.getPointAtLength(length * Math.max(0, Math.min(1, share)))
  n.setAttribute('transform', `translate(${at.x} ${at.y})`)
}
export const reveal = (el: Element, road: string, share: number) =>
  el.querySelectorAll(road).forEach((r) => put(r, 'stroke-dasharray', `${Math.max(0.0001, share)} 2`))
