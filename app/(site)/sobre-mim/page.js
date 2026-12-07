import { HistoryCarousel } from '@/components/Carousels'
import ContactForm from '@/components/ContactForm'
import { curriculoUrl, pageMetadata, pages } from '@/lib/site'

export const metadata = pageMetadata(pages.sobreMim)

const skills = [
  ['aftereffects', 'After Effects'],
  ['illustrator', 'Illustrator'],
  ['premiere', 'Premiere'],
  ['photoshop', 'Photoshop'],
  ['figma', 'Figma'],
  ['visualstudio', 'Visual Studio Code'],
  ['html', 'HTML'],
  ['css', 'CSS'],
  ['javascript', 'JavaScript'],
  ['react', 'React'],
  ['c', 'C#'],
  ['sql', 'SQL'],
]

const history = [
  { src: '/images/historico/hackathon.webp', alt: 'Hackathon SENAI e DiggySys', caption: 'Hackathon SENAI e DiggySys' },
  { src: '/images/historico/adobe.webp', alt: 'Certificado Adobe Illustrator', caption: 'Certificação em Adobe Illustrator' },
  { src: '/images/historico/palestra.webp', alt: 'Palestra sobre empregabilidade', caption: 'Palestra sobre empregabilidade aplicada pela empresa Stefanini' },
  { src: '/images/historico/azure.webp', alt: 'Certificado Azure AI Fundamentals', caption: 'Certificação Azure AI Fundamentals' },
  { src: '/images/historico/apresentacao-voltair.webp', alt: 'Apresentação do aplicativo Voltair', caption: 'Apresentação do aplicativo Voltair' },
  {
    src: '/images/historico/grand-prix.webp',
    alt: 'Equipe do projeto Grand Prix Senai de Inovação',
    caption: 'Equipe do projeto Grand Prix Senai de Inovação',
    note: 'imagem aumentada com IA',
  },
  { src: '/images/historico/gdg.webp', alt: 'Grande grupo reunido no evento Google Developer Group', caption: 'Evento Google Development Group' },
  { src: '/images/historico/formatura.webp', alt: 'Formatura dos cursos técnicos', caption: 'Formatura dos cursos técnicos' },
]

export default function SobreMim() {
  return (
    <>
      <section className="mt-10 px-4 text-center">
        <h1 className="text-[36px] leading-none text-white">
          prazer, <br />
          <strong className="text-white">annabia</strong>
        </h1>
        <p className="mx-auto mt-4 max-w-[600px] text-center text-[16px] text-white">
          Olá! Me chamo Anna Beatriz (mas pode me chamar de Annabia), uma{' '}
          <strong className="text-white">estudante entusiasta</strong> de design, multimídia e desenvolvimento de sistemas. Minha
          jornada acadêmica é uma busca incessante por <strong className="text-white">criatividade e inovação</strong>,{' '}
          <strong className="text-white">explorando as interseções</strong> entre design e tecnologia. Este site é uma vitrine do meu
          trabalho e minha jornada como <strong className="text-white">estudante e criadora</strong>. Obrigada por fazer parte dela.
        </p>
      </section>

      <section aria-labelledby="ferramentas">
        <h2 id="ferramentas" className="mt-10 mb-4 text-center text-[30px] text-white">
          minhas tecnologias e ferramentas
        </h2>
        <ul className="mt-[30px] mb-10 flex flex-wrap items-center justify-center gap-6 px-4">
          {skills.map(([file, name]) => (
            <li key={file}>
              <img src={`/images/habilidades/${file}.svg`} alt={name} title={name} height={80} className="h-[80px] w-auto" loading="lazy" />
            </li>
          ))}
        </ul>
        <div className="flex w-full items-center justify-center gap-4 px-4">
          <a
            href={curriculoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[50px] p-2 text-[24px] text-white decoration-primary-purple decoration-4 underline-offset-4 hover:underline"
          >
            visualizar currículo
          </a>
        </div>
      </section>

      <section aria-labelledby="historico">
        <h2 id="historico" className="mt-10 mb-4 text-center text-[30px] text-white">
          histórico
        </h2>
        <div className="mt-10">
          <HistoryCarousel items={history} />
        </div>
      </section>

      <section aria-labelledby="contato">
        <h2 id="contato" className="mt-10 mb-4 text-center text-[30px] text-white">
          contato
        </h2>
        <div className="mt-6 px-4">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
