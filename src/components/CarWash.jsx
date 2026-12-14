import { WASH_STEPS } from '../data/content'
import Container from './Container'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

function Car() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="Illustration of a car being washed with falling water drops" className="h-auto w-full">
      <g className="text-accent">
        {[60, 110, 160, 210, 260, 300].map((x, i) => (
          <path
            key={x}
            d={`M${x} 18 q6 10 0 16 q-6 -6 0 -16z`}
            fill="currentColor"
            opacity=".55"
            className="animate-drip motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}
      </g>
      <g className="animate-bob motion-reduce:animate-none">
        <path d="M40 140 q4 -44 44 -52 l56 -30 q16 -8 40 -8 h26 q32 0 52 24 l30 26 q38 6 38 40z" fill="#FFFFFF" stroke="#26303F" strokeWidth="3" strokeLinejoin="round" />
        <path d="M122 92 l30 -22 q10 -6 22 -6 h22 v28z M206 64 h14 q18 2 30 18 l8 10 h-52z" fill="#DCEBFF" stroke="#26303F" strokeWidth="3" strokeLinejoin="round" />
        <rect x="40" y="136" width="294" height="14" rx="7" fill="#1B7F79" />
      </g>
      <g fill="#26303F">
        <circle cx="106" cy="152" r="21" />
        <circle cx="274" cy="152" r="21" />
      </g>
      <g fill="#E6EAF2">
        <circle cx="106" cy="152" r="9" />
        <circle cx="274" cy="152" r="9" />
      </g>
      <path d="M20 184 h320" stroke="#26303F" strokeWidth="3" strokeLinecap="round" opacity=".25" />
    </svg>
  )
}

export default function CarWash() {
  return (
    <section id="carwash" className="bg-mint py-16 sm:py-20 lg:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHead
            title="Global Car Wash comes to your house."
            intro="A home-to-home service. The team takes its vehicle and every machine it needs to your doorstep, washes the car there, and leaves."
          />
          <ol className="mt-8 space-y-4">
            {WASH_STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90} className="flex gap-4 rounded-2xl bg-white/70 p-5 ring-1 ring-ink/5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-small font-bold text-white">{i + 1}</span>
                <div className="min-w-0">
                  <h3 className="font-display text-h4 text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm2 text-soft">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal delay={120} className="mx-auto w-full max-w-[520px] rounded-[2rem] bg-white/75 p-6 ring-1 ring-ink/5 sm:p-10">
          <Car />
        </Reveal>
      </Container>
    </section>
  )
}
