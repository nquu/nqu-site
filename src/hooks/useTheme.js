import { useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../lib/storage'

const STORAGE_KEY = 'theme'

function detectTheme() {
  const saved = readStorage(STORAGE_KEY)
  if (saved) return saved === 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function useTheme() {
  const [isDark, setIsDark] = useState(detectTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const toggleTheme = () =>
    setIsDark((current) => {
      writeStorage(STORAGE_KEY, current ? 'light' : 'dark')
      return !current
    })

  return { isDark, toggleTheme }
}
