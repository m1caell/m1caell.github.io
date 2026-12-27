import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { minify } from "html-minifier-terser";
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync, brotliCompressSync, constants } from "node:zlib";
import { portfolioSsgPlugin } from "./ssg/plugin.ts";

/**
 * Plugin de minificação do HTML estático para produção.
 * Reduz espaços desnecessários, comentários e atributos redundantes sem afetar semântica.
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
                /\.(html|css|js|svg|json|txt|xml)$/.test(ext) &&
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
    // base: "/" é necessário para rotas aninhadas (/en/, /blog/<slug>/)
    // e para que /404.html servido pelo GitHub Pages resolva /assets/ e /uploads/.
    base: "/",
    plugins: [
      portfolioSsgPlugin(),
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
        output: {
          entryFileNames: "assets/[name]-[hash].js",
          chunkFileNames: "assets/[name]-[hash].js",
          assetFileNames: "assets/[name]-[hash][extname]",
        },
      },
    },
  };
});
