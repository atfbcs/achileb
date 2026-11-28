import TechnologyMark from '@/components/TechnologyMark'
import type { Technology } from '@/data/stack'

const technologies: Technology[] = [
  'React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Radix UI', 'TanStack Query',
  'Python', 'Node.js', 'PostgreSQL', 'Supabase', 'Docker Compose', 'Cloudflare Workers',
  'Swift', 'Kotlin', 'Capacitor', 'Stripe', 'RevenueCat', 'Motion', 'Lottie', 'Vercel',
]

export default function Marquee() {
  const doubled = [...technologies, ...technologies]
  return (
    <section data-section="marquee" className="bg-surface border-y border-rail py-8 overflow-x-auto overflow-y-hidden scrollbar-none overscroll-x-contain">
      <div className="animate-marquee motion-reduce:animate-none w-max flex whitespace-nowrap items-center">
        {doubled.map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="inline-flex items-center gap-2.5 px-7 text-ink-3 hover:text-ink transition-colors"
            aria-hidden={i >= technologies.length || undefined}
            title={label}
          >
            <TechnologyMark name={label} className="size-5 shrink-0 object-contain" />
            <span className="text-[14px] font-medium">{label}</span>
          </span>
        ))}
      </div>
    </section>
  )
}
