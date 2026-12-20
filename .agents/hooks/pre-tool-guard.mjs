import { readFileSync } from "node:fs";

const WRITE_TOOLS = new Set([
  "edit_file",
  "write_file",
  "replace_file_content",
  "multi_replace_file_content",
  "write_to_file",
]);

function respond(payload) {
  process.stdout.write(JSON.stringify(payload));
}

try {
  const raw = readFileSync(0, "utf8").trim();
  if (!raw) {
    respond({});
    process.exit(0);
  }

  const input = JSON.parse(raw);
  const toolName = input?.toolCall?.name ?? "";
  const args = input?.toolCall?.args ?? {};

  if (WRITE_TOOLS.has(toolName)) {
    const filePath =
      args.Path ?? args.path ?? args.TargetFile ?? args.AbsolutePath ?? "";

    if (
      typeof filePath === "string" &&
      /(^|[\\/])old-website([\\/]|$)/.test(filePath)
    ) {
      respond({
        decision: "deny",
        reason:
          "O diretório old-website/ é um arquivo histórico somente leitura. Não edite nem crie arquivos dentro dele.",
      });
      process.exit(0);
    }
  }

  if (toolName === "run_command") {
    const cmd = args.CommandLine ?? args.commandLine ?? args.command ?? "";

    if (
      typeof cmd === "string" &&
      (/\bgit\s+push\b.*\bmaster\b/.test(cmd) ||
        /\bgit\s+push\b.*(--force|\s-f\b)/.test(cmd))
    ) {
      respond({
        decision: "ask",
        reason:
          "Push na branch master (ou force push) afeta diretamente o deploy automático no GitHub Pages. Prefira abrir um Pull Request a partir de uma branch dedicada ou confirme explicitamente.",
      });
      process.exit(0);
    }
  }

  respond({});
} catch {
  respond({});
}
