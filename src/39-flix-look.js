/* ---------- AWFLIX look (2026): softer motion, bigger cards, "By service" row and service pages ----------
   Only the look changes: every row, button and function underneath is the same as before.
   Settings > "AWFLIX look" switches back to the classic look at any time (html.fx2 on/off). */
Object.assign(PT, {
  'By service': 'Por plataforma',
  'AWFLIX look': 'Aspeto do AWFLIX',
  'New (smooth animations)': 'Novo (animações suaves)',
  Classic: 'Clássico',
  'Service data: JustWatch': 'Dados das plataformas: JustWatch',
  titles: 'títulos'
});
// brand colours only (for the moving background of each service page); the logos come from TMDB
var PLATCOL = {
  'p-netflix': ['#e50914', '#3b0a0d'],
  'p-hbo': ['#5b2bff', '#140a3d'],
  'p-disney': ['#0063e5', '#04143d'],
  'p-prime': ['#1a98ff', '#06223d'],
  'p-apple': ['#8e8e93', '#1c1c1e'],
  'p-sky': ['#ff3d6e', '#2b0a3d'],
  'p-filmin': ['#ff5a1f', '#3d1406'],
  'p-paramount': ['#0064ff', '#021a4d'],
  'p-rtp': ['#1d4ed8', '#071a3d'],
  'p-opto': ['#e11d48', '#3d0714'],
  'p-tvi': ['#f59e0b', '#3d2606'],
  'p-crunchy': ['#f47521', '#3d1a06'],
  'p-mubi': ['#6b7280', '#111111'],
  'p-rakuten': ['#bf0000', '#3d0000'],
  'p-pluto': ['#facc15', '#2e2a05'],
  'p-hayu': ['#ff2d78', '#3d0a1e'],
  'p-filmbox': ['#e30613', '#2d0306'],
  'p-plex': ['#e5a00d', '#3d2a03']
};
function fxLookOn() {
  return S.set.fxLook !== 'classic';
}
function fxLookApply() {
  document.documentElement.classList.toggle('fx2', fxLookOn());
}
fxLookApply();
var platLogo = id => (STREAM && STREAM.logos && STREAM.logos[id]) || '';
// the "By service" row: one tile per service that has at least 4 of your titles
function provRowHtml(all) {
  if (!fxLookOn() || !PLATCOL) return ''; // PLATCOL is set when this file has run (the first render can come before)
  const m = genreGroups(all),
    have = PLATS.filter(p => (m[p[0]] || []).length >= 4);
  if (!have.length) return '';
  const name = p => t(p[1]).replace(/^(Na|No|On) /, '');
  return `<section class="hrow vrow fxprovrow"><div class="rh"><h3>${t('By service')}</h3></div><div class="rail">${have
    .map(p => {
      const lg = platLogo(p[0]);
      return `<button class="fxpv" data-gen="${p[0]}" aria-label="${esc(name(p))}"><span class="fxpvi" style="--c1:${PLATCOL[p[0]][0]};--c2:${PLATCOL[p[0]][1]}">${lg ? `<img src="${esc(lg)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<b>${esc(name(p))}</b></span><small>${esc(name(p))}</small><em>${fmtN(m[p[0]].length)}</em></button>`;
    })
    .join('')}</div>${STREAM && STREAM.logos ? `<p class="fxjw">${t('Service data: JustWatch')}</p>` : ''}</section>`;
}
// the top of a service page: its logo and name over a slow moving background in the service's colours
function provHeadHtml(id, n) {
  if (!fxLookOn() || !PLATCOL || !PLATCOL[id]) return '';
  const p = PLATS.find(x => x[0] === id),
    lg = platLogo(id),
    nm = t(p[1]).replace(/^(Na|No|On) /, '');
  return `<div class="fxph" style="--c1:${PLATCOL[id][0]};--c2:${PLATCOL[id][1]}"><i></i><i></i><i></i><div class="fxphn"><span class="fxpvi">${lg ? `<img src="${esc(lg)}" alt="" onerror="this.remove()">` : ''}<b>${esc(nm)}</b></span><h2>${esc(nm)}</h2><small>${fmtN(n)} ${t('titles')}</small></div></div>`;
}
// covers fade in when they arrive instead of popping in
document.addEventListener(
  'load',
  e => {
    const im = e.target;
    if (im && im.tagName === 'IMG' && im.closest && im.closest('#vFlix,.nfd,.det')) im.classList.add('ok');
  },
  true
);
function fxImgsReady(box) {
  $$('.po img,.hpo img,.fxpvi img', box).forEach(im => {
    if (im.complete && im.naturalWidth) im.classList.add('ok');
  });
}
