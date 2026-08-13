import { WhatsAppIcon } from './icons.jsx'
import { useScrolledPast } from '../hooks/useReveal.js'
import { WHATSAPP } from '../data.js'

/** Botão fixo que entra depois que o visitante rola a primeira dobra. */
export default function FloatingWhatsApp() {
  const visible = useScrolledPast(600)

  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener"
      aria-label="Chamar a Grafrv no WhatsApp"
      className={`group fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-brand py-4 pl-4 pr-5 font-extrabold text-ink shadow-[0_14px_30px_-10px_rgba(45,43,43,0.55)] transition-all duration-500 hover:bg-brand-dark ${
        visible
          ? 'translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-6 scale-90 opacity-0'
      }`}
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink/10 animate-pulse-ring">
        <WhatsAppIcon className="h-5 w-5 transition-transform duration-500 group-hover:rotate-12" />
      </span>
      <span className="hidden sm:inline">Pedir prévia</span>
    </a>
  )
}
