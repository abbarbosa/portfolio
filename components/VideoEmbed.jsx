// YouTube vira um iframe leve (youtube-nocookie); .mp4 toca em loop, sem som,
// como as animações do projeto Sinapse.
function youtubeId(url) {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/)
  return m?.[1] ?? null
}

export default function VideoEmbed({ url, title, index }) {
  const id = youtubeId(url)
  if (id) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="aspect-video w-full rounded-media border-0 bg-surface-raised"
      />
    )
  }

  // Controles visíveis: o vídeo toca sozinho, mas dá para pausar.
  return (
    <video
      src={url}
      className="w-full rounded-media bg-surface-raised"
      autoPlay
      loop
      muted
      playsInline
      controls
      preload="metadata"
      aria-label={`${title} — vídeo ${index + 1}`}
    />
  )
}
