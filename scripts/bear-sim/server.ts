// The live bear-chat API on localhost, answered by the subscription simulator (sim.ts), so the app's chat window
// (bear-chat.js) can be tried without deploying or API credits.
//
//   deno run -A ~/barebones/scripts/bear-sim/server.ts            # listens on 127.0.0.1:8788
//   then open the app on localhost with ?bear=sim, e.g. http://localhost:8780/app/biology/?bear=sim
//
// Like live, the browser sends the whole chat as text and nothing is kept here. Each request is a fresh Claude Code
// session with the earlier turns written into the prompt as a transcript (live sends them as real turns).
// No sign-in: it only listens on 127.0.0.1.
import { dropRefused, GUIDE_TAG, MARK_MODEL, NOTE_ALLOWANCE } from "../../supabase/functions/bear-chat/bear.ts";
import { hasMap, MAX_MESSAGE_CHARS, simTurn } from "./sim.ts";

const PORT = Number(Deno.env.get("PORT") || 8788);
const MAX_MESSAGES = 20; // as index.ts
const MAX_REPLY_CHARS = 40_000; // as index.ts
// Only pages on this machine: without it any website open in the browser could start a turn on your subscription.
const LOCAL = /^(http:\/\/(localhost|127\.0\.0\.1)(:\d+)?|barebones:\/\/app)$/; // barebones://app is the Mac app (desktop/)
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type Msg = { role: "user" | "assistant"; content: string };

export function asPrompt(messages: Msg[]) {
  const last = messages.at(-1)!.content;
  if (messages.length === 1) return last;
  const earlier = messages.slice(0, -1).map((m) => `${m.role === "user" ? "Student" : "Bear (you)"}: ${m.content}`).join("\n\n");
  return `The chat so far:\n\n${earlier}\n\nThe student's new message:\n${last}`;
}

async function handle(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && !LOCAL.test(origin)) return new Response(null, { status: 403 }); // no Origin: curl, not a web page
  const cors = { ...CORS, "Access-Control-Allow-Origin": origin || "*", Vary: "Origin" };
  const reply = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return reply(405, { error: "method" });
  let input: { subject?: unknown; messages?: unknown; progress?: unknown; mark?: unknown };
  try {
    input = await req.json();
  } catch {
    return reply(400, { error: "bad_json" });
  }
  const subject = typeof input.subject === "string" && /^[a-z0-9-]{1,40}$/.test(input.subject) ? input.subject : null;
  const raw = Array.isArray(input.messages) ? input.messages.slice(-MAX_MESSAGES) : [];
  const ok = raw.length && raw.every((m: Msg) =>
    m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim() &&
    m.content.length <= (m.role === "user" ? MAX_MESSAGE_CHARS + NOTE_ALLOWANCE : MAX_REPLY_CHARS)
  ) && raw.at(-1).role === "user";
  const kept = ok ? dropRefused(raw as Msg[]) : null; // as index.ts
  if (!subject || !kept) return reply(400, { error: "bad_input" });
  if (!hasMap(subject)) return reply(404, { error: "no_knowledge_map" });
  const started = Date.now();
  // The page's study data (live reads it from study_states). Not checked: it's your own browser.
  const progress = input.progress && typeof input.progress === "object" ? await Deno.makeTempFile({ suffix: ".json" }) : null;
  if (progress) await Deno.writeTextFile(progress, JSON.stringify(input.progress));
  try {
    const t = await simTurn({ subject, text: asPrompt(kept), progress, model: input.mark === true ? MARK_MODEL : undefined,
      guiding: String(kept.findLast((m) => m.role === "user")?.content ?? "").includes(GUIDE_TAG), log: (line) => console.log(line) });
    console.log(`  ${subject}: ${((Date.now() - started) / 1000).toFixed(1)} s${input.mark === true ? ", marked on Sonnet" : ""}${t.support ? ", support card" : ""}`);
    return reply(200, { reply: t.reply, support: t.support, extras: t.extras });
  } catch (error) {
    console.error("bear-sim", (error as Error).message);
    return reply(502, { error: "bear_failed" });
  } finally {
    if (progress) await Deno.remove(progress).catch(() => {});
  }
}

if (import.meta.main) {
  Deno.serve({ port: PORT, hostname: "127.0.0.1", onListen: () => console.log(`Bear simulator on http://127.0.0.1:${PORT}`) }, handle);
}
