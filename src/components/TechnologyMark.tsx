import { marks, type Technology } from '@/data/stack'

export default function TechnologyMark({ name, className }: { name: Technology; className: string }) {
  const Mark = marks[name]
  if (typeof Mark === 'string') {
    return <img src={`/assets/stack/${Mark}`} width="20" height="20" className={`tech-logo ${className}`} alt="" />
  }
  return <Mark className={className} aria-hidden="true" />
}
