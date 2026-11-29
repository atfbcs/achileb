import { useId } from 'react'
import { Drawing, During, duration, type FigureProps } from './SkillDrawing'

export function BackendFigure(props: FigureProps) {
  const rowClip = useId()
  return (
    <Drawing {...props} stillAt={0.8}>
      <g transform="matrix(1 .16 -.17 .94 59 30)">
        <rect x="4" y="4" width="327" height="167" rx="7" className="systems-side" />
        <rect width="327" height="167" rx="7" className="systems-face" />
        <ellipse cx="24" cy="16" rx="8" ry="3" />
        <path d="M16 16v9a8 3 0 0 0 16 0v-9m-16 4a8 3 0 0 0 16 0" />
        <text x="43" y="25" className="systems-value">event_log</text>
        <path d="M1 38h325m-325 25h325m-325 25h325m-325 25h325m-325 25h325M66 39v98m107-98v98" className="systems-fine" />
        <g className="systems-field"><text x="15" y="55">id</text><text x="79" y="55">time</text><text x="187" y="55">action</text></g>
        <text x="15" y="81">104</text><text x="79" y="81">09:41:02</text><text x="187" y="81">created</text>
        <text x="15" y="106">105</text><text x="79" y="106">09:41:18</text><text x="187" y="106">edited</text>
        <defs>
          <clipPath id={rowClip}>
            <rect x="1" y="114" height="23" width="0">
              <animate attributeName="width" values="0;0;325;325;0;0" keyTimes="0;.23;.42;.94;.98;1" dur={duration} repeatCount="indefinite" />
            </rect>
          </clipPath>
        </defs>
        <g clipPath={`url(#${rowClip})`}>
          <rect x="1" y="114" width="325" height="23" className="systems-highlight" />
          <text x="15" y="131">106</text><text x="79" y="131">09:42:06</text><text x="187" y="131">published</text>
        </g>
        <g className="systems-field">
          <During start={0.42} end={0.98} outside><text x="15" y="157">2 rows</text></During>
          <During start={0.42} end={0.98}><text x="15" y="157">3 rows</text></During>
          <During start={0.42} end={0.98}><text x="311" y="157" textAnchor="end">1 row inserted</text></During>
        </g>
      </g>
    </Drawing>
  )
}

function IntakeFan({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 51)`}>
      <circle r="37" /><circle r="33" className="systems-fine" />
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={duration} repeatCount="indefinite" />
        {Array.from({ length: 7 }, (_, blade) => (
          <path key={blade} transform={`rotate(${blade * 360 / 7})`}
            d="M-4-9Q-21-15-18-26Q-11-32-1-31Q-6-21 3-9Z" className="systems-side" />
        ))}
      </g>
      <circle r="9" className="systems-face" /><circle r="3" className="systems-fine" />
      <path d="M-26-26-7-7m14 14 19 19m-52 0L-7 7m14-14 19-19" className="systems-fine" />
    </g>
  )
}

export function CloudFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      <g transform="matrix(1 .17 0 1 35 75)">
        <path d="M0 0 62-51h281L281 0Z" className="systems-face" />
        <path d="m281 0 62-51v102l-62 51Z" className="systems-side" />
        <path d="M0 0h281v102H0Z" className="systems-face" />
        <path d="M10 1v100M271 1v100" className="systems-fine" />
        {[5, 276].map(x => <g key={x}><circle cx={x} cy="11" r="2" /><circle cx={x} cy="91" r="2" /></g>)}
        <g className="systems-fine">
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <path key={i} d={`M${49 + 9 * i} -11l26-21m79 21 26-21`} />)}
          {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M297 ${15 + i * 8}l30-25`} />)}
        </g>
        <IntakeFan x={54} /><IntakeFan x={135} />
        {[0, 1, 2].map(bay => (
          <g key={bay} transform={`translate(183 ${15 + 25 * bay})`}>
            <rect width="77" height="20" rx="3" className="systems-side" />
            <path d="M8 6h40v7H8Z" className="systems-face" />
            <circle cx="66" cy="10" r="2" className="systems-light">
              <animate attributeName="opacity" values=".25;.25;1;.35;1;.25;.25" keyTimes="0;.16;.20;.25;.33;.39;1"
                begin={`${bay * 0.36}s`} dur={duration} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </g>
    </Drawing>
  )
}

export function PaymentsFigure(props: FigureProps) {
  const paperSlot = useId()
  const tornEdge = 'l6 3 6-3'.repeat(15)
  return (
    <Drawing {...props} stillAt={0.8}>
      <g transform="matrix(1 .15 0 1 46 25)">
        <path d="M0 129 57 88h273l-57 41Z" className="systems-face" />
        <path d="m273 129 57-41v56l-57 41Z" className="systems-side" />
        <path d="M0 129h273v56H0Z" className="systems-face" />
        <path d="M1 139h271m13 6 32-23m-32 30 32-23m-32 30 32-23" className="systems-fine" />
        <rect x="20" y="153" width="22" height="9" rx="4.5" />
        <circle cx="53" cy="157.5" r="2" className="systems-light" />
        <path d="M54 116 66 107h196l-12 9Z" className="systems-side" />
        <path d="M61 113h190" />
        <defs><clipPath id={paperSlot}><rect x="62" y="-6" width="192" height="119" /></clipPath></defs>
        <g clipPath={`url(#${paperSlot})`}>
          <g>
            <animateTransform attributeName="transform" type="translate" values="0 102;0 102;0 69;0 69;0 38;0 38;0 0;0 0;0 -12;0 -12"
              keyTimes="0;.05;.22;.26;.4;.45;.63;.87;.97;1" dur={duration} repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.90;.98;1" dur={duration} repeatCount="indefinite" />
            <path d={`M66 113V4${tornEdge}v109Z`} className="systems-face" />
            <text x="80" y="29" className="systems-value">Receipt</text>
            <path d="M79 39h153m-153 39h153" className="systems-fine" strokeDasharray="2 3" />
            <text x="80" y="62">Monthly plan</text><text x="234" y="62" textAnchor="end">€18.00</text>
            <path d="m81 92 4 4 8-9" className="systems-check" />
            <text x="100" y="97">Paid</text>
          </g>
        </g>
      </g>
    </Drawing>
  )
}
