// Every piece of fixed text a lesson says on its stage, as bear-chat.js stageHtml shows it, with the key its audio is
// filed under. Read by scripts/lesson_audio.py, which records the clips; bear-chat.js looks clips up by the same key.
//
//   node scripts/lesson-audio-texts.mjs biology-osmosis      # JSON on stdout
import { createRequire } from "node:module";

// FNV-1a over UTF-16 code units, as audioKey() in bear-chat.js: the same text gives the same key in both.
export function audioKey(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0");
}

// What the stage shows, split the way stageHtml splits it: beats of Bear's words, the question in the card, and each
// hand-written choice reply. Bear's live replies aren't here: they're written by the model as the student goes.
export function lessonTexts(lesson) {
  const out = [];
  const add = (text, where) => { text = text.trim(); if (text) out.push({ key: audioKey(text), text, where }); };
  add("One you missed earlier. Second go:", "redo"); // a missed step's second go starts with this
  for (const x of lesson.steps) {
    const t = x.task, beats = x.say.trim().split(/\n{2,}/);
    const qm = t.type === "choice" && !t.prompt ? beats.at(-1).match(/(^|[.!:]\s+)([^.!:]*\?)\s*$/) : null;
    if (qm) { const rest = beats.at(-1).slice(0, qm.index + qm[1].length).trim(); if (rest) beats[beats.length - 1] = rest; else beats.pop(); }
    beats.forEach((b, i) => add(b, `${x.id} beat ${i + 1}`));
    if (qm) add(qm[2], `${x.id} question`);
    if (t.prompt && t.type !== "questions") add(t.prompt, `${x.id} question`);
    if (t.type === "questions") t.questions.forEach((q, i) => add(q, `${x.id} question ${i + 1}`));
    if (t.type === "choice") t.options.forEach((o, i) => add(o.reply, `${x.id} reply ${i + 1}`));
  }
  return out.filter((o, i) => out.findIndex((p) => p.key === o.key) === i);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const id = process.argv[2];
  if (!id) { console.error("usage: node scripts/lesson-audio-texts.mjs <lesson-id>"); process.exit(1); }
  globalThis.window = globalThis;
  createRequire(import.meta.url)(`../lessons/${id}.js`);
  const lesson = window.BEAR_LESSONS?.[id];
  if (!lesson) { console.error(`no lesson ${id} in lessons/${id}.js`); process.exit(1); }
  console.log(JSON.stringify(lessonTexts(lesson), null, 1));
}
