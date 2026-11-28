import { useEffect, useRef, type ReactNode } from 'react'
import './SystemsFigures.css'

export type FigureProps = { play: boolean; label: string }
const period = 6
export const duration = `${period}s`

export function Drawing({ play, label, children }: FigureProps & { children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let scrubbing = false

    function update() {
      if (!svg) return
      if (motion.matches) svg.setCurrentTime(period * 0.52)
      if (play && visible && !scrubbing && !motion.matches && !document.hidden) svg.unpauseAnimations()
      else svg.pauseAnimations()
    }
    function scrub(event: PointerEvent) {
      if (!svg || motion.matches || (event.pointerType === 'touch' && event.buttons === 0)) return
      const bounds = svg.getBoundingClientRect()
      scrubbing = true
      svg.pauseAnimations()
      const fraction = Math.min(0.999, Math.max(0, (event.clientX - bounds.left) / bounds.width))
      svg.setCurrentTime(fraction * period)
    }
    function release() {
      scrubbing = false
      update()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    update()
    observer.observe(svg)
    svg.addEventListener('pointermove', scrub)
    svg.addEventListener('pointerleave', release)
    svg.addEventListener('pointerup', release)
    svg.addEventListener('pointercancel', release)
    motion.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      svg.removeEventListener('pointermove', scrub)
      svg.removeEventListener('pointerleave', release)
      svg.removeEventListener('pointerup', release)
      svg.removeEventListener('pointercancel', release)
      motion.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [play])

  return (
    <svg ref={ref} viewBox="0 10 420 255" className="systems-drawing" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

/* The orange segment follows its wire during its allotted part of the loop. */
export function Wire({ path, start, end, returning = false }: { path: string; start: number; end: number; returning?: boolean }) {
  return (
    <g>
      <path d={path} className={returning ? 'systems-return' : 'systems-wire'} />
      <path d={path} pathLength="1" className="systems-signal" strokeDasharray="0.075 1.1" strokeDashoffset="0.075">
        <animate attributeName="stroke-dashoffset" values="0.075;0.075;-1;-1"
          keyTimes={`0;${start};${end};1`} dur={duration} repeatCount="indefinite" />
      </path>
    </g>
  )
}
