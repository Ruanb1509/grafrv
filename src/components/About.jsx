export default function About() {
  return (
    <section id="sobre" className="border-t border-line bg-cream-2">
      <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-6 py-20 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal reveal-left group relative">
          <div className="rounded-3xl border border-line bg-white p-3 shadow-[0_20px_44px_-26px_rgba(45,43,43,0.45)] transition-transform duration-500 group-hover:rotate-1">
            <div className="aspect-square w-full overflow-hidden rounded-2xl">
              <img
                src="./img/impressos.jpg"
                alt="Tiragem de material impresso separada e pronta para entrega na Grafrv"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
            </div>
          </div>
          <div className="absolute -bottom-5 -right-3 rounded-2xl bg-ink px-5 py-3 text-sm font-extrabold text-cream shadow-lg animate-float">
            Impresso em Campina Grande
          </div>
        </div>

        <div>
          <p className="reveal inline-block rounded-full bg-brand-soft px-4 py-2 text-sm font-extrabold text-brown">
            Sobre a Grafrv
          </p>
          <h2
            className="reveal mt-4 font-display text-[clamp(1.9rem,4.2vw,2.4rem)] font-black leading-[1.12] tracking-[-0.02em]"
            style={{ '--reveal-delay': '80ms' }}
          >
            Gente daqui, fazendo material para quem é daqui.
          </h2>
          <p className="reveal mt-4 text-lg text-body" style={{ '--reveal-delay': '160ms' }}>
            A Grafrv é uma gráfica de bairro que atende comércio, prestador de serviço e quem está
            começando agora. Do cartão de visita à fachada, a gente resolve o visual do seu negócio
            conversando direto com você, sem intermediário e sem enrolação.
          </p>
          <p className="reveal mt-4 text-lg text-body" style={{ '--reveal-delay': '220ms' }}>
            Nosso trabalho é fácil de conferir: está tudo no Instagram, publicado com o nome de cada
            cliente. Se quiser ver de perto, passa aqui.
          </p>
        </div>
      </div>
    </section>
  )
}
