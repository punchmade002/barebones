// One Bear turn on your Claude subscription through Claude Code, shared by chat.ts (terminal) and server.ts (the app's
// chat window on localhost). Same model, system prompt, course map and tools as the live bear-chat function; the
// knowledge map runs on PGlite (tools-server.ts). See chat.ts for how this differs from live.
import { type CourseMap, type Extra, joinReply, LOST, MAX_EXTRAS, MAX_STEPS, MODEL, readExtra, REFUSED } from "../../supabase/functions/bear-chat/bear.ts";

const ROOT = decodeURIComponent(new URL("../../", import.meta.url).pathname);
export const DATA = `${ROOT}pipeline/_data/kb`;
export const MAX_MESSAGE_CHARS = 4000; // as index.ts
const TOOL_NAMES = ["search", "get_section", "get_progress", "show_support_card", "plan_cram", "show_checklist", "ask_questions", "show_chart", "start_guided_study", "guide_review"].map((n) => `mcp__bear__${n}`);

// Outside any git repo, or Claude Code loads that repo's auto-memory. Fixed path: --resume finds sessions by folder.
const cwd = `${(Deno.env.get("TMPDIR") || "/tmp").replace(/\/$/, "")}/bear-sim-cwd`;
// Only what claude and deno need: a parent Claude Code or desktop session would pass in the account email, its
// session ids, effort and (worse) any ANTHROPIC_API_KEY, which would bill the API instead of the subscription.
const env: Record<string, string> = { CLAUDE_CODE_DISABLE_AUTO_MEMORY: "1" };
for (const k of ["HOME", "PATH", "USER", "LOGNAME", "SHELL", "LANG", "TERM", "TMPDIR"]) {
  const v = Deno.env.get(k);
  if (v) env[k] = v;
}

export function hasMap(subject: string) {
  try {
    Deno.statSync(`${DATA}/${subject}-map.json`);
    return true;
  } catch {
    return false;
  }
}

// The live function sends these as two system blocks plus the date; here they're one file (Claude Code adds the date).
function systemFile(subject: string) {
  const file = `${DATA}/sim-system-${subject}.txt`;
  Deno.writeTextFileSync(file,
    Deno.readTextFileSync(`${ROOT}supabase/functions/bear-chat/system-prompt.txt`) + "\n" +
      JSON.parse(Deno.readTextFileSync(`${DATA}/${subject}-map.json`)).prompt);
  return file;
}

const maps = new Map<string, CourseMap>();
const courseMap = (subject: string) => {
  if (!maps.has(subject)) maps.set(subject, JSON.parse(Deno.readTextFileSync(`${DATA}/${subject}-map.json`)).map);
  return maps.get(subject)!;
};

export type Turn = { reply: string; support: boolean; extras: Extra[]; session: string | null };

export async function simTurn(o: { subject: string; text: string; session?: string | null; progress?: string | null; model?: string; guiding?: boolean; log?: (line: string) => void }): Promise<Turn> {
  const log = o.log || ((line: string) => console.error(line));
  Deno.mkdirSync(cwd, { recursive: true });
  const mcp = {
    mcpServers: {
      bear: {
        command: "deno",
        args: ["run", "-A", `${ROOT}scripts/bear-sim/tools-server.ts`],
        env: { BEAR_SUBJECT: o.subject, BEAR_GUIDING: o.guiding ? "1" : "0", ...(o.progress ? { BEAR_PROGRESS: Deno.realPathSync(o.progress) } : {}) },
      },
    },
  };
  const cmd = [
    "-p",
    "--model", o.model || MODEL,
    "--effort", "low",
    "--system-prompt-file", systemFile(o.subject),
    "--system-prompt-snapshot", "off", // re-read the prompt every request, like live, so edits apply to a continued chat
    "--tools", "", // no built-in tools: only Bear's
    "--mcp-config", JSON.stringify(mcp), "--strict-mcp-config",
    "--setting-sources", "", // none of your settings, hooks or plugins
    "--disable-slash-commands",
    "--max-turns", String(MAX_STEPS),
    "--output-format", "stream-json", "--verbose",
    // Each turn forks, so a failed turn never lands in the saved chat.
    ...(o.session ? ["--resume", o.session, "--fork-session"] : []),
    "--allowedTools", ...TOOL_NAMES,
    "--", o.text, // after "--", so a message starting with "-" isn't read as a flag
  ];
  const child = new Deno.Command("claude", { args: cmd, cwd, env, clearEnv: true, stdin: "null", stdout: "piped", stderr: "piped" }).spawn();
  const stderr = new Response(child.stderr).text();
  let buffer = "";
  let reply = "";
  let failed = "";
  let support = false;
  const turns: Record<string, { text: string; shown: boolean }> = {}; // each model turn's text, by message id
  const extras: Extra[] = [];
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
        if (bear?.status !== "connected") log(`  ! bear tools: ${bear?.status || "missing"}`);
        const extra = (ev.tools || []).filter((t: string) => !t.startsWith("mcp__bear__"));
        if (extra.length) log(`  ! tools besides Bear's: ${extra.join(", ")}`);
      }
      for (const block of ev.type === "assistant" ? ev.message?.content || [] : []) {
        // As runChat: text in a turn that shows something stays in the reply (a turn can arrive over several events).
        const id = ev.message?.id || "";
        if (block.type === "text") (turns[id] ||= { text: "", shown: false }).text += block.text || "";
        if (block.type === "text" && Deno.env.get("BEAR_SIM_DEBUG")) log(`  text[${id.slice(-6)}] ${JSON.stringify(block.text).slice(0, 200)}`);
        if (block.type === "thinking" && Deno.env.get("BEAR_SIM_DEBUG")) log(`  thinking[${id.slice(-6)}] ${String(block.thinking).length} chars`);
        if (block.type !== "tool_use") continue;
        const turn = (turns[id] ||= { text: "", shown: false });
        if (block.name === "mcp__bear__show_support_card") support = turn.shown = true;
        try { // the tools server checks the same input and tells Bear; here it's only collected, as live does
          const e = readExtra(String(block.name).replace("mcp__bear__", ""), (block.input || {}) as Record<string, unknown>, courseMap(o.subject));
          // as runTool refuses it; the turn's text is kept only when something was shown, as runChat
          if (e && extras.length < MAX_EXTRAS && !(e.type === "guide_review" && !o.guiding)) turn.shown = Boolean(extras.push(e));
        } catch { /* bad input: the tools server returns the error to Bear */ }
        log(`  → ${String(block.name).replace("mcp__bear__", "")} ${JSON.stringify(block.input)}`);
      }
      if (ev.type === "result") {
        const u = ev.usage || {};
        log(`  [${ev.num_turns} steps, in ${u.input_tokens ?? "?"} + cache ${u.cache_read_input_tokens ?? 0}, out ${u.output_tokens ?? "?"}]`);
        if (ev.subtype === "error_max_turns") {
          log("  ! step cap hit: live would force an answer here");
          reply = LOST;
        } else if (ev.is_error || ev.subtype !== "success") {
          failed = ev.result || ev.subtype;
          if (/usage polic|refus/i.test(failed)) reply = REFUSED;
        } else {
          reply = joinReply([...Object.values(turns).filter((t) => t.shown).map((t) => t.text.trim()), String(ev.result || "").trim()]) || LOST;
        }
      }
    }
  }
  const status = await child.status;
  const errText = (await stderr).trim();
  if (reply === REFUSED) log(`  ! ${failed}`);
  else if (failed || !reply) throw new Error(failed || errText.split("\n").pop() || `claude exited ${status.code}`);
  return { reply, support, extras, session: next };
}
