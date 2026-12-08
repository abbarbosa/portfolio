// Fundo ambiente do site: auras roxas/azuis desfocadas, grade técnica e um
// grão leve. Fica fixo atrás de tudo e não recebe cliques.
const noise =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")"

export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute -top-[20vmax] -left-[15vmax] size-[55vmax] animate-drift rounded-full bg-accent/30 blur-[120px]" />
      <div className="absolute top-[30%] -right-[20vmax] size-[50vmax] animate-drift rounded-full bg-accent-strong/40 blur-[130px] [animation-delay:-9s]" />
      <div className="absolute -bottom-[25vmax] left-[10%] size-[55vmax] animate-drift rounded-full bg-primary-blue/80 blur-[120px] [animation-delay:-17s]" />
      <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: noise }} />
    </div>
  )
}
