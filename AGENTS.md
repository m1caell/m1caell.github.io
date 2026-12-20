# AGENTS.md

Instruções principais para agentes de IA que atuam neste repositório (**m1caell.github.io**).

## Proposta do projeto

Portfólio pessoal de **Pablo Trindade (`m1caell`)**, desenvolvedor front-end, hospedado no GitHub Pages (`https://m1caell.github.io`), atualmente em fase de reconstrução sobre a versão `v0.1.0`.

## Arquitetura e stack

- **MPA estática com Vite 8**: [vite.config.ts](./vite.config.ts) descobre automaticamente todo arquivo `*.html` na raiz via `getHtmlInputs()`, utiliza `base: "./"`, minifica HTML com `html-minifier-terser` e gera arquivos pré-comprimidos `.br` (Brotli) e `.gz` (Gzip) em produção para arquivos > 512 bytes.
- **Tailwind CSS v4 (CSS-first)**: integrado via `@tailwindcss/vite` com design tokens em `@theme` dentro de [src/style.css](./src/style.css). **Não** criar `tailwind.config.js` / `tailwind.config.ts`.
- **Progressive enhancement com TypeScript 7**: scripts mínimos e tipados em [src/main.ts](./src/main.ts) (e módulos sob `src/`), seguindo [tsconfig.json](./tsconfig.json) (`verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnusedLocals`, `noUnusedParameters`).
- **Estrutura de diretórios**:
  - `*.html` (raiz): páginas estáticas do portfólio (ex.: `index.html`).
  - `src/`: CSS global (`style.css`) e scripts TypeScript (`main.ts`).
  - `public/`: ativos estáticos servidos diretamente (ex.: `favicon.svg`, imagens otimizadas).
  - `old-website/`: **arquivo histórico somente leitura** (versão legada do portfólio com 5 cases antigos: *Fiever SE4*, *Lenni Niemeyer*, *Make-A-Wish*, *Naia* e *Resort 19*). Nunca editar nem incluir no build.
  - `.github/workflows/deploy.yml`: pipeline automático de build e deploy para GitHub Pages em todo push na branch `master`.
  - `dist/`: saída gerada pelo build (não versionada).

## Restrições obrigatórias

1. **Sem frameworks SPA**: não adicionar React, Vue, Svelte, Angular ou similares sem aprovação explícita do usuário.
2. **Legado intocável**: nunca editar, mover ou apagar arquivos em `old-website/`.
3. **Idioma**: interface (UI), textos, documentação, commits e `CHANGELOG.md` em **`pt-BR`**.
4. **Conventional Commits**: seguir os tipos definidos em [.versionrc.json](./.versionrc.json) (`feat`, `fix`, `perf`, `refactor`, `docs`, `build`, `ci`, `style`, `test`, `chore`, `revert`).
5. **Proteção da `master`**: push em `master` publica automaticamente em produção. Trabalhar sempre em branches dedicadas e abrir Pull Request.
6. **Qualidade mínima antes de entrega**: sempre validar `pnpm format:check` e `pnpm build` sem erros.

## Comandos oficiais (`pnpm` v11)

| Comando | Finalidade |
| :--- | :--- |
| `pnpm dev` | Servidor local de desenvolvimento com Vite |
| `pnpm build` | Checagem TypeScript (`tsc`) + build de produção (`vite build`) |
| `pnpm preview` | Pré-visualização local da pasta `dist/` |
| `pnpm format:check` | Verifica formatação com Prettier (+ `prettier-plugin-tailwindcss`) |
| `pnpm format:write` | Formata automaticamente os arquivos do projeto |
| `pnpm release:dry` | Simula bump SemVer e prévia do `CHANGELOG.md` |
| `pnpm release` | Executa `commit-and-tag-version` (somente após confirmação humana) |

## Integrações externas (MCPs globais)

Os servidores MCP abaixo já estão configurados globalmente no Antigravity — **não** duplicá-los em `mcp_config.json` dentro deste repositório.

- **GitHub MCP (`github`)**:
  - Repositório: `m1caell/m1caell.github.io` (`https://github.com/m1caell/m1caell.github.io`)
  - Branch principal: `master`
- **Doop MCP (`doop` — `https://doop.design/mcp`)**:
  - Canvas oficial: `https://doop.design/c/rn4PdR_3qj`
  - `canvas_id`: `"rn4PdR_3qj"`

## Índice das automações deste repositório

- **Steerings modulares (`.agents/rules/`)**:
  - [frontend-standards.md](./.agents/rules/frontend-standards.md) (`glob`): HTML semântico, Tailwind v4, A11y WCAG AA+, SEO, performance e TypeScript 7.
  - [doop-design-bridge.md](./.agents/rules/doop-design-bridge.md) (`model_decision`): protocolo do canvas Doop `rn4PdR_3qj`, tokens, componentes e feedback humano.
  - [github-workflow.md](./.agents/rules/github-workflow.md) (`model_decision`): branches, Conventional Commits em `pt-BR`, PRs e proteção da `master`.
- **Skills sob demanda (`.agents/skills/`)**:
  - `doop-design-system`: sincronização de guidelines, tokens e componentes entre Doop e `src/style.css`.
  - `doop-to-code`: conversão de frames do Doop em páginas/seções reais.
  - `code-to-doop`: criação/atualização de frames no Doop a partir do código ou `old-website/`.
  - `portfolio-page-scaffold`: criação de novas páginas MPA na raiz ou migração de cases antigos.
  - `qa-a11y-perf-audit`: auditoria técnica de build, `dist/`, acessibilidade e SEO.
  - `github-pr-delivery`: entrega estruturada via branch e Pull Request no GitHub.
  - `release-changelog`: fluxo seguro de SemVer e `CHANGELOG.md`.
- **Subagents especializados (`.agents/plugins/portfolio-agents/agents/`)**:
  - `design-architect`: design system e exploração visual no Doop.
  - `frontend-builder`: implementação HTML + Tailwind v4 + TS 7.
  - `qa-reviewer`: revisão read-only de código, A11y, performance e PR review.
  - `delivery-manager`: gestão de issues, PRs, commits e releases no GitHub.
- **Hooks determinísticos (`.agents/hooks.json`)**:
  - Bloqueio de edição/criação em `old-website/`.
  - Confirmação explícita antes de `git push` para `master` ou `--force`.
  - Auto-formatação com Prettier após edição de arquivos suportados.
