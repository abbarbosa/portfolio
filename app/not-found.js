import Footer from '@/components/Footer'
import Header from '@/components/Header'
import SkipLink from '@/components/SkipLink'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'
import { ArrowLeft } from '@/components/ui/Icons'

export const metadata = {
  title: { absolute: 'Página não encontrada | annabia.design' },
  description: 'O endereço acessado não existe no portfólio de Annabia.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <SkipLink />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex flex-1 items-center justify-center py-16 focus:outline-none">
        <EmptyState
          image="/images/porta.webp"
          imageWidth={600}
          imageHeight={844}
          titleAs="h1"
          title="Opss!"
          description="a página não foi encontrada"
          action={
            <Button href="/sobre-mim">
              <ArrowLeft />
              voltar ao início
            </Button>
          }
        />
      </main>
      <Footer />
    </div>
  )
}
