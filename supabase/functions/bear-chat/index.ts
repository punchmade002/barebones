// Bear chat endpoint (BEAR.md step 2): POST { subject, messages: [{ role, content }] } → { reply, support, extras, usage }.
// extras: checklists and charts to draw under the reply (Extra in bear.ts).
// support: true means Bear asked for the support card (bear-chat.js shows the fixed, checked one).
// Admins only until tokens and limits exist (step 6): the caller's session must pass public.is_admin()
// (supabase/feedback.sql). The browser keeps the conversation and sends it each time; nothing is stored.
// The knowledge map (supabase/kb.sql) is read with the service role; the student's progress with their own token.
//
// Local run (Supabase URL and service key still needed for the knowledge map):
//   ANTHROPIC_API_KEY=... SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... BEAR_DEV=1 PORT=8788 \
//     deno run --allow-net --allow-read --allow-env supabase/functions/bear-chat/index.ts
// BEAR_DEV=1 skips the sign-in and admin checks, and only for requests addressed to localhost.

import { type CourseMap, dropRefused, type Extra, GUIDE_TAG, MARK_MODEL, NOTE_ALLOWANCE, MAX_EXTRAS, MODEL, type Msg, progressText, runChat, runTool, TOOLS } from "./bear.ts";

const MAX_MESSAGES = 20; // older turns are dropped
const MAX_MESSAGE_CHARS = 4000; // a student message
const MAX_REPLY_CHARS = 40_000; // one of Bear's, sent back as history (8000 output tokens is about 30k characters)
const env = (name: string) => Deno.env.get(name) || "";
const SYSTEM_PROMPT = await Deno.readTextFile(new URL("./system-prompt.txt", import.meta.url));

const CORS = {
  // Auth is a bearer token, never a cookie, so any origin may call; the token decides who gets an answer.
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const rest = async (path: string, key: string, token: string, body?: unknown) => {
  const res = await fetch(`${env("SUPABASE_URL")}/rest/v1/${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: { apikey: key, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${path.split("?")[0]} ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
};
const serviceKey = () => env("SUPABASE_SERVICE_ROLE_KEY");
const anonKey = () => env("SUPABASE_ANON_KEY") || env("SUPABASE_PUBLISHABLE_KEY");

async function access(token: string): Promise<"ok" | "signed-out" | "not-admin"> {
  const user = await fetch(`${env("SUPABASE_URL")}/auth/v1/user`, { headers: { apikey: anonKey(), Authorization: `Bearer ${token}` } });
  if (!user.ok) return "signed-out";
  try {
    return (await rest("rpc/is_admin", anonKey(), token, {})) === true ? "ok" : "not-admin";
  } catch {
    return "not-admin";
  }
}

// The course map changes only on an import; one read per warm instance is enough.
const maps = new Map<string, { prompt: string; map: CourseMap }>();
async function courseMap(subject: string) {
  if (!maps.has(subject)) {
    const rows = await rest(`kb_maps?select=prompt,map&subject=eq.${subject}`, serviceKey(), serviceKey());
    if (rows.length) maps.set(subject, rows[0]);
  }
  return maps.get(subject) || null;
}

async function callModel(system: string, courseMapPrompt: string, messages: Msg[], lastStep: boolean, model = MODEL) {
  const body = JSON.stringify({
    model,
    max_tokens: 8000,
    output_config: { effort: "low" }, // chat: low effort holds quality and keeps replies quick
    tools: TOOLS,
    tool_choice: { type: lastStep ? "none" : "auto" },
    // Tools + personality + course map are the same on every message, so they're cached together.
    system: [
      { type: "text", text: system },
      { type: "text", text: courseMapPrompt, cache_control: { type: "ephemeral" } },
      // After the cached blocks, so the daily change doesn't re-write the cache. Bear needs it for exam countdowns.
      { type: "text", text: `Today is ${new Date().toISOString().slice(0, 10)}.` },
    ],
    cache_control: { type: "ephemeral" }, // and the conversation so far, for the next tool step
    messages,
  });
  for (let attempt = 0; ; attempt++) {
    // Pinned host: never a base URL from the environment.
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": env("ANTHROPIC_API_KEY"), "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body,
      signal: AbortSignal.timeout(60_000),
    });
    if ((res.status === 429 || res.status >= 500) && attempt < 1) {
      await new Promise((r) => setTimeout(r, 1500));
      continue;
    }
    if (!res.ok) throw new Error(`model ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return await res.json();
  }
}

function readMessages(raw: unknown): Msg[] | null {
  if (!Array.isArray(raw) || !raw.length) return null;
  const msgs = raw.slice(-MAX_MESSAGES);
  const ok = msgs.every((m) =>
    m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim() &&
    m.content.length <= (m.role === "user" ? MAX_MESSAGE_CHARS + NOTE_ALLOWANCE : MAX_REPLY_CHARS)
  );
  if (!ok || msgs.at(-1).role !== "user") return null;
  return dropRefused(msgs.map((m) => ({ role: m.role, content: m.content })));
}

async function handle(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "method" });

  const host = new URL(req.url).hostname;
  const dev = env("BEAR_DEV") === "1" && (host === "localhost" || host === "127.0.0.1");
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!dev) {
    let who;
    try {
      who = token ? await access(token) : "signed-out";
    } catch (error) {
      console.error("bear-chat auth", error);
      return reply(502, { error: "auth_unavailable" });
    }
    if (who === "signed-out") return reply(401, { error: "signed_out" });
    if (who === "not-admin") return reply(403, { error: "admins_only" });
  }

  let input: { subject?: unknown; messages?: unknown; mark?: unknown };
  try {
    input = await req.json();
  } catch {
    return reply(400, { error: "bad_json" });
  }
  const subject = typeof input.subject === "string" && /^[a-z0-9-]{1,40}$/.test(input.subject) ? input.subject : null;
  const messages = readMessages(input.messages);
  if (!subject || !messages) return reply(400, { error: "bad_input" });

  try {
    const map = await courseMap(subject);
    if (!map) return reply(404, { error: "no_knowledge_map" });
    const progress = async () => {
      if (dev && !token) return "No progress in dev mode (no sign-in).";
      const rows = await rest("study_states?select=data", anonKey(), token); // row-level security: only their own row
      return progressText(rows[0]?.data || null, map.map, subject);
    };
    let support = false;
    const extras: Extra[] = [];
    const rpc = (fn: string, args: Record<string, unknown>) => rest(`rpc/${fn}`, serviceKey(), serviceKey(), args);
    const result = await runChat(
      messages,
      // shortcut: mark is the browser's word (an admin pilot); give it a per-user cap before Bear opens to students.
      (msgs, last) => callModel(SYSTEM_PROMPT, map.prompt, msgs, last, input.mark === true ? MARK_MODEL : MODEL),
      (name, args) => runTool(name, args, { subject, rpc, progress, map: map.map, support: () => support = true,
        guiding: String(messages.findLast((m) => m.role === "user")?.content ?? "").includes(GUIDE_TAG),
        show: (e) => extras.length < MAX_EXTRAS && Boolean(extras.push(e)) }),
    );
    console.log("bear-chat", subject, `steps=${result.steps}`, JSON.stringify(result.usage)); // real cost per message (BEAR.md open question)
    return reply(200, { reply: result.reply, support, extras, usage: result.usage });
  } catch (error) {
    console.error("bear-chat", subject, error);
    return reply(502, { error: "bear_failed" });
  }
}

const port = Number(env("PORT"));
if (port) Deno.serve({ port, hostname: "127.0.0.1" }, handle);
else Deno.serve(handle);
