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
      if (motion.matches) svg.setCurrentTime(period * 0.95)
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

type PanelProps = {
  x: number
  y: number
  width: number
  height: number
  radius?: number
  children: ReactNode
}

// Upright faces share a projection and recede along the same depth axis.
export function UprightPanel({ x, y, width, height, radius = 5, children }: PanelProps) {
  return (
    <g transform={`matrix(1 .36 0 1 ${x} ${y})`}>
      <rect x="4" y="-4" width={width} height={height} rx={radius} className="systems-side" />
      <rect width={width} height={height} rx={radius} className="systems-face" />
      {children}
    </g>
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

export function Signal({ path, start, end, reverse = false }: Timing & { path: string; reverse?: boolean }) {
  return (
    <During start={start} end={end}>
      <path d={path} pathLength="1" className="systems-signal" strokeDasharray="0.1 1.2">
        <animate attributeName="stroke-dashoffset" values={reverse ? '-1;-1;.1;.1' : '.1;.1;-1;-1'}
          keyTimes={`0;${start};${end};1`} dur={duration} repeatCount="indefinite" />
      </path>
    </During>
  )
}

export function Wire({ path, start, end, reply }: Timing & { path: string; reply?: Timing }) {
  return (
    <g>
      <path d={path} className="systems-wire" />
      <Signal path={path} start={start} end={end} />
      {reply && <Signal path={path} {...reply} reverse />}
    </g>
  )
}
