import { services } from '../data.js'

export default function Services() {
  return (
    <section id="servicos" className="mx-auto max-w-[1180px] px-6 py-20 md:px-10">
      <h2 className="reveal font-display text-[clamp(2rem,4.5vw,2.5rem)] font-black tracking-[-0.02em]">
        O que a gente faz
      </h2>
      <p className="reveal mb-9 max-w-[30em] text-lg text-muted" style={{ '--reveal-delay': '80ms' }}>
        Três frentes, o mesmo cuidado no acabamento.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {services.map((s, i) => (
          <article
            key={s.n}
            className="reveal group relative overflow-hidden rounded-3xl border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand hover:shadow-[0_24px_48px_-24px_rgba(45,43,43,0.45)]"
            style={{ '--reveal-delay': `${i * 110}ms` }}
          >
            {/* brilho que sobe no hover */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-brand-soft/70 to-transparent transition-all duration-500 group-hover:h-full"
            />
            <div className="relative">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft font-display text-lg font-black text-brown transition-all duration-500 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                {s.n}
              </span>
              <h3 className="mb-2 font-display text-2xl font-extrabold">{s.title}</h3>
              <p className="text-[17px] text-body">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
