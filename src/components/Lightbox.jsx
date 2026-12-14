import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { PHOTOS } from '../data/content'

const LightboxCtx = createContext({ open: () => {} })
export const useLightbox = () => useContext(LightboxCtx)

export function LightboxProvider({ children }) {
  const [index, setIndex] = useState(null)
  const touchX = useRef(null)
  const closeBtn = useRef(null)
  const lastFocus = useRef(null)

  const open = useCallback((id) => {
    lastFocus.current = document.activeElement
    setIndex(Math.max(0, PHOTOS.findIndex((p) => p.id === id)))
  }, [])
  const close = useCallback(() => {
    setIndex(null)
    lastFocus.current?.focus?.()
  }, [])
  const step = useCallback((d) => setIndex((i) => (i === null ? i : (i + d + PHOTOS.length) % PHOTOS.length)), [])

  useEffect(() => {
    if (index === null) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [index, close, step])

  const photo = index === null ? null : PHOTOS[index]

  return (
    <LightboxCtx.Provider value={{ open }}>
      {children}
      {photo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[100] flex flex-col bg-ink/90 backdrop-blur-sm animate-fade-up"
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
            touchX.current = null
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
            <p className="text-small tabular-nums text-white/70">
              {index + 1} of {PHOTOS.length}
            </p>
            <button
              ref={closeBtn}
              onClick={close}
              className="min-h-[44px] rounded-full border border-white/30 px-5 text-small font-semibold transition hover:bg-white hover:text-ink"
            >
              Close
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-ink transition hover:bg-white sm:left-4"
            >
              ‹
            </button>
            <img
              key={photo.id}
              src={photo.src}
              alt={photo.alt}
              className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
            />
            <button
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-ink transition hover:bg-white sm:right-4"
            >
              ›
            </button>
          </div>

          <p className="mx-auto max-w-[60ch] px-5 py-4 text-center text-sm2 text-white/85" onClick={(e) => e.stopPropagation()}>
            {photo.caption}
          </p>
        </div>
      )}
    </LightboxCtx.Provider>
  )
}
