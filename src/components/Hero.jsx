import { WhatsAppIcon, InstagramIcon } from './icons.jsx'
import { WHATSAPP, INSTAGRAM } from '../data.js'

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden">
      {/* Manchas de cor ao fundo, flutuando devagar */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand/20 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-brand-soft/70 blur-3xl animate-float"
      />

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 px-6 pb-12 pt-16 md:px-10 md:pt-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="reveal mb-6 inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-sm font-extrabold text-brown">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-deep" />
            </span>
            Demonstração grátis no WhatsApp
          </p>

          <h1
            className="reveal font-display text-[clamp(2.5rem,6vw,3.75rem)] font-black leading-[1.05] tracking-[-0.025em] text-balance"
            style={{ '--reveal-delay': '80ms' }}
          >
            Veja seu material pronto{' '}
            <span className="relative inline-block text-brand-deep">
              antes
              <svg
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 120 10"
                fill="none"
                aria-hidden
              >
                <path
                  d="M2 7c28-5 62-6 116-2"
                  stroke="#f5b335"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            de mandar imprimir.
          </h1>

          <p
            className="reveal mt-6 max-w-[32em] text-[19px] text-body"
            style={{ '--reveal-delay': '160ms' }}
          >
            A gente monta uma prévia do seu banner, da sua logo ou do seu post e te manda no
            WhatsApp. Você olha, pede os ajustes que quiser e só aprova quando estiver do jeito que
            imaginou.
          </p>

          <div
            className="reveal mt-8 flex flex-wrap items-center gap-4"
            style={{ '--reveal-delay': '240ms' }}
          >
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 text-[17px] font-extrabold text-ink transition-all duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-[0_16px_32px_-12px_rgba(245,179,53,1)]"
            >
              <WhatsAppIcon className="h-5 w-5 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
              Quero minha demonstração
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-2.5 rounded-full border-2 border-line px-7 py-3.5 text-base font-bold text-ink transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-brand-soft/50"
            >
              <InstagramIcon className="h-5 w-5 transition-transform duration-500 group-hover:scale-110" />
              Instagram
            </a>
          </div>

          <p
            className="reveal mt-7 text-[15px] font-semibold text-faint"
            style={{ '--reveal-delay': '320ms' }}
          >
            Resposta no mesmo dia, direto no WhatsApp.
          </p>
        </div>

        {/* Composição de imagens */}
        <div className="reveal reveal-zoom relative" style={{ '--reveal-delay': '200ms' }}>
          <div className="group rounded-3xl border border-line bg-white p-3 shadow-[0_20px_50px_-24px_rgba(45,43,43,0.4)] transition-transform duration-500 hover:-rotate-1">
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl">
              <img
                src="./img/banner-tanque-cheio.jpg"
                alt="Banner de campanha impresso pela Grafrv, instalado na entrada de uma loja"
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
              {/* alinhada à direita para não ficar atrás do card flutuante */}
              <p className="absolute bottom-4 right-4 max-w-[62%] text-right text-sm font-bold text-white/95">
                Banner instalado · trabalho entregue
              </p>
            </div>
          </div>

          {/* Card flutuante com um segundo trabalho */}
          <div className="absolute -bottom-10 -left-6 hidden w-40 rotate-[-6deg] rounded-2xl border border-line bg-white p-2 shadow-[0_18px_36px_-16px_rgba(45,43,43,0.5)] transition-transform duration-500 hover:rotate-0 sm:block">
            <img
              src="./img/vitrine-medcampina.jpg"
              alt="Vitrine adesivada em vinil perfurado"
              className="aspect-square w-full rounded-xl object-cover"
            />
          </div>

          {/* Selo */}
          <div className="absolute -right-3 -top-5 flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-extrabold text-cream shadow-lg animate-float">
            <span className="h-2 w-2 rounded-full bg-brand" />
            Prévia em horas
          </div>
        </div>
      </div>
    </section>
  )
}
