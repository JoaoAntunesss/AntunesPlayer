/* ---------- AWFLIX "Trending now" (data/trending.json, TMDB trending this week, refreshed daily)
   and "Most acclaimed of all time" (IMDb rating, many votes): only what the playlists have. ---------- */
Object.assign(PT, {
  'Trending series now': 'Séries em alta agora',
  'Trending films now': 'Filmes em alta agora',
  'Most acclaimed series of all time': 'Séries mais aclamadas de sempre',
  'Most acclaimed films of all time': 'Filmes mais aclamados de sempre'
});
var TREND = null,
  trendBusy = false;
async function trendLoad() {
  if (TREND || trendBusy) return;
  trendBusy = true;
  for (const u of ['https://player.awdigital.pt/data/trending.json', 'data/trending.json']) {
    try {
      const r = await fetch(u, { cache: 'no-cache' });
      if (r.ok) {
        TREND = await r.json();
        break;
      }
    } catch (e) {}
  }
  trendBusy = false;
  if (!TREND) return;
  const box = $('#vFlix');
  if (S.view === 'flix' && box && box.scrollTop < 40 && !S.flixGenre && !S.flixCat) renderFlix();
}
// one per title (playlists repeat a title in several qualities): the one with a poster first
function oneEach(list) {
  const m = new Map();
  for (const c of list) {
    const k = imdbNorm(c.name),
      o = m.get(k);
    if (!o || (!o.logo && c.logo)) m.set(k, c);
  }
  return [...m.values()];
}
function trendRow(kind, all) {
  const src = TREND && TREND[kind === 'series' ? 's' : 'm'];
  if (!src || !src.length) return null;
  const pos = new Map();
  src.forEach((e, i) =>
    e[0].forEach(n => {
      const k = imdbNorm(n);
      if (k && !pos.has(k)) pos.set(k, [i, e[1]]);
    })
  );
  const hit = all.filter(c => {
    if (c.kind !== kind || !c.logo) return false;
    const p = pos.get(imdbNorm(c.name));
    if (!p) return false;
    const y = +((/\b(19|20)\d\d\b/.exec(c.name) || [])[0] || 0);
    c._tr = p[0];
    return !(y && p[1] && Math.abs(p[1] - y) > 1);
  });
  const list = oneEach(hit)
    .sort((a, b) => a._tr - b._tr)
    .slice(0, 24);
  return list.length >= 3 ? [t(kind === 'series' ? 'Trending series now' : 'Trending films now'), list] : null;
}
function acclaimedRow(kind, all) {
  if (!IMDB) return null;
  const list = oneEach(all.filter(c => c.kind === kind && c.logo && imdbOf(c) >= 8 && c._imv >= 100000))
    .sort((a, b) => b._im - a._im || b._imv - a._imv)
    .slice(0, 24);
  return list.length >= 3
    ? [t(kind === 'series' ? 'Most acclaimed series of all time' : 'Most acclaimed films of all time'), list]
    : null;
}
