import Link from 'next/link'
import ComingSoon from './ComingSoon'
import ProjectImage from './ProjectImage'
import RichText from './RichText'
import VideoEmbed from './VideoEmbed'

// Conteúdo de um projeto. Usado no modal das páginas de categoria e na
// página própria do projeto (/projetos/[slug]).
export default function ProjectDetails({ project, headingLevel = 'h2', showPageLink = false }) {
  if (project.coming_soon) return <ComingSoon title={project.title} />

  const Heading = headingLevel
  const links = Array.isArray(project.links) ? project.links : []

  return (
    <div className="flex flex-col items-center gap-6 p-4 sm:p-6">
      <div className="flex flex-col items-center gap-3">
        {project.logo_url && (
          <ProjectImage
            src={project.logo_url}
            alt={`Logo ${project.title}`}
            width={100}
            height={100}
            sizes="100px"
            className="size-[100px] rounded-full border border-complementary-black/20 object-cover"
          />
        )}
        <Heading className="text-xl font-bold">{project.title}</Heading>
      </div>

      <div className="flex flex-col gap-4 text-center text-sm sm:text-base">
        <RichText text={project.description} />
      </div>

      {project.videos?.length > 0 && (
        <div className="flex w-full flex-col gap-[30px]">
          {project.videos.map((url, i) => (
            <VideoEmbed key={url} url={url} title={project.title} index={i} />
          ))}
        </div>
      )}

      {project.gallery?.length > 0 && (
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          {project.gallery.map((src, i) => (
            <div key={src} className="relative aspect-square overflow-hidden rounded-lg bg-gray-200">
              <ProjectImage src={src} alt={`${project.title} — imagem ${i + 1}`} fill sizes="(min-width: 640px) 320px, 90vw" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      {(links.length > 0 || showPageLink) && (
        <div className="flex flex-wrap justify-center gap-2">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[20px] p-[10px] font-semibold hover:bg-[#e8e5e5]"
            >
              {link.label}
            </a>
          ))}
          {showPageLink && (
            <Link href={`/projetos/${project.slug}`} className="rounded-[20px] p-[10px] font-semibold text-primary-purple-dark hover:bg-[#e8e5e5]">
              Abrir página do projeto
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
