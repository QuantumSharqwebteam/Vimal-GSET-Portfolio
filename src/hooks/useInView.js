import { useEffect, useRef, useState } from 'react'

/**
 * Returns [ref, seen]. `seen` flips to true once the element scrolls into view.
 * A timeout guarantees content is never left hidden if the observer never fires.
 */
export default function useInView({ threshold = 0.12, rootMargin = '0px 0px -6% 0px', failsafe = 6000 } = {}) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (!('IntersectionObserver' in window)) {
      setSeen(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin },
    )
    io.observe(el)
    const timer = setTimeout(() => setSeen(true), failsafe)
    return () => {
      io.disconnect()
      clearTimeout(timer)
    }
  }, [threshold, rootMargin, failsafe])

  return [ref, seen]
}
