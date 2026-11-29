import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { FiArrowRight, FiPause, FiPlay } from 'react-icons/fi'
import { skillAreas } from '@/data/stack'
import { BrandStripes } from '@/components/BrandStripes'
import TechnologyMark from '@/components/TechnologyMark'
import './About.css'

const cycleTime = 8000
const reducedMotion = '(prefers-reduced-motion: reduce)'

export default function About() {
  const [selected, setSelected] = useState(0)
  const [cycling, setCycling] = useState(() => !window.matchMedia(reducedMotion).matches)
  const panel = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const preference = window.matchMedia(reducedMotion)
    const onChange = () => setCycling(!preference.matches)
    preference.addEventListener('change', onChange)
    return () => preference.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!cycling || !panel.current) return
    let interval: number | undefined
    let visible = false
    function updateTimer() {
      window.clearInterval(interval)
      if (visible && !document.hidden) {
        interval = window.setInterval(() => {
          setSelected(current => (current + 1) % skillAreas.length)
        }, cycleTime)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updateTimer()
    }, { threshold: 0.5 })
    observer.observe(panel.current)
    document.addEventListener('visibilitychange', updateTimer)
    return () => {
      window.clearInterval(interval)
      observer.disconnect()
      document.removeEventListener('visibilitychange', updateTimer)
    }
  }, [cycling])

  function choose(index: number) {
    setSelected(index)
    setCycling(false)
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = skillAreas.length
    let next: number
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowLeft': next = (index + count - 1) % count; break
      case 'ArrowDown':
      case 'ArrowRight': next = (index + 1) % count; break
      case 'Home': next = 0; break
      case 'End': next = count - 1; break
      default: return
    }
    event.preventDefault()
    choose(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden border-t border-rail bg-card py-16 md:py-24">
      <BrandStripes className="pointer-events-none mask-[linear-gradient(to_bottom,black_0%,black_60%,transparent_100%)]" />
      <div id="studies" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 md:px-8">
        <p className="font-mono text-xs tracking-wide text-ink-2">About me</p>
        <div className="mt-4 grid items-end gap-4 md:grid-cols-2 md:gap-0">
          <h2 id="about-title" className="max-w-[13ch] font-display text-[clamp(2.65rem,5.2vw,4.6rem)] leading-[1.01] font-bold tracking-[-0.06em]">
            I build the whole product.
          </h2>
          <p className="max-w-[46ch] text-base leading-relaxed text-ink-2 md:pl-9 lg:pl-12">
            I design the database, write the APIs and build the screens people use. My work runs from the first interaction to the infrastructure behind it.
          </p>
        </div>

        <div className="skills-split">
          <div role="tablist" aria-label="Areas of experience" aria-orientation="vertical" className="skills-list">
            {skillAreas.map((item, index) => (
              <button
                key={item.id}
                ref={node => { tabs.current[index] = node }}
                type="button"
                role="tab"
                id={`skill-tab-${item.id}`}
                aria-selected={index === selected}
                aria-controls={`skill-panel-${item.id}`}
                tabIndex={index === selected ? 0 : -1}
                onFocus={() => setCycling(false)}
                onClick={() => choose(index)}
                onKeyDown={event => navigate(event, index)}
                className="skill-tab"
              >
                <span>{item.name}</span>
                <FiArrowRight aria-hidden="true" />
              </button>
            ))}
          </div>

          <div ref={panel} className="skill-detail">
            <button
              type="button"
              className="skills-playback"
              aria-label={cycling ? 'Pause category rotation' : 'Resume category rotation'}
              title={cycling ? 'Pause category rotation' : 'Resume category rotation'}
              onClick={() => setCycling(current => !current)}
            >
              {cycling ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
            </button>
            {skillAreas.map((item, index) => (
              <div
                key={item.id}
                id={`skill-panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`skill-tab-${item.id}`}
                hidden={index !== selected}
                tabIndex={0}
                onFocus={() => setCycling(false)}
                className="skill-content"
              >
                {index === selected && <>
                  <h3>{item.name}</h3>
                  <p className="skill-description">{item.description}</p>
                  <ul aria-label={`${item.name} technologies`} className={item.toolNotes ? 'skill-tools skill-tools-detailed' : 'skill-tools'}>
                    {item.tools.map(name => (
                      <li key={name}>
                        <TechnologyMark name={name} className="skill-mark" />
                        <span>{name}{item.toolNotes?.[name] && <small>{item.toolNotes[name]}</small>}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="skill-figure">
                    <item.Figure play label={item.figureLabel} />
                  </div>
                </>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
