'use client'

import { Children, useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { ChevronLeft, ChevronRight } from './Icons'

// Carrossel nativo: rolagem com scroll-snap (toque, trackpad, setas do
// teclado) e botões anterior/próximo. Sem autoplay.
export default function Carousel({ label, itemClassName = 'basis-full', className, children }) {
  const track = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    update()
    const el = track.current
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [update])

  function go(direction) {
    const el = track.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: reduce ? 'auto' : 'smooth' })
  }

  const items = Children.toArray(children)

  return (
    <div role="region" aria-roledescription="carrossel" aria-label={label} className={cn('flex flex-col gap-5', className)}>
      <ul
        ref={track}
        onScroll={update}
        tabIndex={0}
        aria-label={`${label}: role para os lados`}
        className="scrollbar-none -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain rounded-media px-1 py-1 md:gap-6"
      >
        {items.map((child, i) => (
          <li
            key={child.key ?? i}
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${items.length}`}
            className={cn('min-w-0 shrink-0 snap-start', itemClassName)}
          >
            {child}
          </li>
        ))}
      </ul>

      {items.length > 1 && !(edges.start && edges.end) && (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={edges.start}
            aria-label="Anterior"
            className="glass inline-flex size-11 items-center justify-center rounded-full transition-colors hover:border-accent disabled:opacity-35"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={edges.end}
            aria-label="Próximo"
            className="glass inline-flex size-11 items-center justify-center rounded-full transition-colors hover:border-accent disabled:opacity-35"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </div>
  )
}
