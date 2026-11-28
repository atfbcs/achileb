import { Drawing, Wire, duration, type FigureProps } from './SkillDrawing'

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
      <Wire path="m67 125 83 46 15-8" start={0.02} end={0.24} />
      <Wire path="m165 163 89-50V92" start={0.24} end={0.46} />
      <Wire path="m258 106 95 54v15" start={0.46} end={0.67} />
      <Wire path="m355 178-100 57a10 10 0 0 1-10 0l-173-98" start={0.68} end={0.98} returning />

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

      <ServerBlade y={19} /><ServerBlade y={9} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -6;0 0;0 0"
          keyTimes="0;.32;.43;.55;1" dur={duration} repeatCount="indefinite" />
        <ServerBlade y={-1} />
      </g>

      {/* A disk stack has a continuous outer wall and separate platter edges. */}
      <g transform="translate(355 141)">
        <path className="systems-side" d="M-34 0a34 13 0 0 1 68 0v37a34 13 0 0 1-68 0Z" />
        <ellipse rx="34" ry="13" className="systems-face" />
        <ellipse rx="23" ry="7.5" className="systems-fine" />
        <path d="M-34 12a34 13 0 0 0 68 0m-68 12a34 13 0 0 0 68 0" />
        <circle cx="20" cy="43" r="1.5" className="systems-light">
          <animate attributeName="opacity" values=".2;.2;1;1;.2" keyTimes="0;.52;.62;.76;1" dur={duration} repeatCount="indefinite" />
        </circle>
      </g>
      <g className="systems-labels">
        <text x="51" y="172">App</text><text x="251" y="34">Service</text><text x="351" y="214">Database</text>
      </g>
    </Drawing>
  )
}

function IndexCard({ y, matched = false }: { y: number; matched?: boolean }) {
  return (
    <g transform={`matrix(1 -.36 0 1 244 ${y})`}>
      <rect x="3" y="-2" width="106" height="21" rx="3" className="systems-side" />
      <rect width="106" height="21" rx="3" className="systems-face" />
      <path d="M9 7v7m4-10v10m4-8v8m4-9v9m4-6v6m4-9v9m4-8v8M42 8h24m-24 5h16" />
      {matched ? <path d="m86 10 4 4 7-9" className="systems-check" /> : <path d="M87 10h10" className="systems-fine" />}
    </g>
  )
}

export function AutomationFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      <Wire path="m101 163 57 32q5 3 10 0l105-59v-12" start={0.25} end={0.51} />
      <Wire path="m332 120 36 20q6 4 0 8l-58 32" start={0.62} end={0.85} />

      {/* The scan line travels in the document's own coordinate system. */}
      <path className="systems-side" d="m15 135 63-36 95 54v8l-62 36-96-54Z" />
      <path className="systems-face" d="m15 135 63-36 95 54-62 36Z" />
      <path className="systems-fine" d="m26 135 52-29 84 47-51 29Z" />
      <path d="m136 180 19-11" />
      <g transform="matrix(.88 .5 -.65 .38 77 78)">
        <path className="systems-side" d="M4 6h88l14 15v68H4Z" />
        <path className="systems-face" d="M0 0h88l14 15v68H0Z" />
        <path d="M88 1v14h13M12 15h33m-33 8h21m-21 12h76m-76 8h59m-59 8h70m-70 8h44" />
        <path className="systems-fine" d="M13 70h9m4 0h7m4 0h14" />
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 1;0 67;0 67;0 1"
            keyTimes="0;.28;.86;1" dur={duration} repeatCount="indefinite" />
          <rect x="-3" y="4" width="109" height="7" className="systems-scan-band" />
          <path d="M-3 11h109" className="systems-check" />
        </g>
      </g>

      {/* One retrieved record lifts out of the stack before the action fires. */}
      <IndexCard y={120} />
      <IndexCard y={100} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;-10 -7;-10 -7;0 0;0 0"
          keyTimes="0;.4;.53;.76;.88;1" dur={duration} repeatCount="indefinite" />
        <IndexCard y={80} matched />
      </g>

      <g transform="matrix(.94 .42 -.75 .51 275 168)">
        <rect x="4" y="5" width="77" height="43" rx="5" className="systems-side" />
        <rect width="77" height="43" rx="5" className="systems-face" />
        <circle cx="19" cy="22" r="10" />
        <path d="m13 22 4 4 9-10" pathLength="1" strokeDasharray="1" className="systems-check">
          <animate attributeName="stroke-dashoffset" values="1;1;0;0;1" keyTimes="0;.75;.85;.98;1"
            dur={duration} repeatCount="indefinite" />
        </path>
        <path d="M36 18h27m-27 7h19" />
      </g>
      <g className="systems-labels">
        <text x="84" y="218">Document</text><text x="294" y="24">Vector index</text><text x="300" y="248">Action</text>
      </g>
    </Drawing>
  )
}
