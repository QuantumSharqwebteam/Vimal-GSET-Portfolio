import { TICKER } from '../data/content'

export default function Ticker() {
  const row = [...TICKER, ...TICKER]
  return (
    <div className="overflow-hidden border-y border-line bg-gradient-to-r from-sky via-lav to-peach py-4" aria-label="What Vimal works on">
      <ul className="flex w-max animate-marquee gap-10 motion-reduce:animate-none" aria-hidden="false">
        {row.map((t, i) => (
          <li key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-h4 text-ink" aria-hidden={i >= TICKER.length}>
            {t}
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
          </li>
        ))}
      </ul>
    </div>
  )
}
