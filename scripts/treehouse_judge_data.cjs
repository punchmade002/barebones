#!/usr/bin/env node
// Writes supabase/functions/treehouse-judge/questions.json from the Treehouse bank in daily-game.js.
// The judge only answers for questions in this file, so it can't be used as a general model endpoint.
// Run after adding questions to the bank:  node scripts/treehouse_judge_data.cjs
// (tests/treehouse_judge_test.ts fails if the file is out of date.)
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
function build() {
  const context = {};
  context.window = context;
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, 'daily-game.js'), 'utf8'), context);
  const out = {};
  for (const q of context.DAILY_GAME.BANK) {
    out[q.q] = { s: q.s, a: q.a.map((a) => (a[2] && a[2].length ? [a[0], a[1], a[2]] : [a[0], a[1]])) };
  }
  return JSON.stringify(out) + '\n';
}

module.exports = { build };
if (require.main === module) {
  const file = path.join(root, 'supabase/functions/treehouse-judge/questions.json');
  fs.writeFileSync(file, build());
  console.log('wrote', path.relative(root, file));
}
