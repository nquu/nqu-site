import { Section } from './Section'

export default function Skills() {
  return (
    <Section id="focus" title="What I specialize in" order={3}>
      <p className="max-w-2xl text-xl leading-relaxed text-ink">
        Low-level software and reverse engineering. I like working close to the operating system, and taking programs
        apart to see how they work and where they break.
      </p>
    </Section>
  )
}
