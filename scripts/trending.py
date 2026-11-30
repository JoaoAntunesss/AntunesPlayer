"""Builds data/trending.json: the films and series most watched right now (TMDB "trending" this week),
in order, so AWFLIX can show "Trending series now" with what the playlist has. Run daily by
.github/workflows/trending.yml; needs the TMDB_KEY secret. Output:
  {"t": time, "s": [[names, year], ...series...], "m": [[names, year], ...films...]}"""
import json, os, sys, time, urllib.parse, urllib.request

KEY = os.environ.get('TMDB_KEY', '').strip()
if not KEY:
    sys.exit('TMDB_KEY is not set')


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


out = {'t': int(time.time())}
for kind, k in (('tv', 's'), ('movie', 'm')):
    rows, seen = [], set()
    for page in (1, 2, 3, 4, 5):
        for x in get(f'/trending/{kind}/week', language='pt-PT', page=page)['results']:
            if x['id'] in seen:
                continue
            seen.add(x['id'])
            names = [n for n in dict.fromkeys([x.get('name') or x.get('title') or '', x.get('original_name') or x.get('original_title') or '']) if n]
            date = x.get('first_air_date') or x.get('release_date') or ''
            rows.append([names, int(date[:4]) if date[:4].isdigit() else 0])
    out[k] = rows
    print(kind, len(rows))
os.makedirs('data', exist_ok=True)
with open('data/trending.json', 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
