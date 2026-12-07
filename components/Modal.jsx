'use client'

import { useEffect, useRef } from 'react'

// Modal acessível com <dialog>: fecha com Esc, clique no fundo ou no ×,
// prende o foco e devolve o foco ao card que o abriu.
export default function Modal({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-md bg-white p-0 shadow-md backdrop:bg-black/50 sm:w-4/5 md:w-3/4 lg:w-2/3"
    >
      <div className="relative p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-2 right-3 text-3xl leading-none text-gray-500 hover:text-gray-700"
        >
          &times;
        </button>
        <div className="max-h-[80vh] overflow-y-auto">{open && children}</div>
      </div>
    </dialog>
  )
}
