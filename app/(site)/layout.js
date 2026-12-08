import Footer from '@/components/Footer'
import HashLinks from '@/components/HashLinks'
import Header from '@/components/Header'
import SkipLink from '@/components/SkipLink'

export default function SiteLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <HashLinks />
      <SkipLink />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
