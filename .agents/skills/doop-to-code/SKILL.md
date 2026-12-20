---
name: doop-to-code
description: >-
  Traduz um frame desenhado ou aprovado no canvas Doop (rn4PdR_3qj) em HTML
  semântico, utilitários Tailwind CSS v4 e TypeScript 7 (progressive
  enhancement) neste repositório Vite MPA. Use esta skill quando o usuário pedir
  para implementar, portar ou codificar uma tela ou seção vinda do Doop.
---

# Doop → Código (`rn4PdR_3qj` → Vite + Tailwind v4)

## Pré-requisitos

- Ler `.agents/rules/doop-design-bridge.md` e `.agents/rules/frontend-standards.md`.
- Canvas oficial: `https://doop.design/c/rn4PdR_3qj` (`canvas_id: "rn4PdR_3qj"`).

## Passo a passo

1. **Inspecionar o canvas e o frame alvo**:
   - Chamar `get_guide({ topic: "doop-instructions" })`.
   - Chamar `get_canvas({ canvas_id: "rn4PdR_3qj", agent_name: "Frontend Builder", status: "approved" })` — ou sem filtro de status se o usuário nomear um frame específico.
   - Se houver `HUMAN FEEDBACK` pendente, acionar `get_feedback` e priorizá-lo antes de codificar.
   - Para o frame alvo, chamar em paralelo: `get_tokens`, `get_frame`, `inspect_frame`, `get_comments` e `get_frame_screenshot`.
2. **Alinhar tokens e assets**:
   - Verificar se o frame utiliza tokens novos que ainda não existem em `@theme` dentro de `src/style.css`; sincronizá-los antes de escrever o HTML.
   - Se o frame referenciar imagens ou SVGs necessários no build final, colocá-los em `public/` (ou importá-los em `src/`), evitando URLs temporárias ou `data:` URIs grandes em base64.
3. **Implementar markup semântico e estilos**:
   - Mapear o frame para `index.html` ou para uma nova página MPA `*.html` na raiz (descoberta automaticamente por `getHtmlInputs()` em `vite.config.ts`).
   - Substituir `<doop-use>` e marcações internas do Doop por HTML5 semântico (`header`, `nav`, `main`, `section`, `article`, `footer`), removendo atributos `data-doop-*` **apenas** no código-fonte final do repositório (nunca no canvas Doop).
   - Aplicar classes Tailwind CSS v4 responsivas (mobile-first), mantendo alvos de toque `>= 44px`, skip-link, `:focus-visible`, `prefers-reduced-motion`, `alt` descritivo e `rel="noopener noreferrer"` em links externos.
   - Garantir que links internos e assets funcionem com `base: "./"`.
4. **Adicionar progressive enhancement (se necessário)**:
   - Se o frame incluir interações (menu mobile, filtro de projetos, carrossel, modal), implementar em TypeScript 7 enxuto em `src/main.ts` ou em módulo dedicado em `src/`, respeitando `verbatimModuleSyntax` e `erasableSyntaxOnly`.
   - Garantir que o conteúdo continue acessível mesmo sem JS.
5. **Validar build e formatação**:
   - Executar `pnpm format:write` (ou deixar o hook pós-edição formatar) e confirmar `pnpm format:check`.
   - Executar `pnpm build` (`tsc && vite build`) e verificar ausência de erros ou avisos relevantes.
6. **Fechamento e rastreabilidade**:
   - Informar ao usuário os arquivos alterados, diferenças intencionais feitas por acessibilidade/semântica e o resultado do build.
   - **Somente** se o usuário confirmar explicitamente, responder comentários no Doop (`reply_to_comment`) ou alterar o status do frame (`set_frame_approval`) para `done`.
