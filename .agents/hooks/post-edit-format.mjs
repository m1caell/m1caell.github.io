import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SUPPORTED_EXTENSIONS = new Set([
  ".html",
  ".css",
  ".ts",
  ".js",
  ".mjs",
  ".json",
]);

function respond(payload = {}) {
  process.stdout.write(JSON.stringify(payload));
}

try {
  const raw = readFileSync(0, "utf8").trim();
  if (!raw) {
    respond({});
    process.exit(0);
  }

  const input = JSON.parse(raw);
  if (input?.error) {
    respond({});
    process.exit(0);
  }

  const args = input?.toolCall?.args ?? {};
  const targetPath =
    args.Path ?? args.path ?? args.TargetFile ?? args.AbsolutePath ?? "";

  if (typeof targetPath !== "string" || !targetPath) {
    respond({});
    process.exit(0);
  }

  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const repoRoot = path.resolve(scriptDir, "../..");
  const baseCwd =
    typeof input?.cwd === "string" && input.cwd ? input.cwd : repoRoot;
  const resolvedPath = path.isAbsolute(targetPath)
    ? targetPath
    : path.resolve(baseCwd, targetPath);

  if (!existsSync(resolvedPath)) {
    respond({});
    process.exit(0);
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  if (!SUPPORTED_EXTENSIONS.has(ext)) {
    respond({});
    process.exit(0);
  }

  const relPath = path.relative(repoRoot, resolvedPath);
  if (
    relPath.startsWith("..") ||
    /(^|[\\/])(old-website|dist|node_modules)([\\/]|$)/.test(relPath)
  ) {
    respond({});
    process.exit(0);
  }

  const prettierBin = path.join(repoRoot, "node_modules", ".bin", "prettier");
  if (!existsSync(prettierBin)) {
    respond({});
    process.exit(0);
  }

  try {
    execFileSync(prettierBin, ["--write", resolvedPath], {
      cwd: repoRoot,
      stdio: "ignore",
      timeout: 10000,
    });
  } catch {
    // Falha silenciosa para não bloquear ou poluir stdout do hook
  }

  respond({});
} catch {
  respond({});
}
