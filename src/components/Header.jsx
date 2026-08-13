import { useState } from 'react'
import { WhatsAppIcon, MenuIcon, CloseIcon } from './icons.jsx'
import { useScrolledPast } from '../hooks/useReveal.js'
import { navLinks, WHATSAPP } from '../data.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolledPast(24)

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-cream/90 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-line shadow-[0_6px_24px_-12px_rgba(32,31,29,0.28)]'
          : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-7 px-6 py-4 md:px-10">
        <a href="#topo" className="group flex items-center gap-3">
          <img
            src="./img/logo.png"
            alt="Grafrv"
            className="h-10 w-10 rounded-full object-cover shadow-sm transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
          />
          <span className="font-display text-2xl font-black tracking-tight">Grafrv</span>
        </a>

        {/* Navegação desktop */}
        <nav className="hidden items-center gap-7 text-[15px] font-semibold lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-muted transition-colors hover:text-ink"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-brand transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-extrabold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_10px_24px_-8px_rgba(245,179,53,0.9)]"
          >
            Pedir demonstração
          </a>
        </nav>

        {/* Botão do menu mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="rounded-full border-2 border-line p-2 text-ink transition-colors hover:border-brand lg:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Painel mobile */}
      <div
        className={`overflow-hidden border-t border-line bg-cream transition-[max-height,opacity] duration-400 ease-out lg:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${i * 40}ms` }}
              className={`rounded-xl px-3 py-3 font-semibold text-muted transition-all hover:bg-brand-soft hover:text-ink ${
                open ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-extrabold text-ink"
          >
            <WhatsAppIcon />
            Pedir demonstração
          </a>
        </nav>
      </div>
    </header>
  )
}
