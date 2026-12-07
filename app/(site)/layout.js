import Footer from '@/components/Footer'
import Header from '@/components/Header'

export default function SiteLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-complementary-black">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-bold"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
