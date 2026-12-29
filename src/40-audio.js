/* ---------- films and series: which sound to play when the file has several ----------
   With nothing said, Android plays the track in the phone's language, which is the dubbed one. By default the app now
   plays English, or Portuguese when the film was made in Portuguese (data/langs.json, built from TMDB by
   scripts/langs.py), and another language only when the file has neither. Settings can prefer the dubbed track.
   A choice made in the Audio menu is never changed, and a series keeps it in the next episodes. */
Object.assign(PT, {
  'Sound of films and series': 'Som dos filmes e séries',
  'Original (English or Portuguese first)': 'Original (inglês ou português primeiro)',
  'Dubbed in my language': 'Dobrado na minha língua',
  'As the device decides': 'Como o aparelho decidir',
  'Kids profiles always start with the dubbed version.': 'Os perfis de criança começam sempre pela versão dobrada.'
});
const A3 = {
  por: 'pt',
  pob: 'pt',
  eng: 'en',
  spa: 'es',
  fre: 'fr',
  fra: 'fr',
  ger: 'de',
  deu: 'de',
  ita: 'it',
  jpn: 'ja',
  kor: 'ko',
  chi: 'zh',
  zho: 'zh',
  cmn: 'zh',
  yue: 'zh',
  cn: 'zh',
  tur: 'tr',
  hin: 'hi',
  rus: 'ru',
  pol: 'pl',
  dut: 'nl',
  nld: 'nl',
  swe: 'sv',
  dan: 'da',
  nor: 'no',
  nob: 'no',
  nb: 'no',
  fin: 'fi',
  tha: 'th',
  ara: 'ar',
  gre: 'el',
  ell: 'el',
  ukr: 'uk',
  cze: 'cs',
  ces: 'cs',
  hun: 'hu',
  rum: 'ro',
  ron: 'ro',
  heb: 'he',
  iw: 'he',
  per: 'fa',
  fas: 'fa',
  ice: 'is',
  isl: 'is',
  ind: 'id',
  in: 'id',
  tam: 'ta',
  tel: 'te',
  mal: 'ml',
  vie: 'vi',
  cat: 'ca',
  tgl: 'tl',
  fil: 'tl'
};
const ALABEL = [
  ['pt', /portug|\bpt(-?br)?\b|brasil|brazil|dublad|dobrad/],
  ['en', /ingl[eê]s|english|\beng?\b/],
  ['es', /espa[nñ]|spanish|castel|latino/],
  ['fr', /fran[cç]|french/],
  ['ja', /japon|japan/],
  ['ko', /corean|korean/],
  ['de', /alem[aã]|german|deutsch/],
  ['it', /italian/]
];
const audLang = x => {
  const l = String(x.l || '')
    .toLowerCase()
    .split(/[-_]/)[0];
  if (l && !['und', 'mul', 'zxx', 'mis', 'unk'].includes(l)) return A3[l] || l.slice(0, 2);
  const m = ALABEL.find(a => a[1].test(String(x.lb || x.n || '').toLowerCase()));
  return m ? m[0] : '';
};
const AUX = /coment|commentary|descri[cçp]|descriptive|\bad\b|karaok/i;
/* list: [{ i, n, l: language, lb: label, on }], mode: 'orig' | 'dub', orig: the film's language if known.
   Returns the index to play, or -1 to leave what is playing (nothing to say: the file's first sound). */
function audPick(list, mode, orig, mine) {
  const tr = list.map(x => ({ i: x.i, on: x.on, lang: audLang(x), lb: String(x.lb || x.n || '') })),
    ok = tr.filter(x => !AUX.test(x.lb));
  if (tr.length < 2 || !ok.length) return -1;
  const take = l => {
    const m = l && ok.filter(x => x.lang === l);
    return m && m.length ? (m.find(x => x.on) || m[0]).i : -1;
  };
  if (mode === 'dub') return take(mine);
  // English or Portuguese first (Portuguese when the film was made in it), and only without them another language
  const o = ok.filter(x => /\borig|\bv\.?o\.?\b/i.test(x.lb));
  let r = orig === 'pt' ? take('pt') : take('en');
  if (r < 0 && o.length === 1 && !o[0].lang) return o[0].i; // marked as original, with no language written
  if (r < 0) r = orig === 'pt' ? take('en') : take('pt');
  if (r >= 0) return r;
  return o.length === 1 ? o[0].i : take(orig);
}

/* the original language of a title, by its TMDB id ('' when not known) */
let ALANGS = null;
const audUnpack = d => {
  const o = { m: new Map(), t: new Map() };
  for (const k of ['m', 't'])
    Object.entries(d[k] || {}).forEach(([lang, s]) => {
      let id = 0;
      s.split(',').forEach(x => o[k].set((id += parseInt(x, 36)), lang));
    });
  return o;
};
async function audLangs() {
  if (ALANGS) return ALANGS;
  const old = await idbGet('langs');
  if (old && old.d && Date.now() - old.at < 20 * 86400e3) return (ALANGS = audUnpack(old.d));
  for (const u of ['https://player.awdigital.pt/data/langs.json', 'data/langs.json']) {
    try {
      const r = await fetch(u);
      if (!r.ok) continue;
      const d = await r.json();
      idbSet('langs', { d, at: Date.now() });
      return (ALANGS = audUnpack(d));
    } catch (e) {}
  }
  return old && old.d ? (ALANGS = audUnpack(old.d)) : { m: new Map(), t: new Map() };
}
async function audOrig(c) {
  const id = +(c.ser ? await introTmdb(c.ser) : (await subsTarget(c)).tmdb);
  return id ? (await audLangs())[c.ser ? 't' : 'm'].get(id) || '' : '';
}

/* what was chosen by hand: for this film, or for the whole series */
const audKey = c => (c.ser ? 's:' + subMemKey(c) : c.key);
function audRemember(c, x) {
  if (!c || c.kind === 'live' || c.kind === 'catchup') return;
  const a = LS.get('ap.audmem', {});
  a[audKey(c)] = { l: audLang(x), n: x.lb || x.n || '', t: Date.now() };
  Object.keys(a)
    .sort((p, q) => a[q].t - a[p].t)
    .slice(150)
    .forEach(k => delete a[k]);
  LS.set('ap.audmem', a);
  AUD.done = true;
}
const audMode = () => (kidsOn() ? 'dub' : S.set.audio || 'orig');
let AUD = { key: '', done: false };
const audNow = async () => {
  if (NV.on) return (await nvTracks()).audio || [];
  if (hls)
    return (hls.audioTracks || []).map((x, i) => ({ i, n: x.name, l: x.lang, lb: x.name, on: i === hls.audioTrack }));
  return v.audioTracks
    ? [...v.audioTracks].map((x, i) => ({ i, n: x.label, l: x.language, lb: x.label, on: x.enabled }))
    : [];
};
const audSet = i => {
  if (NV.on) nvCmd('audio', i);
  else if (hls) hls.audioTrack = i;
  else [...v.audioTracks].forEach((x, n) => (x.enabled = n === i));
};
async function audAuto() {
  const c = S.cur;
  if (!c || c.kind === 'live' || c.kind === 'catchup' || AUD.key === c.key) return;
  const me = (AUD = { key: c.key, done: false }),
    gone = () => me !== AUD || me.done || S.cur !== c;
  try {
    const list = await audNow();
    if (gone() || list.length < 2) return;
    const go = i => {
      const x = list.find(y => y.i === i);
      if (!x || x.on) return;
      list.forEach(y => (y.on = y === x));
      audSet(i);
    };
    const m = LS.get('ap.audmem', {})[audKey(c)];
    if (m) {
      const same = list.filter(x => audLang(x) === m.l),
        x = same.find(y => (y.lb || y.n || '') === m.n) || (m.l && same[0]);
      if (x) return go(x.i);
    }
    const mode = audMode();
    if (mode === 'file') return;
    go(audPick(list, mode, '', LANG));
    if (mode !== 'orig') return;
    const o = await audOrig(c);
    if (o && !gone()) go(audPick(list, mode, o, LANG));
  } catch (e) {}
}
v.addEventListener('loadedmetadata', audAuto);
['emptied', 'loadstart'].forEach(ev => v.addEventListener(ev, () => (AUD = { key: '', done: false })));
