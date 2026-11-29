import { Drawing, During, Wire, duration, type FigureProps } from './SkillDrawing'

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
  return (
    <Drawing {...props}>
      <Wire path="M151 146 203 176 293 125" start={0.28} end={0.46} reply={{ start: 0.59, end: 0.77 }} />
      <g transform="matrix(1 -.29 0 1 40 79)">
        <rect x="5" y="-2" width="109" height="150" rx="13" className="systems-side" />
        <rect width="109" height="150" rx="13" className="systems-face" />
        <rect x="5" y="5" width="99" height="139" rx="10" />
        <path d="M43 12h23m-22 125h22" className="systems-fine" />
        <path d="M20 45V31h14m39 0h14v14m0 38v14H73m-39 0H20V83" />
        <g transform="translate(35 45)">
          {[[0,0],[24,0],[0,24]].map(([x,y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              <rect width="13" height="13" /><rect x="4" y="4" width="5" height="5" className="systems-ink" />
            </g>
          ))}
          <path d="M18 1v5m0 6v9h9m6-4h5M1 18h10m4 5h8v12m5-11h8v5h-5v7m5-1h3" />
        </g>
        <During start={0.015} end={0.28}>
          <path d="M22 34h63" className="systems-check">
            <animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 58;0 58"
              keyTimes="0;.015;.28;1" dur={duration} repeatCount="indefinite" />
          </path>
        </During>
        <g textAnchor="middle">
          <During start={0.28} end={0.995} outside><text x="55" y="121">Scan ticket</text></During>
          <During start={0.28} end={0.77}><text x="55" y="121">Checking…</text></During>
          <During start={0.77} end={0.995}><text x="55" y="121">Admitted</text></During>
        </g>
      </g>
      <g transform="matrix(.96 -.34 0 1 271 107)">
        <rect x="4" y="-3" width="113" height="83" rx="5" className="systems-side" />
        <rect width="113" height="83" rx="5" className="systems-face" />
        <path d="M1 21h111M9 10h2m6 0h2m6 0h2" />
        <text x="10" y="44" className="systems-code">POST /scan</text>
        <During start={0.55} end={0.995}>
          <path d="m11 63 4 4 8-9" className="systems-check" /><text x="31" y="68">Valid</text>
        </During>
      </g>
      <g className="systems-labels">
        <text x="96" y="247">Camera</text><text x="330" y="207">Check-in API</text>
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
