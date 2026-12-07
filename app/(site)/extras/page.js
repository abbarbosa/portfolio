import CategoryPage from '@/components/CategoryPage'
import { getProjectsByCategory } from '@/lib/projects'
import { pageMetadata, pages, extrasSubcategories } from '@/lib/site'

const page = pages.extras

export const metadata = pageMetadata(page)

export default async function Extras() {
  const projects = await getProjectsByCategory(page.category)
  return <CategoryPage heading="Extras" intro={page.description} projects={projects} filters={extrasSubcategories} />
}
