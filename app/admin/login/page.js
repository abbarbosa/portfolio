import Image from 'next/image'
import LoginForm from './LoginForm'

export const metadata = { title: 'Entrar' }

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg">
        <Image src="/images/logo.png" alt="annabia.design" width={498} height={268} className="mx-auto h-20 w-auto" priority />
        <h1 className="mt-6 mb-4 text-center text-xl font-bold">Área de cadastro de projetos</h1>
        <LoginForm />
      </div>
    </main>
  )
}
