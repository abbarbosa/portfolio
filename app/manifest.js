import { siteConfig } from '@/lib/site'

export default function manifest() {
  return {
    name: 'annabia.design — Portfólio',
    short_name: 'annabia',
    lang: siteConfig.lang,
    start_url: '/',
    display: 'browser',
    theme_color: siteConfig.themeColor,
    background_color: siteConfig.themeColor,
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
