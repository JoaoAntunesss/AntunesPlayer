"""Builds data/streaming.json: which films and series each streaming service has in Portugal, from TMDB
(the "where to watch" data, provided by JustWatch). AntunesFlix matches it to the playlist by title and year
to show rows like "On Netflix". Run monthly by .github/workflows/streaming.yml; needs the TMDB_KEY secret
(a free TMDB API key or read-access token). Output, one row per title:
  [names (Portuguese title, original title), year, "m" film / "s" series, [service ids]]"""
import json, os, re, sys, time, urllib.parse, urllib.request

KEY = os.environ.get('TMDB_KEY', '').strip()
if not KEY:
    sys.exit('TMDB_KEY is not set')
REGION = 'PT'
API = 'https://api.themoviedb.org/3'
SERVICES = [  # our id, how TMDB names it
    ('p-netflix', r'^netflix'), ('p-hbo', r'^(hbo ?max|max)$'), ('p-disney', r'^disney'),
    ('p-prime', r'^amazon prime video$'), ('p-sky', r'^skyshowtime'),
    ('p-filmin', r'^filmin'), ('p-paramount', r'^paramount'),
    ('p-rtp', r'^rtp ?play'),
    ('p-opto', r'^opto'),
    ('p-tvi', r'^tvi ?player'),
    ('p-crunchy', r'^crunchyroll'),
    ('p-mubi', r'^mubi'),
    ('p-rakuten', r'^rakuten'),
    ('p-pluto', r'^pluto ?tv'),
    ('p-hayu', r'^hayu'),
    ('p-filmbox', r'^filmbox'),
    ('p-plex', r'^plex'),
]


def get(path, **q):
    headers = {'accept': 'application/json'}
    if len(KEY) > 40:
        headers['Authorization'] = 'Bearer ' + KEY
    else:
        q['api_key'] = KEY
    url = API + path + '?' + urllib.parse.urlencode(q)
    for tries in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as r:
                return json.load(r)
        except Exception as e:
            if tries == 4:
                raise
            time.sleep(2 + 3 * tries)


# TMDB ids of each service in Portugal (some have several, e.g. Netflix with ads)
ids, logos = {}, {}  # logos: each service's official logo, served by TMDB (shown in the "By service" row)
for kind in ('movie', 'tv'):
    for p in get(f'/watch/providers/{kind}', watch_region=REGION)['results']:
        name = p['provider_name'].lower()
        for ours, pat in SERVICES:
            if re.search(pat, name):
                ids.setdefault(ours, set()).add(p['provider_id'])
                pri = p.get('display_priorities', {}).get(REGION, p.get('display_priority', 999))
                if p.get('logo_path') and (ours not in logos or pri < logos[ours][0]):
                    logos[ours] = (pri, 'https://image.tmdb.org/t/p/w154' + p['logo_path'])
# Apple's subscription service is "Apple TV" since 2025, the same name as its rental store: use its id (350)
for kind in ('movie', 'tv'):
    for p in get(f'/watch/providers/{kind}', watch_region=REGION)['results']:
        if p['provider_id'] == 350:
            ids['p-apple'] = {350}
            if p.get('logo_path'):
                logos['p-apple'] = (0, 'https://image.tmdb.org/t/p/w154' + p['logo_path'])
print({k: sorted(v) for k, v in ids.items()})
# services with no titles or no logo in Portugal (Paramount+, Pluto TV, FilmBox+, TVI Player...): take their official
# logo from the same TMDB list in other countries, so the "By service" row shows it when the playlist has them
for ours, pat in SERVICES:
    if ours in logos:
        continue
    for reg in ('ES', 'BR', 'US', 'GB', 'FR', 'DE', 'IT'):
        for kind in ('movie', 'tv'):
            for p in get(f'/watch/providers/{kind}', watch_region=reg)['results']:
                nm = p['provider_name'].lower()
                # the service itself, never its add-on channel inside Amazon, Apple TV or Roku (those logos carry the other brand)
                if re.search(pat, nm) and p.get('logo_path') and not re.search(r'channel|amazon|apple|roku|with ads|kids', nm):
                    logos[ours] = (999, 'https://image.tmdb.org/t/p/w154' + p['logo_path'])
                    break
            if ours in logos:
                break
        if ours in logos:
            break
# services TMDB has no logo for (or only the add-on channel's): the official logo kept in the repo
for ours in ('p-tvi', 'p-filmbox'):
    logos[ours] = (-1, f'https://player.awdigital.pt/data/logos/{ours}.png')
print('logos', {k: v[1] for k, v in sorted(logos.items())})

# the free services have huge catalogues: keep their most popular titles, so the file stays small
MAXP = {'p-pluto': 60, 'p-plex': 60, 'p-rakuten': 60}
titles = {}  # (kind, tmdb id) -> row
for ours, tids in ids.items():
    for kind, k in (('movie', 'm'), ('tv', 's')):
        page, pages = 1, 1
        while page <= min(pages, MAXP.get(ours, 500)):
            d = get(f'/discover/{kind}', watch_region=REGION, with_watch_providers='|'.join(map(str, sorted(tids))),
                    with_watch_monetization_types='flatrate|free|ads', language='pt-PT', sort_by='popularity.desc', page=page)
            pages = d.get('total_pages', 1)
            for x in d['results']:
                name = x.get('title') or x.get('name') or ''
                orig = x.get('original_title') or x.get('original_name') or ''
                date = x.get('release_date') or x.get('first_air_date') or ''
                row = titles.setdefault((k, x['id']), [[n for n in dict.fromkeys([name, orig]) if n], int(date[:4]) if date[:4].isdigit() else 0, k, []])
                if ours not in row[3]:
                    row[3].append(ours)
            page += 1
            time.sleep(0.05)
        print(ours, kind, 'pages', pages)

out = {'region': REGION, 'source': 'TMDB / JustWatch', 'logos': {k: v[1] for k, v in logos.items()}, 't': list(titles.values())}
os.makedirs('data', exist_ok=True)
with open('data/streaming.json', 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
print('written', len(out['t']), 'titles,', os.path.getsize('data/streaming.json') // 1024, 'KB')
