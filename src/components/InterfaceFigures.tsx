import { useId } from 'react'
import { Drawing, During, duration, type FigureProps } from './SkillDrawing'

export function InterfacesFigure(props: FigureProps) {
  // A filter change commits the control, visible rows and count together.
  const filter = { start: 0.29, end: 0.995 }
  return (
    <Drawing {...props}>
      <g transform="matrix(1 .22 -.21 .86 54 43)">
        <rect x="4" y="5" width="258" height="150" rx="6" className="systems-side" />
        <rect width="258" height="150" rx="6" className="systems-face" />
        <path d="M1 18h256M10 9h2m6 0h2m6 0h2" />
        <rect x="12" y="27" width="30" height="14" rx="7" className="systems-side" />
        <During {...filter} outside><circle cx="19" cy="34" r="4" className="systems-ink" /></During>
        <During {...filter}><circle cx="35" cy="34" r="4" className="systems-light" /></During>
        <text x="49" y="38">Available only</text>
        <g textAnchor="end">
          <During {...filter} outside><text x="245" y="38">3 rooms</text></During>
          <During {...filter}><text x="245" y="38">2 rooms</text></During>
        </g>
        <path d="M12 51h233" className="systems-fine" />
        <g>
          <text x="17" y="73">Studio</text><text x="185" y="73">Open</text>
          <During {...filter} outside>
            <text x="17" y="100">Hall</text><text x="185" y="100">Booked</text>
          </During>
          <g>
            <animateTransform attributeName="transform" type="translate" values="0 0;0 -27;0 0;0 0"
              keyTimes={`0;${filter.start};${filter.end};1`} calcMode="discrete" dur={duration} repeatCount="indefinite" />
            <text x="17" y="127">Loft</text><text x="185" y="127">Open</text>
          </g>
        </g>
      </g>
      <path d="m300 113 32-21h56m-99 92 33 19h64" className="systems-fine" />
      <g className="systems-labels"><text x="362" y="83">Filter</text><text x="357" y="224">Results</text></g>
    </Drawing>
  )
}

export function MobileFigure(props: FigureProps) {
  const display = useId()
  return (
    <Drawing {...props} stillAt={0.74}>
      <g transform="matrix(1.11 .27 -.78 .82 223 25)">
        <rect x="4" y="4" width="142" height="225" rx="18" className="systems-side" />
        <rect width="142" height="225" rx="18" className="systems-face" />
        <rect x="5" y="5" width="132" height="215" rx="14" />
        <path d="M146 64v25m-146-22v14m0 7v14" />
        <rect x="57" y="11" width="28" height="5" rx="2.5" className="systems-side" />
        <defs><clipPath id={display}><rect x="7" y="22" width="128" height="196" rx="10" /></clipPath></defs>
        <g clipPath={`url(#${display})`}>
          <text x="16" y="55" className="systems-value">Settings</text>
          <path d="M16 67h110" className="systems-fine" />
          {['Account', 'Appearance', 'Privacy'].map((name, row) => (
            <g key={name} transform={`translate(0 ${27 * row})`}>
              <text x="16" y="89">{name}</text>
              <path d="m117 80 5 5-5 5m-101 7h105" className="systems-fine" />
            </g>
          ))}
          <During start={0.13} end={0.26}>
            <circle cx="117" cy="112" r="4" className="systems-check">
              <animate attributeName="r" values="3;3;10;10" keyTimes="0;.13;.26;1" dur={duration} repeatCount="indefinite" />
            </circle>
          </During>
          <rect x="7" y="22" width="128" height="196" className="systems-scrim">
            <animate attributeName="opacity" values="0;0;.10;.10;0;0" keyTimes="0;.21;.33;.82;.94;1" dur={duration} repeatCount="indefinite" />
          </rect>
          <g>
            <animateTransform attributeName="transform" type="translate" values="0 142;0 142;0 0;0 0;0 142;0 142"
              keyTimes="0;.21;.33;.82;.94;1" calcMode="spline" keySplines="0 0 1 1;.2 .8 .2 1;0 0 1 1;.5 0 .8 .3;0 0 1 1" dur={duration} repeatCount="indefinite" />
            <path d="M7 227V99q0-16 16-16h96q16 0 16 16v128Z" className="systems-face" />
            <path d="M60 91h22" />
            <text x="17" y="115" className="systems-value">Appearance</text>
            <path d="M17 125h107" className="systems-fine" />
            <text x="17" y="146">System</text><text x="17" y="171">Light</text><text x="17" y="196">Dark</text>
            <path d="m108 140 4 4 8-9" className="systems-check" />
          </g>
        </g>
        <path d="M56 212h30" />
      </g>
    </Drawing>
  )
}

export function GraphicsFigure(props: FigureProps) {
  const curve = 'M22 86C93 88 111 22 199 34'
  return (
    <Drawing {...props}>
      <g transform="matrix(1 .25 -.38 .7 91 42)">
        <rect x="4" y="6" width="239" height="120" rx="5" className="systems-side" />
        <rect width="239" height="120" rx="5" className="systems-face" />
        <path d="M1 14h237m-225-7h2m6 0h2m6 0h2" />
        <path d="M22 86 93 88M111 22 199 34" className="systems-fine" />
        <circle cx="93" cy="88" r="3" /><circle cx="111" cy="22" r="3" />
        <path d={curve} />
        <rect x="19" y="83" width="6" height="6" className="systems-face" />
        <rect x="196" y="31" width="6" height="6" className="systems-face" />
        <circle r="4" className="systems-light">
          <animateMotion path={curve} keyPoints="0;1;1;0" keyTimes="0;.68;.78;1" calcMode="linear" dur={duration} repeatCount="indefinite" />
        </circle>
      </g>
      <g transform="matrix(1 .25 -.38 .7 58 151)">
        <rect x="3" y="4" width="237" height="37" rx="4" className="systems-side" />
        <rect width="237" height="37" rx="4" className="systems-face" />
        <path d="M15 21h205m-205-15v5m27-5v4m27-4v5m27-5v4m27-4v5m27-5v4m27-4v5m27-5v4" className="systems-fine" />
        {[19, 218].map(x => <path key={x} d={`M${x} 16l5 5-5 5-5-5Z`} className="systems-face" />)}
        <g>
          <animateTransform attributeName="transform" type="translate" values="19 0;218 0;218 0;19 0" keyTimes="0;.68;.78;1" dur={duration} repeatCount="indefinite" />
          <path d="M0 3v29m-3-29 3 4 3-4" className="systems-check" />
        </g>
      </g>
      <path d="m293 102 37-20h54m-114 128 42 12h46" className="systems-fine" />
      <g className="systems-labels">
        <text x="354" y="70">Bézier path</text><text x="332" y="245">Keyframes</text>
      </g>
    </Drawing>
  )
}
