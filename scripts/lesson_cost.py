"""Price a lesson workflow's agents at API rates (LESSONS.md §20): the build budget is checked against this.

    python3 scripts/lesson_cost.py <workflow run dir or transcript .jsonl> [...]
    python3 scripts/lesson_cost.py --self-test
    python3 scripts/lesson_cost.py --log <lesson-id> [--before 12.5] [--after 14.0] [--csv path] <run dir> [...]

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


def cost(lines, seen=None):
    seen = set() if seen is None else seen
    total = 0.0
    for line in lines:
        if '"usage"' not in line:
            continue
        try:
            m = json.loads(line).get("message") or {}
        except ValueError:
            continue
        u, mid = m.get("usage"), m.get("id")
        p = next((v for k, v in PRICES.items() if k in (m.get("model") or "")), None)
        if not u or not mid or mid in seen or not p:
            continue
        seen.add(mid)
        total += (u.get("input_tokens", 0) * p[0] + u.get("output_tokens", 0) * p[1]
                  + u.get("cache_read_input_tokens", 0) * p[2] + u.get("cache_creation_input_tokens", 0) * p[3]) / 1e6
    return total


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


def total(args):
    grand = 0.0
    for arg in args:
        files = [arg] if arg.endswith(".jsonl") else glob.glob(os.path.join(arg, "**", "*.jsonl"), recursive=True)
        c = cost(line for f in files for line in open(f, errors="ignore"))
        grand += c
        print(f"{arg}: ${c:.2f}")
    if len(args) > 1:
        print(f"total: ${grand:.2f}")
    return grand


def self_test():
    msg = lambda i, out: json.dumps({"message": {"id": i, "model": "claude-opus-5-5", "usage": {"output_tokens": out, "cache_read_input_tokens": 1_000_000}}})
    assert abs(cost([msg("a", 50_000), msg("a", 50_000), msg("b", 0)]) - (1.0 + 0.2 + 0.2)) < 1e-9  # "a" counted once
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
    argv = sys.argv[1:]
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
        append_log(out, lesson, runs, total(runs), b, a_)
        print(f"logged to {os.path.normpath(out)}")
    else:
        total(argv)
