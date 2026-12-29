// A Claude that has never seen the game plays a level, seeing only the screen (README.md beside this).
//
//   bun run.ts <dist> <out> [--model=sonnet] [--effort=low] [--q=<query>] [--phone=iphone-side] [--port=5200] [--late=12] [--limit=14400] [--turns=400]
//
// It is a `claude -p` of its own in an empty folder, with no tool but `play`, no settings, no CLAUDE.md and no memory. Into <out>: looks.jsonl
// (every look: what it said, pressed, and what the page knew), pics/, stream.jsonl (all it wrote, with its tokens), report.md.
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const opt = (n: string, or: string) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? or;
const [dist, dir] = args.filter((a) => !a.startsWith("--")).map((a) => resolve(a));
if (!dist || !dir) throw new Error("usage: bun run.ts <dist> <out> [--model=sonnet] [--effort=low] [--q=<query>]");
// Where the player sits: a folder with nothing in it, so there is nothing about the game to find.
const home = join(dir, "empty");
mkdirSync(home, { recursive: true });
const pass = ["q", "phone", "port", "late", "limit"].flatMap((n) => (opt(n, "") ? [`--${n}=${opt(n, "")}`] : []));
const mcp = { mcpServers: { game: { command: "bun", args: [join(import.meta.dir, "hands.ts"), dist, dir, ...pass] } } };
const model = opt("model", "sonnet");
const effort = opt("effort", "low");
const began = Date.now();
const claude = Bun.spawn(
  [
    "claude", "-p", "Start playing.", "--model", model, "--effort", effort, "--system-prompt", readFileSync(join(import.meta.dir, "prompt.md"), "utf8"),
    "--tools", "", "--strict-mcp-config", "--mcp-config", JSON.stringify(mcp), "--allowedTools", "mcp__game__play", "--setting-sources", "",
    "--disable-slash-commands", "--no-session-persistence", "--max-turns", opt("turns", "400"), "--output-format", "stream-json", "--verbose"
  ],
  { cwd: home, stdin: "ignore", stdout: "pipe", stderr: "inherit", env: { ...process.env, MCP_TOOL_TIMEOUT: "120000", MCP_TIMEOUT: "60000" } }
);
let result: any = null;
let rest = "";
const text = new TextDecoder();
for await (const chunk of claude.stdout as unknown as AsyncIterable<Uint8Array>) {
  rest += text.decode(chunk, { stream: true });
  const lines = rest.split("\n");
  rest = lines.pop()!;
  for (const l of lines.filter(Boolean)) {
    // Without the pictures: they are in pics/, and a line of them is a megabyte.
    appendFileSync(join(dir, "stream.jsonl"), l.replace(/"data":"[A-Za-z0-9+/=]{200,}"/g, '"data":""') + "\n");
    const m = JSON.parse(l);
    if (m.type === "result") result = m;
  }
}
await claude.exited;
const minutes = ((Date.now() - began) / 60000).toFixed(1);
const cost = `$${result?.total_cost_usd?.toFixed(2)} at API prices`;
writeFileSync(join(dir, "report.md"), `# ${model}, ${effort} effort, ${opt("q", "Rådhuset")}\n\n${minutes} minutes, ${result?.num_turns} turns, ${cost} (${result?.subtype}).\n\n${result?.result ?? "(no report)"}\n`);
console.log(`${dir}: ${minutes} min, ${result?.num_turns} turns, ${cost}, ${result?.subtype}`);
