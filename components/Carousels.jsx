import Image from 'next/image'
import Carousel from './ui/Carousel'

// "Histórico" da página Sobre mim. Legenda sempre visível (no celular não
// existe hover).
export function HistoryCarousel({ items }) {
  return (
    <Carousel label="Histórico" itemClassName="basis-[85%] sm:basis-[calc(50%-0.5rem)] lg:basis-[calc(33.333%-1rem)]">
      {items.map((item) => (
        <figure key={item.src} className="flex h-full flex-col gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-surface-raised">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 85vw"
              className="object-cover"
            />
          </div>
          <figcaption className="px-1">
            <span className="block font-bold">{item.caption}</span>
            {item.note && <span className="mt-1 block text-sm text-ink-muted">{item.note}</span>}
          </figcaption>
        </figure>
      ))}
    </Carousel>
  )
}
