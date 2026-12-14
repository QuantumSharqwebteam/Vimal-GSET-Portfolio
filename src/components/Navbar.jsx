import { useEffect, useState } from 'react'
import { NAV } from '../data/content'
import { cn } from '../lib/cn'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  // Scroll progress + shadow
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0)
      setScrolled(h.scrollTop > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Close the mobile menu with Escape or when the viewport grows to desktop
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 768px)')
    const onMq = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b bg-white/85 backdrop-blur-md transition-shadow duration-300',
        scrolled ? 'border-line shadow-[0_8px_24px_-18px_rgba(38,48,63,.35)]' : 'border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="font-display text-[1.125rem] font-bold leading-none tracking-[-0.02em]" onClick={() => setOpen(false)}>
          Vimal Kumar<span className="text-accent">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? 'true' : undefined}
              className={cn(
                'relative rounded-full px-3 py-2 text-small font-medium transition-colors duration-300 hover:text-ink',
                active === n.id ? 'text-ink' : 'text-muted',
              )}
            >
              {n.label}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-x-3 -bottom-px h-0.5 origin-left rounded bg-accent transition-transform duration-500 ease-out-expo',
                  active === n.id ? 'scale-x-100' : 'scale-x-0',
                )}
              />
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span className={cn('absolute left-0 h-0.5 w-5 rounded bg-ink transition-all duration-300', open ? 'top-1.5 rotate-45' : 'top-0')} />
            <span className={cn('absolute left-0 top-1.5 h-0.5 w-5 rounded bg-ink transition-opacity duration-200', open && 'opacity-0')} />
            <span className={cn('absolute left-0 h-0.5 w-5 rounded bg-ink transition-all duration-300', open ? 'top-1.5 -rotate-45' : 'top-3')} />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          'grid overflow-hidden border-t border-line bg-white transition-[grid-template-rows] duration-500 ease-out-expo md:hidden',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] border-t-transparent',
        )}
      >
        <nav aria-label="Mobile" className="min-h-0 overflow-hidden">
          <ul className="px-5 py-2 sm:px-8">
            {NAV.map((n) => (
              <li key={n.id} className="border-b border-line last:border-0">
                <a
                  href={`#${n.id}`}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className={cn('flex min-h-[52px] items-center text-lead font-semibold', active === n.id ? 'text-accent' : 'text-ink')}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="h-[3px] bg-transparent" aria-hidden="true">
        <div className="h-full origin-left bg-accent" style={{ width: `${progress}%` }} />
      </div>
    </header>
  )
}
