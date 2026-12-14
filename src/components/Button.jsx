import { cn } from '../lib/cn'

const base =
  'group relative inline-flex min-h-[50px] items-center justify-center overflow-hidden rounded-full border-2 px-6 text-center font-semibold transition duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none'

const variants = {
  solid:
    'border-accent bg-accent text-white shadow-[0_10px_24px_-12px_rgba(27,127,121,.7)] hover:border-ink hover:bg-ink',
  line: 'border-ink bg-transparent text-ink hover:bg-ink hover:text-white',
}

/** Renders an <a> when `href` is given, otherwise a <button>. A soft shimmer sweeps across on hover. */
export default function Button({ href, variant = 'solid', className, children, ...rest }) {
  const Tag = href ? 'a' : 'button'
  const props = href ? { href } : { type: rest.type || 'button' }
  return (
    <Tag className={cn(base, variants[variant], className)} {...props} {...rest}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out-expo group-hover:translate-x-[130%] motion-reduce:hidden"
      />
      <span className="relative">{children}</span>
    </Tag>
  )
}
