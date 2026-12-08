import { useEffect, useMemo, useState } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'

function hex(n, len) {
  return n.toString(16).toUpperCase().padStart(len, '0')
}

export default function HexDump({ text }) {
  const wide = useMediaQuery('(min-width: 1024px)')
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const perRow = wide ? 16 : 8
  const bytes = useMemo(() => [...new TextEncoder().encode(text)], [text])
  const [shown, setShown] = useState(0)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    if (reduced) return setShown(bytes.length)
    setShown(0)
    const id = setInterval(() => {
      setShown((n) => {
        if (n >= bytes.length) clearInterval(id)
        return n + 1
      })
    }, 28)
    return () => clearInterval(id)
  }, [bytes.length, reduced])

  const rows = []
  for (let i = 0; i < bytes.length; i += perRow) rows.push(i)

  const color = (i) => (i === hovered ? 'bg-mark text-ink' : i < shown ? 'text-ink' : 'text-muted')

  return (
    <div
      role="img"
      aria-label={text}
      onMouseLeave={() => setHovered(null)}
      className="inline-block max-w-full cursor-default border-y border-rule py-3 font-mono text-[12px] leading-6 sm:text-sm sm:leading-7"
    >
      {rows.map((start) => {
        const row = bytes.slice(start, start + perRow)
        return (
          <div key={start} className="flex whitespace-pre" aria-hidden="true">
            <span className="text-accent">{hex(start, 4)}</span>
            <span>{'  '}</span>
            {row.map((b, col) => {
              const i = start + col
              return (
                <span key={col} onMouseEnter={() => setHovered(i)} className={color(i)}>
                  {hex(b, 2)}
                  {col < row.length - 1 ? ' ' : ''}
                </span>
              )
            })}
            <span className="text-muted">{'  |'}</span>
            {row.map((b, col) => {
              const i = start + col
              const ch = b >= 0x20 && b <= 0x7e ? String.fromCharCode(b) : '.'
              return (
                <span key={col} onMouseEnter={() => setHovered(i)} className={color(i)}>
                  {i < shown ? ch : '·'}
                </span>
              )
            })}
            <span className="text-muted">|</span>
          </div>
        )
      })}
    </div>
  )
}
