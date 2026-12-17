// Treehouse answer judge endpoint: POST { day, q, answer, player, seed?, near? } →
//   { valid: true, name, tier, prior, share, players, same, source } | { valid: false, name, source } | { fallback: true }
// fallback means it couldn't judge (call allowance used up, or the model failed): the game scores from its own list.
// The logic is in judge.ts; questions.json is the bank (node scripts/treehouse_judge_data.cjs).
// Guests play Treehouse too, so there's no sign-in: player is a random id the browser keeps. The function only
// judges questions in the bank, for today or yesterday, and caps model calls per player and per day.
//
// Deploy:  supabase functions deploy treehouse-judge --no-verify-jwt
//          Anthropic key: the project secret named treehouse-marker (set 2026-12-17 in the dashboard), else ANTHROPIC_API_KEY.
//          SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase.
// Needs supabase/treehouse-judge.sql applied first.
//
// Local run, verdicts kept in memory (no Supabase needed):
//   ANTHROPIC_API_KEY=$(cat ~/.anthropic-marker-key) TREEHOUSE_DEV=1 PORT=8789 \
//     deno run --allow-net --allow-read --allow-env supabase/functions/treehouse-judge/index.ts

import { judge, type Model, type Question, SCHEMA, type Store, type Verdict, memoryStore } from "./judge.ts";
// Imported, not read from disk: the deploy bundles imports but leaves other files behind.
import bank from "./questions.json" with { type: "json" };

const MODEL = "claude-haiku-5-5";
const PER_PLAYER = 80; // model calls a day: 13 subjects × 5 questions, with room for retries
const PER_DAY = 20_000; // new answers judged a day, at most about $3 (measured $0.00015 a call on Haiku 5.5)
const env = (name: string) => Deno.env.get(name) || "";
const anthropicKey = () => env("treehouse-marker") || env("TREEHOUSE_MARKER") || env("ANTHROPIC_API_KEY");
const questions = bank as unknown as Record<string, Question>;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

// ---------------------------------------------------------------- Supabase store (service role)
async function rest(path: string, init: { method?: string; body?: unknown; prefer?: string } = {}) {
  const res = await fetch(`${env("SUPABASE_URL")}/rest/v1/${path}`, {
    method: init.method || (init.body === undefined ? "GET" : "POST"),
    headers: {
      apikey: env("SUPABASE_SERVICE_ROLE_KEY"),
      Authorization: `Bearer ${env("SUPABASE_SERVICE_ROLE_KEY")}`,
      "Content-Type": "application/json",
      ...(init.prefer ? { Prefer: init.prefer } : {}),
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`${path.split("?")[0]} ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}
const eq = (v: string) => "eq." + encodeURIComponent(v);
const supabaseStore: Store = {
  async getVerdict(q, k) {
    const rows = await rest(`treehouse_verdicts?select=valid,name,tier,source&question=${eq(q)}&answer_key=${eq(k)}`);
    return rows[0] || null;
  },
  async putVerdict(q, k, v, player) {
    await rest("treehouse_verdicts?on_conflict=question,answer_key", {
      body: { question: q, answer_key: k, ...v, player },
      prefer: "resolution=ignore-duplicates,return=minimal",
    });
    return (await this.getVerdict(q, k)) as Verdict; // the first verdict saved wins a race
  },
  async acceptedNames(q) {
    const rows = await rest(`treehouse_verdicts?select=name&question=${eq(q)}&valid=is.true&source=in.(model,admin)&order=created_at.desc&limit=50`);
    return [...new Set(rows.map((r: { name: string }) => r.name))] as string[];
  },
  takeCall: (day, player) => rest("rpc/treehouse_take_call", { body: { play_day: day, play_player: player, per_player: PER_PLAYER, per_day: PER_DAY } }),
  record: (day, q, player, nameKey) => rest("rpc/treehouse_record", { body: { play_day: day, play_question: q, play_player: player, play_name_key: nameKey } }),
};

// ---------------------------------------------------------------- the model
const callModel: Model = async (system, user) => {
  try {
    // Pinned host: never a base URL from the environment.
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": anthropicKey(), "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 2000,
        // Brief thinking at low effort: 31/31 on hard test answers (thinking off got 27/31: it took Fiona as a Disney
        // princess and Kerry as an Irish county name). Median 0.65 s, about 1220 tokens in and 52 out per call.
        thinking: { type: "adaptive" },
        output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
        system,
        messages: [{ role: "user", content: user }],
      }),
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`model ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const msg = await res.json();
    console.log("treehouse-judge usage", JSON.stringify(msg.usage)); // real cost per call
    if (msg.stop_reason !== "end_turn") return null; // refusal or cut off
    const text = msg.content.find((b: { type: string }) => b.type === "text")?.text;
    const out = JSON.parse(text);
    return typeof out.valid === "boolean" && typeof out.name === "string" ? out : null;
  } catch (error) {
    console.error("treehouse-judge model", error);
    return null;
  }
};

// ---------------------------------------------------------------- HTTP
const dev = env("TREEHOUSE_DEV") === "1";
const store = dev && !env("SUPABASE_URL") ? memoryStore({ perPlayer: PER_PLAYER, perDay: PER_DAY }) : supabaseStore;

async function handle(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "method" });
  let input;
  try {
    input = await req.json();
  } catch {
    return reply(400, { error: "bad_json" });
  }
  try {
    const started = Date.now();
    const { status, ...body } = await judge(input, { questions, store, model: callModel });
    if (dev) console.log("treehouse-judge", JSON.stringify(input.answer), "→", JSON.stringify(body), `${Date.now() - started}ms`);
    return reply(status, body);
  } catch (error) {
    console.error("treehouse-judge", error);
    return reply(200, { fallback: true });
  }
}

const port = Number(env("PORT"));
if (port) Deno.serve({ port, hostname: "127.0.0.1" }, handle);
else Deno.serve(handle);
