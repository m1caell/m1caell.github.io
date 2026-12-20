---
name: release-changelog
description: >-
  Executa o processo seguro de versionamento SemVer e atualização do
  CHANGELOG.md usando commit-and-tag-version e .versionrc.json em pt-BR antes
  do deploy em produção no GitHub Pages. Use esta skill quando o usuário pedir
  para preparar, simular ou publicar uma nova release/versão do portfólio.
---

# Release e Changelog (`commit-and-tag-version`)

## Configuração atual

- Scripts em [package.json](../../../package.json): `release:dry`, `release`, `release:patch`, `release:minor`, `release:major`.
- Tipos e seções em `pt-BR`: [.versionrc.json](../../../.versionrc.json).
- Mensagem automática de release: `chore(release): {{currentTag}}`.

## Passo a passo

1. **Verificar estado do repositório**:
   - Confirmar que está na branch `master` atualizada (`git status`, `git branch --show-current`).
   - Listar commits desde a última tag (`git describe --tags --abbrev=0` e `git log <tag>..HEAD --oneline`).
   - Conferir se os commits seguem Conventional Commits para aparecerem corretamente nas seções de `CHANGELOG.md`.
2. **Validar integridade antes do bump**:
   - Executar `pnpm format:check`.
   - Executar `pnpm build`.
3. **Simular a release (obrigatório)**:
   - Executar `pnpm release:dry` e inspecionar:
     - Próxima versão SemVer proposta (patch/minor/major).
     - Seções que serão adicionadas ao `CHANGELOG.md`.
   - Mostrar a prévia ao usuário e **pedir confirmação explícita** antes de rodar a release real.
4. **Executar release (somente após confirmação)**:
   - Rodar `pnpm release` (ou `pnpm release:patch` / `pnpm release:minor` / `pnpm release:major`, conforme aprovado).
   - Revisar `git show HEAD --stat` e o trecho gerado no `CHANGELOG.md`.
5. **Orientar publicação controlada**:
   - Lembrar que `git push --follow-tags origin master` dispara automaticamente o deploy no GitHub Pages (`.github/workflows/deploy.yml`).
   - Só executar o push se o usuário confirmar explicitamente.
   - Se aplicável, sugerir criar uma GitHub Release correspondente à tag criada.
