import Image from 'next/image'
import { cn } from '@/lib/cn'

// Estado vazio único: "em breve", 404 e listas sem itens.
export default function EmptyState({ image, imageWidth = 400, imageHeight = 400, title, description, titleAs: Title = 'p', action, className }) {
  return (
    <div className={cn('flex flex-col items-center gap-6 px-4 py-12 text-center md:flex-row md:justify-center md:gap-12 md:text-left', className)}>
      {image && (
        <Image src={image} alt="" width={imageWidth} height={imageHeight} className="h-32 w-auto md:h-48" />
      )}
      <div className="flex flex-col items-center gap-3 md:items-start">
        <Title className="text-heading">{title}</Title>
        {description && <p className="max-w-sm text-lg text-ink-muted">{description}</p>}
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  )
}
