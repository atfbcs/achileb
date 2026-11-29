import { Drawing, During, Signal, Wire, type FigureProps } from './SkillDrawing'

function ServerBlade({ y }: { y: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path className="systems-face" d="m220 69 33-19 41 23-33 19Z" />
      <path className="systems-side" d="m220 69 41 23 33-19v10l-33 19-41-23Z" />
      <path d="M261 92v10m-32-23 12 6.7m30 4.3 11-6.3" />
      <circle cx="247" cy="89" r="1.1" className="systems-ink" />
    </g>
  )
}

export function ArchitectureFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      <Wire path="M82 128 150 166 165 158" start={0.02} end={0.16} reply={{ start: 0.8, end: 0.94 }} />
      <Wire path="M165 158 257 106" start={0.16} end={0.31} reply={{ start: 0.65, end: 0.8 }} />
      <Wire path="M257 106 355 161" start={0.31} end={0.46} reply={{ start: 0.5, end: 0.65 }} />

      {/* An app window and its keyboard sit on the same plane as the wires. */}
      <path className="systems-face" d="m12 112 25-14 79 44-25 14Z" />
      <path className="systems-side" d="m12 112 79 44 25-14v4l-25 14-79-44Z" />
      <path d="m31 113 57 32m-48-33 55 31" className="systems-fine" />
      <g transform="matrix(1 .56 0 1 35 45)">
        <rect x="3" y="-2" width="78" height="54" rx="3" className="systems-side" />
        <rect width="78" height="54" rx="3" className="systems-face" />
        <path d="M1 10h76M7 5h2m3 0h2m3 0h2" />
        <path d="m28 24-8 6 8 6m18-12 8 6-8 6m-7-16-6 20" />
      </g>

      {/* Gateway die with input and output pins. */}
      <g transform="translate(165 154)">
        <path className="systems-side" d="m-34-1 35 20 34-19v7L1 27-34 7Z" />
        <path className="systems-face" d="m-34-1 34-19L35 0 1 19Z" />
        <path className="systems-fine" d="m-23 0 23-13L24 0 1 13Z" />
        <path d="m-23 14-6 3m14 1-6 3m14 2-6 3m28-6 6 3m3-8 6 3" />
        <text transform="matrix(.88 -.5 .6 .64 0 3)" textAnchor="middle">API</text>
      </g>

      <ServerBlade y={19} /><ServerBlade y={9} /><ServerBlade y={-1} />

      {/* The rack's ground axes have slopes ±0.56. A horizontal circle in
          the same parallel projection is an ellipse with ry = 0.56 × rx. */}
      <g transform="translate(355 140)">
        <path className="systems-side" d="M-34 0v37a34 19.04 0 0 0 68 0V0Z" />
        <ellipse rx="34" ry="19.04" className="systems-face" />
        <ellipse rx="23" ry="12.88" className="systems-fine" />
        <path d="M-34 12a34 19.04 0 0 0 68 0M-34 25a34 19.04 0 0 0 68 0" />
        <During start={0.45} end={0.53}><circle cx="17" cy="46" r="2" className="systems-light" /></During>
      </g>
      <g className="systems-labels">
        <text x="51" y="172">App</text><text x="251" y="34">Service</text><text x="351" y="221">Database</text>
      </g>
    </Drawing>
  )
}

export function AutomationFigure(props: FigureProps) {
  const modelLink = 'M148 142 178 159 270 107'
  const toolLink = 'M148 155 231 201 301 162'
  return (
    <Drawing {...props}>
      <Wire path={modelLink} start={0.02} end={0.15} reply={{ start: 0.18, end: 0.31 }} />
      <Wire path={toolLink} start={0.33} end={0.45} reply={{ start: 0.49, end: 0.61 }} />
      <Signal path={modelLink} start={0.64} end={0.76} />
      <Signal path={modelLink} reverse start={0.8} end={0.91} />

      <g transform="matrix(1 .37 0 1 17 54)">
        <rect x="4" y="-3" width="132" height="103" rx="5" className="systems-side" />
        <rect width="132" height="103" rx="5" className="systems-face" />
        <path d="M1 17h130M9 8h2m6 0h2m6 0h2" />
        <text x="10" y="41">Doors open?</text>
        <During start={0.33} end={0.91}>
          <text x="10" y="66" className="systems-code">lookup(event)</text>
        </During>
        <During start={0.92} end={0.995}>
          <rect x="9" y="54" width="92" height="28" rx="4" className="systems-side" />
          <text x="16" y="73">At 19:00.</text>
        </During>
      </g>

      <g transform="translate(273 94)">
        <path d="m-49 0 44-25 52 29-44 25Z" className="systems-face" />
        <path d="m-49 0 52 29L47 4v10L3 39-49 10Z" className="systems-side" />
        <g transform="matrix(.86 .48 -.86 .48 -3 -11)">
          <rect width="34" height="30" rx="3" />
          <path d="M7 7h20v16H7Zm4-13v5m8-5v5m8-5v5M-5 11h5m-5 8h5m34-8h5m-5 8h5" />
        </g>
      </g>

      <g transform="matrix(.88 -.34 0 1 267 171)">
        <rect x="3" y="-2" width="129" height="55" rx="4" className="systems-side" />
        <rect width="129" height="55" rx="4" className="systems-face" />
        <text x="9" y="20" className="systems-code">lookup(event)</text>
        <path d="M1 27h127" />
        <During start={0.46} end={0.995}>
          <text x="9" y="45">doors: 19:00</text>
        </During>
      </g>
      <g className="systems-labels">
        <text x="78" y="237">App</text><text x="278" y="49">Model</text><text x="328" y="245">Search tool</text>
      </g>
    </Drawing>
  )
}
