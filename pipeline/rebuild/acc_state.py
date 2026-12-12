"""Turn the Accounting fill files into the rebuild state bank_assemble.py and scheme_crops.py read.

    python3 pipeline/rebuild/acc_state.py

Accounting has no Haiku scan: one Sonnet writer per question reads the paper and scheme and writes
D/fill/<key>.json (drafts/acc-jobs/FILL_TASK.md), checked by acc_fill_check.py. From those this writes
  D/state/<key>.json + <key>.scan.json   parts, marks, loIds (the scan's chapter = first loId's chapter)
  D/fill/long.json                      {"<key>|<label>": {"model", "by": "sonnet"}}
  D/notes/<loId>.md                     a stub for each data.js subsection with none (assembler's valid chapters)
  D/scheme-pages.jsonl                  scheme pages per question (acc_scheme_pages.py) for scheme_crops.py
"""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
D = Path.home() / 'barebones/pipeline/_data/rebuild/accounting'


def main():
    crops = json.loads((D / 'crops.json').read_text())
    (D / 'state').mkdir(exist_ok=True)
    long, n = {}, 0
    for f in sorted((D / 'fill').glob('20*-q*.json')):
        fill = json.loads(f.read_text())
        key = fill['key']
        assert f.stem == key and key in crops, f
        parts = [{'label': p['label'], 'text': '', 'type': p['type'], 'diagramRelation': 'none',
                  'loIds': p['loIds'], 'offSpec': False, 'marks': p['marks']} for p in fill['parts']]
        state = {'key': key, 'crops': crops[key]['images'], 'attemptRule': re.sub(r'\b\d\(([A-Z])\)', r'(\1)', fill.get('attemptRule', '')),   # '1(A) OR 1(B)' -> '(A) OR (B)'
                 'context': '', 'questionMarks': fill['questionMarks'], 'parts': parts}
        scan = {'parts': [{'label': p['label'], 'chapterId': re.sub(r'-s\d+$', '', p['loIds'][0]) if p['loIds'] else ''}
                          for p in fill['parts']]}
        (D / 'state' / f'{key}.json').write_text(json.dumps(state, indent=1, ensure_ascii=False))
        (D / 'state' / f'{key}.scan.json').write_text(json.dumps(scan, indent=1, ensure_ascii=False))
        for p in fill['parts']:
            long[f'{key}|{p["label"]}'] = {'model': p['model'], 'by': 'sonnet'}
        n += 1
    (D / 'fill' / 'long.json').write_text(json.dumps(long, indent=1, ensure_ascii=False))

    los = json.loads(subprocess.run(['node', '-e', '''
const src=require("fs").readFileSync(process.argv[1],"utf8");const C=new Function(src+";return COURSE_DATA;")();
console.log(JSON.stringify(C.chapters.filter(c=>c.subject==="accounting").flatMap(c=>c.learningOutcomes.map(l=>[c.id,l.id,l.title]))))''',
        str(ROOT / 'data.js')], capture_output=True, text=True, check=True).stdout)
    (D / 'notes').mkdir(exist_ok=True)
    for ch, lo, title in los:
        stub = D / 'notes' / f'{lo}.md'
        if not stub.exists():            # prep_inputs.py writes the real notes; a stub only marks the chapter valid
            stub.write_text(f'# {lo} — {title} (chapter {ch})\n')

    lines = []
    for paper in sorted((D / 'scheme').glob('20*-*.json')):
        for q, pages in json.loads(paper.read_text()).items():
            lines.append(json.dumps({'type': 'result', 'key': f'scheme:{paper.stem}-q{q}', 'result': {'schemePages': pages}}))
    (D / 'scheme-pages.jsonl').write_text('\n'.join(lines) + '\n')
    print(f'{n} questions, {len(long)} parts, {len(los)} notes stubs, {len(lines)} scheme page lists')


if __name__ == '__main__':
    main()
