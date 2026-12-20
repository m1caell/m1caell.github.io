---
name: code-to-doop
description: >-
  Prototipa ou espelha páginas atuais do portfólio e referências de conteúdo do
  acervo legado (old-website/) no canvas Doop (rn4PdR_3qj) para exploração e
  revisão visual antes de implementar em código. Use esta skill quando o usuário
  pedir para criar, redesignar ou levar telas do repositório para o Doop.
---

# Código / Legado → Doop (`m1caell.github.io` → `rn4PdR_3qj`)

## Pré-requisitos

- Ler `.agents/rules/doop-design-bridge.md`.
- Tratar `old-website/` estritamente como **somente leitura** (fonte de conteúdo histórico: *Fiever SE4*, *Lenni Niemeyer*, *Make-A-Wish*, *Naia*, *Resort 19*).

## Passo a passo

1. **Preparar sessão no Doop**:
   - Chamar `get_guide({ topic: "doop-instructions" })`.
   - Chamar `get_canvas({ canvas_id: "rn4PdR_3qj", agent_name: "Design Architect" })`.
   - Chamar `set_status` descrevendo a tela/seção em criação.
   - Ler `get_guidelines`, `get_tokens` e `list_components`.
   - Resolver qualquer `HUMAN FEEDBACK` pendente antes de avançar.
2. **Coletar conteúdo e referência**:
   - Se o usuário passar uma URL publicada, chamar `import_webpage` **primeiro** e partir dela.
   - Para o estado atual do repo, ler `index.html`, `src/style.css` e eventuais outras páginas `*.html` na raiz.
   - Quando a tarefa envolver migração de cases, extrair textos, estrutura e nomes de projetos de `old-website/index.html` (sem alterar o diretório).
3. **Garantir fundações no canvas**:
   - Se ainda não houver design tokens no canvas, criá-los com `create_tokens` refletindo `@theme` de `src/style.css`.
   - Se ainda não houver componentes base, criá-los com `create_components` (ex.: `Header`, `Button`, `Tag`, `ProjectCard`, `Footer`).
4. **Construir frames responsivos**:
   - Criar frames nomeados claramente (ex.: `Home — Desktop (1440px)` e `Home — Mobile (390px)`) com `create_frame`.
   - Enviar o HTML incrementalmente via `append_frame_html` (uma seção por chamada: Header/Nav, Hero, Projetos, Sobre/Stack, Contato/Footer).
   - Usar exclusivamente `var(--...)` para cores, fontes e tamanhos (nunca paleta avulsa no `:root`).
   - Reutilizar componentes existentes com `<doop-use component="Nome" ...>`.
   - Usar `search_images`, `search_icons`, `search_logos`, `upload_asset` ou `generate_image` para mídia — nunca `data:` URI em base64 ou marcas inventadas.
   - Preservar atributos `data-doop-*` em qualquer edição (`edit_frame_html`).
5. **Revisão visual obrigatória**:
   - Chamar `get_frame_screenshot` para cada frame criado ou editado significativamente.
   - Checar alinhamento, contraste, quebra de texto, hierarquia visual e áreas clicáveis; corrigir defeitos com `edit_frame_html` e tirar novo screenshot.
6. **Entrega para aprovação humana**:
   - **Não** definir status `approved` ou `done` por conta própria.
   - Retornar o link `https://doop.design/c/rn4PdR_3qj`, resumo das decisões visuais e quais pontos aguardam revisão do usuário.
