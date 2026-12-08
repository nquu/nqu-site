import { useSyncExternalStore } from 'react'

export function useMediaQuery(q) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(q)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => window.matchMedia(q).matches,
    () => false,
  )
}
