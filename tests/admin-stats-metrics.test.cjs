const test = require("node:test");
const assert = require("node:assert/strict");
const { compute, profile } = require("../admin-stats/metrics.js");

// Noon on 2026-12-07 local time; days counted back from there.
const NOW = new Date(2026, 11, 7, 12).getTime();
const ago = (n) => {
  const d = new Date(NOW - n * 86400000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const iso = (n, hour = 18) => { const d = new Date(NOW - n * 86400000); d.setHours(hour); return d.toISOString(); };

const raw = {
  users: [["a", "ann", iso(20)], ["b", "bob", iso(20)], ["c", "cat", iso(3)]],
  usage: [
    ["a", ago(20), "biology", "learn", 900], // activated on day 0
    ["a", ago(12), "biology", "test-session", 300],
    ["a", ago(1), "maths", "learn", 600],
    ["b", ago(20), "biology", "learn", 120], // not activated, never returns
  ],
  sessions: [["a", iso(1), 600, "mobile", ["learn"]], ["a", iso(12), 300, "desktop", ["test-session"]]],
  plans: [
    ["a", "scholar", "active", iso(15), iso(15), null], // no mrr_cents: falls back to the Scholar list price
    ["b", "master", "canceled", iso(18), iso(10), 2999], // paid from day 18 ago until day 10 ago
    ["c", "master", "trialing", iso(2), iso(2), 2999], // trials add nothing yet
  ],
};

test("counts actives, time, visits and payers in the range", () => {
  const m = compute(raw, 30, NOW);
  assert.equal(m.totals.users, 3);
  assert.equal(m.totals.active, 2);
  assert.equal(m.totals.secs, 1920);
  assert.equal(m.totals.visits, 2);
  assert.equal(m.totals.visitMedian, 450);
  assert.equal(m.totals.payers, 1);
  assert.equal(m.subjects[0].key, "biology");
  assert.equal(m.devices.get("mobile"), 1);
});

test("activation and retention follow each account from its sign-up day", () => {
  const m = compute(raw, 30, NOW);
  assert.equal(m.totals.activated, 1); // ann only; cat hasn't studied
  assert.equal(m.totals.signups, 3);
  const week1 = m.retention.find((r) => r.n === 7);
  assert.equal(week1.base, 2); // cat is too new to count
  assert.equal(week1.rate, 0.5);
});

test("a 7 day range compares with the 7 days before it", () => {
  const m = compute(raw, 7, NOW);
  assert.equal(m.totals.active, 1);
  assert.equal(m.totals.prevActive, 1); // ann on day 12
  assert.equal(m.daily.length, 7);
  assert.equal(m.lifecycle.new.length, 1);
});

test("users are cumulative and revenue is the monthly run rate on each day", () => {
  const m = compute(raw, 30, NOW);
  assert.equal(m.history.at(-1).users, 3);
  assert.equal(m.history.find((g) => g.day === m.today - 21).users, 0);
  assert.equal(m.totals.mrr, 12.99);
  assert.equal(m.history.find((g) => g.day === m.today - 12).mrr, 12.99 + 29.99);
  assert.equal(m.totals.payingNow, 1);
  assert.equal(m.totals.trialing, 1);
  assert.equal(compute(raw, 7, NOW).totals.mrrBefore, 12.99);
});

test("every tile has a value on each day of the range for its expanded chart", () => {
  const m = compute(raw, 30, NOW);
  const on = (n) => m.history.find((g) => g.day === m.today - n);
  assert.equal(m.history.length, 30);
  assert.deepEqual([on(20).signups, on(20).dau, on(20).secs, on(20).perUserDay], [2, 2, 1020, 510]);
  assert.equal(on(14).wau, 2); // both studied on day 20, inside the 7 days to day 14
  assert.equal(on(13).wau, 0);
  assert.equal(on(1).mau, 2); // bob's day 20 is still inside the 30 days to yesterday
  assert.equal(on(12).paying, 2);
  assert.deepEqual([on(1).visits, on(1).visitMedian, on(1).screens], [1, 600, 1]);
  assert.equal(on(2).visitMedian, null); // no visits: a gap in the line, not a zero
  // Ann and Bob's sign-up week is over and half activated; Cat's first week isn't.
  const weeks = m.activationWeeks.filter((w) => w.size);
  assert.deepEqual(weeks.map((w) => w.rate), [0.5]);
});

  const ms = (n, hour = 18) => Date.parse(iso(n, hour));
  const outcomes = { biology: [["bio-1", 10], ["bio-2", 10]], maths: [["m-1", 0], ["m-2", 0]] };
  const full = {
    ...raw,
    users: raw.users.map((u, i) => [...u, "self_service", i ? "google" : "email", i < 2, i < 2 ? iso(i * 3) : null]),
    study: [
      // ann: biology topic 1 done (all 10 cards) + 4 of topic 2 ticked; maths topic 1 done
      ["a", iso(1), 2, 3, "6th", ["biology", "maths"], ["maths"], iso(20), ["pe"], { biology: [5, 2] }, { biology: [true, 40] }, [3, 2, 1], "dark", [6, 9, ago(0)],
        { "bio-1": [1, 0], "bio-2": [0, 4], "m-1": [3, 0] }],
      ["b", iso(1), 0, 0, "5th", ["biology"], [], null, [], {}, {}, null, null, [2, 2, ago(5)], {}],
      ["ghost", iso(1), 9, 9, null, [], [], null, [], {}, {}, null, null, null, {}], // deleted account: ignored
    ],
    tests: [
      ["a", ms(1), "biology", 20, 600, 80, 8, 10, 6, 10],
      ["a", ms(1), "biology", 10, 600, 50, 1, 2, 0, 0],
      ["b", ms(40), "biology", 20, 300, 90, 0, 0, 0, 0], // outside 30 days
    ],
    treehouse: [["a", ago(1), "biology", 300, iso(1)], ["a", ago(2), "maths", 100, iso(2)], ["b", ago(1), "biology", 500, iso(1)]],
    players: [["a", 400, ago(0), 100, true, ["hat"]], ["b", 50, ago(14), 10, false, []]],
    friends: [["a", "b", true, iso(3)], ["c", "a", false, iso(1)]],
    feedback: [["b", "addressed", iso(3, 10), iso(3, 13), iso(2), 40], ["c", "open", iso(1), null, null, 10]],
    ink: [["a", "LC003.pdf", iso(1)], ["b", "LC003.pdf", iso(9)], ["b", "LC004.pdf", iso(50)]],
    snapshots: [[ago(1), { cards: 4, streaks: 1 }], [ago(0), { cards: 6, streaks: 1 }]],
  };
test("learning, tests, people, habits and community from the study export", () => {
  const m = compute(full, 30, NOW, outcomes);

  assert.deepEqual([m.learn.ticked, m.learn.topicsDone, m.learn.mastered, m.learn.levels], [4, 2, 1, [1, 0, 1]]);
  // Ann: biology 10 + 4 of 20 cards = 70% (maths has no cards, so it's left out); bob chose biology, 0%.
  assert.equal(m.learn.courseMedian, 0.35);
  assert.equal(m.learn.learners, 1);
  const bio = m.learn.bySubject.find((s) => s.key === "biology");
  assert.deepEqual([bio.students, bio.pct], [2, 0.35]); // bob chose biology and has 0%
  assert.equal(m.learn.bySubject.find((s) => s.key === "maths").pct, 0.5); // 1 of 2 topics
  assert.deepEqual([m.learn.own, m.learn.ownLearned, m.learn.ownMakers, m.learn.notes], [5, 2, 1, 3]);

  assert.deepEqual([m.testStats.count, m.testStats.takers, m.testStats.avg, m.testStats.passRate], [2, 1, 65, 0.5]);
  assert.equal(m.testStats.cardAccuracy, 9 / 12);
  assert.equal(m.testStats.examRate, 0.6);
  assert.equal(m.history.find((g) => g.day === m.today - 1).tests, 2);
  assert.equal(m.history.find((g) => g.day === m.today - 1).testScore, 65);
  assert.equal(m.top.find((u) => u.name === "ann").tests, 2);

  assert.deepEqual([m.people.studyRows, m.people.onboarded, m.people.onboardSameDay], [2, 1, 1]);
  assert.deepEqual(m.people.subjects.find((s) => s.key === "maths"), { key: "maths", value: 1, ordinary: 1 });
  assert.equal(m.people.confirmed, 2);
  assert.deepEqual(m.people.providers.map((p) => [p.key, p.value]), [["google", 2], ["email", 1]]);
  assert.deepEqual(m.people.lastSeen.map((b) => b.value), [1, 1, 0, 0, 0, 1]);

  assert.deepEqual([m.habits.live, m.habits.best, m.habits.avgLive], [1, 9, 6]); // bob's streak ended 5 days ago

  assert.deepEqual([m.tools.crunchers, m.tools.cutAvg, m.tools.englishUsers, m.tools.quotes], [1, 40, 1, 2]);

  assert.deepEqual([m.community.plays, m.community.players, m.community.avgScore], [3, 2, 300]);
  assert.equal(m.community.weekPoints, 300); // only ann's week is this week
  assert.deepEqual([m.community.friendships, m.community.pending, m.community.withFriend], [1, 1, 2]);

  assert.deepEqual([m.support.total, m.support.open, m.support.replyHours, m.support.seenRate], [2, 1, 3, 1]);
  assert.deepEqual([m.papers.papers, m.papers.inkers, m.papers.recent, m.papers.top[0]], [3, 2, 2, { key: "LC003.pdf", value: 2 }]);
  assert.equal(m.snapshots.at(-1).cards, 6);
  const yday = m.history.find((g) => g.day === m.today - 1);
  assert.deepEqual([yday.passRate, yday.cardAccuracy, yday.examRate, yday.timeUsed], [0.5, 9 / 12, 0.6, 0.75]);
  assert.equal(m.history.find((g) => g.day === m.today - 1).treeScore, 400); // 300 and 500
});

test("snapshot charts get one point per day, with gaps left empty", () => {
  const m = compute({ ...raw, snapshots: [[ago(5), { cards: 1, streaks: 2, streak_days: 6 }], [ago(1), { cards: 3 }]] }, 30, NOW, {});
  assert.equal(m.snapSeries.length, 6); // day 5 ago through today
  assert.equal(m.snapSeries[0].avg_streak, 3);
  assert.equal(m.snapSeries[1].cards, undefined); // nothing recorded 4 days ago
  assert.equal(m.snapSeries[4].cards, 3);
});

test("an export from before the study data still works", () => {
  const m = compute(raw, 30, NOW, {});
  assert.equal(m.learn.ticked, 0);
  assert.equal(m.testStats.count, 0);
  assert.equal(m.people.confirmed, null); // older users rows have no sign-in details
  assert.deepEqual(m.snapshots, []);
});


test("a student's profile gathers their time, learning, tests and a timeline", () => {
  const p = profile({ ...full, events: [["a", ago(1), "card-flip", "biology", 30], ["a", ago(0), "card-flip", "maths", 5], ["b", ago(0), "search", "general", 2]] }, "a", NOW, outcomes);
  assert.equal(p.name, "ann");
  assert.deepEqual([p.totals.secs, p.totals.days, p.totals.visits, p.totals.tests, p.totals.avgScore], [1800, 3, 2, 2, 65]);
  assert.equal(p.totals.course, 0.7); // the same 70% the dashboard gives her
  assert.deepEqual([p.totals.streak, p.totals.bestStreak, p.totals.plays, p.totals.bestScore, p.totals.points], [6, 9, 2, 300, 400]);
  assert.deepEqual([p.totals.friends, p.totals.pendingFriends, p.totals.papers], [1, 1, 1]);
  assert.equal(p.plan.product, "scholar");
  assert.deepEqual(p.subjects.map((s) => s.key).slice(0, 2), ["biology", "maths"]);
  assert.deepEqual(p.events, [{ key: "card-flip", value: 35 }]);
  assert.equal(p.daily.length, 21); // sign-up day to today
  assert.equal(p.timeline.find((e) => e.kind === "join").at, p.timeline.at(-1).at); // the oldest entry
  assert.ok(p.timeline.every((e, k) => !k || p.timeline[k - 1].at >= e.at), "newest first");
  assert.ok(p.timeline.some((e) => e.kind === "friend" && /cat/.test(e.text)));
  assert.equal(profile(full, "nobody", NOW, outcomes), null);
});

test("actions: totals, top actions, screens, errors and the study funnel", () => {
  const events = [
    ["a", ago(1), "screen-learn", "biology", 3], ["a", ago(1), "tap-flip-card", "biology", 40],
    ["a", ago(1), "test-start", "biology", 2], ["a", ago(1), "test-finish", "biology", 1],
    ["b", ago(2), "screen-learn", "maths", 1], ["b", ago(2), "js-error", "general", 2],
    ["c", ago(60), "tap-flip-card", "biology", 99], // outside the 30 days
  ];
  const m = compute({ ...full, events }, 30, NOW, outcomes);
  assert.deepEqual([m.actions.total, m.actions.doers, m.actions.errors, m.actions.errorStudents], [49, 2, 2, 1]);
  assert.deepEqual(m.actions.top[0], { key: "tap-flip-card", value: 40, students: 1 });
  assert.deepEqual(m.actions.screens, [{ key: "learn", value: 4, students: 2 }]);
  assert.deepEqual(m.actions.funnel.map((f) => f.value), [2, 2, 1, 1, 1]);
  const on = (n) => m.history.find((g) => g.day === m.today - n);
  assert.deepEqual([on(1).actions, on(1).doers, on(2).errors, on(2).screenOpens], [46, 1, 2, 1]);
  assert.equal(compute(full, 30, NOW, outcomes).actions.since, null); // before the counter: nothing
});

test("a period ending in the past leaves out accounts made after it", () => {
  const m = compute(raw, 7, NOW - 5 * 86400000); // ends before cat signed up (3 days ago)
  assert.equal(m.totals.users, 2);
  assert.equal(m.history.at(-1).users, 2);
});

test("a past period ignores what students did after it", () => {
  const m = compute(raw, 7, NOW - 5 * 86400000); // ann studied 1 day ago: after this period
  assert.ok(m.slipping.every((u) => u.quiet >= 0));
  assert.equal(m.top.length, 0); // nobody studied in the 7 days to 5 days ago
});

test("Instagram posts: markers, followers, and the week around each post", () => {
  const at = (n, hour) => iso(n, hour);
  const posts = [
    ["instagram", "p1", "reel", at(13, 18), "https://www.instagram.com/reel/a/", "Exam tips", 900, 700, 40, 3, 2, 5],
    ["instagram", "p2", "image", at(2, 9), "javascript:alert(1)", "<b>hi</b>", null, null, 10, 0, null, null],
    ["tiktok", "t1", "video", at(5, 9), null, "", 1, 1, 1, 1, 1, 1], // other networks are left out
  ];
  const social = [["instagram", ago(20), 400], ["instagram", ago(1), 450]];
  const m = compute({ ...raw, posts, social }, 30, NOW);
  const ig = m.instagram;
  assert.equal(ig.posts.length, 2);
  assert.equal(ig.posts[0].id, "p2"); // newest first
  assert.equal(ig.posts[0].url, null); // only instagram.com links
  assert.equal(ig.posts[0].complete, false); // its week isn't over
  const p1 = ig.posts[1];
  // Week from day 13 ago: ann studied on day 12 (300s); the week before has day 20 (900 + 120s).
  assert.deepEqual([p1.after.secs, p1.after.actives, p1.before.secs], [300, 1 / 7, 1020]);
  assert.equal(p1.overlap, false);
  assert.deepEqual([ig.followersNow, ig.followersBefore], [450, null]);
  assert.equal(m.history.find((g) => g.day === m.today - 13).posts, 1);
  assert.equal(m.history.find((g) => g.day === m.today - 1).followers, 450);
  assert.equal(compute(raw, 30, NOW).instagram.posts.length, 0); // older exports still work
});
