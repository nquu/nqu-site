import { useEffect, useState } from 'react'

function getInitial() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
  } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function useTheme() {
  const [isDark, setIsDark] = useState(getInitial)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  function toggleTheme() {
    setIsDark((d) => {
      try {
        localStorage.setItem('theme', d ? 'light' : 'dark')
      } catch {}
      return !d
    })
  }

  return { isDark, toggleTheme }
}
