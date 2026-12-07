import { getIndexableProjects } from '@/lib/projects'
import { absoluteUrl, navPages } from '@/lib/site'

// Gerado no servidor a partir das páginas fixas + projetos do Supabase.
// Atualiza junto com o cache dos projetos (1 hora ou ao salvar no /admin).
export default async function sitemap() {
  const projects = await getIndexableProjects()

  const fixed = navPages.map((page, i) => ({
    url: absoluteUrl(page.path),
    changeFrequency: 'monthly',
    priority: i === 0 ? 1 : 0.8,
  }))

  const projectPages = projects.map((p) => ({
    url: absoluteUrl(`/projetos/${p.slug}`),
    lastModified: new Date(p.updated_at),
    changeFrequency: 'yearly',
    priority: 0.6,
    images: p.cover_url ? [absoluteUrl(p.cover_url)] : undefined,
  }))

  return [...fixed, ...projectPages]
}
