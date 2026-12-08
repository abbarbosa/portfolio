# annabia.design — portfólio

Portfólio de Anna Beatriz (Annabia) em **Next.js (App Router)**, hospedado na **Vercel**.
Os projetos ficam num banco **Supabase** e são cadastrados pela área **/admin**.

- **Server-side:** as páginas são geradas no servidor com os projetos já no HTML
  (bom para o Google) e ficam em cache por 1 hora. Ao salvar no /admin, o cache é
  limpo na hora.
- **SEO:** título, descrição, canonical e Open Graph por página; `robots.txt` e
  `sitemap.xml` gerados automaticamente (incluindo cada projeto); JSON-LD
  (Person, CreativeWork e Breadcrumb); página própria por projeto em
  `/projetos/[slug]`; deploys de preview da Vercel não são indexados.

## Rodar no computador

Requer Node.js 20.9 ou mais recente.

```bash
npm install
cp .env.example .env.local   # no Windows: copy .env.example .env.local
npm run dev                  # http://localhost:3000
```

## Variáveis de ambiente

Configure em `.env.local` e na Vercel (**Project → Settings → Environment Variables**):

| Variável | Valor |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | domínio de produção, sem barra no final (ex.: `https://annabiadesign.vercel.app`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase → Project Settings → API Keys → publishable key |

> Use só a chave pública (publishable). **Nunca** coloque a `service_role` no site.

## Google (Search Console)

1. Acesse [search.google.com/search-console](https://search.google.com/search-console),
   **Adicionar propriedade → Prefixo do URL** e digite `https://annabiadesign.vercel.app`.
2. A verificação é pelo **Arquivo HTML**: o arquivo
   [`public/google51e0ce1ec2721ea6.html`](public/google51e0ce1ec2721ea6.html) já está no
   site. **Não apague**, senão o Google deixa de considerar o site verificado.
3. Clique em **Verificar**.
4. Em **Sitemaps**, envie `sitemap.xml`. Para acelerar, use **Inspeção de URL →
   Solicitar indexação** na página inicial (`/sobre-mim`).

## Banco de dados (Supabase)

Os arquivos ficam em [`supabase/`](supabase):

- [`schema.sql`](supabase/schema.sql) — tabela `portfolio_projects`, tabela
  `portfolio_admins`, regras de acesso (RLS) e o bucket `portfolio` do Storage.
- [`seed.sql`](supabase/seed.sql) — os projetos que existiam no site antigo.

O banco é o projeto Supabase **annabia**, compartilhado com o app Controle de
Horas (tabela `registros_horas`). Por isso as tabelas do site têm o prefixo
`portfolio_`. Para usar outro projeto, rode `schema.sql` e depois
`seed.sql` no **SQL Editor**.

**Quem pode editar:** o site público só lê projetos publicados. Criar uma conta
não dá acesso ao /admin: só contas listadas em `portfolio_admins` podem
cadastrar, editar, excluir e enviar imagens (o próprio banco bloqueia o resto).

### Liberar acesso ao /admin

1. No Supabase, vá em **Authentication → Users → Add user → Create new user**,
   informe seu e-mail e uma senha e marque **Auto Confirm User**.
2. Em **SQL Editor**, rode (trocando o e-mail):

   ```sql
   insert into public.portfolio_admins (user_id)
   select id from auth.users where email = 'seu-email@exemplo.com';
   ```

3. Entre em `/admin` com esse e-mail e senha.

## Cadastrar projetos (/admin)

- **Categoria** define a página: Identidade visual, Social media, Desenvolvimento
  ou Extras (Extras tem o **tipo**, usado nos filtros).
- **Resumo** é a frase que aparece no Google e ao compartilhar o link.
- **Descrição** aceita `**negrito**` e parágrafos separados por linha em branco.
- **Capa**, **logo** e **galeria** podem ser enviadas direto do computador
  (vão para o Supabase Storage). Em Social media, a capa é o logo do cliente e a
  galeria são os posts do carrossel.
- **Vídeos**: um link por linha (YouTube ou `.mp4`).
- **Em breve** mostra a capa com "a página ainda não está pronta" e deixa o
  projeto fora do Google até ficar pronto.
- **Ordem** define a posição na página (menor primeiro).

## Estrutura

```
app/(site)/            páginas públicas (sobre-mim, categorias, projetos/[slug])
app/admin/             login, lista e formulário de projetos (Server Actions)
app/home/              página de links (bio do Instagram, não indexada)
app/sitemap.js         sitemap.xml a partir das páginas + projetos do banco
app/robots.js          robots.txt (bloqueia tudo em previews)
components/            cabeçalho, rodapé, grade, modal, carrosséis, vídeo
lib/site.js            textos de SEO, menu e redes sociais (fonte única)
lib/projects.js        consultas ao Supabase com cache
lib/supabase/          clientes do Supabase (público, logado e navegador)
proxy.js               renova a sessão do login nas rotas /admin
public/images/         imagens dos projetos antigos (WebP otimizado)
supabase/              schema e seed do banco
```
