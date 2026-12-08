import { ArrowUpRight } from 'lucide-react'
import { Section } from './Section'
import { GITHUB_URL, TELEGRAM_URL, TELEGRAM_USERNAME } from '../config'

const LINKS = [
  { label: 'Telegram', value: `@${TELEGRAM_USERNAME}`, href: TELEGRAM_URL },
  { label: 'GitHub', value: 'nquu', href: GITHUB_URL },
]

function MessageForm() {
  const handleSubmit = (event) => {
    event.preventDefault()
    const message = new FormData(event.currentTarget).get('message').trim()
    window.open(`${TELEGRAM_URL}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <textarea
        name="message"
        required
        rows={5}
        placeholder="Message me on Telegram"
        aria-label="Message me on Telegram"
        className="w-full border border-rule bg-surface px-4 py-3 text-ink outline-none transition-colors placeholder:text-muted focus:border-ink"
      />
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="bg-ink px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-white"
        >
          Send on Telegram
        </button>
        <p className="font-mono text-xs text-muted">Opens Telegram with your message ready to send.</p>
      </div>
    </form>
  )
}

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <MessageForm />
      <ul className="mt-12 border-b border-rule">
        {LINKS.map(({ label, value, href }) => (
          <li key={label} className="border-t border-rule">
            <a href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-4 py-5">
              <span className="w-28 font-medium text-ink">{label}</span>
              <span className="font-mono text-sm text-ink">{value}</span>
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="ml-auto text-muted transition-colors group-hover:text-accent"
              />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
