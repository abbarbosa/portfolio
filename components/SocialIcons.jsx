import { socialLinks } from '@/lib/site'
import { cn } from '@/lib/cn'

// Os SVGs das redes têm cores diferentes (alguns pretos); a máscara CSS
// pinta todos com o roxo da marca, legíveis sobre o fundo escuro.
function Glyph({ icon }) {
  return (
    <span
      aria-hidden="true"
      className="size-8 shrink-0 bg-accent"
      style={{ mask: `url(${icon}) center / contain no-repeat`, WebkitMask: `url(${icon}) center / contain no-repeat` }}
    />
  )
}

// withHandle mostra o @ ao lado, em lista.
export default function SocialIcons({ withHandle = false, className }) {
  if (withHandle) {
    return (
      <ul className={cn('flex flex-col gap-2', className)}>
        {socialLinks.map((s) => (
          <li key={s.name}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center gap-4 glass rounded-2xl px-4 py-2 transition-[border-color,background-color] duration-200 hover:border-accent hover:bg-surface-raised"
            >
              <Glyph icon={s.icon} />
              <span className="flex flex-col leading-tight">
                <span className="font-bold">{s.name}</span>
                <span className="text-sm text-ink-muted" translate="no">
                  @{s.handle}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {socialLinks.map((s) => (
        <li key={s.name}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.name} de Annabia`}
            className="inline-flex size-12 items-center justify-center rounded-2xl transition-[background-color,translate] duration-200 hover:-translate-y-0.5 hover:bg-white/8"
          >
            <Glyph icon={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
