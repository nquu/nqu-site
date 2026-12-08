import HexDump from './HexDump'

export default function Hero() {
  return (
    <section id="top">
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-16 md:pb-28 md:pt-28">
        <p className="font-mono text-sm text-muted">
          <span className="text-accent">$</span> whoami
        </p>
        <h1 className="mt-3 flex items-end text-[clamp(3rem,10vw,7rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-ink">
          nqu
          <span className="ml-1 mb-[0.12em] h-[0.72em] w-[0.5ch] animate-caret bg-accent" aria-hidden="true" />
        </h1>
        <p className="mt-6 font-mono text-sm text-muted">software developer · reverse engineering</p>
        <div className="mt-10">
          <HexDump text="nqu · software developer" />
        </div>
      </div>
    </section>
  )
}
