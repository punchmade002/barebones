// The lessons that exist, for Bear (bear-chat.js plays them), the home page's Today block (dashboard.js) and the
// subject page's Lesson tile (app.js). A lesson belongs to one chapter, so a study-plan session on that chapter
// offers it. minutes is a guess from LESSONS.md §6's per-step rates; the only timed runs are the author's (about 20 each for bio10, 2026-12-14).
(function () {
  "use strict";

  const LESSONS = {
    "biology-osmosis": {
      subject: "biology", title: "Osmosis", chapter: "bio25", minutes: 30,
      files: ["./lessons/biology-osmosis-visuals.js?v=10", "./lessons/biology-osmosis.js?v=15"],
        audio: "./lessons/audio/biology-osmosis/manifest.js?v=2", // Bear's voice trial (scripts/lesson_audio.py); optional
    },
    // A chapter test (LESSONS.md §19): nothing taught, every outcome tested; listed after its chapter's lessons.
    "biology-bio25-test": {
      subject: "biology", kind: "test", title: "Osmosis: chapter test", chapter: "bio25", minutes: 15,
      files: ["./lessons/biology-bio25-test.js?v=1"],
      audio: "./lessons/audio/biology-bio25-test/manifest.js?v=1",
    },
    "biology-dna-rna": {
      subject: "biology", title: "DNA and RNA", chapter: "bio10", minutes: 25,
      files: ["./lessons/biology-dna-rna-visuals.js?v=2", "./lessons/biology-dna-rna.js?v=8"],
      audio: "./lessons/audio/biology-dna-rna/manifest.js?v=4",
    },
    "biology-genetic-code": {
      subject: "biology", title: "Genes and the genetic code", chapter: "bio10", minutes: 30,
      files: ["./lessons/biology-genetic-code-visuals.js?v=1", "./lessons/biology-genetic-code.js?v=6"],
      audio: "./lessons/audio/biology-genetic-code/manifest.js?v=4",
    },
    "biology-bio10-test": {
      subject: "biology", kind: "test", title: "DNA, RNA and the genetic code: chapter test", chapter: "bio10", minutes: 20,
      files: ["./lessons/biology-bio10-test.js?v=2"],
      audio: "./lessons/audio/biology-bio10-test/manifest.js?v=1",
    },
    "maths-statistics-1": {
      subject: "maths", title: "Statistics 1: Types of data and averages", chapter: "maths22", minutes: 20, // measured 2026-12-15: one run took 17 min
      files: ["./lessons/maths-statistics-1-visuals.js?v=4", "./lessons/maths-statistics-1.js?v=7"],
      audio: "./lessons/audio/maths-statistics-1/manifest.js?v=3",
    },
  };

  const desktop = typeof location !== "undefined" && location.protocol === "barebones:"; // the Mac app, Bear on the subscription
  const local = typeof location !== "undefined" && ["localhost", "127.0.0.1"].includes(location.hostname);
  // Lessons run in Bear's chat, so they show only where Bear does: admins, or the local simulator (?bear=sim).
  const allowed = (user) => Boolean(user?.isAdmin) || desktop || (local && sessionStorage.getItem("bb_bear_sim") === "1");
  const forSubject = (subject) => Object.entries(LESSONS).filter(([, l]) => l.subject === subject).map(([id, l]) => ({ id, ...l }));
  // The lesson after this one in the same chapter, in the order listed above (DNA and RNA, then the genetic code).
  const next = (id) => { const ids = Object.keys(LESSONS), at = ids.indexOf(id);
    return ids.slice(at + 1).find((n) => LESSONS[n].chapter === LESSONS[id]?.chapter) || null; };
  const forSession = (s) => forSubject(s.subject).find((l) => l.kind !== "test" && (s.chapters || []).includes(l.chapter)) || null;
  // Bear's chat on the subject page opens and starts the lesson (bear-chat.js startFromLink).
  const href = (id) => `app/${LESSONS[id].subject}/?lesson=${encodeURIComponent(id)}`;

  window.BarebonesLessons = { LESSONS, allowed, forSubject, forSession, href, next };
})();
