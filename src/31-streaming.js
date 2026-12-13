/* ---------- "On Netflix", "On HBO Max"…: which of your films and series are also on each streaming service ----------
   Two sources, used together:
   1. the playlist's own categories ("NETFLIX SERIES", "HBO MAX", "DISNEY+"…), so it works straight away;
   2. data/streaming.json, built monthly from TMDB (what each service has in Portugal) by .github/workflows/streaming.yml,
      matched to the playlist by title and year like the IMDb ratings.
   Each service becomes a genre-like row and chip in AWFLIX, so it gets rows, "See all" and the full grid for free. */
var PLATS = [
  ['p-netflix', 'On Netflix', /netflix/i],
  ['p-hbo', 'On HBO Max', /\bhbo\b/i],
  ['p-disney', 'On Disney+', /disney/i],
  ['p-prime', 'On Prime Video', /prime ?video|amazon/i],
  ['p-apple', 'On Apple TV', /apple ?tv/i],
  ['p-sky', 'On SkyShowtime', /skyshowtime/i],
  ['p-filmin', 'On Filmin', /filmin/i],
  ['p-paramount', 'On Paramount+', /paramount/i],
  ['p-rtp', 'On RTP Play', /rtp ?play/i],
  ['p-opto', 'On Opto', /\bopto\b/i],
  ['p-tvi', 'On TVI Player', /tvi ?player/i],
  ['p-crunchy', 'On Crunchyroll', /crunchyroll/i],
  ['p-mubi', 'On MUBI', /\bmubi\b/i],
  ['p-rakuten', 'On Rakuten TV', /rakuten/i],
  ['p-pluto', 'On Pluto TV', /pluto ?tv/i],
  ['p-hayu', 'On hayu', /\bhayu\b/i],
  ['p-filmbox', 'On FilmBox+', /filmbox/i],
  ['p-plex', 'On Plex', /\bplex\b/i]
];
var STREAM = null,
  STREAMIDX = null,
  streamBusy = false,
  streamVer = 0;
Object.assign(PT, {
  'On Netflix': 'Na Netflix',
  'On HBO Max': 'Na HBO Max',
  'On Disney+': 'No Disney+',
  'On Prime Video': 'No Prime Video',
  'On Apple TV': 'Na Apple TV',
  'On SkyShowtime': 'Na SkyShowtime',
  'On Filmin': 'Na Filmin',
  'On Paramount+': 'No Paramount+',
  'On RTP Play': 'Na RTP Play',
  'On Opto': 'Na Opto',
  'On TVI Player': 'No TVI Player',
  'On Crunchyroll': 'Na Crunchyroll',
  'On MUBI': 'Na MUBI',
  'On Rakuten TV': 'Na Rakuten TV',
  'On Pluto TV': 'Na Pluto TV',
  'On hayu': 'Na hayu',
  'On FilmBox+': 'Na FilmBox+',
  'On Plex': 'No Plex'
});
// the services join the genres (right after Christmas), with a pattern that never matches genre text
(() => {
  const at = GENRES.findIndex(g => g[0] === 'xmas') + 1;
  GENRES.splice(at, 0, ...PLATS.map(p => [p[0], p[1], /(?!)/]));
})();
async function streamLoad() {
  if (STREAM || streamBusy) return;
  streamBusy = true;
  for (const u of ['https://player.awdigital.pt/data/streaming.json', 'data/streaming.json']) {
    try {
      const r = await fetch(u);
      if (r.ok) {
        STREAM = await r.json();
        break;
      }
    } catch (e) {}
  }
  streamBusy = false;
  if (!STREAM || !Array.isArray(STREAM.t)) {
    STREAM = { t: [] };
    return;
  }
  STREAMIDX = new Map();
  STREAM.t.forEach((e, i) =>
    e[0].forEach(n => {
      const k = imdbNorm(n);
      if (!k) return;
      const a = STREAMIDX.get(k);
      if (a) a.push(i);
      else STREAMIDX.set(k, [i]);
    })
  );
  streamVer++;
  const box = $('#vFlix');
  if (S.view === 'flix' && box && box.scrollTop < 40) renderFlix();
}
// the services a film or series is on (ids from PLATS)
// many titles share one category name: test the platform patterns once per distinct category
const PGRP = new Map();
function platsOfGroup(g) {
  let r = PGRP.get(g);
  if (!r) {
    r = PLATS.filter(p => p[2].test(g)).map(p => p[0]);
    if (PGRP.size > 20000) PGRP.clear();
    PGRP.set(g, r);
  }
  return r;
}
function platOf(c) {
  if (c.kind !== 'vod' && c.kind !== 'series') return [];
  if (c._plv === streamVer && c._plg === c.group && c._pln === c.name) return c._pl;
  const out = new Set();
  for (const p of platsOfGroup(c.group || '')) out.add(p);
  if (STREAMIDX) {
    const ids = STREAMIDX.get(imdbNorm(c.name)),
      y = +((/\b(19|20)\d\d\b/.exec(c.name) || [])[0] || 0),
      want = c.kind === 'series' ? 's' : 'm';
    if (ids)
      for (const i of ids) {
        const e = STREAM.t[i];
        if (e[2] !== want || (y && e[1] && Math.abs(e[1] - y) > 1)) continue;
        e[3].forEach(p => out.add(p));
      }
  }
  c._plv = streamVer;
  c._plg = c.group;
  c._pln = c.name;
  c._pl = [...out];
  return c._pl;
}
