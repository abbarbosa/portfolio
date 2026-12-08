'use client'

import { useEffect } from 'react'

// Links para seções da mesma página (/#contato, #sobre...) rolam até a seção
// sem pôr o #seção na URL: o endereço fica sempre limpo (só /).
// Quem chega com um # no endereço (links antigos) vai até a seção e o # some.
export default function HashLinks() {
  useEffect(() => {
    const clean = () => window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)

    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1))
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' })
        clean()
      }, 120)
    }

    // Fase de captura: roda antes do <Link> do Next, que poria o # na URL.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest?.('a[href*="#"]')
      // Links do menu do celular são tratados pelo próprio menu.
      if (!a || a.target === '_blank' || a.hasAttribute('download') || a.closest('dialog')) return
      if (a.origin !== window.location.origin || a.pathname !== window.location.pathname) return
      const el = document.getElementById(decodeURIComponent(a.hash.slice(1)))
      if (!el) return
      e.preventDefault()
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // "Pular para o conteúdo": o foco vai junto para o <main>.
      if (el.hasAttribute('tabindex')) el.focus({ preventScroll: true })
      if (window.location.hash) clean()
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
