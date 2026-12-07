// Fonte única de verdade para SEO e navegação: usada pelos metadados das
// páginas, pelo sitemap.xml, pelo robots.txt, pelo JSON-LD e pelo menu.

// Domínio de produção, sem barra no final. Defina NEXT_PUBLIC_SITE_URL no
// .env.local e nas variáveis de ambiente da Vercel.
const envUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/+$/, '')

export const siteConfig = {
  url: envUrl || 'https://annabiadesign.vercel.app',
  name: 'annabia.design',
  author: 'Anna Beatriz Barbosa',
  alternateName: 'Annabia',
  jobTitle: 'Designer e desenvolvedora',
  lang: 'pt-BR',
  locale: 'pt_BR',
  ogImage: '/og-default.jpg',
  themeColor: '#2D2D2D',
}

export function absoluteUrl(path = '/') {
  return new URL(path, `${siteConfig.url}/`).toString()
}

export const socialLinks = [
  { name: 'Instagram', handle: 'annabia.design', url: 'https://www.instagram.com/annabia.design/', icon: '/images/redes/instagram.svg' },
  { name: 'LinkedIn', handle: 'annabiab', url: 'https://www.linkedin.com/in/annabiab/', icon: '/images/redes/linkedin.svg' },
  { name: 'Behance', handle: 'annabiab_', url: 'https://www.behance.net/annabiab_', icon: '/images/redes/behance.svg' },
  { name: 'GitHub', handle: 'abbarbosa', url: 'https://github.com/abbarbosa', icon: '/images/redes/github.svg' },
]

export const whatsappUrl =
  'https://wa.me/5511930779714?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20or%C3%A7amento!'

export const curriculoUrl =
  'https://drive.google.com/file/d/1k1ZDGfLK7ZQu8vQLBADEdQh1Va9s3dv7/view?usp=sharing'

// EmailJS: chaves públicas por definição (rodam no navegador).
export const emailjsConfig = {
  serviceId: 'service_xtmfydi',
  templateId: 'template_kzbmuno',
  publicKey: '18m1Foxa94E7IGIEf',
}

// Metadados das páginas fixas. Título: até ~60 caracteres; descrição: 120–160.
export const pages = {
  sobreMim: {
    path: '/sobre-mim',
    nav: 'sobre mim',
    title: 'Annabia | Designer e desenvolvedora — annabia.design',
    description:
      'Portfólio de Anna Beatriz (Annabia): identidade visual, social media, desenvolvimento web e mobile, animações e fotografia. Conheça meus projetos.',
  },
  identidadeVisual: {
    path: '/identidade-visual',
    nav: 'identidades visuais',
    category: 'identidade-visual',
    title: 'Identidade visual e logotipos | annabia.design',
    description:
      'Projetos de identidade visual e logotipos criados por Annabia: Big Dash, MedBox, Tech Connect, Voltair, Clarifotos, Docelu e outras marcas.',
  },
  socialMedia: {
    path: '/social-media',
    nav: 'social media',
    category: 'social-media',
    title: 'Social media: posts e carrosséis | annabia.design',
    description:
      'Posts, carrosséis e stories para Instagram criados por Annabia para a Revista Plus Design, Studio Victoria Rico e a advogada Gabrielle Cheliga.',
  },
  desenvolvimento: {
    path: '/desenvolvimento',
    nav: 'desenvolvimento',
    category: 'desenvolvimento',
    title: 'Desenvolvimento web e mobile | annabia.design',
    description:
      'Aplicativos e sistemas desenvolvidos por Annabia em React, React Native, C# e SQL: CloudCore, TechConnect, Voltair, VitalHub e Ativements.',
  },
  extras: {
    path: '/extras',
    nav: 'extras',
    category: 'extras',
    title: 'Animações, ensaios, podcast e vídeos | annabia.design',
    description:
      'Animações 2D, ensaios fotográficos, podcast, vídeos institucionais e impressos produzidos por Annabia em design e multimídia.',
  },
  links: {
    path: '/home',
    title: 'Links | annabia.design',
    description: 'Todos os links de Annabia: portfólio, serviços, contato pelo WhatsApp, Instagram, LinkedIn, Behance e GitHub.',
  },
}

export const navPages = [pages.sobreMim, pages.identidadeVisual, pages.socialMedia, pages.desenvolvimento, pages.extras]

export const categoryPages = {
  'identidade-visual': pages.identidadeVisual,
  'social-media': pages.socialMedia,
  desenvolvimento: pages.desenvolvimento,
  extras: pages.extras,
}

export const extrasSubcategories = [
  { value: 'animacoes', label: 'Animações' },
  { value: 'ensaios', label: 'Ensaios Fotográficos' },
  { value: 'podcast', label: 'PodCast' },
  { value: 'institucionais', label: 'Vídeos Institucionais' },
  { value: 'impressos', label: 'Impressos' },
]

// Metadados padrão de uma página: canonical + Open Graph + Twitter.
export function pageMetadata({ title, description, path, image, noindex = false }) {
  const images = [{ url: image ?? siteConfig.ogImage, width: 1200, height: 630, alt: title }]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    // Sem a chave "robots", a página herda a regra do layout (noindex em previews).
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: { title, description, url: path, images, type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: images.map((i) => i.url) },
  }
}
