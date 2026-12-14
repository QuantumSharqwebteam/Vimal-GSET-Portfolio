import { VENTURES } from '../data/content'
import Container from './Container'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

export default function About() {
  return (
    <section id="about" className="bg-lav py-16 sm:py-20 lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <SectionHead title="An engineer who builds businesses, not just software." />
          <Reveal delay={100} className="mt-6 max-w-[60ch] space-y-5 text-body text-soft">
            <p>
              Vimal Kumar holds a B.Tech in Information Technology. He has completed many projects in Java and Python, and has signed MoUs with several companies to handle their outsourced work.
            </p>
            <p>
              He applies the same approach to everything he runs: agree the work clearly, deliver it properly, and keep the customer informed. That covers an IT outsourcing firm, a car wash that comes to your door, and a trust that helps students choose their path.
            </p>
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-5">
          <ul className="divide-y divide-ink/10 rounded-3xl bg-white/70 p-2 ring-1 ring-ink/5 backdrop-blur-sm">
            {VENTURES.map((v) => (
              <li key={v.id}>
                <a
                  href={`#${v.id}`}
                  className="group flex min-h-[44px] flex-col gap-1 rounded-2xl p-4 transition-colors duration-300 hover:bg-white sm:p-5"
                >
                  <span className="text-small font-semibold text-accent-dark">{v.role}</span>
                  <span className="font-display text-h3 text-ink">{v.title}</span>
                  <span className="text-sm2 text-muted">{v.text}</span>
                  <span className="mt-1 text-small font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 group-hover:text-accent-dark">
                    {v.cta}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
