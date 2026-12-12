// Shapes follow Meta's Instagram API with Instagram Login (IG Media fields and media insights).
import { assertEquals } from "jsr:@std/assert@1";
import { insightValues, needsRenewal, postRow } from "../supabase/functions/instagram-sync/index.ts";

Deno.test("media items become post rows; junk and outside links are dropped", () => {
  const row = postRow({ id: "17890", media_type: "VIDEO", media_product_type: "REELS", permalink: "https://www.instagram.com/reel/Cx1/", timestamp: "2026-12-10T18:04:00+0000", caption: "Exam tips", like_count: 41, comments_count: 3 });
  assertEquals(row, {
    network: "instagram", post_id: "17890", kind: "reel", published_at: "2026-12-10T18:04:00.000Z", url: "https://www.instagram.com/reel/Cx1/",
    caption: "Exam tips", likes: 41, comments: 3, views: null, reach: null, shares: null, saves: null,
  });
  assertEquals(postRow({ id: "1", media_type: "CAROUSEL_ALBUM", timestamp: "2026-12-01T09:00:00+0000", permalink: "javascript:alert(1)" })?.url, null);
  assertEquals(postRow({ id: "1", media_type: "CAROUSEL_ALBUM", timestamp: "2026-12-01T09:00:00+0000" })?.kind, "carousel");
  assertEquals(postRow({ id: "x", timestamp: "2026-12-01" }), null); // ids are numbers
  assertEquals(postRow({ id: "1", timestamp: "not a date" }), null);
});

Deno.test("insights read either value shape and rename saved", () => {
  assertEquals(insightValues({ data: [
    { name: "views", values: [{ value: 1200 }] },
    { name: "reach", total_value: { value: 900 } },
    { name: "saved", values: [{ value: 12 }] },
    { name: "shares", values: [{ value: "lots" }] },
  ] }), { views: 1200, reach: 900, saves: 12, shares: null });
});

Deno.test("the token is renewed weekly, and at once if it has no date", () => {
  const now = Date.parse("2026-12-12T12:00:00Z");
  assertEquals(needsRenewal("2026-12-10T12:00:00Z", now), false);
  assertEquals(needsRenewal("2026-12-04T12:00:00Z", now), true);
  assertEquals(needsRenewal(null, now), true);
});

Deno.test("a sync pages through posts, survives refused insights, and logs itself", async () => {
  const { handle } = await import("../supabase/functions/instagram-sync/index.ts");
  Deno.env.set("SUPABASE_URL", "https://db.test");
  Deno.env.set("SUPABASE_ANON_KEY", "anon");
  Deno.env.set("SUPABASE_SERVICE_ROLE_KEY", "service");
  Deno.env.set("INSTAGRAM_TOKEN", "seed-token");
  const writes: Record<string, unknown[]> = {};
  const graphCalls: string[] = [];
  const real = globalThis.fetch;
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status });
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = new URL(String(input instanceof Request ? input.url : input));
    if (url.host === "db.test") {
      const table = url.pathname.split("/").pop()!;
      if (table === "is_admin") return json((init?.headers as Record<string, string>).Authorization === "Bearer admin-jwt");
      if (init?.method === "POST") { (writes[table] ||= []).push(...JSON.parse(String(init.body))); return new Response(null, { status: 201 }); }
      if (table === "social_tokens") return json([]); // nothing stored yet: seed from the secret
      return json([]); // no earlier sync
    }
    graphCalls.push(url.pathname + (url.searchParams.get("after") ? `?after=${url.searchParams.get("after")}` : ""));
    if (url.pathname === "/refresh_access_token") return json({ error: { message: "token too new" } }, 400);
    if (url.pathname.endsWith("/me")) return json({ user_id: "1784", username: "barebones.ie", followers_count: 512 });
    // The first field list is refused, as if a field weren't offered with Instagram Login.
    if (url.pathname.endsWith("/1784/media") && url.searchParams.get("fields")?.includes("media_product_type")) return json({ error: { message: "Tried accessing nonexisting field" } }, 400);
    if (url.pathname.endsWith("/1784/media") && !url.searchParams.get("after")) return json({ data: [{ id: "1", media_type: "IMAGE", timestamp: "2026-12-10T18:04:00+0000", permalink: "https://www.instagram.com/p/a/", like_count: 9 }], paging: { cursors: { after: "c1" } } });
    if (url.pathname.endsWith("/1784/media")) return json({ data: [{ id: "2", media_type: "VIDEO", timestamp: "2026-12-08T12:00:00+0000" }], paging: { cursors: {} } });
    // Post 1 refuses views/shares but answers reach/saved; post 2 refuses everything.
    if (url.pathname.endsWith("/1/insights") && url.searchParams.get("metric")?.includes("views")) return json({ error: { message: "metric not supported" } }, 400);
    if (url.pathname.endsWith("/1/insights")) return json({ data: [{ name: "reach", values: [{ value: 300 }] }] });
    if (url.pathname.endsWith("/2/insights")) return json({ error: { message: "no permission" } }, 400);
    return json({}, 404);
  }) as typeof fetch;
  try {
    const denied = await handle(new Request("https://fn", { method: "POST", headers: { authorization: "Bearer someone" } }));
    assertEquals(denied.status, 401);
    const res = await handle(new Request("https://fn", { method: "POST", headers: { authorization: "Bearer admin-jwt" }, body: "{}" }));
    const body = await res.json();
    assertEquals([body.account, body.followers, body.posts, body.insightsMissing], ["barebones.ie", 512, 2, 1]);
    assertEquals(body.errors, []);
    assertEquals(graphCalls.includes("/refresh_access_token"), false); // a token just copied in is fresh
    assertEquals(body.fields, "id,caption,media_type,permalink,timestamp,like_count,comments_count");
    const posts = writes.social_posts as Record<string, unknown>[];
    assertEquals(posts.map((p) => [p.post_id, p.reach]), [["1", 300], ["2", undefined]]);
    // Nothing refused is written as an empty value, so earlier numbers are kept.
    assertEquals(posts.some((p) => Object.values(p).some((v) => v == null)), false);
    assertEquals("views" in posts[0] || "views" in posts[1] || "likes" in posts[1], false);
    assertEquals((writes.social_daily as { followers: number }[])[0].followers, 512);
    assertEquals(writes.social_refreshes.length, 1);
    assertEquals(graphCalls.includes("/v27.0/1784/media?after=c1"), true);
  } finally {
    globalThis.fetch = real;
  }
});

Deno.test("a stored token over a week old is renewed and the new one kept", async () => {
  const { handle } = await import("../supabase/functions/instagram-sync/index.ts");
  const seedHash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("seed-token")))].map((b) => b.toString(16).padStart(2, "0")).join("");
  const writes: Record<string, { token?: string }[]> = {};
  let usedToken = "";
  const real = globalThis.fetch;
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status });
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = new URL(String(input));
    if (url.host === "db.test") {
      const table = url.pathname.split("/").pop()!;
      if (table === "is_admin") return json(true);
      if (init?.method === "POST") { (writes[table] ||= []).push(...JSON.parse(String(init.body))); return new Response(null, { status: 201 }); }
      if (table === "social_tokens") return json([{ token: "stored-old", seed_hash: seedHash, refreshed_at: "2026-11-01T00:00:00Z" }]);
      return json([]);
    }
    if (url.pathname === "/refresh_access_token") return json({ access_token: "renewed", expires_in: 5184000 });
    usedToken = url.searchParams.get("access_token") || usedToken;
    return json(url.pathname.endsWith("/me") ? { username: "barebones.ie" } : { data: [] });
  }) as typeof fetch;
  try {
    const body = await (await handle(new Request("https://fn", { method: "POST", headers: { authorization: "Bearer admin-jwt" }, body: '{"force":true}' }))).json();
    assertEquals(body.token, "renewed");
    assertEquals(writes.social_tokens[0].token, "renewed");
    assertEquals(usedToken, "renewed"); // the rest of the sync used the new token
  } finally {
    globalThis.fetch = real;
  }
});
