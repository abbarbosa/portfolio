import EmptyState from './ui/EmptyState'

export default function ComingSoon({ title }) {
  return (
    <div className="p-5 sm:p-8">
      {title && <h2 className="pr-12 text-heading">{title}</h2>}
      <EmptyState image="/images/em-breve.webp" title="Opss!" description="a página ainda não está pronta" />
    </div>
  )
}
