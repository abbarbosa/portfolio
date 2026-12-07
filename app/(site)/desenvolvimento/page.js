import CategoryPage from '@/components/CategoryPage'
import { getProjectsByCategory } from '@/lib/projects'
import { pageMetadata, pages } from '@/lib/site'

const page = pages.desenvolvimento

export const metadata = pageMetadata(page)

export default async function Desenvolvimento() {
  const projects = await getProjectsByCategory(page.category)
  return <CategoryPage heading="Desenvolvimento" intro={page.description} projects={projects} />
}
