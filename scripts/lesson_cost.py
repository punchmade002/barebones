"""Price a lesson workflow's agents at API rates (LESSONS.md §20): the build budget is checked against this.

    python3 scripts/lesson_cost.py <workflow run dir or transcript .jsonl> [...]
    python3 scripts/lesson_cost.py --self-test

Each message is counted once (a streamed reply repeats its usage on several lines). Prices are $/M tokens:
input, output, cache read, cache write. 1% of the weekly Max limit is about $10 of this (LESSONS.md §20, a guess).
"""
import glob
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


def self_test():
    msg = lambda i, out: json.dumps({"message": {"id": i, "model": "claude-opus-5-5", "usage": {"output_tokens": out, "cache_read_input_tokens": 1_000_000}}})
    assert abs(cost([msg("a", 50_000), msg("a", 50_000), msg("b", 0)]) - (1.0 + 0.2 + 0.2)) < 1e-9  # "a" counted once
    print("self-test ok")


if __name__ == "__main__":
    if sys.argv[1:] == ["--self-test"]:
        self_test()
        sys.exit()
    grand = 0.0
    for arg in sys.argv[1:]:
        files = [arg] if arg.endswith(".jsonl") else glob.glob(os.path.join(arg, "**", "*.jsonl"), recursive=True)
        c = cost(line for f in files for line in open(f, errors="ignore"))
        grand += c
        print(f"{arg}: ${c:.2f} (about {c / 10:.1f}% of a week)")
    if len(sys.argv) > 2:
        print(f"total: ${grand:.2f} (about {grand / 10:.1f}% of a week)")
