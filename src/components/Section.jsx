export function Section({ id, title, children }) {
  return (
    <section id={id} className="border-t border-rule">
      <div className="reveal mx-auto max-w-4xl px-5 py-14 md:py-20">
        <h2 className="font-mono text-sm text-muted">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  )
}
