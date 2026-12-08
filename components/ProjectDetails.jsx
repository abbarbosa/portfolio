import ComingSoon from './ComingSoon'
import ProjectImage from './ProjectImage'
import RichText from './RichText'
import VideoEmbed from './VideoEmbed'
import Badge from './ui/Badge'
import Button from './ui/Button'
import { ArrowUpRight } from './ui/Icons'

// Conteúdo de um projeto, exibido no modal da página única.
export default function ProjectDetails({ project, headingLevel = 'h2', category, showCover = false }) {
  if (project.coming_soon) return <ComingSoon title={project.title} />

  const Heading = headingLevel
  const links = Array.isArray(project.links) ? project.links : []

  return (
    <div className="flex flex-col gap-8 p-5 sm:p-8">
      <header className="flex items-center gap-4 pr-12 sm:gap-5">
        {project.logo_url && (
          <ProjectImage
            src={project.logo_url}
            alt={`Logo ${project.title}`}
            width={80}
            height={80}
            sizes="80px"
            className="size-16 shrink-0 rounded-full border border-line bg-surface-raised object-cover sm:size-20"
          />
        )}
        <div className="min-w-0">
          {category && (
            <Badge tone="accent" className="mb-2">
              {category}
            </Badge>
          )}
          <Heading className={headingLevel === 'h1' ? 'text-title break-words' : 'text-heading break-words'}>{project.title}</Heading>
        </div>
      </header>

      {showCover && project.cover_url && (
        <div className="relative aspect-video overflow-hidden rounded-media bg-surface-raised">
          <ProjectImage src={project.cover_url} alt={project.title} fill priority sizes="(min-width: 768px) 832px, 100vw" className="object-cover" />
        </div>
      )}

      {project.description?.trim() && (
        <div className="flex max-w-[68ch] flex-col gap-4 leading-relaxed text-ink-muted md:text-lg [&_strong]:text-ink">
          <RichText text={project.description} />
        </div>
      )}

      {project.videos?.length > 0 && (
        <div className="flex w-full flex-col gap-6">
          {project.videos.map((url, i) => (
            <VideoEmbed key={url} url={url} title={project.title} index={i} />
          ))}
        </div>
      )}

      {project.gallery?.length > 0 && (
        <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          {project.gallery.map((src, i) => (
            <li key={src} className="relative aspect-square overflow-hidden rounded-media bg-surface-raised">
              <ProjectImage src={src} alt={`${project.title} — imagem ${i + 1}`} fill sizes="(min-width: 640px) 400px, 90vw" className="object-cover" />
            </li>
          ))}
        </ul>
      )}

      {links.length > 0 && (
        <div className="flex flex-wrap gap-3 border-t border-line pt-6">
          {links.map((link) => (
            <Button key={link.url} href={link.url} external variant="outline">
              {link.label}
              <ArrowUpRight />
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}
