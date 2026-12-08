import { extrasSubcategories } from '@/lib/site'
import ProjectImage from './ProjectImage'
import Badge from './ui/Badge'
import { ArrowUpRight } from './ui/Icons'

const subcategoryLabel = Object.fromEntries(extrasSubcategories.map((s) => [s.value, s.label]))

// Card de projeto (visualização básica): capa + nome + resumo. O botão do
// título cobre o card inteiro (um único alvo de clique e de foco) e abre os
// detalhes no modal.
export default function ProjectCard({ project, onOpen, image, priority = false, headingLevel: Heading = 'h3', sizes }) {
  const soon = project.coming_soon
  const meta = subcategoryLabel[project.subcategory]

  return (
    <article className="group relative flex h-full flex-col gap-4 rounded-card glass card-glow p-3 transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-lift has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-accent">
      <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-surface-raised">
        <ProjectImage
          src={image ?? project.cover_url}
          alt=""
          fill
          priority={priority}
          sizes={sizes ?? '(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw'}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {soon && (
          <Badge tone="solid" className="absolute top-3 left-3">
            em breve
          </Badge>
        )}
      </div>

      <div className="flex flex-1 items-start justify-between gap-3 px-2 pb-2">
        <div className="min-w-0">
          <Heading className="text-subheading">
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-haspopup="dialog"
              className="text-left after:absolute after:inset-0 after:rounded-card focus-visible:outline-none"
            >
              {project.title}
            </button>
          </Heading>
          {(meta || project.summary) && <p className="mt-1 line-clamp-2 text-sm text-ink-muted">{meta ?? project.summary}</p>}
        </div>
        <span
          aria-hidden="true"
          className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-ink-muted transition-[background-color,color,border-color] duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </article>
  )
}
