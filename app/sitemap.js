import { getIndexableProjects } from '@/lib/projects'
import { absoluteUrl, pages } from '@/lib/site'

// O site é uma página só: o sitemap lista a página principal (/) com as capas dos
// projetos publicados como imagens. Atualiza junto com o cache dos projetos
// (1 hora ou ao salvar no /admin).
export default async function sitemap() {
  const projects = await getIndexableProjects()
  const lastModified = projects.reduce((max, p) => Math.max(max, new Date(p.updated_at).getTime()), 0)

  return [
    {
      url: absoluteUrl(pages.sobreMim.path),
      lastModified: lastModified ? new Date(lastModified) : undefined,
      changeFrequency: 'monthly',
      priority: 1,
      images: projects.map((p) => p.cover_url).filter(Boolean).map((src) => absoluteUrl(src)),
    },
  ]
}
