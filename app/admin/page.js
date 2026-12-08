import Link from 'next/link'
import ProjectImage from '@/components/ProjectImage'
import { requireUser } from '@/lib/admin'
import { CATEGORIES } from '@/lib/projects'
import { deleteProject, signOut } from './actions'
import DeleteButton from './DeleteButton'

export const metadata = { title: 'Projetos' }

function AdminHeader({ email }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 bg-white px-6 py-4 shadow">
      <Link href="/admin" className="text-lg font-bold">
        annabia.design · projetos
      </Link>
      <div className="flex items-center gap-4 text-sm">
        <Link href="/sobre-mim" target="_blank" className="underline">
          ver site
        </Link>
        <span className="text-gray-600">{email}</span>
        <form action={signOut}>
          <button type="submit" className="rounded-full border px-3 py-1 hover:bg-gray-100">
            Sair
          </button>
        </form>
      </div>
    </header>
  )
}

export default async function AdminHome({ searchParams }) {
  const { supabase, email, isAdmin } = await requireUser()
  const params = await searchParams

  if (!isAdmin) {
    return (
      <>
        <AdminHeader email={email} />
        <main className="mx-auto max-w-xl p-8 text-center">
          <h1 className="text-xl font-bold">Sem permissão</h1>
          <p className="mt-2">
            A conta <strong>{email}</strong> entrou, mas não está liberada para cadastrar projetos. Veja no README como liberar o acesso.
          </p>
        </main>
      </>
    )
  }

  const { data: projects, error } = await supabase
    .from('portfolio_projects')
    .select('id, slug, title, category, subcategory, cover_url, coming_soon, published, sort_order')
    .order('category')
    .order('sort_order')
    .order('created_at')

  return (
    <>
      <AdminHeader email={email} />
      <main className="mx-auto max-w-5xl p-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Projetos</h1>
          <Link href="/admin/projetos/novo" className="rounded-full bg-primary-purple px-5 py-2 font-bold text-primary-blue transition-colors hover:bg-primary-purple-dark hover:text-white">
            + Novo projeto
          </Link>
        </div>

        {params?.salvo && <p role="status" className="mb-4 rounded-lg bg-green-100 p-3 text-green-900">Projeto salvo. O site já foi atualizado.</p>}
        {params?.excluido && <p role="status" className="mb-4 rounded-lg bg-green-100 p-3 text-green-900">Projeto excluído.</p>}
        {error && <p role="alert" className="mb-4 rounded-lg bg-red-100 p-3 text-red-900">Erro ao carregar: {error.message}</p>}

        {CATEGORIES.map((cat) => {
          const items = (projects ?? []).filter((p) => p.category === cat.value)
          return (
            <section key={cat.value} className="mb-10">
              <h2 className="mb-3 text-lg font-bold">
                {cat.label} <span className="font-normal text-gray-500">({items.length})</span>
              </h2>
              <ul className="divide-y rounded-xl bg-white shadow">
                {items.map((p) => (
                  <li key={p.id} className="flex items-center gap-4 p-3">
                    <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded bg-gray-300">
                      <ProjectImage src={p.cover_url} alt="" fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">{p.title}</p>
                      <p className="flex flex-wrap gap-2 text-xs text-gray-600">
                        <span>ordem {p.sort_order}</span>
                        {p.subcategory && <span>· {p.subcategory}</span>}
                        {p.coming_soon && <span className="rounded bg-amber-100 px-1 text-amber-900">em breve</span>}
                        {!p.published && <span className="rounded bg-gray-200 px-1">rascunho</span>}
                      </p>
                    </div>
                    {p.published && !p.coming_soon && (
                      <Link href={`/sobre-mim#${p.category}`} target="_blank" className="text-sm underline">
                        ver
                      </Link>
                    )}
                    <Link href={`/admin/projetos/${p.id}`} className="rounded-full border px-3 py-1 text-sm hover:bg-gray-100">
                      Editar
                    </Link>
                    <DeleteButton action={deleteProject} id={p.id} title={p.title} />
                  </li>
                ))}
                {items.length === 0 && <li className="p-3 text-sm text-gray-500">Nenhum projeto.</li>}
              </ul>
            </section>
          )
        })}
      </main>
    </>
  )
}
