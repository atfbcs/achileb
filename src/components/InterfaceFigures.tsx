import { useId, type ReactNode } from 'react'
import { Drawing, During, Signal, UprightPanel, duration, type FigureProps } from './SkillDrawing'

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

function Phone({ x, children }: { x: number; children: ReactNode }) {
  return (
    <UprightPanel x={x} y={42} width={122} height={148} radius={13}>
      <rect x="5" y="5" width="112" height="137" rx="9" />
      <path d="M49 12h24m-23 124h22" className="systems-fine" />
      {children}
    </UprightPanel>
  )
}

function SettingsList() {
  return (
    <g>
      <text x="14" y="40">Settings</text>
      <path d="M14 48h94m-94 25h94m-94 25h94" className="systems-fine" />
      {['Account', 'Appearance', 'Privacy'].map((name, index) => (
        <g key={name} transform={`translate(0 ${index * 25})`}>
          <text x="14" y="65" className="systems-code">{name}</text>
          <path d="m99 57 4 4-4 4" />
        </g>
      ))}
    </g>
  )
}

export function MobileFigure(props: FigureProps) {
  const screenClip = useId()
  const navigation = 'M158 138h97'
  return (
    <Drawing {...props}>
      <path d={navigation} className="systems-wire" /><path d="m248 132 7 6-7 6" className="systems-wire" />
      <Signal path={navigation} start={0.16} end={0.30} />
      <Phone x={20}>
        <During start={0.14} end={0.42}><rect x="10" y="75" width="101" height="22" rx="3" className="systems-highlight" /></During>
        <SettingsList />
        <During start={0.12} end={0.32}>
          <circle cx="99" cy="86" r="5" className="systems-check">
            <animate attributeName="r" values="3;3;10;10" keyTimes="0;.12;.32;1" dur={duration} repeatCount="indefinite" />
          </circle>
        </During>
      </Phone>

      <Phone x={271}>
        <defs><clipPath id={screenClip}><rect x="7" y="20" width="108" height="108" /></clipPath></defs>
        <g clipPath={`url(#${screenClip})`}>
          <g>
            <animateTransform attributeName="transform" type="translate" values="0 0;0 0;-26 0;-26 0;0 0" keyTimes="0;.30;.39;.955;1" dur={duration} repeatCount="indefinite" />
            <SettingsList />
          </g>
          <g>
            <animateTransform attributeName="transform" type="translate" values="109 0;109 0;0 0;0 0;109 0" keyTimes="0;.30;.39;.955;1" dur={duration} repeatCount="indefinite" />
            <rect x="7" y="20" width="109" height="108" className="systems-screen" />
            <path d="m17 26-4 4 4 4" />
            <text x="22" y="34" className="systems-code">Settings</text>
            <text x="14" y="55">Appearance</text>
            <path d="M14 62h94" className="systems-fine" />
            <text x="14" y="79" className="systems-code">System</text>
            <text x="14" y="99" className="systems-code">Light</text>
            <text x="14" y="119" className="systems-code">Dark</text>
            <path d="m93 74 3 4 8-8" className="systems-check" />
          </g>
        </g>
      </Phone>
      <g className="systems-labels"><text x="83" y="252">List</text><text x="333" y="252">Detail</text></g>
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
