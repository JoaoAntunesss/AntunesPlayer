"""Builds data/langs.json: the original language of the best-known films and series that are not in English, from TMDB.
The player uses it to choose the original sound when a film comes with several (src/40-audio.js). A title that is not
here is treated as unknown. Run monthly by .github/workflows/langs.yml; needs the TMDB_KEY secret.
Output: {"m": {"ja": "id,id,..."}, "t": {...}}, with the ids sorted, in base 36, each one as the difference to the one before."""
import json, os, sys, time, urllib.parse, urllib.request

KEY = os.environ.get('TMDB_KEY', '').strip()
if not KEY:
    sys.exit('TMDB_KEY is not set')
# language -> pages of 20 titles (films, series)
LANGS = {'pt': (150, 100), 'es': (150, 120), 'fr': (150, 60), 'ja': (120, 200), 'ko': (90, 150), 'it': (90, 40),
         'de': (80, 50), 'hi': (80, 20), 'zh': (60, 80), 'cn': (60, 20), 'tr': (40, 80), 'sv': (40, 25), 'da': (40, 25),
         'no': (30, 20), 'nl': (30, 20), 'pl': (40, 25), 'ru': (50, 30), 'th': (30, 30), 'id': (20, 5), 'ta': (30, 5),
         'te': (30, 5), 'ml': (20, 5), 'fi': (20, 10), 'el': (15, 10), 'uk': (15, 10), 'cs': (15, 8), 'hu': (15, 8),
         'ro': (15, 8), 'ar': (15, 15), 'he': (12, 12), 'fa': (15, 5), 'is': (6, 5), 'tl': (10, 5), 'vi': (10, 5), 'ca': (8, 5)}


def get(path, **q):
    headers = {'accept': 'application/json'}
    if len(KEY) > 40:
        headers['Authorization'] = 'Bearer ' + KEY
    else:
        q['api_key'] = KEY
    url = 'https://api.themoviedb.org/3' + path + '?' + urllib.parse.urlencode(q)
    for tries in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as r:
                return json.load(r)
        except Exception:
            if tries == 4:
                raise
            time.sleep(2 + 3 * tries)


def b36(n):
    s = ''
    while n:
        n, r = divmod(n, 36)
        s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
    return s or '0'


out = {'m': {}, 't': {}}
for lang, pages in LANGS.items():
    for k, kind, n in (('m', 'movie', pages[0]), ('t', 'tv', pages[1])):
        ids = set()
        for page in range(1, n + 1):
            d = get('/discover/' + kind, with_original_language=lang, sort_by='vote_count.desc', page=page)
            ids |= {x['id'] for x in d.get('results', [])}
            if page >= d.get('total_pages', 0):
                break
        code = 'zh' if lang == 'cn' else lang  # Cantonese: files mark it as Chinese
        out[k].setdefault(code, set()).update(ids)
    print(lang, len(out['m'].get(lang, ())), len(out['t'].get(lang, ())), flush=True)
total = sum(len(v) for k in out for v in out[k].values())
if total < 20000:
    sys.exit(f'only {total} titles: keeping the old file')
res = {}
for k in out:
    res[k] = {}
    for lang, ids in sorted(out[k].items()):
        last, parts = 0, []
        for i in sorted(ids):
            parts.append(b36(i - last))
            last = i
        res[k][lang] = ','.join(parts)
with open('data/langs.json', 'w') as f:
    json.dump(res, f, separators=(',', ':'))
print(total, 'titles,', os.path.getsize('data/langs.json'), 'bytes')
