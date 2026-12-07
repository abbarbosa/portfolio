import { createBrowserClient } from '@supabase/ssr'

// Usado só no /admin, para enviar imagens direto ao Supabase Storage
// (o arquivo não passa pelo servidor da Vercel, então não há limite de 4,5 MB).
let client

export function getBrowserClient() {
  client ??= createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  )
  return client
}
