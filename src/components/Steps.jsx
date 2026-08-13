import { steps } from '../data.js'

export default function Steps() {
  return (
    <section
      id="como"
      className="mx-auto grid max-w-[1180px] gap-14 px-6 py-20 md:px-10 lg:grid-cols-[0.8fr_1.2fr]"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="reveal reveal-left font-display text-[clamp(2rem,4.5vw,2.5rem)] font-black leading-tight tracking-[-0.02em]">
          Como funciona a demonstração
        </h2>
        <p
          className="reveal reveal-left mt-3 text-lg text-muted"
          style={{ '--reveal-delay': '80ms' }}
        >
          Três passos, tudo pelo WhatsApp.
        </p>
      </div>

      <ol className="relative flex flex-col gap-6">
        {/* trilho vertical ligando os passos */}
        <span
          aria-hidden
          className="absolute left-[46px] top-8 hidden h-[calc(100%-64px)] w-0.5 bg-gradient-to-b from-brand via-brand/40 to-transparent sm:block"
        />

        {steps.map((step, i) => (
          <li
            key={step.n}
            className="reveal reveal-right group relative grid grid-cols-[56px_1fr] gap-5 rounded-3xl border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand hover:shadow-[0_20px_40px_-22px_rgba(45,43,43,0.4)]"
            style={{ '--reveal-delay': `${i * 130}ms` }}
          >
            <span className="z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand font-display text-xl font-black text-ink transition-transform duration-500 group-hover:scale-110 group-hover:animate-pulse-ring">
              {step.n}
            </span>
            <div>
              <h3 className="mb-1 font-display text-[22px] font-extrabold">{step.title}</h3>
              <p className="text-[17px] text-body">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
