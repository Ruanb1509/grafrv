import { InstagramIcon } from './icons.jsx'
import { portfolio, INSTAGRAM } from '../data.js'

export default function Portfolio() {
  return (
    <section id="portfolio" className="border-y border-line bg-cream-2">
      <div className="mx-auto max-w-[1180px] px-6 py-20 md:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="reveal font-display text-[clamp(2rem,4.5vw,2.5rem)] font-black tracking-[-0.02em]">
              Alguns trabalhos
            </h2>
            <p className="reveal text-lg text-muted" style={{ '--reveal-delay': '80ms' }}>
              Material impresso, instalado e entregue para clientes daqui.
            </p>
          </div>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener"
            className="reveal group inline-flex items-center gap-2.5 border-b-2 border-brand pb-0.5 text-base font-extrabold transition-colors hover:text-brown"
          >
            <InstagramIcon className="h-5 w-5 transition-transform duration-500 group-hover:scale-110" />
            Ver tudo no Instagram
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.map((item, i) => (
            <figure
              key={item.src}
              className="reveal group cursor-pointer rounded-2xl border border-line bg-white p-2.5 transition-all duration-500 hover:-translate-y-2 hover:border-brand hover:shadow-[0_24px_44px_-22px_rgba(45,43,43,0.5)]"
              style={{ '--reveal-delay': `${i * 100}ms` }}
            >
              <div className="relative aspect-3/4 w-full overflow-hidden rounded-xl bg-line">
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110"
                />
                {/* legenda que sobe no hover */}
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-ink/90 to-ink/0 p-4 pt-10 text-[13px] font-semibold leading-snug text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.caption}
                </figcaption>
              </div>
              <p className="mx-1 mb-0.5 mt-2.5 text-sm font-bold text-muted transition-colors group-hover:text-ink">
                {item.label}
              </p>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
