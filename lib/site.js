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

// PDF gerado a partir de curriculo/curriculo.html (npm run curriculo).
export const curriculoUrl = '/curriculo-anna-beatriz-barbosa.pdf'
export const curriculoFileName = 'Anna-Beatriz-Barbosa-curriculo.pdf'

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
  links: {
    path: '/home',
    title: 'Links | annabia.design',
    description: 'Todos os links de Annabia: portfólio, serviços, contato pelo WhatsApp, Instagram, LinkedIn, Behance e GitHub.',
  },
}

// Seções de trabalho da página única. Edite aqui os textos, as entregas, o
// processo e os projetos em destaque (pelo slug do /admin, na ordem em que
// devem aparecer). "view" escolhe a visualização criativa da seção.
export const workSections = [
  {
    id: 'identidade-visual',
    category: 'identidade-visual',
    nav: 'identidade visual',
    title: 'identidade visual',
    view: 'brand',
    intro:
      'Marcas que contam quem você é antes de qualquer palavra. Crio identidades visuais completas, do conceito ao manual, pensadas para funcionar bem no digital e no impresso.',
    deliverables: [
      'Logotipo e variações',
      'Paleta de cores e tipografia',
      'Ícones e elementos gráficos',
      'Aplicações e mockups',
      'Manual de uso da marca',
    ],
    process: [
      { title: 'Briefing', text: 'Entendo o negócio, o público e os concorrentes.' },
      { title: 'Conceito', text: 'Pesquisa, moodboard e caminhos criativos.' },
      { title: 'Criação', text: 'Logo, cores e tipografia em ciclos de ajuste.' },
      { title: 'Entrega', text: 'Arquivos finais e guia de aplicação.' },
    ],
    featured: ['voltair-identidade-visual', 'docelu', 'spiral-tech-identidade-visual', 'cloud-core-identidade-visual'],
  },
  {
    id: 'social-media',
    category: 'social-media',
    nav: 'social media',
    title: 'social media',
    view: 'feed',
    intro:
      'Conteúdo que para o scroll. Planejo e desenho posts e carrosséis com a cara da marca, organizados para manter o feed coerente e fácil de reconhecer.',
    deliverables: [
      'Posts e carrosséis para Instagram',
      'Templates editáveis',
      'Capas de destaques',
      'Linha editorial visual',
      'Adaptação para stories',
    ],
    process: [
      { title: 'Diagnóstico', text: 'Análise do perfil, do público e das referências.' },
      { title: 'Planejamento', text: 'Temas, formatos e calendário de postagens.' },
      { title: 'Design', text: 'Peças dentro da identidade e da grade do feed.' },
      { title: 'Revisão', text: 'Ajustes finais e arquivos prontos para postar.' },
    ],
    featured: ['revista-plus-design', 'studio-victoria-rico', 'advogada-gabrielle-cheliga'],
  },
  {
    id: 'desenvolvimento',
    category: 'desenvolvimento',
    nav: 'desenvolvimento',
    title: 'desenvolvimento',
    view: 'browser',
    intro:
      'Do protótipo ao código. Desenvolvo sistemas web e aplicativos mobile com foco em usabilidade, unindo a interface desenhada no Figma a uma base sólida em React, React Native, C# e SQL.',
    deliverables: [
      'Protótipos de interface no Figma',
      'Sites e sistemas web em React',
      'Aplicativos mobile em React Native',
      'APIs em C# e bancos de dados SQL',
      'Documentação do projeto',
    ],
    process: [
      { title: 'Requisitos', text: 'Funcionalidades, usuários e regras de negócio.' },
      { title: 'Protótipo', text: 'Fluxos e telas validados antes do código.' },
      { title: 'Código', text: 'Front-end, back-end e banco de dados.' },
      { title: 'Testes', text: 'Validação, ajustes e publicação.' },
    ],
    featured: ['voltair', 'vitalhub', 'tech-connect', 'cloud-core'],
  },
  {
    id: 'extras',
    category: 'extras',
    nav: 'extras',
    title: 'extras',
    view: 'film',
    intro:
      'Multimídia para dar movimento à marca: animações 2D, ensaios fotográficos, podcast e vídeos institucionais, da captação à edição final.',
    deliverables: [
      'Animações 2D de logotipo',
      'Ensaios fotográficos de produto',
      'Gravação e edição de podcast',
      'Vídeos institucionais',
      'Materiais impressos',
    ],
    process: [
      { title: 'Roteiro', text: 'Objetivo, mensagem e referências visuais.' },
      { title: 'Produção', text: 'Captação, ensaio ou animação.' },
      { title: 'Edição', text: 'Montagem, cor, som e efeitos.' },
      { title: 'Entrega', text: 'Arquivos nos formatos de cada canal.' },
    ],
    featured: ['animacoes-sinapse', 'ensaio-joias', 'plus-design-cast', 'video-institucional-sinapse'],
  },
]

// Menu e rodapé: âncoras da página única.
export const navItems = [
  { href: '/sobre-mim#sobre', id: 'sobre', nav: 'sobre mim' },
  ...workSections.map((s) => ({ href: `/sobre-mim#${s.id}`, id: s.id, nav: s.nav })),
]

export const categoryLabels = Object.fromEntries(workSections.map((s) => [s.category, s.title]))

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
