const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 85],
    // Imagens enviadas pelo /admin ficam no Supabase Storage.
    remotePatterns: supabaseUrl ? [new URL(`${supabaseUrl}/storage/v1/object/public/**`)] : [],
  },
  async redirects() {
    return [
      { source: '/', destination: '/sobre-mim', permanent: true },
      { source: '/not-found', destination: '/sobre-mim', permanent: true },
      // Páginas antigas, agora seções da página única.
      ...['identidade-visual', 'social-media', 'desenvolvimento', 'extras'].map((s) => ({
        source: `/${s}`,
        destination: `/sobre-mim#${s}`,
        permanent: true,
      })),
      { source: '/projetos/:slug', destination: '/sobre-mim', permanent: true },
    ]
  },
}

export default nextConfig
