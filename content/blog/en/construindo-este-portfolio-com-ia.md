---
title: "How I built this portfolio in under 5 hours with AI (and the real numbers behind it)"
slug: "construindo-este-portfolio-com-ia"
excerpt: "From an old Obsidian note to a responsive, accessible, SEO-ready bilingual site with 9 themes, a full CMS, Doop MCP design, and near-zero cost — with real time and token metrics."
category: "Applied AI"
series: "AI Engineering"
date: "2026-12-28"
updatedAt: "2026-12-28"
readTime: 9
featured: true
authorRole: "Senior Software Engineer"
context: "Portfolio & Blog · Case Study"
stackSummary: "Vite 8 · Tailwind v4 · TypeScript 7 · Decap CMS · Doop · Gemini"
tags:
  - "Applied AI"
  - "Antigravity"
  - "Vite"
  - "Tailwind CSS"
  - "Decap CMS"
  - "Case Study"
draft: false
---

Whenever someone posts "I built my whole site with AI in an afternoon", the parts engineers actually care about are usually missing: what truly shipped to production, how much clock time it took, how much it cost, and how many tokens were spent getting there. Since I just ran that exact experiment to put this portfolio live, I decided to pull the real logs and share the story without sugarcoating it.

## A few days ago, an Obsidian note, and a rainy weekend

A few days ago, while organizing some files in [Obsidian](https://obsidian.md/), I stumbled across an old Markdown note where I dump project ideas to revisit whenever I get the chance. Among them was a simple idea I had postponed for ages: rebuilding my personal portfolio with a built-in blog — still figuring out whether I will stick to a writing routine, to be honest.

Everything lined up at once: a clear idea on paper, available tokens from my [**Google One**](https://one.google.com/) subscription with Gemini, and a personal challenge to keep going for as long as my motivation lasted.

I shaped the foundation gradually over a few days (pulling the legacy 2018 site out of the drawer to set up Vite 8, Tailwind v4, agent guardrails, and the first layout draft). But it was specifically over **Saturday and Sunday** — a rainy weekend that ruled out my usual hobbies like playing soccer, jamming with friends, or going for a walk outside — that progress really took off and the site went live at `https://pablotrindade.dev/`. The full codebase is open in the [GitHub repository](https://github.com/m1caell/m1caell.github.io) and the layout can be explored in the [Doop prototype](https://doop.design/c/rn4PdR_3qj).

## What actually shipped in under 5 hours

If you write code for a living, hearing that a portfolio took 4 to 5 hours with AI might sound slow at first. That would be true if we were talking about a plain static landing page with raw HTML and CSS. The goal here was not just to reskin a template — I wanted to see how much production-ready engineering could fit into a few focused sessions.

Here is what actually went live at `https://pablotrindade.dev/`:

- **Automated production environment:** custom domain (`pablotrindade.dev`), HTTPS, and continuous deployment via [GitHub Actions](https://github.com/features/actions) on [GitHub Pages](https://pages.github.com/).
- **Lean static architecture:** multi-page site (MPA) powered by a custom static site generator (SSG) in [TypeScript 7](https://www.typescriptlang.org/) on top of [Vite 8](https://vite.dev/) and [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first with `@theme`), with zero SPA framework overhead and Brotli (`.br`) / Gzip (`.gz`) pre-compression.
- **Full technical SEO:** dynamic meta tags, Open Graph metadata, canonical URLs, bilingual `hreflang` tags, `robots.txt`, and `sitemap.xml` generated automatically at build time.
- **Mobile-first responsiveness:** screens designed for desktop (`1440px`) and mobile (`390px`) right from the prototype, with an accessible mobile menu and fluid grids across every page.
- **Core accessibility (ARIA and keyboard):** skip link straight to main content, semantic landmarks (`main`, `nav`, `article`, `aside`), ARIA attributes (`aria-label`, `aria-pressed`, `aria-live`, `role="progressbar"`), visible focus rings, validated contrast across all 9 palettes, and automatic `prefers-reduced-motion` support.
- **Progressive-enhancement micro-animations:** scroll reveals via `IntersectionObserver` with stagger, pointer-tracking card spotlights, subtle magnetic button feedback, gentle portrait parallax, a top scroll-progress bar, and a back-to-top button with an SVG progress ring — all written in plain TypeScript without a heavy animation library.
- **End-to-end bilingual (`pt-BR` and `en`):** mirrored routes, language switcher, and structured content in both languages.
- **9 color themes:** instant switching powered by design tokens, accessible contrast ratios, and saved user preference.
- **Full editorial blog experience:** sticky table of contents (TOC) with automatic section highlighting (_scroll-spy_), reading progress bar, category filtering on the index page, copy-link button with accessible `aria-live` feedback, styled code blocks, and editorial callouts.
- **Full CMS ([Decap CMS](https://decapcms.org/) + [DecapBridge](https://decapbridge.com/) PKCE):** every word, project, article, and image on the site can be edited from `/admin/`, complete with styled previews reusing the site's own design system.
- **100% prompt-driven design via [Doop](https://doop.design/) MCP:** the entire styleguide, palettes, components, and screens were created straight from [VS Code](https://code.visualstudio.com/) through the Doop MCP — for free, with heavy usage and none of the frequent rate-limit interruptions common in similar tools like [Figma](https://www.figma.com/) and [Paper](https://paper.design/). You can inspect everything in the [Doop prototype](https://doop.design/c/rn4PdR_3qj).
- **Bilingual 404 page and Web App Manifest:** custom `404.html` that detects the visitor's language and shows route diagnostics, plus `site.webmanifest` and a full device icon set (adaptive `favicon.svg`, `apple-touch-icon`, `192px`, and `512px`).
- **On-demand code-splitting and observability:** article, 404, and Firebase modules only load when needed — [Google Analytics](https://analytics.google.com/) and [Firebase](https://firebase.google.com/) initialize only after the first user interaction or a 3.5-second idle callback, keeping LCP and the initial bundle lean.
- **Real polish and performance work:** AVIF/WebP image pipelines, 10 real career case studies structured from my LinkedIn resume, and an LCP optimization pass driven by an actual [Lighthouse](https://developer.chrome.com/docs/lighthouse) report.
- **Lean real-world cost:** the only mandatory expense was the **domain registration (`pablotrindade.dev`)**, plus a small fraction of my personal **Google One** subscription. Everything else — GitHub Pages hosting, Decap CMS with DecapBridge, Google Analytics, Firebase on the free tier, and the Doop prototype — ran at zero extra infrastructure cost.

![Decap CMS interface at pablotrindade.dev/admin editing site settings with live preview in the Mineral Dark palette](/uploads/artigo-portfolio-decap-cms.jpg "Decap CMS in production: SEO and hero fields on the left with a live styled preview and 9-palette switcher on the right.")

## How the workflow played out in practice

There was no "single magic prompt that spat out the whole website." I worked across four focused blocks over a few days — with the biggest push happening on that rainy Saturday and Sunday — slicing every change into a short conversation and its own Pull Request in the [GitHub repository](https://github.com/m1caell/m1caell.github.io) so the automatic deploy on `master` stayed safe:

- **Block 1 — Foundation and Doop design (`1h42`):** migrated the legacy 2018 site to Vite 8 + Tailwind v4 (`v0.1.0`), added `AGENTS.md`, skills, hooks, and subagents, and designed the minimalist homepage in Doop.
- **Block 2 — First full delivery (`28 min`):** added my portrait to the Doop layout and shipped the first full implementation of the bilingual UI, 9 palettes, and Decap CMS.
- **Block 3 — Styled CMS preview (`12 min`):** fixed `/admin/` routing in the Vite dev server and added a styled preview for Decap CMS reusing the site's official stylesheet.
- **Block 4 — Polish, content, domain, and Lighthouse (`2h31`):** adaptive favicon, scroll micro-animations, DecapBridge PKCE auth, sticky header, 10 LinkedIn-based case studies, `pablotrindade.dev` custom domain, GitHub Pages README fix, Firebase/Analytics setup, and Lighthouse-guided LCP optimization (wrapping up all 5 Pull Requests).

### Prompt-driven design via Doop MCP straight from VS Code

One of the highlights of this experiment was never having to open a design tool to drag layers around by hand. The entire visual design started inside **VS Code**, with the agent connected to the **Doop MCP** creating the styleguide, all 9 color palettes, the component library, and responsive Desktop (`1440px`) and Mobile (`390px`) frames.

My role on the canvas was simply to inspect what had been generated and request refinements in chat — portrait framing, spacing, and card hierarchy. Once a frame looked right, the same agent read the approved tokens and frames from Doop and translated them directly into semantic HTML and `@theme` variables in Tailwind CSS v4.

One detail stood out in practice: **Doop allowed free usage with a high volume of MCP calls without interruptions**. In similar tools like **Figma** and **Paper**, it is common to hit call caps or plan gates that break your iteration flow almost immediately.

![Doop project canvas showing responsive Desktop 1440px and Mobile 390px frames, palette pages, and agent task history](/uploads/artigo-portfolio-doop-canvas.jpg "Prototype and styleguide built in Doop (rn4PdR_3qj): responsive Desktop (1440px) and Mobile (390px) frames, theme pages, and components synced with the codebase.")

> [!ACCENT] WHERE THE SPEED ACTUALLY CAME FROM
> Spending the first hour on repository rules (`AGENTS.md`), design tokens, and tailored skills is what let the following features ship in minutes each — without visual rework, ad-hoc CSS, or broken builds.

## The real numbers: time, sessions, and tokens

Instead of guessing, I pulled the raw numbers by cross-checking Git commit history, sessions logged in [ai-memory](https://github.com/akitaonrails/ai-memory), and local [Antigravity](https://antigravity.google/) transcripts. An unrelated conversation for another project inside the same workspace was excluded so the metrics stay honest.

```text title="project-telemetry.txt"
Scope analyzed
  Main conversations ....... 13 (+ 2 subagents)
  User prompts ............. 31
  Model API calls .......... 519

Time invested
  AI active (gaps <= 10m) .. 2h 44min (164 min)
  AI active (gaps <= 15m) .. 2h 57min (177 min)
  Total session blocks ..... 4h 53min across 4 blocks (3 days)

Token consumption
  Fresh input tokens ....... 6,534,471  (~6.53M)
  Cache read tokens ........ 52,096,104 (~52.10M · 88.9% cache hit)
  Output (reply + thinking)  713,839    (~714k)
  Total processed .......... 59,344,414 (~59.34M)

Orchestrator split by model
  Gemini Neon (High) ....... 237 calls · 19.85M tokens
                             (2.51M in · 17.00M cache · 344k out)
  Gemini Helium (High) ..... 282 calls · 39.50M tokens
                             (4.03M in · 35.10M cache · 370k out)
```

Two quick takeaways put those numbers in perspective:

- **AI active time vs. wall-clock time:** direct interaction with the models took roughly **2h44 to 2h57**. The gap up to **4h53** was real engineering outside the chat window — checking layouts in the browser, configuring DNS, wiring up DecapBridge, setting up Firebase, reviewing PRs, and running Lighthouse.
- **Raw volume vs. effective cost:** nearly `60M` tokens looks intimidating at first glance, but **88.9% of input tokens came from prompt caching** (`52.10M` out of `58.63M`). Only `6.53M` tokens were fresh input.

### How prompt caching actually works in practice

Every time you send a new turn to a coding agent, the model has to receive the full accumulated context of the session: system instructions, `AGENTS.md` rules, loaded skills, previously read files, and conversation history. Without caching, each step would reprocess all of that from scratch — slower and much more expensive.

With _prompt caching_, whenever the beginning of that payload (the prefix) stays identical between calls inside the cache window, the provider reuses the already-processed state in memory (**cache read**). In practice, you only pay full processing (**fresh input**) for what was just added — your next prompt or the latest tool output.

That is why `52.10M` tokens in this project came from cache while only `6.53M` were fresh input: keeping sessions short and tightly scoped per task puts prompt caching to work and meaningfully reduces both latency and real quota burn.

Local transcripts do not log exact credit debits per conversation — in practice, the real cost boiled down to the domain registration and a small fraction of my Google One subscription, with zero extra spending on servers or databases.

## What I learned from this experiment

At the end of the day, the live website is just the visible part. The real takeaway was testing how to get stronger output while burning fewer credits:

- **The Gemini Neon + Helium orchestrator really saves quota:** one of my main goals was testing Google's models — specifically splitting planning and architecture (**Gemini Neon (High)**) from fast execution (**Gemini Helium (High)**) — to see if credit savings held up in practice. They did: **54% of model calls** and **66.5% of total tokens** ran on Helium without dropping technical or visual quality.
- **Prompt caching rewards tight scope:** with nearly `89%` cache reuse, keeping conversations short and scoped to one feature (and one PR) at a time kept context clean, fast, and cheap.
- **Doop MCP without breaking flow:** discovering that Doop supports free usage with high-volume MCP calls straight from VS Code — without the quota interruptions I often run into with Figma and Paper — completely changed how fast an idea became an approved layout.
- **Process and design systems act as AI multipliers:** having a Doop styleguide, centralized `@theme` tokens, `AGENTS.md`, and automated formatting/branch-protection hooks turned AI from a generic code generator into a teammate that follows repository conventions.
- **Engineering is still a human call:** AI dramatically sped up implementation and boilerplate, but choosing scope, reviewing architecture, troubleshooting DNS/GitHub Pages/DecapBridge/Firebase, and reading real Lighthouse reports remained human judgment.

## What's next?

The platform is live, fast, responsive, accessible, bilingual, SEO-ready, and easy to edit straight from the CMS. Now let's see if I can build a steady publishing routine here — with AI support, obviously, but always grounded in real projects, behind-the-scenes decisions, and honest numbers.

If you want to peek under the hood or inspect the visual architecture, both the [GitHub repository](https://github.com/m1caell/m1caell.github.io) and the [Doop prototype](https://doop.design/c/rn4PdR_3qj) are open.

> [!NOTE] AUTHOR'S NOTE
> This article itself is the first test of that routine: it started as an unfinished LinkedIn draft, gained real telemetry pulled straight from the project logs, and shipped through the same branch and Pull Request workflow described above.
