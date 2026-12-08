'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/cn'
import { Close } from './ui/Icons'

// Diálogo acessível com <dialog>: fecha com Esc, clique no fundo ou no ×,
// prende o foco e devolve o foco ao elemento que o abriu.
// variant "center" (projetos) ou "sheet" (menu do celular, entra pela direita).
export default function Modal({ open, onClose, label, variant = 'center', children }) {
  const ref = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      // O <dialog> foca sozinho o primeiro botão (o ×), que aparecia com o
      // anel roxo de foco. O foco vai para o próprio diálogo: o leitor de
      // tela anuncia o título e o Tab continua chegando ao ×.
      dialog.focus()
    }
    if (!open && dialog.open) dialog.close()
    // Trava a rolagem da página por trás enquanto o diálogo está aberto.
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  // Quando o <dialog> fecha (×, fundo, Esc ou links do menu), a tela é
  // pintada já sem ele e só depois o React atualiza a página (destravar a
  // rolagem e desmontar imagens e vídeos), para o fechamento parecer
  // imediato também no celular.
  const handleClose = () => {
    requestAnimationFrame(() => setTimeout(() => onCloseRef.current(), 0))
  }

  const close = () => {
    const dialog = ref.current
    if (dialog?.open) dialog.close()
    else onCloseRef.current()
  }

  const sheet = variant === 'sheet'

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-label={label}
      onClose={handleClose}
      onClick={(e) => e.target === e.currentTarget && close()}
      className={cn(
        'glass-strong overscroll-contain p-0 text-ink focus:outline-none',
        sheet
          ? 'mt-0 mr-0 mb-0 ml-auto h-dvh max-h-none w-[min(22rem,88vw)] rounded-l-card open:animate-[sheet-in_0.35s_var(--ease-out-soft)]'
          : 'm-auto max-h-[min(90dvh,60rem)] w-[calc(100%-1.5rem)] max-w-3xl rounded-card open:animate-[dialog-in_0.3s_var(--ease-out-soft)]',
      )}
    >
      <div className={cn('relative flex flex-col', sheet ? 'h-full' : 'max-h-[min(90dvh,60rem)]')}>
        <div className="pointer-events-none sticky top-0 z-10 flex justify-end p-3">
          <button
            type="button"
            onClick={close}
            aria-label="Fechar"
            className="pointer-events-auto inline-flex size-11 touch-manipulation items-center justify-center rounded-full glass-strong transition-colors hover:border-accent"
          >
            <Close />
          </button>
        </div>
        <div className={cn('-mt-17 overflow-y-auto overscroll-contain', sheet && 'flex-1')}>{open && children}</div>
      </div>
    </dialog>
  )
}
