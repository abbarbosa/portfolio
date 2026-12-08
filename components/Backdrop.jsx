// Fundo ambiente do site: auras roxas/azuis, grade técnica e um grão leve.
// Fica fixo atrás de tudo e não recebe cliques.
//
// Desempenho: as auras são gradientes radiais (sem filter: blur, que no
// celular obriga a GPU a refazer o desfoque a cada quadro) e só se movem em
// telas grandes. O grão não usa mix-blend-mode e some no celular.
const noise =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")"

const aura = 'absolute rounded-full will-change-transform lg:motion-safe:animate-drift'

export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="absolute inset-0 bg-grid" />
      <div
        className={`${aura} -top-[25vmax] -left-[20vmax] size-[65vmax]`}
        style={{ background: 'radial-gradient(closest-side, rgb(120 119 223 / 0.3), transparent)' }}
      />
      <div
        className={`${aura} top-[25%] -right-[25vmax] size-[60vmax] [animation-delay:-9s]`}
        style={{ background: 'radial-gradient(closest-side, rgb(71 70 137 / 0.45), transparent)' }}
      />
      <div
        className={`${aura} -bottom-[30vmax] left-[5%] size-[65vmax] [animation-delay:-17s]`}
        style={{ background: 'radial-gradient(closest-side, var(--color-primary-blue), transparent)', opacity: 0.8 }}
      />
      <div className="absolute inset-0 hidden opacity-[0.035] lg:block" style={{ backgroundImage: noise }} />
    </div>
  )
}
