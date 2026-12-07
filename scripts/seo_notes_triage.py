"""Sort the static notes pages into improve / keep / noindex using Search Console exports.

Usage: python3 scripts/seo_notes_triage.py <gsc_full_window.json> <gsc_pre_drop_window.json> [out.csv]
Each JSON is a get_search_console_performance export with dimensions ['page'].
Optional drafts/seo/index-status.tsv (url, coverageState, lastCrawlTime from URL inspection) splits
zero-impression pages into never-crawled and truly indexed-but-unwanted.
"""
import csv, glob, html, json, os, re, subprocess, sys

FULL, PRE = sys.argv[1], sys.argv[2]
OUT = sys.argv[3] if len(sys.argv) > 3 else 'drafts/seo/notes-triage.csv'
IMPROVE_IMPRESSIONS = 100  # pre-drop impressions that show real demand
JUDGED_BEFORE = '2026-11-20'  # pages published after this had no pre-drop window


def load(path):
    return {r['keys'][0]: r for r in json.load(open(path))['rows']}


def words(path):
    h = open(path, encoding='utf-8').read()
    m = re.search(r'<main[^>]*>(.*?)</main>', h, re.S)
    body = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', m.group(1) if m else h, flags=re.S)
    return len(html.unescape(re.sub(r'<[^>]+>', ' ', body)).split())


def published_dates():
    log = subprocess.run(['git', 'log', '--diff-filter=A', '--format=@%ad', '--date=short', '--name-only',
                          '--', 'leaving-cert-*/index.html', 'leaving-cert-*/*/index.html',
                          'leaving-cert-*/*/*/index.html'], capture_output=True, text=True, check=True).stdout
    dates, day = {}, None
    for line in log.splitlines():
        if line.startswith('@'):
            day = line[1:]
        elif line:
            dates[line] = day  # log is newest first, so the oldest add wins
    return dates


def index_status(path='drafts/seo/index-status.tsv'):
    if not os.path.exists(path):
        return {}
    rows = list(csv.reader(open(path), delimiter='\t'))[1:]
    return {r[0]: (r[1], r[2] if len(r) > 2 else '') for r in rows}


def bucket(depth, full, pre, published, status):
    if published > JUDGED_BEFORE:
        return 'too-new'  # missed the pre-drop window; no fair data yet
    if depth < 4:
        return 'keep-hub'  # subject/section hubs carry internal links; never noindex
    if pre['clicks'] > 0 or pre['impressions'] >= IMPROVE_IMPRESSIONS:
        return 'improve'
    if full['impressions'] > 0:
        return 'keep'
    state, crawled = status
    if state in ('Discovered - currently not indexed', 'URL is unknown to Google'):
        return 'not-crawled'  # Google never fetched it, so noindex would change nothing
    if state == 'Submitted and indexed' and crawled[:10] > JUDGED_BEFORE:
        return 'too-new'  # only just indexed
    return 'noindex-candidate'


full, pre, dates, statuses = load(FULL), load(PRE), published_dates(), index_status()
zero = {'clicks': 0, 'impressions': 0, 'position': None}
rows = []
for path in sorted(glob.glob('leaving-cert-*/**/index.html', recursive=True)):
    url = 'https://barebones.ie/' + path[:-len('index.html')]
    depth = path.count('/') + 1
    f, p = full.get(url, zero), pre.get(url, zero)
    published = dates.get(path, '?')
    status = statuses.get(url, ('', ''))
    rows.append({
        'bucket': bucket(depth, f, p, published, status),
        'index_status': status[0],
        'published': published,
        'subject': path.split('/')[0].replace('leaving-cert-', ''),
        'url': url,
        'words': words(path),
        'pre_clicks': p['clicks'], 'pre_impressions': p['impressions'], 'pre_position': p['position'],
        'month_clicks': f['clicks'], 'month_impressions': f['impressions'], 'month_position': f['position'],
    })

order = {'improve': 0, 'keep-hub': 1, 'keep': 2, 'too-new': 3, 'not-crawled': 4, 'noindex-candidate': 5}
rows.sort(key=lambda r: (order[r['bucket']], -r['pre_impressions'], r['url']))
unmatched = set(full) - {r['url'] for r in rows}
assert len(unmatched) < 20, f'too many GSC URLs not found in repo: {sorted(unmatched)[:5]}'

with open(OUT, 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0]))
    w.writeheader()
    w.writerows(rows)
print(f'{len(rows)} pages -> {OUT}; GSC URLs not in repo: {sorted(unmatched)}')
