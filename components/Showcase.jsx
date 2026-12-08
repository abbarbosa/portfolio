'use client'

import { useState } from 'react'
import { cn } from '@/lib/cn'
import Modal from './Modal'
import ProjectCard from './ProjectCard'
import ProjectDetails from './ProjectDetails'
import ProjectImage from './ProjectImage'
import { ArrowUpRight, Grid, Heart, Play, Send, Sparkle } from './ui/Icons'

// Em social media a capa é o logo do cliente; a imagem que representa o
// projeto é o primeiro post.
const imageOf = (p) => (p.category === 'social-media' ? (p.gallery?.[0] ?? p.cover_url) : p.cover_url)
const pad = (n) => String(n).padStart(2, '0')

// Projetos em destaque de uma seção, com duas visualizações: "criativo"
// (um formato pensado para o tipo de trabalho) e "básico" (grade de cards).
// Os dois abrem os detalhes no mesmo modal.
export default function Showcase({ sectionId, view, projects }) {
  const [mode, setMode] = useState('criativo')
  const [selected, setSelected] = useState(null)
  if (!projects.length) return null

  const Creative = { brand: BrandBoard, feed: FeedPhones, browser: BrowserWindows, film: FilmStrip }[view] ?? BrandBoard

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-bold text-ink-muted">
          <span className="text-ink tabular-nums">{pad(projects.length)}</span> projetos em destaque
        </p>
        <div role="group" aria-label="Visualização dos projetos" className="glass inline-flex rounded-full p-1 shadow-none">
          {[
            { value: 'criativo', label: 'criativo', icon: Sparkle },
            { value: 'basico', label: 'básico', icon: Grid },
          ].map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={mode === value}
              aria-controls={`${sectionId}-projetos`}
              onClick={() => setMode(value)}
              className="inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-bold text-ink-muted transition-colors hover:text-ink aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div id={`${sectionId}-projetos`}>
        {mode === 'basico' ? (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
            {projects.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} image={imageOf(project)} onOpen={setSelected} />
              </li>
            ))}
          </ul>
        ) : (
          <Creative projects={projects} onOpen={setSelected} />
        )}
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} label={selected?.title}>
        {selected && <ProjectDetails project={selected} />}
      </Modal>
    </div>
  )
}

// Botão invisível que cobre o item inteiro: um só alvo de clique e de foco.
function Cover({ project, onOpen, label, className }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-haspopup="dialog"
      className={cn('text-left after:absolute after:inset-0 after:z-10 after:rounded-[inherit] focus-visible:outline-none', className)}
    >
      {label ?? project.title}
    </button>
  )
}

const focusRing = 'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-accent'

// Identidade visual: um brand board em bento, com a primeira marca em destaque.
function BrandBoard({ projects, onOpen }) {
  const spans = ['sm:col-span-2 lg:row-span-2', 'sm:col-span-2', '', '']
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4 lg:grid-rows-[repeat(2,minmax(13rem,auto))]">
      {projects.map((project, i) => (
        <li
          key={project.id}
          className={cn(
            'group relative isolate flex min-h-60 flex-col justify-end overflow-hidden rounded-card border border-line bg-surface-raised transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-lift',
            focusRing,
            spans[i],
          )}
        >
          <ProjectImage
            src={project.cover_url}
            alt=""
            fill
            sizes={i === 0 ? '(min-width: 1024px) 560px, 100vw' : '(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw'}
            className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <span className="glass-strong absolute top-3 left-3 rounded-full px-2.5 py-1 text-[0.6875rem] font-bold tracking-wider uppercase">
            marca {pad(i + 1)}
          </span>
          <div className="flex items-end justify-between gap-3 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-16 sm:p-5 sm:pt-20">
            <div className="min-w-0">
              <h3 className={cn('font-bold text-paper', i === 0 ? 'text-xl sm:text-2xl' : 'text-lg')}>
                <Cover project={project} onOpen={onOpen} />
              </h3>
              {i === 0 && project.summary && <p className="mt-1 line-clamp-2 max-w-md text-sm text-paper/75">{project.summary}</p>}
            </div>
            <span
              aria-hidden="true"
              className="inline-flex size-10 shrink-0 translate-y-1 items-center justify-center rounded-full bg-accent text-on-accent opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100"
            >
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </li>
      ))}
    </ul>
  )
}

// Social media: cada cliente vira um post num celular, com os posts em
// carrossel deslizável dentro da tela.
function FeedPhones({ projects, onOpen }) {
  return (
    <ul className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pt-2 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 lg:gap-8">
      {projects.map((project, i) => (
        <li key={project.id} className={cn('w-[78%] max-w-80 shrink-0 snap-center sm:w-auto sm:max-w-none', i === 1 && 'lg:translate-y-10')}>
          <Phone project={project} onOpen={onOpen} />
        </li>
      ))}
    </ul>
  )
}

function Phone({ project, onOpen }) {
  const images = project.gallery?.length ? project.gallery : [project.cover_url]
  const [index, setIndex] = useState(0)

  return (
    <article className="group relative mx-auto w-full max-w-80 rounded-[2.75rem] border border-line-strong bg-black/50 p-2.5 shadow-lift">
      <div className="relative overflow-hidden rounded-[2.2rem] bg-bg-deep">
        <div aria-hidden="true" className="absolute top-2.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
        <div className="flex items-center gap-2.5 px-4 pt-11 pb-3">
          {project.logo_url || project.cover_url ? (
            <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-paper ring-2 ring-accent ring-offset-2 ring-offset-bg-deep">
              <ProjectImage src={project.logo_url ?? project.cover_url} alt="" fill sizes="36px" className="object-cover" />
            </span>
          ) : null}
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-bold">
              <Cover project={project} onOpen={onOpen} className="after:rounded-[2.75rem]" />
            </h3>
            <p className="text-xs text-ink-muted">design por annabia</p>
          </div>
          <span aria-hidden="true" className="text-lg leading-none font-bold text-ink-muted">
            ···
          </span>
        </div>

        <div
          className="scrollbar-none relative z-20 flex aspect-square snap-x snap-mandatory overflow-x-auto"
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          tabIndex={0}
          role="region"
          aria-label={`Posts de ${project.title}`}
        >
          {images.map((src, i) => (
            <div key={src} className="relative aspect-square w-full shrink-0 snap-center">
              <ProjectImage src={src} alt={`${project.title} — post ${i + 1}`} fill sizes="320px" className="object-cover" />
            </div>
          ))}
          {images.length > 1 && (
            <span className="glass-strong pointer-events-none absolute top-3 right-3 rounded-full px-2 py-0.5 text-xs font-bold tabular-nums">
              {index + 1}/{images.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 px-4 pt-3 text-ink" aria-hidden="true">
          <Heart className="size-5 transition-colors group-hover:fill-accent group-hover:text-accent" />
          <Send className="size-5" />
          <span className="ml-auto flex gap-1">
            {images.map((src, i) => (
              <span key={src} className={cn('size-1.5 rounded-full transition-colors', i === index ? 'bg-accent' : 'bg-line-strong')} />
            ))}
          </span>
        </div>
        <p className="line-clamp-2 px-4 pt-2 pb-5 text-xs leading-relaxed text-ink-muted">
          <strong className="text-ink">annabia.design</strong> {project.summary}
        </p>
      </div>
    </article>
  )
}

// Desenvolvimento: janelas de navegador com barra de endereço, em degraus.
function BrowserWindows({ projects, onOpen }) {
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-8 md:gap-y-6 lg:pb-12">
      {projects.map((project, i) => (
        <li key={project.id} className={cn(i % 2 === 1 && 'md:translate-y-12')}>
          <article
            className={cn(
              'group glass card-glow relative overflow-hidden rounded-card transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-lift',
              focusRing,
            )}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3" aria-hidden="true">
              <span className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff6b6b]/80" />
                <span className="size-2.5 rounded-full bg-[#ffd166]/80" />
                <span className="size-2.5 rounded-full bg-success/80" />
              </span>
              <span className="min-w-0 flex-1 truncate rounded-full bg-white/6 px-3 py-1 font-mono text-xs text-ink-muted">
                <span className="text-success">https://</span>
                {project.slug}.app
              </span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-surface-raised">
              <ProjectImage
                src={project.cover_url}
                alt=""
                fill
                sizes="(min-width: 768px) 540px, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
              <div className="min-w-0">
                <p className="font-mono text-xs text-accent">
                  {'<'}projeto id=&quot;{pad(i + 1)}&quot; /{'>'}
                </p>
                <h3 className="mt-1 text-subheading">
                  <Cover project={project} onOpen={onOpen} />
                </h3>
                {project.summary && <p className="mt-1 line-clamp-2 text-sm text-ink-muted">{project.summary}</p>}
              </div>
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-ink-muted transition-[background-color,color,border-color] duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  )
}

const sprockets =
  'h-3.5 bg-[length:28px_100%] bg-[linear-gradient(90deg,transparent_0_8px,rgb(235_230_224/0.22)_8px_20px,transparent_20px)] rounded-sm'

// Extras: uma película de filme com cada trabalho num fotograma.
function FilmStrip({ projects, onOpen }) {
  return (
    <div className="-mx-4 overflow-hidden sm:mx-0 sm:rounded-card">
      <div className="border-y border-line bg-black/45 py-3 sm:rounded-card sm:border">
        <div aria-hidden="true" className={cn(sprockets, 'mx-3 mb-3')} />
        <ul className="scrollbar-none flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {projects.map((project, i) => {
            const isVideo = project.videos?.length > 0
            return (
              <li key={project.id} className="w-[80%] shrink-0 snap-center sm:w-[45%] lg:w-auto">
                <article className={cn('group relative rounded-lg', focusRing)}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-raised">
                    <ProjectImage
                      src={project.cover_url}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 80vw"
                      className="object-cover grayscale-[35%] transition-[filter,scale] duration-500 ease-out group-hover:scale-[1.05] group-hover:grayscale-0"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 m-auto inline-flex size-12 items-center justify-center rounded-full bg-accent/90 text-on-accent shadow-glow transition-transform duration-300 group-hover:scale-110"
                    >
                      {isVideo ? <Play className="size-5 translate-x-px" /> : <ArrowUpRight className="size-5" />}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 px-1 pt-3">
                    <h3 className="min-w-0 truncate text-sm font-bold">
                      <Cover project={project} onOpen={onOpen} />
                    </h3>
                    <span aria-hidden="true" className="shrink-0 font-mono text-[0.6875rem] text-ink-muted">
                      {isVideo ? 'REC' : 'IMG'} 00:{pad(i + 1)}
                    </span>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
        <div aria-hidden="true" className={cn(sprockets, 'mx-3 mt-3')} />
      </div>
    </div>
  )
}
