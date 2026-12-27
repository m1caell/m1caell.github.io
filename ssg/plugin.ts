import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Plugin } from "vite";
import { loadPortfolioData } from "./content.ts";
import { buildAllPages } from "./pages.ts";
import { buildRobotsTxt, buildSitemapXml } from "./sitemap.ts";
import type { GeneratedPage } from "./types.ts";

function normalizeId(id: string): string {
  return id.replace(/\\/g, "/");
}

function toInputKey(outputPath: string): string {
  return outputPath
    .replace(/\.html$/i, "")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

export function portfolioSsgPlugin(): Plugin {
  const rootDir = process.cwd();
  let pageMap = new Map<string, GeneratedPage>();
  let urlMap = new Map<string, GeneratedPage>();
  let pagesList: readonly GeneratedPage[] = [];

  function rebuildPages(): void {
    const data = loadPortfolioData(rootDir);
    pagesList = buildAllPages(data);
    pageMap = new Map();
    urlMap = new Map();

    for (const page of pagesList) {
      const absId = normalizeId(resolve(rootDir, page.outputPath));
      pageMap.set(absId, page);
      urlMap.set(page.urlPath, page);
      urlMap.set(`/${page.outputPath}`, page);
      if (page.urlPath.endsWith("/") && page.urlPath.length > 1) {
        urlMap.set(page.urlPath.slice(0, -1), page);
      }
    }
  }

  return {
    name: "vite-plugin-portfolio-ssg",
    enforce: "pre",

    config() {
      rebuildPages();
      const input: Record<string, string> = {};
      for (const page of pagesList) {
        input[toInputKey(page.outputPath)] = resolve(rootDir, page.outputPath);
      }
      return {
        build: {
          rollupOptions: {
            input,
          },
        },
      };
    },

    buildStart() {
      rebuildPages();
    },

    resolveId(id) {
      const normalized = normalizeId(id);
      if (pageMap.has(normalized)) {
        return normalized;
      }
      if (!normalized.startsWith("/") && !normalized.includes(":")) {
        const asAbs = normalizeId(resolve(rootDir, normalized));
        if (pageMap.has(asAbs)) {
          return asAbs;
        }
      }
      return null;
    },

    load(id) {
      const page = pageMap.get(normalizeId(id));
      if (page) {
        return page.html;
      }
      return null;
    },

    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: buildSitemapXml(pagesList),
        });
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: buildRobotsTxt(),
        });

        const cssAsset = Object.values(bundle).find(
          (item) =>
            item.type === "asset" &&
            item.fileName.endsWith(".css") &&
            !item.fileName.startsWith("admin/"),
        );

        if (cssAsset && cssAsset.type === "asset") {
          this.emitFile({
            type: "asset",
            fileName: "admin/preview.css",
            source: cssAsset.source,
          });
        }
      },
    },

    configureServer(server) {
      const contentDir = join(rootDir, "content");
      server.watcher.add(contentDir);
      server.watcher.on("all", (_event, filePath) => {
        if (normalizeId(filePath).includes("/content/")) {
          rebuildPages();
          server.ws.send({ type: "full-reload", path: "*" });
        }
      });

      server.middlewares.use(async (req, res, next) => {
        const rawUrl = req.url ?? "/";
        const urlObj = new URL(rawUrl, "http://localhost");
        const pathname = urlObj.pathname;

        if (pathname === "/admin") {
          res.statusCode = 302;
          res.setHeader("Location", `/admin/${urlObj.search}`);
          res.end();
          return;
        }

        if (pathname === "/admin/preview.css") {
          req.url = "/src/style.css?direct";
          next();
          return;
        }

        if (pathname === "/admin/" || pathname === "/admin/index.html") {
          const adminHtml = readFileSync(
            join(rootDir, "public", "admin", "index.html"),
            "utf8",
          );
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(adminHtml);
          return;
        }

        if (pathname.startsWith("/admin/")) {
          next();
          return;
        }

        if (pathname === "/sitemap.xml") {
          rebuildPages();
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/xml; charset=utf-8");
          res.end(buildSitemapXml(pagesList));
          return;
        }

        if (pathname === "/robots.txt") {
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          res.end(buildRobotsTxt());
          return;
        }

        const matched = urlMap.get(pathname);
        if (matched) {
          rebuildPages();
          const fresh = urlMap.get(pathname) ?? matched;
          const transformed = await server.transformIndexHtml(
            pathname,
            fresh.html,
          );
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(transformed);
          return;
        }

        next();
      });
    },
  };
}
