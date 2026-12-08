import { Sun, Moon } from 'lucide-react'

export default function Navbar({ isDark, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5">
        <a href="#top" className="font-mono text-sm font-medium text-ink">
          nqu
        </a>
        <button
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="p-2 text-muted transition-colors hover:text-ink"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  )
}
