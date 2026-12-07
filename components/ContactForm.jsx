'use client'

import { useState } from 'react'
import { emailjsConfig } from '@/lib/site'

const inputClass = 'w-full rounded-[30px] border border-gray-300 bg-white px-5 py-2 text-sm md:text-base'

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      // Carrega o EmailJS só quando alguém envia (deixa a página mais leve).
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          message: data.get('message'),
        },
        { publicKey: emailjsConfig.publicKey },
      )
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="mx-auto mt-10 max-w-lg p-4">
      <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="name">Nome</label>
        <input id="name" name="name" type="text" autoComplete="name" placeholder="Digite seu nome" required className={inputClass} />

        <label className="sr-only" htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="Digite seu melhor e-mail" required className={inputClass} />

        <label className="sr-only" htmlFor="phone">Telefone</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Digite seu telefone com DDD" required className={inputClass} />

        <label className="sr-only" htmlFor="message">Mensagem</label>
        <textarea id="message" name="message" placeholder="Digite sua mensagem..." required className={`${inputClass} h-40 rounded-[30px]`} />

        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-[50px] bg-primary-purple p-2 text-sm text-white transition-colors hover:bg-primary-purple-dark disabled:opacity-60 md:text-base"
        >
          {status === 'sending' ? 'Enviando…' : 'Enviar'}
        </button>

        <p role="status" className="min-h-6 text-center">
          {status === 'sent' && <span className="text-complementary-white">Mensagem enviada com sucesso!</span>}
          {status === 'error' && <span className="text-red-300">Ocorreu um erro ao enviar a mensagem, tente novamente.</span>}
        </p>
      </form>
    </div>
  )
}
