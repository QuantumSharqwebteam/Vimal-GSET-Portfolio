import { useEffect, useState } from 'react'
import useInView from '../hooks/useInView'

/** Counts from 0 to `to` when scrolled into view. Shows the final value right away for reduced motion. */
export default function CountUp({ to, suffix = '', duration = 1400 }) {
  const [ref, seen] = useInView()
  const [value, setValue] = useState(to)

  useEffect(() => {
    if (!seen) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to)
      return undefined
    }
    let frame
    let start = null
    const tick = (t) => {
      if (start === null) start = t
      const p = Math.min((t - start) / duration, 1)
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    setValue(0)
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, to, duration])

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}
