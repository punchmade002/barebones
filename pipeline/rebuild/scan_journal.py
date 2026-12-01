"""Turn per-section scan files into one journal for state.py, and report what is missing.

    python3 pipeline/rebuild/scan_journal.py business <out.jsonl> [paper ...]

Reads <DATA>/<subject>/scan/*.json ({"scan:<key>": …, "scheme:<key>": …}); with papers given
(e.g. 2025-higher) only their keys count. Prints crop keys with no scan or scheme, scan parts the
scheme gives no marks to, and scheme labels the scan does not have.
"""
import json
import sys
from pathlib import Path

from assemble import DATA


def main(subject, out, papers):
    base = DATA / subject
    crops = json.loads((base / 'crops.json').read_text())
    wanted = {k for k in crops if not papers or any(k.startswith(p + '-q') for p in papers)}
    found = {}
    for f in sorted((base / 'scan').glob('*.json')):
        for label, result in json.loads(f.read_text()).items():
            stage, _, key = label.partition(':')
            if key in wanted:
                found.setdefault(key, {})[stage] = result
    lines = []
    for key in sorted(found):
        for stage, result in found[key].items():
            lines.append(json.dumps({'type': 'started', 'key': f'{stage}:{key}', 'label': f'{stage}:{key}'}))
            lines.append(json.dumps({'type': 'result', 'key': f'{stage}:{key}', 'result': result}, ensure_ascii=False))
    Path(out).write_text('\n'.join(lines) + '\n')

    missing = sorted(k for k in wanted if set(found.get(k, {})) != {'scan', 'scheme'})
    print(f'{len(found)} of {len(wanted)} questions; missing scan or scheme: {missing or "none"}')
    for key in sorted(found):
        scan, scheme = found[key].get('scan'), found[key].get('scheme')
        if not scan or not scheme:
            continue
        labels = [p['label'] for p in scan['parts']]
        marked = {p['label'] for p in scheme['parts'] if p.get('marks')}
        unmarked = [l for l in labels if l not in marked]
        extra = sorted(marked - set(labels))
        if unmarked or extra or not scan.get('cropOk', True):
            print(f'  {key}: no marks for {unmarked}; scheme-only {extra}; crop {scan.get("cropIssues") or "ok"}')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3:])
