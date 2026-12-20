---
trigger: model_decision
description: Convenções de branches, Conventional Commits em pt-BR, Pull Requests, Issues e deploy protegido no GitHub Pages para m1caell/m1caell.github.io.
---

# Fluxo de Trabalho Git e GitHub (`m1caell/m1caell.github.io`)

## Referência oficial

- **Servidor MCP**: `github` (global)
- **`owner`**: `"m1caell"`
- **`repo`**: `"m1caell.github.io"`
- **Branch de produção**: `master`

## Proteção da branch `master`

- Qualquer push na branch `master` dispara automaticamente [.github/workflows/deploy.yml](../../.github/workflows/deploy.yml), publicando em produção no GitHub Pages.
- **Nunca** trabalhar ou fazer push direto na `master` sem solicitação/confirmação explícita do usuário.
- Sempre criar e usar branches semânticas a partir de `master`:
  - `feat/<escopo-curto>`: novas páginas, seções ou funcionalidades.
  - `fix/<escopo-curto>`: correções de bug, layout, A11y ou links.
  - `design/<escopo-curto>`: sincronização de tokens/componentes ou telas do Doop.
  - `refactor/<escopo-curto>`: refatorações sem mudança funcional.
  - `docs/<escopo-curto>`: documentação e automações de IA.
  - `chore/<escopo-curto>`: manutenção, build, dependências ou configuração.

## Conventional Commits em `pt-BR`

Seguir exatamente as seções configuradas em [.versionrc.json](../../.versionrc.json):

| Tipo | Seção no `CHANGELOG.md` | Uso típico |
| :--- | :--- | :--- |
| `feat` | Novidades | Nova página, seção, componente ou recurso |
| `fix` | Correções | Bug visual, semântico, de link ou build |
| `perf` | Performance | Otimização de imagem, bundle, CSS ou carregamento |
| `refactor` | Refatorações | Melhoria interna sem mudar comportamento |
| `docs` | Documentação | README, `AGENTS.md`, skills, guias |
| `build` | Build e Dependências | Vite, Tailwind, TS, deps |
| `ci` | CI/CD | Workflows do GitHub Actions |
| `style` | *(oculta)* | Formatação/Prettier |
| `test` | *(oculta)* | Testes ou validações |
| `chore` | *(oculta)* | Manutenção e release |
| `revert` | Reversões | Reversão de commit |

Exemplos:
- `feat(home): adicionar seção de projetos em destaque`
- `fix(a11y): corrigir contraste dos links no rodapé`
- `perf(assets): converter imagens de cases para webp`

## Gate obrigatório antes de abrir Pull Request

1. `pnpm format:check` passando sem erros.
2. `pnpm build` (`tsc && vite build`) concluído com sucesso.
3. `git diff --stat` revisado — confirmar que `old-website/` não foi alterado e que não há arquivos temporários ou segredos.
4. Corpo do PR em `pt-BR` contendo:
   - Resumo objetivo das mudanças.
   - Vínculo com a issue (`Closes #<numero>`), quando aplicável.
   - Link do canvas/frame no Doop (`https://doop.design/c/rn4PdR_3qj`) para mudanças visuais.
   - Evidência de `pnpm format:check`, `pnpm build` e checklist de A11y/SEO.
