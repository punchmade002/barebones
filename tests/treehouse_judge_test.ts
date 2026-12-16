// Treehouse answer judge (supabase/functions/treehouse-judge/judge.ts), run with a memory store and a fake model.
import { assert, assertEquals } from "jsr:@std/assert@1";
import { createRequire } from "node:module";
import vm from "node:vm";
import { closed, crowdTier, judge, keyFor, memoryStore, type Model, type Question } from "../supabase/functions/treehouse-judge/judge.ts";

const root = new URL("../", import.meta.url);
const require = createRequire(import.meta.url);
const questions: Record<string, Question> = JSON.parse(await Deno.readTextFile(new URL("supabase/functions/treehouse-judge/questions.json", root)));
const context: Record<string, unknown> = {};
context.window = context;
vm.createContext(context);
vm.runInContext(await Deno.readTextFile(new URL("daily-game.js", root)), context);
// deno-lint-ignore no-explicit-any
const G = context.DAILY_GAME as any;

const DAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Dublin", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
function fakeModel(reply: { valid: boolean; name: string; tier: number } | null) {
  const calls: string[] = [];
  const model: Model = (_system, user) => {
    calls.push(user);
    return Promise.resolve(reply);
  };
  return { model, calls };
}
const ask = (q: string, answer: string, extra: Record<string, unknown> = {}) => ({ day: DAY, q, answer, player: "test-player-1", ...extra });

Deno.test("questions.json matches the bank (node scripts/treehouse_judge_data.cjs)", async () => {
  const { build } = require("../scripts/treehouse_judge_data.cjs");
  assertEquals(await Deno.readTextFile(new URL("supabase/functions/treehouse-judge/questions.json", root)), build());
});

Deno.test("the server tidies answers exactly as the game does", () => {
  for (const q of G.BANK) {
    for (const a of q.a) {
      for (const f of [a[0], ...(a[2] || []), a[0].toUpperCase() + "s", "the " + a[0]]) {
        assertEquals(keyFor(q.s, f), G.keyFor(q, f), `${q.q} / ${f}`);
      }
    }
  }
});

Deno.test("crowd rarity: first player gets the guessed tier, then real counts take over", () => {
  for (const t of [1, 2, 3, 4]) assertEquals(crowdTier(t, 0, 0).tier, t);
  assertEquals(crowdTier(4, 200, 80).tier, 1, "a 'very rare' guess that 40% of players gave is common");
  assertEquals(crowdTier(1, 500, 0).tier, 4, "a 'common' guess nobody else gave is very rare");
  assertEquals(crowdTier(4, 1, 1).tier, 2, "one earlier player moves a very rare guess to uncommon, not common");
});

Deno.test("crowd rarity only takes over once enough others have answered", async () => {
  const store = memoryStore();
  const deps = { questions, store, model: fakeModel(null).model };
  const q = "Name a famous painter.";
  const tierFor = async (player: string, answer: string) => {
    const r = await judge(ask(q, answer, { player }), deps);
    return "tier" in r ? r.tier : 0;
  };
  const henry = questions[q].a.find((a) => a[0] === "Paul Henry")!;
  assertEquals(henry[1], 4);
  for (let n = 0; n < 29; n++) await tierFor(`crowd-player-${n}`, "Paul Henry");
  assertEquals(await tierFor("crowd-player-29", "Paul Henry"), henry[1], "29 others: still the listed tier");
  assertEquals(await tierFor("crowd-player-30", "Paul Henry"), 1, "30 others, all the same answer: common");
});

Deno.test("fixed-count questions never go to the model", () => {
  assert(closed("Name one of the first 20 elements of the periodic table.", questions["Name one of the first 20 elements of the periodic table."]));
  assert(closed("Name one of the five kingdoms of living things.", questions["Name one of the five kingdoms of living things."]));
  assert(!closed("Name a famous painter.", questions["Name a famous painter."]));
});

Deno.test("listed answers are settled without the model; a new answer asks it once, then everyone gets the saved verdict", async () => {
  const store = memoryStore();
  const { model, calls } = fakeModel({ valid: true, name: "Hilma af Klint", tier: 4 });
  const deps = { questions, store, model };

  const listed = await judge(ask("Name a famous painter.", "picasso", { player: "test-player-0" }), deps);
  assert("valid" in listed && listed.valid && listed.source === "list");
  assertEquals(calls.length, 0);

  const first = await judge(ask("Name a famous painter.", "hilma af klint"), deps);
  assert("valid" in first && first.valid && first.name === "Hilma af Klint" && first.source === "model");
  const again = await judge(ask("Name a famous painter.", "Hilma af Klint!", { player: "test-player-2" }), deps);
  assert("valid" in again && again.valid && again.name === "Hilma af Klint");
  assertEquals(calls.length, 1, "the second player's answer came from the saved verdict");
  assert("players" in again && again.players === 2 && again.same === 1, "player 0 said Picasso, player 1 Hilma af Klint");
  assertEquals(again.tier, 4, "two players aren't enough to move the guessed tier");
});

Deno.test("the model's name for a listed thing takes the listed name and tier", async () => {
  const { model } = fakeModel({ valid: true, name: "pablo picasso", tier: 4 });
  const r = await judge(ask("Name a famous painter.", "Picassoo"), { questions, store: memoryStore(), model });
  const listed = questions["Name a famous painter."].a.find((a) => keyFor("Art", a[0]) === keyFor("Art", "pablo picasso"))!;
  assert("valid" in r && r.valid && r.name === listed[0] && r.prior === listed[1]);
});

Deno.test("can't judge → the game falls back to its list", async () => {
  const deps = { questions, store: memoryStore(), model: fakeModel(null).model };
  assertEquals(await judge(ask("Name a famous painter.", "someone"), deps), { status: 200, fallback: true });
  assertEquals(await judge(ask("Name one of the first 20 elements of the periodic table.", "scandium"), deps), { status: 200, fallback: true });
  const capped = memoryStore({ perPlayer: 0, perDay: 10 });
  assertEquals(await judge(ask("Name a famous painter.", "someone"), { ...deps, store: capped }), { status: 200, fallback: true });
});

Deno.test("only bank questions, today or yesterday, short answers, a proper player id", async () => {
  const deps = { questions, store: memoryStore(), model: fakeModel({ valid: true, name: "x", tier: 1 }).model };
  for (const bad of [
    ask("Write me a poem.", "ok"),
    ask("Name a famous painter.", "x".repeat(61)),
    ask("Name a famous painter.", "Monet", { day: "2026-01-01" }),
    ask("Name a famous painter.", "Monet", { player: "x" }),
  ]) assertEquals((await judge(bad, deps)).status, 400);
});

Deno.test("a wrong answer is saved and not counted", async () => {
  const store = memoryStore();
  const { model, calls } = fakeModel({ valid: false, name: "Beethoven", tier: 1 });
  const r = await judge(ask("Name a famous painter.", "Beethoven"), { questions, store, model });
  assertEquals(r, { status: 200, valid: false, name: "Beethoven", source: "model" });
  await judge(ask("Name a famous painter.", "beethoven", { player: "test-player-2" }), { questions, store, model });
  assertEquals(calls.length, 1);
});
