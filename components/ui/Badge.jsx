import { cn } from '@/lib/cn'

const tones = {
  neutral: 'border-line-strong text-ink-muted',
  accent: 'border-accent/40 bg-accent/15 text-paper',
  solid: 'border-transparent bg-paper text-ink-dark',
}

export default function Badge({ tone = 'neutral', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex h-7 items-center rounded-full border px-3 text-xs font-bold whitespace-nowrap',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
