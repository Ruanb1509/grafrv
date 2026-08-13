import { WhatsAppIcon } from './icons.jsx'
import { WHATSAPP, ADDRESS, PHONE, PHONE_LINK, OPENING_HOURS } from '../data.js'

export default function CTA() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-3xl animate-float-slow"
      />
      <div className="relative mx-auto max-w-[1180px] px-6 py-24 text-center md:px-10">
        <h2 className="reveal mx-auto max-w-[18em] font-display text-[clamp(2.1rem,5vw,2.9rem)] font-black leading-[1.08] tracking-[-0.025em] text-balance">
          Manda o que você precisa. A prévia sai hoje.
        </h2>
        <p
          className="reveal mx-auto mt-4 max-w-[32em] text-[19px] text-muted"
          style={{ '--reveal-delay': '90ms' }}
        >
          Demonstração gratuita, sem compromisso de fechar. Se não gostar, a gente refaz.
        </p>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener"
          className="reveal group mt-8 inline-flex items-center gap-3 rounded-full bg-brand px-9 py-4 text-lg font-extrabold text-ink transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-[0_18px_36px_-12px_rgba(245,179,53,1)]"
          style={{ '--reveal-delay': '160ms' }}
        >
          <WhatsAppIcon className="h-5 w-5 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
          Chamar no WhatsApp
        </a>

        <div className="reveal mt-10 grid gap-3 rounded-[28px] border border-line bg-white/80 p-5 text-left shadow-[0_18px_40px_-26px_rgba(45,43,43,0.45)] backdrop-blur-sm md:grid-cols-3" style={{ '--reveal-delay': '220ms' }}>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-faint">Endereço</p>
            <p className="mt-2 text-[15px] leading-6 text-body">{ADDRESS}</p>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-faint">Telefone</p>
            <a href={PHONE_LINK} className="mt-2 inline-block text-[15px] font-semibold text-ink transition-colors hover:text-brown">
              {PHONE}
            </a>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-faint">Horário</p>
            <p className="mt-2 text-[15px] leading-6 text-body">{OPENING_HOURS}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
