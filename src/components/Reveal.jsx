import useInView from '../hooks/useInView'
import { cn } from '../lib/cn'

/** Fades and lifts its children into place when they scroll into view. */
export default function Reveal({ as: Tag = 'div', delay = 0, className, children, ...rest }) {
  const [ref, seen] = useInView()
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: seen ? `${delay}ms` : '0ms' }}
      className={cn(
        'transition-[opacity,transform] duration-[900ms] ease-out-expo motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none',
        seen ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
