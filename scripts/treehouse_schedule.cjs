// Freeze upcoming Treehouse games into daily-game.js's SCHEDULE, so adding questions to the bank later
// can't change a game that's already published. Each day is the per-subject rotation for that day.
//
//   node scripts/treehouse_schedule.cjs 2026-12-07 4    # freeze 4 days from 7 Dec (keeps days already frozen)
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const file = path.join(__dirname, "..", "daily-game.js");
const [from, count] = [process.argv[2], Number(process.argv[3] || 3)];
if (!/^\d{4}-\d{2}-\d{2}$/.test(from || "") || !(count > 0)) {
  console.error("usage: node scripts/treehouse_schedule.cjs YYYY-MM-DD [days]");
  process.exit(1);
}

const src = fs.readFileSync(file, "utf8");
const context = {};
context.window = context;
vm.createContext(context);
vm.runInContext(src, context);
const G = context.DAILY_GAME;

const schedule = JSON.parse(JSON.stringify(G.SCHEDULE));
for (let n = 0; n < count; n++) {
  const day = new Date(Date.parse(from) + n * 864e5).toISOString().slice(0, 10);
  schedule[day] = schedule[day] || {};
  // never rewrite a published game; a subject added later gets its own games on days already frozen
  for (const s of G.SUBJECTS) if (!schedule[day][s]) schedule[day][s] = G.rotation(day, s).map((i) => G.BANK[i].q);
}

const q = (s) => "'" + s.replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
const body = Object.keys(schedule).sort().map((day) =>
  `    '${day}': {\n` + Object.entries(schedule[day]).map(([s, qs]) =>
    `      ${q(s)}: [\n` + qs.map((t) => `        ${q(t)},`).join("\n") + "\n      ],").join("\n") + "\n    },").join("\n");
const block = `  // SCHEDULE:start\n  var SCHEDULE = {\n${body}\n  };\n  // SCHEDULE:end`;
const out = src.replace(/  \/\/ SCHEDULE:start[\s\S]*?\/\/ SCHEDULE:end/, block);
if (out === src && !src.includes(block)) throw new Error("SCHEDULE markers not found");
fs.writeFileSync(file, out);
console.log("SCHEDULE now covers", Object.keys(schedule).sort().join(", "));
