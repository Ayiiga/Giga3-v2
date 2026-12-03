import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const [address, output = "gigalearn-plugin.zip"] = process.argv.slice(2);
const endpoint = address && URL.canParse(address) ? new URL(address) : null;
if (!endpoint || endpoint.protocol !== "https:" || endpoint.pathname !== "/mcp" ||
    endpoint.username || endpoint.password || endpoint.search || endpoint.hash) {
  throw new Error("Pass the deployed public HTTPS MCP URL as the first argument (https://your-host/mcp).");
}

const outputPath = resolve(output);
const staging = mkdtempSync(join(tmpdir(), "gigalearn-plugin-"));
try {
  mkdirSync(join(staging, "assets"));
  copyFileSync(new URL("./plugin/plugin.json", import.meta.url), join(staging, "plugin.json"));
  copyFileSync(new URL("../../web/public/icons/icon-192.png", import.meta.url), join(staging, "assets/gigalearn.png"));
  writeFileSync(join(staging, "mcp.json"), JSON.stringify({
    $schema: "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
    mcpServers: {
      gigalearn: {
        type: "streamable-http",
        url: endpoint.href,
        extensions: { "com.openai": { auth: { type: "none" } } },
      },
    },
  }, null, 2) + "\n");
  execFileSync("zip", ["-q", join(staging, "plugin.zip"), "plugin.json", "mcp.json", "assets/gigalearn.png"], { cwd: staging });
  copyFileSync(join(staging, "plugin.zip"), outputPath);
  console.log(outputPath);
} finally {
  rmSync(staging, { recursive: true, force: true });
}
