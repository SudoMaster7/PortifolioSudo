# Portfólio técnico — Leonardo Brito · SUDO

Portfólio técnico publicado em **https://portifolio.deusudo.com**, "irmão" do site
comercial **https://deusudo.com**. O deusudo.com mostra o que a SUDO entrega; este
site mostra o que eu já construí e como.

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4, PT/EN, deploy na Vercel.

## Identidade visual

Tokens alinhados ao deusudo.com, definidos só em `src/app/globals.css`:
azul `--accent` `#2457F5`, papel `--bg` `#F3F6FD`, tinta `--ink` `#0A1230`,
linha `--line` `#D3DDF3`, cinza `--muted` `#4A5578`. Fontes: Bricolage Grotesque
(títulos) e Figtree (texto), as mesmas do deusudo, mais JetBrains Mono para a
pegada de terminal. Tema padrão **claro**; o tema escuro usa o mesmo azul em
versão mais clara (`#5B86FF`) para manter contraste AA.

## Rodar

    npm install
    npm run dev      # http://localhost:3000 → redireciona para /pt

## Build e produção

    npm run build
    npm run start

## Estrutura

    src/app/[locale]/page.tsx                   home (todas as seções)
    src/app/[locale]/projetos/[slug]/page.tsx   case de cada projeto
    src/app/[locale]/**/opengraph-image.tsx     imagem OG por página (next/og)
    src/app/sitemap.ts · robots.ts              SEO
    src/content/pt.ts · en.ts                   TODO o texto do site
    src/content/site.ts                         contato, stack, certificações
    src/components/                             Header, Footer, ProjectCard, Reveal, TerminalPrompt
    public/curriculo.pdf                        currículo para download

## Editar conteúdo

Nenhum texto está dentro de componente. Para mudar qualquer coisa do site,
edite `src/content/pt.ts` (e o equivalente em `en.ts`).

Para adicionar um projeto: acrescente um objeto no array `projectsPt` **e** em
`projectsEn` com o mesmo `slug`. A página de case, o sitemap e a navegação
"próximo projeto" são gerados automaticamente.

`featured: true` coloca o projeto no grid principal; `false` manda para a
faixa secundária. **A ordem do array é a ordem de exibição.**

Capa opcional: `cover: "/projetos/<slug>.webp"` com o arquivo em
`public/projetos/`. Se o arquivo não existir, o card continua só com texto.
Nunca use print com dado real de paciente ou cliente.

## Regra de publicação

Campo vazio, `null` ou com marcador provisório entre `[colchetes]`,
"a confirmar", "em breve" **não renderiza** — a linha some em vez de publicar
placeholder. A regra vive em `src/lib/utils.ts` (`isPublishable`) e é
aplicada em `src/content/index.ts` também a stack, links e parágrafos dos
projetos.

Nunca coloque telefone de exemplo ou número arredondado no conteúdo.

## Deploy na Vercel e domínio

O projeto lê `NEXT_PUBLIC_SITE_URL` primeiro; sem ela, usa
`https://portifolio.deusudo.com` (ver `SITE_URL` em `src/content/site.ts`).

### Passo a passo de DNS/Vercel

1. Vercel → projeto do portfólio → **Settings → Domains** → adicionar
   `portifolio.deusudo.com`.
2. No painel onde o DNS de deusudo.com é gerenciado: registro **CNAME**
   `portifolio` → `cname.vercel-dns.com` (ou o valor que a Vercel mostrar).
3. Vercel → **Settings → Environment Variables**:
   `NEXT_PUBLIC_SITE_URL=https://portifolio.deusudo.com` (Production) e
   **redeploy**.
4. Domínios antigos (`portifolioleobrito.vercel.app` e `brito.soumente.com`, se
   apontar para este projeto) → adicionar na Vercel como **redirect 308** para
   `portifolio.deusudo.com`.
5. Opcional: `portfolio.deusudo.com` (sem o "i") como redirect 308 para
   `portifolio.deusudo.com`, para quem digitar em inglês.
6. No deusudo.com: trocar os links "Ver meu portfólio técnico" e "Portfólio
   técnico" (rodapé), que hoje apontam para
   `portifolioleobrito.vercel.app/pt`.

## Pendências

- [ ] DNS e variável de ambiente na Vercel (passo a passo acima)
- [ ] Atualizar os links de portfólio no deusudo.com
- [ ] Confirmar o WhatsApp atual: o site usa (21) 99587-1999 (o mesmo do
      deusudo.com); brito.soumente.com usa (21) 98338-8872
- [ ] Stack do Painel Granjear (repositório `granjear-cadastro` é privado)
- [ ] Stack do site e do CRM da LG Soluções
- [ ] Deborah Bolos e Doces: status, link e stack
- [ ] Site da Chama Marketing: status (e link do site, se for para exibir)
- [ ] App de frota offline: status e stack
- [ ] Capas dos projetos em `public/projetos/<slug>.webp` (sem dado sensível)
- [ ] Foto profissional para o hero
- [ ] Logos dos clientes na faixa "Clientes e parceiros" (hoje só texto)
- [ ] Confirmar o que pode ser divulgado da Fuzzy Lab
- [ ] Link de verificação do certificado do LinkedIn Learning
- [ ] `favicon.ico` ainda é o antigo (o `icon.svg` novo tem prioridade nos
      navegadores atuais)
