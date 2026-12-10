// Login streak: how many days in a row the student has opened the app while signed in.
// Kept on the student as loginStreak { last, count, best }, with days as local "YYYY-MM-DD"
// (BarebonesUsage.localDay), and synced with the rest of their study state (serializeStudyUser).
(function () {
  // Whole days since 1970 for a "YYYY-MM-DD", read as UTC so clock changes can't shift it
  const dayNumber = (day) => Date.parse(`${day}T00:00:00Z`) / 864e5;

  // Counts `today` in the streak; returns true when that changed anything (so the caller saves)
  function markDay(user, today) {
    if (!user) return false;
    const s = user.loginStreak;
    if (s?.last === today) return false;
    const count = s && dayNumber(today) - dayNumber(s.last) === 1 ? s.count + 1 : 1;
    user.loginStreak = { last: today, count, best: Math.max(count, s?.best || 0) };
    return true;
  }

  // Two devices' streaks: runs that overlap or touch join up, so a phone that only saw today
  // can't reset a week built on the laptop
  function merge(a, b) {
    if (!a || !b) return a || b || undefined;
    const [newer, older] = a.last >= b.last ? [a, b] : [b, a];
    const start = (s) => dayNumber(s.last) - s.count + 1;
    const joined = start(newer) <= dayNumber(older.last) + 1;
    const count = joined ? dayNumber(newer.last) - Math.min(start(newer), start(older)) + 1 : newer.count;
    return { last: newer.last, count, best: Math.max(count, a.best || 0, b.best || 0) };
  }

  // The streak as it stands today: a run that ended before yesterday is over
  function current(streak, today) {
    if (!streak) return 0;
    return dayNumber(today) - dayNumber(streak.last) <= 1 ? streak.count : 0;
  }

  window.BarebonesStreak = { markDay, merge, current };
})();
