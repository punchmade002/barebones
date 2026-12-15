// Shared helpers for the lesson scripts (check_lesson_extra, diff_steps, make_preview, wire_lesson). Plain Node, no
// dependencies. Lessons are loaded straight from lessons/<id>.js (+ <id>-visuals.js), never through the registry,
// because these scripts run before a lesson is wired (COST_PLAYBOOK stages 8b to 11).
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const DEFAULT_ROOT = path.join(__dirname, "..");
const fail = (msg) => { console.error(`error: ${msg}`); process.exit(1); };

// Load a lesson and its visuals in a fresh sandbox, as tests/lessons.test.cjs does.
function loadLesson(id, root = DEFAULT_ROOT) {
  const window = {};
  const ctx = vm.createContext({ window, location: { hostname: "test" }, sessionStorage: { getItem: () => null } });
  const files = [`lessons/${id}-visuals.js`, `lessons/${id}.js`].filter((f) => fs.existsSync(path.join(root, f)));
  if (!files.includes(`lessons/${id}.js`)) throw new Error(`lessons/${id}.js not found under ${root}`);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
  const lesson = window.BEAR_LESSONS?.[id];
  if (!lesson) throw new Error(`lessons/${id}.js does not set window.BEAR_LESSONS["${id}"]`);
  return { lesson, visuals: window.BEAR_VISUALS || {}, files };
}

// The <text> contents and the aria-label of one drawn frame.
function frameText(html) {
  const strip = (s) => s.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
  const labels = [...html.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map((m) => strip(m[1])).filter(Boolean);
  const aria = (html.match(/aria-label="([^"]*)"/) || [])[1] || "";
  return { labels, aria };
}

// A stable string for deep comparison (object keys sorted).
const stable = (v) => JSON.stringify(v, (k, x) => x && typeof x === "object" && !Array.isArray(x)
  ? Object.fromEntries(Object.keys(x).sort().map((key) => [key, x[key]])) : x);

// Where a lesson's working files go: drafts/lessons/<subject>/_build/<id>/ (subject is the id's first word).
const subjectOf = (id) => id.split("-")[0];
const buildDir = (id, root = DEFAULT_ROOT, subject = subjectOf(id)) => path.join(root, "drafts", "lessons", subject, "_build", id);

// Tiny flag parser: node x.cjs <positional> [--flag] [--name value]
function parseArgs(argv, valueFlags = []) {
  const pos = [], flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) { const k = a.slice(2); if (valueFlags.includes(k)) flags[k] = argv[++i]; else flags[k] = true; } else pos.push(a);
  }
  return { pos, flags };
}

module.exports = { fs, path, DEFAULT_ROOT, fail, loadLesson, frameText, stable, subjectOf, buildDir, parseArgs };
