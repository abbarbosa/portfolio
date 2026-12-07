import { absoluteUrl } from '@/lib/site'

export default function robots() {
  // Na Vercel, deploys de preview não devem ser indexados.
  const isPreview = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production'
  if (isPreview) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }

  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin' },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
