import { Drawing, Wire, duration, type FigureProps } from './SkillDrawing'

export function InterfacesFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      {/* Dashed registration lines connect the lifted UI back to its layout. */}
      <g transform="matrix(1 .36 -.78 .52 110 81)">
        <rect x="4" y="7" width="215" height="123" rx="6" className="systems-side" />
        <rect width="215" height="123" rx="6" className="systems-face" />
        <path d="M1 19h212M12 10h2m6 0h2m6 0h2M45 20v100M9 35h23m-23 11h16m-16 11h22" />
        <rect x="58" y="33" width="139" height="68" rx="3" className="systems-fine" />
      </g>
      <path d="M141 110v27m119 13v29m-160-47v28" className="systems-return" />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 6;0 -9;0 -9;0 6;0 6"
          keyTimes="0;.3;.62;.88;1" dur={duration} repeatCount="indefinite" />
        <g transform="matrix(1 .36 -.78 .52 141 101)">
          <rect x="3" y="4" width="127" height="66" rx="4" className="systems-side" />
          <rect width="127" height="66" rx="4" className="systems-face" />
          <rect x="10" y="10" width="30" height="27" rx="3" />
          <path d="m12 32 9-10 7 5 5-4 5 7M50 14h59m-59 9h42m-42 10h30M11 49h72" className="systems-fine" />
          <rect x="91" y="44" width="25" height="11" rx="5.5" />
          <circle cx="97" cy="49.5" r="3" className="systems-light">
            <animate attributeName="cx" values="97;97;110;110;97;97" keyTimes="0;.27;.37;.64;.74;1"
              dur={duration} repeatCount="indefinite" />
          </circle>
        </g>
      </g>
      <path d="m232 122 66-43h30m-33 119 34 14h17" className="systems-fine" />
      <g className="systems-labels">
        <text x="347" y="68">Component</text><text x="357" y="234">Layout</text>
      </g>
    </Drawing>
  )
}

export function MobileFigure(props: FigureProps) {
  return (
    <Drawing {...props}>
      <Wire path="m80 146 63 35q5 3 11 0l85-47" start={0.08} end={0.52} />
      {/* A device token and a native bridge deliver a push to the handset. */}
      <g transform="translate(72 133)">
        <path className="systems-side" d="m-44 0 43 25 42-24v8L-1 33-44 8Z" />
        <path className="systems-face" d="m-44 0 41-24L41 1-1 25Z" />
        <g transform="matrix(.95 .52 -.8 .46 -6 -13)">
          <rect width="29" height="24" rx="2" />
          <path d="m1 2 13.5 11L28 2m-27 20 8-9m19 9-8-9" />
        </g>
      </g>
      <g transform="matrix(1 -.4 0 1 214 77)">
        <rect x="6" y="-2" width="103" height="171" rx="14" className="systems-side" />
        <rect width="103" height="171" rx="14" className="systems-face" />
        <rect x="5" y="5" width="93" height="159" rx="11" />
        <path d="M40 12h24m-21 144h18M15 83h57m-57 9h38m-38 35h54m-54 9h34" className="systems-fine" />
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 -5;0 -5;0 6;0 6;0 -5"
            keyTimes="0;.37;.55;.82;1" dur={duration} repeatCount="indefinite" />
          <rect x="10" y="29" width="84" height="29" rx="5" className="systems-side" />
          <rect x="8" y="26" width="84" height="29" rx="5" className="systems-face" />
          <circle cx="19" cy="40" r="3" className="systems-light" />
          <path d="M29 36h44m-44 8h30" />
        </g>
      </g>
      <path d="m302 92 40-31h56" className="systems-fine" />
      <g className="systems-labels">
        <text x="63" y="197">Push</text><text x="152" y="215">Native bridge</text><text x="368" y="42">Notification</text>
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
        {[19, 114, 218].map(x => <path key={x} d={`M${x} 16l5 5-5 5-5-5Z`} className="systems-face" />)}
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
