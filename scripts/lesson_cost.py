"""Price a lesson workflow's agents at API rates (LESSONS.md §20): the build budget is checked against this.

    python3 scripts/lesson_cost.py <workflow run dir or transcript .jsonl> [...]
    python3 scripts/lesson_cost.py --self-test
    python3 scripts/lesson_cost.py --log <lesson-id> [--before 12.5] [--after 14.0] [--csv path] <run dir> [...]
    python3 scripts/lesson_cost.py --since 2026-12-15T10:00 --until 2026-12-15T12:00 <session .jsonl> <run dir> [...]

--since and --until (UTC, as the transcripts stamp them) keep only turns in that window. Use them to price the chat
that orchestrated a build (its own session .jsonl): on the Statistics 1 days that chat cost about half as much again
as its agents, and a run dir alone leaves it out. Each line also gives turns and tokens by kind; read output and fresh
input first, because the plan seems to weigh cache reads lightly (LESSONS.md §20).
--agent-type lesson- keeps only agents of that type (lesson-planner, lesson-writer, lesson-checker), so the whole
projects folder can be given with --since and another session's work is left out.

--log appends one line "date,lesson,run dirs,$ API-priced,plan % before,plan % after" to drafts/lessons/cost-log.csv
(created with a header if missing; --csv picks another file). --before and --after are the plan % from get_usage;
leave one out and it is blank. Fixed text only, so it is safe to run twice: each run is a new line.

Each message is counted once (a streamed reply repeats its usage on several lines). Prices are $/M tokens:
input, output, cache read, cache write. This is API-priced, for comparing runs only: it does not convert to plan % (measure that with get_usage, LESSONS.md §20).
"""
import glob
import csv
import datetime
import json
import os
import sys

PRICES = {"opus": (4, 20, 0.2, 5), "sonnet": (2, 10, 0.1, 2.5), "haiku": (0.1, 0.5, 0.01, 0.125), "fable": (8, 40, 0.2, 10)}


def tally(lines, seen=None, since=None, until=None):
    """Sum usage over transcript lines: dollars at API rates, turns, and tokens by kind. since/until are ISO
    timestamps (UTC, as the transcripts write them); a line outside the window is skipped."""
    seen = set() if seen is None else seen
    t = {"usd": 0.0, "turns": 0, "out": 0, "in": 0, "cache_write": 0, "cache_read": 0}
    for line in lines:
        if '"usage"' not in line:
            continue
        try:
            d = json.loads(line)
        except ValueError:
            continue
        m, ts = d.get("message") or {}, d.get("timestamp") or ""
        u, mid = m.get("usage"), m.get("id")
        p = next((v for k, v in PRICES.items() if k in (m.get("model") or "")), None)
        if not u or not mid or mid in seen or not p or (since and ts < since) or (until and ts > until):
            continue
        seen.add(mid)
        i, o, r, w = (u.get(k, 0) for k in ("input_tokens", "output_tokens", "cache_read_input_tokens", "cache_creation_input_tokens"))
        t["usd"] += (i * p[0] + o * p[1] + r * p[2] + w * p[3]) / 1e6
        t["turns"] += 1
        t["in"] += i
        t["out"] += o
        t["cache_read"] += r
        t["cache_write"] += w
    return t


def cost(lines, seen=None):
    return tally(lines, seen)["usd"]


def describe(t):
    return (f"${t['usd']:.2f} | {t['turns']} turns, output {t['out'] / 1e3:.1f}k, fresh input {t['in'] / 1e3:.1f}k, "
            f"cache write {t['cache_write'] / 1e3:.0f}k, cache read {t['cache_read'] / 1e6:.2f}M")


HEADER = ["date", "lesson", "run_dirs", "api_usd", "plan_pct_before", "plan_pct_after"]
DEFAULT_CSV = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "drafts", "lessons", "cost-log.csv")


def append_log(path, lesson, runs, usd, before=None, after=None, today=None):
    new = not os.path.exists(path) or os.path.getsize(path) == 0
    with open(path, "a", newline="") as f:
        w = csv.writer(f)
        if new:
            w.writerow(HEADER)
        w.writerow([today or datetime.date.today().isoformat(), lesson, " ".join(runs), f"{usd:.2f}",
                    "" if before is None else before, "" if after is None else after])


def of_type(f, prefix):
    """True if the transcript's sidecar (agent-<id>.meta.json) names an agent type starting with prefix."""
    try:
        return (json.load(open(f[:-6] + ".meta.json")).get("agentType") or "").startswith(prefix)
    except (OSError, ValueError):
        return False


def total(args, since=None, until=None, agent_type=None):
    grand = {"usd": 0.0, "turns": 0, "out": 0, "in": 0, "cache_write": 0, "cache_read": 0}
    for arg in args:
        files = [arg] if arg.endswith(".jsonl") else glob.glob(os.path.join(arg, "**", "*.jsonl"), recursive=True)
        if agent_type:
            files = [f for f in files if of_type(f, agent_type)]
        t = tally((line for f in files for line in open(f, errors="ignore")), since=since, until=until)
        for k in grand:
            grand[k] += t[k]
        print(f"{arg}: {describe(t)}")
    if len(args) > 1:
        print(f"total: {describe(grand)}")
    return grand["usd"]


def self_test():
    msg = lambda i, out: json.dumps({"message": {"id": i, "model": "claude-opus-5-5", "usage": {"output_tokens": out, "cache_read_input_tokens": 1_000_000}}})
    assert abs(cost([msg("a", 50_000), msg("a", 50_000), msg("b", 0)]) - (1.0 + 0.2 + 0.2)) < 1e-9  # "a" counted once
    stamped = lambda i, ts: json.dumps({"timestamp": ts, "message": {"id": i, "model": "claude-haiku-5-5", "usage": {"output_tokens": 1000}}})
    win = tally([stamped("a", "2026-01-01T09:00"), stamped("b", "2026-01-01T11:00"), stamped("c", "2026-01-01T13:00")], since="2026-01-01T10:00", until="2026-01-01T12:00")
    assert win["turns"] == 1 and win["out"] == 1000, win  # only "b" is inside the window
    import tempfile
    d = tempfile.mkdtemp()
    f = os.path.join(d, "log.csv")
    append_log(f, "x-1", ["runA", "runB"], 1.239, before=10.5, after=11.0, today="2026-01-02")
    append_log(f, "x-2", ["runC"], 0.5, today="2026-01-03")
    rows = list(csv.reader(open(f)))
    assert rows[0] == HEADER and rows[1] == ["2026-01-02", "x-1", "runA runB", "1.24", "10.5", "11.0"], rows
    assert rows[2][4:] == ["", ""] and len(rows) == 3, rows
    print("self-test ok")


if __name__ == "__main__":
    if sys.argv[1:] == ["--self-test"]:
        self_test()
        sys.exit()
    argv, window = [], {}
    raw = sys.argv[1:]
    while raw:
        a = raw.pop(0)
        if a in ("--since", "--until", "--agent-type"):
            if not raw:
                sys.exit(f"{a} needs a value")
            window[a[2:].replace("-", "_")] = raw.pop(0)
        else:
            argv.append(a)
    if argv and argv[0] == "--log":
        if len(argv) < 3:
            sys.exit("usage: lesson_cost.py --log <lesson-id> [--before N] [--after N] [--csv path] <run dir> [...]")
        lesson, rest, opts, runs = argv[1], argv[2:], {}, []
        while rest:
            a = rest.pop(0)
            if a in ("--before", "--after", "--csv"):
                if not rest:
                    sys.exit(f"{a} needs a value")
                opts[a] = rest.pop(0)
            else:
                runs.append(a)
        if not runs:
            sys.exit("give at least one run dir or .jsonl")
        try:
            b = float(opts["--before"]) if "--before" in opts else None
            a_ = float(opts["--after"]) if "--after" in opts else None
        except ValueError:
            sys.exit("--before and --after must be numbers (plan %)")
        out = opts.get("--csv", DEFAULT_CSV)
        append_log(out, lesson, runs, total(runs, **window), b, a_)
        print(f"logged to {os.path.normpath(out)}")
    else:
        total(argv, **window)
