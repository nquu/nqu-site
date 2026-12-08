import { ArrowUpRight } from 'lucide-react'
import { Section } from './Section'
import { PROJECTS } from '../config'

export default function Projects() {
  if (PROJECTS.length === 0) return null

  return (
    <Section id="work" title="Work">
      <ul className="border-b border-rule">
        {PROJECTS.map((p) => {
          const inner = (
            <>
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-ink">{p.name}</h3>
                {p.href && (
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-muted transition-colors group-hover:text-accent"
                  />
                )}
              </div>
              <p className="mt-1 max-w-2xl">{p.description}</p>
              <p className="mt-2 font-mono text-xs text-muted">{p.tech}</p>
            </>
          )
          return (
            <li key={p.name} className="border-t border-rule py-5">
              {p.href ? (
                <a href={p.href} target="_blank" rel="noreferrer" className="group block">
                  {inner}
                </a>
              ) : (
                inner
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
