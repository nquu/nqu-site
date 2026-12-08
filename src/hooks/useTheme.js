import { useSyncExternalStore } from 'react'

// the inline script in index.html sets the class before first paint
const subs = new Set()
const isDarkNow = () => document.documentElement.classList.contains('dark')

function subscribe(fn) {
  subs.add(fn)
  return () => subs.delete(fn)
}

function toggleTheme() {
  const next = !isDarkNow()
  document.documentElement.classList.toggle('dark', next)
  try {
    localStorage.setItem('theme', next ? 'dark' : 'light')
  } catch {}
  subs.forEach((fn) => fn())
}

export function useTheme() {
  const isDark = useSyncExternalStore(subscribe, isDarkNow, () => true)
  return { isDark, toggleTheme }
}
