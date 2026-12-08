import { useEffect, useMemo, useState } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'

const DECODE_INTERVAL_MS = 28

const toHex = (value, width) => value.toString(16).toUpperCase().padStart(width, '0')
const toChar = (byte) => (byte >= 0x20 && byte <= 0x7e ? String.fromCharCode(byte) : '.')

function useDecodedCount(total) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reducedMotion) return
    setCount(0)
    const timer = setInterval(() => {
      setCount((current) => {
        if (current >= total) clearInterval(timer)
        return current + 1
      })
    }, DECODE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [total, reducedMotion])

  return reducedMotion ? total : count
}

export default function HexDump({ text }) {
  const isWide = useMediaQuery('(min-width: 1024px)')
  const bytesPerRow = isWide ? 16 : 8
  const bytes = useMemo(() => Array.from(new TextEncoder().encode(text)), [text])
  const decodedCount = useDecodedCount(bytes.length)
  const [activeIndex, setActiveIndex] = useState(null)

  const rows = []
  for (let offset = 0; offset < bytes.length; offset += bytesPerRow) {
    rows.push(offset)
  }

  const cellClass = (index) =>
    index === activeIndex ? 'bg-mark text-ink' : index < decodedCount ? 'text-ink' : 'text-muted'

  return (
    <div
      role="img"
      aria-label={text}
      onMouseLeave={() => setActiveIndex(null)}
      className="inline-block max-w-full cursor-default border-y border-rule py-3 font-mono text-[12px] leading-6 sm:text-sm sm:leading-7"
    >
      {rows.map((offset) => (
        <div key={offset} className="flex whitespace-pre" aria-hidden="true">
          <span className="text-accent">{toHex(offset, 4)}</span>
          <span>{'  '}</span>
          {Array.from({ length: bytesPerRow }, (_, column) => {
            const index = offset + column
            const gap = column === bytesPerRow - 1 ? '' : column % 8 === 7 ? '  ' : ' '
            return (
              <span key={column}>
                <span onMouseEnter={() => setActiveIndex(index)} className={cellClass(index)}>
                  {index < bytes.length ? toHex(bytes[index], 2) : '  '}
                </span>
                {gap}
              </span>
            )
          })}
          <span className="text-muted">{'  |'}</span>
          {Array.from({ length: bytesPerRow }, (_, column) => {
            const index = offset + column
            if (index >= bytes.length) return <span key={column}> </span>
            return (
              <span key={column} onMouseEnter={() => setActiveIndex(index)} className={cellClass(index)}>
                {index < decodedCount ? toChar(bytes[index]) : '·'}
              </span>
            )
          })}
          <span className="text-muted">|</span>
        </div>
      ))}
    </div>
  )
}
