import { existsSync } from "node:fs";
import { join } from "node:path";
import { load as parseYaml } from "js-yaml";
import { Marked, type Tokens } from "marked";
import type { TocHeading } from "./types.ts";

export interface ParsedFrontmatter {
  readonly data: Record<string, unknown>;
  readonly body: string;
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripHtmlTags(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}

export function parseFrontmatter(raw: string): ParsedFrontmatter {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { data: {}, body: normalized };
  }

  const endIndex = normalized.indexOf("\n---\n", 4);
  if (endIndex === -1) {
    return { data: {}, body: normalized };
  }

  const frontmatterRaw = normalized.slice(4, endIndex);
  const body = normalized.slice(endIndex + 5).trim();
  const parsed = parseYaml(frontmatterRaw);

  if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
    return { data: parsed as Record<string, unknown>, body };
  }

  return { data: {}, body };
}

const LANG_LABELS: Readonly<Record<string, string>> = {
  ts: "TypeScript",
  typescript: "TypeScript",
  js: "JavaScript",
  javascript: "JavaScript",
  json: "JSON",
  yaml: "YAML",
  yml: "YAML",
  html: "HTML",
  css: "CSS",
  bash: "Shell",
  sh: "Shell",
  shell: "Shell",
  md: "Markdown",
  sql: "SQL",
};

const CODE_KEYWORDS = new Set([
  "export",
  "import",
  "from",
  "type",
  "interface",
  "const",
  "let",
  "var",
  "function",
  "async",
  "await",
  "return",
  "if",
  "else",
  "for",
  "of",
  "in",
  "new",
  "try",
  "catch",
  "throw",
  "true",
  "false",
  "null",
  "undefined",
  "void",
]);

function highlightCodeLine(line: string, isScriptLang: boolean): string {
  if (!isScriptLang) {
    return escapeHtml(line);
  }

  const trimmed = line.trimStart();
  if (trimmed.startsWith("//")) {
    return `<span class="tk-cm">${escapeHtml(line)}</span>`;
  }

  const commentIdx = line.indexOf(" //");
  if (commentIdx !== -1) {
    const codePart = line.slice(0, commentIdx);
    const commentPart = line.slice(commentIdx);
    return `${highlightCodeLine(codePart, true)}<span class="tk-cm">${escapeHtml(commentPart)}</span>`;
  }

  const tokenRegex = /(\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let result = "";
  let lastIndex = 0;
  let match: RegExpExecArray | null = null;

  while ((match = tokenRegex.exec(line)) !== null) {
    const start = match.index;
    const word = match[0];
    result += escapeHtml(line.slice(lastIndex, start));
    if (CODE_KEYWORDS.has(word)) {
      result += `<span class="tk-kw">${escapeHtml(word)}</span>`;
    } else {
      result += escapeHtml(word);
    }
    lastIndex = start + word.length;
  }

  result += escapeHtml(line.slice(lastIndex));
  return result;
}

function parseCodeFenceMeta(langRaw: string | undefined): {
  lang: string;
  langLabel: string;
  filename: string;
} {
  const raw = (langRaw ?? "").trim();
  if (!raw) {
    return { lang: "text", langLabel: "Text", filename: "snippet" };
  }

  const parts = raw.split(/\s+/);
  const langKey = (parts[0] ?? "text").toLowerCase();
  const rest = parts.slice(1).join(" ");
  const titleMatch = /(?:title|filename)="([^"]+)"/.exec(rest);
  const filename = titleMatch?.[1] ?? langKey;
  const langLabel = LANG_LABELS[langKey] ?? langKey.toUpperCase();

  return { lang: langKey, langLabel, filename };
}

function resolveLocalImageSources(href: string): {
  readonly avif: string | null;
  readonly webp: string | null;
  readonly fallback: string;
} {
  if (!href.startsWith("/") || !/\.(jpe?g|png)$/i.test(href)) {
    return { avif: null, webp: null, fallback: href };
  }

  const basePath = href.replace(/\.(jpe?g|png)$/i, "");
  const publicDir = join(process.cwd(), "public");
  const avifPath = `${basePath}.avif`;
  const webpPath = `${basePath}.webp`;

  return {
    avif: existsSync(join(publicDir, avifPath.slice(1))) ? avifPath : null,
    webp: existsSync(join(publicDir, webpPath.slice(1))) ? webpPath : null,
    fallback: href,
  };
}

export interface RenderedMarkdown {
  readonly html: string;
  readonly headings: readonly TocHeading[];
}

export function renderMarkdown(markdown: string): RenderedMarkdown {
  const headings: TocHeading[] = [];
  let sectionCounter = 0;

  const instance = new Marked({
    gfm: true,
    breaks: false,
    renderer: {
      heading(this, { tokens, depth }: Tokens.Heading): string {
        const inner = this.parser.parseInline(tokens);
        if (depth === 2) {
          sectionCounter += 1;
          const indexStr = String(sectionCounter).padStart(2, "0");
          const plainText = stripHtmlTags(inner);
          const id = slugify(plainText) || `secao-${indexStr}`;
          headings.push({
            id,
            index: `${indexStr}.`,
            text: plainText,
          });
          return `<h2 id="${escapeHtml(id)}"><span class="sec-num">${indexStr}.</span><span>${inner}</span></h2>\n`;
        }
        return `<h${depth}>${inner}</h${depth}>\n`;
      },

      blockquote(this, { tokens }: Tokens.Blockquote): string {
        const renderedInner = this.parser.parse(tokens).trim();
        const calloutMatch =
          /^<p>\[!(ACCENT|NOTE)\]\s*([^\n<]+)(?:\n|<br\s*\/?>)([\s\S]*?)<\/p>$/.exec(
            renderedInner,
          );
        if (calloutMatch) {
          const tone = calloutMatch[1] === "ACCENT" ? "accent" : "neutral";
          const label = calloutMatch[2].trim();
          const bodyContent = calloutMatch[3].trim();
          return `<aside class="pt-callout" data-tone="${tone}"><span class="pt-callout-label">${label}</span><p class="pt-callout-body">${bodyContent}</p></aside>\n`;
        }
        return `<blockquote class="pt-blockquote">${renderedInner}</blockquote>\n`;
      },

      code({ text, lang }: Tokens.Code): string {
        const meta = parseCodeFenceMeta(lang);
        const isScriptLang =
          meta.lang === "ts" ||
          meta.lang === "typescript" ||
          meta.lang === "js" ||
          meta.lang === "javascript";
        const highlighted = text
          .split("\n")
          .map((line) => highlightCodeLine(line, isScriptLang))
          .join("\n");

        return [
          `<figure class="pt-codeblock">`,
          `<figcaption class="pt-code-bar">`,
          `<span class="pt-code-file">${escapeHtml(meta.filename)}</span>`,
          `<span class="pt-code-lang">${escapeHtml(meta.langLabel)}</span>`,
          `</figcaption>`,
          `<div class="pt-code-body">`,
          `<pre class="pt-code-pre"><code>${highlighted}</code></pre>`,
          `</div>`,
          `</figure>\n`,
        ].join("");
      },

      codespan({ text }: Tokens.Codespan): string {
        return `<code class="inline-code">${escapeHtml(text)}</code>`;
      },

      paragraph(this, { tokens }: Tokens.Paragraph): string {
        if (tokens.length === 1 && tokens[0]?.type === "image") {
          return this.parser.parseInline(tokens);
        }
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      },

      image({ href, title, text }: Tokens.Image): string {
        const sources = resolveLocalImageSources(href);
        const imgTag = `<img src="${escapeHtml(sources.fallback)}" alt="${escapeHtml(text)}" loading="lazy" decoding="async" class="pt-figure-img" />`;
        const media =
          sources.avif || sources.webp
            ? [
                `<picture>`,
                sources.avif
                  ? `<source srcset="${escapeHtml(sources.avif)}" type="image/avif" />`
                  : "",
                sources.webp
                  ? `<source srcset="${escapeHtml(sources.webp)}" type="image/webp" />`
                  : "",
                imgTag,
                `</picture>`,
              ]
                .filter(Boolean)
                .join("")
            : imgTag;
        const caption =
          title && title.trim() !== ""
            ? `<figcaption class="pt-figure-caption">${escapeHtml(title.trim())}</figcaption>`
            : "";

        return `<figure class="pt-figure"><div class="pt-figure-media">${media}</div>${caption}</figure>\n`;
      },

      link(this, { href, title, tokens }: Tokens.Link): string {
        const inner = this.parser.parseInline(tokens);
        const safeHref = escapeHtml(href);
        const titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
        const isExternal = /^https?:\/\//i.test(href);
        const extAttrs = isExternal
          ? ` target="_blank" rel="noopener noreferrer"`
          : "";
        return `<a href="${safeHref}"${titleAttr}${extAttrs}>${inner}</a>`;
      },
    },
  });

  const html = instance.parse(markdown, { async: false });
  return { html, headings };
}
