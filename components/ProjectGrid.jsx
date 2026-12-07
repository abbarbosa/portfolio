'use client'

import { useState } from 'react'
import Modal from './Modal'
import ProjectDetails from './ProjectDetails'
import ProjectImage from './ProjectImage'

// Grade de capas. Cada capa é um link para a página do projeto (o Google
// segue o link); com JavaScript, o clique abre o modal como antes.
export default function ProjectGrid({ projects, filters }) {
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('all')

  const visible = filter === 'all' ? projects : projects.filter((p) => p.subcategory === filter)

  return (
    <>
      {filters && (
        <div className="my-4 flex flex-wrap justify-center gap-4 px-4" role="group" aria-label="Filtrar por tipo">
          {[{ value: 'all', label: 'Todos' }, ...filters].map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className="rounded px-4 py-2 text-complementary-white aria-pressed:bg-primary-purple"
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-8 md:grid-cols-3">
        {visible.map((project, i) => {
          const Tag = project.coming_soon ? 'button' : 'a'
          return (
            <li key={project.id}>
              <Tag
                {...(project.coming_soon ? { type: 'button' } : { href: `/projetos/${project.slug}` })}
                onClick={(e) => {
                  // Ctrl/Cmd+clique abre a página do projeto em outra aba.
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return
                  e.preventDefault()
                  setSelected(project)
                }}
                className="relative block h-48 w-full overflow-hidden rounded bg-gray-500 transition-transform duration-300 hover:scale-105 focus-visible:scale-105 focus-visible:outline-3 focus-visible:outline-primary-purple"
              >
                <ProjectImage
                  src={project.cover_url}
                  alt=""
                  fill
                  priority={i < 3}
                  sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="sr-only">{project.coming_soon ? `${project.title} (em breve)` : project.title}</span>
              </Tag>
            </li>
          )
        })}
      </ul>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} label={selected?.title}>
        {selected && <ProjectDetails project={selected} showPageLink={!selected.coming_soon} />}
      </Modal>
    </>
  )
}
