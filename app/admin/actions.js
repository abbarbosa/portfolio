'use server'

import { revalidatePath, updateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { requireAdmin } from '@/lib/admin'
import { createAuthClient, PROJECTS_TAG } from '@/lib/supabase/server'
import { categoryPages, extrasSubcategories } from '@/lib/site'
import { slugify } from '@/lib/slug'

export async function signIn(_prev, formData) {
  const supabase = await createAuthClient()
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get('email') ?? '').trim(),
    password: String(formData.get('password') ?? ''),
  })
  if (error) return { error: 'E-mail ou senha incorretos.' }
  redirect('/admin')
}

export async function signOut() {
  const supabase = await createAuthClient()
  await supabase.auth.signOut()
  redirect('/admin/login')
}

const isUrlOrPath = (v) => /^(https:\/\/|\/)[^\s]+$/.test(v)

function lines(value) {
  return String(value ?? '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
}

// Lê e valida o formulário. Os erros voltam para a tela, campo a campo.
function parseProject(formData) {
  const errors = {}
  const title = String(formData.get('title') ?? '').trim()
  const slug = slugify(String(formData.get('slug') ?? '').trim() || title)
  const category = String(formData.get('category') ?? '')
  const subcategory = category === 'extras' ? String(formData.get('subcategory') ?? '') || null : null
  const cover_url = String(formData.get('cover_url') ?? '').trim()
  const logo_url = String(formData.get('logo_url') ?? '').trim() || null
  const gallery = lines(formData.get('gallery'))
  const videos = lines(formData.get('videos'))
  const sort_order = Number.parseInt(String(formData.get('sort_order') ?? '0'), 10) || 0

  let links = []
  try {
    links = JSON.parse(String(formData.get('links') ?? '[]'))
      .map((l) => ({ label: String(l.label ?? '').trim(), url: String(l.url ?? '').trim() }))
      .filter((l) => l.label || l.url)
  } catch {
    errors.links = 'Links inválidos.'
  }

  if (!title) errors.title = 'Informe o título.'
  if (!slug) errors.slug = 'Informe um endereço válido.'
  if (!categoryPages[category]) errors.category = 'Escolha a categoria.'
  if (subcategory && !extrasSubcategories.some((s) => s.value === subcategory)) errors.subcategory = 'Tipo inválido.'
  if (!cover_url) errors.cover_url = 'Envie a imagem de capa.'
  else if (!isUrlOrPath(cover_url)) errors.cover_url = 'Capa inválida.'
  if (logo_url && !isUrlOrPath(logo_url)) errors.logo_url = 'Logo inválido.'
  if (gallery.some((g) => !isUrlOrPath(g))) errors.gallery = 'Há imagens com endereço inválido.'
  if (videos.some((v) => !isUrlOrPath(v))) errors.videos = 'Use links https:// (YouTube ou .mp4).'
  if (links.some((l) => !l.label || !/^https?:\/\//.test(l.url))) errors.links = 'Cada link precisa de texto e de um endereço https://.'

  return {
    errors,
    values: {
      title,
      slug,
      category,
      subcategory,
      summary: String(formData.get('summary') ?? '').trim().slice(0, 300),
      description: String(formData.get('description') ?? '').trim(),
      cover_url,
      logo_url,
      gallery,
      videos,
      links,
      coming_soon: formData.get('coming_soon') === 'on',
      published: formData.get('published') === 'on',
      sort_order,
    },
  }
}

function refreshSite(slugs, categories) {
  // Atualiza na hora o cache das páginas públicas e do sitemap.
  updateTag(PROJECTS_TAG)
  for (const c of categories) if (categoryPages[c]) revalidatePath(categoryPages[c].path)
  for (const s of slugs) if (s) revalidatePath(`/projetos/${s}`)
  revalidatePath('/sitemap.xml')
}

export async function saveProject(_prev, formData) {
  const { supabase } = await requireAdmin()
  const id = String(formData.get('id') ?? '') || null
  const { errors, values } = parseProject(formData)
  if (Object.keys(errors).length) return { errors, values }

  let previous = null
  if (id) {
    const { data } = await supabase.from('portfolio_projects').select('slug, category').eq('id', id).maybeSingle()
    previous = data
  }

  const query = id
    ? supabase.from('portfolio_projects').update(values).eq('id', id)
    : supabase.from('portfolio_projects').insert(values)
  const { error } = await query

  if (error) {
    if (error.code === '23505') return { errors: { slug: 'Já existe um projeto com esse endereço.' }, values }
    return { errors: { form: `Não foi possível salvar: ${error.message}` }, values }
  }

  refreshSite([values.slug, previous?.slug], [values.category, previous?.category])
  redirect('/admin?salvo=1')
}

export async function deleteProject(formData) {
  const { supabase } = await requireAdmin()
  const id = String(formData.get('id') ?? '')
  const { data: project } = await supabase.from('portfolio_projects').select('slug, category').eq('id', id).maybeSingle()
  const { error } = await supabase.from('portfolio_projects').delete().eq('id', id)
  if (error) throw new Error(error.message)
  if (project) refreshSite([project.slug], [project.category])
  redirect('/admin?excluido=1')
}
