'use client'

import { useActionState } from 'react'
import { signIn } from '../actions'

const input = 'w-full rounded-lg border border-gray-300 px-3 py-2'

export default function LoginForm() {
  const [state, action, pending] = useActionState(signIn, null)

  return (
    <form action={action} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm font-semibold">
        E-mail
        <input name="email" type="email" autoComplete="email" required className={input} />
      </label>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Senha
        <input name="password" type="password" autoComplete="current-password" required className={input} />
      </label>
      {state?.error && (
        <p role="alert" className="text-sm text-red-700">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="mt-2 rounded-full bg-primary-purple py-2 font-bold text-white hover:bg-primary-purple-dark disabled:opacity-60">
        {pending ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  )
}
