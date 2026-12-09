// Bear's tools as a local MCP server (stdio), for scripts/bear-sim/chat.ts. Same tool definitions and code as the
// live bear-chat function (supabase/functions/bear-chat/bear.ts), over the real supabase/kb.sql running on PGlite,
// loaded from the import's local output instead of Supabase:
//     python3 scripts/kb_import.py biology --out pipeline/_data/kb
// Env: BEAR_SUBJECT (default biology), BEAR_PROGRESS (optional path to a study-state JSON, as saved in study_states.data).
import { PGlite } from "npm:@electric-sql/pglite";
import { MAX_EXTRAS, type Row, progressText, runTool, TOOLS } from "../../supabase/functions/bear-chat/bear.ts";

const ROOT = new URL("../../", import.meta.url);
const subject = Deno.env.get("BEAR_SUBJECT") || "biology";
const read = (path: string) => JSON.parse(Deno.readTextFileSync(new URL(path, ROOT)));

const pg = new PGlite();
await pg.exec("create role anon; create role authenticated; create role service_role;");
await pg.exec(Deno.readTextFileSync(new URL("supabase/kb.sql", ROOT)));
await pg.query(
  `insert into public.kb_chunks (id, subject, kind, chapter_id, subsection_ids, point_ids, ord, title, body, meta, hash)
   select id, subject, kind, chapter_id, subsection_ids, point_ids, ord, title, body, meta, hash
   from jsonb_to_recordset($1::jsonb) as x(id text, subject text, kind text, chapter_id text, subsection_ids text[],
     point_ids text[], ord integer, title text, body text, meta jsonb, hash text)`,
  [Deno.readTextFileSync(new URL(`pipeline/_data/kb/${subject}-chunks.json`, ROOT))],
);
const { map } = read(`pipeline/_data/kb/${subject}-map.json`);
const progressPath = Deno.env.get("BEAR_PROGRESS");

// Named arguments, the way PostgREST calls /rpc/<fn>.
const rpc = (fn: string, args: Record<string, unknown>) => {
  const keys = Object.keys(args);
  return pg.query<Row>(`select * from public.${fn}(${keys.map((k, i) => `${k} => $${i + 1}`).join(", ")})`, keys.map((k) => args[k]))
    .then((r) => r.rows);
};
const ctx = {
  subject,
  rpc,
  map,
  progress: () => Promise.resolve(progressText(progressPath ? JSON.parse(Deno.readTextFileSync(progressPath)) : null, map, subject)),
  // One process per reply (claude -p starts it), so this counts per reply, as index.ts does: past the cap Bear hears so.
  show: (() => { let n = 0; return () => ++n <= MAX_EXTRAS; })(),
  guiding: Deno.env.get("BEAR_GUIDING") === "1", // set by server.ts from the last message, as index.ts works it out
};

// MCP over stdio: one JSON-RPC message per line.
const out = (msg: unknown) => Deno.stdout.writeSync(new TextEncoder().encode(JSON.stringify(msg) + "\n"));
async function answer(method: string, params: Record<string, unknown>) {
  if (method === "initialize") {
    return { protocolVersion: params.protocolVersion, capabilities: { tools: {} }, serverInfo: { name: "bear", version: "1" } };
  }
  if (method === "ping") return {};
  if (method === "tools/list") return { tools: TOOLS.map((t) => ({ name: t.name, description: t.description, inputSchema: t.input_schema })) };
  if (method === "tools/call") {
    try {
      const text = await runTool(String(params.name), (params.arguments || {}) as Record<string, unknown>, ctx);
      return { content: [{ type: "text", text }] };
    } catch (e) {
      return { content: [{ type: "text", text: String((e as Error)?.message || e) }], isError: true };
    }
  }
  throw Object.assign(new Error(`unknown method ${method}`), { code: -32601 });
}

let buffer = "";
for await (const chunk of Deno.stdin.readable.pipeThrough(new TextDecoderStream())) {
  buffer += chunk;
  let nl;
  while ((nl = buffer.indexOf("\n")) >= 0) {
    const line = buffer.slice(0, nl).trim();
    buffer = buffer.slice(nl + 1);
    if (!line) continue;
    const msg = JSON.parse(line);
    if (msg.id === undefined) continue; // notifications need no reply
    try {
      out({ jsonrpc: "2.0", id: msg.id, result: await answer(msg.method, msg.params || {}) });
    } catch (e) {
      out({ jsonrpc: "2.0", id: msg.id, error: { code: (e as { code?: number }).code || -32603, message: String((e as Error).message) } });
    }
  }
}
Deno.exit(0); // PGlite would otherwise keep the process alive for seconds after Claude Code hangs up
