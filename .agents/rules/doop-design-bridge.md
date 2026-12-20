---
trigger: model_decision
description: Regras de integração entre o repositório e o canvas Doop (rn4PdR_3qj) para design tokens, componentes, frames e feedback humano.
---

# Ponte de Design com Doop (`rn4PdR_3qj`)

## Referência oficial

- **Servidor MCP**: `doop` (global — endpoint `https://doop.design/mcp`)
- **Canvas**: `https://doop.design/c/rn4PdR_3qj`
- **`canvas_id`**: `"rn4PdR_3qj"`

## Protocolo obrigatório antes de usar o Doop

1. Chamar `get_guide({ topic: "doop-instructions" })` antes de executar outras ferramentas do Doop (e novamente caso a conversa fique longa).
2. Chamar `get_canvas({ canvas_id: "rn4PdR_3qj", agent_name: "<Nome Consistente>" })` antes de criar, editar ou ler frames.
3. Reutilizar o **mesmo `agent_name`** durante toda a sessão/papel (ex.: `"Design Architect"`, `"Frontend Builder"`) e atualizar progresso com `set_status`.
4. Ler `get_guidelines` do canvas antes de propor alterações visuais ou estruturais.

## Prioridade máxima a feedback humano

- Sempre verificar blocos `HUMAN FEEDBACK` retornados pelas ferramentas do Doop e comentários pendentes via `get_feedback` / `get_comments`.
- Resolver pedidos humanos antes de continuar o plano próprio.
- Nunca definir status `approved` ou `done` em um frame sem autorização explícita do usuário — somente humanos aprovam design.

## Paridade de tokens e componentes

- **Tokens são fonte única de verdade**:
  - No Doop, usar sempre `var(--nome-do-token)` definido via `get_tokens` / `create_tokens` / `set_tokens`. Nunca criar paleta avulsa no `:root` de um frame.
  - No código, manter paridade entre os tokens do canvas e o bloco `@theme` em `src/style.css`.
- **Componentes reutilizáveis**:
  - Qualquer componente listado em `get_canvas` / `list_components` deve ser inserido com `<doop-use component="Nome" ...>`, nunca redesenhado manualmente.
  - Antes da primeira tela completa, garantir tokens e componentes base criados (`create_tokens`, `create_components`).

## Criação, edição e validação visual

- Criar frames com `create_frame` e enviar HTML incrementalmente com `append_frame_html` (uma seção por chamada).
- Fazer ajustes pontuais com `edit_frame_html` e renomear/mover/redimensionar com `update_frame`.
- **Preservar todos os atributos `data-doop-*`** ao reescrever markup (comentários, links e protótipos dependem deles).
- Após toda criação ou edição significativa, chamar `get_frame_screenshot` e corrigir problemas visuais antes de concluir.
- Para imagens e marcas: usar `search_images`, `search_icons`, `search_logos`, `upload_asset` ou `generate_image`. Nunca usar `data:` URI em base64, logos placeholder ou marcas inventadas.
- Se uma URL publicada for mencionada, usar `import_webpage` primeiro; `view_website` é apenas para inspeção read-only.
