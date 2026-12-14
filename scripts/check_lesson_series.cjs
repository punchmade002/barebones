// Checks drafts/lessons/<subject>/series.json against the skills map: every skill of each chapter is taught once,
// a lesson may also continue a skill an earlier lesson started ("continues"); no lesson needs a skill taught later, and cross-chapter needs are listed. Run: node scripts/check_lesson_series.cjs maths
const fs = require("fs"), path = require("path"), assert = require("assert");
const subject = process.argv[2] || "maths", root = path.join(__dirname, "..");
const plan = JSON.parse(fs.readFileSync(path.join(root, `drafts/lessons/${subject}/series.json`), "utf8"));
const skills = require(path.join(root, `pipeline/requirements/${subject}/skills.json`));
const list = Array.isArray(skills) ? skills : skills.skills || Object.values(skills), by = Object.fromEntries(list.map((s) => [s.id, s]));
for (const [id, o] of Object.entries(plan.prereqOverrides || {})) by[id] = { ...by[id], prereqs: o.prereqs }; // agreed in the plan, fixed at source later
const tags = require(path.join(root, `pipeline/requirements/${subject}/skill-tags.json`));
const parts = {}; for (const [k, v] of Object.entries(tags)) for (const id of v.skills || []) (parts[id] ||= { H: 0, O: 0 })[/higher/.test(k) ? "H" : "O"]++;
const taught = {}; let order = 0; const out = [];
for (const c of plan.chapters) {
  const inChapter = list.filter((s) => s.chapter === c.chapter).map((s) => s.id);
  const covered = c.lessons.flatMap((l) => l.skills);
  assert.deepStrictEqual([...covered].sort(), [...inChapter].sort(), `${c.chapter}: the lessons cover each of its ${inChapter.length} skills exactly once`);
  for (const l of c.lessons) {
    order++;
    for (const id of l.continues || []) assert.ok(taught[id] && taught[id] < order, `${c.series} ${l.n} continues ${id}, which no earlier lesson starts`);
    for (const id of l.skills) taught[id] = order;
    const outside = new Set();
    for (const id of l.skills) for (const p of by[id].prereqs || []) {
      if (!by[p] || !plan.chapters.some((x) => x.chapter === by[p].chapter)) { outside.add(p); continue; }
      assert.ok(taught[p] && taught[p] <= order, `${c.series} ${l.n} needs ${p} (for ${id}) before it is taught`);
    }
    const levels = [...new Set(l.skills.map((id) => by[id].level))].join("/");
    const all = [...l.skills, ...(l.continues || [])];
    const h = all.reduce((t, id) => t + (parts[id]?.H || 0), 0), o = all.reduce((t, id) => t + (parts[id]?.O || 0), 0);
    out.push(`${c.series} ${l.n}: ${l.title} [${levels}] ${l.skills.length} skills${l.continues ? ` (continues ${l.continues.join(", ")})` : ""}, tagged parts HL ${h} / OL ${o}${outside.size ? `; from outside strand: ${[...outside].join(", ")}` : ""}`);
  }
}
console.log(out.join("\n") + `\nok: ${order} lessons, ${Object.keys(taught).length} skills, each taught once, every need taught first`);
