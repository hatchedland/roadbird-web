'use client'
import { useEffect, useRef } from 'react'

/** The winding road under each page's top. Two bends across the width; the rider rides it as you scroll. */
const W = 1440, H = 120
const BENDS = 'M-20 70C140 44 260 44 360 70S580 96 720 70 940 44 1080 70 1300 96 1460 70'

export function Road() {
  const box = useRef<HTMLDivElement>(null), line = useRef<SVGPathElement>(null), rider = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = box.current, path = line.current, me = rider.current
    if (!el || !path || !me) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const total = path.getTotalLength()
    let frame = 0
    const place = () => {
      frame = 0
      const progress = still ? 0 : Math.min(1, Math.max(0, scrollY / (innerHeight * 0.7)))
      const at = total * (0.08 + 0.8 * progress)
      const sx = el.clientWidth / W, sy = el.clientHeight / H
      const a = path.getPointAtLength(at), b = path.getPointAtLength(at + 4)
      const tilt = Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx) * 180 / Math.PI
      me.style.transform = `translate(${a.x * sx - 23}px, ${a.y * sy - 40}px) rotate(${tilt}deg)`
      me.style.visibility = 'visible'
    }
    const ask = () => { if (!frame) frame = requestAnimationFrame(place) }
    place()
    addEventListener('resize', ask)
    if (!still) addEventListener('scroll', ask, { passive: true })
    return () => { removeEventListener('resize', ask); removeEventListener('scroll', ask); cancelAnimationFrame(frame) }
  }, [])
  return (
    <div className="road" ref={box} aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <path className="road__way" d={BENDS} vectorEffect="non-scaling-stroke" />
        <path className="road__line" d={BENDS} ref={line} vectorEffect="non-scaling-stroke" />
      </svg>
      <i className="rider" ref={rider} />
    </div>
  )
}
