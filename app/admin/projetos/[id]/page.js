import Link from 'next/link'
import { notFound } from 'next/navigation'
import { requireAdmin } from '@/lib/admin'
import ProjectForm from '../ProjectForm'

export const metadata = { title: 'Editar projeto' }

export default async function EditProject({ params }) {
  const { id } = await params
  const { supabase } = await requireAdmin()
  const { data: project } = await supabase.from('portfolio_projects').select('*').eq('id', id).maybeSingle()
  if (!project) notFound()

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/admin" className="text-sm underline">← voltar</Link>
      <h1 className="mt-2 mb-6 text-2xl font-bold">Editar: {project.title}</h1>
      <ProjectForm project={project} />
    </main>
  )
}
