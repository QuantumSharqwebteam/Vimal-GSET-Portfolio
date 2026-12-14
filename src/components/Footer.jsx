import { NAV } from '../data/content'
import Container from './Container'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-h4 text-ink">K. Vimal Kumar</p>
          <p className="mt-1 text-small text-muted">Elf Global Solutions, Global Car Wash, Global Solutions and Educational Trust</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="inline-flex min-h-[44px] items-center text-small text-muted transition-colors hover:text-ink">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container>
        <p className="mt-4 text-small text-muted">&copy; {new Date().getFullYear()} K. Vimal Kumar</p>
      </Container>
    </footer>
  )
}
