---
name: github-pr-delivery
description: >-
  Conduz a entrega de uma tarefa ou issue do repositório m1caell/m1caell.github.io
  desde a branch dedicada até a abertura do Pull Request estruturado no GitHub
  via MCP github, protegendo o deploy automático da branch master. Use esta skill
  ao finalizar uma implementação ou preparar uma entrega para revisão.
---

# Entrega via Pull Request (`m1caell/m1caell.github.io`)

## Referência

- **MCP `github`**: `owner: "m1caell"`, `repo: "m1caell.github.io"`
- **Branch base**: `master` (deploy automático para GitHub Pages em push)

## Passo a passo

1. **Ler contexto da tarefa/issue**:
   - Se houver issue associada, chamar `get_issue` (ou `list_issues` para confirmar o número e critérios de aceite).
2. **Garantir branch fora da `master`**:
   - Conferir a branch atual (`git branch --show-current`).
   - Se estiver em `master`, criar uma branch semântica (`feat/...`, `fix/...`, `design/...`, `refactor/...`, `docs/...`, `chore/...`).
   - Se precisar criar remotamente pelo MCP, usar `create_branch`.
3. **Executar gates de qualidade**:
   - Rodar `pnpm format:check`.
   - Rodar `pnpm build`.
   - Revisar `git status` e `git diff --stat` confirmando que `old-website/` não foi modificado e que não há arquivos indesejados (`.DS_Store`, `dist/`, temporários).
4. **Conferir commits**:
   - Garantir mensagens no padrão Conventional Commits em `pt-BR` compatíveis com [.versionrc.json](../../../.versionrc.json).
5. **Confirmar push e abrir PR**:
   - Fazer push da branch de trabalho (pedindo confirmação se necessário).
   - Chamar `create_pull_request` no MCP `github` com:
     - `base: "master"` e `head: "<branch>"`
     - `title`: no padrão Conventional Commits em `pt-BR`
     - `body`: usando o template abaixo:

```markdown
## Resumo
- <o que mudou e por quê>

## Referências
- Issue: Closes #<numero> *(remover se não houver)*
- Design (Doop): https://doop.design/c/rn4PdR_3qj *(incluir nome do frame se aplicável)*

## Validações realizadas
- [x] `pnpm format:check` passou sem erros
- [x] `pnpm build` (`tsc && vite build`) concluído com sucesso
- [x] `old-website/` intacto
- [ ] Checklist de acessibilidade (WCAG AA+), SEO e responsividade revisado
```

6. **Informar o usuário**:
   - Retornar o link do Pull Request criado, resumo dos checks e próximos passos (revisão e merge para acionar o deploy no GitHub Pages).
