---
title: "Como construí este portfólio em menos de 5 horas com IA (e os números reais por trás)"
slug: "construindo-este-portfolio-com-ia"
excerpt: "De uma nota antiga no Obsidian a um site bilíngue, responsivo, acessível e otimizado para SEO, com 9 temas, CMS completo, design via MCP do Doop e custo quase zero — com métricas reais de tempo e tokens."
category: "IA Aplicada"
series: "Engenharia com IA"
date: "2026-12-28"
updatedAt: "2026-12-28"
readTime: 9
featured: true
authorRole: "Eng. de Software Sênior"
context: "Portfólio & Blog · Estudo de Caso"
stackSummary: "Vite 8 · Tailwind v4 · TypeScript 7 · Decap CMS · Doop · Gemini"
tags:
  - "IA Aplicada"
  - "Antigravity"
  - "Vite"
  - "Tailwind CSS"
  - "Decap CMS"
  - "Estudo de Caso"
draft: false
---

Quando a gente vê um post dizendo "fiz meu site inteiro com IA em uma tarde", normalmente falta o que mais interessa pra quem é da área: o que realmente entrou no ar, quanto tempo de relógio isso levou, quanto custou e quantos tokens foram queimados no caminho. Como eu acabei de passar exatamente por esse experimento para colocar este portfólio no ar, decidi abrir os números e contar a história sem filtro.

## Dias atrás, uma nota no Obsidian e um fim de semana chuvoso

Dias atrás, organizando alguns arquivos no meu [Obsidian](https://obsidian.md/), me deparei com um markdown antigo. É lá que eu vou anotando ideias de projetos que quero desenvolver para revisitar em algum momento. Entre essas notas estava a criação de um portfólio e blog próprio — confesso que ainda estou vendo se vou manter a disciplina de escrever por aqui.

O cenário era perfeito: uma ideia no papel, tokens disponíveis da minha assinatura do [**Google One**](https://one.google.com/) com Gemini e um desafio pessoal bem direto — concluir enquanto durasse a minha vontade de trabalhar nesse projeto.

Fui evoluindo a base aos poucos ao longo de alguns dias (tirando o site legado de 2018 da gaveta para configurar Vite 8, Tailwind v4, regras para agentes e o primeiro rascunho de layout). Mas foi pontualmente no **sábado e no domingo** — um fim de semana chuvoso que me impediu de fazer as atividades típicas desses dias, como jogar futebol, fazer um som com os amigos ou simplesmente passear ao ar livre — que o progresso disparou e o site realmente foi ao ar em `https://pablotrindade.dev/`. Todo o código está aberto no [repositório no GitHub](https://github.com/m1caell/m1caell.github.io) e o design pode ser explorado no [protótipo no Doop](https://doop.design/c/rn4PdR_3qj).

## O que realmente coube nessas ~4 a 5 horas

Para quem programa, ouvir que um portfólio levou entre 4 e 5 horas com IA pode até parecer tempo demais. Faz sentido pensar assim se estivéssemos falando de uma landing page estática com HTML e CSS soltos. Só que o objetivo aqui não era só trocar a cor de um template — eu queria ver até onde dava para ir em poucos blocos de foco com qualidade de produção.

No final, foi isso que entrou no ar em `https://pablotrindade.dev/`:

- **Ambiente produtivo e automatizado:** domínio próprio (`pablotrindade.dev`), HTTPS ativo e deploy contínuo via [GitHub Actions](https://github.com/features/actions) no [GitHub Pages](https://pages.github.com/).
- **Arquitetura estática enxuta:** site multipágina (MPA) com gerador estático (SSG) próprio em [TypeScript 7](https://www.typescriptlang.org/) sobre [Vite 8](https://vite.dev/) e [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first com `@theme`), sem nenhum framework SPA pesado e com pré-compressão Brotli (`.br`) e Gzip (`.gz`).
- **SEO técnico completo:** meta tags dinâmicas, Open Graph, URLs canônicas, tags `hreflang` bilíngues, `robots.txt` e `sitemap.xml` gerados automaticamente no build.
- **Responsividade mobile-first:** telas projetadas para desktop (`1440px`) e mobile (`390px`) desde o protótipo, com menu mobile acessível e grids fluidos em todas as páginas.
- **Acessibilidade básica aplicada (ARIA e teclado):** _skip link_ para pular direto ao conteúdo, landmarks semânticos (`main`, `nav`, `article`, `aside`), atributos ARIA (`aria-label`, `aria-pressed`, `aria-live`, `role="progressbar"`), foco visível, contraste validado nas 9 paletas e respeito automático a `prefers-reduced-motion`.
- **Micro-animações com progressive enhancement:** _scroll reveal_ via `IntersectionObserver` com _stagger_, efeito _spotlight_ seguindo o cursor nos cards, botões com leve resposta ao ponteiro, _parallax_ sutil no retrato, barra de progresso de scroll no topo e botão "voltar ao topo" com anel SVG — tudo em TypeScript puro, sem biblioteca pesada de animação.
- **Bilíngue de ponta a ponta (`pt-BR` e `en`):** rotas espelhadas, troca de idioma e conteúdo estruturado nos dois idiomas.
- **9 paletas de temas:** alternância instantânea usando design tokens, contraste acessível e preferência salva no navegador.
- **Experiência editorial completa do blog:** sumário lateral fixo (TOC) com destaque automático da seção em leitura (_scroll-spy_), barra de progresso de leitura, filtro por categoria na listagem, botão de copiar link com feedback acessível (`aria-live`), blocos de código estilizados e _callouts_ editoriais.
- **CMS completo ([Decap CMS](https://decapcms.org/) + [DecapBridge](https://decapbridge.com/) PKCE):** cada palavra, projeto, artigo e imagem do site pode ser editada direto em `/admin/`, inclusive com preview estilizado reaproveitando o próprio design system do portfólio.
- **Design 100% via MCP do [Doop](https://doop.design/):** todo o styleguide, paletas, componentes e telas foram criados com prompts direto do [VS Code](https://code.visualstudio.com/) conectados ao MCP do Doop — e gratuitamente, com muitos acessos sem as interrupções de limite comuns em ferramentas similares como [Figma](https://www.figma.com/) e [Paper](https://paper.design/). Você pode inspecionar tudo no [protótipo no Doop](https://doop.design/c/rn4PdR_3qj).
- **Página 404 bilíngue e Web App Manifest:** página `404.html` personalizada que detecta o idioma e exibe o diagnóstico da rota acessada, além de `site.webmanifest` e pacote completo de ícones de dispositivo (`favicon.svg` adaptativo, `apple-touch-icon`, `192px` e `512px`).
- **Code-splitting sob demanda e observabilidade:** módulos de artigo, 404 e Firebase só são carregados quando necessários — o [Google Analytics](https://analytics.google.com/) e o [Firebase](https://firebase.google.com/) inicializam apenas após a primeira interação do usuário ou _idle callback_ de 3,5 segundos, preservando o LCP e o bundle inicial.
- **Acabamento e performance real:** imagens em AVIF/WebP, 10 projetos reais estruturados a partir do meu currículo do LinkedIn e rodada de otimização de LCP guiada por relatório real do [Lighthouse](https://developer.chrome.com/docs/lighthouse).
- **Custo real enxuto:** o único gasto obrigatório foi o **registro do domínio (`pablotrindade.dev`)**, somado a uma pequena fração da minha assinatura pessoal do **Google One**. Todo o restante — hospedagem no GitHub Pages, Decap CMS com DecapBridge, Google Analytics, Firebase no plano gratuito e o protótipo no Doop — rodou sem custo extra de infraestrutura.

![Interface do Decap CMS em pablotrindade.dev/admin editando configurações do site com preview ao vivo na paleta Mineral Dark](/uploads/artigo-portfolio-decap-cms.jpg "Decap CMS em produção: edição dos campos de SEO e apresentação à esquerda com preview estilizado ao vivo e seletor das 9 paletas à direita.")

## Como o fluxo de trabalho funcionou na prática

Não foi "um prompt mágico que cuspiu o site pronto". Trabalhei em quatro blocos bem definidos ao longo de poucos dias — com a maior parte das entregas acontecendo no sábado e no domingo chuvosos —, sempre fatiando cada mudança em uma conversa curta e um Pull Request separado no [repositório no GitHub](https://github.com/m1caell/m1caell.github.io) para não quebrar o deploy automático da branch `master`:

- **Bloco 1 — Alicerce e design no Doop (`1h42`):** migração do projeto legado de 2018 para Vite 8 + Tailwind v4 (`v0.1.0`), criação de `AGENTS.md`, skills, hooks e subagentes de automação, e design minimalista da homepage no Doop.
- **Bloco 2 — Primeira entrega completa (`28 min`):** inclusão da foto de retrato no layout do Doop e primeira entrega completa da nova interface bilíngue, com 9 paletas e Decap CMS integrado.
- **Bloco 3 — Preview estilizado do CMS (`12 min`):** ajuste da rota `/admin/` no servidor de desenvolvimento do Vite e criação do preview estilizado do Decap CMS reaproveitando o CSS oficial do site.
- **Bloco 4 — Acabamento, conteúdo, domínio e Lighthouse (`2h31`):** favicon adaptativo, micro-animações, autenticação PKCE com DecapBridge, header fixo no scroll, 10 cases importados do LinkedIn, configuração do domínio `pablotrindade.dev`, correção do GitHub Pages carregando o README, integração com Firebase/Analytics e otimização de LCP baseada no Lighthouse (fechando os 5 Pull Requests).

### Design guiado por prompts via MCP do Doop direto do VS Code

Um dos pontos mais legais desse experimento foi não precisar abrir um editor visual para ficar arrastando camada manualmente. Todo o design nasceu a partir do **VS Code**, usando o agente conectado ao **MCP do Doop** para criar o styleguide, as 9 paletas de cores, a biblioteca de componentes e os frames responsivos Desktop (`1440px`) e Mobile (`390px`).

Meu papel no canvas era inspecionar visualmente o que tinha sido gerado e pedir ajustes direto pelo chat — coisas como enquadramento do retrato, espaçamento e hierarquia dos cards. Assim que o visual ficava bom, o mesmo agente lia os tokens e frames aprovados do Doop para traduzir tudo em HTML semântico e variáveis `@theme` no Tailwind CSS v4.

E um detalhe que fez muita diferença na prática: deu para usar o **Doop gratuitamente com muitos acessos ao MCP sem interrupções**. Em ferramentas similares, como **Figma** e **Paper**, é comum esbarrar rápido em limites de chamada ou barreiras de plano que quebram completamente o ritmo de iteração.

![Canvas do projeto no Doop exibindo os frames responsivos Desktop 1440px e Mobile 390px, páginas de paletas e histórico de agentes](/uploads/artigo-portfolio-doop-canvas.jpg "Protótipo e styleguide construídos no Doop (rn4PdR_3qj): frames responsivos Desktop (1440px) e Mobile (390px), páginas de temas e componentes sincronizados com o código.")

> [!ACCENT] O SEGREDO DA VELOCIDADE
> Investir a primeira hora em regras (`AGENTS.md`), tokens de design e skills específicas foi o que fez as entregas seguintes saírem em poucos minutos cada — sem retrabalho visual, sem CSS improvisado e sem quebrar o build.

## Os números reais: tempo, sessões e tokens

Em vez de ficar no achismo, fui atrás dos dados brutos: cruzei o histórico de commits do Git, as sessões registradas no [ai-memory](https://github.com/akitaonrails/ai-memory) e os transcripts locais do [Antigravity](https://antigravity.google/). Deixei de fora qualquer conversa de outro projeto que estava no mesmo workspace para manter a conta justa.

```text title="telemetria-do-projeto.txt"
Escopo analisado
  Conversas principais ..... 13 (+ 2 subagentes)
  Prompts enviados ......... 31
  Chamadas de modelo ....... 519

Tempo investido
  Ativo na IA (gaps <= 10m)  2h 44min (164 min)
  Ativo na IA (gaps <= 15m)  2h 57min (177 min)
  Blocos corridos (real) ... 4h 53min em 4 blocos (3 dias)

Consumo de tokens
  Input novo ............... 6.534.471  (~6,53M)
  Cache read ............... 52.096.104 (~52,10M · 88,9% de cache)
  Output (resp + thinking) . 713.839    (~714k)
  Total processado ......... 59.344.414 (~59,34M)

Divisão do orquestrador por modelo
  Gemini Neon (High) ....... 237 chamadas · 19,85M tokens
                             (2,51M in · 17,00M cache · 344k out)
  Gemini Helium (High) ..... 282 chamadas · 39,50M tokens
                             (4,03M in · 35,10M cache · 370k out)
```

Duas leituras rápidas que ajudam a colocar esses números em perspectiva:

- **Tempo de IA vs. tempo real:** a interação direta com os modelos levou entre **2h44 e 2h57**. A diferença até **4h53** foi exatamente o trabalho fora do chat — testar no navegador, ajustar DNS, configurar DecapBridge, mexer no painel do Firebase, revisar PRs e rodar Lighthouse.
- **Volume bruto vs. custo efetivo:** quase `60M` de tokens assusta à primeira vista, mas **88,9% da entrada veio de cache de prompt** (`52,10M` de `58,63M`). O volume realmente novo enviado foi de apenas `6,53M` tokens.

### Como funciona esse cache de prompt na prática

A cada nova interação com um agente de código, o modelo precisa receber todo o contexto acumulado da sessão: instruções de sistema, regras do `AGENTS.md`, skills carregadas, arquivos já lidos e o histórico da conversa. Sem cache, cada novo passo reprocessaria tudo isso do zero — ficando mais lento e bem mais caro.

Com o _prompt caching_, quando o começo dessa mensagem (o prefixo) permanece idêntico entre uma chamada e outra dentro da janela de cache, o provedor reaproveita o estado já processado em memória (**cache read**). Na prática, você paga processamento completo (**input novo**) apenas pelo que acabou de entrar na conversa — seja o seu próximo prompt ou o retorno da última ferramenta executada.

É exatamente por isso que, neste projeto, `52,10M` tokens vieram do cache e só `6,53M` foram input novo: manter sessões curtas e focadas por tarefa faz o cache trabalhar a seu favor e reduz drasticamente a latência e o consumo real de cota.

Quanto a créditos financeiros extras, os transcripts locais não registram o débito de cota por conversa — na prática, o custo real ficou resumido ao registro do domínio e a uma fração pequena da minha assinatura do Google One, sem nenhum gasto extra com servidor ou banco de dados.

## O que aprendi nessa brincadeira

No fim, o site no ar é só a parte visível. O ganho real foi testar na prática como tirar mais resultado gastando menos cota:

- **O orquestrador Gemini Neon + Helium entrega economia real:** esse era um dos meus principais testes — ver se a divisão entre planejamento/arquitetura (**Gemini Neon (High)**) e execução rápida (**Gemini Helium (High)**) realmente economizava créditos sem perder qualidade. O resultado confirmou na prática: **54% das chamadas** e **66,5% do total de tokens** rodaram no Helium, mantendo consistência técnica e visual do início ao fim.
- **Cache de prompt recompensa escopo bem fatiado:** com quase `89%` de reaproveitamento de cache, manter conversas curtas e focadas por feature (cada uma virando seu próprio PR) deixou o contexto limpo, rápido e muito mais barato de manter.
- **MCP do Doop sem travar o fluxo:** descobrir que o Doop permite uso gratuito com alto volume de chamadas ao MCP direto do VS Code — sem as interrupções que costumo enfrentar no Figma e no Paper — mudou completamente a velocidade para sair da ideia para o layout aprovado.
- **Processo e design system multiplicam a IA:** ter um styleguide no Doop, tokens centralizados no `@theme`, `AGENTS.md` e hooks automáticos de formatação e proteção de branch transformou a IA de um gerador de código genérico em alguém que segue exatamente o padrão do repositório.
- **Engenharia continua sendo decisão humana:** a IA acelerou absurdamente a digitação e o trabalho repetitivo, mas definir o que entra e o que fica de fora, revisar arquitetura, resolver pegadinhas de DNS/GitHub Pages/DecapBridge/Firebase e interpretar o relatório real do Lighthouse continuaram sendo trabalho humano.

## E agora?

A plataforma está no ar, rápida, responsiva, acessível, bilíngue, bem posicionada para SEO e fácil de atualizar direto pelo CMS. Agora vamos ver se eu consigo engatar uma rotina de publicação de conteúdo por aqui — com apoio de IA, obviamente, mas sempre partindo de projetos reais, bastidores de engenharia e números de verdade.

Se quiser explorar os bastidores técnicos ou ver como o layout foi estruturado, o [repositório no GitHub](https://github.com/m1caell/m1caell.github.io) e o [protótipo no Doop](https://doop.design/c/rn4PdR_3qj) estão abertos.

> [!NOTE] NOTA DO AUTOR
> Este próprio artigo é o primeiro teste dessa nova rotina: nasceu de um rascunho que eu estava escrevendo para o LinkedIn, ganhou os dados reais extraídos dos logs do projeto e foi publicado seguindo o mesmo fluxo de branch e Pull Request que descrevi acima.
