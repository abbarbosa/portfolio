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
        className="aspect-video w-full rounded-lg"
      />
    )
  }

  return (
    <div className="group relative">
      <video src={url} className="w-full rounded-lg shadow-lg" autoPlay loop muted playsInline preload="metadata" aria-label={`${title} — vídeo ${index + 1}`} />
      <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
        <span className="text-xl font-semibold text-white">Vídeo {index + 1}</span>
      </div>
    </div>
  )
}
