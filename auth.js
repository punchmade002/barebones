(function () {
  "use strict";

  const config = window.BAREBONES_AUTH_CONFIG || {};
  const url = String(config.supabaseUrl || "").trim();
  const key = String(config.supabasePublishableKey || config.supabaseAnonKey || "").trim();
  const configured =
    Boolean(window.supabase?.createClient) &&
    /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) &&
    key.length > 20 &&
    !url.includes("YOUR_PROJECT") &&
    !key.includes("YOUR_PUBLISHABLE_KEY");

  let client = null;
  let session = null;
  const listeners = new Set();

  // A confirmation or reset link that failed (expired, already used, opened by a
  // mail scanner first) comes back as #error=...&error_description=... Read it
  // before Supabase parses the URL so the app can explain what happened.
  const urlAuthError = (() => {
    if (typeof URLSearchParams !== "function") return null;
    const hash = String(window.location.hash || "").replace(/^#/, "");
    const query = String(window.location.search || "").replace(/^\?/, "");
    const params = new URLSearchParams(hash.includes("=") ? hash : query);
    const description = params.get("error_description");
    if (!params.get("error") && !description) return null;
    return {
      code: params.get("error_code") || params.get("error") || "",
      message: (description || "").replace(/\+/g, " "),
    };
  })();

  function notify(event, nextSession) {
    session = nextSession || null;
    if (session) {
      localStorage.setItem("bb_has_auth_session", "1");
    } else {
      localStorage.removeItem("bb_has_auth_session");
    }
    window.setTimeout(() => {
      listeners.forEach((listener) => listener(event, session));
    }, 0);
  }

  const readyPromise = (async () => {
    if (!configured) return null;

    client = window.supabase.createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });

    client.auth.onAuthStateChange((event, nextSession) => {
      notify(event, nextSession);
    });

    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    session = data.session || null;
    if (session) localStorage.setItem("bb_has_auth_session", "1");
    return session;
  })();

  function requireClient() {
    if (!client) {
      throw new Error("Account services are not configured yet.");
    }
    return client;
  }

  function normalizeUsername(value) {
    return String(value || "").trim().toLowerCase();
  }

  // Real inbox domains; anything a couple of letters off one is almost always a typo.
  const commonEmailDomains = [
    "gmail.com", "googlemail.com", "hotmail.com", "hotmail.co.uk", "outlook.com", "outlook.ie",
    "live.com", "live.ie", "msn.com", "icloud.com", "me.com", "mac.com", "yahoo.com", "yahoo.ie",
    "yahoo.co.uk", "ymail.com", "mail.com", "eircom.net", "proton.me", "protonmail.com",
  ];

  function editDistance(a, b) {
    let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i += 1) {
      const row = [i];
      for (let j = 1; j <= b.length; j += 1) {
        row[j] = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      previous = row;
    }
    return previous[b.length];
  }

  // "jo@gmial.com" -> "jo@gmail.com"; null when the domain is fine or not near a known one.
  function emailTypoSuggestion(email) {
    const [local, domain = ""] = String(email || "").trim().toLowerCase().split("@");
    if (!domain || commonEmailDomains.includes(domain)) return null;
    const match = commonEmailDomains.find((known) => editDistance(domain, known) <= 2);
    return match ? `${local}@${match}` : null;
  }

  // Only the domain (e.g. "gmail.com") goes to Cloudflare DNS. Fails open if it can't be reached.
  async function emailDomainAcceptsMail(email) {
    const domain = String(email || "").trim().toLowerCase().split("@")[1];
    if (!domain) return false;
    try {
      const response = await window.fetch(
        `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`,
        { headers: { accept: "application/dns-json" } }
      );
      const result = await response.json();
      if (result.Status === 3) return false; // domain doesn't exist
      if (result.Status !== 0) return true;
      return (result.Answer || []).some((record) => record.type === 15 && record.data !== "0 .");
    } catch {
      return true;
    }
  }

  // Email links land on app.html beside the page they came from; a subject page
  // (/app/<subject>/) sits one folder below it.
  function redirectUrl() {
    const path = window.location.pathname.replace(/\/app\/[a-z-]+\/$/, "/").replace(/\/[^/]*$/, "/app.html");
    return `${window.location.origin}${path}`;
  }

  async function isUsernameAvailable(username) {
    const authClient = requireClient();
    const normalized = normalizeUsername(username);
    const { data, error } = await authClient.rpc("username_available", {
      candidate: normalized,
    });
    if (error) throw error;
    return Boolean(data);
  }

  // True when the username is free, or is held by a never-confirmed sign-up with
  // this same email (so someone whose first email never arrived can try again).
  // Falls back to the plain check until supabase/signup-fixes.sql is applied.
  async function canClaimUsername(username, email) {
    const authClient = requireClient();
    const { data, error } = await authClient.rpc("username_claimable", {
      candidate: normalizeUsername(username),
      candidate_email: String(email || "").trim().toLowerCase(),
    });
    if (error) return isUsernameAvailable(username);
    return Boolean(data);
  }

  async function resendConfirmation(email) {
    const authClient = requireClient();
    const { error } = await authClient.auth.resend({
      type: "signup",
      email: String(email || "").trim().toLowerCase(),
      options: { emailRedirectTo: redirectUrl() },
    });
    if (error) throw error;
  }

  // Bump when terms.html or privacy.html change in a way users must agree to again.
  const TERMS_VERSION = "2026-11-06";

  async function signUp({ username, email, password, origin = "self_service", marketingOptIn = false, teacher = null }) {
    const authClient = requireClient();
    const normalized = normalizeUsername(username);

    if (!(await canClaimUsername(normalized, email))) {
      const error = new Error("That username is already taken.");
      error.code = "username_taken";
      throw error;
    }

    const { data, error } = await authClient.auth.signUp({
      email: String(email || "").trim().toLowerCase(),
      password,
      options: {
        emailRedirectTo: redirectUrl(),
        data: {
          username: normalized,
          account_origin: origin,
          // Proof of what the person agreed to, stored on their Supabase auth user.
          terms_version: TERMS_VERSION,
          terms_accepted_at: new Date().toISOString(),
          marketing_opt_in: Boolean(marketingOptIn),
          ...(teacher && { role: "teacher", title: teacher.title, last_name: teacher.lastName }),
        },
      },
    });
    if (error) throw error;
    return data;
  }

  async function signIn(email, password) {
    const authClient = requireClient();
    const { data, error } = await authClient.auth.signInWithPassword({
      email: String(email || "").trim().toLowerCase(),
      password,
    });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    const authClient = requireClient();
    const { error } = await authClient.auth.signOut();
    if (error) throw error;
    localStorage.removeItem("bb_has_auth_session");
    // The Bear lesson runs kept in this browser (lesson-tracker.js): the next person on a shared device mustn't see
    // them. Runs still waiting to send are kept per account and go when that account signs in again.
    localStorage.removeItem("bb-lesson-runs-v1");
  }

  async function sendPasswordReset(email) {
    const authClient = requireClient();
    const { error } = await authClient.auth.resetPasswordForEmail(
      String(email || "").trim().toLowerCase(),
      { redirectTo: redirectUrl() }
    );
    if (error) throw error;
  }

  async function updatePassword(password) {
    const authClient = requireClient();
    const { data, error } = await authClient.auth.updateUser({ password });
    if (error) throw error;
    return data;
  }

  async function getAccountSnapshot() {
    const authClient = requireClient();
    const currentSession = session || (await authClient.auth.getSession()).data.session;
    if (!currentSession?.user) return null;

    const userId = currentSession.user.id;
    const [profileResult, studyResult, entitlementResult] = await Promise.all([
      authClient
        .from("profiles")
        .select("id, username, account_origin, created_at")
        .eq("id", userId)
        .maybeSingle(),
      authClient
        .from("study_states")
        .select("data, updated_at")
        .eq("user_id", userId)
        .maybeSingle(),
      authClient
        .from("entitlements")
        .select("product_key, status, current_period_end")
        .eq("user_id", userId),
    ]);

    if (profileResult.error) throw profileResult.error;
    if (studyResult.error) throw studyResult.error;
    if (entitlementResult.error) throw entitlementResult.error;

    return {
      user: currentSession.user,
      profile: profileResult.data || {
        id: userId,
        username: normalizeUsername(currentSession.user.user_metadata?.username),
        account_origin: currentSession.user.user_metadata?.account_origin || "self_service",
      },
      studyData: studyResult.data?.data || null,
      studyUpdatedAt: studyResult.data?.updated_at || null,
      entitlements: entitlementResult.data || [],
    };
  }

  async function saveStudyData(data) {
    const authClient = requireClient();
    const currentSession = session || (await authClient.auth.getSession()).data.session;
    if (!currentSession?.user) return false;

    const { error } = await authClient.from("study_states").upsert(
      {
        user_id: currentSession.user.id,
        data,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );
    if (error) throw error;
    return true;
  }

  // Exam paper markup: one row per paper file (see supabase/paper-ink.sql)
  async function loadPaperInk(file) {
    const authClient = requireClient();
    const { data, error } = await authClient
      .from("paper_ink")
      .select("data, updated_at")
      .eq("file", file)
      .maybeSingle();
    if (error) throw error;
    return data ? { data: data.data || {}, updatedAt: data.updated_at } : null;
  }

  async function savePaperInk(file, data) {
    const authClient = requireClient();
    const currentSession = session || (await authClient.auth.getSession()).data.session;
    if (!currentSession?.user) return null;
    const updatedAt = new Date().toISOString();
    const { error } = await authClient.from("paper_ink").upsert(
      { user_id: currentSession.user.id, file, data, updated_at: updatedAt },
      { onConflict: "user_id,file" }
    );
    if (error) throw error;
    return updatedAt;
  }

  async function currentUserId() {
    const authClient = requireClient();
    const currentSession = session || (await authClient.auth.getSession()).data.session;
    return currentSession?.user?.id || "";
  }

  async function submitFeedback(message) {
    const authClient = requireClient();
    const { data, error } = await authClient.rpc("submit_feedback", {
      feedback_message: String(message || ""),
    });
    if (error) throw error;
    return data;
  }

  // Replies the admin wrote that this student has not yet been shown.
  async function getUnseenFeedbackReplies() {
    const authClient = requireClient();
    const userId = await currentUserId();
    if (!userId) return [];
    const { data, error } = await authClient
      .from("feedback")
      .select("id, message, reply, created_at, addressed_at")
      .eq("user_id", userId)
      .eq("status", "addressed")
      .not("reply", "is", null)
      .is("reply_seen_at", null)
      .order("addressed_at", { ascending: true });
    if (error) throw error;
    return data || [];
  }

  async function markFeedbackRepliesSeen(ids) {
    if (!ids?.length) return;
    const authClient = requireClient();
    const { error } = await authClient.rpc("mark_feedback_replies_seen", {
      feedback_ids: ids,
    });
    if (error) throw error;
  }

  async function isAdmin() {
    const authClient = requireClient();
    const { data, error } = await authClient.rpc("is_admin");
    // Before feedback.sql is applied the function does not exist: not an admin.
    if (error) return false;
    return Boolean(data);
  }

  async function listFeedback() {
    const authClient = requireClient();
    const { data, error } = await authClient
      .from("feedback")
      .select("id, username, message, status, reply, created_at, addressed_at, reply_seen_at")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw error;
    return data || [];
  }

  async function addressFeedback(id, reply) {
    const authClient = requireClient();
    const { error } = await authClient.rpc("address_feedback", {
      feedback_id: id,
      reply_text: String(reply || ""),
    });
    if (error) throw error;
  }

  async function reopenFeedback(id) {
    const authClient = requireClient();
    const { error } = await authClient.rpc("reopen_feedback", { feedback_id: id });
    if (error) throw error;
  }

  async function recordUsage(entries) {
    if (!entries?.length) return;
    const authClient = requireClient();
    const { error } = await authClient.rpc("record_usage", { entries });
    if (error) throw error;
  }

  // Bear lesson run tracker (lesson-tracker.js): { runs: [{ run, steps }] } into lesson_runs / lesson_steps
  // through record_lesson_events() (supabase/lesson-runs.sql). Throws when it didn't land, so the queue keeps it.
  async function recordLessonEvents(payload) {
    if (!payload?.runs?.length) return;
    const authClient = requireClient();
    const { error } = await authClient.rpc("record_lesson_events", { payload });
    if (error) throw error;
  }

  // The same, for a page being hidden or closed: a plain fetch with keepalive, which the browser finishes after the
  // page has gone (supabase-js's rpc() waits on the session before it fetches, so an unload cancels it). Started
  // synchronously with the cached token; returns false when it can't start one (signed out, too big for keepalive's
  // 64 KB). Never throws; whether it landed isn't known, so the caller keeps its queue.
  function recordLessonEventsKeepalive(payload) {
    const token = session?.access_token;
    if (!configured || !token || !payload?.runs?.length || typeof fetch !== "function") return false;
    const body = JSON.stringify({ payload });
    if (body.length > 60000) return false;
    try {
      fetch(`${url}/rest/v1/rpc/record_lesson_events`, {
        method: "POST",
        keepalive: true,
        headers: { apikey: key, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body,
      }).catch(() => {});
      return true;
    } catch (error) {
      return false;
    }
  }

  // The signed-in student's own rows from sinceDay ("YYYY-MM-DD") on: [{ day, subject, seconds }].
  // Filtered by user id because admins can read everyone's rows; paged past the API's row cap.
  async function myUsage(sinceDay) {
    const authClient = requireClient();
    const userId = await currentUserId();
    if (!userId) return [];
    const PAGE = 1000;
    const rows = [];
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await authClient
        .from("usage_time")
        .select("day,subject,seconds")
        .eq("user_id", userId)
        .gte("day", sinceDay)
        .order("day")
        .range(from, from + PAGE - 1);
      if (error) throw error;
      rows.push(...(data || []));
      if (!data || data.length < PAGE) return rows;
    }
  }

  // sinceDay: "YYYY-MM-DD" or null for all time. Admin only.
  async function adminUsageStats(sinceDay) {
    const authClient = requireClient();
    const { data, error } = await authClient.rpc("admin_usage_stats", {
      since_day: sinceDay || null,
    });
    if (error) throw error;
    return data || [];
  }

  // Leaderboard, friends and bear accessories (supabase/leaderboard.sql, leaderboard.js)
  async function rpc(name, args) {
    const { data, error } = await requireClient().rpc(name, args);
    if (error) throw error;
    return data;
  }

  window.BarebonesAuth = {
    rpc,
    recordUsage,
    recordLessonEvents,
    recordLessonEventsKeepalive,
    myUsage,
    adminUsageStats,
    submitFeedback,
    getUnseenFeedbackReplies,
    markFeedbackRepliesSeen,
    isAdmin,
    listFeedback,
    addressFeedback,
    reopenFeedback,
    configured,
    ready: () => readyPromise,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSession: () => session,
    normalizeUsername,
    emailTypoSuggestion,
    emailDomainAcceptsMail,
    isUsernameAvailable,
    signUp,
    resendConfirmation,
    urlAuthError,
    signIn,
    signOut,
    sendPasswordReset,
    updatePassword,
    getAccountSnapshot,
    saveStudyData,
    loadPaperInk,
    savePaperInk,
  };
})();
