import 'server-only'
import { cache } from 'react'
import { createPublicClient, supabaseConfigured } from './supabase/server'

export const CATEGORIES = [
  { value: 'identidade-visual', label: 'Identidade visual' },
  { value: 'social-media', label: 'Social media' },
  { value: 'desenvolvimento', label: 'Desenvolvimento' },
  { value: 'extras', label: 'Extras' },
]

const COLUMNS =
  'id, slug, title, category, subcategory, summary, description, cover_url, logo_url, gallery, videos, links, coming_soon, sort_order, updated_at'

function check(error, what) {
  if (error) throw new Error(`Supabase (${what}): ${error.message}`)
}

export const getProjectsByCategory = cache(async (category) => {
  if (!supabaseConfigured) return []
  const { data, error } = await createPublicClient()
    .from('portfolio_projects')
    .select(COLUMNS)
    .eq('category', category)
    .order('sort_order')
    .order('created_at')
  check(error, category)
  return data
})

export const getProjectBySlug = cache(async (slug) => {
  if (!supabaseConfigured) return null
  const { data, error } = await createPublicClient()
    .from('portfolio_projects')
    .select(COLUMNS)
    .eq('slug', slug)
    .maybeSingle()
  check(error, slug)
  return data
})

// Projetos que têm página própria (os "em breve" ficam fora do sitemap).
export async function getIndexableProjects() {
  if (!supabaseConfigured) return []
  const { data, error } = await createPublicClient()
    .from('portfolio_projects')
    .select('slug, updated_at, cover_url')
    .eq('coming_soon', false)
    .order('sort_order')
  check(error, 'sitemap')
  return data
}
