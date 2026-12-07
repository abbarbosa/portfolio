import Link from 'next/link'
import { requireAdmin } from '@/lib/admin'
import ProjectForm from '../ProjectForm'

export const metadata = { title: 'Novo projeto' }

export default async function NewProject() {
  await requireAdmin()
  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/admin" className="text-sm underline">← voltar</Link>
      <h1 className="mt-2 mb-6 text-2xl font-bold">Novo projeto</h1>
      <ProjectForm />
    </main>
  )
}
