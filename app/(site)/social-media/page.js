import Link from 'next/link'
import { PostsCarousel } from '@/components/Carousels'
import ProjectImage from '@/components/ProjectImage'
import { getProjectsByCategory } from '@/lib/projects'
import { pageMetadata, pages } from '@/lib/site'

const page = pages.socialMedia

export const metadata = pageMetadata(page)

export default async function SocialMedia() {
  const projects = await getProjectsByCategory(page.category)

  return (
    <>
      <h1 className="sr-only">Social media</h1>
      <div className="mt-8 flex flex-col items-center gap-8 px-4">
        {projects.map((project, i) => {
          const dark = i % 2 === 0
          return (
            <section
              key={project.id}
              aria-labelledby={`sm-${project.slug}`}
              className={`w-full max-w-[800px] rounded-[20px] p-4 ${dark ? 'bg-primary-purple' : 'bg-complementary-white'}`}
            >
              <div className="flex items-center gap-4">
                <ProjectImage
                  src={project.cover_url}
                  alt={`Logo ${project.title}`}
                  width={50}
                  height={50}
                  sizes="50px"
                  className="m-[10px] size-[50px] rounded-full object-cover"
                />
                <h2 id={`sm-${project.slug}`} className="text-lg font-semibold md:text-xl">
                  <Link
                    href={`/projetos/${project.slug}`}
                    className={`hover:underline ${dark ? 'text-complementary-white' : 'text-complementary-black'}`}
                  >
                    {project.title}
                  </Link>
                </h2>
              </div>
              {project.gallery.length > 0 && <PostsCarousel images={project.gallery} title={project.title} />}
            </section>
          )
        })}
      </div>
    </>
  )
}
