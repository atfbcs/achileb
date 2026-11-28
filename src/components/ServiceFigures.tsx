import { Drawing, Wire, duration, type FigureProps } from './SkillDrawing'

export function BackendFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      <Wire path="m109 151 44 25 42-24" start={0.04} end={0.28} />
      <path d="m195 152-25-14v-14m25 28 27 15v14m-27-29 48-27v-14" className="systems-wire" />
      <Wire path="m195 152 49-27v-14l81-46" start={0.28} end={0.64} />
      <g transform="matrix(1 .4 0 1 14 66)">
        <rect x="4" y="-3" width="116" height="83" rx="5" className="systems-side" />
        <rect width="116" height="83" rx="5" className="systems-face" />
        <path d="M1 16h114M9 8h2m6 0h2m6 0h2" />
        <text x="11" y="39">SELECT id</text><text x="11" y="55">FROM events</text>
        <path d="M12 67h24" className="systems-check" />
      </g>
      {[[170,120],[195,152],[222,184],[244,109]].map(([x,y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="m-9 0 9-5 9 5-9 5Z" className="systems-face" />
        </g>
      ))}
      <g transform="translate(334 75)">
        <path className="systems-side" d="M-43 0a43 16 0 0 1 86 0v76a43 16 0 0 1-86 0Z" />
        <ellipse rx="43" ry="16" className="systems-face" />
        <ellipse rx="28" ry="9" className="systems-fine" />
        <path d="M-43 22a43 16 0 0 0 86 0m-86 24a43 16 0 0 0 86 0m-86 23a43 16 0 0 0 86 0" />
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;-14 7;-14 7;0 0;0 0"
            keyTimes="0;.53;.66;.81;.94;1" dur={duration} repeatCount="indefinite" />
          <path className="systems-face" d="M-43 31a43 16 0 0 0 86 0v10a43 16 0 0 1-86 0Z" />
          <path d="m11 46 11-2" className="systems-check" />
        </g>
      </g>
      <g className="systems-labels">
        <text x="70" y="213">Query</text><text x="203" y="225">Index</text><text x="334" y="197">Record</text>
      </g>
    </Drawing>
  )
}

export function CloudFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      <Wire path="m73 152 68 39q5 3 10 0l63-37" start={0.04} end={0.4} />
      <Wire path="m220 169 59 33q5 3 10 0l65-37" start={0.52} end={0.87} />
      {/* The build artifact enters the rack, then the edge serves the release. */}
      <g transform="translate(69 127)">
        <path d="M-36-3 0-23 36-3 0 18Z" className="systems-face" />
        <path d="m-36-3 36 21 36-21v25L0 43l-36-21Z" className="systems-side" />
        <path d="M0 18v25m-29-37v13m6-10v13m6-9v12m6-10v13m22-9 14-8" />
      </g>
      <g transform="translate(210 44)">
        <path className="systems-face" d="m-46 20 39-22 51 29L6 50Z" />
        <path className="systems-side" d="M-46 20 6 50l38-23v82l-38 22-52-30Z" />
        <path d="M6 50v81m12-87v61m6-65v61m6-65v61" className="systems-fine" />
        {[0,1,2].map(i => (
          <g key={i} transform={`translate(0 ${22*i})`}>
            <g>
              {i===1 && <animateTransform attributeName="transform" type="translate" values="-8 4;-8 4;0 0;0 0;-8 4"
                keyTimes="0;.26;.45;.85;1" dur={duration} repeatCount="indefinite" />}
              <path d="m-41 33 40 23v13l-40-23Z" className="systems-face" />
              <path d="m-35 41 16 9" />
              <circle cx="-9" cy="57" r="1.7" className={i===1?'systems-light':'systems-ink'} />
            </g>
          </g>
        ))}
      </g>
      <g transform="translate(351 131)">
        <circle r="32" className="systems-face" />
        <ellipse rx="15" ry="32" />
        <path d="M-31 0h62m-55-20q24 12 48 0m-48 40q24-12 48 0" className="systems-fine" />
        <circle cx="12" cy="-13" r="3" className="systems-light">
          <animate attributeName="opacity" values=".2;.2;1;1;.2" keyTimes="0;.73;.84;.92;1" dur={duration} repeatCount="indefinite" />
        </circle>
      </g>
      <g className="systems-labels">
        <text x="61" y="200">Build</text><text x="206" y="222">Self-hosted</text><text x="354" y="190">Edge</text>
      </g>
    </Drawing>
  )
}

export function PaymentsFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      <Wire path="m85 133 72 42 52-30" start={0.04} end={0.34} />
      <Wire path="m206 146 54 31 66-37" start={0.39} end={0.72} />
      <g transform="matrix(1 .37 -.26 .88 38 67)">
        <rect x="4" y="4" width="117" height="73" rx="7" className="systems-side" />
        <rect width="117" height="73" rx="7" className="systems-face" />
        <rect x="12" y="16" width="22" height="16" rx="3" />
        <path d="M12 24h22m-14-8v16m7-16v16M13 49h12m6 0h12m6 0h12m6 0h12m-66 10h32" className="systems-fine" />
        <path d="M89 17q6 4 0 9m4-12q10 7 0 15m4-19q14 10 0 23" />
      </g>
      <g transform="translate(204 144)">
        <path d="m-28-1 28-16 30 17-29 16Z" className="systems-face" />
        <path d="m-28-1 29 17 29-16v6L1 23-28 6Z" className="systems-side" />
        <path d="m-10-3 8 5-5 3m10 0 7-4-5-3" />
      </g>
      <g transform="translate(333 114)">
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -12;0 -12;0 0"
            keyTimes="0;.61;.75;.91;1" dur={duration} repeatCount="indefinite" />
          <path d="M-21 3v-32a20 17 0 0 1 40 0v28h-6v-27a14 11 0 0 0-28 0V5Z" className="systems-face" />
        </g>
        <path d="m-39-2 20-11 56 20-19 12Z" className="systems-face" />
        <path d="m-39-2 57 21 19-12v44L18 64l-57-21Z" className="systems-side" />
        <path d="M18 19v45" /><path d="m-22 25 7 9 14-13" className="systems-check" pathLength="1" strokeDasharray="1">
          <animate attributeName="stroke-dashoffset" values="1;1;0;0;1" keyTimes="0;.63;.76;.93;1" dur={duration} repeatCount="indefinite" />
        </path>
      </g>
      <g className="systems-labels">
        <text x="75" y="201">Payment</text><text x="201" y="193">Webhook</text><text x="333" y="208">Access</text>
      </g>
    </Drawing>
  )
}
