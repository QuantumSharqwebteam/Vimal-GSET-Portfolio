import { GUIDANCE } from '../data/content'
import Container from './Container'
import Figure from './Figure'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

export default function Trust() {
  return (
    <section id="trust" className="bg-peach py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHead
              title="Global Solutions and Educational Trust helps students choose well after Plus Two."
              intro="Vimal is the Chairman. The trust gives career guidance to students who have finished Class 12 and to the parents who help them decide."
            />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {GUIDANCE.map((g, i) => (
              <Reveal as="li" key={g.title} delay={i * 80} className="rounded-2xl bg-white/80 p-5 ring-1 ring-ink/5">
                <h3 className="font-display text-h4 text-ink">{g.title}</h3>
                <p className="mt-1.5 text-small text-muted">{g.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-14 lg:mt-20">
          <SectionHead title="In classrooms and school halls" />
          <div className="mt-8 grid gap-5 md:grid-cols-12">
            <Figure id="classroomWide" frame="aspect-[16/10]" pos="50% 35%" className="md:col-span-7" />
            <Figure id="parentsMeet" frame="aspect-[4/5] md:aspect-auto md:h-full md:min-h-[320px]" pos="50% 22%" className="md:col-span-5" delay={100} />
            <Figure id="classroomTalk" frame="aspect-[16/9]" pos="50% 30%" className="md:col-span-12 lg:col-span-7 lg:col-start-3" delay={60} />
          </div>
        </div>

        <div className="mt-14 lg:mt-20">
          <SectionHead title="With district officials" intro="Presenting the trust's work and taking part in school education programmes." />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Figure id="theni1" frame="aspect-[4/3]" pos="50% 35%" />
            <Figure id="theni2" frame="aspect-[4/3]" pos="50% 30%" delay={80} />
            <Figure id="dindigul" frame="aspect-[4/3]" pos="50% 35%" delay={160} />
            <Figure id="officeGroup" frame="aspect-[4/3]" pos="50% 30%" />
            <Figure id="eventDindigul" frame="aspect-[4/3]" pos="50% 40%" delay={80} />
            <Figure id="bouquet" frame="aspect-[4/3]" pos="50% 40%" delay={160} />
          </div>
        </div>
      </Container>
    </section>
  )
}
