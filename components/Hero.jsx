import Link from 'next/link'
import { cn } from '@/lib/cn'
import ProjectImage from './ProjectImage'
import Button from './ui/Button'
import { ArrowUpRight, Heart, Play } from './ui/Icons'

// Linhas que ligam os cards ao título (só no desktop). O viewBox estica com
// a seção; "non-scaling-stroke" mantém o traço fino.
const lines = [
  'M262 188 C 340 188, 330 300, 420 300',
  'M938 170 C 860 170, 870 300, 780 300',
  'M270 548 C 350 548, 340 430, 420 430',
  'M930 560 C 850 560, 860 430, 780 430',
]

function Connectors() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 720"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 -z-10 hidden size-full lg:block"
    >
      {lines.map((d) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgb(235 230 224 / 0.12)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path
            d={d}
            fill="none"
            stroke="rgb(120 119 223 / 0.85)"
            strokeWidth="1.25"
            strokeDasharray="2 14"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="animate-dash"
          />
        </g>
      ))}
    </svg>
  )
}

// Card flutuante: leva para a seção correspondente.
function FloatCard({ href, index, label, className, delay, children }) {
  return (
    <Link
      href={href}
      style={{ animationDelay: delay }}
      className={cn(
        'group glass card-glow flex flex-col gap-3 rounded-3xl p-3 transition-[translate,box-shadow,border-color] duration-300 hover:border-accent/50 hover:shadow-lift lg:absolute lg:w-56 lg:animate-float lg:hover:[animation-play-state:paused]',
        className,
      )}
    >
      {children}
      <span className="flex items-center justify-between gap-2 px-1 pb-0.5">
        <span className="min-w-0">
          <span className="block font-mono text-[0.6875rem] text-accent">{index}</span>
          <span className="block truncate text-sm font-bold">{label}</span>
        </span>
        <ArrowUpRight className="size-4 shrink-0 text-ink-muted transition-colors group-hover:text-accent" />
      </span>
    </Link>
  )
}

export default function Hero({ featured, total }) {
  const brands = featured['identidade-visual'] ?? []
  const social = featured['social-media']?.[0]
  const dev = featured.desenvolvimento?.[0]
  const extra = featured.extras?.find((p) => p.videos?.length) ?? featured.extras?.[0]

  return (
    <section aria-labelledby="inicio" className="relative">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[52rem]" />
      <div className="relative isolate mx-auto w-full max-w-7xl px-4 pt-14 pb-16 sm:px-6 md:pt-20 lg:min-h-[45rem] lg:px-8 lg:pt-24 lg:pb-24">
        <Connectors />

        <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
          <div aria-hidden="true" className="absolute top-10 left-1/2 -z-10 h-56 w-[min(36rem,90vw)] -translate-x-1/2 rounded-full bg-accent/30 blur-[90px]" />
          <span className="glass mb-8 inline-flex h-9 animate-rise items-center gap-2.5 rounded-full px-4 text-sm font-semibold text-ink-muted shadow-none">
            <span className="size-2 animate-pulse-dot rounded-full bg-success" aria-hidden="true" />
            disponível para novos projetos
          </span>
          <h1 id="inicio" className="text-display">
            <span className="block animate-rise text-[0.34em] font-semibold tracking-[-0.02em] text-ink-muted [animation-delay:80ms]">
              prazer, eu sou a
            </span>
            <span className="block animate-rise text-accent [text-shadow:0_0_60px_rgb(120_119_223/0.45)] [animation-delay:160ms]">
              annabia
            </span>
          </h1>
          <p className="mt-6 max-w-[46ch] animate-rise text-lead text-ink-muted [animation-delay:260ms]">
            Designer e desenvolvedora. Crio marcas, conteúdos e interfaces que unem estética e tecnologia,{' '}
            <strong className="text-ink">da identidade visual ao código</strong>.
          </p>
          <div className="mt-9 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:360ms]">
            <Button href="#identidade-visual" size="lg">
              ver projetos
              <ArrowUpRight />
            </Button>
          </div>
          {total > 0 && (
            <p className="mt-6 animate-rise text-sm text-ink-muted [animation-delay:440ms]">
              <strong className="text-ink tabular-nums">{total}</strong> projetos publicados em 4 áreas
            </p>
          )}
        </div>

        <div className="mt-14 grid animate-rise grid-cols-1 gap-3 [animation-delay:520ms] min-[440px]:grid-cols-2 lg:contents">
          <FloatCard href="#identidade-visual" index="01" label="identidade visual" className="lg:top-[17%] lg:left-6 xl:left-10" delay="0s">
            <span className="grid grid-cols-3 gap-1.5" aria-hidden="true">
              {brands.slice(0, 3).map((p) => (
                <span key={p.id} className="relative aspect-square overflow-hidden rounded-xl bg-surface-raised">
                  <ProjectImage src={p.cover_url} alt="" fill sizes="64px" className="object-cover" />
                </span>
              ))}
            </span>
          </FloatCard>

          <FloatCard href="#social-media" index="02" label="social media" className="lg:top-[12%] lg:right-6 xl:right-10" delay="-2s">
            {social && (
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-surface-raised" aria-hidden="true">
                <ProjectImage src={social.gallery?.[0] ?? social.cover_url} alt="" fill sizes="220px" className="object-cover" />
                <span className="glass-strong absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.6875rem] font-bold">
                  <Heart className="size-3 fill-accent text-accent" />
                  posts e carrosséis
                </span>
              </span>
            )}
          </FloatCard>

          <FloatCard href="#desenvolvimento" index="03" label="desenvolvimento" className="lg:bottom-[14%] lg:left-10 xl:left-16" delay="-4s">
            <span aria-hidden="true" className="block overflow-hidden rounded-2xl border border-line bg-black/40 p-3 font-mono text-[0.6875rem] leading-relaxed">
              <span className="block text-ink-muted">
                <span className="text-accent">const</span> app = <span className="text-success">&apos;{dev?.title?.split(':')[0] ?? 'app'}&apos;</span>
              </span>
              <span className="block truncate text-ink-muted">
                stack: [<span className="text-success">&apos;React&apos;</span>, <span className="text-success">&apos;C#&apos;</span>]
              </span>
              <span className="block text-ink-muted">
                deploy(app)<span className="animate-pulse text-accent">▍</span>
              </span>
            </span>
          </FloatCard>

          <FloatCard href="#extras" index="04" label="motion, foto e vídeo" className="lg:right-10 lg:bottom-[12%] xl:right-16" delay="-1s">
            {extra && (
              <span className="block" aria-hidden="true">
                <span className="relative block aspect-video overflow-hidden rounded-2xl bg-surface-raised">
                  <ProjectImage src={extra.cover_url} alt="" fill sizes="220px" className="object-cover" />
                  <span className="absolute inset-0 m-auto inline-flex size-9 items-center justify-center rounded-full bg-accent text-on-accent shadow-glow">
                    <Play className="size-4 translate-x-px" />
                  </span>
                </span>
                <span className="mt-2 block h-1 overflow-hidden rounded-full bg-white/10">
                  <span className="block h-full w-2/5 rounded-full bg-accent" />
                </span>
              </span>
            )}
          </FloatCard>
        </div>
      </div>
    </section>
  )
}
