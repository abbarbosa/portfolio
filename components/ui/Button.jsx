import Link from 'next/link'
import { cn } from '@/lib/cn'

const base =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition-[background-color,color,box-shadow,translate] duration-200 ease-out active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-[1.15em] [&_svg]:shrink-0'

const variants = {
  // Roxo da marca com texto azul-escuro (contraste AA).
  primary: 'bg-accent text-on-accent hover:-translate-y-0.5 hover:shadow-glow',
  // Superfície clara, como o header.
  secondary: 'bg-paper text-ink-dark hover:-translate-y-0.5 hover:bg-white hover:shadow-card',
  // Contorno sobre o fundo escuro.
  outline: 'border border-line-strong text-ink hover:border-accent hover:bg-white/5',
  // Só texto, para ações discretas.
  ghost: 'text-ink hover:bg-white/8',
  // Sobre superfície clara (header, admin).
  dark: 'bg-ink-dark text-paper hover:-translate-y-0.5 hover:bg-black',
}

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-13 px-7 text-base',
  icon: 'size-11',
}

export function buttonClass({ variant = 'primary', size = 'md', className } = {}) {
  return cn(base, variants[variant], sizes[size], className)
}

// Botão ou link com a mesma aparência. Com href vira <Link> (interno) ou
// <a target="_blank"> (externo); com download vira <a download> (baixa o
// arquivo); sem href é um <button>.
export default function Button({ href, external, download, variant, size, className, children, ...props }) {
  const classes = buttonClass({ variant, size, className })
  if (href && download) {
    return (
      <a href={href} download={download} className={classes} {...props}>
        {children}
      </a>
    )
  }
  if (href) {
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href)
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
          {children}
        </a>
      )
    }
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
