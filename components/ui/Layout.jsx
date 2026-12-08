import { cn } from '@/lib/cn'

// Largura máxima e respiro lateral únicos para o site inteiro.
export function Container({ as: Tag = 'div', size = 'default', className, children, ...props }) {
  const max = { narrow: 'max-w-3xl', default: 'max-w-6xl', wide: 'max-w-7xl' }[size]
  return (
    <Tag className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', max, className)} {...props}>
      {children}
    </Tag>
  )
}

// Espaçamento vertical padrão entre seções.
export function Section({ className, children, ...props }) {
  return (
    <section className={cn('relative py-20 md:py-28', className)} {...props}>
      {children}
    </section>
  )
}

// Rótulo em pílula com ponto roxo, acima dos títulos de seção.
export function Eyebrow({ children, className }) {
  return (
    <span
      className={cn(
        'glass inline-flex h-8 items-center gap-2 rounded-full px-3.5 text-xs font-bold tracking-wide text-ink-muted shadow-none',
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgb(120_119_223/0.7)]" />
      {children}
    </span>
  )
}

// Rótulo + título + texto de apoio + ação opcional, sempre no mesmo arranjo.
export function SectionHeader({ id, eyebrow, title, description, action, align = 'start', as: Heading = 'h2', className }) {
  const center = align === 'center'
  return (
    <div
      className={cn(
        'mb-10 flex flex-col gap-5 md:mb-14',
        center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('flex max-w-3xl flex-col gap-4', center ? 'items-center' : 'items-start')}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Heading id={id} className="text-heading">
          {title}
        </Heading>
        {description && <p className="max-w-xl text-ink-muted md:text-lg">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

// Cabeçalho das páginas internas (categorias e afins).
export function PageHeader({ eyebrow, title, description, children }) {
  return (
    <Container as="header" className="relative flex flex-col items-center pt-14 pb-12 text-center md:pt-24 md:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-72 w-[min(42rem,90vw)] -translate-x-1/2 rounded-full bg-accent/25 blur-[90px]"
      />
      {eyebrow && <Eyebrow className="mb-6">{eyebrow}</Eyebrow>}
      <h1 className="text-title">{title}</h1>
      {description && <p className="mt-6 max-w-2xl text-lead text-ink-muted">{description}</p>}
      {children}
    </Container>
  )
}
