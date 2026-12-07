"""Pick 'Related notes' links from strong notes pages to pages Google hasn't crawled yet.

Usage: python3 scripts/seo_related_links.py [drafts/seo/notes-triage.csv] [content/seo-related.json]
Reads the triage CSV from seo_notes_triage.py, matches every 'not-crawled' page to the most
similar 'improve' page in the same subject (tf-idf over the notes text), and writes
{source_path: [target_path, ...]} for scripts/build_seo_pages.ts to render.
"""
import csv, html, json, math, re, sys

TRIAGE = sys.argv[1] if len(sys.argv) > 1 else 'drafts/seo/notes-triage.csv'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'content/seo-related.json'
PER_SOURCE = 3  # links added to any one page
MIN_SCORE = 0.15  # below this the topics share almost nothing; better no link than a random one
STOP = set('''about after also among another because been before being between both cert could does
during each from have into leaving many more most notes other over same should since some such than
that their them then there these they this those through under used uses using very were what when
where which while will with within without would your'''.split())


def tokens(url):
    h = open(url.replace('https://barebones.ie/', '') + 'index.html', encoding='utf-8').read()
    body = ' '.join(re.findall(r'<section class="np-(?:block|terms)".*?</section>', h, re.S))
    body += ' '.join(re.findall(r'<h1>(.*?)</h1>', h, re.S)) * 3  # title words weigh triple
    text = html.unescape(re.sub(r'<[^>]+>', ' ', body)).lower()
    counts = {}
    for w in re.findall(r'[a-z]{4,}', text):
        if w not in STOP:
            w = w.rstrip('s')
            counts[w] = counts.get(w, 0) + 1
    return counts


def similarity(a, b, idf):
    # tf-idf cosine: rare shared words ('nephron') count far more than common ones ('investigation')
    va = {w: (1 + math.log(n)) * idf[w] for w, n in a.items()}
    vb = {w: (1 + math.log(n)) * idf[w] for w, n in b.items()}
    dot = sum(v * vb[w] for w, v in va.items() if w in vb)
    na, nb = math.sqrt(sum(v * v for v in va.values())), math.sqrt(sum(v * v for v in vb.values()))
    return dot / (na * nb) if na and nb else 0.0


rows = list(csv.DictReader(open(TRIAGE)))
sources = [r for r in rows if r['bucket'] == 'improve']  # CSV is sorted strongest first
targets = [r for r in rows if r['bucket'] == 'not-crawled']
words = {r['url']: tokens(r['url']) for r in sources + targets}
path = lambda url: url.replace('https://barebones.ie', '')
df = {}
for r in rows:
    if r['url'] in words:
        for w in words[r['url']]:
            df[w] = df.get(w, 0) + 1
idf = {w: math.log(len(words) / n) for w, n in df.items()}

related, unmatched = {}, []
for t in targets:
    ranked = sorted(
        ((similarity(words[t['url']], words[s['url']], idf), s) for s in sources if s['subject'] == t['subject']),
        key=lambda x: -x[0])
    pick = next((s for score, s in ranked
                 if score >= MIN_SCORE and len(related.get(path(s['url']), [])) < PER_SOURCE), None)
    if pick:
        related.setdefault(path(pick['url']), []).append(path(t['url']))
    else:
        unmatched.append(t['url'])

assert all(len(v) <= PER_SOURCE for v in related.values())
assert all(src not in v for src, v in related.items())
json.dump(dict(sorted(related.items())), open(OUT, 'w'), indent=1)
print(f'{len(targets) - len(unmatched)}/{len(targets)} uncrawled pages linked from {len(related)} pages -> {OUT}')
for u in unmatched:
    print('  no good match:', u)
