// Drive the real lesson-tracker.js and capture what it sends and keeps, for the SQL test and the page check.
const fs = require("node:fs");
const { createLessonTracker, RING_KEY } = require(require("node:path").join(__dirname, "..", "..", "..", "..", "lesson-tracker.js"));
const mem = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) }; };
let clock = Date.now() - 15 * 60000;
const storage = mem(), sent = [];
let ids = 0;
const t = createLessonTracker({
  now: () => clock, storage, session: mem(), isVisible: () => true, getUserId: () => "u1", device: () => "mobile",
  uuid: () => `abcdef00-0000-4000-8000-${String(++ids).padStart(12, "0")}`,
  send: async (p) => { sent.push(JSON.parse(JSON.stringify(p))); },
});
const adv = (ms) => { for (let left = ms; left > 0; left -= 1000) { clock += Math.min(1000, left); t.markInput(); t.tick(); } };
(async () => {
  t.startRun({ lessonId: "maths-statistics-1", lessonV: "5", sim: true, refresh: true });
  t.showStep({ stepId: "intro", part: 1, kind: "next" }); t.beat(); t.beat(); adv(40000); t.leaveStep();
  t.showStep({ stepId: "check-1", part: 1, kind: "choice" }); adv(12000); t.pick(2, "right"); adv(3000); t.leaveStep();
  t.showStep({ stepId: "A1", part: 1, kind: "type" }); adv(60000); t.ask(); adv(30000); t.outcome({ outcome: "partly", got: 3, of: 5 }); adv(5000); t.leaveStep();
  t.skipStep({ stepId: "A2", part: 1, kind: "next" });
  t.showStep({ stepId: "A1", part: 1, kind: "type", attempt: 2 }); adv(20000); t.outcome({ outcome: "right", got: 5, of: 5 }); adv(2000); t.leaveStep();
  t.endRun("done");
  for (let i = 0; i < 10; i++) await new Promise((r) => setImmediate(r));
  await t.flush();
  for (let i = 0; i < 10; i++) await new Promise((r) => setImmediate(r));
  fs.writeFileSync(process.argv[2], JSON.stringify(sent));
  fs.writeFileSync(process.argv[3], storage.getItem(RING_KEY));
  console.log("payloads", sent.length, "steps", sent.flatMap((p) => p.runs.flatMap((r) => r.steps)).length);
  console.log(JSON.stringify(sent[sent.length - 1].runs[0].run), JSON.stringify(sent[0].runs[0].steps[0] || sent[1].runs[0].steps[0]));
})();
