// Talk to Bear locally on your Claude subscription (through Claude Code) instead of API credits.
// Same model, system prompt, course map and tools as the live bear-chat function; the knowledge map runs on PGlite.
//
//   python3 scripts/kb_import.py biology --out pipeline/_data/kb      # once, and after content changes
//   deno run -A ~/barebones/scripts/bear-sim/chat.ts                  # chat (Ctrl-D to stop)
//   deno run -A ~/barebones/scripts/bear-sim/chat.ts "what is a catalyst"   # one message, continuing the last chat
//   options: --new (fresh chat)  --model <id>  --subject <id>  --progress <study-state.json>
// For the app's chat window on localhost, run server.ts instead.
//
// Bear's reply goes to stdout; his lookups, token usage and any errors go to stderr.
// Differences from live, so read results with these in mind:
// - Claude Code adds its own framing: an environment block, today's date, the model's name, a token budget reminder,
//   your account email (from the login itself), and some tool-use guidance. Tools are named mcp__bear__search etc.
//   Your settings, hooks, plugins, CLAUDE.md and memory are kept out (empty folder outside any repo, scrubbed
//   environment, auto-memory off).
// - A continued chat carries Bear's earlier lookups and isn't cut to 20 messages; live sends only the text of the
//   chat. For a faithful test of one question, use --new.
// - Live forces a no-tools answer on step 5; here a 5th lookup ends the turn and prints LOST (marked on stderr).
// - Token counts are Claude Code's, not the live function's: use the live usage log for real cost.
import { GUIDE_TAG, MODEL } from "../../supabase/functions/bear-chat/bear.ts";
import { DATA, hasMap, MAX_MESSAGE_CHARS, simTurn } from "./sim.ts";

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

if (!hasMap(subject)) {
  console.error(`No local knowledge map. Run: python3 scripts/kb_import.py ${subject} --out pipeline/_data/kb`);
  Deno.exit(1);
}
const sessionFile = `${DATA}/sim-session-${subject}.txt`;
let session = fresh ? null : (() => {
  try {
    return Deno.readTextFileSync(sessionFile).trim() || null;
  } catch {
    return null;
  }
})();

async function turn(text: string) {
  if (text.length > MAX_MESSAGE_CHARS) throw new Error(`message over ${MAX_MESSAGE_CHARS} characters (live rejects it)`);
  const t = await simTurn({ subject, text, session, progress, model, guiding: text.includes(GUIDE_TAG) });
  if (t.session) Deno.writeTextFileSync(sessionFile, session = t.session); // only after a turn that worked
  return t.reply + (t.support ? "\n[support card shown]" : "") +
    t.extras.map((e) => e.type === "chart" ? `\n[chart: ${e.chart}]`
      : e.type === "checklist" ? `\n[checklist: ${e.title}]\n${e.items.map((i) => `  [ ] ${i}`).join("\n")}`
      : e.type === "guide" ? `\n[guided study: ${e.title}]\n${e.steps.map((x, i) => `  ${i + 1}. ${x.text}`).join("\n")}`
      : `\n[review added: ${e.points.join("; ")}${e.example ? " + worked example" : ""}]`).join("");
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
