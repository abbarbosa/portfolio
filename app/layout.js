import { Quicksand } from 'next/font/google'
import { absoluteUrl, pages, siteConfig, socialLinks } from '@/lib/site'
import Backdrop from '@/components/Backdrop'
import './globals.css'

const quicksand = Quicksand({ subsets: ['latin'], variable: '--font-quicksand', display: 'swap' })

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: pages.sobreMim.title, template: '%s | annabia.design' },
  description: pages.sobreMim.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: 'annabia.design — comunicação visual' }],
  },
  twitter: { card: 'summary_large_image' },
  // Deploys de preview da Vercel não devem ser indexados.
  robots:
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production'
      ? { index: false, follow: false }
      : { index: true, follow: true },
}

export const viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: 'dark',
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.author,
  alternateName: [siteConfig.alternateName, siteConfig.name],
  jobTitle: siteConfig.jobTitle,
  url: absoluteUrl('/'),
  image: absoluteUrl(siteConfig.ogImage),
  sameAs: socialLinks.map((s) => s.url),
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={quicksand.variable}>
      <body className="min-h-screen font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
        />
        <Backdrop />
        {children}
      </body>
    </html>
  )
}
