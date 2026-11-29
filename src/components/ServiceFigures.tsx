import { Drawing, During, Wire, duration, type FigureProps } from './SkillDrawing'

export function BackendFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      <Wire path="M112 151 148 171 180 153" start={0.04} end={0.18} reply={{ start: 0.74, end: 0.88 }} />
      <path d="m180 153 2-36 22-13m-24 49 45 25 16-9" className="systems-wire" />
      <Wire path="m180 153 45-25" start={0.18} end={0.29} reply={{ start: 0.63, end: 0.74 }} />
      <Wire path="m225 128 31 17.5 22-12.5" start={0.29} end={0.43} reply={{ start: 0.49, end: 0.63 }} />
      <g transform="matrix(1 .35 0 1 13 52)">
        <rect x="4" y="-3" width="118" height="107" rx="5" className="systems-side" />
        <rect width="118" height="107" rx="5" className="systems-face" />
        <path d="M1 15h116M9 8h2m6 0h2m6 0h2" />
        <g className="systems-code">
          <text x="9" y="35">SELECT name</text><text x="9" y="51">FROM events</text><text x="9" y="67">WHERE id = 42</text>
        </g>
        <path d="M9 77h98" className="systems-fine" />
        <During start={0.88} end={0.995}><text x="9" y="96">→ Atlas</text></During>
      </g>
      {[[180,153],[204,104],[225,128],[241,169]].map(([x,y]) => (
        <path key={x} transform={`translate(${x} ${y})`} d="m-8 0 8-4.5L8 0 0 4.5Z" className="systems-face" />
      ))}
      <g transform="matrix(.96 -.34 0 1 277 76)">
        <rect x="4" y="-2" width="119" height="99" rx="4" className="systems-side" />
        <rect width="119" height="99" rx="4" className="systems-face" />
        <During start={0.43} end={0.995}><rect x="1" y="50" width="117" height="23" className="systems-scan-band" /></During>
        <path d="M1 25h117m-117 24h117m-117 25h117M38 1v97" className="systems-fine" />
        <text x="10" y="17">id</text><text x="48" y="17">name</text>
        <text x="10" y="42">17</text><text x="48" y="42">Nova</text>
        <text x="10" y="66">42</text><text x="48" y="66">Atlas</text>
        <text x="10" y="91">68</text><text x="48" y="91">Muse</text>
      </g>
      <g className="systems-labels">
        <text x="70" y="226">Query</text><text x="205" y="205">Index</text><text x="336" y="196">Table row</text>
      </g>
    </Drawing>
  )
}

export function CloudFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      <Wire path="M100 151 149 179 205 147" start={0.04} end={0.21} reply={{ start: 0.70, end: 0.87 }} />
      <Wire path="M206 149 262 181 351 131" start={0.26} end={0.43} reply={{ start: 0.48, end: 0.65 }} />
      <g transform="matrix(1 .4 0 1 18 67)">
        <rect x="4" y="-3" width="101" height="83" rx="5" className="systems-side" />
        <rect width="101" height="83" rx="5" className="systems-face" />
        <path d="M1 17h99M9 8h2m6 0h2m6 0h2" />
        <text x="10" y="41">/logo.svg</text>
        <During start={0.87} end={0.995}><text x="10" y="66">200 OK</text></During>
      </g>
      <g transform="translate(206 120)">
        <circle r="32" className="systems-face" /><ellipse rx="15" ry="32" />
        <path d="M-31 0h62m-55-20q24 12 48 0m-48 40q24-12 48 0" className="systems-fine" />
        <During start={0.21} end={0.65}>
          <rect x="-23" y="39" width="46" height="21" rx="4" className="systems-face" />
          <text x="0" y="54" textAnchor="middle" className="systems-code">MISS</text>
        </During>
      </g>
      <g transform="translate(350 48)">
        <path className="systems-side" d="M-43 20 6 48l38-22v79l-38 22-49-28Z" />
        <path className="systems-face" d="m-43 20 38-22 49 28L6 48Z" />
        <path d="M6 48v79m12-85v59m7-63v59m7-63v59" className="systems-fine" />
        {[0, 22, 44].map(y => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="m-38 32 37 21v13l-37-21Z" className="systems-face" />
            <path d="m-32 40 15 8.5" />
            <circle cx="-8" cy="55" r="1.5" className="systems-ink" />
          </g>
        ))}
        <During start={0.43} end={0.50}><circle cx="-8" cy="77" r="2.1" className="systems-light" /></During>
      </g>
      <g className="systems-labels">
        <text x="69" y="217">Browser</text><text x="206" y="211">Edge cache</text><text x="350" y="207">Origin</text>
      </g>
    </Drawing>
  )
}

export function PaymentsFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      <Wire path="m85 133 66 38 47-27" start={0.04} end={0.32} />
      <Wire path="m215 145 48 28 68-39" start={0.54} end={0.73} />
      <g transform="matrix(1 .37 -.26 .88 38 67)">
        <rect x="4" y="4" width="117" height="73" rx="7" className="systems-side" />
        <rect width="117" height="73" rx="7" className="systems-face" />
        <rect x="12" y="16" width="22" height="16" rx="3" />
        <path d="M12 24h22m-14-8v16m7-16v16M13 49h12m6 0h12m6 0h12m6 0h12m-66 10h32" className="systems-fine" />
        <path d="M89 17q6 4 0 9m4-12q10 7 0 15m4-19q14 10 0 23" />
      </g>
      <g transform="matrix(.92 -.32 0 1 163 106)">
        <rect x="3" y="-2" width="91" height="67" rx="4" className="systems-side" />
        <rect width="91" height="67" rx="4" className="systems-face" />
        <path d="M1 18h89" className="systems-fine" />
        <g className="systems-code"><text x="8" y="13">Event</text><text x="8" y="38">Signed</text><text x="8" y="56">New ID</text></g>
        <During start={0.36} end={0.995}><path d="m66 33 4 4 8-9" className="systems-check" /></During>
        <During start={0.48} end={0.995}><path d="m66 51 4 4 8-9" className="systems-check" /></During>
      </g>
      <g transform="translate(341 110)">
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -17;0 -17;0 0"
            keyTimes="0;.73;.81;.96;1" dur={duration} repeatCount="indefinite" />
          <path d="M-21 24v-52a20 17 0 0 1 40 0V3h-6v-30a14 11 0 0 0-28 0v51Z" className="systems-face" />
        </g>
        <path d="m-39-2 20-11 56 20-19 12Z" className="systems-face" />
        <path d="m-39-2 57 21 19-12v44L18 64l-57-21Z" className="systems-side" />
        <path d="M18 19v45" />
        <During start={0.81} end={0.96}><path d="m-22 25 7 9 14-13" className="systems-check" /></During>
      </g>
      <g className="systems-labels">
        <text x="75" y="205">Stripe</text><text x="205" y="201">Verify event</text><text x="341" y="207">Access</text>
      </g>
    </Drawing>
  )
}
