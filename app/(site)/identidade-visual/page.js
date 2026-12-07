import CategoryPage from '@/components/CategoryPage'
import { getProjectsByCategory } from '@/lib/projects'
import { pageMetadata, pages } from '@/lib/site'

const page = pages.identidadeVisual

export const metadata = pageMetadata(page)

export default async function IdentidadeVisual() {
  const projects = await getProjectsByCategory(page.category)
  return <CategoryPage heading="Identidades visuais" intro={page.description} projects={projects} />
}
