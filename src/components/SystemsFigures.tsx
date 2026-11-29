import { useId } from 'react'
import { Drawing, During, duration, type FigureProps } from './SkillDrawing'

export function ArchitectureFigure(props: FigureProps) {
  const bodyClip = useId()
  const folded = { start: 0.34, end: 0.70 }
  return (
    <Drawing {...props} stillAt={0.85}>
      <g transform="matrix(1 .19 0 1 74 23)">
        <rect x="4" y="-3" width="282" height="126" rx="7" className="systems-side" />
        <rect width="282" height="126" rx="7" className="systems-face" />
        <rect x="6" y="6" width="270" height="113" rx="3" />
        <path d="M6 27h270M36 28v90" className="systems-fine" />
        <path d="m17 15-4 3 4 3m9-6 4 3-4 3" />
        <text x="42" y="21">profile.ts</text>

        <g className="systems-code">
          <text x="43" y="45">async function get(id: string) {'{'}</text>
          <path d="m18 39 4 4 4-4" className="systems-check">
            <animateTransform attributeName="transform" type="rotate" values="0 22 41;0 22 41;-90 22 41;-90 22 41;0 22 41;0 22 41"
              keyTimes="0;.23;.34;.70;.81;1" dur={duration} repeatCount="indefinite" />
          </path>
          <defs><clipPath id={bodyClip}><rect x="40" y="48" width="226" height="47">
            <animate attributeName="height" values="47;47;0;0;47;47" keyTimes="0;.23;.34;.70;.81;1" dur={duration} repeatCount="indefinite" />
          </rect></clipPath></defs>
          <g clipPath={`url(#${bodyClip})`}>
            <text x="56" y="61">const user = await users.get(id)</text>
            <text x="56" y="76">return toProfile(user)</text>
            <text x="43" y="90">{'}'}</text>
          </g>
          <During {...folded}>
            <text x="257" y="45">…{'}'}</text>
          </During>
          <g>
            <animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -46;0 -46;0 0;0 0"
              keyTimes="0;.23;.34;.70;.81;1" dur={duration} repeatCount="indefinite" />
            <text x="43" y="108">export {'{ get }'}</text>
          </g>
        </g>
      </g>
      <path d="m74 149 282 53.58-53 40.42L21 189.42Z" className="systems-face" />
      <path d="m21 189.42 282 53.58 53-40.42v4l-53 40.42-282-53.58Z" className="systems-side" />
      <g transform="matrix(1 .19 -.92 .70 74 149)">
        {[0, 1, 2].map(row => (
          <g key={row} transform={`translate(${15 + row * 2} ${6 + row * 8})`}>
            {Array.from({ length: 14 }, (_, key) => <rect key={key} x={18 * key} width="15" height="6" rx="1" className="systems-fine" />)}
          </g>
        ))}
        <rect x="26" y="31" width="37" height="6" rx="1" className="systems-fine" />
        <rect x="67" y="31" width="128" height="6" rx="1" className="systems-fine" />
        <rect x="199" y="31" width="56" height="6" rx="1" className="systems-fine" />
        <rect x="102" y="40" width="79" height="14" rx="2" />
      </g>
    </Drawing>
  )
}

export function AutomationFigure(props: FigureProps) {
  return (
    <Drawing {...props} stillAt={0.85}>
      <g transform="matrix(1 .13 -.16 .94 63 24)">
        <path d="M4 4h263l37 35v159H4Z" className="systems-side" />
        <path d="M0 0h267l33 33v161H0Z" className="systems-face" />
        <path d="M267 0v33h33" className="systems-side" />
        <path d="M21 49h255m-255 72h255" className="systems-fine" />
        <text x="21" y="30">Booking request</text>
        <text x="21" y="77" className="systems-quote"><tspan textLength="50" lengthAdjust="spacingAndGlyphs">Move</tspan> my booking</text>
        <text x="21" y="104" className="systems-quote">to <tspan x="49" textLength="61" lengthAdjust="spacingAndGlyphs">Friday</tspan>.</text>

        <path d="M22 83q23 1 48-1" pathLength="1" strokeDasharray="1" className="systems-check">
          <animate attributeName="stroke-dashoffset" values="1;1;0;0;1;1" keyTimes="0;.13;.27;.89;.97;1" dur={duration} repeatCount="indefinite" />
        </path>
        <path d="M49 110q32 1 62-1" pathLength="1" strokeDasharray="1" className="systems-check">
          <animate attributeName="stroke-dashoffset" values="1;1;0;0;1;1" keyTimes="0;.34;.48;.89;.97;1" dur={duration} repeatCount="indefinite" />
        </path>

        <g className="systems-field">
          <text x="21" y="146">Intent</text><text x="158" y="146">Day</text>
        </g>
        <During start={0.28} end={0.96}><text x="21" y="173" className="systems-value">Reschedule</text></During>
        <During start={0.49} end={0.96}><text x="158" y="173" className="systems-value">Friday</text></During>
      </g>
    </Drawing>
  )
}
