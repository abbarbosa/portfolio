import { cn } from '@/lib/cn'

export const controlClass =
  'w-full rounded-2xl border border-line-strong bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 transition-[border-color,box-shadow] duration-200 hover:border-ink-muted focus-visible:border-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/25 aria-invalid:border-danger aria-invalid:focus-visible:ring-danger/25'

// Rótulo visível + controle + mensagem de erro ligada por aria-describedby.
export default function Field({ id, label, error, hint, multiline = false, className, ...props }) {
  const Control = multiline ? 'textarea' : 'input'
  const describedBy = [error && `${id}-erro`, hint && `${id}-dica`].filter(Boolean).join(' ') || undefined
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>
      <Control
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(controlClass, multiline && 'min-h-40 resize-y')}
        {...props}
      />
      {hint && !error && (
        <p id={`${id}-dica`} className="text-sm text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-erro`} className="text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
