import Link from 'next/link'
import { notFound } from 'next/navigation'
import ProjectDetails from '@/components/ProjectDetails'
import ProjectImage from '@/components/ProjectImage'
import { plainText } from '@/components/RichText'
import { getIndexableProjects, getProjectBySlug } from '@/lib/projects'
import { absoluteUrl, categoryPages, pageMetadata, siteConfig } from '@/lib/site'

// Páginas geradas no build a partir do banco; projetos novos cadastrados no
// /admin são gerados na primeira visita e ficam em cache.
export async function generateStaticParams() {
  const projects = await getIndexableProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

async function load(params) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project || project.coming_soon) notFound()
  return project
}

function describe(project) {
  const text = plainText(project.summary || project.description)
  return text.length > 160 ? `${text.slice(0, 157).replace(/\s+\S*$/, '')}…` : text
}

export async function generateMetadata({ params }) {
  const project = await load(params)
  const category = categoryPages[project.category]
  const image = project.cover_url?.endsWith('.svg') ? undefined : project.cover_url
  return pageMetadata({
    title: `${project.title} — ${category.nav} | annabia.design`,
    description: describe(project) || category.description,
    path: `/projetos/${project.slug}`,
    image,
  })
}

export default async function ProjectPage({ params }) {
  const project = await load(params)
  const category = categoryPages[project.category]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: project.title,
        description: describe(project),
        image: absoluteUrl(project.cover_url),
        url: absoluteUrl(`/projetos/${project.slug}`),
        dateModified: project.updated_at,
        inLanguage: siteConfig.lang,
        genre: category.nav,
        author: { '@type': 'Person', name: siteConfig.author, url: absoluteUrl('/') },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: category.nav, item: absoluteUrl(category.path) },
          { '@type': 'ListItem', position: 2, name: project.title, item: absoluteUrl(`/projetos/${project.slug}`) },
        ],
      },
    ],
  }

  return (
    <article className="mx-auto mt-8 max-w-3xl px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <nav aria-label="Você está em" className="mb-4 text-complementary-white">
        <ol className="flex flex-wrap gap-2 text-sm">
          <li>
            <Link href={category.path} className="text-complementary-white underline-offset-4 hover:underline">
              {category.nav}
            </Link>
          </li>
          <li aria-hidden="true" className="text-complementary-white">/</li>
          <li aria-current="page" className="text-complementary-white">{project.title}</li>
        </ol>
      </nav>

      {project.category !== 'social-media' && (
        <div className="relative mb-6 aspect-video overflow-hidden rounded-lg bg-gray-500">
          <ProjectImage src={project.cover_url} alt={project.title} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>
      )}

      <div className="rounded-md bg-white">
        <ProjectDetails project={project} headingLevel="h1" />
      </div>

      <p className="mt-6 text-center">
        <Link href={category.path} className="text-complementary-white underline underline-offset-4 hover:font-bold">
          ← ver mais projetos de {category.nav}
        </Link>
      </p>
    </article>
  )
}
