import { Section } from './Section'

export default function About() {
  return (
    <Section id="about" title="What I do" order={2}>
      <p className="max-w-2xl text-xl leading-relaxed text-ink">
        I'm a full-stack developer, more backend than frontend. I write APIs, databases and the logic behind them,
        and I make desktop programs, websites, apps and bots on top of that.
      </p>
    </Section>
  )
}
