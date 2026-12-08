import Image from 'next/image'
import Link from 'next/link'
import { curriculoFileName, curriculoUrl, navItems, whatsappUrl } from '@/lib/site'
import SocialIcons from './SocialIcons'
import Button from './ui/Button'
import { Chat, FileText } from './ui/Icons'
import { Container } from './ui/Layout'

export default function Footer() {
  return (
    <footer className="mt-20 pb-6 md:mt-28">
      <Container>
        <div className="glass relative grid gap-12 overflow-hidden rounded-card p-6 sm:grid-cols-2 sm:p-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-accent/20 blur-[90px]" />
          <div className="flex flex-col items-start gap-6 sm:col-span-2 lg:col-span-1">
            <Image src="/images/logo.png" alt="annabia.design" width={498} height={268} className="h-16 w-auto" />
            <p className="max-w-xs text-ink-muted">Tem um projeto em mente? Vamos conversar sobre a sua marca.</p>
            <div className="flex flex-wrap gap-3">
              <Button href={whatsappUrl} size="md">
                <Chat />
                chamar no WhatsApp
              </Button>
              <Button href={curriculoUrl} download={curriculoFileName} variant="outline" size="md">
                <FileText />
                currículo
              </Button>
            </div>
          </div>

          <nav aria-label="Rodapé">
            <h2 className="mb-4 text-sm font-bold text-ink-muted">Navegue</h2>
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="inline-flex min-h-10 items-center rounded-md font-semibold underline-offset-4 transition-colors hover:text-accent hover:underline">
                    {item.nav}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-sm font-bold text-ink-muted">Redes</h2>
            <SocialIcons className="-ml-2" />
          </div>
        </div>
        <p className="px-2 pt-6 text-sm text-ink-muted">© {new Date().getFullYear()} Anna Beatriz Barbosa · annabia.design</p>
      </Container>
    </footer>
  )
}
