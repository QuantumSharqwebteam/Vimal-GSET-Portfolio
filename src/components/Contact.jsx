import { useState } from 'react'
import { CONTACT, TOPICS } from '../data/content'
import Container from './Container'
import Button from './Button'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

const field =
  'mt-1.5 block min-h-[48px] w-full rounded-xl border border-line bg-white px-4 py-3 text-body text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' })
  const [prepared, setPrepared] = useState('')
  const [copied, setCopied] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const links = [
    CONTACT.email && { label: 'Email', href: `mailto:${CONTACT.email}`, text: CONTACT.email },
    CONTACT.phone && { label: 'Call', href: `tel:${CONTACT.phone.replace(/\s/g, '')}`, text: CONTACT.phone },
    CONTACT.whatsapp && { label: 'WhatsApp', href: `https://wa.me/${CONTACT.whatsapp}`, text: 'Message on WhatsApp' },
  ].filter(Boolean)

  const prepare = (e) => {
    e.preventDefault()
    const text = `Hello Vimal,\n\nTopic: ${form.topic}\n\n${form.message}\n\n${form.name}${form.email ? `\n${form.email}` : ''}`
    setPrepared(text)
    setCopied(false)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prepared)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-[#E1E9FF] via-[#EEE4FF] to-[#FFE6DC] py-16 sm:py-20 lg:py-28">
      <div aria-hidden="true" className="grid-detail fade-up-mask pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHead
            title="Start a conversation."
            intro="Outsourcing a project, booking a wash, or inviting Vimal to speak or partner with the trust? Write a message below."
          />
          {links.length > 0 && (
            <ul className="mt-8 space-y-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="flex min-h-[52px] items-center justify-between gap-4 rounded-2xl bg-white/80 px-5 ring-1 ring-ink/5 transition hover:bg-white">
                    <span className="text-small font-semibold text-accent-dark">{l.label}</span>
                    <span className="min-w-0 truncate text-sm2 text-ink">{l.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Reveal delay={100} className="lg:col-span-7">
          <form onSubmit={prepare} className="rounded-3xl bg-white p-5 shadow-form ring-1 ring-ink/5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-small font-semibold text-ink">
                Your name
                <input required value={form.name} onChange={set('name')} autoComplete="name" className={field} />
              </label>
              <label className="block text-small font-semibold text-ink">
                Your email
                <input type="email" value={form.email} onChange={set('email')} autoComplete="email" className={field} />
              </label>
            </div>
            <label className="mt-5 block text-small font-semibold text-ink">
              What is this about?
              <select value={form.topic} onChange={set('topic')} className={field}>
                {TOPICS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="mt-5 block text-small font-semibold text-ink">
              Message
              <textarea required rows={5} value={form.message} onChange={set('message')} className={`${field} resize-y`} />
            </label>
            <Button type="submit" className="mt-6 w-full sm:w-auto">Prepare my message</Button>

            {prepared && (
              <div className="mt-6 rounded-2xl bg-lav p-4 sm:p-5" role="status">
                <p className="text-small text-muted">
                  This page cannot send email by itself. Copy the message and send it to Vimal by email or WhatsApp.
                </p>
                <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap break-words font-body text-sm2 text-ink">{prepared}</pre>
                <Button variant="line" onClick={copy} className="mt-4 w-full sm:w-auto">
                  {copied ? 'Copied' : 'Copy message'}
                </Button>
              </div>
            )}
          </form>
        </Reveal>
      </Container>
    </section>
  )
}
