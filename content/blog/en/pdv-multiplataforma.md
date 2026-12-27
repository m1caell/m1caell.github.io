---
title: "Modernizing a national POS with Electron, React Native, and Expo"
slug: "pdv-multiplataforma"
excerpt: "Cross-platform architecture decisions, optimization for dedicated retail hardware, and aligning engineering with business goals."
category: "Architecture"
series: "Cross-Platform"
date: "2026-12-12"
updatedAt: "2026-12-12"
readTime: 7
featured: true
authorRole: "Senior Software Engineer"
context: "National Retail · Dedicated Hardware"
stackSummary: "TypeScript · Electron · React Native · Expo"
tags:
  - "Electron"
  - "React Native"
  - "Expo"
  - "Architecture"
  - "Offline-First"
draft: false
---

Modernizing the Point of Sale of a major retail chain rarely starts from a blank slate. The software has to coexist with fixed checkout terminals driven entirely by keyboard shortcuts, mobile devices carried by floor associates, and store networks that rarely behave like a development lab.

When we designed the next generation of the cross-platform POS, our main goal was not just swapping UI frameworks, but lowering the cognitive and operational cost of evolving critical business rules across hundreds of stores at once — while keeping performance predictable on dedicated hardware.

## The shared-code dilemma on the store floor

Sharing UI screens between desktop and mobile looks cheap in sprint one and expensive in sprint six. At a fixed checkout lane, every millisecond between a keyboard shortcut and a barcode scan counts; on mobile, the workflow is driven by touch, camera input, and a compact viewport.

The most sustainable answer was flipping the question: instead of forcing a single set of visual components, we isolated all domain logic into pure, testable TypeScript packages consumed by both the `Electron` shell and the `React Native + Expo` app.

> [!ACCENT] ARCHITECTURAL DECISION
> We separated 100% of cart, discount, and fiscal validation rules into pure TypeScript packages while keeping independent presentation layers for Electron (keyboard shortcuts) and React Native (mobile workflows).

## Resilient queue for offline-first operation

During peak hours, brief local network drops are simply part of retail reality. If closing a sale depends on a synchronous network call with no fault tolerance, the checkout line stalls immediately. To prevent that coupling, every locally confirmed transaction enters a persistent queue keyed by a deterministic idempotency token.

```ts title="packages/pos-core/sync-queue.ts"
export type PendingSale = {
  idempotencyKey: string;
  storeId: string;
  createdAt: string;
};

// Enqueue safely while offline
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

With that guarantee inside the domain layer, the sync worker can retry pending events with exponential backoff without risking duplicate orders on the backend — and the operator gets clear visual feedback on transmission status.

## Performance on dedicated hardware and lessons learned

Enterprise store terminals rarely match the RAM and CPU of engineering laptops. During production pilots, three practices made a measurable difference in daily stability:

- **Explicit memory budget in Electron:** we monitored renderer process consumption and avoided global state libraries that retain unbounded history across checkouts.
- **Store-oriented telemetry:** structured logs tagged by terminal and app version let us isolate peripheral bottlenecks before they turned into recurring support tickets.
- **Incremental pilot rollouts:** releasing each change to controlled groups of stores made it safe to validate fiscal integrations and real floor shortcuts before national expansion.

> “In mission-critical retail systems, the most elegant architecture is not the most abstract one — it is the one that keeps closing sales when the store internet goes down.”
