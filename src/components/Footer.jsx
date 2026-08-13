import { WhatsAppIcon, InstagramIcon } from './icons.jsx'
import { WHATSAPP, INSTAGRAM, ADDRESS, PHONE, PHONE_LINK, OPENING_HOURS } from '../data.js'

const socials = [
  { href: WHATSAPP, label: 'WhatsApp', Icon: WhatsAppIcon },
  { href: INSTAGRAM, label: 'Instagram', Icon: InstagramIcon },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-[1180px] px-6 py-8 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="group flex items-center gap-3 lg:shrink-0">
            <img
              src="./img/logo.png"
              alt=""
              className="h-9 w-9 rounded-full object-cover transition-transform duration-500 group-hover:rotate-12"
            />
            <span className="font-display text-xl font-black">Grafrv</span>
          </div>

          <div className="grid w-full gap-4 text-sm text-body sm:grid-cols-2 xl:grid-cols-3">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-faint">Endereço</p>
              <p className="mt-2 max-w-[22rem] break-words leading-6">{ADDRESS}</p>
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-faint">Telefone</p>
              <a href={PHONE_LINK} className="mt-2 inline-block font-semibold text-ink transition-colors hover:text-brown">
                {PHONE}
              </a>
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-faint">Horário</p>
              <p className="mt-2 break-words leading-6">{OPENING_HOURS}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:ml-auto lg:justify-end">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={label}
                title={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-line text-ink transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-cream-2"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
