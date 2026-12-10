import { useEffect, useState } from 'react'

const hex = (n, len) => n.toString(16).toUpperCase().padStart(len, '0')

export default function HexDump({ text }) {
  const bytes = [...new TextEncoder().encode(text)]
  // starts below zero so the line has faded in before the characters resolve
  const [shown, setShown] = useState(-5)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    const id = setInterval(() => {
      setShown((n) => {
        if (n >= bytes.length) clearInterval(id)
        return n + 1
      })
    }, 150)
    return () => clearInterval(id)
  }, [bytes.length])

  const color = (i) => (i === hovered ? 'bg-mark' : i < shown ? '' : 'text-muted')

  return (
    <div
      role="img"
      aria-label={text}
      onMouseLeave={() => setHovered(null)}
      className="inline-block cursor-default whitespace-pre border-y border-rule py-3 font-mono text-sm leading-7"
    >
      <span className="text-accent">0000</span>
      {'  '}
      {bytes.map((b, i) => (
        <span key={i} onMouseEnter={() => setHovered(i)} className={color(i)}>
          {hex(b, 2)}
          {i < bytes.length - 1 ? ' ' : ''}
        </span>
      ))}
      <span className="text-muted">{'  |'}</span>
      {bytes.map((b, i) => (
        <span key={i} onMouseEnter={() => setHovered(i)} className={color(i)}>
          {i < shown ? String.fromCharCode(b) : '·'}
        </span>
      ))}
      <span className="text-muted">|</span>
    </div>
  )
}
