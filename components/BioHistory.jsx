'use client'

import { useId, useState } from 'react'
import { cn } from '@/lib/cn'

// Histórico de versões do texto "sobre mim": a versão atual aparece primeiro
// e as anteriores ficam a um clique, como um registro da trajetória.
export default function BioHistory({ versions }) {
  const [index, setIndex] = useState(0)
  const id = useId()
  const current = versions[index]

  function onKeyDown(e) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (index + step + versions.length) % versions.length
    setIndex(next)
    document.getElementById(`${id}-tab-${next}`)?.focus()
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <div role="tablist" aria-label="Versões do texto" onKeyDown={onKeyDown} className="glass inline-flex rounded-full p-1 shadow-none">
          {versions.map((v, i) => (
            <button
              key={v.year}
              id={`${id}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-controls={`${id}-panel`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              className="inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-bold text-ink-muted transition-colors hover:text-ink aria-selected:bg-accent aria-selected:text-on-accent"
            >
              <span className="font-mono tabular-nums">{v.year}</span>
              {v.tag && <span className="text-xs font-semibold opacity-80">{v.tag}</span>}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-ink-muted">{current.note}</span>
      </div>

      <div
        key={current.year}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${index}`}
        className={cn(
          'animate-rise text-lead text-ink-muted [animation-duration:0.5s] [&_strong]:text-ink',
          index > 0 && 'border-l-2 border-line-strong pl-5 italic',
        )}
      >
        {current.text}
      </div>
    </div>
  )
}
