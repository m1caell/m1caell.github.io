---
trigger: glob
globs: "**/*.html, **/src/**/*.css, **/src/**/*.ts"
description: Padrões de HTML semântico, Tailwind CSS v4, acessibilidade, SEO, performance e TypeScript 7 para o portfólio.
---

# Padrões de Front-end (`m1caell.github.io`)

## Tailwind CSS v4 (CSS-first)

- Usar `@import "tailwindcss";` e declarar tokens semânticos em `@theme` dentro de `src/style.css`.
- Nunca criar `tailwind.config.js` / `tailwind.config.ts` nem usar sintaxe legada da v3 (`@tailwind base/components/utilities`).
- Preferir tokens semânticos sincronizados com o canvas Doop (`rn4PdR_3qj`) em vez de cores hexadecimais espalhadas no HTML.
- Deixar a ordenação das classes Tailwind para o `prettier-plugin-tailwindcss` (`pnpm format:write`).

## Acessibilidade obrigatória (WCAG AA+)

- Definir `<html lang="pt-BR">` em todas as páginas.
- Incluir skip-link acessível no início do `<body>` apontando para `#conteudo-principal` (`<main id="conteudo-principal" tabindex="-1">`).
- Usar landmarks semânticos (`<header>`, `<nav aria-label="...">`, `<main>`, `<section>`, `<footer>`) e hierarquia única de títulos (`h1` único por página, sem pular níveis).
- Garantir contraste mínimo **4.5:1** para texto normal e **3:1** para texto grande e elementos de UI.
- Manter alvos interativos com área mínima de **44×44 px** (ex.: `min-h-[44px]` e espaçamento adequado).
- Preservar `:focus-visible` nítido e respeitar `prefers-reduced-motion` em animações e transições.
- Fornecer `alt` descritivo em imagens informativas; para ícones/imagens decorativas, usar `alt=""` e/ou `aria-hidden="true"`.
- Em todo link externo com `target="_blank"`, incluir `rel="noopener noreferrer"`.

## TypeScript 7 e progressive enhancement

- Priorizar HTML semântico e CSS nativo; adicionar JavaScript apenas quando houver interatividade real.
- Seguir estritamente as opções de [tsconfig.json](../../tsconfig.json):
  - `verbatimModuleSyntax`: sempre usar `import type` / `export type` para tipos.
  - `erasableSyntaxOnly`: evitar `enum`, `namespace` e parameter properties em classes; preferir objetos `as const` e union types.
  - `noUnusedLocals` e `noUnusedParameters`: zero variáveis ou parâmetros mortos.
- Preferir módulos pequenos e puros em `src/`, importados por `src/main.ts` ou scripts específicos da página.

## Arquitetura MPA, assets e performance

- Toda nova página do portfólio deve ser um arquivo `*.html` na **raiz** do repositório para ser descoberta por `getHtmlInputs()` em `vite.config.ts`.
- Respeitar `base: "./"`: garantir que links entre páginas e caminhos de assets funcionem corretamente no build relativo do GitHub Pages.
- Colocar ativos estáticos copiados diretamente (favicon, imagens de cases, OG image) em `public/`.
- Otimizar imagens: informar `width` e `height` explícitos para evitar CLS, usar `decoding="async"` e `loading="lazy"` em mídia abaixo da dobra (nunca na imagem principal de LCP).
- Evitar fontes ou scripts externos desnecessários que aumentem o tempo de bloqueio.

## SEO por página

- `<title>` descritivo e único (ex.: `Projetos — Pablo Trindade`).
- `<meta name="description" content="..." />` em `pt-BR`.
- Metatags Open Graph essenciais (`og:title`, `og:description`, `og:type`, `og:locale="pt_BR"`).
- Favicon configurado (`<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`).
