import Reveal from './Reveal'
import { cn } from '../lib/cn'

export default function SectionHead({ title, intro, className }) {
  return (
    <Reveal className={cn('max-w-[62ch]', className)}>
      <h2 className="font-display text-h2 text-ink">{title}</h2>
      {intro && <p className="mt-4 text-lead text-soft">{intro}</p>}
    </Reveal>
  )
}
