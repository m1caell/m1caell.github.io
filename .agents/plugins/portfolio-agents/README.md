# Portfolio Automation Agents (`portfolio-agents`)

Workspace plugin nativo do Antigravity que registra os **4 subagents especializados** do repositório `m1caell.github.io`.

## Subagents incluídos

| Subagent | Papel principal | Escopo de ferramentas |
| :--- | :--- | :--- |
| **`design-architect`** | Arquitetura visual, tokens, componentes e telas desktop/mobile no Doop | Leitura do repo + MCP Doop + pesquisa web (não altera código-fonte) |
| **`frontend-builder`** | Implementação em HTML semântico, Tailwind CSS v4 e TypeScript 7 | Leitura/escrita de código + comandos `pnpm` + MCP Doop |
| **`qa-reviewer`** | Auditoria read-only de build, `dist/`, A11y (WCAG AA+), SEO e review de PR | Leitura + comandos de checagem + MCP GitHub/Doop (não altera código) |
| **`delivery-manager`** | Backlog em Issues, triagem de PRs, Conventional Commits e coordenação de releases | Leitura + comandos Git/pnpm + MCP GitHub |

## MCPs globais utilizados

Este plugin **não** declara `mcp_config.json` próprio para evitar colisão com os servidores já configurados globalmente no Antigravity:

- **`doop`** (`https://doop.design/mcp`) — canvas oficial: `https://doop.design/c/rn4PdR_3qj` (`canvas_id: "rn4PdR_3qj"`)
- **`github`** — repositório: `m1caell/m1caell.github.io` (branch de produção: `master`)

## Fluxo recomendado ponta a ponta

1. **`delivery-manager`**: cria ou lê a Issue no GitHub com escopo e critérios de aceite.
2. **`design-architect`**: define tokens/componentes e cria/atualiza frames no Doop para aprovação humana.
3. **`frontend-builder`**: executa `doop-to-code` / `portfolio-page-scaffold` e valida `pnpm format:check` e `pnpm build`.
4. **`qa-reviewer`**: executa `qa-a11y-perf-audit`, compara com o frame do Doop e registra parecer (inclusive review de PR no GitHub).
5. **`delivery-manager`**: coordena o PR via `github-pr-delivery` e, após merge em `master` (deploy automático GitHub Pages), prepara a versão com `release-changelog`.
