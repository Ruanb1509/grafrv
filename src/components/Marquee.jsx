import { marqueeItems } from '../data.js'

/** Faixa infinita de serviços. O conteúdo é duplicado para o loop não ter emenda. */
export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]

  return (
    <div className="group relative overflow-hidden border-y border-line bg-brand py-4">
      <div className="flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-10 font-display text-lg font-extrabold uppercase tracking-wide text-ink/85"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-ink/40" />
          </span>
        ))}
      </div>
    </div>
  )
}
