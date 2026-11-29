import { useEffect, useRef, type ReactNode } from 'react'
import './SystemsFigures.css'

export type FigureProps = { play: boolean; label: string }
const period = 6
export const duration = `${period}s`

export function Drawing({ play, label, stillAt = 0.95, children }: FigureProps & { stillAt?: number; children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let scrubbing = false

    function update() {
      if (!svg) return
      if (motion.matches) svg.setCurrentTime(period * stillAt)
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
  }, [play, stillAt])

  return (
    <svg ref={ref} viewBox="0 10 420 255" className="systems-drawing" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

type Timing = { start: number; end: number }

export function During({ start, end, outside = false, children }: Timing & { outside?: boolean; children: ReactNode }) {
  return (
    <g opacity={outside ? 1 : 0}>
      <animate attributeName="opacity" values={outside ? '1;0;1;1' : '0;1;0;0'}
        keyTimes={`0;${start};${end};1`} calcMode="discrete" dur={duration} repeatCount="indefinite" />
      {children}
    </g>
  )
}
