import Image from 'next/image'
import Link from 'next/link'
import SocialIcons from '@/components/SocialIcons'
import { pageMetadata, pages, whatsappUrl } from '@/lib/site'

// Página de links (bio do Instagram). Fica fora do sitemap e não é indexada
// para não competir com /sobre-mim.
export const metadata = pageMetadata({ ...pages.links, noindex: true })

const cards = [
  { href: '/sobre-mim', img: '/images/links/sobre-mim.webp', label: 'sobre mim' },
  { href: '/identidade-visual', img: '/images/links/projetos.webp', label: 'conheça meus serviços' },
  { href: whatsappUrl, img: '/images/links/contato.webp', label: 'entre em contato!', external: true },
]

export default function Links() {
  return (
    <main className="flex min-h-screen flex-col gap-[30px] bg-complementary-black">
      <h1 className="mt-[50px] flex items-center justify-center">
        <Image src="/images/logo.png" alt="annabia.design" width={498} height={268} priority className="h-[80px] w-auto md:h-[100px]" />
      </h1>

      {cards.map((card) => {
        const content = (
          <>
            <Image src={card.img} alt="" width={200} height={200} className="w-[200px] rounded-[30px] transition duration-300 group-hover:scale-110" />
            <span className="absolute mb-[20px] font-bold text-complementary-white">{card.label}</span>
          </>
        )
        const className = 'group relative flex h-[200px] items-end justify-center'
        return (
          <div key={card.href} className="flex items-center justify-center">
            {card.external ? (
              <a href={card.href} target="_blank" rel="noopener noreferrer" className={className}>
                {content}
              </a>
            ) : (
              <Link href={card.href} className={className}>
                {content}
              </Link>
            )}
          </div>
        )
      })}

      <div className="mb-[30px] flex flex-col items-center justify-start gap-[15px]">
        <h2 className="text-left text-[24px] font-bold text-complementary-white">Minhas redes</h2>
        <SocialIcons withHandle className="size-[45px]" />
      </div>
    </main>
  )
}
