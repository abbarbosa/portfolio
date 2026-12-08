import Image from 'next/image'
import Link from 'next/link'
import SkipLink from '@/components/SkipLink'
import SocialIcons from '@/components/SocialIcons'
import { ChevronRight } from '@/components/ui/Icons'
import { pageMetadata, pages, whatsappUrl } from '@/lib/site'

// Página de links (bio do Instagram). Fica fora do sitemap e não é indexada
// para não competir com /sobre-mim.
export const metadata = pageMetadata({ ...pages.links, noindex: true })

const cards = [
  { href: '/sobre-mim', img: '/images/links/sobre-mim.webp', label: 'sobre mim', hint: 'quem sou e o que eu faço' },
  { href: '/sobre-mim#identidade-visual', img: '/images/links/projetos.webp', label: 'conheça meus serviços', hint: 'identidades, social media e mais' },
  { href: whatsappUrl, img: '/images/links/contato.webp', label: 'entre em contato!', hint: 'orçamento pelo WhatsApp', external: true },
]

const rowClass =
  'group flex items-center gap-4 glass card-glow rounded-card p-2 pr-5 transition-[translate,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent hover:shadow-lift'

export default function Links() {
  return (
    <>
      <SkipLink />
      <main id="conteudo" tabIndex={-1} className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-10 px-4 py-12 focus:outline-none">
        <h1 className="flex justify-center">
          <Image src="/images/logo.png" alt="annabia.design" width={498} height={268} priority className="h-24 w-auto animate-rise" />
        </h1>

        <ul className="flex flex-col gap-3">
          {cards.map((card) => {
            const content = (
              <>
                <Image src={card.img} alt="" width={96} height={96} className="size-20 shrink-0 rounded-2xl sm:size-24" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-lg font-bold">{card.label}</span>
                  <span className="text-sm text-ink-muted">{card.hint}</span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-ink-muted transition-[translate,color] group-hover:translate-x-0.5 group-hover:text-accent" />
              </>
            )
            return (
              <li key={card.href}>
                {card.external ? (
                  <a href={card.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                    {content}
                  </a>
                ) : (
                  <Link href={card.href} className={rowClass}>
                    {content}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>

        <section aria-labelledby="redes" className="flex flex-col gap-4">
          <h2 id="redes" className="text-subheading">
            Minhas redes
          </h2>
          <SocialIcons withHandle />
        </section>
      </main>
    </>
  )
}
