---
name: portfolio-page-scaffold
description: >-
  Cria novas páginas estáticas MPA na raiz do projeto (como projetos.html,
  sobre.html ou páginas de case) compatíveis com getHtmlInputs() do Vite 8,
  Tailwind CSS v4, acessibilidade e SEO, podendo usar old-website/ como fonte de
  conteúdo. Use esta skill quando o usuário pedir para criar uma nova página ou
  migrar um case legado.
---

# Scaffold de Página MPA (`*.html` na raiz)

## Regras arquiteturais

- Em [vite.config.ts](../../../vite.config.ts), `getHtmlInputs()` descobre automaticamente todo `*.html` na **raiz** do projeto (subdiretórios são ignorados).
- O build usa `base: "./"`: todos os links internos entre páginas e caminhos de assets em `public/` devem ser compatíveis com publicação relativa.
- `old-website/` é somente leitura: copiar ou converter ativos necessários para `public/` sem editar os originais.

## Cases históricos disponíveis em `old-website/`

- *Fiever SE4* (`old-website/img/fiever-se4.JPG`)
- *Lenni Niemeyer* (`old-website/img/lenni-niemeyer.JPG`)
- *Make-A-Wish* (`old-website/img/makeawish.JPG`)
- *Naia* (`old-website/img/naia.JPG`)
- *Resort 19* (`old-website/img/resort19.JPG`)

## Passo a passo

1. **Definir slug e propósito**:
   - Escolher nome em kebab-case na raiz (ex.: `projetos.html`, `sobre.html`, `projeto-lenni-niemeyer.html`).
   - Confirmar se existe frame aprovado correspondente no canvas Doop (`rn4PdR_3qj`).
2. **Criar o HTML com boilerplate padrão**:
   - Basear-se em [index.html](../../../index.html):
     - `<!doctype html>` e `<html lang="pt-BR">`
     - `<meta charset="UTF-8" />` e `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`
     - `<meta name="description" content="..." />` e `<title>... — Pablo Trindade</title>`
     - Metatags Open Graph (`og:title`, `og:description`, `og:type`, `og:locale="pt_BR"`)
     - `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`
     - `<link href="/src/style.css" rel="stylesheet" />`
     - Skip-link para `#conteudo-principal`
     - Landmarks semânticos (`<header>`, `<nav aria-label="...">`, `<main id="conteudo-principal" tabindex="-1">`, `<footer>`)
     - `<script type="module" src="/src/main.ts"></script>` (ou script dedicado em `src/`, se a página tiver interatividade específica).
3. **Atualizar navegação compartilhada**:
   - Garantir links consistentes entre `index.html` e a nova página usando caminhos relativos (`./index.html`, `./projetos.html`, `./sobre.html`) e `aria-current="page"` no link ativo.
4. **Migrar e otimizar ativos (se houver)**:
   - Copiar/converter imagens necessárias para `public/images/<slug>/` (preferir WebP/AVIF otimizado ou SVG limpo).
   - Declarar `width`, `height`, `alt` descritivo, `decoding="async"` e `loading="lazy"` (exceto na imagem LCP).
5. **Verificação obrigatória**:
   - Executar `pnpm format:check` e `pnpm build`.
   - Confirmar que `dist/<pagina>.html` foi gerado (minificado) e que os arquivos `.br` e `.gz` existem quando maiores que 512 bytes.
   - Validar que `old-website/` não foi modificado nem copiado para `dist/`.
