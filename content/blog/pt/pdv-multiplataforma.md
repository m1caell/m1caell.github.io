---
title: "Modernizando um PDV nacional com Electron, React Native e Expo"
slug: "pdv-multiplataforma"
excerpt: "Decisões de arquitetura multiplataforma, otimização para hardwares dedicados de varejo e alinhamento entre engenharia e negócio."
category: "Arquitetura"
series: "Multiplataforma"
date: "2026-12-12"
updatedAt: "2026-12-12"
readTime: 7
featured: true
authorRole: "Eng. de Software Sênior"
context: "Varejo Nacional · Hardwares Dedicados"
stackSummary: "TypeScript · Electron · React Native · Expo"
tags:
  - "Electron"
  - "React Native"
  - "Expo"
  - "Arquitetura"
  - "Offline-First"
draft: false
---

Modernizar o Ponto de Venda de uma grande rede de varejo raramente começa em uma folha em branco. O software precisa conviver com terminais fixos de caixa operados inteiramente via teclado, dispositivos móveis usados pelos consultores no salão de vendas e janelas de rede que nem sempre respondem como um laboratório de desenvolvimento.

Quando desenhamos a nova geração do PDV multiplataforma, o objetivo central não era apenas trocar a tecnologia de interface, mas reduzir o custo cognitivo e operacional de evoluir regras de negócio críticas em centenas de lojas simultaneamente — mantendo previsibilidade de performance em hardwares dedicados.

## O dilema do código compartilhado no chão de loja

Compartilhar tela entre desktop e mobile costuma parecer econômico no primeiro sprint e caro no sexto. No caixa fixo, cada milissegundo entre um atalho de teclado e a leitura do código de barras importa; no atendimento móvel, o fluxo é guiado por toque, câmera e contexto de tela menor.

A saída mais sustentável foi inverter a pergunta: em vez de forçar um único conjunto de componentes visuais, isolamos toda a inteligência de domínio em pacotes TypeScript puros e testáveis, consumidos tanto pelo shell em `Electron` quanto pelo aplicativo em `React Native + Expo`.

> [!ACCENT] DECISÃO ARQUITETURAL
> Separamos 100% das regras de carrinho, descontos e validação fiscal em pacotes TypeScript puros, mantendo camadas de apresentação independentes para Electron (atalhos de teclado) e React Native (operação móvel).

## Fila resiliente para operação offline-first

Em horários de pico, microquedas de rede local são parte da realidade operacional. Se o fechamento de venda depender de uma chamada síncrona sem tolerância a falhas, a fila do caixa para imediatamente. Para evitar esse acoplamento, cada transação confirmada localmente entra em uma fila persistente com chave de idempotência determinística.

```ts title="packages/pos-core/sync-queue.ts"
export type PendingSale = {
  idempotencyKey: string;
  storeId: string;
  createdAt: string;
};

// Enfileira com segurança offline
export async function enqueueSale(
  sale: PendingSale,
  storage: LocalStore
): Promise<void> {
  const exists = await storage.has(
    sale.idempotencyKey
  );
  if (exists) return;
  await storage.push(sale);
}
```

Com essa garantia na camada de domínio, o processo de sincronização pode reenviar eventos pendentes com backoff exponencial sem risco de duplicar pedidos na retaguarda — e o operador recebe feedback visual claro sobre o estado da transmissão.

## Performance em hardwares dedicados e aprendizados

Terminais corporativos de loja raramente acompanham a memória e o processador das máquinas de engenharia. Durante os pilotos em produção, três práticas fizeram diferença concreta na estabilidade diária:

- **Orçamento de memória explícito no Electron:** monitoramos o consumo de processos de renderização e evitamos bibliotecas de estado globais que retêm histórico desnecessário entre atendimentos.
- **Telemetria orientada à loja:** logs estruturados por terminal e versão de app permitiram isolar gargalos de periféricos antes que virassem chamados recorrentes de suporte.
- **Rollout incremental por piloto:** liberar cada mudança em grupos controlados de lojas garantiu segurança para validar integrações fiscais e atalhos reais de operação antes da expansão nacional.

> “Em sistemas críticos de varejo, a arquitetura mais elegante não é a mais abstrata — é a que continua fechando vendas quando a internet da loja cai.”
