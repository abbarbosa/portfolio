'use client'

export default function DeleteButton({ action, id, title }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(`Excluir "${title}"? Essa ação não pode ser desfeita.`)) e.preventDefault()
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="rounded-full border border-red-300 px-3 py-1 text-sm text-red-700 hover:bg-red-50">
        Excluir
      </button>
    </form>
  )
}
