---
name: doop-design-system
description: >-
  Sincroniza design tokens, guidelines, temas e biblioteca de componentes entre o
  canvas Doop (rn4PdR_3qj) e o bloco @theme em src/style.css do Tailwind CSS v4.
  Use esta skill quando o usuário pedir para criar, atualizar, auditar ou
  sincronizar o design system do portfólio entre Doop e código.
---

# Sincronização de Design System (Doop ↔ Tailwind CSS v4)

## Contexto do projeto

- **Canvas Doop**: `https://doop.design/c/rn4PdR_3qj` (`canvas_id: "rn4PdR_3qj"`)
- **Fonte no código**: [src/style.css](../../../src/style.css) (bloco `@theme`)
- **Regra complementar**: `.agents/rules/doop-design-bridge.md`

## Mapeamento de tokens (Doop ↔ Tailwind v4)

| Categoria | Token no Doop (`var(...)`) | Declaração em `@theme` (`src/style.css`) | Uso no HTML |
| :--- | :--- | :--- | :--- |
| Cores | `--color-bg`, `--color-surface`, `--color-text`, `--color-accent` | `--color-bg: ...;` | `bg-bg`, `bg-surface`, `text-text`, `text-accent` |
| Tipografia | `--font-sans`, `--font-mono`, `--font-display` | `--font-sans: ...;` | `font-sans`, `font-mono`, `font-display` |
| Raios | `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-full` | `--radius-md: ...;` | `rounded-sm`, `rounded-md`, `rounded-lg` |
| Espaçamento | `--spacing-*` (quando customizado) | `--spacing-*: ...;` | `p-*`, `gap-*`, `mt-*` |
| Sombras | `--shadow-*` | `--shadow-*: ...;` | `shadow-*` |

## Passo a passo

1. **Inicializar sessão Doop**:
   - Chamar `get_guide({ topic: "doop-instructions" })`.
   - Chamar `get_canvas({ canvas_id: "rn4PdR_3qj", agent_name: "Design System Sync" })`.
   - Ler `get_guidelines`, `get_tokens` e `list_components`.
   - Verificar e atender qualquer bloco `HUMAN FEEDBACK` pendente (`get_feedback`).
2. **Comparar estado atual**:
   - Ler `src/style.css` e comparar os tokens em `@theme` com os tokens do Doop.
   - Listar divergências (tokens novos, alterados ou removidos) antes de aplicar mudanças.
3. **Atualizar Doop (quando o código for a origem ou na criação inicial)**:
   - Definir/atualizar guidelines com `set_guidelines` (incluir tom do portfólio, contraste WCAG AA+, alvos >= 44px e idioma `pt-BR`).
   - Criar tokens faltantes com `create_tokens` ou atualizar existentes com `set_tokens`.
   - Se houver suporte a temas (ex.: dark/light), configurar com `set_token_themes`.
   - Criar/atualizar primitivas e padrões base com `create_components` / `update_component` (ex.: `Button`, `NavBar`, `ProjectCard`, `Badge`, `Footer`).
4. **Atualizar código (quando o Doop for a origem)**:
   - Atualizar o bloco `@theme` em `src/style.css` preservando `@import "tailwindcss";`, `:focus-visible` e `prefers-reduced-motion`.
   - Não criar `tailwind.config.js`.
   - Validar se todos os valores de cor garantem contraste mínimo **4.5:1** (texto normal) e **3:1** (texto grande/UI).
5. **Verificação final**:
   - Executar `pnpm format:write` (se `src/style.css` foi alterado), seguido de `pnpm format:check` e `pnpm build`.
   - Se houver atualização visual de componentes no Doop, inspecionar com `get_component_preview`.
   - Apresentar um resumo tabular do que foi sincronizado e o link do canvas `https://doop.design/c/rn4PdR_3qj`.
