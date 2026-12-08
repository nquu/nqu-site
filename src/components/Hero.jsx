import HexDump from './HexDump'

export default function Hero() {
  return (
    <section id="top">
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-16 md:pb-28 md:pt-28">
        <p className="font-mono text-sm text-muted">Software developer</p>
        <h1 className="mt-3 text-[clamp(3rem,10vw,7rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-ink">
          nqu
        </h1>
        <div className="mt-10">
          <HexDump text="nqu" />
        </div>
      </div>
    </section>
  )
}
