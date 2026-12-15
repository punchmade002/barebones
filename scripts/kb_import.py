"""Build Bear's knowledge map for one subject and, optionally, push it to Supabase (BEAR.md).

Reads the app's own content and turns it into chunks for public.kb_chunks (supabase/kb.sql):
- note: one per notes block (heading, paragraph, points, exam tip), from content/<subject>/*.json.
  Its point ids are the Crunch ids <subsection>.<block>.<point> ("b" = the paragraph).
- flashcard: one per key term.  practice: one per written practice question with its model answer.
- exam: one per past-paper question part: the paper's wording, marks and scheme points from the
  exam-bank rebuild state, plus the app's model answer. The app only shows exam questions as images,
  so their text comes from pipeline/_data/rebuild/<subject>/state (git-ignored, main checkout only).
- mcq: one per point-MCQ (question + correct answer).  exam-guide: exam-day and per-section tips,
  and the coursework (AAC) guide.  practice also takes each chapter's "Chapter review" questions,
  which only exist in the app's JS (read with node).
Note chunks carry each point's Crunch level in meta.levels; mcq chunks carry theirs in meta.level.
It also builds the condensed course map (kb_maps) that goes in Bear's prompt.

    python3 scripts/kb_import.py biology                  # build and print counts
    python3 scripts/kb_import.py biology --out DIR        # also write DIR/<subject>-chunks.json and -map.json
    python3 scripts/kb_import.py biology --push           # upsert changed chunks, delete stale ones
    python3 scripts/kb_import.py --self-test
    python3 scripts/kb_import.py maths --lesson-only --out DIR   # a map for Bear's lessons only (no notes yet)

--push needs SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the environment.
"""
import hashlib
import json
import os
import re
import subprocess
import sys
from collections import defaultdict
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent.parent


def js_payload(path, marker):
    """The JSON a generated JS file assigns after `marker`, e.g. '["biology"] = '."""
    text = path.read_text()
    start = text.index(marker) + len(marker)
    return json.loads(text[start:].strip().rstrip(";"))


def part_slug(label):
    """'(a)(ii)' -> 'a.ii', so chunk ids stay plain [a-z0-9.-]."""
    return ".".join(re.findall(r"[A-Za-z0-9]+", label)).lower()


def chunk_hash(c):
    keys = ("kind", "chapter_id", "subsection_ids", "point_ids", "ord", "title", "body", "meta")
    return hashlib.sha1(json.dumps([c[k] for k in keys], ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:12]


def chunk(subject, id, kind, chapter, subsections, points, ord, title, body, meta=None):
    c = {"id": id, "subject": subject, "kind": kind, "chapter_id": chapter, "subsection_ids": subsections,
         "point_ids": points, "ord": ord, "title": title, "body": body.strip(), "meta": meta or {}}
    c["hash"] = chunk_hash(c)
    return c


def note_chunks(subject, files, levels):
    """note / flashcard / practice chunks from content/<subject>/*.json, plus {subsection: title} and
    {exam loId: [subsections]}. Exam loIds are mostly subsection ids, sometimes syllabus refs."""
    out, titles, refs = [], {}, defaultdict(list)
    for order, path in enumerate(files):
        d = json.loads(path.read_text())
        sid, chapter = d["loId"], d["chapterId"]
        titles[sid] = d["subsection"]
        refs[d.get("syllabusRef", "")].append(sid)
        refs[sid].append(sid)
        sub_levels = levels.get(sid, {})
        base = order * 1000  # keeps subsections in file order inside a chapter
        for i, block in enumerate(d["notes"]):
            points = [(f"{sid}.{i}.b", block.get("b", ""))] + [(f"{sid}.{i}.{j}", p) for j, p in enumerate(block.get("points", []))]
            points = [(pid, t) for pid, t in points if t.strip()]
            body = "\n".join([block.get("b", "")] + [f"- {p}" for p in block.get("points", [])]
                             + ([f"Exam tip: {block['tip']}"] if block.get("tip") else []))
            # Crunch level per point: the paper % at which it's first needed (lower = more valuable).
            point_levels = {pid: sub_levels[pid.split(".", 1)[1]][0] for pid, _ in points if pid.split(".", 1)[1] in sub_levels}
            out.append(chunk(subject, f"{sid}.{i}", "note", chapter, [sid], [pid for pid, _ in points], base + i,
                             f"{d['subsection']}: {block.get('h', '')}", body, {"levels": point_levels} if point_levels else None))
        for k, term in enumerate(d.get("keyTerms", [])):
            out.append(chunk(subject, f"{sid}.k{k}", "flashcard", chapter, [sid], [], base + 500 + k,
                             term["term"], term["definition"]))
        for k, q in enumerate(d.get("questions", [])):
            out.append(chunk(subject, f"{sid}.q{k}", "practice", chapter, [sid], [], base + 800 + k,
                             f"{d['subsection']}: practice question", f"Q ({q.get('marks', '?')} marks): {q['prompt']}\nModel answer: {q['model']}",
                             {"marks": q.get("marks")}))
    return out, titles, refs


def exam_chunks(subject, bank, states, tags, refs, titles):
    """One chunk per past-paper question part that is in the app's bank."""
    out = []
    for qi, (qid, q) in enumerate(bank.items()):
        state = states.get(qid)
        if state is None:
            raise SystemExit(f"{qid} is in the app but has no rebuild state; refusing a partial import")
        models = {p["label"]: p for p in q.get("parts", [])}
        level = q["level"].capitalize()
        for k, p in enumerate(state["parts"]):
            label = p["label"]
            # Crunch tags parts by their exact label, as crunch_map.py does.
            points = sorted({pid for g in tags.get(qid, {}).get(label, []) for pid in g["of"]})
            app = models.get(label, {})
            # Some bank notesRefs are placeholders like "question", so keep only real subsection ids.
            notes_refs = {r for r in app.get("notesRefs") or [] if r in titles}
            subsections = sorted({pid.rsplit(".", 2)[0] for pid in points}) or sorted(notes_refs) \
                or sorted({sid for ref in p.get("loIds", []) for sid in refs.get(ref, [])})
            # The app and Crunch go by the bank's off-course flag; the rebuild state's disagrees on ~100 parts.
            off = bool(app.get("offSpec", p.get("offSpec")))
            lines = [f"LC {subject.capitalize()} {level} {q['year']}, Question {q['questionNumber']} {label} ({p.get('marks', 0)} marks)"]
            if off:
                lines.append("Not on the current course.")
            lines.append(f"Q: {p['text']}")
            if p.get("schemePoints"):
                lines.append("Marking scheme: " + "; ".join(p["schemePoints"]) + (f" ({p['fullMarksRule']})" if p.get("fullMarksRule") else ""))
            if app.get("model"):
                lines.append(f"Model answer: {app['model']}")
            # The bank files a whole question under one chapter; a part's own tags are more precise.
            chapter = subsections[0].rsplit("-s", 1)[0] if subsections else (q.get("chapterId") or None)
            out.append(chunk(subject, f"{qid}.{part_slug(label)}", "exam", chapter, subsections, points,
                             100_000 + qi * 100 + k, f"{q['year']} {level} Q{q['questionNumber']} {label}" + (" (old course)" if off else ""),
                             "\n".join(lines),
                             {"question": qid, "year": q["year"], "level": q["level"], "marks": p.get("marks", 0), "offSpec": off}))
    return out


def mcq_chunks(subject, mcqs, titles):
    def ord(pid):  # block then point, so 11 sorts after 2
        block, point = pid.rsplit(".", 2)[1:]
        return 200_000 + int(block) * 100 + (int(point) if point.isdigit() else 99)
    return [chunk(subject, f"{pid}.mcq", "mcq", m["c"], [pid.rsplit(".", 2)[0]], [pid], ord(pid),
                  f"{titles.get(pid.rsplit('.', 2)[0], '')}: quick check", f"Q: {m['q']}\nAnswer: {m['a']}",
                  {"level": m.get("lv")})
            for pid, m in mcqs.items()]


def review_chunks(subject, chapter_titles):
    """Practice chunks for each chapter's "Chapter review" questions (outcome ids like bio13-1).
    They live only in the app's JS, merged in the order subject-packs.js loads it."""
    packs = (ROOT / "subject-packs.js").read_text()
    m = re.search(rf"\b{re.escape(subject)}: \[(.*?)\]", packs, re.S)
    files = ["data.js"] + (re.findall(r'"\./([^"?]+)', m.group(1)) if m else [])
    js = ("const vm=require('vm'),fs=require('fs');const files=JSON.parse(process.argv[1]);"
          "const ctx={};ctx.window=ctx;vm.createContext(ctx);"
          "vm.runInContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\\n;\\n')+';globalThis.__CD=COURSE_DATA;',ctx);"
          "const out={};for(const c of ctx.__CD.chapters.filter(c=>c.subject===process.argv[2]))"
          "for(const lo of c.learningOutcomes||[])if(!/-s\\d+$/.test(lo.id)&&(lo.questions||[]).length)"
          "out[lo.id]={chapter:c.id,questions:lo.questions};console.log(JSON.stringify(out));")
    raw = subprocess.run(["node", "-e", js, json.dumps(files), subject], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    out = []
    for lo, d in json.loads(raw).items():
        for k, q in enumerate(d["questions"]):
            out.append(chunk(subject, f"{lo}.q{k}", "practice", d["chapter"], [], [], 900 + k,
                             f"{chapter_titles.get(d['chapter'], d['chapter'])}: chapter review question",
                             f"Q ({q.get('marks', '?')} marks): {q.get('prompt', '')}\nModel answer: {q.get('model', '')}",
                             {"marks": q.get("marks")}))
    return out


def text_of(v):
    """Strings as they are, lists as '- item' lines, anything else as JSON."""
    if isinstance(v, (str, int, float)):
        return str(v)
    if isinstance(v, list):
        return "\n".join(f"- {text_of(x)}" if not isinstance(x, list) else "- " + ": ".join(map(str, x)) for x in v)
    return json.dumps(v, ensure_ascii=False)


def guide_chunks(subject, info, aac):
    out, n = [], 0

    def add(title, body):
        nonlocal n
        out.append(chunk(subject, f"{subject}-guide.{n}", "exam-guide", None, [], [], 300_000 + n, title, body))
        n += 1

    day = info.get("examDay", {})
    if day:
        add("Exam day", "\n".join([day.get("task", "")] + [f"{a}: {b}" for a, b in day.get("facts", [])] + [day.get("end", "")]))
        if day.get("timeline"):
            add("Exam day timeline", "\n".join(f"{t.get('start', '')} ({t.get('minutes', '?')} min) {t.get('label', '')}: {t.get('detail', '')}"
                                                for t in day["timeline"]))
    for s in info.get("sections", []):
        for key, text in (s.get("tips") or {}).items():
            add(f"{s['name']}: {key}", text_of(text))
        for t in s.get("questionTypes", []):
            add(f"{s['name']}: {t.get('name', '')}", "\n".join(f"{k}: {text_of(v)}" for k, v in t.items() if k not in ("name", "color")))
    if aac:  # the coursework guide (e.g. the Biology in Practice Investigation, 40%)
        brief = aac.get("brief") or {}
        add(f"{aac['title']} ({aac.get('weight', '')}, {aac.get('marks', '')} marks)",
            "\n".join([aac.get("summary") or "", brief.get("task", "")] + [f"{a}: {b}" for a, b in brief.get("facts", [])]))
        for st in aac.get("stages", []):
            body = [f"{st.get('marks', '')} marks. {st.get('marksNote', '')}", "Checklist:", text_of(st.get("checklist", []))]
            body += [f"{g.get('h', '')}\n{text_of(g.get('points', []))}" for g in st.get("guide", [])]
            add(f"{aac['title']}: {st['name']}", "\n".join(body))
    return out


def course_map(subject, chapters, titles, crunch, info):
    """The map in Bear's prompt: chapters and subsections with ids, plus each subsection's Crunch
    value (the lowest paper % at which any of its points is needed; lower = more valuable) and
    study minutes. Point-level [level, minutes] pairs go in the map's data (not the prompt) for plan_cram."""
    levels = crunch.get("levels", {})
    m = {"subject": subject, "aac": crunch.get("aac"),
         "exam": {k: info.get(k) for k in ("totalMarks", "totalMinutes", "timingNote")}
         | {"sections": [{k: s.get(k) for k in ("id", "name", "marks", "minutes")} for s in info.get("sections", [])]},
         "chapters": []}
    for ch in chapters:
        subs = []
        for sid, title in titles.items():
            if sid.startswith(ch["id"] + "-"):
                pts = levels.get(sid, {})
                subs.append({"id": sid, "title": title, "points": len(pts),
                             "minutes": round(sum(v[1] for v in pts.values())),
                             "level": round(min(v[0] for v in pts.values())) if pts else None,
                             "cram": sorted([round(v[0], 1), round(v[1], 1)] for v in pts.values())})
        if subs:
            m["chapters"].append({"id": ch["id"], "title": ch["title"], "subsections": subs})
    lines = [f"COURSE MAP: {subject}. Each subsection: id, title, study minutes (a full first pass, not a requirement), and 'needed from X%' = the lowest",
             "written-paper grade at which any of its points is needed (lower = more valuable). Use ids with get_section.",
             f"Exam: {info.get('timingNote', '')}"]
    lines += [f"- {s['name']}: {s['marks']} marks, {s['minutes']} min" for s in m["exam"]["sections"]]
    for ch in m["chapters"]:
        lines.append(f"{ch['id']} {ch['title']}")
        for s in ch["subsections"]:
            value = f", needed from {s['level']}%" if s["level"] is not None else ""
            # Subsections with no Crunch points (e.g. acronym lists) get no minutes rather than "0 min".
            lines.append(f"  {s['id']} {s['title']}" + (f" ({s['minutes']} min{value})" if s["points"] else ""))
    return m, "\n".join(lines)


def build(subject, rebuild):
    files = sorted((ROOT / "content" / subject).glob("*.json"), key=lambda p: [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", p.stem)])
    crunch = js_payload(ROOT / f"{subject}-crunch.js", f'["{subject}"] = ')
    chunks, titles, refs = note_chunks(subject, files, crunch.get("levels", {}))
    index = js_payload(ROOT / "subject-index.js", "window.SUBJECT_INDEX = ")
    chapters = index[subject]["chapters"]
    chunks += review_chunks(subject, {c["id"]: c["title"] for c in chapters})
    info = js_payload(ROOT / f"{subject}-exam-info.js", f'["{subject}"] = ')
    bank_path = ROOT / f"{subject}-exam-questions.js"
    text = bank_path.read_text()
    bank = {q["id"]: q for q in json.loads(text[text.index("\n[") + 1:text.rindex("]") + 1])}
    state_dir = Path(rebuild).expanduser() / subject / "state"
    if not state_dir.is_dir():
        raise SystemExit(f"no exam rebuild state at {state_dir}; pass --rebuild <pipeline/_data/rebuild>")
    states = {f"{subject}-pp-{p.stem}": json.loads(p.read_text()) for p in state_dir.glob("*.json") if ".scan" not in p.name}
    tags_path = ROOT / "content" / "crunch" / f"{subject}-exam-tags.json"
    tags = json.loads(tags_path.read_text()) if tags_path.exists() else {}
    chunks += exam_chunks(subject, bank, states, tags, refs, titles)
    mcq_path = ROOT / f"{subject}-point-mcqs.js"
    if mcq_path.exists():
        chunks += mcq_chunks(subject, js_payload(mcq_path, f'["{subject}"] = '), titles)
    aac = js_payload(ROOT / "aac-guides.js", "window.AAC_GUIDES = ").get(subject)
    chunks += guide_chunks(subject, info, aac)
    ids = [c["id"] for c in chunks]
    dupes = {i for i in ids if ids.count(i) > 1} if len(set(ids)) != len(ids) else set()
    assert not dupes, f"duplicate chunk ids: {sorted(dupes)[:5]}"
    m, prompt = course_map(subject, chapters, titles, crunch, info)
    if aac:  # always in the prompt: Bear must know this year's brief before helping with coursework
        facts = "; ".join(f"{k}: {v}" for k, v in (aac.get("brief") or {}).get("facts", []))
        prompt += f"\nCoursework: {aac['title']} ({aac.get('weight', '')}). {aac.get('summary', '')}" + (f" {facts}." if facts else "")
    return chunks, m, prompt


def rest(url, key, method, path, body=None, prefer=None):
    headers = {"apikey": key, "Authorization": f"Bearer {key}", "Content-Type": "application/json"}
    if prefer:
        headers["Prefer"] = prefer
    data = json.dumps(body).encode() if body is not None else None
    try:
        with urlopen(Request(f"{url.rstrip('/')}/rest/v1/{path}", data=data, method=method, headers=headers), timeout=60) as r:
            raw = r.read()
    except HTTPError as e:  # PostgREST's JSON body says what went wrong; the status line alone doesn't
        raise SystemExit(f"{method} {path.split('?')[0]} failed: {e.code} {e.read().decode()[:500]}")
    return json.loads(raw) if raw else None


def push(subject, chunks, m, prompt):
    url, key = os.environ.get("SUPABASE_URL", ""), os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
    if not url or not key:
        raise SystemExit("--push needs SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY")
    have, offset = {}, 0
    while True:  # PostgREST returns at most 1,000 rows a request
        rows = rest(url, key, "GET", f"kb_chunks?select=id,hash&subject=eq.{quote(subject)}&order=id&limit=1000&offset={offset}")
        have.update({r["id"]: r["hash"] for r in rows})
        if len(rows) < 1000:
            break
        offset += 1000
    changed = [c for c in chunks if have.get(c["id"]) != c["hash"]]
    for i in range(0, len(changed), 200):
        rest(url, key, "POST", "kb_chunks?on_conflict=id", changed[i:i + 200], "resolution=merge-duplicates,return=minimal")
    removed = rest(url, key, "POST", "rpc/kb_prune", {"subj": subject, "keep": [c["id"] for c in chunks]})
    rest(url, key, "POST", "kb_maps?on_conflict=subject", [{"subject": subject, "map": m, "prompt": prompt}],
         "resolution=merge-duplicates,return=minimal")
    print(f"pushed {len(changed)} new or changed chunks, {len(chunks) - len(changed)} unchanged, removed {removed}")


def self_test():
    assert part_slug("(a)(ii)") == "a.ii" and part_slug("(b)") == "b"
    a = chunk("biology", "x", "note", "bio1", ["bio1-s1"], [], 0, "T", "body")
    assert a["hash"] == chunk("biology", "x", "note", "bio1", ["bio1-s1"], [], 0, "T", "body ")["hash"]  # body is stripped
    assert a["hash"] != chunk("biology", "x", "note", "bio1", ["bio1-s1"], [], 0, "T", "body2")["hash"]
    bank = {"s-pp-2024-higher-q1": {"level": "higher", "year": 2024, "questionNumber": 1, "chapterId": "c1",
                                     "parts": [{"label": "(a)(i)", "model": "M"}, {"label": "(a)(ii)", "offSpec": False},
                                               {"label": "(b)", "notesRefs": ["question"], "offSpec": True}]}}
    states = {"s-pp-2024-higher-q1": {"parts": [
        {"label": "(a)(i)", "text": "Q?", "marks": 3, "schemePoints": ["P"], "loIds": ["1.1"]},
        {"label": "(a)(ii)", "text": "Q3?", "marks": 3, "loIds": ["c1-s3"], "offSpec": True},  # bank says on-course
        {"label": "(b)", "text": "Q2?", "marks": 6, "loIds": ["1.1"]}]}}
    tags = {"s-pp-2024-higher-q1": {"(a)(i)": [{"k": 1, "of": ["c1-s2.0.3"]}], "(a)": [{"k": 1, "of": ["c9-s9.0.0"]}]}}
    refs, titles = {"1.1": ["c1-s1"], "c1-s3": ["c1-s3"]}, {"c1-s1": "", "c1-s2": "", "c1-s3": ""}
    ea, ea2, eb = exam_chunks("s", bank, states, tags, refs, titles)
    assert ea["id"] == "s-pp-2024-higher-q1.a.i" and ea["point_ids"] == ["c1-s2.0.3"] and ea["subsection_ids"] == ["c1-s2"]
    assert ea2["point_ids"] == [] and ea2["subsection_ids"] == ["c1-s3"], "tags match exact labels; loIds may be subsection ids"
    assert "Not on the current course." not in ea2["body"] and not ea2["meta"]["offSpec"], "the bank's off-course flag wins"
    assert ea["chapter_id"] == "c1" and eb["chapter_id"] == "c1"
    assert "Model answer: M" in ea["body"] and "Marking scheme: P" in ea["body"]
    assert eb["subsection_ids"] == ["c1-s1"] and eb["body"].splitlines()[1] == "Not on the current course." and eb["title"].endswith("(old course)")
    assert ea["ord"] < ea2["ord"] < eb["ord"]
    try:
        exam_chunks("s", bank, {}, tags, refs, titles)
        raise AssertionError("a missing state must stop the import")
    except SystemExit:
        pass
    assert text_of(["a", ["k", "v"]]) == "- a\n- k: v" and text_of("x") == "x"
    m, prompt = course_map("s", [{"id": "c1", "title": "1. One"}], {"c1-s1": "Sub"},
                           {"levels": {"c1-s1": {"0.b": [80.4, 1.2], "0.0": [41.6, 0.9]}}}, {"sections": []})
    sub = m["chapters"][0]["subsections"][0]
    assert sub == {"id": "c1-s1", "title": "Sub", "points": 2, "minutes": 2, "level": 42, "cram": [[41.6, 0.9], [80.4, 1.2]]}, sub
    assert "c1-s1 Sub (2 min, needed from 42%)" in prompt
    _, prompt = course_map("s", [{"id": "c1", "title": "1. One"}], {"c1-s1": "Acronyms"}, {"levels": {}}, {"sections": []})
    assert prompt.endswith("  c1-s1 Acronyms"), "no '0 min' for subsections without Crunch points"
    print("self-test ok")


def lesson_only(subject, out):
    """A course map for a subject with Bear lessons but no notes to chunk yet (maths: no content/maths). Bear runs its
    lessons, whose step notes carry what he needs, and says the rest of the course isn't in his notes yet."""
    skills = json.loads((ROOT / "pipeline" / "requirements" / subject / "skills.json").read_text())
    skills = skills if isinstance(skills, list) else skills.get("skills", list(skills.values()))
    chapters = []
    for s in skills:
        if s.get("chapter") and not any(c["id"] == s["chapter"] for c in chapters):
            chapters.append({"id": s["chapter"], "title": s["chapter"], "subsections": []})
    m = {"subject": subject, "chapters": chapters}
    prompt = (f"COURSE MAP: {subject}. LESSONS ONLY: Bear's notes for this subject aren't built yet, so there is nothing to "
              "search. Run the lesson: each lesson step's note says what to check and how to mark. If the student asks "
              "something outside the lesson, say in one line that in this subject Bear can only take them through lessons "
              "for now, then bring them back to the lesson step.")
    print(f"{subject}: lesson-only course map, {len(chapters)} chapters, no chunks")
    if out:
        out.mkdir(parents=True, exist_ok=True)
        (out / f"{subject}-map.json").write_text(json.dumps({"map": m, "prompt": prompt}, ensure_ascii=False, indent=1))
        (out / f"{subject}-chunks.json").write_text("[]")


def main(argv):
    if argv[:1] == ["--self-test"]:
        return self_test()
    subject = argv[0]
    if "--lesson-only" in argv:
        return lesson_only(subject, Path(argv[argv.index("--out") + 1]) if "--out" in argv else None)
    rebuild = argv[argv.index("--rebuild") + 1] if "--rebuild" in argv else ROOT / "pipeline" / "_data" / "rebuild"
    chunks, m, prompt = build(subject, rebuild)
    counts = defaultdict(int)
    for c in chunks:
        counts[c["kind"]] += 1
    print(f"{subject}: {len(chunks)} chunks ({', '.join(f'{k} {v}' for k, v in sorted(counts.items()))}), "
          f"{sum(len(c['body']) for c in chunks) // 1000} KB of text; course map {len(prompt) // 1000} KB")
    if "--out" in argv:
        out = Path(argv[argv.index("--out") + 1])
        out.mkdir(parents=True, exist_ok=True)
        (out / f"{subject}-chunks.json").write_text(json.dumps(chunks, ensure_ascii=False))
        (out / f"{subject}-map.json").write_text(json.dumps({"map": m, "prompt": prompt}, ensure_ascii=False, indent=1))
    if "--push" in argv:
        push(subject, chunks, m, prompt)


if __name__ == "__main__":
    main(sys.argv[1:])
