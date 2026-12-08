import { ArrowUpRight } from 'lucide-react'
import { Section } from './Section'
import { GITHUB_URL, TELEGRAM_URL, TELEGRAM_USERNAME } from '../config'

const LINKS = [
  { label: 'Telegram', value: `@${TELEGRAM_USERNAME}`, href: TELEGRAM_URL },
  { label: 'GitHub', value: 'nquu', href: GITHUB_URL },
]

export default function Contact() {
  return (
    <Section id="contact" title="Contact" order={4}>
      <p className="mb-8 max-w-2xl text-xl leading-relaxed text-ink">
        Open for commissions and business inquiries. Message me on Telegram.
      </p>
      <ul className="border-b border-rule">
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
