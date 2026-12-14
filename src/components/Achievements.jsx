import { ACHIEVEMENTS } from '../data/content'
import { useState, useEffect } from 'react'
import useInView from '../hooks/useInView'
import Container from './Container'
import SectionHead from './SectionHead'
import { cn } from '../lib/cn'

const heights = { 'h-40': 'h-40', first: 'h-56', second: 'h-40' }

export default function Achievements() {
  const [ref, seen] = useInView()
  const [grown, setGrown] = useState(false)
  useEffect(() => {
    if (seen) setGrown(true)
  }, [seen])

  return (
    <section id="achievements" className="bg-butter py-16 sm:py-20 lg:py-28">
      <Container>
        <SectionHead title="Beyond business: three podium finishes." intro="Competitions Vimal has placed in, at national and state level." />
        <ol ref={ref} className="mt-12 grid grid-cols-3 items-end gap-3 sm:gap-6 lg:mx-auto lg:max-w-[820px]">
          {[ACHIEVEMENTS[2], ACHIEVEMENTS[1], ACHIEVEMENTS[0]].map((a, i) => (
            <li key={a.key} className="flex min-w-0 flex-col">
              <div className="px-1 pb-3 text-center sm:px-2">
                <p className="font-display text-h4 text-ink sm:text-h3">{a.title}</p>
                <p className="mt-0.5 text-small text-muted">{a.level}</p>
              </div>
              <div
                style={{ transitionDelay: `${i * 140}ms` }}
                className={cn(
                  'flex items-start justify-center rounded-t-2xl pt-4 font-display text-[2rem] font-bold leading-none tracking-[-0.03em] ring-1 ring-ink/5 transition-[height] duration-[1100ms] ease-out-expo motion-reduce:transition-none sm:text-[2.75rem]',
                  a.first ? 'bg-accent text-white' : 'bg-white text-ink',
                  grown ? (a.first ? 'h-44 sm:h-56' : 'h-32 sm:h-40') : 'h-6',
                )}
              >
                <span className="sr-only">{a.label}</span>
                <span aria-hidden="true">{a.rank}</span>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
