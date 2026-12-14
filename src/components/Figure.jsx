import { PHOTOS } from '../data/content'
import { cn } from '../lib/cn'
import { useLightbox } from './Lightbox'
import Reveal from './Reveal'

/**
 * A photo that opens in the lightbox. `frame` sets the crop (Tailwind aspect/height classes),
 * `pos` sets the object-position so faces stay in view at every width.
 */
export default function Figure({ id, frame = 'aspect-[4/3]', pos = '50% 40%', className, delay = 0, showCaption = true, eager = false }) {
  const p = PHOTOS.find((x) => x.id === id)
  const { open } = useLightbox()
  return (
    <Reveal as="figure" delay={delay} className={cn('group flex min-w-0 flex-col', className)}>
      <button
        type="button"
        onClick={() => open(id)}
        aria-label={`Open photo: ${p.caption}`}
        className={cn(
          'relative block w-full overflow-hidden rounded-2xl bg-line shadow-photo ring-1 ring-ink/5',
          frame,
        )}
      >
        <img
          src={p.src}
          alt={p.alt}
          width={p.w}
          height={p.h}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          style={{ objectPosition: pos }}
          className="h-full w-full object-cover transition duration-700 ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none"
        />
      </button>
      {showCaption && <figcaption className="mt-3 max-w-[48ch] text-small text-muted">{p.caption}</figcaption>}
    </Reveal>
  )
}
