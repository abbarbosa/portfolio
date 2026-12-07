import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export const supabaseConfigured = Boolean(url && key)

// Tag de cache das consultas públicas. O /admin chama updateTag(PROJECTS_TAG)
// ao salvar, e o site passa a mostrar o projeto novo na hora.
export const PROJECTS_TAG = 'portfolio-projects'

// Cliente para as páginas públicas: sem cookies (anônimo), com as respostas
// guardadas no cache do Next por 1 hora. Assim as páginas são geradas no
// servidor e servidas prontas, sem consultar o banco a cada visita.
export function createPublicClient() {
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: {
      fetch: (input, init) =>
        fetch(input, { ...init, cache: 'force-cache', next: { revalidate: 3600, tags: [PROJECTS_TAG] } }),
    },
  })
}

// Cliente com a sessão da usuária logada (cookies), para o /admin.
export async function createAuthClient() {
  const cookieStore = await cookies()
  return createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        } catch {
          // Chamado de um Server Component: o proxy.js já renova a sessão.
        }
      },
    },
  })
}
