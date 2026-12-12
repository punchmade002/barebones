// Instagram sync: copies the bare bones Instagram account's own posts (time, link, caption, likes,
// comments, and views/reach/saves/shares when the token allows) and today's follower count into
// social_posts / social_daily (supabase/analytics.sql). The Analytics dashboard calls it when it
// opens and on Refresh; only admins get through. It skips work if it ran in the last few minutes.
//
// Uses the Instagram API with Instagram Login (graph.instagram.com): a Business or Creator account,
// no Facebook Page needed. One-time setup, done by the account owner:
//   1. developers.facebook.com → create a Business app → add "Instagram" → API setup with Instagram
//      business login → add the account → Generate token (tick insights if asked). It lasts 60 days.
//   2. Supabase → Edge Functions → Secrets: INSTAGRAM_TOKEN = that token.
//   3. Deploy this function (Verify JWT on): supabase functions deploy instagram-sync
// From then on the function renews the token itself (every 7+ days) and keeps the new one in
// social_tokens, so it never expires as long as the dashboard is opened at least every ~50 days.
// Supabase provides SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.

const env = (name: string) => Deno.env.get(name) || "";
const GRAPH = "https://graph.instagram.com";
const VERSION = "v27.0";
const TZ = "Europe/Dublin";
const MIN_GAP_MS = 3 * 60 * 1000; // a second dashboard load within 3 minutes reuses the last sync
const RENEW_AFTER_MS = 7 * 86400000;
const MAX_PAGES = 10; // 10 × 50 posts

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

export type PostRow = {
  network: "instagram"; post_id: string; kind: string | null; published_at: string | null; url: string | null;
  caption: string | null; views: number | null; reach: number | null; likes: number | null;
  comments: number | null; shares: number | null; saves: number | null;
};

// ── Pure helpers (tested in tests/instagram-sync.test.ts) ──
const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v) : null);
const s = (v: unknown) => (typeof v === "string" && v ? v : null);

// One media item from /me/media -> a social_posts row. Reels show as "reel", the rest by media type.
// deno-lint-ignore no-explicit-any
export function postRow(m: any): PostRow | null {
  const id = s(m?.id);
  const t = Date.parse(String(m?.timestamp || ""));
  if (!id || !/^\d{1,40}$/.test(id) || !Number.isFinite(t)) return null;
  const url = s(m.permalink);
  return {
    network: "instagram", post_id: id,
    kind: m.media_product_type === "REELS" ? "reel" : s(m.media_type)?.toLowerCase().replace("carousel_album", "carousel") ?? null,
    published_at: new Date(t).toISOString(),
    url: url && /^https:\/\/www\.instagram\.com\//.test(url) ? url : null,
    caption: s(m.caption)?.slice(0, 2000) ?? null,
    likes: n(m.like_count), comments: n(m.comments_count),
    views: null, reach: null, shares: null, saves: null,
  };
}

// /{media}/insights -> { views, reach, shares, saves }. Values come as data[].values[0].value or data[].total_value.value.
// deno-lint-ignore no-explicit-any
export function insightValues(body: any) {
  const out: Record<string, number | null> = {};
  for (const m of body?.data || []) {
    const v = n(m?.values?.[0]?.value) ?? n(m?.total_value?.value);
    if (m?.name === "saved") out.saves = v;
    else if (["views", "reach", "shares"].includes(m?.name)) out[m.name] = v;
  }
  return out;
}

// Long-lived tokens can be renewed once they're a day old; do it weekly so one is always fresh.
export function needsRenewal(refreshedAt: string | null, now = Date.now()) {
  const t = Date.parse(String(refreshedAt || ""));
  return !Number.isFinite(t) || now - t >= RENEW_AFTER_MS;
}

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// ── Supabase (service role; bypasses RLS) ──
async function rest(path: string, init: RequestInit = {}) {
  const res = await fetch(`${env("SUPABASE_URL")}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: env("SUPABASE_SERVICE_ROLE_KEY"),
      Authorization: `Bearer ${env("SUPABASE_SERVICE_ROLE_KEY")}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
  if (!res.ok) throw new Error(`${path.split("?")[0]} → ${res.status} ${(await res.text()).slice(0, 160)}`);
  return res.status === 204 || init.method === "POST" ? null : res.json();
}
async function upsert(table: string, rows: unknown[], onConflict: string) {
  if (rows.length) await rest(`${table}?on_conflict=${onConflict}`, { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify(rows) });
}

// Writes only the values this sync got, so a field or insight refused today never blanks one stored
// earlier. PostgREST needs every row in one request to have the same columns, hence the groups.
async function upsertKnown(table: string, rows: Record<string, unknown>[], onConflict: string) {
  const groups = new Map<string, Record<string, unknown>[]>();
  for (const r of rows) {
    const kept = Object.fromEntries(Object.entries(r).filter(([, v]) => v != null));
    const key = Object.keys(kept).sort().join();
    (groups.get(key) || groups.set(key, []).get(key)!).push(kept);
  }
  for (const g of groups.values()) await upsert(table, g, onConflict);
}

// Richest first: two of these fields carry conflicting availability notes in Meta's docs, and one
// unknown field fails the whole request, so a refusal retries with fewer.
const FIELD_SETS = [
  "id,caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count",
  "id,caption,media_type,permalink,timestamp,like_count,comments_count",
  "id,media_type,permalink,timestamp",
];
// Views and shares may not apply to every post type; reach and saved do.
const METRIC_SETS = ["views,reach,saved,shares", "reach,saved"];
const MAX_REFUSED_IN_A_ROW = 5; // a token without the insights permission stops asking quickly

async function isAdmin(token: string) {
  if (!token) return false;
  const res = await fetch(`${env("SUPABASE_URL")}/rest/v1/rpc/is_admin`, {
    method: "POST",
    headers: { apikey: env("SUPABASE_ANON_KEY"), Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: "{}",
  });
  return res.ok && (await res.json()) === true;
}

// The token to use: the renewed one in social_tokens, unless INSTAGRAM_TOKEN was replaced since.
async function currentToken() {
  const seed = env("INSTAGRAM_TOKEN");
  const seedHash = seed ? await sha256(seed) : null;
  const [row] = await rest("social_tokens?network=eq.instagram&select=token,seed_hash,refreshed_at") as { token: string; seed_hash: string | null; refreshed_at: string }[];
  if (row && (!seedHash || row.seed_hash === seedHash)) return { token: row.token, seedHash, refreshedAt: row.refreshed_at };
  if (!seed) return null;
  await upsert("social_tokens", [{ network: "instagram", token: seed, seed_hash: seedHash, refreshed_at: new Date().toISOString() }], "network");
  return { token: seed, seedHash, refreshedAt: new Date().toISOString() };
}

async function graph(path: string, token: string, params: Record<string, string> = {}) {
  const url = new URL(path.startsWith("http") ? path : `${GRAPH}/${VERSION}/${path}`);
  if (!path.startsWith("http")) Object.entries({ ...params, access_token: token }).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${path.split("?")[0].replace(/^https?:\/\/[^/]+/, "")} → ${res.status} ${body?.error?.message || ""}`.trim());
  return body;
}

export async function handle(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "method" });
  if (!(await isAdmin((req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "")))) return reply(401, { error: "admins_only" });
  const force = (await req.json().catch(() => ({})))?.force === true;

  const [last] = await rest("social_refreshes?select=at,summary&order=at.desc&limit=1") as { at: string; summary: unknown }[];
  if (!force && last && Date.now() - Date.parse(last.at) < MIN_GAP_MS) return reply(200, { skipped: true, last });

  const summary: Record<string, unknown> = {};
  const errors: string[] = [];
  const token = await currentToken().catch((e) => { errors.push(`token: ${e.message}`); return null; });
  if (!token) {
    const result = { errors: errors.length ? errors : ["Not connected: set the INSTAGRAM_TOKEN secret (see supabase/functions/instagram-sync)."] };
    await upsert("social_refreshes", [{ trigger: force ? "refresh" : "open", summary: result }], "at").catch(() => {});
    return reply(200, result);
  }
  let accessToken = token.token;

  // Renew the token weekly so its 60 days never run out.
  if (needsRenewal(token.refreshedAt)) {
    try {
      const body = await graph(`${GRAPH}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(accessToken)}`, accessToken);
      if (s(body.access_token)) {
        accessToken = body.access_token;
        await upsert("social_tokens", [{ network: "instagram", token: accessToken, seed_hash: token.seedHash, refreshed_at: new Date().toISOString(), expires_at: n(body.expires_in) ? new Date(Date.now() + body.expires_in * 1000).toISOString() : null }], "network");
        summary.token = "renewed";
      }
    } catch (e) {
      errors.push(`token renewal: ${e instanceof Error ? e.message : e}`);
    }
  }

  let igId = "me";
  try {
    const me = await graph("me", accessToken, { fields: "user_id,username,followers_count,media_count" });
    summary.account = s(me.username);
    if (/^\d{1,40}$/.test(String(me.user_id ?? ""))) igId = String(me.user_id);
    if (n(me.followers_count) != null) {
      const day = new Date().toLocaleDateString("en-CA", { timeZone: TZ });
      await upsert("social_daily", [{ network: "instagram", day, followers: n(me.followers_count) }], "network,day");
      summary.followers = n(me.followers_count);
    }
  } catch (e) {
    errors.push(`account: ${e instanceof Error ? e.message : e}`);
  }

  try {
    const rows: PostRow[] = [];
    // deno-lint-ignore no-explicit-any
    let page: any, fields = "", refused: unknown;
    for (const f of FIELD_SETS) {
      try {
        page = await graph(`${igId}/media`, accessToken, { fields: f, limit: "50" });
        fields = f;
        break;
      } catch (e) {
        refused = e;
      }
    }
    if (!page) throw refused;
    if (fields !== FIELD_SETS[0]) summary.fields = fields;
    for (let i = 0; i < MAX_PAGES; i++) {
      for (const m of page?.data || []) { const r = postRow(m); if (r) rows.push(r); }
      const after = page?.paging?.cursors?.after;
      const next = s(page?.paging?.next) || null;
      if (!(page?.data || []).length || (!next && !after) || i === MAX_PAGES - 1) break;
      page = next ? await graph(next, accessToken) : await graph(`${igId}/media`, accessToken, { fields, limit: "50", after });
    }
    // Views, reach, saves and shares need the insights permission; recent posts only, and a refusal is fine.
    let insightErrors = 0, refusedInARow = 0;
    for (const r of rows.slice(0, 40)) {
      let got = null;
      for (const metric of refusedInARow < MAX_REFUSED_IN_A_ROW ? METRIC_SETS : []) {
        try {
          got = insightValues(await graph(`${r.post_id}/insights`, accessToken, { metric }));
          break;
        } catch { /* try fewer metrics */ }
      }
      if (got) { Object.assign(r, got); refusedInARow = 0; } else { insightErrors++; refusedInARow++; }
    }
    await upsertKnown("social_posts", rows.map((r) => ({ ...r, updated_at: new Date().toISOString() })), "network,post_id");
    summary.posts = rows.length;
    if (insightErrors) summary.insightsMissing = insightErrors;
  } catch (e) {
    errors.push(`posts: ${e instanceof Error ? e.message : e}`);
  }

  const result = { ...summary, errors };
  await upsert("social_refreshes", [{ trigger: force ? "refresh" : "open", summary: result }], "at").catch(() => {});
  return reply(200, result);
}

if (import.meta.main) Deno.serve(handle);
