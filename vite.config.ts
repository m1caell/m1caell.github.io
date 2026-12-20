import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { minify } from "html-minifier-terser";
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, parse, resolve } from "node:path";
import { gzipSync, brotliCompressSync, constants } from "node:zlib";

/**
 * Descobre automaticamente todas as páginas HTML estáticas na raiz do projeto
 * (ex.: index.html, projetos.html, sobre.html) sem incluir subdiretórios como old-website/.
 */
function getHtmlInputs(): Record<string, string> {
  const rootDir = process.cwd();
  const inputs: Record<string, string> = {};

  for (const entry of readdirSync(rootDir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".html")) {
      const { name } = parse(entry.name);
      inputs[name] = resolve(rootDir, entry.name);
    }
  }

  return inputs;
}

/**
 * Plugin de minificação do HTML estático para produção.
 * Reduz espaços desnecessários, comentários e redundant attributes sem afetar semântica.
 */
function htmlMinifyPlugin(): Plugin {
  return {
    name: "vite-plugin-html-minifier",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      async handler(html) {
        return await minify(html, {
          collapseWhitespace: true,
          removeComments: true,
          removeRedundantAttributes: true,
          removeScriptTypeAttributes: true,
          removeStyleLinkTypeAttributes: true,
          useShortDoctype: true,
          minifyCSS: true,
          minifyJS: true,
          keepClosingSlash: true,
          sortAttributes: true,
          sortClassName: false,
        });
      },
    },
  };
}

/**
 * Plugin de pré-compressão Brotli e Gzip para hospedagens estáticas.
 * Gera arquivos .br e .gz durante closeBundle() para máxima performance de transferência (TTFB).
 */
function precompressionPlugin(): Plugin {
  return {
    name: "vite-plugin-precompression",
    apply: "build",
    closeBundle: {
      order: "post",
      sequential: true,
      async handler() {
        const distDir = join(process.cwd(), "dist");

        function processDir(dir: string) {
          const entries = readdirSync(dir, { withFileTypes: true });
          for (const entry of entries) {
            const fullPath = join(dir, entry.name);
            if (entry.isDirectory()) {
              processDir(fullPath);
            } else if (entry.isFile()) {
              const ext = entry.name.toLowerCase();
              if (
                /\.(html|css|js|svg|json|txt)$/.test(ext) &&
                !ext.endsWith(".br") &&
                !ext.endsWith(".gz")
              ) {
                const stat = statSync(fullPath);
                if (stat.size > 512) {
                  const content = readFileSync(fullPath);

                  const br = brotliCompressSync(content, {
                    params: {
                      [constants.BROTLI_PARAM_QUALITY]:
                        constants.BROTLI_MAX_QUALITY,
                    },
                  });
                  writeFileSync(`${fullPath}.br`, br);

                  const gz = gzipSync(content, {
                    level: constants.Z_BEST_COMPRESSION,
                  });
                  writeFileSync(`${fullPath}.gz`, gz);
                }
              }
            }
          }
        }

        try {
          processDir(distDir);
        } catch {
          // Ignora se diretório dist ainda não existir
        }
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  const isProd = mode === "production";

  return {
    base: "./",
    plugins: [
      tailwindcss(),
      isProd && htmlMinifyPlugin(),
      isProd && precompressionPlugin(),
    ].filter(Boolean),
    build: {
      target: "es2022",
      cssMinify: true,
      modulePreload: {
        polyfill: false,
      },
      chunkSizeWarningLimit: 1000,
      reportCompressedSize: true,
      rollupOptions: {
        input: getHtmlInputs(),
        output: {
          entryFileNames: "assets/[name]-[hash].js",
          chunkFileNames: "assets/[name]-[hash].js",
          assetFileNames: "assets/[name]-[hash][extname]",
        },
      },
    },
  };
});
