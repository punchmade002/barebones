// Talk to Bear locally on your Claude subscription (through Claude Code) instead of API credits.
// Same model, system prompt, course map and tools as the live bear-chat function; the knowledge map runs on PGlite.
//
//   python3 scripts/kb_import.py biology --out pipeline/_data/kb      # once, and after content changes
//   deno run -A scripts/bear-sim/chat.ts                               # chat (Ctrl-D to stop)
//   deno run -A scripts/bear-sim/chat.ts "what is a catalyst"          # one message, continuing the last chat
//   options: --new (fresh chat)  --model <id>  --subject <id>  --progress <study-state.json>
//
// Bear's reply goes to stdout; his lookups, token usage and any errors go to stderr.
// Differences from live, so read results with these in mind:
// - Claude Code adds its own framing: an environment block, today's date, the model's name, a token budget reminder,
//   your account email (from the login itself), and some tool-use guidance. Tools are named mcp__bear__search etc. Your settings, hooks, plugins, CLAUDE.md and
//   memory are kept out (empty folder outside any repo, scrubbed environment, auto-memory off).
// - A continued chat carries Bear's earlier lookups and isn't cut to 20 messages; live sends only the text of the
//   chat. For a faithful test of one question, use --new.
// - Live forces a no-tools answer on step 5; here a 5th lookup ends the turn and prints LOST (marked on stderr).
// - Token counts are Claude Code's, not the live function's: use the live usage log for real cost.
import { LOST, MAX_STEPS, MODEL, REFUSED } from "../../supabase/functions/bear-chat/bear.ts";

const ROOT = decodeURIComponent(new URL("../../", import.meta.url).pathname);
const DATA = `${ROOT}pipeline/_data/kb`;
const MAX_MESSAGE_CHARS = 4000; // as index.ts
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
// Outside any git repo, or Claude Code loads that repo's auto-memory. Fixed path: --resume finds sessions by folder.
const cwd = `${(Deno.env.get("TMPDIR") || "/tmp").replace(/\/$/, "")}/bear-sim-cwd`;
Deno.mkdirSync(cwd, { recursive: true });
// Only what claude and deno need: a parent Claude Code or desktop session would pass in the account email, its
// session ids, effort and (worse) any ANTHROPIC_API_KEY, which would bill the API instead of the subscription.
const env: Record<string, string> = { CLAUDE_CODE_DISABLE_AUTO_MEMORY: "1" };
for (const k of ["HOME", "PATH", "USER", "LOGNAME", "SHELL", "LANG", "TERM", "TMPDIR"]) {
  const v = Deno.env.get(k);
  if (v) env[k] = v;
}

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

async function turn(text: string): Promise<string> {
  if (text.length > MAX_MESSAGE_CHARS) throw new Error(`message over ${MAX_MESSAGE_CHARS} characters (live rejects it)`);
  const cmd = [
    "-p",
    "--model", model,
    "--effort", "low",
    "--system-prompt-file", systemFile,
    "--system-prompt-snapshot", "off", // re-read the prompt every request, like live, so edits apply to a continued chat
    "--tools", "", // no built-in tools: only Bear's
    "--mcp-config", JSON.stringify(mcp), "--strict-mcp-config",
    "--setting-sources", "", // none of your settings, hooks or plugins
    "--disable-slash-commands",
    "--max-turns", String(MAX_STEPS),
    "--output-format", "stream-json", "--verbose",
    // Each turn forks, so a failed turn never lands in the saved chat.
    ...(session ? ["--resume", session, "--fork-session"] : []),
    "--allowedTools", "mcp__bear__search", "mcp__bear__get_section", "mcp__bear__get_progress",
    "--", text, // after "--", so a message starting with "-" isn't read as a flag
  ];
  const child = new Deno.Command("claude", { args: cmd, cwd, env, clearEnv: true, stdin: "null", stdout: "piped", stderr: "inherit" }).spawn();
  let buffer = "";
  let reply = "";
  let failed = "";
  let next: string | null = null;
  for await (const chunk of child.stdout.pipeThrough(new TextDecoderStream())) {
    buffer += chunk;
    let nl;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, nl);
      buffer = buffer.slice(nl + 1);
      if (!line.trim()) continue;
      const ev = JSON.parse(line);
      if (ev.type === "system" && ev.subtype === "init") {
        next = ev.session_id;
        const bear = (ev.mcp_servers || []).find((s: { name: string }) => s.name === "bear");
        if (bear?.status !== "connected") console.error(`  ! bear tools: ${bear?.status || "missing"}`);
        const extra = (ev.tools || []).filter((t: string) => !t.startsWith("mcp__bear__"));
        if (extra.length) console.error(`  ! tools besides Bear's: ${extra.join(", ")}`);
      }
      for (const block of ev.type === "assistant" ? ev.message?.content || [] : []) {
        if (block.type === "tool_use") console.error(`  → ${String(block.name).replace("mcp__bear__", "")} ${JSON.stringify(block.input)}`);
      }
      if (ev.type === "result") {
        const u = ev.usage || {};
        console.error(`  [${ev.num_turns} steps, in ${u.input_tokens ?? "?"} + cache ${u.cache_read_input_tokens ?? 0}, out ${u.output_tokens ?? "?"}]`);
        if (ev.subtype === "error_max_turns") {
          console.error("  ! step cap hit: live would force an answer here");
          reply = LOST;
        } else if (ev.is_error || ev.subtype !== "success") {
          failed = ev.result || ev.subtype;
          if (/usage polic|refus/i.test(failed)) reply = REFUSED;
        } else {
          reply = String(ev.result || "").trim() || LOST;
        }
      }
    }
  }
  const status = await child.status;
  if (reply === REFUSED) console.error(`  ! ${failed}`);
  else if (failed || !reply) throw new Error(failed || `claude exited ${status.code}`);
  if (next) Deno.writeTextFileSync(sessionFile, session = next); // only after a turn that worked
  return reply;
}

if (message) {
  try {
    console.log(await turn(message));
  } catch (e) {
    console.error(`! ${(e as Error).message}`);
    Deno.exit(1);
  }
} else {
  console.error(`Bear (${subject}, ${model}${session ? ", continuing last chat" : ""}). Ctrl-D to stop.`);
  for await (const line of readLines()) {
    if (!line.trim()) continue;
    try {
      console.log(`\nBear: ${await turn(line)}\n`);
    } catch (e) {
      console.error(`! ${(e as Error).message}`);
    }
  }
}

async function* readLines() {
  const prompt = () => Deno.stderr.writeSync(new TextEncoder().encode("You: "));
  let buffer = "";
  prompt();
  for await (const chunk of Deno.stdin.readable.pipeThrough(new TextDecoderStream())) {
    buffer += chunk;
    let nl;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      yield buffer.slice(0, nl);
      buffer = buffer.slice(nl + 1);
      prompt();
    }
  }
}
