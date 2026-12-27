# m1caell.github.io

Portfólio pessoal de **Pablo Trindade (`m1caell`)**, engenheiro de software sênior e líder de engenharia, hospedado no GitHub Pages em [m1caell.github.io](https://m1caell.github.io).

A nova versão segue fielmente o styleguide e as telas do canvas Doop ([`rn4PdR_3qj`](https://doop.design/c/rn4PdR_3qj)), com suporte bilíngue (**Português `pt-BR`** e **Inglês `en`**), **seletor das 9 paletas oficiais do canvas (5 claras e 4 escuras)** e **Decap CMS** integrado em build-time (SSG) com Vite 8.

---

## Arquitetura e stack

- **SSG estático em build-time com Vite 8**: [ssg/plugin.ts](./ssg/plugin.ts) lê todo conteúdo bilíngue de `content/` (`site`, `projects`, `blog`) e gera HTML5 estático real nos dois idiomas em `dist/`, além de `sitemap.xml` (com `hreflang`), `robots.txt` e pré-compressão `.br` (Brotli) e `.gz` (Gzip) para arquivos > 512 bytes.
- **`base: "/"` em [vite.config.ts](./vite.config.ts)**: necessário para o domínio raiz `https://m1caell.github.io`, garantindo resolução correta de `/assets/`, `/uploads/` e `/favicon.svg` em rotas aninhadas (`/en/`, `/blog/<slug>/`) e na página `/404.html` servida pelo GitHub Pages.
- **Tailwind CSS v4 (CSS-first)**: integrado via `@tailwindcss/vite`, com design tokens em `@theme` e as 9 paletas em `:root[data-theme="..."]` dentro de [src/style.css](./src/style.css). Não utiliza `tailwind.config.js` / `tailwind.config.ts`.
- **Progressive Enhancement em TypeScript 7**: scripts enxutos e tipados em [src/scripts/](./src/scripts/) (seletor de 9 temas, menu mobile, preferência de idioma, progresso de leitura, sumário ativo, cópia de link, filtro de categorias do blog e adaptação progressiva do `404.html`). Sem frameworks SPA.
- **Acessibilidade (WCAG AA+)**: skip-link, landmarks semânticos, alvos `>= 44×44 px`, `:focus-visible` nítido com `--color-accent`, hover primário do botão com `--color-on-accent` sobre `--color-accent`, `prefers-reduced-motion` e script inline anti-FOUC.
- **Decap CMS (`https://decapcms.org/`)**: painel Git-based em `/admin/` com `i18n: structure: multiple_folders` (`pt` e `en`).

---

## Rotas geradas

| Idioma | Rota | Saída em `dist/` |
| :--- | :--- | :--- |
| `pt-BR` | `/` | `dist/index.html` |
| `pt-BR` | `/projetos.html` | `dist/projetos.html` |
| `pt-BR` | `/blog.html` | `dist/blog.html` |
| `pt-BR` | `/blog/<slug>/` | `dist/blog/<slug>/index.html` |
| `en` | `/en/` | `dist/en/index.html` |
| `en` | `/en/projects.html` | `dist/en/projects.html` |
| `en` | `/en/blog.html` | `dist/en/blog.html` |
| `en` | `/en/blog/<slug>/` | `dist/en/blog/<slug>/index.html` |
| `pt-BR` / `en` | `/404.html` | `dist/404.html` (fallback estático PT com adaptação progressiva para EN) |
| CMS | `/admin/` | `dist/admin/index.html` + `dist/admin/config.yml` |
| SEO | `/sitemap.xml`, `/robots.txt` | `dist/sitemap.xml`, `dist/robots.txt` |

---

## As 9 paletas oficiais do Doop

- **Claras (`color-scheme: light`)**: `default` (Mineral Architectural), `ink-wash` (Ink Wash), `yacht-club` (Yacht Club), `arctic-reflection` (Arctic Reflection), `wraith` (Wraith).
- **Escuras (`color-scheme: dark`)**: `dark` (Mineral Dark), `calcite-dark` (Calcite), `inked-dark` (Inked), `urban-nocturne` (Urban Nocturne).

A seleção é persistida em `localStorage` (`pt-theme`). Sem escolha salva, o site aplica `dark` quando `prefers-color-scheme: dark` está ativo ou `default` caso contrário.

---

## Estrutura do repositório

```text
.
├── .github/workflows/deploy.yml   # Build e deploy automático no GitHub Pages
├── content/                       # Conteúdo versionado editado pelo Decap CMS
│   ├── blog/{pt,en}/*.md          # Artigos bilíngues em Markdown + frontmatter
│   ├── projects/{pt,en}/*.md      # Cases/projetos bilíngues
│   └── site/{pt,en}.json          # Textos da Home, specs, bio e links sociais
├── old-website/                   # Arquivo histórico SOMENTE LEITURA
├── public/
│   ├── admin/                     # Painel Decap CMS (index.html + config.yml)
│   ├── uploads/                   # Mídia gerenciada pelo CMS (ex.: retrato)
│   └── favicon.svg
├── ssg/                           # Engine SSG build-time integrada ao Vite 8
│   ├── components.ts
│   ├── content.ts
│   ├── markdown.ts
│   ├── pages.ts
│   ├── plugin.ts
│   ├── sitemap.ts
│   └── types.ts
├── src/
│   ├── i18n/                      # Dicionários tipados (pt.ts, en.ts, types.ts)
│   ├── scripts/                   # Progressive enhancement modular (TS 7)
│   ├── main.ts
│   ├── style.css                  # Tailwind v4 (@theme + 9 paletas + componentes)
│   └── themes.ts                  # Metadados tipados das 9 paletas
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

> **Atenção:** a pasta `old-website/` permanece estritamente somente leitura como arquivo histórico.

---

## Como usar localmente

### Pré-requisitos

- **Node.js 22+**
- **pnpm 11+**

### Scripts disponíveis

| Comando | Finalidade |
| :--- | :--- |
| `pnpm dev` | Servidor local de desenvolvimento com watch de `content/` |
| `pnpm cms` | Inicia o servidor local do Decap CMS (`decap-server`) na porta `8081` |
| `pnpm build` | Checagem TypeScript (`tsconfig.json` + `tsconfig.node.json`) + build Vite 8 |
| `pnpm preview` | Pré-visualização local de `dist/` |
| `pnpm format:check` | Verifica formatação com Prettier (+ `prettier-plugin-tailwindcss`) |
| `pnpm format:write` | Formata automaticamente os arquivos do projeto |
| `pnpm release:dry` | Simula bump SemVer e prévia do `CHANGELOG.md` |
| `pnpm release` | Executa `commit-and-tag-version` (somente após confirmação humana) |

---

## Gerenciamento de conteúdo com Decap CMS

### Edição local imediata (sem OAuth)

1. Em um terminal, inicie o proxy local do CMS:
   ```bash
   pnpm cms
   ```
2. Em outro terminal, inicie o servidor Vite:
   ```bash
   pnpm dev
   ```
3. Acesse `http://localhost:5173/admin/`. Como `local_backend: true` está habilitado em [public/admin/config.yml](./public/admin/config.yml), as alterações são gravadas diretamente em `content/` e `public/uploads/` e recarregadas automaticamente no navegador.

### Criando artigos e projetos bilíngues (`pt` / `en`)

1. No painel `/admin/`, escolha a coleção **Blog** ou **Projetos** e clique em **New**.
2. A configuração `i18n` usa `structure: multiple_folders`: o seletor de idioma no topo do editor alterna entre a versão **`pt`** (`content/blog/pt/<slug>.md`) e **`en`** (`content/blog/en/<slug>.md`).
3. Campos marcados com `i18n: duplicate` (`slug`, `date`, `updatedAt`, `readTime`, `featured`, `draft`, `client`, `order`) são sincronizados entre os dois idiomas; demais campos são traduzidos de forma independente.
4. Para artigos com **callout** no Markdown, utilize:
   ```markdown
   > [!ACCENT] DECISÃO ARQUITETURAL
   > Texto do destaque.
   ```
   Ou `> [!NOTE] NOTA TÉCNICA` para variação neutra.
5. Para **blocos de código** com nome do arquivo:
   ````markdown
   ```ts title="packages/pos-core/sync-queue.ts"
   export const ok = true;
   ```
   ````
6. Para editar textos da Home, especificações, bio e links sociais, abra **Configurações do Site** (`content/site/pt.json` e `content/site/en.json`).
7. O preview ao vivo do painel ([public/admin/preview.js](./public/admin/preview.js)) reutiliza diretamente o CSS compilado do site (`/admin/preview.css` — servido ao vivo de `src/style.css` no `pnpm dev` e emitido do bundle em `dist/admin/preview.css` no `pnpm build`), com uma barra no topo para alternar entre as **9 paletas oficiais** enquanto edita.

### Publicação e OAuth proxy em produção (GitHub Pages)

O GitHub Pages é estático e não realiza a troca do token OAuth do GitHub sozinho. Para autenticar em produção em `https://m1caell.github.io/admin/`:

1. Crie um **OAuth App** no GitHub (`Settings → Developer settings → OAuth Apps`) apontando o *Authorization callback URL* para o seu proxy (ex.: `https://oauth.seu-dominio.workers.dev/callback`).
2. Implante um proxy OAuth compatível com Decap CMS em **Cloudflare Workers** ou **Vercel** (armazenando `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET` como variáveis secretas).
3. Em [public/admin/config.yml](./public/admin/config.yml), descomente e preencha:
   ```yaml
   backend:
     name: github
     repo: m1caell/m1caell.github.io
     branch: master
     base_url: https://oauth.seu-dominio.workers.dev
     auth_endpoint: auth
   ```
4. Ao publicar conteúdo pelo painel em produção, o Decap CMS faz commit na branch `master`, acionando automaticamente o deploy do GitHub Pages via [.github/workflows/deploy.yml](./.github/workflows/deploy.yml).

---

## Fluxo de contribuição

- Push em `master` dispara deploy automático em produção. Trabalhe sempre em branches dedicadas (`feat/*`, `fix/*`, `docs/*`) e abra Pull Request.
- Siga **Conventional Commits** em `pt-BR` conforme [.versionrc.json](./.versionrc.json).
- Valide sempre `pnpm format:check` e `pnpm build` antes de concluir uma entrega.
