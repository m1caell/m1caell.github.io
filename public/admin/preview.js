/* Preview ao vivo do Decap CMS reaproveitando o CSS compilado oficial do site */
(function () {
  var CMS = window.CMS;
  var createClass = window.createClass;
  var h = window.h;

  if (!CMS || !createClass || !h) return;

  CMS.registerPreviewStyle(
    "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400..700;1,400..600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..600;1,8..60,400..600&family=IBM+Plex+Mono:wght@400;500;600&display=swap",
  );
  CMS.registerPreviewStyle("/admin/preview.css");

  var THEME_STORAGE_KEY = "pt-theme";

  var THEMES = [
    { slug: "default", name: "Mineral", mode: "light", accent: "#1D4E49" },
    { slug: "ink-wash", name: "Ink Wash", mode: "light", accent: "#252525" },
    { slug: "yacht-club", name: "Yacht", mode: "light", accent: "#245F73" },
    {
      slug: "arctic-reflection",
      name: "Arctic",
      mode: "light",
      accent: "#2E6488",
    },
    { slug: "wraith", name: "Wraith", mode: "light", accent: "#047C58" },
    { slug: "dark", name: "Mineral Dark", mode: "dark", accent: "#7EB8AF" },
    { slug: "calcite-dark", name: "Calcite", mode: "dark", accent: "#FD7B41" },
    { slug: "inked-dark", name: "Inked", mode: "dark", accent: "#00ACAC" },
    {
      slug: "urban-nocturne",
      name: "Nocturne",
      mode: "dark",
      accent: "#E2E800",
    },
  ];

  var MONTHS = {
    pt: [
      "Jan",
      "Fev",
      "Mar",
      "Abr",
      "Mai",
      "Jun",
      "Jul",
      "Ago",
      "Set",
      "Out",
      "Nov",
      "Dez",
    ],
    en: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
  };

  var LABELS = {
    pt: {
      backToBlog: "Voltar para o blog",
      blogEyebrow: "01 / BLOG · LEITURA",
      readTimeSuffix: "de leitura",
      readTimeMinutes: "minutos",
      updatedPrefix: "Atualizado em",
      authorLabel: "Autor",
      contextLabel: "Contexto",
      stackLabel: "Stack Principal",
      tocTitle: "Neste artigo",
      detailsTitle: "Ficha técnica",
      publishedLabel: "Publicado",
      readingLabel: "Leitura",
      categoryLabel: "Categoria",
      seriesLabel: "Série",
      contactPrompt: "Dúvidas ou troca técnica sobre este tema?",
      contactCta: "Enviar e-mail →",
      aboutAuthor: "Sobre o autor",
      readArticle: "Ler artigo",
      cardPreviewLabel: "Preview · Card na Home",
      casePreviewLabel: "Preview · Página de Projetos",
      featuredBadge: "Destaque",
      heroEyebrow: "01 / APRESENTAÇÃO",
      ctaProjects: "Ver projetos",
      ctaArticles: "Ler artigos",
      corporateClientsLabel: "Projetos corporativos",
      emailLabel: "E-mail",
      navProjects: "Projetos",
      navBlog: "Blog",
      navAbout: "Sobre",
      footerNote:
        "Pablo Trindade — Engenheiro de Software Sênior · São Leopoldo, RS",
      footerLegal: "© 2026 Pablo Trindade · m1caell",
      paletteLabel: "Paleta",
    },
    en: {
      backToBlog: "Back to blog",
      blogEyebrow: "01 / BLOG · READING",
      readTimeSuffix: "read",
      readTimeMinutes: "minutes",
      updatedPrefix: "Updated",
      authorLabel: "Author",
      contextLabel: "Context",
      stackLabel: "Core Stack",
      tocTitle: "In this article",
      detailsTitle: "Specifications",
      publishedLabel: "Published",
      readingLabel: "Reading time",
      categoryLabel: "Category",
      seriesLabel: "Series",
      contactPrompt: "Questions or technical feedback on this topic?",
      contactCta: "Send email →",
      aboutAuthor: "About the author",
      readArticle: "Read article",
      cardPreviewLabel: "Preview · Home Card",
      casePreviewLabel: "Preview · Projects Page",
      featuredBadge: "Featured",
      heroEyebrow: "01 / OVERVIEW",
      ctaProjects: "View projects",
      ctaArticles: "Read articles",
      corporateClientsLabel: "Enterprise engagements",
      emailLabel: "Email",
      navProjects: "Projects",
      navBlog: "Blog",
      navAbout: "About",
      footerNote:
        "Pablo Trindade — Senior Software Engineer · São Leopoldo, RS, Brazil",
      footerLegal: "© 2026 Pablo Trindade · m1caell",
      paletteLabel: "Palette",
    },
  };

  var CODE_KEYWORDS = {
    export: true,
    import: true,
    from: true,
    type: true,
    interface: true,
    const: true,
    let: true,
    var: true,
    function: true,
    async: true,
    await: true,
    return: true,
    if: true,
    else: true,
    for: true,
    of: true,
    in: true,
    new: true,
    try: true,
    catch: true,
    throw: true,
    true: true,
    false: true,
    null: true,
    undefined: true,
    void: true,
  };

  var LANG_LABELS = {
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

  function getThemeBySlug(slug) {
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].slug === slug) return THEMES[i];
    }
    return THEMES[0];
  }

  function getInitialTheme() {
    try {
      var saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved) {
        for (var i = 0; i < THEMES.length; i++) {
          if (THEMES[i].slug === saved) return saved;
        }
      }
    } catch (err) {
      // Ignora erro de acesso ao localStorage
    }
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return "dark";
    }
    return "default";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugify(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function detectLocale(entry) {
    if (!entry) return "pt";
    var locale = entry.get("locale");
    if (locale === "en" || locale === "pt") return locale;
    var slug = String(entry.get("slug") || "");
    if (slug === "site-en") return "en";
    var path = String(entry.get("path") || "");
    if (/\/en\/|\/en\.json$/i.test(path)) return "en";
    return "pt";
  }

  function toArray(value) {
    if (!value) return [];
    if (typeof value.toJS === "function") return value.toJS();
    if (Array.isArray(value)) return value;
    return [];
  }

  function formatDateValue(value) {
    if (!value) return "";
    if (value instanceof Date && !isNaN(value.getTime())) {
      return value.toISOString().slice(0, 10);
    }
    return String(value);
  }

  function formatShortDate(iso, locale) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || "").trim());
    if (!m) return String(iso || "");
    var monthIndex = Number(m[2]) - 1;
    if (monthIndex < 0 || monthIndex > 11) return String(iso || "");
    var list = MONTHS[locale] || MONTHS.pt;
    var day = String(Number(m[3]));
    return locale === "pt"
      ? day + " " + list[monthIndex] + " " + m[1]
      : list[monthIndex] + " " + day + ", " + m[1];
  }

  function formatMonthYear(iso, locale) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || "").trim());
    if (!m) return String(iso || "");
    var monthIndex = Number(m[2]) - 1;
    if (monthIndex < 0 || monthIndex > 11) return String(iso || "");
    var list = MONTHS[locale] || MONTHS.pt;
    return list[monthIndex] + " " + m[1];
  }

  function renderInline(raw) {
    var out = escapeHtml(raw);
    out = out.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_match, text, url) {
      var isExt = /^https?:\/\//i.test(url);
      return (
        '<a href="' +
        url +
        '"' +
        (isExt ? ' target="_blank" rel="noopener noreferrer"' : "") +
        ">" +
        text +
        "</a>"
      );
    });
    return out;
  }

  function highlightCodeLine(line, isScript) {
    if (!isScript) return escapeHtml(line);
    var trimmed = line.replace(/^\s+/, "");
    if (trimmed.indexOf("//") === 0) {
      return '<span class="tk-cm">' + escapeHtml(line) + "</span>";
    }
    var commentIdx = line.indexOf(" //");
    if (commentIdx !== -1) {
      return (
        highlightCodeLine(line.slice(0, commentIdx), true) +
        '<span class="tk-cm">' +
        escapeHtml(line.slice(commentIdx)) +
        "</span>"
      );
    }
    var result = "";
    var lastIdx = 0;
    var re = /\b[A-Za-z_][A-Za-z0-9_]*\b/g;
    var match;
    while ((match = re.exec(line)) !== null) {
      result += escapeHtml(line.slice(lastIdx, match.index));
      var word = match[0];
      if (CODE_KEYWORDS[word]) {
        result += '<span class="tk-kw">' + escapeHtml(word) + "</span>";
      } else {
        result += escapeHtml(word);
      }
      lastIdx = match.index + word.length;
    }
    result += escapeHtml(line.slice(lastIdx));
    return result;
  }

  function renderMarkdown(markdown) {
    var src = String(markdown || "").replace(/\r\n/g, "\n");
    var lines = src.split("\n");
    var htmlParts = [];
    var headings = [];
    var secNum = 0;
    var i = 0;

    while (i < lines.length) {
      var line = lines[i];

      if (/^\s*$/.test(line)) {
        i++;
        continue;
      }

      var fenceMatch = /^```(.*)$/.exec(line);
      if (fenceMatch) {
        var meta = (fenceMatch[1] || "").trim();
        var parts = meta ? meta.split(/\s+/) : [];
        var langKey = (parts[0] || "text").toLowerCase();
        var titleMatch = /(?:title|filename)="([^"]+)"/.exec(
          parts.slice(1).join(" "),
        );
        var filename = titleMatch ? titleMatch[1] : langKey;
        var langLabel = LANG_LABELS[langKey] || langKey.toUpperCase();
        var isScript =
          langKey === "ts" ||
          langKey === "typescript" ||
          langKey === "js" ||
          langKey === "javascript";

        var codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(highlightCodeLine(lines[i], isScript));
          i++;
        }
        i++;

        htmlParts.push(
          '<figure class="pt-codeblock">' +
            '<figcaption class="pt-code-bar">' +
            '<span class="pt-code-file">' +
            escapeHtml(filename) +
            "</span>" +
            '<span class="pt-code-lang">' +
            escapeHtml(langLabel) +
            "</span>" +
            "</figcaption>" +
            '<div class="pt-code-body">' +
            '<pre class="pt-code-pre"><code>' +
            codeLines.join("\n") +
            "</code></pre>" +
            "</div>" +
            "</figure>",
        );
        continue;
      }

      if (/^##\s+/.test(line)) {
        secNum++;
        var idxStr = (secNum < 10 ? "0" : "") + secNum;
        var headingText = line.replace(/^##\s+/, "").trim();
        var id = slugify(headingText) || "secao-" + idxStr;
        headings.push({ id: id, index: idxStr + ".", text: headingText });
        htmlParts.push(
          '<h2 id="' +
            escapeHtml(id) +
            '"><span class="sec-num">' +
            idxStr +
            ".</span><span>" +
            renderInline(headingText) +
            "</span></h2>",
        );
        i++;
        continue;
      }

      if (/^###\s+/.test(line)) {
        htmlParts.push(
          "<h3>" + renderInline(line.replace(/^###\s+/, "").trim()) + "</h3>",
        );
        i++;
        continue;
      }

      if (/^>\s?/.test(line)) {
        var quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        var firstQuote = quoteLines[0] || "";
        var calloutMatch = /^\[!(ACCENT|NOTE)\]\s*(.+)$/.exec(
          firstQuote.trim(),
        );
        if (calloutMatch) {
          var tone = calloutMatch[1] === "ACCENT" ? "accent" : "neutral";
          var label = calloutMatch[2].trim();
          var bodyText = quoteLines.slice(1).join(" ").trim();
          htmlParts.push(
            '<aside class="pt-callout" data-tone="' +
              tone +
              '">' +
              '<span class="pt-callout-label">' +
              renderInline(label) +
              "</span>" +
              '<p class="pt-callout-body">' +
              renderInline(bodyText) +
              "</p>" +
              "</aside>",
          );
        } else {
          htmlParts.push(
            '<blockquote class="pt-blockquote"><p>' +
              renderInline(quoteLines.join(" ").trim()) +
              "</p></blockquote>",
          );
        }
        continue;
      }

      if (/^-\s+/.test(line)) {
        var ulItems = [];
        while (i < lines.length && /^-\s+/.test(lines[i])) {
          ulItems.push(
            "<li>" + renderInline(lines[i].replace(/^-\s+/, "")) + "</li>",
          );
          i++;
        }
        htmlParts.push("<ul>" + ulItems.join("") + "</ul>");
        continue;
      }

      if (/^\d+\.\s+/.test(line)) {
        var olItems = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
          olItems.push(
            "<li>" + renderInline(lines[i].replace(/^\d+\.\s+/, "")) + "</li>",
          );
          i++;
        }
        htmlParts.push("<ol>" + olItems.join("") + "</ol>");
        continue;
      }

      var paraLines = [];
      while (
        i < lines.length &&
        !/^\s*$/.test(lines[i]) &&
        !/^(##|###|>|-|\d+\.|```)/.test(lines[i])
      ) {
        paraLines.push(lines[i]);
        i++;
      }
      if (paraLines.length > 0) {
        htmlParts.push(
          "<p>" + renderInline(paraLines.join(" ").trim()) + "</p>",
        );
      } else {
        i++;
      }
    }

    return { html: htmlParts.join("\n"), headings: headings };
  }

  function arrowRightSvg(className) {
    return h(
      "svg",
      {
        className: className || "pt-btn-arrow",
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
      h("path", { d: "M3 8h10M9 4l4 4-4 4" }),
    );
  }

  function arrowUpRightSvg(className) {
    return h(
      "svg",
      {
        className: className || "pt-project-arrow",
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
      },
      h("path", { d: "M5 11L11 5M6 5h5v5" }),
    );
  }

  var PreviewShell = createClass({
    getInitialState: function () {
      return { theme: getInitialTheme() };
    },
    selectTheme: function (slug) {
      this.setState({ theme: slug });
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, slug);
      } catch (err) {
        // Ignora erro de acesso ao localStorage
      }
    },
    render: function () {
      var self = this;
      var activeTheme = getThemeBySlug(this.state.theme);
      var locale = this.props.locale || "pt";
      var t = LABELS[locale] || LABELS.pt;

      return h(
        "div",
        {
          className: "cms-preview-root",
          "data-theme": activeTheme.slug,
          "data-theme-mode": activeTheme.mode,
        },
        h(
          "div",
          { className: "cms-preview-toolbar" },
          h("span", { className: "cms-preview-toolbar-label" }, t.paletteLabel),
          h(
            "div",
            { className: "cms-preview-theme-list", role: "group" },
            THEMES.map(function (theme) {
              var isSelected = theme.slug === activeTheme.slug;
              return h(
                "button",
                {
                  key: theme.slug,
                  type: "button",
                  className: "cms-preview-theme-btn",
                  "aria-pressed": isSelected ? "true" : "false",
                  onClick: function () {
                    self.selectTheme(theme.slug);
                  },
                },
                h("span", {
                  className: "cms-preview-swatch",
                  style: { background: theme.accent },
                  "aria-hidden": "true",
                }),
                theme.name,
              );
            }),
          ),
        ),
        h("div", { className: "page-shell" }, this.props.children),
      );
    },
  });

  var BlogPreview = createClass({
    render: function () {
      var entry = this.props.entry;
      var locale = detectLocale(entry);
      var t = LABELS[locale] || LABELS.pt;
      var data = entry.get("data");

      var title = (data && data.get("title")) || "Sem título";
      var excerpt = (data && data.get("excerpt")) || "";
      var category = (data && data.get("category")) || "Arquitetura";
      var series = (data && data.get("series")) || "—";
      var dateRaw = formatDateValue(data && data.get("date"));
      var updatedRaw =
        formatDateValue(data && data.get("updatedAt")) || dateRaw;
      var readTime = (data && data.get("readTime")) || 5;
      var authorRole = (data && data.get("authorRole")) || "";
      var context = (data && data.get("context")) || "—";
      var stackSummary = (data && data.get("stackSummary")) || "—";
      var tags = toArray(data && data.get("tags"));
      var body = (data && data.get("body")) || "";

      var rendered = renderMarkdown(body);
      var formattedDate = formatShortDate(dateRaw, locale);
      var updatedMonthYear = formatMonthYear(updatedRaw, locale);
      var metaLine =
        formattedDate +
        " · " +
        readTime +
        " min " +
        t.readTimeSuffix +
        (updatedMonthYear
          ? " · " + t.updatedPrefix + " " + updatedMonthYear
          : "");

      return h(
        PreviewShell,
        { locale: locale },
        h(
          "div",
          {
            role: "progressbar",
            "aria-valuenow": 34,
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            className: "h-[2px] w-full bg-[var(--color-border)]",
          },
          h("div", { className: "h-full w-1/3 bg-[var(--color-accent)]" }),
        ),
        h(
          "header",
          {
            className:
              "border-b border-[var(--color-border)] pt-7 pb-8 md:pt-10 md:pb-12",
          },
          h(
            "div",
            {
              className: "mb-5 flex items-center justify-between gap-3 md:mb-7",
            },
            h(
              "span",
              { className: "back-link" },
              h(
                "svg",
                {
                  width: 15,
                  height: 15,
                  viewBox: "0 0 16 16",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                },
                h("path", { d: "M13 8H3M7 4L3 8l4 4" }),
              ),
              h("span", null, t.backToBlog),
            ),
            h(
              "span",
              {
                className:
                  "font-mono text-xs tracking-[0.06em] whitespace-nowrap text-[var(--color-accent)] uppercase md:tracking-[0.08em]",
              },
              t.blogEyebrow,
            ),
          ),
          h(
            "div",
            {
              className:
                "mb-4 flex flex-wrap items-center gap-2.5 md:mb-5 md:gap-3.5",
            },
            h("span", { className: "pt-tag", "data-tone": "accent" }, category),
            h(
              "span",
              { className: "font-mono text-xs text-[var(--color-ink-muted)]" },
              metaLine,
            ),
          ),
          h(
            "h1",
            {
              className:
                "max-w-[880px] text-balance font-display text-[36px] leading-[1.18] font-medium tracking-[-0.02em] text-[var(--color-ink)] md:text-[52px] md:leading-[1.12]",
            },
            title,
          ),
          h(
            "p",
            {
              className:
                "mt-4 max-w-[720px] text-pretty text-base leading-[1.6] text-[var(--color-ink-muted)] md:mt-5 md:text-lg",
            },
            excerpt,
          ),
          h(
            "div",
            {
              className:
                "mt-7 grid grid-cols-1 border-t border-[var(--color-border)] md:mt-10 md:grid-cols-3 md:pt-6",
            },
            h(
              "div",
              { className: "spec-item" },
              h(
                "span",
                {
                  className:
                    "block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase",
                },
                t.authorLabel,
              ),
              h(
                "span",
                {
                  className:
                    "mt-1.5 block text-sm font-medium text-[var(--color-ink)]",
                },
                "Pablo Trindade" + (authorRole ? " · " + authorRole : ""),
              ),
            ),
            h(
              "div",
              { className: "spec-item" },
              h(
                "span",
                {
                  className:
                    "block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase",
                },
                t.contextLabel,
              ),
              h(
                "span",
                {
                  className:
                    "mt-1.5 block text-sm font-medium text-[var(--color-ink)]",
                },
                context,
              ),
            ),
            h(
              "div",
              { className: "spec-item" },
              h(
                "span",
                {
                  className:
                    "block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase",
                },
                t.stackLabel,
              ),
              h(
                "span",
                {
                  className:
                    "mt-1.5 block text-sm font-medium text-[var(--color-ink)]",
                },
                stackSummary,
              ),
            ),
          ),
        ),
        h(
          "div",
          {
            className:
              "grid grid-cols-1 items-start gap-8 py-8 pb-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16 lg:py-14 lg:pb-[72px]",
          },
          h(
            "article",
            { className: "prose min-w-0" },
            h("div", { dangerouslySetInnerHTML: { __html: rendered.html } }),
            h(
              "div",
              {
                className:
                  "mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6",
              },
              h(
                "div",
                { className: "flex flex-wrap gap-2" },
                tags.map(function (tag, i) {
                  return h(
                    "span",
                    { key: i, className: "pt-tag", "data-tone": "neutral" },
                    String(tag),
                  );
                }),
              ),
            ),
            h(
              "section",
              {
                className:
                  "mt-9 flex flex-col gap-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-7",
              },
              h(
                "span",
                {
                  className:
                    "font-mono text-xs tracking-[0.08em] text-[var(--color-accent)] uppercase",
                },
                t.aboutAuthor,
              ),
              h(
                "h3",
                {
                  className:
                    "m-0 font-sans text-xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]",
                },
                "Pablo Trindade",
              ),
              h(
                "p",
                {
                  className:
                    "m-0 text-sm leading-[1.6] text-[var(--color-ink-muted)]",
                },
                locale === "pt"
                  ? "Engenheiro de Software Sênior na CWI Software (São Leopoldo, RS), atuando desde 2018 em sistemas distribuídos, plataformas multiplataforma e soluções com IA."
                  : "Senior Software Engineer at CWI Software (São Leopoldo, Brazil), working since 2018 on distributed systems, cross-platform products, and AI-powered solutions.",
              ),
            ),
          ),
          h(
            "aside",
            { className: "flex flex-col gap-6" },
            rendered.headings.length > 0
              ? h(
                  "div",
                  null,
                  h(
                    "span",
                    {
                      className:
                        "mb-3 block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase",
                    },
                    t.tocTitle,
                  ),
                  h(
                    "nav",
                    {
                      className:
                        "flex flex-col border-l border-[var(--color-border)]",
                    },
                    rendered.headings.map(function (heading, idx) {
                      return h(
                        "a",
                        {
                          key: heading.id,
                          className: "toc-link",
                          href: "#" + heading.id,
                          "data-active": idx === 0 ? "true" : "false",
                        },
                        heading.index + " " + heading.text,
                      );
                    }),
                  ),
                )
              : null,
            h(
              "div",
              {
                className:
                  "flex flex-col gap-3.5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5",
              },
              h(
                "span",
                {
                  className:
                    "font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase",
                },
                t.detailsTitle,
              ),
              h(
                "dl",
                { className: "flex flex-col gap-3 font-mono text-xs" },
                h(
                  "div",
                  {
                    className:
                      "flex justify-between gap-3 border-t border-[var(--color-border)] pt-2.5",
                  },
                  h(
                    "dt",
                    { className: "text-[var(--color-ink-muted)]" },
                    t.publishedLabel,
                  ),
                  h(
                    "dd",
                    { className: "text-right text-[var(--color-ink)]" },
                    formattedDate,
                  ),
                ),
                h(
                  "div",
                  {
                    className:
                      "flex justify-between gap-3 border-t border-[var(--color-border)] pt-2.5",
                  },
                  h(
                    "dt",
                    { className: "text-[var(--color-ink-muted)]" },
                    t.readingLabel,
                  ),
                  h(
                    "dd",
                    { className: "text-right text-[var(--color-ink)]" },
                    readTime + " " + t.readTimeMinutes,
                  ),
                ),
                h(
                  "div",
                  {
                    className:
                      "flex justify-between gap-3 border-t border-[var(--color-border)] pt-2.5",
                  },
                  h(
                    "dt",
                    { className: "text-[var(--color-ink-muted)]" },
                    t.categoryLabel,
                  ),
                  h(
                    "dd",
                    { className: "text-right text-[var(--color-accent)]" },
                    category,
                  ),
                ),
                h(
                  "div",
                  {
                    className:
                      "flex justify-between gap-3 border-t border-[var(--color-border)] pt-2.5",
                  },
                  h(
                    "dt",
                    { className: "text-[var(--color-ink-muted)]" },
                    t.seriesLabel,
                  ),
                  h(
                    "dd",
                    { className: "text-right text-[var(--color-ink)]" },
                    series,
                  ),
                ),
              ),
            ),
            h(
              "div",
              {
                className:
                  "flex flex-col gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-5",
              },
              h(
                "p",
                {
                  className:
                    "text-sm leading-[1.5] text-[var(--color-ink-muted)]",
                },
                t.contactPrompt,
              ),
              h(
                "span",
                {
                  className:
                    "action-link self-start pl-0 text-[var(--color-accent)]",
                },
                t.contactCta,
              ),
            ),
          ),
        ),
      );
    },
  });

  var ProjectPreview = createClass({
    render: function () {
      var entry = this.props.entry;
      var locale = detectLocale(entry);
      var t = LABELS[locale] || LABELS.pt;
      var data = entry.get("data");

      var title = (data && data.get("title")) || "Sem título";
      var client = (data && data.get("client")) || "Cliente · CWI";
      var period = (data && data.get("period")) || "2024 — Atual";
      var role = (data && data.get("role")) || "Eng. de Software Sênior";
      var featured = Boolean(data && data.get("featured"));
      var summary = (data && data.get("summary")) || "";
      var highlight = (data && data.get("highlight")) || "";
      var tags = toArray(data && data.get("tags"));
      var body = (data && data.get("body")) || "";

      var rendered = renderMarkdown(body);

      return h(
        PreviewShell,
        { locale: locale },
        h(
          "div",
          { className: "flex flex-col gap-10 py-10" },
          h(
            "section",
            null,
            h(
              "span",
              {
                className:
                  "mb-3 block font-mono text-xs tracking-[0.08em] text-[var(--color-accent)] uppercase",
              },
              t.cardPreviewLabel,
            ),
            h(
              "div",
              { className: "max-w-[540px]" },
              h(
                "div",
                { className: "pt-project-card" },
                h(
                  "div",
                  { className: "pt-project-head" },
                  h(
                    "div",
                    { className: "pt-project-origin" },
                    h("span", { className: "pt-project-client" }, client),
                    h(
                      "span",
                      { className: "pt-project-dot", "aria-hidden": "true" },
                      "·",
                    ),
                    h("span", { className: "pt-project-period" }, period),
                  ),
                  h(
                    "div",
                    { className: "pt-project-head-right" },
                    h("span", { className: "pt-project-role" }, role),
                    arrowUpRightSvg("pt-project-arrow"),
                  ),
                ),
                h(
                  "div",
                  { className: "pt-project-body" },
                  h("h3", { className: "pt-project-title" }, title),
                  h("p", { className: "pt-project-summary" }, summary),
                  h("p", { className: "pt-project-highlight" }, highlight),
                  h(
                    "div",
                    { className: "pt-project-tags" },
                    tags.map(function (tag, i) {
                      return h(
                        "span",
                        { key: i, className: "pt-tag", "data-tone": "neutral" },
                        String(tag),
                      );
                    }),
                  ),
                ),
              ),
            ),
          ),
          h(
            "section",
            null,
            h(
              "span",
              {
                className:
                  "mb-3 block font-mono text-xs tracking-[0.08em] text-[var(--color-accent)] uppercase",
              },
              t.casePreviewLabel,
            ),
            h(
              "article",
              {
                className:
                  "overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]",
              },
              h(
                "div",
                {
                  className:
                    "flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface-muted)] px-5 py-3.5 md:px-7",
                },
                h(
                  "div",
                  {
                    className:
                      "flex flex-wrap items-center gap-2 font-mono text-xs",
                  },
                  h(
                    "span",
                    {
                      className:
                        "font-medium tracking-[0.04em] text-[var(--color-ink)] uppercase",
                    },
                    client,
                  ),
                  h(
                    "span",
                    { className: "text-[var(--color-ink-muted)] opacity-60" },
                    "·",
                  ),
                  h(
                    "span",
                    { className: "text-[var(--color-ink-muted)]" },
                    period,
                  ),
                ),
                h(
                  "div",
                  { className: "flex items-center gap-2" },
                  featured
                    ? h(
                        "span",
                        { className: "pt-tag", "data-tone": "accent" },
                        t.featuredBadge,
                      )
                    : null,
                  h("span", { className: "pt-project-role" }, role),
                ),
              ),
              h(
                "div",
                { className: "p-6 md:p-8" },
                h(
                  "h2",
                  {
                    className:
                      "font-sans text-[22px] leading-[1.3] font-semibold tracking-[-0.02em] text-[var(--color-ink)] md:text-[26px]",
                  },
                  title,
                ),
                h(
                  "p",
                  {
                    className:
                      "mt-3 max-w-[760px] text-base leading-[1.6] text-[var(--color-ink-muted)]",
                  },
                  summary,
                ),
                h(
                  "p",
                  {
                    className:
                      "mt-4 border-l-2 border-[var(--color-accent)] py-0.5 pl-3.5 text-sm leading-[1.55] text-[var(--color-ink)]",
                  },
                  highlight,
                ),
                h("div", {
                  className: "prose mt-6 max-w-[760px]",
                  dangerouslySetInnerHTML: { __html: rendered.html },
                }),
                h(
                  "div",
                  {
                    className:
                      "mt-6 flex flex-wrap gap-2 border-t border-[var(--color-border)] pt-5",
                  },
                  tags.map(function (tag, i) {
                    return h(
                      "span",
                      { key: i, className: "pt-tag", "data-tone": "neutral" },
                      String(tag),
                    );
                  }),
                ),
              ),
            ),
          ),
        ),
      );
    },
  });

  var SitePreview = createClass({
    render: function () {
      var entry = this.props.entry;
      var locale = detectLocale(entry);
      var t = LABELS[locale] || LABELS.pt;
      var data = entry.get("data");

      var name = (data && data.get("name")) || "Pablo Trindade";
      var handle = (data && data.get("handle")) || "/ m1caell";
      var locationBadge = (data && data.get("locationBadge")) || "";
      var heroLeadPrefix = (data && data.get("heroLeadPrefix")) || "";
      var heroLeadEmphasis = (data && data.get("heroLeadEmphasis")) || "";
      var heroLeadSuffix = (data && data.get("heroLeadSuffix")) || "";
      var heroBio = (data && data.get("heroBio")) || "";
      var authorBio = (data && data.get("authorBio")) || "";
      var portrait = data && data.get("portrait");
      var portraitSrc = portrait
        ? String(this.props.getAsset(portrait))
        : "/uploads/pablo-trindade.jpg";
      var specs = toArray(data && data.get("specs"));
      var corporateClients = (data && data.get("corporateClients")) || "";
      var social = data && data.get("social");
      var github = (social && social.get("github")) || "#";
      var linkedin = (social && social.get("linkedin")) || "#";
      var codepen = (social && social.get("codepen")) || "#";
      var email = (social && social.get("email")) || "";

      return h(
        PreviewShell,
        { locale: locale },
        h(
          "header",
          { className: "pt-header" },
          h(
            "span",
            { className: "pt-brand" },
            h("span", null, name),
            h("span", { className: "pt-brand-handle" }, handle),
          ),
          h(
            "nav",
            { className: "pt-nav" },
            h("span", { className: "pt-nav-link pt-nav-item" }, t.navProjects),
            h("span", { className: "pt-nav-link pt-nav-item" }, t.navBlog),
            h("span", { className: "pt-nav-link pt-nav-item" }, t.navAbout),
            h(
              "span",
              { className: "pt-nav-link pt-nav-item pt-nav-ext" },
              "GitHub ↗",
            ),
          ),
        ),
        h(
          "section",
          { className: "pt-12 pb-10 md:pt-20 md:pb-16" },
          h(
            "div",
            {
              className:
                "mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center md:mb-9",
            },
            h(
              "span",
              {
                className:
                  "font-mono text-xs tracking-[0.08em] text-[var(--color-accent)] uppercase",
              },
              t.heroEyebrow,
            ),
            h(
              "span",
              {
                className:
                  "inline-flex items-center gap-2 rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-xs text-[var(--color-ink-muted)] md:px-3.5",
              },
              h("span", {
                className:
                  "inline-block h-[7px] w-[7px] rounded-[var(--radius-full)] bg-[var(--color-accent)]",
                "aria-hidden": "true",
              }),
              locationBadge,
            ),
          ),
          h(
            "div",
            {
              className:
                "grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_320px] md:gap-14",
            },
            h(
              "div",
              null,
              h(
                "h1",
                {
                  className:
                    "font-sans text-[36px] leading-[1.15] font-semibold tracking-[-0.025em] text-[var(--color-ink)] md:text-[52px] md:leading-[1.12] md:tracking-[-0.03em]",
                },
                name,
              ),
              h(
                "p",
                {
                  className:
                    "mt-3.5 text-balance font-sans text-[22px] leading-[1.32] font-medium tracking-[-0.015em] text-[var(--color-ink)] md:text-[28px] md:leading-[1.3] md:tracking-[-0.02em]",
                },
                heroLeadPrefix,
                h(
                  "em",
                  {
                    className:
                      "font-display font-normal italic text-[var(--color-accent)]",
                  },
                  heroLeadEmphasis,
                ),
                heroLeadSuffix,
              ),
              h(
                "p",
                {
                  className:
                    "mt-4.5 text-sm leading-[1.6] text-[var(--color-ink-muted)] md:mt-5 md:text-base",
                },
                heroBio,
              ),
              h(
                "div",
                {
                  className: "mt-7 flex flex-wrap items-center gap-3 md:mt-8",
                },
                h(
                  "span",
                  { className: "pt-btn", "data-variant": "primary" },
                  h("span", null, t.ctaProjects),
                  arrowRightSvg("pt-btn-arrow"),
                ),
                h(
                  "span",
                  { className: "pt-btn", "data-variant": "secondary" },
                  h("span", null, t.ctaArticles),
                  arrowRightSvg("pt-btn-arrow"),
                ),
                h(
                  "nav",
                  {
                    className:
                      "flex w-full flex-wrap items-center gap-4 pt-1 md:ml-2 md:w-auto md:gap-3 md:border-l md:border-[var(--color-border)] md:pt-0 md:pl-4",
                  },
                  h("a", { className: "social-link", href: github }, "GitHub"),
                  h(
                    "a",
                    { className: "social-link", href: linkedin },
                    "LinkedIn",
                  ),
                  h(
                    "a",
                    { className: "social-link", href: codepen },
                    "CodePen",
                  ),
                  h(
                    "a",
                    { className: "social-link", href: "mailto:" + email },
                    t.emailLabel,
                  ),
                ),
              ),
            ),
            h(
              "figure",
              {
                className:
                  "rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3",
              },
              h(
                "div",
                {
                  className:
                    "aspect-square w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-muted)]",
                },
                h("img", {
                  src: portraitSrc,
                  alt: name,
                  className:
                    "block h-full w-full origin-[50%_24%] scale-[1.12] object-cover object-[50%_14%]",
                }),
              ),
              h(
                "figcaption",
                {
                  className:
                    "flex items-center justify-between gap-2 px-0.5 pt-2.5 font-mono text-xs tracking-[0.04em] text-[var(--color-ink-muted)]",
                },
                h("span", null, name.toUpperCase()),
                h(
                  "span",
                  { className: "text-[var(--color-accent)]" },
                  "RS · BR",
                ),
              ),
            ),
          ),
          h(
            "div",
            {
              className:
                "mt-8 grid grid-cols-1 border-y border-[var(--color-border)] md:mt-16 md:grid-cols-3 md:py-6",
            },
            specs.map(function (spec, i) {
              return h(
                "div",
                { key: i, className: "spec-item" },
                h(
                  "span",
                  {
                    className:
                      "block font-mono text-xs tracking-[0.08em] text-[var(--color-ink-muted)] uppercase",
                  },
                  spec && spec.label ? String(spec.label) : "",
                ),
                h(
                  "span",
                  {
                    className:
                      "mt-1.5 block text-sm font-medium text-[var(--color-ink)]",
                  },
                  spec && spec.value ? String(spec.value) : "",
                ),
              );
            }),
          ),
          h(
            "p",
            {
              className:
                "mt-4 font-mono text-xs leading-[1.6] text-[var(--color-ink-muted)]",
            },
            t.corporateClientsLabel + ": " + corporateClients,
          ),
          h(
            "section",
            {
              className:
                "mt-10 flex flex-col gap-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-7",
            },
            h(
              "span",
              {
                className:
                  "font-mono text-xs tracking-[0.08em] text-[var(--color-accent)] uppercase",
              },
              t.aboutAuthor,
            ),
            h(
              "h3",
              {
                className:
                  "m-0 font-sans text-xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]",
              },
              name,
            ),
            h(
              "p",
              {
                className:
                  "m-0 text-sm leading-[1.6] text-[var(--color-ink-muted)]",
              },
              authorBio,
            ),
          ),
        ),
        h(
          "footer",
          { className: "pt-footer" },
          h(
            "div",
            { className: "pt-footer-copy" },
            h("p", { className: "pt-footer-note" }, t.footerNote),
            h("p", { className: "pt-footer-legal" }, t.footerLegal),
          ),
        ),
      );
    },
  });

  CMS.registerPreviewTemplate("blog", BlogPreview);
  CMS.registerPreviewTemplate("projects", ProjectPreview);
  CMS.registerPreviewTemplate("site-pt", SitePreview);
  CMS.registerPreviewTemplate("site-en", SitePreview);
  CMS.registerPreviewTemplate("site", SitePreview);
})();
