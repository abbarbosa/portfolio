import 'server-only'
import { redirect } from 'next/navigation'
import { createAuthClient } from './supabase/server'

// Garante que há alguém logado. Retorna também se essa pessoa é admin
// do portfólio (tabela portfolio_admins). A segurança de verdade está no RLS
// do Supabase: mesmo que esta checagem falhasse, o banco recusaria a escrita.
export async function requireUser() {
  const supabase = await createAuthClient()
  const { data } = await supabase.auth.getClaims()
  if (!data?.claims) redirect('/admin/login')

  const { data: isAdmin } = await supabase.rpc('portfolio_is_admin')
  return { supabase, email: data.claims.email, isAdmin: Boolean(isAdmin) }
}

export async function requireAdmin() {
  const ctx = await requireUser()
  if (!ctx.isAdmin) redirect('/admin')
  return ctx
}
