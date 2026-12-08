import BioHistory from '@/components/BioHistory'
import { HistoryCarousel } from '@/components/Carousels'
import ContactForm from '@/components/ContactForm'
import Hero from '@/components/Hero'
import Showcase from '@/components/Showcase'
import SocialIcons from '@/components/SocialIcons'
import Button from '@/components/ui/Button'
import { Chat, Check, FileText } from '@/components/ui/Icons'
import { Container, Eyebrow, Section, SectionHeader } from '@/components/ui/Layout'
import { getProjectsByCategory } from '@/lib/projects'
import { curriculoFileName, curriculoUrl, pageMetadata, pages, whatsappUrl, workSections } from '@/lib/site'

export const metadata = pageMetadata(pages.sobreMim)

const skillGroups = [
  {
    title: 'design',
    items: [
      ['aftereffects', 'After Effects'],
      ['illustrator', 'Illustrator'],
      ['premiere', 'Premiere'],
      ['photoshop', 'Photoshop'],
      ['figma', 'Figma'],
    ],
  },
  {
    title: 'desenvolvimento',
    items: [
      ['visualstudio', 'Visual Studio Code'],
      ['html', 'HTML'],
      ['css', 'CSS'],
      ['javascript', 'JavaScript'],
      ['react', 'React'],
      ['c', 'C#'],
      ['sql', 'SQL'],
    ],
  },
]

const history = [
  { src: '/images/historico/hackathon.webp', alt: 'Hackathon SENAI e DiggySys', caption: 'Hackathon SENAI e DiggySys' },
  { src: '/images/historico/adobe.webp', alt: 'Certificado Adobe Illustrator', caption: 'Certificação em Adobe Illustrator' },
  { src: '/images/historico/palestra.webp', alt: 'Palestra sobre empregabilidade', caption: 'Palestra sobre empregabilidade aplicada pela empresa Stefanini' },
  { src: '/images/historico/azure.webp', alt: 'Certificado Azure AI Fundamentals', caption: 'Certificação Azure AI Fundamentals' },
  { src: '/images/historico/apresentacao-voltair.webp', alt: 'Apresentação do aplicativo Voltair', caption: 'Apresentação do aplicativo Voltair' },
  {
    src: '/images/historico/grand-prix-equipe.webp',
    alt: 'Equipe do projeto Grand Prix Senai de Inovação',
    caption: 'Equipe do projeto Grand Prix Senai de Inovação',
    note: 'imagem aumentada com IA',
  },
  { src: '/images/historico/gdg.webp', alt: 'Grande grupo reunido no evento Google Developer Group', caption: 'Evento Google Development Group' },
  { src: '/images/historico/formatura.webp', alt: 'Formatura dos cursos técnicos', caption: 'Formatura dos cursos técnicos' },
]

// Versões do texto de apresentação, da mais recente para a mais antiga.
const bios = [
  {
    year: '2026',
    tag: 'agora',
    note: 'versão atual',
    text: (
      <p>
        Olá! Me chamo Anna Beatriz (mas pode me chamar de Annabia) e sou <strong>desenvolvedora e designer</strong>. Há quase
        dois anos atuo na área, transformando ideias em <strong>marcas, interfaces e sistemas</strong> que unem estética e
        funcionalidade. Hoje desenvolvo soluções na <strong>UPtoME</strong> e na <strong>Impactare</strong> e sigo cursando
        Ciência da Computação, sempre <strong>explorando as interseções</strong> entre design e tecnologia. Este site reúne os
        projetos que marcaram a minha trajetória. Obrigada pela visita!
      </p>
    ),
  },
  {
    year: '2024',
    note: 'texto original, de quando eu era estudante',
    text: (
      <p>
        Olá! Me chamo Anna Beatriz (mas pode me chamar de Annabia), uma <strong>estudante entusiasta</strong> de design,
        multimídia e desenvolvimento de sistemas. Minha jornada acadêmica é uma busca incessante por{' '}
        <strong>criatividade e inovação</strong>, <strong>explorando as interseções</strong> entre design e tecnologia. Este
        site é uma vitrine do meu trabalho e minha jornada como <strong>estudante e criadora</strong>. Obrigada por fazer
        parte dela.
      </p>
    ),
  },
]

const disciplines = ['identidade visual', 'social media', 'web e mobile', 'motion', 'fotografia']
const pad = (n) => String(n).padStart(2, '0')

// Destaques de uma seção, na ordem definida em lib/site.js. Se algum slug
// sumir do /admin, completa com os primeiros projetos publicados.
function pickFeatured(projects, slugs) {
  const published = projects.filter((p) => !p.coming_soon)
  const chosen = slugs.map((slug) => published.find((p) => p.slug === slug)).filter(Boolean)
  const rest = published.filter((p) => !chosen.includes(p))
  return [...chosen, ...rest].slice(0, Math.max(slugs.length, 3))
}

function WorkSection({ section, index, projects }) {
  const titleId = `${section.id}-titulo`
  return (
    <Section id={section.id} aria-labelledby={titleId}>
      <Container>
        <div className="mb-10 grid grid-cols-1 gap-8 md:mb-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
          <div className="flex flex-col items-start gap-5">
            <p className="flex items-center gap-3 font-mono text-sm text-accent">
              <span className="tabular-nums">{pad(index + 1)}</span>
              <span aria-hidden="true" className="h-px w-10 bg-accent/60" />
              <span className="text-ink-muted">{pad(workSections.length)}</span>
            </p>
            <h2 id={titleId} className="text-title max-w-full break-words max-[359px]:text-[2.125rem]">
              {section.title}
            </h2>
            <p className="max-w-[58ch] text-lead text-ink-muted">{section.intro}</p>
          </div>
          <div className="glass rounded-card p-5 sm:p-6">
            <h3 className="mb-4 flex items-center justify-between text-sm font-bold text-ink-muted">
              o que eu entrego
              <span className="font-mono text-xs tabular-nums">{pad(section.deliverables.length)}</span>
            </h3>
            <ul className="flex flex-col divide-y divide-line">
              {section.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-3 py-2.5 text-[0.9375rem] font-semibold">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-14 md:mb-16">
          <h3 className="mb-4 text-sm font-bold text-ink-muted">como eu trabalho</h3>
          <ol className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden="true" className="absolute top-9 right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-r from-accent/0 via-accent/60 to-accent/0 lg:block" />
            {section.process.map((step, i) => (
              <li key={step.title} className="glass relative flex flex-col gap-2 rounded-3xl p-5 lg:items-center lg:text-center">
                <span className="mb-2 inline-flex size-8 items-center justify-center rounded-full border border-accent/50 bg-bg font-mono text-xs font-bold text-accent shadow-[0_0_18px_rgb(120_119_223/0.35)]">
                  {pad(i + 1)}
                </span>
                <span className="font-bold">{step.title}</span>
                <span className="text-sm text-ink-muted">{step.text}</span>
              </li>
            ))}
          </ol>
        </div>

        <Showcase sectionId={section.id} view={section.view} projects={projects} />
      </Container>
    </Section>
  )
}

export default async function SobreMim() {
  const byCategory = await Promise.all(workSections.map((s) => getProjectsByCategory(s.category)))
  const featured = Object.fromEntries(workSections.map((s, i) => [s.id, pickFeatured(byCategory[i], s.featured)]))
  const totals = byCategory.map((projects) => projects.filter((p) => !p.coming_soon).length)
  const total = totals.reduce((a, b) => a + b, 0)

  return (
    <>
      <Hero featured={featured} total={total} />

      <Section id="sobre" aria-labelledby="sobre-titulo" className="pt-8 md:pt-12">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="flex flex-col items-start gap-6">
              <Eyebrow>sobre mim</Eyebrow>
              <h2 id="sobre-titulo" className="text-heading">
                design e tecnologia, <span className="text-accent">no mesmo lugar</span>
              </h2>
              <BioHistory versions={bios} />
              <ul aria-label="Áreas" className="flex flex-wrap gap-2">
                {disciplines.map((d) => (
                  <li key={d} className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink-muted">
                    {d}
                  </li>
                ))}
              </ul>
              <Button href={curriculoUrl} download={curriculoFileName} variant="outline">
                <FileText />
                currículo
              </Button>
            </div>

            <div className="flex flex-col gap-4 lg:pt-14">
              <nav aria-label="Áreas de atuação" className="glass rounded-card p-2">
                <ul className="flex flex-col">
                  {workSections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="group flex min-h-14 items-center gap-4 rounded-2xl px-4 transition-colors hover:bg-white/6"
                      >
                        <span className="font-mono text-xs text-accent tabular-nums">{pad(i + 1)}</span>
                        <span className="min-w-0 flex-1 font-bold">{s.title}</span>
                        <span className="shrink-0 rounded-full border border-line px-2.5 py-0.5 text-xs font-bold text-ink-muted tabular-nums">
                          {totals[i]}
                          <span className="sr-only"> {totals[i] === 1 ? 'projeto' : 'projetos'}</span>
                        </span>
                        <span aria-hidden="true" className="text-ink-muted transition-[translate,color] group-hover:translate-x-0.5 group-hover:text-accent">
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </Container>
      </Section>

      {workSections.map((section, i) => (
        <WorkSection key={section.id} section={section} index={i} projects={featured[section.id]} />
      ))}

      <Section aria-labelledby="ferramentas">
        <Container>
          <SectionHeader id="ferramentas" align="center" eyebrow="stack" title="minhas tecnologias e ferramentas" />
          <div className="grid gap-4 lg:grid-cols-[5fr_7fr]">
            {skillGroups.map((group) => (
              <div key={group.title} className="glass rounded-card p-4 sm:p-6">
                <h3 className="mb-4 flex items-center justify-between text-sm font-bold text-ink-muted">
                  {group.title}
                  <span className="tabular-nums">{String(group.items.length).padStart(2, '0')}</span>
                </h3>
                <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))]">
                  {group.items.map(([file, name]) => (
                    <li
                      key={file}
                      className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface px-2 py-4 text-center transition-colors hover:border-accent/50 hover:bg-surface-raised"
                    >
                      <img src={`/images/habilidades/${file}.svg`} alt="" width={44} height={44} className="h-11 w-auto" loading="lazy" />
                      <span className="text-xs leading-tight font-bold">{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="historico">
        <Container>
          <SectionHeader
            id="historico"
            eyebrow="trajetória"
            title="histórico"
            description="Eventos, certificações e apresentações da minha formação."
          />
          <HistoryCarousel items={history} />
        </Container>
      </Section>

      <Section aria-labelledby="contato-titulo" id="contato" className="pb-0 md:pb-0">
        <Container className="relative">
          <div aria-hidden="true" className="absolute -top-10 left-1/4 -z-10 h-64 w-1/2 rounded-full bg-accent/25 blur-[100px]" />
          <div className="grid gap-10 glass rounded-card p-5 sm:p-8 md:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="flex flex-col items-start gap-6">
              <Eyebrow>vamos conversar</Eyebrow>
              <h2 id="contato-titulo" className="text-heading">
                contato
              </h2>
              <p className="text-lead text-ink-muted">
                Conte um pouco sobre o seu projeto. Respondo pelo e-mail ou, se preferir, chame direto no WhatsApp.
              </p>
              <div>
                <Button href={whatsappUrl} variant="secondary" size="lg">
                  <Chat />
                  chamar no WhatsApp
                </Button>
              </div>
              <SocialIcons className="-ml-2 lg:mt-auto" />
            </div>
            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  )
}
