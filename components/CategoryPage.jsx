import ProjectGrid from './ProjectGrid'

// Página de categoria gerada no servidor: o HTML já sai com os projetos,
// títulos e links, prontos para o Google.
export default function CategoryPage({ heading, intro, projects, filters }) {
  return (
    <>
      <h1 className="sr-only">{heading}</h1>
      {intro && <p className="sr-only">{intro}</p>}
      {projects.length === 0 ? (
        <p className="p-10 text-center text-complementary-white">Nenhum projeto publicado por aqui ainda.</p>
      ) : (
        <ProjectGrid projects={projects} filters={filters} />
      )}
    </>
  )
}
