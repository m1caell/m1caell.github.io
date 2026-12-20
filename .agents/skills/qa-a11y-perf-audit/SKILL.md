---
name: qa-a11y-perf-audit
description: >-
  Executa auditoria técnica completa de formatação, TypeScript 7, build Vite 8,
  artefatos pré-comprimidos em dist/, acessibilidade (WCAG AA+), SEO e links
  relativos antes de abrir PR ou publicar no GitHub Pages. Use esta skill para
  revisar qualidade antes de merge ou release.
---

# Auditoria de QA, Acessibilidade e Performance

## Passo a passo

1. **Checar formatação e build de produção**:
   - Executar `pnpm format:check`.
   - Executar `pnpm build` (`tsc && vite build`).
   - Registrar qualquer erro de TypeScript (`verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnusedLocals`), Prettier ou Vite.
2. **Inspecionar artefatos em `dist/`**:
   - Listar arquivos de `dist/` e `dist/assets/` com tamanhos.
   - Verificar que todas as páginas `*.html` da raiz foram geradas e minificadas.
   - Verificar que arquivos `.br` (Brotli) e `.gz` (Gzip) foram gerados para arquivos de texto > 512 bytes (`.html`, `.css`, `.js`, `.svg`, `.json`, `.txt`).
   - Confirmar que `old-website/` **não** apareceu em `dist/`.
   - Destacar ativos pesados (ex.: imagens > 250 KB ou JS/CSS inesperadamente grandes).
3. **Auditar HTML, CSS e TS (checklist estático)**:
   - **Acessibilidade (WCAG AA+)**:
     - `<html lang="pt-BR">` presente em toda página.
     - Skip-link apontando para `#conteudo-principal` e `<main id="conteudo-principal" tabindex="-1">`.
     - Apenas um `<h1>` por página e hierarquia de títulos sem saltos.
     - Landmarks semânticos (`header`, `nav` com `aria-label`, `main`, `footer`).
     - Alvos interativos com área mínima de `44×44 px`.
     - `:focus-visible` preservado e `prefers-reduced-motion` respeitado.
     - Imagens com `alt` adequado; links `target="_blank"` com `rel="noopener noreferrer"`.
     - Verificar visualmente contraste de cores >= 4.5:1 (normal) / >= 3:1 (grande/UI).
   - **SEO e metadados**:
     - `<title>`, `<meta name="description">`, `og:title`, `og:description`, favicon em todas as páginas.
   - **Compatibilidade GitHub Pages (`base: "./"`)**:
     - Checar se não há caminhos absolutos quebrados para páginas internas ou assets ausentes em `public/`.
   - **Fidelidade ao design** *(quando aplicável)*:
     - Comparar a implementação com o screenshot do frame no Doop (`get_frame_screenshot` no canvas `rn4PdR_3qj`).
4. **Emitir relatório estruturado em `pt-BR`**:
   - **Bloqueadores** (devem ser corrigidos antes do merge/deploy).
   - **Recomendações** (melhorias não bloqueantes).
   - **Aprovado** (itens validados com evidência de comando/arquivo).
   - **Nota**: este fluxo é de auditoria; só aplicar correções no código se o usuário pedir explicitamente.
