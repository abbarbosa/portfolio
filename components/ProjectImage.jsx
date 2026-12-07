import Image from 'next/image'

// next/image para fotos (gera WebP/AVIF no tamanho certo); SVG vai direto.
export default function ProjectImage({ src, alt, className, sizes, fill, width, height, priority }) {
  if (!src) return null
  if (src.toLowerCase().split('?')[0].endsWith('.svg')) {
    return <img src={src} alt={alt} className={className} width={width} height={height} loading={priority ? 'eager' : 'lazy'} />
  }
  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      sizes={sizes}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      priority={priority}
    />
  )
}
