import { FOUNDED_YEAR, PHOTOS } from '../data/content'
import Container from './Container'
import Button from './Button'
import CountUp from './CountUp'
import { useLightbox } from './Lightbox'

const years = new Date().getFullYear() - FOUNDED_YEAR

function Word({ children, delay }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span className="block animate-rise motion-reduce:animate-none" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  )
}

export default function Hero() {
  const { open } = useLightbox()
  const photo = PHOTOS[0]
  const facts = [
    { n: years, s: '', t: 'Years running ELF' },
    { n: 3, s: '', t: 'Ventures led' },
    { n: null, t: 'Many completed projects' },
    { n: 3, s: '', t: 'Podium finishes' },
  ]

  return (
    <section id="top" className="relative overflow-hidden bg-white pt-16">
      <div aria-hidden="true" className="grid-detail fade-down pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-24 h-[360px] w-[360px] animate-drift1 rounded-full bg-[#CFE3FF] opacity-70 blur-[70px] motion-reduce:animate-none sm:h-[460px] sm:w-[460px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-10 h-[320px] w-[320px] animate-drift2 rounded-full bg-[#FFD9C7] opacity-70 blur-[70px] motion-reduce:animate-none sm:h-[420px] sm:w-[420px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/3 h-[260px] w-[260px] animate-drift1 rounded-full bg-[#CFF1E3] opacity-60 blur-[70px] motion-reduce:animate-none" />

      <Container className="relative grid items-center gap-12 pb-12 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_.85fr] lg:gap-10 lg:pb-16 lg:pt-20">
        <div className="min-w-0">
          <p className="animate-fade-up text-small font-semibold text-accent-dark motion-reduce:animate-none">
            IT engineer, entrepreneur, Chairman of a career guidance trust
          </p>
          <h1 className="mt-4 font-display text-display text-ink">
            <Word delay={80}>K. Vimal</Word>
            <Word delay={200}>Kumar.</Word>
          </h1>
          <p className="mt-6 max-w-[34ch] animate-fade-up text-lead text-soft opacity-0 [animation-delay:600ms] motion-reduce:animate-none motion-reduce:opacity-100 sm:max-w-[44ch]">
            B.Tech in Information Technology. Since 2012 he has run Elf Global Solutions, taking on IT, mechanical design and ECE projects for companies. He also runs a home car wash and chairs a trust that guides students after Plus Two.
          </p>
          <div className="mt-8 flex animate-fade-up flex-col gap-3 opacity-0 [animation-delay:760ms] motion-reduce:animate-none motion-reduce:opacity-100 sm:flex-row">
            <Button href="#contact">Get in touch</Button>
            <Button href="#elf" variant="line">See ELF's work</Button>
          </div>
        </div>

        {/* Lanyard ID card */}
        <div className="relative mx-auto flex w-full max-w-[340px] justify-center pt-2 sm:max-w-[380px] lg:justify-self-end">
          <div className="relative origin-top animate-swing motion-reduce:animate-none">
            <div aria-hidden="true" className="mx-auto h-16 w-3 rounded-b bg-accent sm:h-20" />
            <div aria-hidden="true" className="mx-auto -mt-px h-3 w-9 rounded-b-lg bg-ink/80" />
            <div className="relative -mt-0.5 w-[280px] rounded-3xl bg-white p-3.5 shadow-card ring-1 ring-ink/5 sm:w-[320px]">
              <button
                type="button"
                onClick={() => open(photo.id)}
                aria-label="Open portrait photo"
                className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-lav"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.w}
                  height={photo.h}
                  loading="eager"
                  style={{ objectPosition: '50% 18%' }}
                  className="h-full w-full object-cover"
                />
              </button>
              <div className="px-1.5 pb-1.5 pt-4">
                <p className="font-display text-h3 text-ink">K. Vimal Kumar</p>
                <p className="mt-1 text-small text-muted">Proprietor, Elf Global Solutions</p>
                <p className="text-small text-muted">Chairman, Global Solutions and Educational Trust</p>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Facts row */}
      <Container className="relative pb-14 lg:pb-20">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t-2 border-accent pt-6 md:grid-cols-4">
          {facts.map((f, i) => (
            <div key={i} className="min-w-0">
              <dd className="font-display text-stat text-ink">
                {f.n === null ? 'Java + Python' : <CountUp to={f.n} suffix={f.s} />}
              </dd>
              <dt className="mt-1 text-small text-muted">{f.t}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
