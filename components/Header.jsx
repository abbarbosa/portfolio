'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navPages } from '@/lib/site'

function MenuIcon({ open }) {
  return (
    <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  )
}

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Fecha o menu ao trocar de página e com a tecla Esc.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (path) => pathname === path || pathname.startsWith(`${path}/`)

  const links = (className, onClick) =>
    navPages.map((page) => (
      <Link
        key={page.path}
        href={page.path}
        onClick={onClick}
        aria-current={isActive(page.path) ? 'page' : undefined}
        className={`${className} hover:font-bold aria-[current=page]:font-bold`}
      >
        {page.nav}
      </Link>
    ))

  return (
    <header className="flex items-center justify-between rounded-lg bg-complementary-white p-4 shadow-lg">
      <Link href="/sobre-mim" className="flex items-center justify-center" aria-label="annabia.design — página inicial">
        <Image src="/images/logo.png" alt="annabia.design" width={498} height={268} priority className="ml-[20%] h-[80px] w-auto md:h-[100px]" />
      </Link>

      <nav aria-label="Principal" className="hidden gap-4 text-[20px] md:flex">
        {links('mr-4')}
      </nav>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="md:hidden"
        aria-label="Abrir menu"
        aria-expanded={open}
        aria-controls="menu-mobile"
      >
        <MenuIcon />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden" id="menu-mobile">
          <div className="fixed inset-0 bg-black/50" onClick={() => setOpen(false)} aria-hidden="true" />
          <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed top-0 right-0 h-full w-[75%] max-w-[300px] bg-white p-6 shadow-lg">
            <button type="button" onClick={() => setOpen(false)} className="absolute top-4 right-4" aria-label="Fechar menu">
              <MenuIcon open />
            </button>
            <nav aria-label="Principal" className="mt-10 flex flex-col gap-4 text-center text-[18px]">
              {links('', () => setOpen(false))}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
