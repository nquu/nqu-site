import HexDump from './HexDump'

export default function Hero() {
  return (
    <section id="top">
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-16 md:pb-28 md:pt-28">
        <h1 className="fade-in text-[clamp(3rem,10vw,7rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-ink">
          nqu
        </h1>
        <div className="fade-in mt-10 [animation-delay:150ms]">
          <HexDump text="nqu" />
        </div>
      </div>
    </section>
  )
}
