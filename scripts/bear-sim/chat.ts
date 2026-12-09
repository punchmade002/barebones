// Talk to Bear locally on your Claude subscription (through Claude Code) instead of API credits.
// Same model, system prompt, course map and tools as the live bear-chat function; the knowledge map runs on PGlite.
//
//   python3 scripts/kb_import.py biology --out pipeline/_data/kb      # once, and after content changes
//   deno run -A scripts/bear-sim/chat.ts                               # chat (Ctrl-D to stop)
//   deno run -A scripts/bear-sim/chat.ts "what is a catalyst"          # one message, continuing the last chat
//   options: --new (fresh chat)  --model <id>  --subject <id>  --progress <study-state.json>
//
// Bear's reply goes to stdout; his lookups and the token usage go to stderr.
// Differences from live: tools are named mcp__bear__search etc.; Claude Code adds its own tool-use framing;
// prompt caching and the 5-step cap work Claude Code's way (--max-turns), not index.ts's.
import { MAX_STEPS, MODEL } from "../../supabase/functions/bear-chat/bear.ts";

const ROOT = new URL("../../", import.meta.url).pathname;
const DATA = `${ROOT}pipeline/_data/kb`;
const args = [...Deno.args];
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i < 0 ? null : args.splice(i, 2)[1];
};
const fresh = args.includes("--new") ? (args.splice(args.indexOf("--new"), 1), true) : false;
const model = flag("--model") || MODEL;
const subject = flag("--subject") || "biology";
const progress = flag("--progress");
const message = args.join(" ").trim();

const mapFile = `${DATA}/${subject}-map.json`;
try {
  Deno.statSync(mapFile);
} catch {
  console.error(`No local knowledge map. Run: python3 scripts/kb_import.py ${subject} --out pipeline/_data/kb`);
  Deno.exit(1);
}
// The live function sends these as two system blocks; here they're one file with the map last.
const systemFile = `${DATA}/sim-system-${subject}.txt`;
Deno.writeTextFileSync(systemFile,
  Deno.readTextFileSync(`${ROOT}supabase/functions/bear-chat/system-prompt.txt`) + "\n" + JSON.parse(Deno.readTextFileSync(mapFile)).prompt);
// An empty folder, so Claude Code finds no CLAUDE.md, git status or memory to add.
const cwd = `${DATA}/sim-cwd`;
Deno.mkdirSync(cwd, { recursive: true });
const sessionFile = `${DATA}/sim-session-${subject}.txt`;
let session = fresh ? null : (() => {
  try {
    return Deno.readTextFileSync(sessionFile).trim() || null;
  } catch {
    return null;
  }
})();

const mcp = {
  mcpServers: {
    bear: {
      command: "deno",
      args: ["run", "-A", `${ROOT}scripts/bear-sim/tools-server.ts`],
      env: { BEAR_SUBJECT: subject, ...(progress ? { BEAR_PROGRESS: Deno.realPathSync(progress) } : {}) },
    },
  },
};

async function turn(text: string) {
  const cmd = [
    "-p", text,
    "--model", model,
    "--effort", "low",
    "--system-prompt-file", systemFile,
    "--tools", "", // no built-in tools: only Bear's
    "--mcp-config", JSON.stringify(mcp), "--strict-mcp-config",
    "--allowedTools", "mcp__bear__search", "mcp__bear__get_section", "mcp__bear__get_progress",
    "--setting-sources", "", // none of your settings, hooks or plugins
    "--disable-slash-commands",
    "--max-turns", String(MAX_STEPS),
    "--output-format", "stream-json", "--verbose",
    ...(session ? ["--resume", session] : []),
  ];
  const child = new Deno.Command("claude", { args: cmd, cwd, stdout: "piped", stderr: "inherit" }).spawn();
  let buffer = "";
  let reply = "";
  for await (const chunk of child.stdout.pipeThrough(new TextDecoderStream())) {
    buffer += chunk;
    let nl;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, nl);
      buffer = buffer.slice(nl + 1);
      if (!line.trim()) continue;
      const ev = JSON.parse(line);
      if (ev.type === "system" && ev.subtype === "init") {
        session = ev.session_id;
        const bear = (ev.mcp_servers || []).find((s: { name: string }) => s.name === "bear");
        if (bear?.status !== "connected") console.error(`  ! bear tools: ${bear?.status || "missing"}`);
      }
      for (const block of ev.type === "assistant" ? ev.message?.content || [] : []) {
        if (block.type === "tool_use") console.error(`  → ${String(block.name).replace("mcp__bear__", "")} ${JSON.stringify(block.input)}`);
      }
      if (ev.type === "result") {
        reply = ev.result || `(${ev.subtype})`;
        const u = ev.usage || {};
        console.error(`  [${ev.num_turns} steps, in ${u.input_tokens ?? "?"} + cache ${u.cache_read_input_tokens ?? 0}, out ${u.output_tokens ?? "?"}]`);
      }
    }
  }
  const status = await child.status;
  if (session) Deno.writeTextFileSync(sessionFile, session);
  if (!status.success && !reply) throw new Error(`claude exited ${status.code}`);
  return reply;
}

if (message) {
  console.log(await turn(message));
} else {
  console.error(`Bear (${subject}, ${model}${session ? ", continuing last chat" : ""}). Ctrl-D to stop.`);
  for await (const line of readLines()) {
    if (line.trim()) console.log(`\nBear: ${await turn(line)}\n`);
  }
}

async function* readLines() {
  let buffer = "";
  Deno.stderr.writeSync(new TextEncoder().encode("You: "));
  for await (const chunk of Deno.stdin.readable.pipeThrough(new TextDecoderStream())) {
    buffer += chunk;
    let nl;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      yield buffer.slice(0, nl);
      buffer = buffer.slice(nl + 1);
      Deno.stderr.writeSync(new TextEncoder().encode("You: "));
    }
  }
}
