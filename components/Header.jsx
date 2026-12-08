'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navItems } from '@/lib/site'
import { cn } from '@/lib/cn'
import Modal from './Modal'
import SocialIcons from './SocialIcons'
import Button from './ui/Button'
import { ArrowUpRight, Chat, Menu } from './ui/Icons'

const pad = (n) => String(n).padStart(2, '0')

// Header em três peças flutuantes: logo, menu em pílula com um marcador que
// desliza até a seção ativa (ou o item sob o mouse) e o botão de contato.
// Uma linha roxa mostra quanto da página já foi lida.
export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [marker, setMarker] = useState(null)
  const rootRef = useRef(null)
  const navRef = useRef(null)
  const linkRefs = useRef({})

  useEffect(() => setOpen(false), [pathname])

  // Seção que está no meio da tela.
  useEffect(() => {
    const targets = navItems.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (!targets.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    targets.forEach((t) => observer.observe(t))
    // No topo (hero) nenhuma seção do menu está ativa.
    const onTop = () => window.scrollY < window.innerHeight * 0.4 && setActive(null)
    window.addEventListener('scroll', onTop, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onTop)
    }
  }, [pathname])

  // Progresso de leitura numa variável CSS (sem re-render a cada rolagem).
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0
      rootRef.current?.style.setProperty('--progress', progress.toFixed(4))
      setScrolled(window.scrollY > 8)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Marcador deslizante: segue o item sob o mouse, senão a seção ativa.
  const target = hovered ?? (pathname === '/sobre-mim' ? active : null)
  const measure = useCallback(() => {
    const el = target && linkRefs.current[target]
    if (!el || !navRef.current) return setMarker((m) => (m ? { ...m, visible: false } : null))
    setMarker({ left: el.offsetLeft, width: el.offsetWidth, visible: true })
  }, [target])

  useLayoutEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  // Links do menu do celular: fecha o menu e só então rola até a seção
  // (com o diálogo aberto a rolagem da página fica travada).
  const goTo = (href) => (e) => {
    const id = href.split('#')[1]
    if (pathname !== '/sobre-mim' || !id) return setOpen(false)
    e.preventDefault()
    // Fecha o menu na hora; o evento "close" do diálogo atualiza o estado.
    const dialog = e.currentTarget.closest('dialog')
    if (dialog?.open) dialog.close()
    else setOpen(false)
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.pushState(null, '', href)
    }, 60)
  }

  const isActive = (item) => pathname === '/sobre-mim' && active === item.id
  const activeIndex = navItems.findIndex((item) => isActive(item))
  const current = activeIndex >= 0 ? navItems[activeIndex] : null

  return (
    <header ref={rootRef} className="sticky top-0 z-40 px-3 pt-3 sm:px-4 [--progress:0]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
        {/* Logo */}
        <Link
          href="/sobre-mim"
          aria-label="annabia.design — página inicial"
          className={cn(
            'group glass-strong relative flex h-14 shrink-0 items-center rounded-full px-4 transition-[box-shadow,border-color] duration-300 hover:border-accent/50 sm:px-5 lg:h-15',
            scrolled && 'shadow-glow',
          )}
        >
          <Image src="/images/logo.png" alt="" width={498} height={268} priority className="h-8 w-auto transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-105 md:h-9" />
        </Link>

        {/* Menu (desktop) */}
        <nav
          ref={navRef}
          aria-label="Principal"
          onMouseLeave={() => setHovered(null)}
          className={cn(
            'glass-strong relative hidden h-15 items-center rounded-full p-1.5 transition-shadow duration-300 lg:flex',
            scrolled && 'shadow-glow',
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 bottom-1.5 rounded-full border border-accent/40 bg-accent/15 shadow-[0_0_24px_-4px_rgb(120_119_223/0.6)] transition-[left,width,opacity] duration-500 ease-[var(--ease-out-soft)]"
            style={{ left: marker?.left ?? 0, width: marker?.width ?? 0, opacity: marker?.visible ? 1 : 0 }}
          />
          <ul className="relative flex items-center">
            {navItems.map((item, i) => (
              <li key={item.id}>
                <Link
                  ref={(el) => (linkRefs.current[item.id] = el)}
                  href={item.href}
                  onMouseEnter={() => setHovered(item.id)}
                  onFocus={() => setHovered(item.id)}
                  onBlur={() => setHovered(null)}
                  aria-current={isActive(item) ? 'location' : undefined}
                  className="group/link inline-flex h-12 items-center gap-1.5 rounded-full px-3 text-[0.9375rem] xl:px-4 font-semibold text-ink-muted transition-colors hover:text-ink focus-visible:outline-offset-0 aria-[current=location]:text-ink"
                >
                  <span className="font-mono text-[0.625rem] text-accent/70 transition-colors group-aria-[current=location]/link:text-accent xl:text-[0.6875rem]">
                    {pad(i + 1)}
                  </span>
                  {item.nav}
                </Link>
              </li>
            ))}
          </ul>
          {/* Progresso de leitura */}
          <span aria-hidden="true" className="absolute inset-x-7 bottom-0 h-px overflow-hidden rounded-full bg-white/5">
            <span style={{ transform: 'scaleX(var(--progress))' }} className="block h-full origin-left bg-gradient-to-r from-accent/0 via-accent to-accent" />
          </span>
        </nav>

        {/* Ações */}
        <div className={cn('glass-strong flex h-14 items-center gap-1 rounded-full p-1.5 transition-shadow duration-300 lg:h-15', scrolled && 'shadow-glow')}>
          {/* Seção atual (celular e tablet) */}
          <span aria-hidden="true" className="hidden items-center gap-2 px-3 text-sm font-semibold text-ink-muted min-[360px]:flex lg:hidden">
            <span className="font-mono text-xs text-accent">{current ? pad(activeIndex + 1) : '00'}</span>
            <span className="max-w-[9rem] truncate">{current ? current.nav : 'início'}</span>
          </span>
          <span className="hidden sm:block">
            <Button href="/sobre-mim#contato" size="md" className="h-11 lg:h-12">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inset-0 animate-ping rounded-full bg-on-accent/50" />
                <span className="relative size-2 rounded-full bg-on-accent" />
              </span>
              contato
            </Button>
          </span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative inline-flex size-11 items-center justify-center rounded-full bg-white/6 transition-colors hover:bg-white/12 lg:hidden"
            aria-label="Abrir menu"
            aria-expanded={open}
            aria-haspopup="dialog"
          >
            {/* Anel de progresso de leitura */}
            <svg aria-hidden="true" viewBox="0 0 44 44" className="absolute inset-0 size-full -rotate-90">
              <circle cx="22" cy="22" r="20.5" fill="none" stroke="rgb(235 230 224 / 0.08)" strokeWidth="1.5" />
              <circle
                cx="22"
                cy="22"
                r="20.5"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1"
                style={{ strokeDashoffset: 'calc(1 - var(--progress))' }}
              />
            </svg>
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label="Menu" variant="sheet">
        <div className="flex h-full flex-col gap-8 px-5 pt-20 pb-8">
          <p className="flex items-center gap-2 px-3 font-mono text-xs text-ink-muted">
            <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgb(120_119_223/0.7)]" aria-hidden="true" />
            navegue pela página
          </p>
          <nav aria-label="Principal">
            <ul className="flex flex-col gap-1">
              {navItems.map((item, i) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={goTo(item.href)}
                    aria-current={isActive(item) ? 'location' : undefined}
                    className="group flex min-h-14 items-center gap-4 rounded-2xl border border-transparent px-3 transition-colors hover:border-line hover:bg-white/5 aria-[current=location]:border-accent/40 aria-[current=location]:bg-accent/15"
                  >
                    <span className="font-mono text-xs text-accent">{pad(i + 1)}</span>
                    <span className="flex-1 text-xl font-bold">{item.nav}</span>
                    <ArrowUpRight className="size-4 text-ink-muted transition-[translate,color] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex flex-col gap-6">
            <div className="glass flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold text-ink-muted shadow-none">
              <span className="size-2 animate-pulse-dot rounded-full bg-success" aria-hidden="true" />
              disponível para novos projetos
            </div>
            <Button href="/sobre-mim#contato" size="lg" onClick={goTo('/sobre-mim#contato')}>
              <Chat />
              entrar em contato
            </Button>
            <SocialIcons />
          </div>
        </div>
      </Modal>
    </header>
  )
}
