'use client'

import { useState } from 'react'
import { emailjsConfig, whatsappUrl } from '@/lib/site'
import Field from './ui/Field'
import { buttonClass } from './ui/Button'
import { Send } from './ui/Icons'

const messages = {
  name: { valueMissing: 'Digite seu nome.' },
  email: { valueMissing: 'Digite seu e-mail.', typeMismatch: 'Confira o e-mail: falta o @ ou o domínio.' },
  phone: { valueMissing: 'Digite seu telefone com DDD.', patternMismatch: 'Use só números, com DDD. Ex.: 11 91234-5678.' },
  message: { valueMissing: 'Escreva uma mensagem.' },
}

function errorFor(input) {
  const v = input.validity
  if (v.valid) return null
  const m = messages[input.name] ?? {}
  if (v.valueMissing) return m.valueMissing
  if (v.typeMismatch) return m.typeMismatch
  if (v.patternMismatch) return m.patternMismatch
  return input.validationMessage
}

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errors, setErrors] = useState({})

  // Depois do primeiro erro, revalida o campo enquanto a pessoa corrige.
  function revalidate(e) {
    if (!errors[e.target.name]) return
    setErrors((prev) => ({ ...prev, [e.target.name]: errorFor(e.target) }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const fields = Array.from(form.elements).filter((el) => el.name && el.willValidate)
    const found = Object.fromEntries(fields.map((el) => [el.name, errorFor(el)]))
    setErrors(found)
    const firstInvalid = fields.find((el) => found[el.name])
    if (firstInvalid) {
      firstInvalid.focus()
      return
    }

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
    } catch (err) {
      // A EmailJS devolve { status, text } com o motivo (ex.: template
      // inexistente, serviço desconectado, limite mensal).
      console.error('EmailJS:', err?.status, err?.text ?? err)
      setStatus('error')
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nome" type="text" autoComplete="name" placeholder="Seu nome…" required error={errors.name} onInput={revalidate} className="sm:col-span-2" />
        <Field id="email" label="E-mail" type="email" autoComplete="email" inputMode="email" spellCheck={false} placeholder="voce@email.com" required error={errors.email} onInput={revalidate} />
        <Field
          id="phone"
          label="Telefone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="11 91234-5678"
          pattern="[0-9 +\-\(\)]{10,}"
          required
          error={errors.phone}
          onInput={revalidate}
        />
      </div>
      <Field id="message" label="Mensagem" multiline placeholder="Conte sobre o seu projeto…" required error={errors.message} onInput={revalidate} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === 'sending'} className={buttonClass({ size: 'lg', className: 'w-full sm:w-auto' })}>
          <Send />
          {status === 'sending' ? 'Enviando…' : 'Enviar mensagem'}
        </button>
        <p role="status" aria-live="polite" className="text-sm font-semibold">
          {status === 'sent' && <span className="text-success">Mensagem enviada com sucesso!</span>}
          {status === 'error' && (
            <span className="text-danger">
              Ocorreu um erro ao enviar a mensagem. Tente novamente ou{' '}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
                chame no WhatsApp
              </a>
              .
            </span>
          )}
        </p>
      </div>
    </form>
  )
}
