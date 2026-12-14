import { SERVICES, STEPS } from '../data/content'
import Container from './Container'
import Figure from './Figure'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

export default function Elf() {
  return (
    <section id="elf" className="relative overflow-hidden bg-gradient-to-br from-[#DCEBFF] via-[#E8E2FF] to-[#F7E4FF] py-16 sm:py-20 lg:py-28">
      <div aria-hidden="true" className="grid-detail fade-up-mask pointer-events-none absolute inset-0 opacity-70" />
      <Container className="relative">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <SectionHead
              title="Elf Global Solutions: project work companies hand off with confidence."
              intro="Founded in 2012 and still running. ELF takes on outsourced IT, mechanical design and ECE projects, and has signed MoUs with several companies."
            />
          </div>
          <Figure id="elfSign" frame="aspect-[3/4]" pos="50% 40%" showCaption={false} className="mx-auto w-full max-w-[260px] lg:col-span-4 lg:max-w-none" />
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="rounded-3xl bg-white/75 p-6 ring-1 ring-ink/5 backdrop-blur-sm sm:p-7">
              <h3 className="font-display text-h3 text-ink">{s.title}</h3>
              <p className="mt-3 text-sm2 text-soft">{s.text}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-4 rounded-3xl border-2 border-dashed border-accent/50 bg-white/50 p-6 sm:p-8">
          <h3 className="font-display text-h3 text-ink">Backed by MoUs</h3>
          <p className="mt-2 max-w-[62ch] text-sm2 text-soft">
            Several companies have signed memoranda of understanding with ELF to send their outsourced projects here. Clear terms are agreed before work begins.
          </p>
        </Reveal>

        <div className="mt-14 lg:mt-20">
          <SectionHead title="How a project runs" />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="relative rounded-2xl bg-white/80 p-5 ring-1 ring-ink/5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-small font-bold text-white">{i + 1}</span>
                <h4 className="mt-4 font-display text-h4 text-ink">{s.title}</h4>
                <p className="mt-1.5 text-small text-muted">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="mt-14 lg:mt-20">
          <SectionHead title="Where it started" intro="Early days in the ELF office." />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Figure id="elfEarly1" frame="aspect-[4/3]" pos="50% 35%" />
            <Figure id="elfEarly2" frame="aspect-[4/3]" pos="50% 40%" delay={100} />
          </div>
        </div>
      </Container>
    </section>
  )
}
