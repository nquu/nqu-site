import { useTheme } from './hooks/useTheme'
import HexDump from './components/HexDump'

const link = 'underline decoration-muted underline-offset-4 transition-colors hover:decoration-accent'

export default function App() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="mx-auto max-w-2xl px-5 pb-28">
      <header className="flex justify-end pt-5">
        <button
          onClick={toggleTheme}
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
          className="-mr-2 p-2 font-mono text-xs text-muted transition-colors hover:text-ink"
        >
          {isDark ? 'light' : 'dark'}
        </button>
      </header>

      <main className="pt-16 text-xl leading-relaxed md:pt-24">
        <h1 className="fade-in text-[clamp(4rem,14vw,7rem)] font-semibold leading-[0.95] tracking-[-0.04em]">nqu</h1>
        <div className="fade-in mt-8" style={{ '--i': 1 }}>
          <HexDump text="nqu" />
        </div>

        <div className="fade-in" style={{ '--i': 2 }}>
          <h2>What I do</h2>
          <p>
            I'm a full-stack developer, more backend than frontend. I write APIs, databases and the logic behind
            them, and I make desktop programs, websites, apps and bots on top of that.
          </p>

          <h2>What I specialize in</h2>
          <p>
            Low-level software and cybersecurity. I like working close to the operating system, and taking programs
            apart to see how they work and where they break.
          </p>

          <h2>Contact</h2>
          <p>
            Open for commissions and business inquiries. Message me on{' '}
            <a href="https://t.me/nikyemak" target="_blank" rel="noreferrer" className={link}>
              Telegram
            </a>
            , @nikyemak. I'm also on{' '}
            <a href="https://github.com/nquu" target="_blank" rel="noreferrer" className={link}>
              GitHub
            </a>
            .
          </p>
        </div>
      </main>
    </div>
  )
}
