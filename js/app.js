/* AntunesPlayer — a small IPTV player. Bring your own playlist (M3U/M3U8 link or file, or Xtream login). No channels included.
   GENERATED FILE: edit the sources in src/ and run `node scripts/build-app.mjs`. */
(() => {
'use strict';
// ===== src/00-core.js =====
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s =>
  String(s == null ? '' : s).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
const LS = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v == null ? d : JSON.parse(v);
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }
};

/* ---------- language ---------- */
const LANG = (LS.get('ap.lang', '') || navigator.language || 'en').slice(0, 2) === 'pt' ? 'pt' : 'en';
const PT = {
  'Search channels…': 'Pesquisar canais…',
  Favourites: 'Favoritos',
  Recent: 'Recentes',
  'All channels': 'Todos os canais',
  Movies: 'Filmes',
  Series: 'Séries',
  'Add playlist': 'Adicionar lista',
  Settings: 'Definições',
  Cancel: 'Cancelar',
  Save: 'Guardar',
  Add: 'Adicionar',
  Close: 'Fechar',
  Delete: 'Apagar',
  Refresh: 'Atualizar',
  'Playlist link (M3U / M3U8)': 'Link da lista (M3U / M3U8)',
  'Paste or upload': 'Colar ou carregar',
  'Xtream login': 'Login Xtream',
  Name: 'Nome',
  'Server (with http/https)': 'Servidor (com http/https)',
  Username: 'Utilizador',
  Password: 'Palavra-passe',
  'TV guide link (XMLTV, optional)': 'Link do guia de programação (XMLTV, opcional)',
  'Playlist text': 'Texto da lista',
  'or choose a file': 'ou escolhe um ficheiro',
  'Welcome to AWplayer': 'Bem-vindo ao AWplayer',
  'AWplayer plays the streams you give it — it comes with no channels. Add your own playlist, or look around with free test streams.':
    'O AWplayer reproduz as listas que lhe deres — não traz canais. Adiciona a tua lista ou experimenta com emissões de teste gratuitas.',
  'Try demo channels': 'Experimentar canais de demonstração',
  'Nothing found': 'Nada encontrado',
  'Show more': 'Mostrar mais',
  'Last channel': 'Último canal',
  'No channel': 'Sem canal',
  'Added to favourites': 'Adicionado aos favoritos',
  'Removed from favourites': 'Removido dos favoritos',
  'Loading…': 'A carregar…',
  'Could not play this': 'Não foi possível reproduzir',
  Retry: 'Tentar de novo',
  Look: 'Aspeto',
  Theme: 'Esquema de cores',
  'Number keys jump to': 'As teclas numéricas vão para',
  'Channel numbers from the playlist': 'Números dos canais da lista',
  'My favourites, in order': 'Os meus favoritos, por ordem',
  'Big TV mode': 'Modo TV (grande)',
  Network: 'Rede',
  Yes: 'Sim',
  No: 'Não',
  Playlists: 'Listas',
  'Keyboard & remote': 'Teclado e comando',
  Number: 'Número',
  'jump to that channel': 'ir para esse canal',
  'next / previous channel': 'canal seguinte / anterior',
  'channel list': 'lista de canais',
  'favourite on/off': 'favorito sim/não',
  'last channel': 'último canal',
  mute: 'sem som',
  'record (needs a browser that allows it)': 'gravar (precisa de navegador que permita)',
  'full screen': 'ecrã inteiro',
  'Recording saved': 'Gravação guardada',
  'Recording…': 'A gravar…',
  'Recording is not possible for this stream': 'Não é possível gravar esta emissão',
  Download: 'Descarregar',
  Now: 'Agora',
  Next: 'A seguir',
  'This channel failed. Switching to': 'Este canal falhou. A mudar para',
  'Import / export': 'Importar / exportar',
  'Import favourites': 'Importar favoritos',
  Parental: 'Parental',
  channels: 'canais',
  Language: 'Idioma',
  'Playlist added': 'Lista adicionada',
  'Could not load the playlist': 'Não foi possível carregar a lista',
  'Fill in the fields': 'Preenche os campos',
  'No programme guide for this channel': 'Sem guia para este canal',
  Live: 'Em direto',
  'Full screen': 'Ecrã inteiro'
};
Object.assign(PT, {
  'Search movies and series…': 'Pesquisar filmes e séries…',
  'Filter categories…': 'Filtrar categorias…',
  'TV guide': 'Guia de TV',
  Play: 'Ver',
  'Search channels, movies, series…': 'Pesquisar canais, filmes, séries…',
  'No guide data yet': 'Sem dados de guia ainda',
  Favourite: 'Favorito',
  Categories: 'Categorias',
  TV: 'TV',
  Season: 'Temporada',
  Episodes: 'Episódios',
  'Loading…': 'A carregar…',
  'No episodes found': 'Sem episódios'
});
Object.assign(PT, {
  Audio: 'Áudio',
  Subtitles: 'Legendas',
  Off: 'Desligadas',
  'Turned off': 'Desligado',
  'No extra audio or subtitles': 'Sem áudio ou legendas extra',
  Fit: 'Ajustar',
  Fill: 'Preencher',
  Stretch: 'Esticar',
  Resume: 'Continuar',
  'Continue watching': 'Continuar a ver'
});
const VER = 'v20';
const t = s => (LANG === 'pt' && PT[s]) || s;
const THEMES = [
  ['night', 'Signal'],
  ['ocean', 'Phosphor'],
  ['amber', 'Amber'],
  ['ember', 'Ember'],
  ['neon', 'Neon']
];

/* ---------- tiny IndexedDB key/value ---------- */
let dbp;
const idb = () =>
  dbp ||
  (dbp = new Promise((ok, no) => {
    const r = indexedDB.open('antunesplayer', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  }));
const idbGet = k =>
  idb()
    .then(
      d =>
        new Promise(ok => {
          const q = d.transaction('kv').objectStore('kv').get(k);
          q.onsuccess = () => ok(q.result);
          q.onerror = () => ok(undefined);
        })
    )
    .catch(() => undefined);
const idbSet = (k, v) =>
  idb()
    .then(
      d =>
        new Promise(ok => {
          const tx = d.transaction('kv', 'readwrite');
          tx.objectStore('kv').put(v, k);
          tx.oncomplete = () => ok();
          tx.onerror = () => ok();
        })
    )
    .catch(() => {});
const idbDel = k =>
  idb()
    .then(
      d =>
        new Promise(ok => {
          const tx = d.transaction('kv', 'readwrite');
          tx.objectStore('kv').delete(k);
          tx.oncomplete = () => ok();
        })
    )
    .catch(() => {});

/* ---------- state ---------- */
const S0 = 0;
const S = {
  lists: LS.get('ap.lists', []),
  vis: [],
  unlocked: false,
  sort: {},
  sources: LS.get('ap.sources', []),
  srcId: LS.get('ap.src', ''),
  channels: [],
  favs: LS.get('ap.favs', []),
  recent: LS.get('ap.recent', []),
  set: Object.assign(
    { numberMode: 'chno', theme: 'night', tv: false },
    // new installs start with the Glass look; people who already use the app keep theirs
    LS.get('ap.set', null) === null && !LS.get('ap.sources', null) ? { style: 'glass' } : {},
    LS.get('ap.set', {})
  ),
  group: 'all',
  q: '',
  qs: 'all',
  shown: 250,
  cur: null,
  last: null,
  epg: {},
  byNum: {},
  byKey: {}
};
const saveSet = () => LS.set('ap.set', S.set);
let toastT;
const toast = m => {
  const e = $('#toast');
  e.textContent = m;
  e.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => e.classList.remove('on'), 2400);
};
const hash = s => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
};
// Streams and playlists always load straight from the provider (the old Cloudflare helper is gone).
const proxied = u => u;
const NATIVE = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
// Windows app (Electron) opens the app with ?desktop=1; a browser opened by it to sign in arrives with #login-pc=CODE
const DESKTOP = (() => {
  const q = /[?&]desktop=1\b/.test(location.search);
  try {
    if (q) sessionStorage.setItem('ap.desktop', '1');
    return sessionStorage.getItem('ap.desktop') === '1';
  } catch (e) {
    return q;
  }
})();
const LOGIN_PC = (location.hash.match(/^#login-pc=([A-Z2-9]{8})$/) || [])[1] || '';
const nativeHttp = () => NATIVE && Capacitor.Plugins && Capacitor.Plugins.CapacitorHttp;
// In the Android app, hls.js loads through the native HTTP layer so servers that block web pages (CORS) still work.
// Decodes base64 with the browser's native decoder: far faster than a JS loop and keeps TV boxes from stuttering.
const b64buf = async s => {
  try {
    return await (await fetch('data:application/octet-stream;base64,' + s)).arrayBuffer();
  } catch (e) {
    const b = atob(s),
      u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return u.buffer;
  }
};
class NativeLoader {
  constructor() {
    this.stats = {
      aborted: false,
      loaded: 0,
      retry: 0,
      total: 0,
      chunkCount: 0,
      bwEstimate: 0,
      loading: { start: 0, first: 0, end: 0 },
      parsing: { start: 0, end: 0 },
      buffering: { start: 0, first: 0, end: 0 }
    };
    this.dead = false;
  }
  destroy() {
    this.dead = true;
  }
  abort() {
    this.dead = true;
    this.stats.aborted = true;
  }
  load(ctx, cfg, cb) {
    const st = this.stats;
    st.loading.start = performance.now();
    const bin = ctx.responseType === 'arraybuffer',
      headers = Object.assign({}, uaHdr());
    if (ctx.rangeStart != null && ctx.rangeEnd != null) headers.Range = `bytes=${ctx.rangeStart}-${ctx.rangeEnd - 1}`;
    nativeHttp()
      .request({
        url: ctx.url,
        method: 'GET',
        headers,
        responseType: bin ? 'arraybuffer' : 'text',
        connectTimeout: 15000,
        readTimeout: 20000
      })
      .then(async r => {
        if (this.dead) return;
        if (r.status >= 400) {
          cb.onError({ code: r.status, text: 'HTTP ' + r.status }, ctx, r);
          return;
        }
        let data = r.data;
        if (bin) {
          data = await b64buf(typeof data === 'string' ? data : '');
          if (this.dead) return;
        }
        st.loading.first = st.loading.end = performance.now();
        st.loaded = st.total = bin ? data.byteLength : String(data).length;
        cb.onSuccess({ url: r.url || ctx.url, data }, st, ctx, r);
      })
      .catch(e => {
        if (!this.dead) cb.onError({ code: 0, text: String((e && e.message) || e) }, ctx, null);
      });
  }
}
const loadScript = src =>
  new Promise((ok, no) => {
    const e = document.createElement('script');
    e.src = src;
    e.onload = ok;
    e.onerror = () => no(new Error('Could not load ' + src));
    document.head.appendChild(e);
  });

// ===== src/01-playlist.js =====
/* ---------- playlist parsing ---------- */
// os vídeos de exemplo do Google (gtv-videos-bucket) deixaram de ser públicos (403): quem já tinha a lista de demonstração passa a usar as cópias do W3C
const DEMO_MP4 = {
  'commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4':
    'https://media.w3.org/2010/05/bunny/trailer.mp4',
  'commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4':
    'https://media.w3.org/2010/05/sintel/trailer.mp4'
};
function parseM3U(text) {
  if (text.includes('gtv-videos-bucket/sample/ElephantsDream.mp4'))
    text = text.replace(',Elephants Dream (mp4)', ',Sintel (mp4)');
  text = text.replace(
    /https?:\/\/(commondatastorage\.googleapis\.com\/gtv-videos-bucket\/sample\/\w+\.mp4)/g,
    (m, k) => DEMO_MP4[k] || m
  );
  const out = [],
    lines = text.split(/\r?\n/);
  let cur = null,
    epg = '';
  const attr = (s, k) => {
    const m = s.match(new RegExp(k + '="([^"]*)"', 'i'));
    return m ? m[1] : '';
  };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    if (!l) continue;
    if (/^#EXTM3U/i.test(l)) {
      epg = attr(l, 'url-tvg') || attr(l, 'x-tvg-url');
      continue;
    }
    if (/^#EXTINF/i.test(l)) {
      // a vírgula que separa o nome é a primeira fora das aspas: group-title="Filmes, Ação"
      const m = /^(?:[^",]|"[^"]*")*,/.exec(l),
        c = m ? m[0].length - 1 : l.indexOf(','),
        head = l.slice(0, c < 0 ? undefined : c);
      cur = {
        name: (c < 0 ? '' : l.slice(c + 1)).trim() || attr(head, 'tvg-name'),
        logo: attr(head, 'tvg-logo'),
        group: attr(head, 'group-title') || '',
        tvg: attr(head, 'tvg-id'),
        num: parseInt(attr(head, 'tvg-chno'), 10) || 0
      };
      continue;
    }
    if (l[0] === '#') continue;
    if (cur) {
      cur.url = l;
      out.push(cur);
      cur = null;
    }
  }
  return { list: out, epg };
}
function finish(list) {
  const used = new Set();
  list.forEach(c => {
    c.kind =
      c.kind ||
      (/\/movie\//i.test(c.url) || /^(movies?|filmes?|vod)\b/i.test(c.group)
        ? 'vod'
        : /\/series\//i.test(c.url)
          ? 'series'
          : 'live');
    c.key = hash((c.name || '') + '|' + c.url);
    if (c.kind === 'live' && c.num) used.add(c.num);
  });
  let n = 1;
  list.forEach(c => {
    if (c.kind !== 'live') {
      c.num = 0;
      return;
    }
    if (!c.num) {
      while (used.has(n)) n++;
      c.num = n;
      used.add(n);
    }
  });
  return list;
}
const uaHdr = () => {
  const u = NATIVE && srcUA();
  return u ? { 'User-Agent': u } : {};
};
async function fetchText(u, force) {
  const r = await fetch(u, { cache: 'no-store', headers: uaHdr() });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.text();
}
async function loadSource(src) {
  if (src.type === 'xtream') {
    const base = src.server.replace(/\/+$/, ''),
      api = a =>
        fetchJson(
          `${base}/player_api.php?username=${encodeURIComponent(src.user)}&password=${encodeURIComponent(src.pass)}&action=${a}`
        );
    const [cats, live, vod, vcats, ser, scats] = await Promise.all([
      api('get_live_categories'),
      api('get_live_streams'),
      api('get_vod_streams').catch(() => []),
      api('get_vod_categories').catch(() => []),
      api('get_series').catch(() => []),
      api('get_series_categories').catch(() => [])
    ]);
    const cm = {},
      vm = {},
      sm = {};
    (scats || []).forEach(c => (sm[c.category_id] = c.category_name));
    (cats || []).forEach(c => (cm[c.category_id] = c.category_name));
    (vcats || []).forEach(c => (vm[c.category_id] = c.category_name));
    const list = (live || [])
      .map(x => ({
        name: x.name,
        logo: x.stream_icon || '',
        group: cm[x.category_id] || '',
        tvg: x.epg_channel_id || '',
        num: parseInt(x.num, 10) || 0,
        url: `${base}/live/${encodeURIComponent(src.user)}/${encodeURIComponent(src.pass)}/${x.stream_id}.m3u8`,
        kind: 'live',
        sid: x.stream_id,
        arch: +x.tv_archive || 0,
        archD: +x.tv_archive_duration || 0
      }))
      .concat(
        (vod || []).map(x => ({
          name: x.name,
          logo: x.stream_icon || '',
          vodId: x.stream_id,
          rating: parseFloat(x.rating) || 0,
          added: +x.added || 0,
          group: vm[x.category_id] || 'Movies',
          tvg: '',
          num: 0,
          url: `${base}/movie/${encodeURIComponent(src.user)}/${encodeURIComponent(src.pass)}/${x.stream_id}.${x.container_extension || 'mp4'}`,
          genre: x.genre || '',
          kind: 'vod'
        }))
      )
      .concat(
        (ser || []).map(x => ({
          name: x.name,
          logo: x.cover || '',
          group: sm[x.category_id] || 'Series',
          tvg: '',
          num: 0,
          url: 'xtream-series:' + x.series_id,
          seriesId: x.series_id,
          rating: parseFloat(x.rating) || 0,
          added: +x.last_modified || 0,
          genre: x.genre || '',
          kind: 'series'
        }))
      );
    const acct = await fetchJson(
      `${base}/player_api.php?username=${encodeURIComponent(src.user)}&password=${encodeURIComponent(src.pass)}`
    )
      .then(d =>
        d && d.user_info
          ? {
              exp: +d.user_info.exp_date || 0,
              max: d.user_info.max_connections,
              act: d.user_info.active_cons,
              status: d.user_info.status,
              tz: (d.server_info && d.server_info.timezone) || ''
            }
          : null
      )
      .catch(() => null);
    return {
      acct,
      list: finish(list),
      epg:
        src.epg || `${base}/xmltv.php?username=${encodeURIComponent(src.user)}&password=${encodeURIComponent(src.pass)}`
    };
  }
  const text = src.text != null ? src.text : await fetchText(src.url, true),
    p = parseM3U(text);
  return { list: finish(p.list), epg: src.epg || p.epg };
}
async function fetchJson(u) {
  const r = await fetch(u, { cache: 'no-store', headers: uaHdr() });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}

/* ---------- TV guide (XMLTV) ---------- */
const decodeXml = s =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(
      /&(amp|lt|gt|quot|apos|#39);/g,
      (m, k) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" })[k]
    );
function xtime(s) {
  const m = /^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)\s*([+-]\d{4})?/.exec(s || '');
  if (!m) return 0;
  let off = 0;
  if (m[7])
    off = (m[7][0] === '-' ? -1 : 1) * (parseInt(m[7].slice(1, 3), 10) * 60 + parseInt(m[7].slice(3, 5), 10)) * 60000;
  return Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6]) - off;
}
function parseXMLTV(xml) {
  const now = Date.now(),
    res = {},
    re = /<programme\s+([^>]*)>([\s\S]*?)<\/programme>/g;
  let m;
  while ((m = re.exec(xml))) {
    const a = {};
    m[1].replace(/(\w+)="([^"]*)"/g, (_, k, v) => {
      a[k] = v;
    });
    const s = xtime(a.start),
      e = xtime(a.stop);
    if (!e || e < now - 72 * 3600e3 || s > now + 30 * 3600e3) continue;
    const tm = /<title[^>]*>([\s\S]*?)<\/title>/.exec(m[2]),
      dm = /<desc[^>]*>([\s\S]*?)<\/desc>/.exec(m[2]);
    (res[a.channel] = res[a.channel] || []).push({
      s,
      e,
      t: tm ? decodeXml(tm[1]).trim() : '',
      d: dm ? decodeXml(dm[1]).trim().slice(0, 400) : ''
    });
  }
  Object.keys(res).forEach(k => res[k].sort((x, y) => x.s - y.s));
  return res;
}
// Parsing a big XMLTV file can freeze a TV for seconds: do it in a background worker when possible.
let epgWorkerUrl = null;
function parseXMLTVAsync(buf) {
  if (!window.Worker || !window.Blob) return Promise.resolve(parseXMLTV(new TextDecoder().decode(buf)));
  try {
    epgWorkerUrl =
      epgWorkerUrl ||
      URL.createObjectURL(
        new Blob(
          [
            `const ${decodeXml.name}=${decodeXml.toString()};${xtime.toString()};${parseXMLTV.toString()};onmessage=e=>{try{postMessage({ok:${parseXMLTV.name}(new TextDecoder().decode(e.data))})}catch(x){postMessage({err:String(x)})}}`
          ],
          { type: 'text/javascript' }
        )
      );
    return new Promise(ok => {
      const w = new Worker(epgWorkerUrl);
      const done = r => {
        w.terminate();
        ok(r);
      };
      w.onmessage = e => done(e.data.ok || parseXMLTV(new TextDecoder().decode(buf)));
      w.onerror = () => done(parseXMLTV(new TextDecoder().decode(buf)));
      w.postMessage(buf);
    });
  } catch (e) {
    return Promise.resolve(parseXMLTV(new TextDecoder().decode(buf)));
  }
}
async function loadEpg(id, url) {
  if (!url) return;
  const cache = await idbGet('epg:' + id);
  if (cache && Date.now() - cache.at < 6 * 3600e3) {
    S.epg = shiftEpg(cache.data);
    followCheck();
    render();
    return;
  }
  try {
    const r = await fetch(url, { cache: 'no-store' });
    if (!r.ok) return;
    let buf = new Uint8Array(await r.arrayBuffer());
    if (buf[0] === 0x1f && buf[1] === 0x8b && window.DecompressionStream) {
      const ds = new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip')));
      buf = new Uint8Array(await ds.arrayBuffer());
    }
    const data = await parseXMLTVAsync(buf);
    S.epg = shiftEpg(data);
    idbSet('epg:' + id, { at: Date.now(), data });
    followCheck();
    render();
    if (S.cur) showInfo(S.cur);
  } catch (e) {
    /* guide is optional */
  }
}
const epgFor = c => S.epg[c.tvg] || S.epg[(c.name || '').toLowerCase()] || null;
function nowNext(c) {
  const l = epgFor(c);
  if (!l) return null;
  const n = Date.now();
  const i = l.findIndex(p => p.e > n);
  if (i < 0) return null;
  const cur = l[i].s <= n ? l[i] : null;
  return { now: cur, next: cur ? l[i + 1] : l[i] };
}
const LOC = LANG === 'pt' ? 'pt-PT' : undefined;
const hm = ms => new Date(ms).toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit' });

// ===== src/02-sources.js =====
/* ---------- sources & channels ---------- */
const curSrc = () => S.sources.find(x => x.id === S.srcId) || S.sources[0];
async function selectSource(id, refresh) {
  const src = S.sources.find(x => x.id === id);
  if (!src) {
    S.channels = [];
    S.srcId = '';
    S.acct = null;
    indexChannels();
    render();
    return;
  }
  S.srcId = id;
  LS.set('ap.src', id);
  S.epg = {};
  S.loadErr = '';
  let data = refresh ? null : await idbGet('ch:' + id);
  if (S.srcId !== id) return; // entretanto escolheu outra lista
  if (data && (data.v !== 4 || srcStale(src, data))) data = null;
  if (!data) {
    S.loading = true;
    render();
    try {
      data = await loadSource(src);
      data.v = 4;
      data.at = Date.now();
      data.sig = srcSig(src);
      await idbSet('ch:' + id, data);
      if (S.srcId !== id) return;
    } catch (e) {
      if (S.srcId !== id) return;
      S.loading = false;
      S.loadErr = t('Could not load the playlist') + ': ' + e.message;
      render();
      return;
    }
  }
  S.loading = false;
  S.channels = data.list;
  S.acct = data.acct || null;
  src.epgUrl = data.epg;
  indexChannels();
  refreshVis();
  S.shown = 250;
  render();
  loadEpg(id, data.epg);
  if (!S.booted) {
    S.booted = true;
    bootLast();
  }
  if (!refresh && S.set.autoRefresh !== false && Date.now() - (data.at || 0) > 24 * 3600e3)
    setTimeout(async () => {
      // refresh the channel list quietly once a day
      try {
        const nd = await loadSource(src);
        nd.v = 4;
        nd.at = Date.now();
        nd.sig = srcSig(src);
        await idbSet('ch:' + id, nd);
        if (S.srcId !== id) return;
        S.channels = nd.list;
        S.acct = nd.acct || S.acct;
        indexChannels();
        refreshVis();
        if (!fsOn) render();
        toast(t('Playlist updated'));
      } catch (e) {}
    }, 8000);
}
/* ---------- import / export favourites (JSON) ---------- */
const normName = x =>
  String(x || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^[a-z]{2,3}\s*[:|\-]\s*/, '')
    .replace(/\b(fhd|uhd|hd|sd|4k|hevc|h265|backup|\d{3,4}p)\b/g, '')
    .replace(/[^a-z0-9]+/g, '');
const hostOf = u => {
  try {
    return new URL(u).host;
  } catch (e) {
    return '';
  }
};
function importFavs(text) {
  let d;
  try {
    d = JSON.parse(text);
  } catch (e) {
    toast(t('This file is not valid JSON'));
    return;
  }
  // accepts arrays, {favorites:[...]} and the {"0":"name","1":"name",…,"size":n} format some other apps export
  const toList = v => {
    if (Array.isArray(v)) return v;
    if (!v || typeof v !== 'object') return [];
    const inner = v.favorites || v.favourites || v.favoritos || v.channels || v.canais || v.list || v.items;
    if (inner) return toList(inner);
    const ks = Object.keys(v)
      .filter(k => /^\d+$/.test(k))
      .sort((x, y) => x - y);
    return ks.map(k => v[k]);
  };
  d = toList(d);
  const live = S.channels.filter(c => c.kind === 'live'),
    byUrl = {},
    bySid = {},
    byName = {},
    byNorm = {},
    byNum = S.byNum;
  live.forEach(c => {
    byUrl[c.url] = c;
    if (c.sid != null) bySid[String(c.sid)] = c;
    byName[(c.name || '').toLowerCase().trim()] = byName[(c.name || '').toLowerCase().trim()] || c;
    const n = normName(c.name);
    if (n) byNorm[n] = byNorm[n] || c;
  });
  const found = [],
    missing = [];
  d.forEach(it => {
    const o = typeof it === 'object' && it ? it : { name: it },
      name = o.name || o.title || o.channel || o.canal || '';
    // the number of a channel only means the same on the same provider: with a name, it has to agree with the name,
    // or the file has to say it comes from this very server
    const sid = o.stream_id != null ? o.stream_id : o.id != null ? o.id : o.sid,
      bs = sid != null ? bySid[String(sid)] : null,
      from = o.server || hostOf(o.url);
    const c =
      (o.url && byUrl[o.url]) ||
      (bs && (!name || normName(bs.name) === normName(name)) && bs) ||
      (name && byName[String(name).toLowerCase().trim()]) ||
      (name && byNorm[normName(name)]) ||
      (bs && (!from || from === hostOf(bs.url)) && bs) ||
      (typeof it === 'number' && byNum[it]) ||
      (o.num && !name && byNum[+o.num]);
    if (c) {
      if (!found.includes(c)) found.push(c);
    } else missing.push(name || JSON.stringify(it).slice(0, 40));
  });
  const before = S.favs.length;
  found.forEach(c => {
    if (!S.favs.includes(c.key)) S.favs.push(c.key);
  });
  LS.set('ap.favs', S.favs);
  render();
  openDlg(
    `<h2>${ic('star')} ${t('Favourites imported')}</h2><p>${t('Added')}: <b>${S.favs.length - before}</b> · ${t('already there')}: ${found.length - (S.favs.length - before)} · ${t('not found')}: ${missing.length}</p>${
      missing.length
        ? `<p class="mut">${t('Not found in this playlist')}:</p><div class="catm">${missing
            .slice(0, 200)
            .map(m => `<div class="cm"><span><b>${esc(m)}</b></span></div>`)
            .join('')}</div>`
        : ''
    }<div class="row"><button class="btn p" id="dx">OK</button></div>`
  );
  $('#dx').onclick = () => dlg.close();
}
function favsJson() {
  return JSON.stringify(
    {
      app: 'AntunesPlayer',
      favorites: favLive().map((c, i) => ({
        pos: i + 1,
        name: c.name,
        num: c.num || null,
        stream_id: c.sid != null ? c.sid : undefined,
        group: c.group || '',
        // an Xtream address carries the login: the file only says which server it came from
        ...(c.sid != null ? { server: hostOf(c.url) } : { url: c.url })
      }))
    },
    null,
    2
  );
}
function backupDialog() {
  const dump = () => {
    const o = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith('ap.') && !['ap.pos', 'ap.dur', 'ap.updT'].includes(k)) o[k] = localStorage.getItem(k);
    }
    return JSON.stringify({ app: 'AntunesPlayer', backup: o });
  };
  openDlg(
    `<h2>${ic('stack')} ${t('Backup')}</h2><p class="mut">${t('Copies your playlists (with logins), favourites and settings. Paste it back after reinstalling. Keep it private: it contains your passwords.')}</p><textarea id="bTxt" rows="5"></textarea><div class="row" style="justify-content:space-between"><button class="btn" id="bCopy">${t('Copy backup')}</button><span><button class="btn" id="dx">${t('Cancel')}</button> <button class="btn p" id="bRest">${t('Restore')}</button></span></div>`
  );
  $('#dx').onclick = () => dlg.close();
  $('#bCopy').onclick = async () => {
    const d = dump();
    try {
      await navigator.clipboard.writeText(d);
      toast(t('Copied'));
    } catch (e) {
      $('#bTxt').value = d;
      $('#bTxt').select();
      toast(t('Select and copy the text'));
    }
  };
  $('#bRest').onclick = () => {
    try {
      const o = JSON.parse($('#bTxt').value).backup;
      if (!o) throw 0;
      Object.keys(o).forEach(k => {
        if (k.startsWith('ap.')) localStorage.setItem(k, o[k]);
      });
      toast(t('Restored'));
      setTimeout(() => location.reload(), 600);
    } catch (e) {
      toast(t('This file is not valid JSON'));
    }
  };
}
function favsDialog() {
  openDlg(`<h2>${ic('star')} ${t('Favourites')}</h2><p class="mut">${t('Import a JSON file with channel names (or Xtream stream_id / links). They are added to your favourites in the file order.')}</p>
  <label>${t('JSON file')}</label><input id="fFile" type="file"><label>${t('or paste the JSON')}</label><textarea id="fText" rows="4" placeholder='["RTP 1 HD", "SIC HD", {"name": "TVI"}]'></textarea>
  <div class="row" style="justify-content:space-between"><span><button class="btn" id="fExp">${t('Export')}</button> <button class="btn" id="fCopy">${t('Copy JSON')}</button></span><span><button class="btn" id="dx">${t('Cancel')}</button> <button class="btn p" id="fImp">${t('Import')}</button></span></div>`);
  $('#dx').onclick = () => dlg.close();
  $('#fImp').onclick = async () => {
    const f = $('#fFile').files[0],
      txt = f ? await f.text() : $('#fText').value;
    if (!txt.trim()) {
      toast(t('Fill in the fields'));
      return;
    }
    importFavs(txt);
  };
  $('#fExp').onclick = async () => {
    // the Android app has no browser downloads: it saves the file itself, or copies the text on older versions
    if (NATIVE) {
      try {
        await Capacitor.Plugins.ExtPlayer.saveText({ name: 'awplayer-favoritos.json', text: favsJson() });
        toast(t('Saved in Downloads'));
      } catch (e) {
        $('#fCopy').click();
      }
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([favsJson()], { type: 'application/json' }));
    a.download = 'awplayer-favoritos.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };
  $('#fCopy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(favsJson());
      toast(t('Copied'));
    } catch (e) {
      $('#fText').value = favsJson();
      $('#fText').select();
      toast(t('Select and copy the text'));
    }
  };
}
/* ---------- TV detection: TV browsers by name, Android TV / Google TV by the app (system TV mode) or by having no touch screen ---------- */
function isTvDevice() {
  return (
    !!window.AP_IS_TV ||
    /Tizen|Web0S|webOS|SmartTV|SMART-TV|HbbTV|NetCast|AFT[A-Z]|Android TV|GoogleTV|CrKey|BRAVIA|AndroidTV|PhilipsTV|VIDAA|Hisense/i.test(
      navigator.userAgent
    ) ||
    (NATIVE && (navigator.maxTouchPoints === 0 || matchMedia('(pointer: none)').matches))
  );
}
function liteOn() {
  const m = S.set.lite || 'auto';
  if (m === 'on') return true;
  if (m === 'off') return false;
  return (
    !!S.set.tv || (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency || 8) <= 4
  );
}
function applyLite() {
  const on = liteOn();
  document.documentElement.classList.toggle('lite', on);
  return on;
}
function applyTvMode() {
  if (!S.set.tvMode) S.set.tvMode = 'tv' in S.set && S.set.tv && !isTvDevice() ? 'on' : 'auto';
  const on = S.set.tvMode === 'on' || (S.set.tvMode === 'auto' && isTvDevice());
  S.set.tv = on;
  saveSet();
  document.body.classList.toggle('tv', on);
  if (on) lastInput = 'key';
  applyLite();
  $('#cList small').textContent = on ? t('Press ◀ on the remote') : t('Tap or swipe up');
  if (on && S.view && !fsOn) setTimeout(tvFocus, 50);
}
function bootLast() {
  if (window.AP_AMBIENT) {
    ambientStart();
    return;
  }
  if ((S.set.startup || 'last') !== 'last' || !['home', 'live', ''].includes(location.hash.slice(1))) return;
  const c = S.byKey[LS.get('ap.cur', '')];
  if (!c || c.kind !== 'live' || !S.vis.includes(c)) return;
  const play = () => {
    if (favLive().includes(c)) {
      S.gsel.live = 'fav';
      LS.set('ap.gsel', S.gsel);
    }
    go('live');
    enterFsFor(c);
  };
  if (!dlNative()) return play();
  // without internet, open on the downloads instead of a channel that cannot play
  netCheck().then(ok => (ok ? play() : dlOffline(true).then(went => went || play())));
}
const fold = x =>
  String(x || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase(); // 'Notícias' and 'noticias' match
const LNC = new WeakMap();
const lname = c => {
  let n = LNC.get(c);
  if (n === undefined) {
    n = fold(c.name);
    LNC.set(c, n);
  }
  return n;
}; // folded names cached for fast search
function indexChannels() {
  S.byNum = {};
  S.byKey = {};
  S.channels.forEach(c => {
    S.byKey[c.key] = c;
    if (c.kind === 'live' && c.num && !S.byNum[c.num]) S.byNum[c.num] = c;
  });
}
const favList = () => S.favs.map(k => S.byKey[k]).filter(Boolean);
function baseList() {
  const g = S.group;
  let l;
  if (g.startsWith('u:')) {
    const L = S.lists.find(x => 'u:' + x.id === g);
    l = L ? L.keys.map(k => S.byKey[k]).filter(c => c && S.vis.includes(c)) : [];
  } else if (g === 'fav') l = favList().filter(c => c.kind === kindOf(S.mode));
  else if (g === 'recent') l = S.recent.map(k => S.byKey[k]).filter(c => c && c.kind === 'live');
  else if (g === 'all') l = S.vis.filter(c => c.kind === 'live');
  else if (g.startsWith('v:')) l = S.vis.filter(c => c.kind === 'vod' && (c.group || '—') === g.slice(2));
  else if (g.startsWith('s:')) l = S.vis.filter(c => c.kind === 'series' && (c.group || '—') === g.slice(2));
  else if (g === '_vod' || g === '_vod!') l = S.vis.filter(c => c.kind === 'vod');
  else if (g === '_series' || g === '_series!') l = S.vis.filter(c => c.kind === 'series');
  else l = S.vis.filter(c => c.kind === 'live' && c.group === g.slice(2));
  return l;
}
function shownNum(c) {
  if (c.kind !== 'live') return '';
  if (S.set.numberMode === 'favs' && S.favs.length) {
    const i = favLive().indexOf(c);
    return i < 0 ? '' : i + 1;
  }
  return c.num || '';
}
const gkey = c => c.kind + ':' + (c.group || '—');
const lockedSet = () => new Set(S.set.pin ? S.set.locked || [] : []);
function refreshVis() {
  const H = new Set(S.set.hidden || []),
    L = lockedSet();
  const K = kidsOn();
  S.vis = S.channels.filter(c => {
    const g = gkey(c);
    return !H.has(g) && (S.unlocked || !L.has(g)) && (!K || kidsOk(c));
  });
}
const favLive = () => favList().filter(c => c.kind === 'live');

// ===== src/03-player.js =====
/* ---------- player ---------- */
const v = $('#v');
let hls = null,
  mpg = null,
  osdT,
  numBuf = '',
  numT,
  retried = false,
  rec = null,
  playN = 0; // changes every time the player is stopped or starts something else
function destroyPlayer() {
  playN++;
  if (NV.on) nvStop(); // films and series on Android: the native engine (src/32-native-video.js)
  $$('#v track[data-os]').forEach(x => x.remove());
  if (hls) {
    try {
      hls.destroy();
    } catch (e) {}
    hls = null;
  }
  if (mpg) {
    try {
      mpg.destroy();
    } catch (e) {}
    mpg = null;
  }
  v.removeAttribute('src');
  try {
    v.load();
  } catch (e) {}
}
const spin = on => {
  $('#spin').hidden = !on;
};
/* when a live channel fails, try the same channel elsewhere in the list ("SIC HD" → "SIC FHD"), once per copy */
const ALT_TRIED = new Set();
const altKey = c =>
  chName(c)
    .toLowerCase()
    .replace(/\b(uhd|fhd|hd|sd|4k|hevc|h\.?265|1080p?|720p?|backup|bk|alt|vip|50fps|60fps)\b/g, '')
    .replace(/[^a-z0-9à-ú]+/g, '');
function altFor(c) {
  const k = altKey(c);
  if (!k || k.length < 2) return null;
  return S.channels.find(x => x.kind === 'live' && x.key !== c.key && !ALT_TRIED.has(x.key) && altKey(x) === k) || null;
}
function showMsg(title, text, retry) {
  if (retry && S.cur && S.cur.kind === 'live') {
    ALT_TRIED.add(S.cur.key);
    const a = altFor(S.cur);
    if (a) {
      toast(t('This channel failed. Switching to') + ' ' + chName(a));
      play(a);
      return;
    }
  }
  spin(false);
  const m = $('#msg');
  m.innerHTML = `<b>${esc(title)}</b><p>${text}</p><div>${retry ? `<button class="btn p" id="mRetry">${t('Retry')}</button> ` : ''}<button class="btn" id="mBug">${t('Report a problem')}</button></div>`;
  S.lastErr = (title + ' · ' + String(text).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').slice(0, 280);
  $('#mBug').onclick = () => bugDialog();
  m.hidden = false;
  const b = $('#mRetry');
  if (b) b.onclick = () => play(S.cur, true);
  // On a TV, land the focus on the dialog so the remote can press it right away.
  if (S.set && S.set.tv)
    try {
      (b || $('#mBug')).focus({ preventScroll: true });
    } catch (e) {}
  if (retry && S.cur) {
    const c = S.cur,
      u = c.useTs ? c.url.replace(/\.m3u8(\?.*)?$/, '.ts$1') : c.url;
    probe(u).then(r => {
      if (S.cur !== c || m.hidden) return;
      const p = m.querySelector('p'),
        st = +((r.match(/^probe (\d{3})/) || [])[1] || 0);
      if (!p) return;
      const why = refusalText(st);
      if (why) p.innerHTML = why;
      // a refusal right after a channel change is usually the old connection still counted by the provider: wait and try once more
      if (why && st !== 404 && !c.waitRetry) {
        c.waitRetry = true;
        p.insertAdjacentHTML(
          'beforeend',
          `<br>${LANG === 'pt' ? 'A tentar outra vez daqui a 5 segundos…' : 'Trying again in 5 seconds…'}`
        );
        setTimeout(() => {
          if (S.cur === c && !m.hidden) play(c, true);
        }, 5000);
      }
      S.lastErr = (S.lastErr + ' · ' + r).slice(0, 400); // kept for "Report a problem", not shown
      p.insertAdjacentHTML('beforeend', `<small class="tech"> · ${esc(r)}</small>`);
    });
  }
}
// what a refusal from the provider's server means, in plain words
function refusalText(st) {
  const pt = LANG === 'pt';
  if (st === 404)
    return pt
      ? 'O fornecedor diz que este canal não existe neste momento. Pode estar desligado ou ter mudado de número na lista. Atualiza a lista ou tenta mais tarde.'
      : 'The provider says this channel does not exist right now. It may be off air or have moved in the list. Refresh the list or try later.';
  if ([401, 403, 407, 429, 458, 509].includes(st))
    return pt
      ? `O fornecedor recusou este canal (código ${st}). Normalmente é o limite de aparelhos da conta: fecha a app ou o canal noutro aparelho. Se acontecer em todos os canais, a conta pode ter expirado.`
      : `The provider refused this channel (code ${st}). Usually it is the account's device limit: close the app or channel on another device. If every channel does this, the account may have expired.`;
  return '';
}
async function probe(u) {
  try {
    const ac = new AbortController(),
      tm = setTimeout(() => ac.abort(), 8000),
      r = await fetch(u, { signal: ac.signal, headers: { Range: 'bytes=0-399' } }),
      ct = r.headers.get('content-type') || '';
    let txt = '';
    try {
      const v2 = (await r.body.getReader().read()).value || new Uint8Array();
      txt = new TextDecoder().decode(v2.slice(0, 90)).replace(/[^\x20-\x7e]/g, '·');
    } catch (e) {}
    clearTimeout(tm);
    ac.abort();
    return `probe ${r.status} ${ct} "${txt}"`;
  } catch (e) {
    return 'probe failed: ' + ((e && e.message) || e);
  }
}
function whyHtml(url, viaHelper, detail) {
  const pt = LANG === 'pt',
    mixed = location.protocol === 'https:' && /^http:/i.test(url) && !NATIVE;
  const d = `<small class="tech"> · ${esc((detail ? detail + ' · ' : '') + VER)}</small>`;
  if (mixed)
    return (
      (pt
        ? 'Esta emissão usa <code>http</code> e esta página usa <code>https</code>, por isso o navegador bloqueia. Usa a app Android ou a app para Windows.'
        : 'This stream uses plain <code>http</code> but this page is <code>https</code>, so the browser blocks it. Use the Android or Windows app.') +
      d
    );
  return (
    (pt
      ? 'O canal pode estar em baixo no fornecedor, ou o formato não é suportado.'
      : 'The channel may be down at the provider, or the format is not supported.') + d
  );
}
/* Colours per channel: some TV boxes show certain HD streams with red and blue swapped (red shirts look blue).
   1 = swap red and blue back, 2 = compatible drawing (the video goes through the GPU, which fixes it on some boxes). */
const COLFIX = LS.get('ap.colfix', {});
document.body.insertAdjacentHTML(
  'beforeend',
  '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rbSwap" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 1 0 0 0 1 0 0 0 1 0 0 0 0 0 0 0 1 0"/></filter></svg>'
);
function applyColor(c) {
  const m = (c && COLFIX[c.key]) || 0;
  v.style.filter = m === 1 ? 'url(#rbSwap)' : m === 2 ? 'saturate(1.001)' : '';
}
Object.assign(PT, {
  Colours: 'Cores',
  Normal: 'Normal',
  'Swap red / blue': 'Trocar vermelho / azul',
  Compatible: 'Compatível',
  'Colours wrong? Try the options below (saved for this channel).':
    'Cores estranhas? Experimenta as opções (fica guardado para este canal).'
});
async function play(c, isRetry) {
  if (!c) return;
  // planoOk first: when the plan is already confirmed there is no await, so S.cur is set right away (enterFs needs it)
  if (!isRetry && !planoOk() && !(await planoPode())) {
    planoShow(); // free day over and not paid
    return;
  }
  if (S.cur && S.cur.key !== c.key) {
    if (S.cur.kind !== 'live') savePos(); // keep the exact time of what was playing before switching
    S.last = S.cur.key;
  }
  if (!isRetry) {
    retried = false;
  }
  if (S.cur && S.cur.key !== c.key) LS.set('ap.last', S.cur.key);
  S.cur = c;
  applyColor(c);
  LS.set('ap.cur', c.key);
  S.recent = [c.key].concat(S.recent.filter(k => k !== c.key)).slice(0, 30);
  LS.set('ap.recent', S.recent);
  S.dbg = '';
  stopRec(true);
  destroyPlayer();
  // Stopped (or another channel chosen) while this one was still loading: give up. Without this, leaving full screen
  // for AWFLIX stopped the channel before hls.min.js had loaded, and it then started with nothing left to stop it.
  const my = playN,
    gone = () => my !== playN;
  armStart(c, isRetry);
  $('#screen').classList.toggle('vod', c.kind !== 'live');
  $('#msg').hidden = true;
  spin(true);
  showOsd(c);
  showInfo(c);
  updateFavBtn();
  $$('#list .ch').forEach(r => r.classList.toggle('on', r.dataset.k === c.key));
  const cu = c.useTs ? c.url.replace(/\.m3u8(\?.*)?$/, '.ts$1') : c.url,
    url = c.local ? cu : proxied(cu),
    isHls = /m3u8/i.test(cu),
    isTs = (c.kind === 'live' || c.kind === 'catchup') && !isHls && !/\.(mp4|mkv|webm|avi|mov)(\?|$)/i.test(cu),
    ST = STAB[stabLevel(c)];
  try {
    if (nvFor(c))
      await nvStart(c, cu); // Android films and series: native engine, any sound format (src/32-native-video.js)
    else if (isHls) {
      if (!window.Hls && (NATIVE || !v.canPlayType('application/vnd.apple.mpegurl'))) await loadScript('js/hls.min.js'); // in the app, hls.js + native HTTP is more reliable than the WebView's own HLS
      if (gone()) return;
      if (window.Hls && Hls.isSupported()) {
        hls = new Hls(
          Object.assign(
            {
              lowLatencyMode: false,
              liveSyncDurationCount: ST.sync,
              liveMaxLatencyDurationCount: ST.max,
              maxBufferLength: ST.buf,
              maxMaxBufferLength: ST.mbuf,
              backBufferLength: 20,
              startFragPrefetch: true,
              nudgeMaxRetry: 6,
              fragLoadPolicy: {
                default: {
                  maxTimeToFirstByteMs: 10000,
                  maxLoadTimeMs: 30000,
                  timeoutRetry: { maxNumRetry: 4, retryDelayMs: 0, maxRetryDelayMs: 0 },
                  errorRetry: { maxNumRetry: 6, retryDelayMs: 500, maxRetryDelayMs: 4000, backoff: 'exponential' }
                }
              },
              manifestLoadPolicy: {
                default: {
                  maxTimeToFirstByteMs: 12000,
                  maxLoadTimeMs: 15000,
                  timeoutRetry: { maxNumRetry: 1, retryDelayMs: 0, maxRetryDelayMs: 0 },
                  errorRetry: { maxNumRetry: 0, retryDelayMs: 0, maxRetryDelayMs: 0 }
                }
              },
              playlistLoadPolicy: {
                default: {
                  maxTimeToFirstByteMs: 12000,
                  maxLoadTimeMs: 15000,
                  timeoutRetry: { maxNumRetry: 3, retryDelayMs: 0, maxRetryDelayMs: 0 },
                  errorRetry: { maxNumRetry: 4, retryDelayMs: 1000, maxRetryDelayMs: 8000, backoff: 'exponential' }
                }
              }
            },
            nativeHttp() ? { loader: NativeLoader } : {}
          )
        );
        hls.loadSource(url);
        hls.attachMedia(v);
        hls.on(Hls.Events.ERROR, (_, d) => {
          S.dbg =
            (d.details || '') +
            (d.reason ? ' ' + d.reason : '') +
            (d.error && d.error.message ? ' ' + d.error.message : '');
          if (!d.fatal) return;
          if (d.type === Hls.ErrorTypes.NETWORK_ERROR && !retried && !/manifest/i.test(d.details || '')) {
            retried = true;
            hls.startLoad();
          } else if (d.type === Hls.ErrorTypes.MEDIA_ERROR && !retried) {
            retried = true;
            hls.recoverMediaError();
          } else if (!c.useTs && /\/live\/[^/]+\/[^/]+\/[^/]+\.m3u8/i.test(c.url)) {
            c.useTs = true;
            play(c, true);
          } else
            showMsg(
              t('Could not play this'),
              whyHtml(
                c.url,
                c.url !== url,
                (d.details || '') + (d.response && d.response.code ? ' · HTTP ' + d.response.code : '')
              ),
              true
            );
        });
      } else v.src = url;
    } else if (isTs) {
      if (!window.mpegts) await loadScript('js/mpegts.min.js');
      if (gone()) return;
      if (window.mpegts && mpegts.isSupported()) {
        mpg = mpegts.createPlayer(
          { type: 'mpegts', isLive: c.kind === 'live', url },
          {
            enableWorker: true,
            enableStashBuffer: true,
            stashInitialSize: ST.stash * 1024,
            lazyLoad: false,
            liveBufferLatencyChasing: false,
            liveSync: false,
            headers: uaHdr(),
            autoCleanupSourceBuffer: true,
            autoCleanupMaxBackwardDuration: 60,
            autoCleanupMinBackwardDuration: 30
          }
        );
        mpg.attachMediaElement(v);
        mpg.load();
        mpg.on(mpegts.Events.ERROR, (a, b) => {
          const was = c.useTs;
          c.useTs = false;
          showMsg(t('Could not play this'), whyHtml(c.url, c.url !== url, String(b || a || '')), true);
        });
      } else v.src = url;
    } else v.src = url;
    if (gone()) return;
    await v.play().catch(err => {
      if (!gone() && err && err.name === 'NotAllowedError') {
        v.muted = true;
        $('#cMute').innerHTML = ic('mute');
        v.play().catch(() => {});
        toast(t('Tap for sound'));
      }
    });
    if (gone()) return;
    if (c.kind !== 'live' && c.kind !== 'catchup') autoSubs(c);
    if (c.kind === 'live' && NATIVE && Capacitor.Plugins.ExtPlayer && Capacitor.Plugins.ExtPlayer.share)
      Capacitor.Plugins.ExtPlayer.share({ url: cu, name: c.name || '', ua: uaHdr()['User-Agent'] || '' }).catch(
        () => {}
      ); // TV home screen background
  } catch (e) {
    if (!gone()) showMsg(t('Could not play this'), whyHtml(c.url, false, String((e && e.message) || e)), true);
  }
}
/* Start timeout: a channel that is off air (an event channel before or after the game, a dead stream) often answers
   but never sends a picture, so the spinner turned forever. After 20 s without a first frame, say so and offer the next channel. */
let startT = 0,
  startC = null;
function armStart(c, isRetry) {
  if (isRetry && startT && startC === c) return; // a retry of the same channel keeps the first deadline
  clearTimeout(startT);
  startT = 0;
  startC = c;
  if (!c || c.kind === 'vod' || c.kind === 'series') return;
  startT = setTimeout(() => {
    startT = 0;
    if (S.cur !== c || v.readyState >= 3 || !$('#msg').hidden) return;
    destroyPlayer();
    clearTimeout(stallT);
    stallT = null; // stop the retries, or they would hide the message again
    showMsg(
      t('This channel is not sending video right now'),
      esc(
        t('It may only broadcast during the event, or the server is down. Try again later or watch another channel.')
      ) + (c.kind === 'live' ? `<br><button class="btn" id="mNext">${t('Next channel')}</button>` : ''),
      true
    );
    const nx = $('#mNext');
    if (nx) nx.onclick = () => zap(1);
  }, 20000);
}
Object.assign(PT, {
  'This channel is not sending video right now': 'Este canal não está a emitir agora',
  'It may only broadcast during the event, or the server is down. Try again later or watch another channel.':
    'Pode só emitir durante o evento, ou o servidor está em baixo. Tenta mais tarde ou vê outro canal.',
  'Next channel': 'Canal seguinte'
});
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
v.addEventListener('playing', () => {
  if (S.cur) S.cur.waitRetry = false;
  ALT_TRIED.clear();
  spin(false);
  $('#msg').hidden = true;
  if (v.animate && !RM && v.currentTime < 3)
    v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
});
v.addEventListener('waiting', () => {
  if (S.cur) spin(true);
  armStall();
  if (!waitT0 && v.currentTime > 2) waitT0 = Date.now();
});
/* Live stall watchdog: if a live channel stays frozen, jump to the live edge (HLS) or reconnect (TS) instead of waiting forever. */
let stallT = null,
  stallN = 0,
  waitT0 = 0;
/* Live stability: crowded IPTV servers (big games) deliver late, so the picture stops. Playing a little further behind
   the live edge with a bigger buffer rides over those gaps. "auto" starts normal and, if a channel keeps stopping,
   buffers more; if it still stops, it switches Xtream channels from HLS to the direct TS stream. */
const STAB = {
  normal: { sync: 4, max: 12, buf: 30, mbuf: 60, stash: 512, wd: 6000 },
  stable: { sync: 6, max: 18, buf: 60, mbuf: 120, stash: 2048, wd: 9000 },
  max: { sync: 8, max: 24, buf: 90, mbuf: 180, stash: 4096, wd: 12000 }
};
let stabBoost = { k: '', lvl: '' },
  stallLog = [];
function stabLevel(c) {
  const s = S.set.stab || 'auto';
  if (STAB[s]) return s;
  return c && stabBoost.k === c.key ? stabBoost.lvl : 'normal';
}
function noteStall() {
  const c = S.cur;
  if (!c || c.kind !== 'live' || (S.set.stab || 'auto') !== 'auto') return;
  const now = Date.now();
  stallLog = stallLog.filter(x => x.k === c.key && now - x.t < 180000);
  stallLog.push({ k: c.key, t: now });
  if (stallLog.length < 3) return;
  const lvl = stabLevel(c);
  stallLog = [];
  if (lvl === 'normal') {
    stabBoost = { k: c.key, lvl: 'stable' };
    toast(t('The stream keeps stopping: buffering more'));
    play(c, true);
  } else if (lvl === 'stable') {
    stabBoost = { k: c.key, lvl: 'max' };
    if (c.sid && /\.m3u8(\?|$)/i.test(c.url) && !c.useTs) {
      c.useTs = true;
      toast(t('The stream keeps stopping: trying the direct stream'));
    } else toast(t('The stream keeps stopping: buffering more'));
    play(c, true);
  }
}
const STAB_OPTS = [
  ['auto', 'Automatic'],
  ['normal', 'Normal'],
  ['stable', 'Stable'],
  ['max', 'Maximum']
];
const STAB_NAME = { normal: 'Normal', stable: 'Stable', max: 'Maximum' };
Object.assign(PT, {
  Stable: 'Estável',
  Maximum: 'Máxima',
  Now: 'Agora',
  'Channel keeps stopping? Choose Stable or Maximum.': 'O canal está sempre a parar? Escolha Estável ou Máxima.',
  'Live stream stability': 'Estabilidade do direto',
  'Automatic (recommended)': 'Automática (recomendado)',
  'Normal (less delay)': 'Normal (menos atraso)',
  'Stable (a few seconds more delay)': 'Estável (mais uns segundos de atraso)',
  'Maximum (for very busy servers)': 'Máxima (para servidores muito cheios)',
  'The stream keeps stopping: buffering more': 'O canal está sempre a parar: a guardar mais vídeo de reserva',
  'The stream keeps stopping: trying the direct stream': 'O canal está sempre a parar: a experimentar a ligação direta'
});
function armStall() {
  clearTimeout(stallT);
  stallT = null;
  if (!S.cur || S.cur.kind !== 'live') return;
  const k = S.cur.key,
    t0 = v.currentTime;
  stallT = setTimeout(() => {
    stallT = null;
    if (!S.cur || S.cur.key !== k || v.paused || v.currentTime > t0 + 0.5) return;
    stallN++;
    if (NV.on) nvCmd('reload');
    else if (hls) {
      const edge = hls.liveSyncPosition;
      if (edge && edge > v.currentTime + 1) v.currentTime = edge;
      else {
        hls.stopLoad();
        hls.startLoad();
      }
    } else if (mpg) {
      try {
        mpg.unload();
        mpg.load();
        mpg.play();
      } catch (e) {
        play(S.cur, true);
      }
    } else play(S.cur, true);
    if (stallN < 4) armStall();
  }, STAB[stabLevel(S.cur)].wd);
}
v.addEventListener('playing', () => {
  clearTimeout(startT);
  startT = 0;
  clearTimeout(stallT);
  stallT = null;
  stallN = 0;
  retried = false;
  if (waitT0 && Date.now() - waitT0 > 1500) noteStall();
  waitT0 = 0;
});
v.addEventListener('error', () => {
  if (S.cur && v.getAttribute('src'))
    showMsg(
      t('Could not play this'),
      whyHtml(
        S.cur.url,
        proxied(S.cur.url) !== S.cur.url,
        (v.error ? 'media error ' + v.error.code + (v.error.message ? ' ' + v.error.message : '') : '') +
          (S.dbg ? ' · ' + S.dbg : '')
      ),
      true
    );
});
function showOsd(c) {
  const o = $('#osd');
  if (o && o.animate && !RM)
    o.animate(
      [
        { opacity: 0, transform: 'translateY(-8px)' },
        { opacity: 1, transform: 'none' }
      ],
      { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' }
    );
  const n = shownNum(c);
  $('#osdN').innerHTML = seg(n);
  $('#osdT').textContent = chName(c);
  $('#osdS').textContent = c.group || '';
  liveBar(c);
  if (fsOn) showOv();
}
function liveBar(c) {
  const nn = c.kind === 'live' ? nowNext(c) : null;
  $('#liveBar').hidden = !(nn && nn.now);
  if (nn && nn.now) {
    $('#lbNow').innerHTML = `<b>${hm(nn.now.s)}</b> ${esc(nn.now.t)}`;
    $('#lbPb').style.width =
      Math.max(0, Math.min(100, Math.round(((Date.now() - nn.now.s) / (nn.now.e - nn.now.s)) * 100))) + '%';
    $('#lbNext').innerHTML = nn.next ? `<b>${hm(nn.next.s)}</b> ${esc(nn.next.t)}` : '';
  }
}
function showInfo(c) {
  const box = $('#info');
  if (!box || c.kind !== 'live') return;
  const l = epgFor(c),
    n = Date.now(),
    up = l ? l.filter(p => p.e > n).slice(0, 8) : [],
    past = l && c.arch ? l.filter(p => p.e <= n && canCatch(c, p)).slice(-6) : [];
  box.innerHTML =
    `<div class="ihead"><span class="lgw">${logoHtml(c)}</span><div><b><em>${seg(shownNum(c))}</em> ${esc(chName(c))}</b><small>${esc(c.group || '')}</small></div><button class="ib" id="iList" aria-label="${t('Add to list')}">${ic('stack')}</button><button class="ib" id="iFs" aria-label="${t('Full screen')}">${ic('expand')}</button></div>` +
    (past.length
      ? `<div class="epg past">${past.map(p => `<button data-ps="${p.s}">${ic('archive')}<time>${hm(p.s)}</time><span>${esc(p.t)}</span></button>`).join('')}</div>`
      : '') +
    (up.length
      ? `<div class="epg">${up.map(p => `<div class="${p.s <= n ? 'now' : ''}"><time>${hm(p.s)}</time><span>${esc(p.t)}</span>${p.s <= n ? `<i style="width:${Math.round(((n - p.s) / (p.e - p.s)) * 100)}%"></i>` : ''}</div>`).join('')}</div>`
      : `<p class="mut">${t('No programme guide for this channel')}</p>`);
  $('#iFs').onclick = enterFs;
  $('#iList').onclick = () => addToListDialog(c);
  $$('#info [data-ps]').forEach(
    b =>
      (b.onclick = () => {
        const p = l.find(x => x.s === +b.dataset.ps);
        if (p) playCatch(c, p);
      })
  );
}
function zapList() {
  const m = S.mode;
  S.mode = 'live';
  const g = S.group;
  S.group = S.gsel.live;
  const l = baseList().filter(c => c.kind === 'live');
  S.group = g;
  S.mode = m;
  return l.length ? l : S.channels.filter(c => c.kind === 'live');
}
function zap(dir) {
  const l = zapList();
  if (!l.length) return;
  let i = S.cur ? l.findIndex(c => c.key === S.cur.key) : -1;
  i = i < 0 ? (dir > 0 ? 0 : l.length - 1) : (i + dir + l.length) % l.length;
  play(l[i]);
  const r = $(`#list .ch[data-k="${l[i].key}"]`);
  if (r) r.scrollIntoView({ block: 'nearest' });
}
function byNumber(n) {
  if (S.set.numberMode === 'favs' && favLive().length) return favLive()[n - 1];
  return S.byNum[n];
}
function numKey(d) {
  numBuf = (numBuf + d).slice(0, 4);
  const n = $('#num');
  n.hidden = false;
  const c = byNumber(+numBuf);
  n.innerHTML = `${seg(numBuf.padStart(3, ' ').replace(/ /g, '-'))}<small>${c ? esc(c.name) : t('No channel')}</small>`;
  clearTimeout(numT);
  numT = setTimeout(commitNum, 1500);
}
function commitNum() {
  clearTimeout(numT);
  const n = +numBuf;
  numBuf = '';
  $('#num').hidden = true;
  if (!n && n !== 0) return;
  const c = byNumber(n);
  if (!c) {
    toast(t('No channel') + ' ' + n);
    return;
  }
  if (fsOn || (S.view === 'browse' && S.mode === 'live')) play(c);
  else enterFsFor(c);
}
function lastChannel() {
  const k = LS.get('ap.last', ''),
    c = S.byKey[S.last || k];
  if (c && (!S.cur || c.key !== S.cur.key)) play(c);
  else toast(t('Last channel') + ' —');
}

/* ---------- recording (browser capture; works only when the stream allows it) ---------- */
function stopRec(silent) {
  if (!rec) return;
  const r = rec;
  rec = null;
  try {
    r.mr.stop();
  } catch (e) {}
  $('#cRec').classList.remove('rec');
  if (silent) r.silent = true;
}
function toggleRec() {
  if (rec) {
    stopRec();
    return;
  }
  if (NV.on) {
    toast(t('Not available with this video'));
    return;
  }
  try {
    const st = (v.captureStream || v.mozCaptureStream).call(v),
      types = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'],
      mt = types.find(x => window.MediaRecorder && MediaRecorder.isTypeSupported(x));
    if (!mt) throw new Error('no recorder');
    const mr = new MediaRecorder(st, { mimeType: mt }),
      chunks = [],
      name = (S.cur ? S.cur.name : 'recording').replace(/[^\w-]+/g, '_');
    mr.ondataavailable = e => {
      if (e.data.size) chunks.push(e.data);
    };
    mr.onstop = () => {
      if (!chunks.length) return;
      const b = new Blob(chunks, { type: 'video/webm' }),
        a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = `${name}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 8000);
      toast(t('Recording saved'));
    };
    mr.start(1000);
    rec = { mr };
    $('#cRec').classList.add('rec');
    toast(t('Recording…'));
  } catch (e) {
    toast(t('Recording is not possible for this stream'));
  }
}

// ===== src/04-dialogs.js =====
/* ---------- dialogs ---------- */
const dlg = $('#dlg');
function openDlg(html, cls) {
  dlg.className = cls || '';
  dlg.innerHTML = html;
  if (!dlg.open) dlg.showModal();
}
function addDemo() {
  const demo = `#EXTM3U\n#EXTINF:-1 tvg-chno="1" group-title="Demo",Big Buck Bunny\nhttps://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8\n#EXTINF:-1 tvg-chno="2" group-title="Demo",Apple test stream\nhttps://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8\n#EXTINF:-1 tvg-chno="3" group-title="Demo",Sintel\nhttps://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8\n#EXTINF:-1 tvg-chno="4" group-title="Demo",Tears of Steel\nhttps://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8\n#EXTINF:-1 tvg-chno="5" group-title="Demo",Akamai live test\nhttps://cph-p2p-msl.akamaized.net/hls/live/2000341/test/master.m3u8\n#EXTINF:-1 group-title="Movies",Big Buck Bunny (mp4)\nhttps://media.w3.org/2010/05/bunny/trailer.mp4\n#EXTINF:-1 group-title="Movies",Sintel (mp4)\nhttps://media.w3.org/2010/05/sintel/trailer.mp4\n`;
  addSource({ name: 'Demo channels', type: 'm3u', text: demo });
}
async function addSource(src) {
  src.id = 's' + Date.now().toString(36);
  S.sources.push(src);
  LS.set('ap.sources', S.sources);
  if (dlg.open) dlg.close();
  go('home');
  await selectSource(src.id, true);
  toast(t('Playlist added'));
  const s = S.sources.find(x => x.id === src.id);
  if (s && s.text != null) {
    /* keep pasted text so it can be refreshed offline */
  }
}
/* ---------- guided "add your channels": hints under each field, paste the provider's message, test before saving ---------- */
Object.assign(PT, {
  "Paste your provider's message": 'Colar a mensagem do fornecedor',
  'Paste here the email or WhatsApp message with your details. AWplayer finds the server, the username and the password.':
    'Cola aqui o email ou a mensagem de WhatsApp com os teus dados. O AWplayer encontra o servidor, o utilizador e a palavra-passe.',
  'Read the message': 'Ler a mensagem',
  'Details found. Check them and tap Add.': 'Dados encontrados. Confirma e toca em Adicionar.',
  'No login or link found in that message. Fill in the fields by hand.':
    'Não encontrei login nem link nessa mensagem. Preenche os campos à mão.',
  'Any name, so you know which list this is.': 'Um nome à tua escolha, para saberes que lista é.',
  'The address your provider gave you, with http:// and the port, e.g. http://example.com:8080':
    'O endereço que o fornecedor te deu, com http:// e a porta, por exemplo http://exemplo.com:8080',
  'Exactly as in the message: capitals and small letters count.':
    'Exatamente como vem na mensagem: maiúsculas e minúsculas contam.',
  'The link usually ends in .m3u, .m3u8 or has get.php in it.':
    'O link costuma acabar em .m3u ou .m3u8, ou ter get.php no meio.',
  "Leave empty if you don't have one: the guide usually comes with the login.":
    'Deixa vazio se não tiveres: o guia costuma vir com o login.',
  'Checking your details…': 'A verificar os teus dados…',
  'The username or password is wrong. Check them in the message from your provider.':
    'O utilizador ou a palavra-passe estão errados. Confirma na mensagem do fornecedor.',
  'This account has expired or is blocked. Talk to your provider.':
    'Esta conta expirou ou está bloqueada. Fala com o fornecedor.',
  "The server isn't answering. Check the address and the port, or try again later.":
    'O servidor não responde. Confirma o endereço e a porta, ou tenta mais tarde.',
  "That link doesn't open a channel list. Check that you copied the whole link.":
    'Esse link não abre uma lista de canais. Confirma que copiaste o link inteiro.',
  'Add anyway': 'Adicionar mesmo assim'
});
// finds a login or a playlist link in a message pasted from the provider
function parseProviderMsg(txt) {
  const s = String(txt || '').replace(/\r/g, '');
  const urls = (s.match(/https?:\/\/[^\s<>"']+/gi) || []).map(u => u.replace(/[),.;]+$/, ''));
  for (const u of urls) {
    try {
      const x = new URL(u),
        us = x.searchParams.get('username'),
        pw = x.searchParams.get('password');
      if (us && pw) return { type: 'xt', server: x.origin, user: us, pass: pw };
    } catch (e) {}
  }
  const val = re => {
    const m = s.match(re);
    return m ? m[1].trim() : '';
  };
  const user = val(/(?:user(?:name)?|utilizador|usu[aá]rio|login)\s*[:=]\s*([^\s|,;]+)/i),
    pass = val(/(?:pass(?:word)?|senha|palavra[- ]passe|pwd)\s*[:=]\s*([^\s|,;]+)/i);
  let server = val(
    /(?:server|servidor|host|url|portal|dns)\s*[:=]\s*(https?:\/\/[^\s|,;]+|[a-z0-9.-]+\.[a-z]{2,}(?::\d+)?)/i
  );
  if (!server && user) server = (urls.find(u => !/\.m3u8?(\?|$)/i.test(u)) || '').replace(/\/+$/, '');
  if (server && !/^https?:\/\//i.test(server)) server = 'http://' + server;
  if (server && user) {
    try {
      server = new URL(server).origin;
    } catch (e) {}
    return { type: 'xt', server, user, pass };
  }
  const pl = urls.find(u => /\.m3u8?(\?|$)|get\.php|playlist/i.test(u));
  return pl ? { type: 'url', url: pl } : null;
}
// tries the details before saving, so a typo gets a clear message instead of an empty list
async function testSource(src) {
  try {
    if (src.type === 'xtream') {
      const base = src.server.replace(/\/+$/, '');
      const d = await fetchJson(
        `${base}/player_api.php?username=${encodeURIComponent(src.user)}&password=${encodeURIComponent(src.pass)}`
      );
      const u = d && d.user_info;
      if (!u || +u.auth === 0)
        return t('The username or password is wrong. Check them in the message from your provider.');
      if (u.status && !/^active$/i.test(u.status))
        return t('This account has expired or is blocked. Talk to your provider.');
      return '';
    }
    const txt = await fetchText(src.url, true);
    return /#EXTM3U|#EXTINF/i.test(txt.slice(0, 20000))
      ? ''
      : t("That link doesn't open a channel list. Check that you copied the whole link.");
  } catch (e) {
    if (/HTTP (401|403)/.test(e.message))
      return t('The username or password is wrong. Check them in the message from your provider.');
    return t("The server isn't answering. Check the address and the port, or try again later.");
  }
}
function addDialog(tab0, pre) {
  let tab = tab0 || 'url';
  const hint = k => `<small class="mut fhint">${t(k)}</small>`;
  const draw = (fill, note) => {
    openDlg(
      `<h2>${t('Add playlist')}</h2><button class="btn pastebtn" id="aPaste">${ic('plus')} ${t("Paste your provider's message")}</button><div id="pBox" hidden><p class="mut">${t('Paste here the email or WhatsApp message with your details. AWplayer finds the server, the username and the password.')}</p><textarea id="pText" rows="4"></textarea><div class="row" style="justify-content:flex-start"><button class="btn p" id="pRead">${t('Read the message')}</button></div></div>${note ? `<p class="fnote ${note[0]}">${esc(note[1])}</p>` : ''}<div class="tabs"><button data-t="url" class="${tab === 'url' ? 'on' : ''}">${t('Playlist link (M3U / M3U8)').split(' (')[0]}</button><button data-t="text" class="${tab === 'text' ? 'on' : ''}">${t('Paste or upload')}</button><button data-t="xt" class="${tab === 'xt' ? 'on' : ''}">${t('Xtream login')}</button></div>
    <label>${t('Name')}</label><input id="aName" placeholder="My TV">${hint('Any name, so you know which list this is.')}` +
        (tab === 'url'
          ? `<label>${t('Playlist link (M3U / M3U8)')}</label><input id="aUrl" type="url" placeholder="https://…/playlist.m3u8">${hint('The link usually ends in .m3u, .m3u8 or has get.php in it.')}`
          : tab === 'text'
            ? `<label>${t('Playlist text')}</label><textarea id="aText" rows="5" placeholder="#EXTM3U …"></textarea><label>${t('or choose a file')}</label><input id="aFile" type="file" accept=".m3u,.m3u8,.txt,audio/x-mpegurl,application/vnd.apple.mpegurl">`
            : `<label>${t('Server (with http/https)')}</label><input id="xS" placeholder="http://server:8080">${hint('The address your provider gave you, with http:// and the port, e.g. http://example.com:8080')}<label>${t('Username')}</label><input id="xU" autocomplete="off">${hint('Exactly as in the message: capitals and small letters count.')}<label>${t('Password')}</label><input id="xP" type="password" autocomplete="off">`) +
        `<label>${t('TV guide link (XMLTV, optional)')}</label><input id="aEpg" type="url" placeholder="https://…/guide.xml">${hint("Leave empty if you don't have one: the guide usually comes with the login.")}${NATIVE ? `<label>${t('User-Agent (optional, some providers need it)')}</label><input id="aUA" placeholder="VLC/3.0.20 LibVLC/3.0.20" autocomplete="off">` : ''}<div class="row"><button class="btn" id="aCancel">${t('Cancel')}</button><button class="btn p" id="aOk">${t('Add')}</button></div>`
    );
    if (fill) {
      if (fill.type === 'xt' && $('#xS')) {
        $('#xS').value = fill.server || '';
        $('#xU').value = fill.user || '';
        $('#xP').value = fill.pass || '';
      }
      if (fill.type === 'url' && $('#aUrl')) $('#aUrl').value = fill.url || '';
    }
    $$('.tabs button', dlg).forEach(
      b =>
        (b.onclick = () => {
          tab = b.dataset.t;
          draw();
        })
    );
    $('#aPaste').onclick = () => {
      $('#pBox').hidden = !$('#pBox').hidden;
      if (!$('#pBox').hidden) $('#pText').focus();
    };
    $('#pRead').onclick = () => {
      const r = parseProviderMsg($('#pText').value);
      if (!r) {
        draw(null, ['bad', t('No login or link found in that message. Fill in the fields by hand.')]);
        return;
      }
      tab = r.type;
      draw(r, ['ok', t('Details found. Check them and tap Add.')]);
    };
    $('#aCancel').onclick = () => dlg.close();
    let forced = false;
    $('#aOk').onclick = async () => {
      const name = ($('#aName').value || '').trim() || 'My TV',
        epg = ($('#aEpg').value || '').trim(),
        ua = $('#aUA') ? $('#aUA').value.trim() : '';
      let src;
      if (tab === 'url') {
        const u = ($('#aUrl').value || '').trim();
        if (!/^https?:\/\//i.test(u)) {
          toast(t('Fill in the fields'));
          return;
        }
        src = { name, type: 'm3u', url: u, epg, ua };
      } else if (tab === 'text') {
        let txt = $('#aText').value,
          f = $('#aFile').files[0];
        if (f) txt = await f.text();
        if (!txt || !/#EXTINF/i.test(txt)) {
          toast(t('Fill in the fields'));
          return;
        }
        addSource({ name, type: 'm3u', text: txt, epg, ua });
        return;
      } else {
        let server = $('#xS').value.trim();
        const user = $('#xU').value.trim(),
          pass = $('#xP').value;
        if (server && !/^https?:\/\//i.test(server)) server = 'http://' + server;
        if (!/^https?:\/\/\S+/i.test(server) || !user) {
          toast(t('Fill in the fields'));
          return;
        }
        src = { name, type: 'xtream', server, user, pass, epg, ua };
      }
      if (!forced) {
        const ok = $('#aOk');
        ok.disabled = true;
        ok.textContent = t('Checking your details…');
        const err = await testSource(src);
        if (!dlg.open) return;
        ok.disabled = false;
        if (err) {
          let n = $('.fnote', dlg);
          if (!n) {
            n = document.createElement('p');
            $('.tabs', dlg).before(n);
          }
          n.className = 'fnote bad';
          n.textContent = err;
          ok.textContent = t('Add anyway');
          forced = true;
          n.scrollIntoView({ block: 'nearest' });
          return;
        }
      }
      addSource(src);
    };
  };
  draw(pre, pre ? ['ok', t('Details found. Check them and tap Add.')] : null);
}
/* settings split into tabs (built from the same controls, so every option keeps working) */
Object.assign(PT, {
  'Light mode (smoother on weak TVs)': 'Modo leve (mais fluido em TVs fracas)',
  on: 'ligado',
  off: 'desligado',
  General: 'Geral',
  Look: 'Aspeto',
  Player: 'Leitor',
  About: 'Sobre'
});
const SET_TABS = [
  ['general', 'General', 'home'],
  ['lists', 'Playlists', 'stack'],
  ['player', 'Player', 'play'],
  ['look', 'Look', 'sun'],
  ['parental', 'Parental', 'lock'],
  ['about', 'Help', 'info']
];
Object.assign(PT, {
  Help: 'Ajuda',
  Account: 'Conta',
  'Start and language': 'Arranque e idioma',
  'This device': 'Este aparelho',
  'My playlists': 'As minhas listas',
  'Updates and guide': 'Atualização e guia',
  'Favourites and backup': 'Favoritos e cópia de segurança',
  Subtitles: 'Legendas',
  Menus: 'Menus',
  'Help and app': 'Ajuda e app'
});
// what each tab holds, in order: [tab, heading, controls]
const SET_GROUPS = [
  ['general', 'Account', ['sAcc']],
  ['general', 'Start and language', ['sStart', 'sLang']],
  ['general', 'This device', ['sTv', 'sLite']],
  ['lists', 'My playlists', ['playlists']],
  ['lists', 'Updates and guide', ['sAuto', 'sOff']],
  ['lists', 'Favourites and backup', ['sFavs', 'sBak']],
  ['player', 'Live TV', ['sStab', 'sPan']],
  ['player', 'Subtitles', ['sSub', 'sSA', 'subLangs', 'sOK']],
  ['look', 'Menus', ['sStyle', 'sTheme', 'sBg', 'sFxLook']],
  ['look', 'Colours', ['cAcc', 'cFx', 'sDig', 'cRst']],
  ['parental', 'Parental control', ['sPin', 'sCats']],
  ['about', 'Help and app', ['sTour', 'sUpd', 'sBug', 'sStats']],
  ['about', 'Keyboard & remote', ['sNum', 'keys']]
];
const SET_KEYS = SET_GROUPS.flatMap(g => g[2]);
function setKeyOf(n) {
  if (n.classList.contains('keys')) return 'keys';
  if (n.matches('[data-sl2]') || $('[data-sl2]', n)) return 'subLangs';
  if ($('[data-r]', n)) return 'playlists';
  return [n.id, ...$$('[id]', n).map(x => x.id)].find(id => SET_KEYS.includes(id)) || null;
}
function tabifySettings() {
  const kids = [...dlg.children],
    title = kids.shift(),
    last = kids.pop(),
    units = {},
    panes = {},
    nav = document.createElement('div');
  nav.className = 'stabs';
  nav.setAttribute('role', 'tablist');
  SET_TABS.forEach(([k, l, i]) => {
    const p = document.createElement('div');
    p.className = 'spane';
    p.dataset.pane = k;
    panes[k] = p;
    nav.insertAdjacentHTML('beforeend', `<button data-st="${k}" role="tab">${ic(i)}<span>${t(l)}</span></button>`);
  });
  const add = (k, ...n) => (units[k] = units[k] || []).push(...n);
  // these buttons share a row with others: each one goes to its own place
  ['sTour', 'sUpd', 'sFavs', 'sBak', 'sCats'].forEach(id => {
    const b = $('#' + id, dlg);
    if (b) {
      b.remove();
      add(id, b);
    }
  });
  let labels = [],
    prev = null;
  kids.forEach(n => {
    if (n.tagName === 'H2') {
      prev = n.textContent.trim() === t('Playlists') ? 'playlists' : null;
      return;
    }
    if (n.tagName === 'LABEL') {
      labels.push(n);
      return;
    }
    if (n.classList.contains('row') && !n.children.length) return;
    prev = setKeyOf(n) || prev || 'other';
    add(prev, ...labels, n);
    labels = [];
  });
  SET_GROUPS.forEach(([tab, head, keys]) => {
    const found = keys.filter(k => units[k]);
    if (!found.length) return;
    const g = document.createElement('section');
    g.className = 'sgrp';
    g.innerHTML = `<h3>${t(head)}</h3>`;
    found.forEach(k => {
      g.append(...units[k]);
      delete units[k];
    });
    panes[tab].appendChild(g);
  });
  Object.values(units).forEach(n => panes.about.append(...n)); // nothing gets lost
  dlg.innerHTML = '';
  dlg.appendChild(title);
  dlg.appendChild(nav);
  const body = document.createElement('div');
  body.className = 'sbody';
  Object.values(panes).forEach(p => {
    if (p.children.length) body.appendChild(p);
    else $(`[data-st="${p.dataset.pane}"]`, nav).remove();
  });
  dlg.appendChild(body);
  if (last) dlg.appendChild(last);
  dlg.classList.add('settings');
  const show = k => {
    $$('.spane', dlg).forEach(p => (p.hidden = p.dataset.pane !== k));
    $$('[data-st]', nav).forEach(b => b.classList.toggle('on', b.dataset.st === k));
    const on = $('.on', nav); // keep the open tab fully in view
    if (on) nav.scrollLeft = on.offsetLeft - nav.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2;
    S.setTab = k;
    body.scrollTop = 0;
  };
  $$('[data-st]', nav).forEach(b => (b.onclick = () => show(b.dataset.st)));
  show(S.setTab && panes[S.setTab] && panes[S.setTab].children.length ? S.setTab : 'general');
}
function settingsDialog() {
  const s = S.set;
  openDlg(`<h2>${ic('gear')} ${t('Settings')}</h2><button class="btn" id="sAcc" style="width:100%;justify-content:flex-start;margin-bottom:6px">${ic('user')} ${t('Google account')}${C.user ? ' · ' + esc(C.user.email || '') : ''}</button><button class="btn" id="sBug" style="width:100%;justify-content:flex-start;margin-bottom:6px">${ic('info')} ${t('Report a problem')}</button><button class="btn" id="sStats" style="width:100%;justify-content:flex-start;margin-bottom:6px">${ic('chart')} ${t('Statistics')}</button><label>${t('Style')}</label><select id="sStyle"><option value="glass" ${s.style === 'glass' ? 'selected' : ''}>${t('Glass')}</option><option value="circuit" ${(s.style || 'circuit') === 'circuit' ? 'selected' : ''}>${t('Circuit (electronic)')}</option><option value="soft" ${s.style === 'soft' ? 'selected' : ''}>${t('Soft')}</option></select><label>${t('Theme')}</label><select id="sTheme">${THEMES.map(x => `<option value="${x[0]}" ${s.theme === x[0] ? 'selected' : ''}>${t(x[1])}</option>`).join('')}</select>
  <label>${t('When the app opens')}</label><select id="sStart"><option value="last" ${(s.startup || 'last') === 'last' ? 'selected' : ''}>${t('Last channel in full screen (favourites)')}</option><option value="home" ${s.startup === 'home' ? 'selected' : ''}>${t('Home screen')}</option></select><label>${t('Number keys jump to')}</label><select id="sNum"><option value="chno" ${s.numberMode === 'chno' ? 'selected' : ''}>${t('Channel numbers from the playlist')}</option><option value="favs" ${s.numberMode === 'favs' ? 'selected' : ''}>${t('My favourites, in order')}</option></select>
  <label>${t('TV mode (remote, bigger text)')}</label><select id="sTv"><option value="auto" ${(s.tvMode || 'auto') === 'auto' ? 'selected' : ''}>${t('Automatic')} · ${isTvDevice() ? t('TV detected') : t('no TV detected')}</option><option value="on" ${s.tvMode === 'on' ? 'selected' : ''}>${t('Always on')}</option><option value="off" ${s.tvMode === 'off' ? 'selected' : ''}>${t('Turned off')}</option></select>
  <label>${t('AWFLIX look')}</label><select id="sFxLook"><option value="new" ${s.fxLook !== 'classic' ? 'selected' : ''}>${t('New (smooth animations)')}</option><option value="classic" ${s.fxLook === 'classic' ? 'selected' : ''}>${t('Classic')}</option></select>
  <label>${t('Light mode (smoother on weak TVs)')}</label><select id="sLite"><option value="auto" ${(s.lite || 'auto') === 'auto' ? 'selected' : ''}>${t('Automatic')} · ${liteOn() ? t('on') : t('off')}</option><option value="on" ${s.lite === 'on' ? 'selected' : ''}>${t('Always on')}</option><option value="off" ${s.lite === 'off' ? 'selected' : ''}>${t('Turned off')}</option></select>
  <h2 style="margin-top:18px">${ic('cc')} ${t('Online subtitles')}</h2><label>${t('Subtitle languages (in order)')}</label><div class="row" style="justify-content:flex-start;gap:8px">${[0, 1, 2].map(i => `<select data-sl2="${i}" style="flex:1;min-width:120px"><option value="">—</option>${SUBL.map(x => `<option value="${x[0]}" ${subLangs()[i] === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select>`).join('')}</div><label>${t('Turn on subtitles automatically')}</label><select id="sSA"><option value="1" ${s.subAuto !== false ? 'selected' : ''}>${t('Yes')}</option><option value="0" ${s.subAuto === false ? 'selected' : ''}>${t('No')}</option></select><label>${t('Sound of films and series')}</label><select id="sAud">${[
    ['orig', 'Original (English or Portuguese first)'],
    ['dub', 'Dubbed in my language'],
    ['file', 'As the device decides']
  ]
    .map(x => `<option value="${x[0]}" ${(s.audio || 'orig') === x[0] ? 'selected' : ''}>${t(x[1])}</option>`)
    .join(
      ''
    )}</select><p class="fnote">${t('Kids profiles always start with the dubbed version.')}</p><details class="sadv"><summary>${t('Advanced: your own OpenSubtitles account')}</summary><label>${t('OpenSubtitles API key')}</label><input id="sOK" value="${esc(s.osKey || '')}" autocomplete="off" placeholder="${t('Built in (optional: your own key)')}"><label>${t('OpenSubtitles account (optional: 20 a day instead of 5)')}</label><div class="row" style="justify-content:flex-start;gap:8px"><input id="sOU" placeholder="${t('Username')}" value="${esc((LS.get('ap.osu', null) || {}).u || '')}" autocomplete="off" style="flex:1"><input id="sOP" type="password" placeholder="${t('Password')}" value="${esc((LS.get('ap.osu', null) || {}).p || '')}" autocomplete="off" style="flex:1"></div></details>
  <h2 style="margin-top:18px">${t('Colours')}</h2><label>${t('App colour (Live TV, menus, effects)')}</label>${colorPicker('cAcc', s.accent, getComputedStyle(document.documentElement).getPropertyValue('--acc').trim())}<label>${t('AWFLIX colour')}</label>${colorPicker('cFx', s.fxColor, '#e50914')}<label>${t('Numbers (clock and channels)')}</label><select id="sDig"><option value="" ${!s.digits ? 'selected' : ''}>${t('Theme default')}</option><option value="accent" ${s.digits === 'accent' ? 'selected' : ''}>${t('Same as the app colour')}</option></select><label>${t('Background')}</label><select id="sBg">${[
    ['circuit', 'Circuit lines'],
    ['plain', 'Plain'],
    ['black', 'Black']
  ]
    .map(x => `<option value="${x[0]}" ${(s.bgStyle || 'circuit') === x[0] ? 'selected' : ''}>${t(x[1])}</option>`)
    .join(
      ''
    )}</select><div class="row" style="justify-content:flex-start"><button class="btn" id="cRst">${t('Reset colours')}</button></div>
  <label>${t('Channel list over the video')}</label><select id="sPan"><option value="clear" ${s.panelBg !== 'dim' ? 'selected' : ''}>${t('See-through')}</option><option value="dim" ${s.panelBg === 'dim' ? 'selected' : ''}>${t('Dark')}</option></select>
  <label>${t('Guide time offset (hours)')}</label><select id="sOff">${[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(h => `<option value="${h}" ${(+s.epgOff || 0) === h ? 'selected' : ''}>${h > 0 ? '+' + h : h}</option>`).join('')}</select><label>${t('Live stream stability')}</label><select id="sStab">${[
    ['auto', 'Automatic (recommended)'],
    ['normal', 'Normal (less delay)'],
    ['stable', 'Stable (a few seconds more delay)'],
    ['max', 'Maximum (for very busy servers)']
  ]
    .map(x => `<option value="${x[0]}" ${(s.stab || 'auto') === x[0] ? 'selected' : ''}>${t(x[1])}</option>`)
    .join(
      ''
    )}</select><label>${t('Subtitle size')}</label><select id="sSub">${[80, 100, 130, 160, 200].map(z => `<option value="${z}" ${(+s.subSize || 100) === z ? 'selected' : ''}>${z}%</option>`).join('')}</select><label>${t('Update playlists automatically (daily)')}</label><select id="sAuto"><option value="1" ${s.autoRefresh !== false ? 'selected' : ''}>${t('Yes')}</option><option value="0" ${s.autoRefresh === false ? 'selected' : ''}>${t('No')}</option></select>
  <label>${t('Language')}</label><select id="sLang"><option value="en" ${LANG === 'en' ? 'selected' : ''}>English</option><option value="pt" ${LANG === 'pt' ? 'selected' : ''}>Português</option></select>
  <h2 style="margin-top:18px">${ic('lock')} ${t('Parental control')}</h2><label>${t('PIN (4 digits, empty = off)')}</label><input id="sPin" type="password" inputmode="numeric" maxlength="8" value="${esc(s.pin || '')}" autocomplete="off"><div class="row" style="justify-content:flex-start"><button class="btn" id="sCats">${t('Manage categories')}</button><button class="btn" id="sBak">${ic('stack')} ${t('Backup')}</button><button class="btn" id="sFavs">${ic('star')} ${t('Import / export favourites')}</button></div>
  <h2 style="margin-top:18px">${t('Playlists')}</h2>${S.sources.map(x => `<div style="display:flex;gap:6px;align-items:center;margin:6px 0"><b style="flex:1">${esc(x.name)}</b><button class="btn" data-r="${x.id}">${t('Refresh')}</button><button class="btn" data-d="${x.id}">${t('Delete')}</button></div>`).join('') || '<p class="mut">—</p>'}
  <h2 style="margin-top:18px">${t('Keyboard & remote')}</h2><div class="keys"><kbd>0–9</kbd><span>${t('jump to that channel')}</span><kbd>↑ ↓ / CH±</kbd><span>${t('next / previous channel')}</span><kbd>Enter</kbd><span>${t('channel list')}</span><kbd>F</kbd><span>${t('favourite on/off')}</span><kbd>L</kbd><span>${t('last channel')}</span><kbd>M</kbd><span>${t('mute')}</span><kbd>R</kbd><span>${t('record (needs a browser that allows it)')}</span><kbd>Z</kbd><span>${t('full screen')}</span></div>
  <div class="row" style="justify-content:space-between"><button class="btn" id="sUpd">${ic('refresh')} ${t('Check for updates')}${NATIVE ? ' · build ' + (BUILD || '—') : ''}</button><button class="btn" id="sTour">${ic('info')} ${t('Show the tutorial')}</button><button class="btn p" id="sOk">${t('Close')}</button></div>`);
  tabifySettings();
  $('#sTour').onclick = () => {
    dlg.close();
    LS.set('ap.tour', 0);
    go('home');
    setTimeout(() => tourStart(S.sources.length ? 'home' : 'welcome', true), 300);
  };
  const chg = () => {
    s.startup = $('#sStart').value;
    s.style = $('#sStyle').value;
    s.theme = $('#sTheme').value;
    s.numberMode = $('#sNum').value;
    s.tvMode = $('#sTv').value;
    applyTvMode();
    saveSet();
    applyLook();
    render();
  };
  $$('#sStart,#sStyle,#sTheme,#sNum,#sTv', dlg).forEach(e => (e.onchange = chg));
  $('#sLite').onchange = e => {
    s.lite = e.target.value;
    saveSet();
    applyLite();
  };
  $('#sFxLook').onchange = e => {
    s.fxLook = e.target.value;
    saveSet();
    fxLookApply();
    if (S.view === 'flix') renderFlix();
  };
  $$('[data-sl2]', dlg).forEach(
    x =>
      (x.onchange = () => {
        s.subLangs = [
          ...new Set(
            $$('[data-sl2]', dlg)
              .map(y => y.value)
              .filter(Boolean)
          )
        ].join(',');
        saveSet();
        S.subList = null;
      })
  );
  $('#sAud').onchange = e => {
    s.audio = e.target.value;
    saveSet();
  };
  $('#sSA').onchange = e => {
    s.subAuto = e.target.value === '1';
    saveSet();
  };
  $('#sOK').onchange = e => {
    s.osKey = e.target.value.trim();
    saveSet();
  };
  $$('#sOU,#sOP', dlg).forEach(
    x =>
      (x.onchange = () => {
        LS.set('ap.osu', { u: $('#sOU').value.trim(), p: $('#sOP').value });
        LS.set('ap.ost', null);
      })
  );
  wireColorPicker('cAcc', c => {
    s.accent = c;
    saveSet();
    applyLook();
  });
  wireColorPicker('cFx', c => {
    s.fxColor = c;
    saveSet();
    applyLook();
  });
  $('#sDig').onchange = e => {
    s.digits = e.target.value;
    saveSet();
    applyLook();
  };
  $('#sBg').onchange = e => {
    s.bgStyle = e.target.value;
    saveSet();
    applyLook();
  };
  $('#cRst').onclick = () => {
    delete s.accent;
    delete s.fxColor;
    delete s.digits;
    delete s.bgStyle;
    saveSet();
    applyLook();
    settingsDialog();
  };
  $('#sPan').onchange = e => {
    s.panelBg = e.target.value;
    saveSet();
    applyLook();
  };
  $('#sStab').onchange = e => {
    s.stab = e.target.value;
    saveSet();
    stabBoost = { k: '', lvl: '' };
    if (S.cur && S.cur.kind === 'live') play(S.cur, true);
  };
  $('#sSub').onchange = e => {
    s.subSize = +e.target.value;
    saveSet();
    applySubs();
  };
  $('#sAuto').onchange = e => {
    s.autoRefresh = e.target.value === '1';
    saveSet();
  };
  $('#sOff').onchange = async e => {
    s.epgOff = +e.target.value;
    saveSet();
    const c = await idbGet('epg:' + S.srcId);
    if (c) {
      S.epg = shiftEpg(c.data);
      render();
      if (S.cur) showInfo(S.cur);
    }
  };
  $('#sLang').onchange = e => {
    LS.set('ap.lang', e.target.value);
    location.reload();
  };
  $$('[data-r]', dlg).forEach(
    b =>
      (b.onclick = () => {
        dlg.close();
        selectSource(b.dataset.r, true);
      })
  );
  $$('[data-d]', dlg).forEach(
    b =>
      (b.onclick = () => {
        const id = b.dataset.d;
        S.sources = S.sources.filter(x => x.id !== id);
        LS.set('ap.sources', S.sources);
        idbDel('ch:' + id);
        idbDel('epg:' + id);
        dlg.close();
        selectSource(S.sources[0] && S.sources[0].id);
      })
  );
  $('#sOk').onclick = () => dlg.close();
  $('#sAcc').onclick = accountDialog;
  $('#sBug').onclick = () => bugDialog();
  $('#sStats').onclick = () => statsDialog();
  $('#sCats').onclick = catsDialog;
  $('#sFavs').onclick = favsDialog;
  $('#sBak').onclick = backupDialog;
  $('#sUpd').onclick = () => {
    dlg.close();
    checkUpdate(true);
  };
  $('#sPin').onchange = () => {
    const p = $('#sPin').value.trim();
    const had = !!s.pin;
    s.pin = p;
    if (p && !had) {
      const a = new Set(s.locked || []);
      S.channels.forEach(c => {
        if (ADULT.test(c.group || '')) a.add(gkey(c));
      });
      s.locked = [...a];
    }
    S.unlocked = false;
    saveSet();
    refreshVis();
    render();
  };
}
function applyLook() {
  try {
    applyColors();
  } catch (e) {}
  if (!THEMES.some(x => x[0] === S.set.theme)) S.set.theme = 'night';
  document.documentElement.dataset.theme = S.set.theme;
  document.documentElement.dataset.style = S.set.style || 'circuit';
  document.body.classList.toggle('tv', !!S.set.tv);
  document.body.classList.toggle('pclear', S.set.panelBg !== 'dim');
  const m = document.querySelector('meta[name=theme-color]');
  if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#0f1115';
}

// ===== src/05-player-extras.js =====
/* ---------- player extras: pause, seek, resume, tracks, aspect, PiP ---------- */
Object.assign(PT, { 'Connection lost, resuming…': 'A ligação caiu, a retomar…' });
const POS = LS.get('ap.pos', {}),
  DUR = LS.get('ap.dur', {});
let posT = 0;
// Netflix-style memory: what was finished (SEEN), when each title was last watched (WTS), last episode per series (SLAST)
const epLabel = e => {
  const m = /S(\d+)E(\d+)\s*$/.exec((e && e.name) || '');
  return m ? `${LANG === 'pt' ? 'T' : 'S'}${m[1]}:E${m[2]}` : '';
};
const SEEN = LS.get('ap.seen', {}),
  WTS = LS.get('ap.wts', {}),
  SLAST = LS.get('ap.slast', {});
const saveWatch = () => {
  LS.set('ap.seen', SEEN);
  LS.set('ap.wts', WTS);
  LS.set('ap.slast', SLAST);
};
function markSeen(c, on) {
  if (!c) return;
  if (on === false) {
    delete SEEN[c.key];
  } else {
    SEEN[c.key] = Date.now();
    delete POS[c.key];
    LS.set('ap.pos', POS);
  }
  WTS[c.key] = Date.now();
  saveWatch();
}
const isVodNow = () => S.cur && S.cur.kind !== 'live';
const fmtT = x => {
  if (!isFinite(x) || x < 0) return '0:00';
  x = Math.floor(x);
  const h = Math.floor(x / 3600),
    m = Math.floor((x % 3600) / 60),
    s2 = x % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s2).padStart(2, '0');
};
function savePos() {
  if (!isVodNow() || !isFinite(v.duration) || v.duration < 60) return;
  const c = S.cur,
    k = c.key;
  WTS[k] = Date.now();
  if (c.ser) SLAST[c.ser] = { k, t: Date.now() };
  if (v.currentTime > v.duration - Math.max(30, v.duration * 0.06)) {
    delete POS[k];
    if (!SEEN[k]) {
      SEEN[k] = Date.now();
      if (c.ser)
        try {
          nextEpisode();
        } catch (e) {}
    }
  } else {
    POS[k] = Math.floor(v.currentTime);
    DUR[k] = Math.floor(v.duration);
    LS.set('ap.dur', DUR);
  }
  saveWatch();
  const ks = Object.keys(POS);
  if (ks.length > 300) {
    const old = ks.filter(x => x !== k).sort((a, b) => (WTS[a] || 0) - (WTS[b] || 0))[0];
    if (old) delete POS[old];
  }
  LS.set('ap.pos', POS);
}
v.addEventListener('timeupdate', () => {
  if (!isVodNow()) return;
  if (!seeking) $('#seek').value = v.duration ? Math.round((v.currentTime / v.duration) * 1000) : 0;
  $('#tCur').textContent = fmtT(v.currentTime);
  $('#tDur').textContent = fmtT(v.duration);
  if (Date.now() - posT > 5000) {
    posT = Date.now();
    savePos();
  }
});
let endRetry = { k: '', n: 0 };
v.addEventListener('ended', () => {
  const c = S.cur;
  if (c && isVodNow() && isFinite(v.duration) && v.currentTime < v.duration - Math.max(30, v.duration * 0.06)) {
    savePos();
    if (endRetry.k !== c.key) endRetry = { k: c.key, n: 0 };
    if (endRetry.n++ < 3) {
      toast(t('Connection lost, resuming…'));
      setTimeout(() => {
        if (S.cur === c) play(c, true);
      }, 1500);
    }
    return;
  }
  if (isVodNow()) {
    markSeen(S.cur);
    if (S.cur.ser) SLAST[S.cur.ser] = { k: S.cur.key, t: Date.now() };
    saveWatch();
  }
  const nx = nextEpisode();
  if (nx) {
    toast(t('Next episode') + ': ' + nx.name);
    setTimeout(() => {
      if (S.cur && S.cur.ser) stillNext(nx); // asks "Are you still watching?" after a few (src/33-still-watching.js)
    }, 1500);
  }
});
v.addEventListener('loadedmetadata', () => {
  if (isVodNow() && POS[S.cur.key] > 10 && isFinite(v.duration) && POS[S.cur.key] < v.duration - 30) {
    v.currentTime = POS[S.cur.key];
    toast(t('Resume') + ' ' + fmtT(POS[S.cur.key]));
  }
});
v.addEventListener('pause', () => {
  $('#cPlay').innerHTML = ic('play');
  screenEl.classList.add('paused');
  if (fsOn) showOv(true);
  savePos();
});
v.addEventListener('play', () => {
  $('#cPlay').innerHTML = ic('pause');
  screenEl.classList.remove('paused');
  if (fsOn) showOv();
});
let seeking = false;
const sk = $('#seek');
sk.oninput = () => {
  seeking = true;
  if (v.duration) $('#tCur').textContent = fmtT((sk.value / 1000) * v.duration);
};
sk.onchange = () => {
  if (v.duration) v.currentTime = (sk.value / 1000) * v.duration;
  seeking = false;
};
const seekBy = d => {
  if (isFinite(v.duration)) v.currentTime = Math.max(0, Math.min(v.duration, v.currentTime + d));
};
const togglePlay = () => {
  if (v.paused) v.play().catch(() => {});
  else v.pause();
};
$('#cPlay').onclick = togglePlay;
$('#cBack').onclick = () => seekBy(-10);
$('#cFwd').onclick = () => seekBy(10);
const ASP = [
  ['contain', 'Fit'],
  ['cover', 'Fill'],
  ['fill', 'Stretch']
];
let aspI = 0;
$('#cAsp').onclick = () => {
  aspI = (aspI + 1) % ASP.length;
  v.style.objectFit = ASP[aspI][0];
  if (NV.on) nvCmd('aspect', 0, ASP[aspI][0]);
  toast(t(ASP[aspI][1]));
};
const openTracks = async () => {
  const au = [],
    su = [];
  let cur = { a: -1, s: -1 };
  if (NV.on) {
    const tr = await nvTracks();
    (tr.audio || []).forEach(x => {
      au.push({ i: x.i, n: x.n, l: x.l, lb: x.lb });
      if (x.on) cur.a = x.i;
    });
    (tr.text || []).forEach(x => {
      su.push({ i: x.i, n: x.n });
      if (x.on) cur.s = x.i;
    });
  } else if (hls) {
    (hls.audioTracks || []).forEach((x, i) =>
      au.push({ i, n: x.name || x.lang || 'Audio ' + (i + 1), l: x.lang, lb: x.name })
    );
    (hls.subtitleTracks || []).forEach((x, i) =>
      su.push({ i, n: x.name || x.lang || 'Sub ' + (i + 1), l: x.lang || '' })
    );
    cur = { a: hls.audioTrack, s: hls.subtitleTrack };
  } else {
    if (v.audioTracks && v.audioTracks.length > 1)
      [...v.audioTracks].forEach((x, i) => {
        au.push({ i, n: x.label || x.language || 'Audio ' + (i + 1), l: x.language, lb: x.label });
        if (x.enabled) cur.a = i;
      });
    [...v.textTracks]
      .filter(x => x.kind === 'subtitles' || x.kind === 'captions')
      .forEach((x, i) => {
        su.push({ i, n: x.label || x.language || 'Sub ' + (i + 1), l: x.language || '' });
        if (x.mode === 'showing') cur.s = i;
      });
  }
  const vodNow = S.cur && S.cur.kind !== 'live' && S.cur.kind !== 'catchup';
  if (au.length < 2 && !su.length && !vodNow) {
    toast(t('No extra audio or subtitles'));
    return;
  }
  const btn = (kind, i, n, on) =>
    `<button data-k="${kind}" data-i="${i}" class="${on ? 'on' : ''}"><span>${esc(n)}</span></button>`;
  openDlg(
    `<h2>${t('Audio')} / ${t('Subtitles')}</h2>` +
      (au.length > 1
        ? `<label>${t('Audio')}</label><div class="catlist">${au.map(x => btn('a', x.i, x.n, x.i === cur.a)).join('')}</div>`
        : '') +
      (su.length
        ? `<label>${t('Subtitles')}</label><div class="catlist">${btn('s', -1, t('Off'), cur.s === -1)}${su.map(x => btn('s', x.i, x.n, x.i === cur.s)).join('')}</div>`
        : '') +
      (vodNow ? onlineSubsHtml(S.cur) : '') +
      `<div class="row"><button class="btn" id="dx">OK</button></div>`
  );
  $('#dx').onclick = () => dlg.close();
  if (vodNow) wireOnlineSubs(S.cur, openTracks);
  $$('.catlist button[data-k]', dlg).forEach(
    b =>
      (b.onclick = () => {
        const i = +b.dataset.i;
        if (b.dataset.k === 'a') audRemember(S.cur, au.find(y => y.i === i) || {});
        if (b.dataset.k === 's' && S.cur && S.cur.ser) {
          // series: remember it for the next episodes (an online subtitle remembers itself when it is chosen)
          const x = su.find(y => y.i === i);
          if (i === -1) subMem.set(S.cur, { k: 'off' });
          else if (x && !/· online$/.test(x.n)) subMem.set(S.cur, { k: 'tr', n: x.n, l: x.l || '' });
        }
        if (NV.on) nvCmd(b.dataset.k === 'a' ? 'audio' : 'text', i);
        else if (b.dataset.k === 'a') {
          if (hls) hls.audioTrack = i;
          else [...v.audioTracks].forEach((x, n) => (x.enabled = n === i));
        } else {
          if (hls) hls.subtitleTrack = i;
          else
            [...v.textTracks]
              .filter(x => x.kind === 'subtitles' || x.kind === 'captions')
              .forEach((x, n) => (x.mode = n === i ? 'showing' : 'disabled'));
        }
        dlg.close();
      })
  );
};
$('#cTrk').onclick = openTracks;

// ===== src/06-icons.js =====
/* ---------- icons ---------- */
const IC = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  cast: '<path d="M3 8V6.5A2.5 2.5 0 015.5 4h13A2.5 2.5 0 0121 6.5v11a2.5 2.5 0 01-2.5 2.5H14"/><path d="M3 12a8 8 0 018 8M3 16a4 4 0 014 4"/><circle cx="3.5" cy="19.5" r=".6"/>',
  dl: '<path d="M12 4v11m-5-5l5 5 5-5M5 20h14"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  now: '<rect x="3" y="5" width="18" height="13" rx="2"/><path d="M7 21h10M10 9l5 2.5-5 2.5z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/>',
  tv: '<rect x="2.5" y="6" width="19" height="13" rx="2.5"/><path d="M8 2.5l4 3.5 4-3.5"/>',
  film: '<rect x="3" y="3.5" width="18" height="17" rx="2.5"/><path d="M7.5 3.5v17M16.5 3.5v17M3 8.5h4.5M3 15.5h4.5M16.5 8.5H21M16.5 15.5H21"/>',
  series:
    '<rect x="2.5" y="7.5" width="15" height="12" rx="2.5"/><path d="M6.5 4.5h12a3 3 0 013 3v8"/><path d="M8.5 11v5l4-2.5z" fill="currentColor" stroke="none"/>',
  guide: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M9 9.5V20M15 9.5V20"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  starF: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="currentColor"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  gear: '<path d="M19.08 9.84L21.35 9.84L21.35 14.16L19.08 14.16A7.4 7.4 0 0 1 18.53 15.47L18.53 15.47L20.14 17.09L17.09 20.14L15.47 18.53A7.4 7.4 0 0 1 14.16 19.08L14.16 19.08L14.16 21.35L9.84 21.35L9.84 19.08A7.4 7.4 0 0 1 8.53 18.53L8.53 18.53L6.91 20.14L3.86 17.09L5.47 15.47A7.4 7.4 0 0 1 4.92 14.16L4.92 14.16L2.65 14.16L2.65 9.84L4.92 9.84A7.4 7.4 0 0 1 5.47 8.53L5.47 8.53L3.86 6.91L6.91 3.86L8.53 5.47A7.4 7.4 0 0 1 9.84 4.92L9.84 4.92L9.84 2.65L14.16 2.65L14.16 4.92A7.4 7.4 0 0 1 15.47 5.47L15.47 5.47L17.09 3.86L20.14 6.91L18.53 8.53A7.4 7.4 0 0 1 19.08 9.84Z" stroke-linejoin="round"/><circle cx="12" cy="12" r="3"/>',
  list: '<path d="M4 6.5h16M4 12h16M4 17.5h11"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  play: '<path d="M7.5 4.8v14.4L19 12z" fill="currentColor"/>',
  pause: '<path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" fill="currentColor" stroke="none"/>',
  rew: '<path d="M11.5 7l-5 5 5 5M18 7l-5 5 5 5"/>',
  fwd: '<path d="M12.5 7l5 5-5 5M6 7l5 5-5 5"/>',
  vol: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>',
  mute: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  cc: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10.5 10.2a2.2 2.2 0 100 3.6M17 10.2a2.2 2.2 0 100 3.6"/>',
  aspect: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M7 11V9h2.5M17 13v2h-2.5"/>',
  pip: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><rect x="11.5" y="11" width="7" height="5.5" rx="1"/>',
  rec: '<circle cx="12" cy="12" r="5.5" fill="currentColor" stroke="none"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  refresh: '<path d="M19.5 12a7.5 7.5 0 11-2.2-5.3M19.5 4.5v4.8h-4.8"/>',
  user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0115 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  grip: '<circle cx="9" cy="6" r="1.4" fill="currentColor"/><circle cx="15" cy="6" r="1.4" fill="currentColor"/><circle cx="9" cy="12" r="1.4" fill="currentColor"/><circle cx="15" cy="12" r="1.4" fill="currentColor"/><circle cx="9" cy="18" r="1.4" fill="currentColor"/><circle cx="15" cy="18" r="1.4" fill="currentColor"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  sort: '<path d="M7 4v16M3.5 16.5L7 20l3.5-3.5M13 6h8M13 11h6M13 16h4"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/>',
  archive: '<path d="M4 12a8 8 0 108-8 8.2 8.2 0 00-5.7 2.3L4 8.5"/><path d="M4 4v4.5h4.5M12 8v4.5l3 1.8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/>',
  dots: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
  left: '<path d="M14.5 6l-6 6 6 6"/>',
  right: '<path d="M9.5 6l6 6-6 6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  home: '<path d="M4 10.5L12 4l8 6.5V20h-5.5v-6h-5v6H4z"/>',
  skp: '<path d="M6.5 5v14"/><path d="M18.5 5.5v13l-9.5-6.5z" fill="currentColor"/>',
  skn: '<path d="M17.5 5v14"/><path d="M5.5 5.5v13l9.5-6.5z" fill="currentColor"/>',
  shuffle:
    '<path d="M3 7h3.5c2 0 3.2 1 4.3 2.6l2.4 3.8c1.1 1.6 2.3 2.6 4.3 2.6H21"/><path d="M3 17h3.5c1.4 0 2.4-.5 3.2-1.3M14 8.3c.8-.8 1.8-1.3 3.5-1.3H21"/><path d="m18 4 3 3-3 3M18 14l3 3-3 3"/>',
  rew10:
    '<path d="M4.5 12a7.5 7.5 0 107.5-7.5H8"/><path d="M10.5 1.8L7.6 4.6l2.9 2.8"/><text x="12" y="15.6" font-size="7" font-family="sans-serif" font-weight="700" fill="currentColor" stroke="none" text-anchor="middle">10</text>',
  fwd10:
    '<path d="M19.5 12A7.5 7.5 0 1112 4.5h4"/><path d="M13.5 1.8l2.9 2.8-2.9 2.8"/><text x="12" y="15.6" font-size="7" font-family="sans-serif" font-weight="700" fill="currentColor" stroke="none" text-anchor="middle">10</text>',
  stack: '<path d="M4 6h13M4 11h13M4 16h7"/><path d="M15.5 14v6.5l5-3.2z" fill="currentColor" stroke="none"/>',
  ball: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.6l3.3 2.4-1.3 3.9H10l-1.3-3.9z"/><path d="M12 3.5v4.1M15.3 10l3.9-1.2M14 13.9l2.4 3.4M10 13.9l-2.4 3.4M8.7 10L4.8 8.8"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
};
const seg = (v, cls) => {
  v = String(v == null ? '' : v);
  return v === '' ? '' : `<span class="seg ${cls || ''}" data-g="${v.replace(/[0-9-]/g, '8')}">${esc(v)}</span>`;
};
const isOrdList = g => g === 'fav' || (g || '').startsWith('u:');
const favEditing = () => S.favEdit && isOrdList(S.group) && S.view === 'browse' && S.mode === 'live';
const curUList = () => (S.group.startsWith('u:') ? S.lists.find(x => 'u:' + x.id === S.group) : null);
const saveLists = () => LS.set('ap.lists', S.lists);
const ic = (n, c) => `<svg viewBox="0 0 24 24" class="i ${c || ''}" aria-hidden="true">${IC[n] || ''}</svg>`;
Object.assign(PT, {
  'New list': 'Nova lista',
  Rename: 'Renomear',
  'Delete list': 'Apagar lista',
  'Remove from list': 'Tirar da lista',
  'Add to list': 'Adicionar a uma lista',
  'No lists yet.': 'Ainda não tens listas.',
  'e.g. Sport, Kids, News': 'ex.: Desporto, Infantil, Notícias',
  'This list is empty. Open a channel and use “Add to list”, or long-press a channel.':
    'Esta lista está vazia. Abre um canal e usa «Adicionar a uma lista», ou faz toque longo num canal.',
  Backup: 'Cópia de segurança',
  'Copies your playlists (with logins), favourites and settings. Paste it back after reinstalling. Keep it private: it contains your passwords.':
    'Copia as tuas listas (com os logins), favoritos e definições. Cola-a de volta depois de reinstalar. Guarda-a só para ti: tem as palavras-passe.',
  'Copy backup': 'Copiar cópia',
  Restore: 'Restaurar',
  Restored: 'Restaurado',
  'A new version is being prepared. Try again in a few minutes.':
    'Está a ser preparada uma versão nova. Tenta daqui a uns minutos.',
  'TV mode (remote, bigger text)': 'Modo TV (comando, letras maiores)',
  Automatic: 'Automático',
  'TV detected': 'TV detetada',
  'no TV detected': 'sem TV detetada',
  'Always on': 'Sempre ligado',
  'No favourites yet': 'Ainda não tens favoritos',
  'Tap the star next to a channel, or import a list.': 'Toca na estrela ao lado de um canal, ou importa uma lista.',
  'Import favourites (JSON)': 'Importar favoritos (JSON)',
  'This file is not valid JSON': 'Este ficheiro não é JSON válido',
  'Favourites imported': 'Favoritos importados',
  Added: 'Adicionados',
  'already there': 'já estavam',
  'not found': 'não encontrados',
  'Not found in this playlist': 'Não encontrados nesta lista',
  'Import a JSON file with channel names (or Xtream stream_id / links). They are added to your favourites in the file order.':
    'Importa um ficheiro JSON com os nomes dos canais (ou stream_id do Xtream / links). São adicionados aos favoritos pela ordem do ficheiro.',
  'JSON file': 'Ficheiro JSON',
  'or paste the JSON': 'ou cola o JSON',
  Export: 'Exportar',
  'Copy JSON': 'Copiar JSON',
  'Saved in Downloads': 'Guardado nas Transferências',
  Import: 'Importar',
  Copied: 'Copiado',
  'Select and copy the text': 'Seleciona e copia o texto',
  'Import / export favourites': 'Importar / exportar favoritos',
  'Edit order': 'Editar ordem',
  Done: 'Concluído',
  'Order saved': 'Ordem guardada',
  'Drag ⋮⋮ or use the arrows': 'Arrasta ⋮⋮ ou usa as setas',
  'OK picks a channel, ▲ ▼ move it, OK drops it': 'OK pega no canal, ▲ ▼ movem, OK larga',
  'When the app opens': 'Ao abrir a app',
  'Home screen': 'Ecrã inicial',
  'Last channel in full screen (favourites)': 'Último canal em ecrã inteiro (favoritos)',
  'Tap for sound': 'Toca para ligar o som',
  'The web version is always up to date': 'A versão web está sempre atualizada',
  'You have the latest version': 'Já tens a versão mais recente',
  'New version available': 'Há uma versão nova',
  'It downloads here in the app and then installs over this version; your lists and favourites stay.':
    'É descarregada aqui na app e depois instalada por cima desta versão; as tuas listas e favoritos ficam.',
  'Update now': 'Atualizar agora',
  'Updating to build': 'A atualizar para a build',
  'Starting the download…': 'A iniciar a transferência…',
  'The download failed': 'A transferência falhou',
  'Check the internet connection and try again. You can also download it in the browser.':
    'Verifica a ligação à internet e tenta outra vez. Também podes descarregar no navegador.',
  'Download in the browser': 'Descarregar no navegador',
  'Try again': 'Tentar outra vez',
  'Confirm the installation on the Android screen': 'Confirma a instalação no ecrã do Android',
  'One step left': 'Falta um passo',
  'Android needs your permission for AWplayer to install updates.':
    'O Android precisa da tua autorização para o AWplayer instalar atualizações.',
  'On the next screen turn on “Allow from this source” and come back to the app: the installation continues by itself.':
    'No ecrã seguinte liga «Permitir desta fonte» e volta à app: a instalação continua sozinha.',
  Allow: 'Permitir',
  'Without that permission the update cannot be installed': 'Sem essa autorização a atualização não pode ser instalada',
  Build: 'Versão',
  'you have': 'tens a',
  'The download opens in the browser. Then open the file to install it over this version; your lists and favourites stay.':
    'O download abre no navegador. Depois abre o ficheiro para instalar por cima desta versão; as listas e os favoritos ficam.',
  Later: 'Mais tarde',
  'Could not check for updates': 'Não foi possível procurar atualizações',
  'Check for updates': 'Procurar atualizações',
  'Default order': 'Ordem original',
  'A–Z': 'A–Z',
  'Recently added': 'Adicionados recentemente',
  'Top rated': 'Melhor nota',
  'See all': 'Ver tudo',
  Details: 'Detalhes',
  'Enter PIN': 'Introduz o PIN',
  'Wrong PIN': 'PIN errado',
  'Parental control': 'Controlo parental',
  'PIN (4 digits, empty = off)': 'PIN (4 dígitos, vazio = desligado)',
  'Manage categories': 'Gerir categorias',
  Hide: 'Esconder',
  Lock: 'Bloquear',
  'Catch-up': 'Ver de novo',
  'Next episode': 'Próximo episódio',
  'Watch from the start': 'Ver desde o início',
  Home: 'Início',
  Group: 'Grupo',
  More: 'Mais',
  Speed: 'Velocidade',
  'Picture size': 'Tamanho da imagem',
  'Picture in picture': 'Imagem no ecrã',
  Record: 'Gravar',
  'Stop recording': 'Parar gravação',
  'More channels': 'Mais canais',
  'Tap or swipe up': 'Toque ou deslize para cima',
  'Press ◀ on the remote': 'Carrega ◀ no comando',
  Style: 'Estilo dos menus',
  Glass: 'Vidro',
  Signal: 'Ciano',
  Phosphor: 'Verde-água',
  Amber: 'Âmbar',
  Ember: 'Laranja',
  Neon: 'Violeta',
  'Advanced: your own OpenSubtitles account': 'Avançado: a tua conta do OpenSubtitles',
  'Circuit (electronic)': 'Circuito (eletrónico)',
  Soft: 'Suave',
  'Live TV': 'TV em direto',
  Search: 'Pesquisar',
  Playlists: 'Listas',
  Expires: 'Expira',
  Never: 'Nunca',
  Connections: 'Ligações',
  'Recent channels': 'Últimos canais',
  'Continue watching': 'Continuar a ver',
  movies: 'filmes',
  series: 'séries',
  All: 'Tudo',
  'Loading your playlist…': 'A carregar a tua lista…',
  Watch: 'Ver',
  Resume: 'Continuar',
  'Add favourite': 'Adicionar aos favoritos',
  'In favourites': 'Nos favoritos',
  Active: 'Ativa',
  Account: 'Conta',
  'Add a playlist': 'Adicionar lista',
  Use: 'Usar',
  'Search everything': 'Pesquisar tudo',
  'Type at least 2 letters': 'Escreve pelo menos 2 letras',
  'Tap again for full screen': 'Toca outra vez para ecrã inteiro',
  'Pick a channel': 'Escolhe um canal',
  Episode: 'Episódio',
  Seasons: 'Temporadas',
  'No details from the provider': 'O fornecedor não enviou detalhes',
  'Could not reach the provider': 'Não foi possível falar com o fornecedor',
  'The provider sent no episodes for this series.': 'O fornecedor não enviou episódios desta série.',
  Status: 'Estado',
  'Xtream login': 'Login Xtream'
});

// ===== src/07-navigation.js =====
/* ---------- navigation ---------- */
const kindOf = m => (m === 'vod' ? 'vod' : m === 'series' ? 'series' : 'live');
const GDEF = { live: 'all', vod: '_vod', series: '_series' };
S.mode = 'live';
S.gsel = Object.assign({}, GDEF, LS.get('ap.gsel', {}));
S.view = 'home';
S.detail = null;
const EPS = LS.get('ap.eps', {});
let fsOn = false,
  ovT = 0;
const screenEl = $('#screen');
function openSearch(scope) {
  S.qs = scope || 'all';
  if (S.qs !== 'flix') S.fx = false;
  S.q = '';
  $('#q').value = '';
  go('search');
}
function go(r, replace) {
  const d = ((history.state && history.state.d) || 0) + (replace ? 0 : 1);
  if (!replace && '#' + r === location.hash) {
    route();
    return;
  }
  history[replace ? 'replaceState' : 'pushState']({ d }, '', '#' + r);
  route();
}
function route() {
  const h = (location.hash || '#home').slice(1);
  if (h === 'play') {
    if (S.cur) {
      doFs(true);
      return;
    }
    history.replaceState({ d: 0 }, '', '#home');
    return route();
  }
  if (fsOn) doFs(false);
  let view = 'home';
  const prevView = S.view,
    prevMode = S.mode;
  if (h === 'live' || h === 'movies' || h === 'series') {
    view = 'browse';
    const m = h === 'live' ? 'live' : h === 'movies' ? 'vod' : 'series';
    if (S.mode !== m) {
      S.mode = m;
      S.q = '';
      $('#q').value = '';
      S.shown = 250;
    }
    S.group = S.gsel[m];
  } else if (h === 'detail' && S.detail) view = 'detail';
  else if (h === 'search') view = 'search';
  else if (h === 'flix') view = 'flix';
  if (!(view === 'browse' && S.mode === 'live') && S.cur && !fsOn) stopPlayback();
  S.fx =
    view === 'flix' || (S.fx && (view === 'detail' || view === 'search' || (view === 'browse' && S.mode !== 'live')));
  document.body.classList.toggle('fx', !!S.fx);
  if (view === 'home' || (view === 'browse' && S.mode === 'live')) PGATE.ok = false; // left AWFLIX: ask again
  const gate = view === 'flix' && !PGATE.ok;
  if (!gate && view === 'flix' && S.view !== 'flix' && S.view !== 'detail') fxIntro();
  {
    const viaDetalhe =
      (prevView === 'detail' && (view === 'search' || view === 'browse')) ||
      (view === 'detail' && (prevView === 'search' || prevView === 'browse'));
    const mesmo = prevView === view && (view !== 'browse' || prevMode === S.mode);
    if (!viaDetalhe && !mesmo && view !== 'search') {
      S.q = '';
      $('#q').value = '';
      S.shown = 250;
    }
  }
  S.view = view;
  document.body.dataset.view = view;
  document.body.dataset.mode = view === 'browse' ? S.mode : '';
  render();
  if (gate) {
    // with a single profile there is nobody to choose: go straight in
    if (PROFS.list.length < 2) gatePass(PROFS.cur);
    else profGate(false);
  } else if (PGATE.open && view !== 'flix') {
    gateClosed();
    dlg.close();
  }
  if (view === 'search') searchWarm();
  if (view === 'search') setTimeout(() => $('#q').focus(), 50);
  if (S.set.tv) setTimeout(tvFocus, 30);
}
window.addEventListener('popstate', route);
function tvFocus() {
  if (fsOn || dlg.open) return;
  const ae = document.activeElement;
  if (ae && ae !== document.body && ae.closest('.view') && ae.offsetParent) return;
  const v2 = $(`#v${S.view[0].toUpperCase() + S.view.slice(1)}`);
  const f =
    $('#list .ch.on', v2) ||
    $('#list .ch', v2) ||
    $('.hacts .btn', v2) ||
    $('#list .pc', v2) ||
    $('.tile', v2) ||
    $('#dPlay', v2) ||
    $('#dFav', v2) ||
    $('button, [tabindex="0"]', v2);
  if (f) {
    f.focus({ preventScroll: true });
    f.scrollIntoView({ block: 'nearest' });
  }
}
// exit = the on-screen back arrow: always leaves the player. The 'hide the controls first' step is only for remotes/keyboards,
// on a phone the tap focuses the arrow itself, so it used to hide the controls instead of going back.
function back(exit) {
  if (dlg.open) {
    dlg.close();
    return true;
  }
  if (MV.on) {
    mvClose();
    return true;
  }
  if (fsOn && closeQuick() && !exit) return true;
  if (fsOn && !exit && !isTouch() && screenEl.classList.contains('show') && screenEl.contains(document.activeElement)) {
    hideOv();
    return true;
  }
  if (S.view === 'flix' && (S.flixCat || S.flixGenre || S.flixTab !== 'all')) {
    if (S.flixCat || S.flixGenre) {
      S.flixCat = null;
      S.flixGenre = '';
    } else S.flixTab = 'all';
    renderFlix();
    const bx = $('#vFlix');
    if (bx) bx.scrollTop = 0;
    return true;
  }
  if (S.view === 'browse' && S.mode !== 'live' && S.group !== GDEF[S.mode]) {
    S.group = GDEF[S.mode];
    S.gsel[S.mode] = S.group;
    S.q = '';
    $('#q').value = '';
    renderBrowse();
    $('#list').scrollTop = 0;
    return true;
  }
  if ((location.hash || '#home') !== '#home') {
    if (history.state && history.state.d > 0) history.back();
    else go('home', true);
    return true;
  }
  return false;
}

/* ---------- full screen player ---------- */
function enterFs() {
  if (!S.cur) return;
  if (!NATIVE && screenEl.requestFullscreen && !document.fullscreenElement)
    screenEl.requestFullscreen().catch(() => {});
  if (location.hash !== '#play') go('play');
  else doFs(true);
}
function doFs(on) {
  if (on === fsOn) return;
  fsOn = on;
  if (on) {
    document.body.appendChild(screenEl);
    screenEl.classList.add('fs');
    screenEl.classList.remove('pv');
    document.body.classList.add('fsOn');
    showOv();
    if (S.cur && S.cur.kind === 'live' && nvOk() && !NV.on) play(S.cur, true); // full screen: native engine
    try {
      screen.orientation.lock('landscape').catch(() => {});
    } catch (e) {}
  } else {
    screenEl.classList.remove('fs', 'show');
    screenEl.classList.add('pv');
    document.body.classList.remove('fsOn');
    closeQuick();
    $('#slot').appendChild(screenEl);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    try {
      screen.orientation.unlock();
    } catch (e) {}
    if (S.cur && S.cur.kind !== 'live') stopPlayback();
    else if (S.cur && NV.on)
      play(S.cur, true); // back to the small preview: web player
    else if (!v.paused || S.cur) v.play().catch(() => {});
  }
}
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && fsOn && location.hash === '#play') history.back();
});
function stopPlayback() {
  savePos();
  stopRec(true);
  destroyPlayer();
  spin(false);
  $('#msg').hidden = true;
  S.cur = null;
  $$('.ch.on').forEach(r => r.classList.remove('on'));
  const i = $('#info');
  if (i) i.innerHTML = sideEmpty();
}
function showOv(keep) {
  screenEl.classList.add('show');
  clearTimeout(ovT);
  if (!keep)
    ovT = setTimeout(() => {
      if (!(isVodNow() && v.paused)) hideOv();
    }, 5000);
}

// ===== src/08-player-chrome.js =====
/* ---------- player chrome: gestures, channel panel (TV), channel strip (touch) ---------- */
let lastTap = 0,
  tapX = 0,
  tch = null,
  lastInput = 'touch',
  bri = 1;
const isTouch = () => lastInput === 'touch';
document.addEventListener(
  'keydown',
  () => {
    lastInput = 'key';
  },
  true
);
document.addEventListener(
  'pointerdown',
  e => {
    lastInput = e.pointerType === 'mouse' ? 'mouse' : 'touch';
  },
  true
);
/* Remote: moving onto a text field (search, category filters) must not pop up the TV keyboard.
   Reached with the arrows, a field is read-only (no keyboard) and the arrows carry on past it; OK opens the keyboard to type. */
const isTxt = el =>
  !!el && el.tagName === 'INPUT' && !/^(range|checkbox|radio|color|file|button|submit)$/i.test(el.type || 'text');
let tvTyping = null,
  tvRefocus = false;
document.addEventListener(
  'focusin',
  e => {
    const el = e.target;
    if (!isTxt(el) || el === tvTyping || lastInput !== 'key' || el.readOnly || el.inputMode === 'numeric') return;
    el.readOnly = true;
    el.dataset.tvro = '1';
  },
  true
);
document.addEventListener(
  'focusout',
  e => {
    const el = e.target;
    if (el === tvTyping && !tvRefocus) tvTyping = null;
    if (el.dataset && el.dataset.tvro) {
      el.readOnly = false;
      delete el.dataset.tvro;
    }
  },
  true
);
document.addEventListener(
  'pointerdown',
  e => {
    const el = e.target;
    if (isTxt(el) && el.dataset.tvro) {
      el.readOnly = false;
      delete el.dataset.tvro;
      tvTyping = el;
    }
  },
  true
);
document.addEventListener(
  'keydown',
  e => {
    const el = e.target,
      k = e.key;
    if (el && el.tagName === 'SELECT' && lastInput === 'key') {
      if (k.startsWith('Arrow')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        spatial(k, dlg.open ? dlg : undefined);
      } else if (k === 'Enter') {
        try {
          if (el.showPicker) {
            e.preventDefault();
            el.showPicker();
          }
        } catch (x) {}
      }
      return;
    }
    if (!isTxt(el)) return;
    if (el.dataset.tvro) {
      if (k === 'Enter') {
        e.preventDefault();
        e.stopImmediatePropagation();
        el.readOnly = false;
        delete el.dataset.tvro;
        tvTyping = el;
        tvRefocus = true;
        el.blur();
        el.focus();
        tvRefocus = false;
      } else if (k.startsWith('Arrow')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        spatial(k, dlg.open ? dlg : undefined);
      }
      return;
    }
    // typing with the remote: ▲ ▼ leave the field (◀ ▶ still move the cursor)
    if (lastInput === 'key' && (k === 'ArrowUp' || k === 'ArrowDown')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      spatial(k, dlg.open ? dlg : undefined);
    }
  },
  true
);
const panelOpen = () => !$('#chPanel').hidden || !$('#chStrip').hidden;
v.addEventListener('click', e => {
  if (!fsOn) {
    if (S.cur) enterFs();
    return;
  }
  if (panelOpen()) {
    closeQuick();
    return;
  }
  const now = Date.now(),
    r = v.getBoundingClientRect(),
    x = (e.clientX - r.left) / r.width;
  if (isVodNow() && now - lastTap < 320 && Math.abs(x - tapX) < 0.2 && (x < 0.35 || x > 0.65)) {
    seekBy(x < 0.35 ? -10 : 10);
    toast(x < 0.35 ? '−10 s' : '+10 s');
    lastTap = 0;
    showOv();
    return;
  }
  lastTap = now;
  tapX = x;
  screenEl.classList.contains('show') ? hideOv() : showOv();
});
$('#ov').addEventListener('click', e => {
  if (e.target === $('#ov') || e.target.id === 'ovMid') {
    hideOv();
  }
});
function hideOv() {
  screenEl.classList.remove('show');
  clearTimeout(ovT);
  if (screenEl.contains(document.activeElement) && !panelOpen()) document.activeElement.blur();
}
const pill = (el, icon, val) => {
  el.querySelector('i').innerHTML = ic(icon);
  el.querySelector('b').textContent = Math.round(val * 100) + '%';
  el.style.setProperty('--lv', Math.round(val * 100) + '%');
  el.classList.add('on');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('on'), 900);
};
screenEl.addEventListener(
  'touchstart',
  e => {
    if (!fsOn || panelOpen() || e.target.closest('#ovTop,#ovBot,#ovMid button,dialog')) {
      tch = null;
      return;
    }
    const t0 = e.touches[0],
      r = screenEl.getBoundingClientRect();
    tch = {
      x: t0.clientX,
      y: t0.clientY,
      side: (t0.clientX - r.left) / r.width,
      h: r.height,
      bri,
      vol: v.muted ? 0 : v.volume,
      mode: ''
    };
  },
  { passive: true }
);
screenEl.addEventListener(
  'touchmove',
  e => {
    if (!tch) return;
    const t0 = e.touches[0],
      dx = t0.clientX - tch.x,
      dy = t0.clientY - tch.y;
    if (!tch.mode) {
      if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx))
        tch.mode = tch.side < 0.38 ? 'bri' : tch.side > 0.62 ? 'vol' : 'mid';
      else return;
    }
    const d = -dy / (tch.h * 0.7);
    if (tch.mode === 'bri') {
      bri = Math.max(0.15, Math.min(1, tch.bri + d));
      $('#dim').style.opacity = String(1 - bri);
      pill($('#gBri'), 'sun', bri);
    } else if (tch.mode === 'vol') {
      const vv = Math.max(0, Math.min(1, tch.vol + d));
      v.volume = vv;
      v.muted = vv === 0;
      $('#cMute').innerHTML = ic(v.muted ? 'mute' : 'vol');
      pill($('#gVol'), v.muted ? 'mute' : 'vol', vv);
    }
  },
  { passive: true }
);
screenEl.addEventListener('touchend', e => {
  if (!tch) return;
  const dy = e.changedTouches[0].clientY - tch.y,
    m = tch.mode;
  tch = null;
  if (m === 'mid' && dy < -60 && !isVodNow()) openStrip();
});
screenEl.addEventListener('pointermove', e => {
  if (fsOn && e.pointerType === 'mouse') showOv();
});

/* resolution badge */
const resLabel = () => {
  const w = v.videoWidth,
    h = v.videoHeight;
  if (!w) return '';
  const q = h >= 2000 ? '4K' : h >= 1000 ? 'FHD' : h >= 700 ? 'HD' : 'SD';
  return `${w}×${h} · ${q}`;
};
['loadedmetadata', 'resize'].forEach(ev =>
  v.addEventListener(ev, () => {
    const l = resLabel();
    $('#resB').textContent = l;
    $('#resB').hidden = !l;
  })
);

/* left channel panel — TV remote ◀ */
let cpGroup = null,
  cpT = 0;
const liveGroups = () => catItems('live').filter(x => x.n > 0 || x.id === 'all');
function cpBump() {
  clearTimeout(cpT);
  cpT = setTimeout(() => {
    if (!$('#chPanel').hidden && !$('#chPanel').contains(document.activeElement)) closeQuick();
  }, 12000);
}
function openPanel(focusCur = true) {
  $('#chStrip').hidden = true;
  hideOv();
  const gs = liveGroups();
  if (!gs.find(g => g.id === cpGroup)) cpGroup = S.gsel.live;
  if (!gs.find(g => g.id === cpGroup)) cpGroup = 'all';
  const g = gs.find(x => x.id === cpGroup) || gs[0],
    l = groupList(cpGroup);
  $('#cpGroup').innerHTML = `${esc(g ? g.label : '')}<small>${fmtN(l.length)}</small>`;
  $('#cpList').innerHTML =
    l
      .slice(0, 400)
      .map(c => {
        const nn = nowNext(c),
          pr = nn && nn.now ? Math.round(((Date.now() - nn.now.s) / (nn.now.e - nn.now.s)) * 100) : 0;
        return `<button class="cpi ${S.cur && S.cur.key === c.key ? 'on' : ''}" data-k="${c.key}"><span class="n">${seg(shownNum(c))}</span><span class="lgw">${logoHtml(c)}</span><span class="t"><b>${esc(chName(c))}</b><small>${nn && nn.now ? esc(nn.now.t) : ''}</small>${nn && nn.next ? `<small class="nx">${t('Next')} ${hm(nn.next.s)} · ${esc(nn.next.t)}</small>` : ''}${nn && nn.now ? `<i class="pb"><i style="width:${pr}%"></i></i>` : ''}</span></button>`;
      })
      .join('') || `<p class="mut" style="padding:20px">${t('Nothing found')}</p>`;
  $('#chPanel').hidden = false;
  $$('#cpList .cpi').forEach(b => {
    b.onclick = () => {
      const c = S.byKey[b.dataset.k];
      S.gsel.live = cpGroup;
      LS.set('ap.gsel', S.gsel);
      play(c);
      $$('#cpList .cpi').forEach(x => x.classList.toggle('on', x === b));
      cpBump();
    };
    b.onfocus = cpBump;
  });
  if (focusCur) {
    const on = $('#cpList .cpi.on') || $('#cpList .cpi');
    if (on) {
      on.focus({ preventScroll: true });
      on.scrollIntoView({ block: 'center' });
    }
  }
  cpBump();
}
function cpShift(d) {
  const gs = liveGroups();
  let i = gs.findIndex(x => x.id === cpGroup);
  i = (i + d + gs.length) % gs.length;
  cpGroup = gs[i].id;
  openPanel();
}
function groupList(id) {
  const m = S.mode,
    g = S.group;
  S.mode = 'live';
  S.group = id;
  const l = baseList().filter(c => c.kind === 'live');
  S.mode = m;
  S.group = g;
  return l;
}

/* bottom channel strip — touch "More channels" */
let csGroup = null;
function openStrip() {
  $('#chPanel').hidden = true;
  hideOv();
  const gs = liveGroups();
  if (!gs.find(g => g.id === csGroup)) csGroup = gs.find(g => g.id === S.gsel.live) ? S.gsel.live : 'all';
  const g = gs.find(x => x.id === csGroup),
    l = groupList(csGroup);
  $('#csTitle').innerHTML = `${t('Group')}: ${esc(g ? g.label : '')} <small>${fmtN(l.length)}</small>`;
  $('#csChips').innerHTML = gs
    .map(x => `<button data-g="${esc(x.id)}" class="${x.id === csGroup ? 'on' : ''}">${esc(x.label)}</button>`)
    .join('');
  $('#csCards').innerHTML = l
    .slice(0, 200)
    .map(c => {
      const nn = nowNext(c),
        pr = nn && nn.now ? Math.round(((Date.now() - nn.now.s) / (nn.now.e - nn.now.s)) * 100) : 0;
      return `<button class="csc ${S.cur && S.cur.key === c.key ? 'on' : ''}" data-k="${c.key}"><span class="cl">${logoHtml(c)}</span><b><em>${seg(shownNum(c))}</em>${esc(chName(c))}</b><small>${nn && nn.now ? esc(nn.now.t) : esc(c.group || '')}</small>${nn && nn.next ? `<small class="nx">${t('Next')} ${hm(nn.next.s)} · ${esc(nn.next.t)}</small>` : ''}<i class="pb"><i style="width:${pr}%"></i></i></button>`;
    })
    .join('');
  $('#chStrip').hidden = false;
  $$('#csChips button').forEach(
    b =>
      (b.onclick = () => {
        csGroup = b.dataset.g;
        openStrip();
      })
  );
  $$('#csCards .csc').forEach(
    b =>
      (b.onclick = () => {
        S.gsel.live = csGroup;
        LS.set('ap.gsel', S.gsel);
        play(S.byKey[b.dataset.k]);
        closeQuick();
      })
  );
  const on = $('#csCards .csc.on');
  if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  const oc = $('#csChips .on');
  if (oc) oc.scrollIntoView({ inline: 'center', block: 'nearest' });
}
function openQuick() {
  if (isVodNow()) return;
  isTouch() ? openStrip() : openPanel();
}
function closeQuick() {
  const had = panelOpen();
  $('#chPanel').hidden = true;
  $('#chStrip').hidden = true;
  clearTimeout(cpT);
  if (had && screenEl.contains(document.activeElement)) document.activeElement.blur();
  return had;
}
$('#cpPrev').onclick = () => cpShift(-1);
$('#cpNext').onclick = () => cpShift(1);
$('#csClose').onclick = () => closeQuick();

/* info + more */
$('#cInfo').onclick = () => {
  const c = S.cur;
  if (!c) return;
  const l = epgFor(c) || [],
    n = Date.now(),
    nn = nowNext(c),
    cur = nn && nn.now;
  openDlg(
    `<h2>${c.kind === 'live' ? seg(shownNum(c)) + ' ' : ''}${esc(c.name)}</h2>${cur ? `<p class="mut">${hm(cur.s)} – ${hm(cur.e)}</p><h3 style="margin:4px 0 8px">${esc(cur.t)}</h3>${cur.d ? `<p class="plot">${esc(cur.d)}</p>` : ''}` : `<p class="mut">${esc(c.group || '')}</p>`}${l
      .filter(p => p.s > n)
      .slice(0, 5)
      .map(p => `<div class="epgl"><time>${hm(p.s)}</time><span>${esc(p.t)}</span></div>`)
      .join('')}<div class="row"><button class="btn p" id="dx">OK</button></div>`
  );
  $('#dx').onclick = () => dlg.close();
};
$('#cMore').onclick = () => {
  const sp = [0.5, 0.75, 1, 1.25, 1.5, 2];
  openDlg(`<h2>${t('More')}</h2>${isVodNow() ? `<label>${t('Speed')}</label><div class="tabs">${sp.map(x => `<button data-sp="${x}" class="${v.playbackRate === x ? 'on' : ''}">${x}×</button>`).join('')}</div>` : ''}
  ${S.cur && S.cur.kind === 'live' && !isVodNow() ? `<label>${t('Live stream stability')} <small class="mut">${t('Channel keeps stopping? Choose Stable or Maximum.')}${(S.set.stab || 'auto') === 'auto' && stabLevel(S.cur) !== 'normal' ? ' ' + t('Now') + ': ' + t(STAB_NAME[stabLevel(S.cur)]) + '.' : ''}</small></label><div class="tabs">${STAB_OPTS.map(x => `<button data-st="${x[0]}" class="${(S.set.stab || 'auto') === x[0] ? 'on' : ''}">${t(x[1])}</button>`).join('')}</div>` : ''}
  <label>${t('Picture size')}</label><div class="tabs">${ASP.map((x, i) => `<button data-as="${i}" class="${aspI === i ? 'on' : ''}">${t(x[1])}</button>`).join('')}</div>
  <label>${t('Colours')} <small class="mut">${t('Colours wrong? Try the options below (saved for this channel).')}</small></label><div class="tabs">${['Normal', 'Swap red / blue', 'Compatible'].map((x, i) => `<button data-cf="${i}" class="${((S.cur && COLFIX[S.cur.key]) || 0) === i ? 'on' : ''}">${t(x)}</button>`).join('')}</div>
  <div class="row" style="justify-content:flex-start">${document.pictureInPictureEnabled ? `<button class="btn" id="mPip">${ic('pip')} ${t('Picture in picture')}</button>` : ''}${!isVodNow() ? `<button class="btn" id="mRec">${ic('rec')} ${rec ? t('Stop recording') : t('Record')}</button><button class="btn" id="mMv">${ic('stack')} ${t('Multi-screen')}</button>` : ''}${recNative() ? `<button class="btn" id="mRecs">${ic('clock')} ${t('Scheduled recordings')}</button>` : ''}</div>${!isVodNow() ? `<div class="row" style="justify-content:flex-start"><button class="btn" id="mList">${ic('stack')} ${t('Add to list')}</button></div>` : ''}<label>${t('Sleep timer')}${sleepAt ? ' · ' + sleepLeft() + ' ' + t('min') : ''}</label><div class="tabs">${[0, 15, 30, 60, 90, 120].map(m => `<button data-sl="${m}" class="${!sleepAt && !m ? 'on' : ''}">${m ? m + ' ' + t('min') : t('Off ').trim()}</button>`).join('')}</div>
  ${castable() || (dlNative() && isVodNow() && !(S.cur && S.cur.local)) ? `<div class="row" style="justify-content:flex-start">${castable() ? `<button class="btn" id="mCast">${ic('cast')} ${t('Send to TV (Chromecast)')}</button>` : ''}${dlNative() && isVodNow() && !(S.cur && S.cur.local) ? `<button class="btn" id="mDl">${ic('dl')} ${t('Download')}</button>` : ''}</div>` : ''}
  <div class="row" style="justify-content:flex-start"><button class="btn" id="mInfo">${ic('signal')} ${t('Stream info')}</button><button class="btn" id="mExt">${ic('ext')} ${NATIVE ? t('Open in another player') : t('Copy link')}</button></div>
  <div class="row" style="justify-content:space-between"><button class="btn" id="mSet">${ic('gear')} ${t('Settings')}</button><button class="btn p" id="dx">OK</button></div>`);
  $('#dx').onclick = () => dlg.close();
  $('#mSet').onclick = settingsDialog;
  $('#mInfo').onclick = streamInfo;
  $('#mExt').onclick = () => {
    dlg.close();
    openElsewhere();
  };
  $$('[data-sl]', dlg).forEach(
    b =>
      (b.onclick = () => {
        setSleep(+b.dataset.sl);
        dlg.close();
      })
  );
  const ml = $('#mList');
  if (ml) ml.onclick = () => addToListDialog(S.cur);
  $$('[data-st]', dlg).forEach(
    b =>
      (b.onclick = () => {
        S.set.stab = b.dataset.st;
        saveSet();
        stabBoost = { k: '', lvl: '' };
        $$('[data-st]', dlg).forEach(x => x.classList.toggle('on', x === b));
        toast(t('Live stream stability') + ': ' + t(b.textContent.trim()));
        if (S.cur && S.cur.kind === 'live') play(S.cur, true);
      })
  );
  $$('[data-sp]', dlg).forEach(
    b =>
      (b.onclick = () => {
        v.playbackRate = +b.dataset.sp;
        $$('[data-sp]', dlg).forEach(x => x.classList.toggle('on', x === b));
      })
  );
  $$('[data-cf]', dlg).forEach(
    b =>
      (b.onclick = () => {
        if (!S.cur) return;
        const m = +b.dataset.cf;
        if (m) COLFIX[S.cur.key] = m;
        else delete COLFIX[S.cur.key];
        LS.set('ap.colfix', COLFIX);
        applyColor(S.cur);
        $$('[data-cf]', dlg).forEach(x => x.classList.toggle('on', x === b));
      })
  );
  $$('[data-as]', dlg).forEach(
    b =>
      (b.onclick = () => {
        aspI = +b.dataset.as;
        v.style.objectFit = ASP[aspI][0];
        if (NV.on) nvCmd('aspect', 0, ASP[aspI][0]);
        $$('[data-as]', dlg).forEach(x => x.classList.toggle('on', x === b));
      })
  );
  const p = $('#mPip');
  if (p)
    p.onclick = () => {
      dlg.close();
      try {
        v.requestPictureInPicture();
      } catch (e) {}
    };
  const r = $('#mRec');
  if (r)
    r.onclick = () => {
      dlg.close();
      toggleRec();
    };
  const mm = $('#mMv');
  if (mm)
    mm.onclick = () => {
      const c = S.cur;
      dlg.close();
      openMulti([c]);
    };
  const mr = $('#mRecs');
  if (mr) mr.onclick = recsDialog;
  const mc = $('#mCast');
  if (mc)
    mc.onclick = () => {
      dlg.close();
      castCur();
    };
  const md = $('#mDl');
  if (md)
    md.onclick = () => {
      dlg.close();
      dlStart(S.cur);
    };
};

// ===== src/09-home.js =====
/* ---------- header ---------- */
const TITLES = { live: 'Live TV', vod: 'Movies', series: 'Series' };
function renderHeader() {
  renderNav();
  const vw = S.view;
  $('#title').textContent = vw === 'browse' ? t(TITLES[S.mode]) : vw === 'search' ? t('Search') : '';
  $('#q').placeholder =
    vw === 'search'
      ? t(
          S.qs === 'flix'
            ? 'Search movies and series…'
            : S.qs === 'live'
              ? 'Search channels…'
              : 'Search channels, movies, series…'
        )
      : vw === 'browse'
        ? t('Search') + ' · ' + t(TITLES[S.mode])
        : '';
  $('#bGuide').hidden = !(vw === 'home' || (vw === 'browse' && S.mode === 'live'));
  $('#bSearch').hidden = !(vw === 'home' || vw === 'flix') || !S.sources.length;
  if (!S.sources.length) $('#bGuide').hidden = true;
}
const NAV = [
  ['home', 'home', 'Home'],
  ['live', 'tv', 'Live TV'],
  ['flix', 'film', 'AWFLIX'],
  ['search', 'search', 'Search'],
  ['settings', 'gear', 'Settings']
];
function renderNav() {
  const cur = S.view === 'browse' ? (S.mode === 'live' ? 'live' : 'flix') : S.view === 'detail' ? 'flix' : S.view;
  $$('#bnav button').forEach((b, i) => {
    const n = NAV[i];
    if (!b.innerHTML) {
      b.innerHTML = ic(n[1]) + `<span>${t(n[2])}</span>`;
      b.onclick = () => {
        if (n[0] === 'settings') {
          settingsDialog();
          return;
        }
        if (n[0] === 'search') {
          openSearch('all');
          return;
        }
        go(n[0]);
      };
    }
    b.classList.toggle('on', n[0] === cur);
  });
  $('#bnav').hidden = !S.sources.length;
}
function tick() {
  const d = new Date(),
    tm = d.toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit', hour12: false }),
    dt = d.toLocaleDateString(LANG === 'pt' ? 'pt-PT' : undefined, {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  $('#clock b').innerHTML = seg(tm);
  $('#clock small').textContent = dt;
  $('#ovClock').innerHTML = seg(tm);
  if (S.cur && S.cur.kind === 'live') liveBar(S.cur);
}

/* ---------- home ---------- */
const fmtN = n => n.toLocaleString(LANG === 'pt' ? 'pt-PT' : undefined);
function contList() {
  const items = [],
    seenSer = {};
  Object.keys(POS).forEach(k => {
    const c = S.byKey[k] || EPS[k];
    if (!c) return;
    if (c.ser) return;
    items.push({ c, t: WTS[k] || 0 });
  });
  Object.keys(SLAST).forEach(sk => {
    const l = SLAST[sk],
      ep = EPS[l.k] || S.byKey[l.k],
      sr = S.byKey[sk];
    if (!ep || seenSer[sk]) return;
    seenSer[sk] = 1;
    const nx = !POS[l.k] && SEEN[l.k] && l.next && EPS[l.next],
      cur = nx || ep,
      lab = epLabel(cur);
    const card = Object.assign({}, sr || ep, {
      cont: true,
      ser: sk,
      cpos: POS[l.k] || 0,
      cdur: DUR[l.k] || ep.dur || 2700,
      clabel: POS[l.k] ? lab : nx ? t('Next episode') + ' · ' + lab : t('Next episode')
    });
    if (!sr) {
      card.key = ep.key;
    }
    items.push({ c: card, t: l.t });
  });
  return items
    .sort((a, b) => b.t - a.t)
    .slice(0, 16)
    .map(x => x.c);
}
const TRACE =
  '<svg class="trace" viewBox="0 0 400 300" preserveAspectRatio="xMaxYMin slice" aria-hidden="true"><g><path d="M120 58H230l26 26H400"/><path d="M120 72h70l18 18v40l22 22H400"/><path d="M300 0v40l20 20h80"/><path d="M340 300v-60l-24-24h-40l-20-20v-30"/><circle cx="256" cy="84" r="4"/><circle cx="230" cy="152" r="4"/><circle cx="256" cy="166" r="4"/></g><path class="pulse" d="M120 58H230l26 26H400"/><path class="pulse p2" d="M120 72h70l18 18v40l22 22H400"/></svg>';
Object.assign(PT, {
  'How did your provider send you the details?': 'Como é que o fornecedor te enviou os dados?',
  'A server, a username and a password': 'Um servidor, um utilizador e uma palavra-passe',
  'Also called an Xtream login': 'Também se chama login Xtream',
  'A link': 'Um link',
  'It ends in .m3u or .m3u8, or has get.php in it': 'Acaba em .m3u ou .m3u8, ou tem get.php no meio',
  'I have the message, I just want to paste it': 'Tenho a mensagem, só quero colá-la',
  'AWplayer finds the details in it': 'O AWplayer encontra os dados lá dentro',
  "I don't have one yet": 'Ainda não tenho',
  'Look around with free demo channels': 'Experimenta com canais de demonstração gratuitos',
  'Typing with the remote is slow: sign in with a code and add the list on your phone.':
    'Escrever com o comando é lento: entra com um código e adiciona a lista no telemóvel.'
});
function renderHome() {
  const box = $('#vHome');
  if (!S.sources.length) {
    box.innerHTML = `<div class="welcome"><div class="wmark">${ic('tv')}</div><h2>${t('Welcome to AWplayer')}</h2><p>${t('AWplayer plays the streams you give it — it comes with no channels. Add your own playlist, or look around with free test streams.')}</p>
    <h3 class="wq">${t('How did your provider send you the details?')}</h3>
    <div class="wacts wchoose"><button class="btn big wopt" id="wX">${ic('user')}<span><b>${t('A server, a username and a password')}</b><small>${t('Also called an Xtream login')}</small></span></button><button class="btn big wopt" id="wU">${ic('plus')}<span><b>${t('A link')}</b><small>${t('It ends in .m3u or .m3u8, or has get.php in it')}</small></span></button><button class="btn big wopt" id="wP">${ic('stack')}<span><b>${t('I have the message, I just want to paste it')}</b><small>${t('AWplayer finds the details in it')}</small></span></button><button class="btn big wopt ghost" id="wD">${ic('play')}<span><b>${t("I don't have one yet")}</b><small>${t('Look around with free demo channels')}</small></span></button></div>${S.set.tv && !C.user ? `<p class="mut whint">${ic('tv')} ${t('Typing with the remote is slow: sign in with a code and add the list on your phone.')}</p>` : ''}<div class="wacts wsmall"><button class="btn ghost" id="wS">${ic('gear')} ${t('Settings')}</button></div>${C.user ? `<p class="mut">${ic('user')} ${t('Signed in as')} <b>${esc(C.user.email || '')}</b> · ${t('Synced')}. ${t('Playlists you add here are saved to your account.')}</p>` : `<div class="wacts"><button class="btn big" id="wG">${ic('user')} ${t('Sign in with Google')}</button><button class="btn big ghost" id="wM">${ic('user')} ${t('Sign in with email')}</button><button class="btn big ghost" id="wC">${ic('tv')} ${t('Sign in with a code (TV)')}</button></div><p class="mut">${t('Your playlists are already in your Google account. Sign in to get them back.')}</p>`}</div>`;
    tourMaybe('welcome');
    $('#wX').onclick = () => addDialog('xt');
    $('#wU').onclick = () => addDialog('url');
    $('#wD').onclick = addDemo;
    $('#wP').onclick = () => {
      addDialog('xt');
      $('#pBox').hidden = false;
      $('#pText').focus();
    };
    $('#wS').onclick = settingsDialog;
    if ($('#wG')) {
      $('#wG').onclick = signInFlow;
      $('#wC').onclick = pairDialog;
      $('#wM').onclick = () => emailDialog();
    }
    return;
  }
  const n = k => S.vis.filter(c => c.kind === k).length,
    L = n('live'),
    M = n('vod'),
    Se = n('series'),
    src = curSrc() || {},
    a = S.acct,
    ld = S.loading;
  const cnt = (x, w) => (ld ? `<small>${t('Loading your playlist…')}</small>` : `<small>${seg(x, 'cnt')} ${w}</small>`);
  const exp =
    a && a.exp
      ? new Date(a.exp * 1000).toLocaleDateString(LANG === 'pt' ? 'pt-PT' : undefined, {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        })
      : a
        ? t('Never')
        : '';
  const cont = contList(),
    rec = S.recent
      .map(k => S.byKey[k])
      .filter(c => c && c.kind === 'live')
      .slice(0, 14);
  box.innerHTML = `<div class="hgrid">
    <button class="tile t-live" data-go="live">${TRACE}${ic('tv')}<b>${t('Live TV')}</b>${cnt(L, t('channels'))}</button>
    <button class="tile t-mov t-flix" data-go="flix">${TRACE}${ic('film')}<b>AW<span class="fxr">FLIX</span></b>${ld ? `<small>${t('Loading your playlist…')}</small>` : `<small>${seg(M, 'cnt')} ${t('movies')} · ${seg(Se, 'cnt')} ${t('series')}</small>`}<span class="fxchips"><span data-go2="movies">${ic('film')} ${t('Movies')}</span><span data-go2="series">${ic('series')} ${t('Series')}</span></span></button>
    <div class="minis">
      <button class="mini" data-go="guide">${ic('guide')}<span>${t('TV guide')}</span></button>
      <button class="mini" data-go="now">${ic('now')}<span>${t('On now')}</span></button>
      <button class="mini" data-go="sports">${ic('ball')}<span>${t('Games')}</span></button>
      <button class="mini" data-go="fav">${ic('star')}<span>${t('Favourites')}</span><small>${favList().length}</small></button>
      ${NATIVE && Capacitor.Plugins.ExtPlayer && Capacitor.Plugins.ExtPlayer.recSchedule ? `<button class="mini" data-go="recs">${ic('rec')}<span>${t('Recordings')}</span></button>` : `<button class="mini" data-go="search">${ic('search')}<span>${t('Search')}</span></button>`}
      <button class="mini" data-go="lists">${ic('stack')}<span>${t('Playlists')}</span><small>${S.sources.length}</small></button>
    </div>
    <div class="acct"><div class="ah">${ic('user')}<div><b>${esc(src.name || '')}</b><small>${src.type === 'xtream' ? 'Xtream' : 'M3U'}${a && a.status ? ' · ' + esc(a.status) : ''}</small></div><button class="ib" id="hRef" aria-label="${t('Refresh')}">${ic('refresh')}</button></div><button class="btn hprof" id="hProf"><span class="pfav sm" style="background:${profCur().color}">${esc(profCur().name.charAt(0).toUpperCase())}</span> ${esc(profCur().name)}${kidsOn() ? ` · ${t('Kids')}` : ''}</button>
      ${a ? `<dl><dt>${t('Expires')}</dt><dd>${esc(exp)}</dd><dt>${t('Connections')}</dt><dd>${esc(a.act != null ? a.act : '–')} / ${esc(a.max || '–')}</dd></dl>` : `<dl><dt>${t('Live TV')}</dt><dd>${fmtN(L)}</dd><dt>${t('Movies')}</dt><dd>${fmtN(M)}</dd></dl>`}
      ${S.loadErr ? `<p class="err">${esc(S.loadErr)}</p>` : ''}</div>
  </div>
  ${cont.length ? `<section class="hrow"><h3>${t('Continue watching')}</h3><div class="rail">${cont.map(posterHtml).join('')}</div></section>` : ''}
  ${rec.length ? `<section class="hrow"><h3>${t('Recent channels')}</h3><div class="rail chrail">${rec.map(c => `<button class="chc" data-k="${c.key}">${logoHtml(c)}<b>${seg(shownNum(c))}</b><span>${esc(c.name)}</span></button>`).join('')}</div></section>` : ''}`;
  $$('[data-go]', box).forEach(
    b =>
      (b.onclick = () => {
        const g = b.dataset.go;
        if (g === 'guide') openGuide();
        else if (g === 'now') nowDialog();
        else if (g === 'recs') recsDialog();
        else if (g === 'sports') sportsDialog();
        else if (g === 'lists') listsDialog();
        else if (g === 'settings') settingsDialog();
        else if (g === 'fav') {
          S.gsel.live = 'fav';
          go('live');
        } else if (g === 'search') openSearch('all');
        else go(g);
      })
  );
  $$('[data-go2]', box).forEach(
    x =>
      (x.onclick = e => {
        e.stopPropagation();
        S.fx = true;
        go(x.dataset.go2);
      })
  );
  $('#hRef').onclick = () => selectSource(S.srcId, true);
  $('#hProf').onclick = () => profilesDialog();
  if (!ld && M + Se + L > 0) tourMaybe('home');
  wireItems(box);
  $$('.chc', box).forEach(
    b =>
      (b.onclick = () => {
        const c = S.byKey[b.dataset.k];
        if (c) {
          S.gsel.live = 'recent';
          go('live');
          play(c);
        }
      })
  );
}

/* ---------- lists ---------- */
const logoHtml = c =>
  c.logo
    ? `<img loading="lazy" decoding="async" src="${esc(c.logo)}" alt="" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'lg',textContent:${esc(JSON.stringify((c.name || '?').charAt(0)))}}))">`
    : `<span class="lg">${esc((c.name || '?').charAt(0))}</span>`;
// "PT: RTP 1 HD" → "RTP 1 HD": the country tag providers put before every name only adds noise in the list
const chName = c => String(c.name || '').replace(/^\s*[A-Z]{2,3}\s*(?:[:|»\-]|\|\|)\s*(?=\S)/, '') || c.name;
function rowHtml(c) {
  const nn = nowNext(c),
    fav = S.favs.includes(c.key),
    n = shownNum(c),
    pr = nn && nn.now ? Math.round(((Date.now() - nn.now.s) / (nn.now.e - nn.now.s)) * 100) : 0;
  return `<div class="ch ${S.cur && S.cur.key === c.key ? 'on' : ''}" tabindex="0" data-k="${c.key}"><span class="n">${seg(n)}</span><span class="lgw">${logoHtml(c)}</span><div class="t"><b>${esc(chName(c))}</b><span>${nn && nn.now ? esc(nn.now.t) : esc(c.group || '')}</span>${nn && nn.now ? `<div class="pb"><i style="width:${pr}%"></i></div>` : ''}</div><span class="ctl2">${favEditing() ? `<button class="mv" data-mv="-1" data-k2="${c.key}" aria-label="Move up">${ic('up')}</button><button class="mv" data-mv="1" data-k2="${c.key}" aria-label="Move down">${ic('down')}</button>${S.group.startsWith('u:') ? `<button class="mv rmv" data-rm="${c.key}" aria-label="${t('Remove from list')}">${ic('close')}</button>` : ''}<span class="grip" data-g2="${c.key}" aria-hidden="true">${ic('grip')}</span>` : `<button class="star ${fav ? 'on' : ''}" data-s="${c.key}" aria-label="${t('Favourite')}">${ic(fav ? 'starF' : 'star')}</button>`}</span></div>`;
}
function posterHtml(c) {
  const pos = c.cont ? c.cpos : POS[c.key],
    ini = esc((c.name || '?').charAt(0)),
    fav = S.favs.includes(c.key);
  return `<div class="pc" tabindex="0" data-k="${c.key}"${c.cont ? ` data-cont="${esc(c.ser)}"` : ''}><div class="po">${c.logo ? `<img loading="lazy" decoding="async" src="${esc(c.logo)}" alt="" onerror="this.remove()">` : ''}<span class="lg">${ini}</span>${imdbOf(c) ? `<i class="rt imdb">IMDb ${c._im.toFixed(1).replace('.', LANG === 'pt' ? ',' : '.')}</i>` : c.rating ? `<i class="rt">${c.rating.toFixed(1).replace('.', LANG === 'pt' ? ',' : '.')}</i>` : ''}${fav ? `<i class="fv">${ic('starF')}</i>` : ''}${NEWEP && NEWEP[c.key] ? `<i class="newep">${NEWEP[c.key].n > 1 ? NEWEP[c.key].n + ' ' + t('new') : t('New')}</i>` : ''}${pos ? `<div class="pp"><i style="width:${Math.min(100, Math.round((pos / ((c.cont ? c.cdur : DUR[c.key]) || c.dur || 5400)) * 100))}%"></i></div>` : ''}${SEEN[c.key] && !pos && !c.cont ? `<i class="seen">${ic('check')}</i>` : ''}${c.cont && c.clabel ? `<i class="nxt ${pos ? 'up' : ''}">${esc(c.clabel)}</i>` : ''}</div><b>${esc(c.name)}</b></div>`;
}
function wireItems(box) {
  $$('.ch', box).forEach(r => {
    r.onclick = e => {
      if (e.target.closest('.star') || e.target.closest('.mv') || e.target.closest('.grip')) return;
      if (favEditing()) {
        liftRow(r);
        return;
      }
      pick(S.byKey[r.dataset.k]);
    };
    r.onkeydown = e => {
      if (e.target !== r) return; // the star and the arrows inside the row do their own job
      if (favEditing()) {
        if (e.key === 'Enter') {
          e.preventDefault();
          liftRow(r);
          return;
        }
        if (r.classList.contains('lift') && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
          e.preventDefault();
          moveFav(r.dataset.k, e.key === 'ArrowUp' ? -1 : 1, true);
          return;
        }
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        pick(S.byKey[r.dataset.k]);
      }
    };
  });
  $$('.grip', box).forEach(g => (g.onpointerdown = e => dragFav(e, g.closest('.ch'))));
  $$('.ch', box).forEach(
    r =>
      (r.oncontextmenu = e => {
        e.preventDefault();
        const c = S.byKey[r.dataset.k];
        if (c && c.kind === 'live') addToListDialog(c);
      })
  );
  $$('.pc', box).forEach(r => {
    r.onclick = () => {
      const sk = r.dataset.cont,
        it = S.byKey[r.dataset.k] || EPS[r.dataset.k];
      if (sk && S.byKey[sk]) {
        S.autoResume = true;
        openDetail(S.byKey[sk]);
        return;
      }
      if (it && it.ser) {
        const sr = S.byKey[it.ser];
        if (sr) openDetail(sr);
        enterFsFor(it);
      } else openDetail(it);
    };
    r.onkeydown = e => {
      // OK on the card's own buttons (ⓘ / ⋯ in "Continue watching") must press that button, not open the card
      if (e.key === 'Enter' && e.target === r) {
        e.preventDefault();
        r.click();
      }
    };
  });
  $$('.star', box).forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        toggleFav(S.byKey[b.dataset.s]);
      })
  );
  $$('.rmv', box).forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        const UL = curUList();
        if (UL) {
          UL.keys = UL.keys.filter(x => x !== b.dataset.rm);
          saveLists();
          renderBrowse();
        }
      })
  );
  $$('.mv:not(.rmv)', box).forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        moveFav(b.dataset.k2, +b.dataset.mv);
        const f = $(`.mv[data-k2="${b.dataset.k2}"][data-mv="${b.dataset.mv}"]`);
        if (f) f.focus();
      })
  );
}
function pick(c) {
  if (!c) return;
  if (c.kind !== 'live') {
    openDetail(c);
    return;
  }
  if (S.view !== 'browse') {
    enterFsFor(c);
    return;
  }
  if (S.cur && S.cur.key === c.key && $('#msg').hidden) enterFs();
  else play(c);
}

// ===== src/10-browse.js =====
/* ---------- browse (live / movies / series) ---------- */
const tabOf = g =>
  g === '_vod' || g.startsWith('v:') ? 'vod' : g === '_series' || g.startsWith('s:') ? 'series' : 'live';
function catItems(tab) {
  const k = kindOf(tab),
    o = {},
    H = new Set(S.set.hidden || []),
    L = lockedSet();
  let n = 0;
  S.channels.forEach(c => {
    if (c.kind !== k) return;
    const g = c.group || '—',
      gk = k + ':' + g;
    if (H.has(gk)) return;
    if (!L.has(gk) || S.unlocked) n++;
    o[g] = (o[g] || 0) + 1;
  });
  const favN = favList().filter(c => c.kind === k).length,
    pre = tab === 'live' ? 'g:' : tab === 'vod' ? 'v:' : 's:';
  const head =
    tab === 'live'
      ? [
          { id: 'all', label: t('All channels'), n },
          { id: 'fav', label: t('Favourites'), n: favN, icon: 'star' },
          {
            id: 'recent',
            label: t('Recent'),
            n: S.recent.filter(x => S.byKey[x] && S.byKey[x].kind === 'live').length,
            icon: 'clock'
          }
        ].concat(
          S.lists.map(L => ({
            id: 'u:' + L.id,
            label: L.name,
            n: L.keys.filter(x => S.byKey[x]).length,
            icon: 'stack'
          })),
          [{ id: 'newlist', label: t('New list'), n: '', icon: 'plus' }],
          [{ id: 'sep', label: t('Categories'), n: '' }]
        )
      : [
          { id: GDEF[tab], label: t('All'), n },
          { id: 'fav', label: t('Favourites'), n: favN, icon: 'star' }
        ];
  return head.concat(
    Object.keys(o).map(g => ({ id: pre + g, label: g, n: o[g], icon: L.has(k + ':' + g) && !S.unlocked ? 'lock' : '' }))
  );
}
function renderBrowse() {
  const ag = document.activeElement && document.activeElement.closest('#groups .cats button'),
    agId = ag && ag.dataset.g,
    agTop = $('#groups').scrollTop;
  const items = catItems(S.mode),
    cur = items.find(x => x.id === S.group) || items[0];
  const item = it =>
    it.id === 'sep'
      ? `<p class="gsep">${esc(it.label)}</p>`
      : `<button data-g="${esc(it.id)}" class="${S.group === it.id ? 'on' : ''}">${it.icon ? ic(it.icon) : ''}<span>${esc(it.label)}</span><small>${it.n === '' ? '' : fmtN(it.n)}</small></button>`;
  $('#groups').innerHTML =
    (items.length > 14
      ? `<label class="gq">${ic('search')}<input id="gq" placeholder="${t('Filter categories…')}"></label>`
      : '') + `<div class="cats">${items.map(item).join('')}</div>`;
  $('#catBtn').innerHTML =
    `${ic('list')}<span>${esc(cur ? cur.label : '')}</span><small>${cur ? fmtN(cur.n) : ''}</small>${ic('down')}`;
  const pickG = id => {
    if (id === 'newlist') {
      newListDialog(L => {
        S.group = 'u:' + L.id;
        S.gsel.live = S.group;
        LS.set('ap.gsel', S.gsel);
        renderBrowse();
      });
      return;
    }
    const it = items.find(x => x.id === id);
    if (it && it.icon === 'lock') {
      askPin(() => {
        S.unlocked = true;
        refreshVis();
        S.group = id;
        S.gsel[S.mode] = id;
        LS.set('ap.gsel', S.gsel);
        S.shown = 250;
        renderBrowse();
      });
      return;
    }
    S.group = id;
    S.gsel[S.mode] = id;
    LS.set('ap.gsel', S.gsel);
    S.shown = 250;
    renderBrowse();
    $('#list').scrollTop = 0;
    // with the remote, choosing a category goes on to its channels
    if (S.set.tv && lastInput === 'key') {
      const f = $('#list .ch, #list .pc');
      if (f) f.focus({ preventScroll: true });
    }
  };
  $$('#groups .cats button').forEach(b => {
    b.onclick = () => pickG(b.dataset.g);
    if (b.dataset.g === agId) b.focus({ preventScroll: true });
  });
  $('#groups').scrollTop = agTop;
  const gq = $('#gq');
  if (gq)
    gq.oninput = () => {
      const q = gq.value.trim().toLowerCase();
      $$('#groups .cats button').forEach(
        b => (b.style.display = !q || b.textContent.toLowerCase().includes(q) ? '' : 'none')
      );
    };
  $('#catBtn').onclick = () => {
    openDlg(
      `<h2>${t('Categories')}</h2><label class="gq">${ic('search')}<input id="dq" placeholder="${t('Filter categories…')}"></label><div class="catlist">${items.map(item).join('')}</div><div class="row"><button class="btn" id="dx">OK</button></div>`,
      'sheet'
    );
    const f = () => {
      const q = $('#dq').value.trim().toLowerCase();
      $$('.catlist button', dlg).forEach(
        b => (b.style.display = !q || b.textContent.toLowerCase().includes(q) ? '' : 'none')
      );
    };
    $('#dq').oninput = f;
    $('#dx').onclick = () => dlg.close();
    $$('.catlist button', dlg).forEach(
      b =>
        (b.onclick = () => {
          dlg.close();
          pickG(b.dataset.g);
        })
    );
    const on = $('.catlist button.on', dlg);
    if (on) on.scrollIntoView({ block: 'center' });
  };
  renderList();
  if (S.mode === 'live') {
    if (S.cur) showInfo(S.cur);
    else $('#info').innerHTML = sideEmpty();
  }
}
const sideEmpty = () => `<div class="sempty">${ic('tv')}<p>${t('Pick a channel')}</p></div>`;
// Drawing the list again (a star, the guide arriving, a quiet refresh) keeps the remote where it was
function renderList() {
  const box = $('#list'),
    ae = document.activeElement,
    row = ae && ae.closest('#list .ch, #list .pc');
  if (!row) return drawList();
  const at = $$('.ch, .pc', box).indexOf(row),
    k = row.dataset.k,
    star = ae.matches('.star'),
    top = box.scrollTop;
  drawList();
  const rows = $$('.ch, .pc', box),
    r = rows.find(x => x.dataset.k === k) || rows[Math.min(at, rows.length - 1)];
  if (!r) return;
  box.scrollTop = top;
  ((star && r.dataset.k === k && $('.star', r)) || r).focus({ preventScroll: true });
}
function drawList() {
  const box = $('#list'),
    l = filtered(),
    grid = S.mode !== 'live';
  box.classList.toggle('grid', grid);
  if (S.loading && !S.channels.length) {
    box.innerHTML = `<div class="empty"><div class="ld"></div><p>${t('Loading your playlist…')}</p></div>`;
    return;
  }
  if (!l.length && S.group === 'fav' && S.mode === 'live' && !S.q.trim()) {
    box.classList.remove('grid', 'vhome');
    box.innerHTML = `<div class="empty">${ic('star')}<h3>${t('No favourites yet')}</h3><p>${t('Tap the star next to a channel, or import a list.')}</p><button class="btn p" id="favIo">${ic('stack')} ${t('Import favourites')}</button></div>`;
    $('#favIo', box).onclick = favsDialog;
    return;
  }
  if (!l.length && S.group.startsWith('u:') && !S.q.trim()) {
    const UL0 = curUList();
    box.innerHTML = `<div class="empty">${ic('stack')}<h3>${esc(UL0 ? UL0.name : '')}</h3><p>${t('This list is empty. Open a channel and use “Add to list”, or long-press a channel.')}</p><button class="btn" id="ulDel0">${ic('close')} ${t('Delete list')}</button></div>`;
    $('#ulDel0', box).onclick = () => {
      S.lists = S.lists.filter(x => x !== UL0);
      saveLists();
      S.group = 'all';
      S.gsel.live = 'all';
      renderBrowse();
    };
    return;
  }
  if (!l.length) {
    box.innerHTML = `<div class="empty"><h3>${t('Nothing found')}</h3></div>`;
    return;
  }
  clearInterval(heroT);
  box.classList.remove('vhome');
  if (grid && !S.q.trim() && S.group === GDEF[S.mode]) {
    box.classList.remove('grid');
    box.classList.add('vhome');
    vodHome(box);
    return;
  }
  let L2 = l;
  const so = S.sort[S.mode] || 'def';
  if (grid && so !== 'def') {
    L2 = l.slice();
    if (so === 'az') L2.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    else if (so === 'new') L2.sort((a, b) => (b.added || 0) - (a.added || 0));
    else if (so === 'rate') L2.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }
  const cur = grid ? catItems(S.mode).find(x => x.id === S.group.replace('!', '')) : null;
  const UL = curUList();
  const ftools =
    !grid && isOrdList(S.group) && !S.q.trim()
      ? `<div class="ftools"><b>${esc(UL ? UL.name : t('Favourites'))}</b><small>${fmtN(l.length)}</small><span class="gap"></span>${S.favEdit ? `<span class="mut fhint">${t(isTouch() ? 'Drag ⋮⋮ or use the arrows' : 'OK picks a channel, ▲ ▼ move it, OK drops it')}</span>` : ''}${UL ? `<button class="btn sm" id="ulRen">${ic('edit')} ${t('Rename')}</button><button class="btn sm" id="ulDel">${ic('close')} ${t('Delete list')}</button>` : `<button class="btn sm" id="favIo" aria-label="${t('Import / export favourites')}" title="${t('Import / export favourites')}">${ic('stack')} ${t('Import / export')}</button>`}<button class="btn sm ${S.favEdit ? 'p' : ''}" id="favEd">${ic(S.favEdit ? 'check' : 'edit')} ${t(S.favEdit ? 'Done' : 'Edit order')}</button></div>`
      : '';
  box.innerHTML =
    ftools +
    (grid
      ? `<div class="ltools"><b>${esc(cur ? cur.label : t('Search'))}</b><small>${fmtN(l.length)}</small><span class="gap"></span><button class="btn sm" id="sortB">${ic('sort')} ${t(SORTS[so])}</button></div>`
      : '') +
    L2.slice(0, S.shown)
      .map(grid ? posterHtml : rowHtml)
      .join('') +
    (l.length > S.shown
      ? `<button class="more" id="more">${t('Show more')} (${fmtN(l.length - S.shown)})</button>`
      : '');
  wireItems(box);
  const m = $('#more', box);
  if (m)
    m.onclick = () => {
      // add the next ones below instead of drawing the whole list again
      const from = S.shown,
        add = document.createElement('div');
      S.shown += 250;
      add.innerHTML = L2.slice(from, S.shown)
        .map(grid ? posterHtml : rowHtml)
        .join('');
      wireItems(add);
      const first = add.firstElementChild;
      m.before(...add.childNodes);
      if (l.length > S.shown) m.innerHTML = `${t('Show more')} (${fmtN(l.length - S.shown)})`;
      else m.remove();
      if (first && lastInput === 'key') goRow(first);
    };
  const fio = $('#favIo', box);
  if (fio) fio.onclick = favsDialog;
  const ur = $('#ulRen', box);
  if (ur) ur.onclick = () => newListDialog(() => renderBrowse(), UL);
  const ud = $('#ulDel', box);
  if (ud)
    ud.onclick = () => {
      openDlg(
        `<h2>${t('Delete list')}</h2><p>${esc(UL.name)}</p><div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="dy">${t('Delete')}</button></div>`
      );
      $('#dx').onclick = () => dlg.close();
      $('#dy').onclick = () => {
        dlg.close();
        S.lists = S.lists.filter(x => x !== UL);
        saveLists();
        S.group = 'fav';
        S.gsel.live = 'fav';
        LS.set('ap.gsel', S.gsel);
        renderBrowse();
      };
    };
  const fe = $('#favEd', box);
  if (fe)
    fe.onclick = () => {
      S.favEdit = !S.favEdit;
      renderList();
      const b = $('#favEd');
      if (b) b.focus();
    };
  const sb = $('#sortB', box);
  if (sb)
    sb.onclick = () => {
      const ks = Object.keys(SORTS);
      S.sort[S.mode] = ks[(ks.indexOf(so) + 1) % ks.length];
      renderList();
      $('#sortB').focus();
    };
}
function filtered() {
  const q = fold(S.q.trim());
  if (!q) return baseList();
  const k = kindOf(S.mode);
  return S.vis.filter(c => c.kind === k && (lname(c).includes(q) || String(shownNum(c)) === q));
}
const SORTS = { def: 'Default order', az: 'A–Z', new: 'Recently added', rate: 'Top rated' };
let heroT = 0;
function vodHome(box) {
  const k = kindOf(S.mode),
    all = S.vis.filter(c => c.kind === k);
  let top = all
    .filter(c => c.rating > 0 && c.logo)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 10);
  if (top.length < 4)
    top = all
      .filter(c => c.logo)
      .sort((a, b) => (b.added || 0) - (a.added || 0))
      .slice(0, 10);
  const rows = [
    [t('Continue watching'), contList().filter(c => c.kind === k || (k === 'series' && c.ser)), ''],
    [t('Favourites'), favList().filter(c => c.kind === k), 'fav'],
    [
      t('Recently added'),
      all
        .slice()
        .sort((a, b) => (b.added || 0) - (a.added || 0))
        .slice(0, 24),
      'new'
    ]
  ];
  const byG = groupBy(all, c => c.group || '—');
  catItems(S.mode)
    .filter(x => !['fav', GDEF[S.mode]].includes(x.id) && x.icon !== 'lock')
    .slice(0, 16)
    .forEach(g => rows.push([g.label, (byG.get(g.id.slice(2)) || []).slice(0, 24), g.id, g.n]));
  box.innerHTML =
    (top.length
      ? `<div class="hero" id="hero">${top.map((c, i) => `<div class="hs ${i ? '' : 'on'}" data-k="${c.key}"><div class="hbg" style="background-image:url('${esc(c.logo).replace(/'/g, '%27')}')"></div><div class="hpo"><img src="${esc(c.logo)}" alt="" onerror="this.remove()"><span class="hn">${i + 1}</span></div><div class="hi"><h3>${esc(c.name)}</h3><div class="chips">${c.rating ? `<span>★ ${c.rating.toFixed(1)}</span>` : ''}<span>${esc(c.group || '')}</span></div><div class="hacts"><button class="btn p" data-hp="${c.key}">${ic('play')} ${t('Watch')}</button><button class="btn" data-hd="${c.key}">${ic('info')} ${t('Details')}</button></div></div></div>`).join('')}<div class="hdots">${top.map((c, i) => `<button data-hi="${i}" class="${i ? '' : 'on'}" aria-label="${i + 1}"></button>`).join('')}</div></div>`
      : '') +
      rows
        .filter(r => r[1].length)
        .map(
          r =>
            `<section class="hrow vrow"><div class="rh"><h3>${esc(r[0])} <small>${fmtN(r[3] || r[1].length)}</small></h3>${r[2] && r[2] !== 'new' ? `<button class="seeall" data-g="${esc(r[2])}">${t('See all')}</button>` : r[2] === 'new' ? `<button class="seeall" data-sort="new">${t('See all')}</button>` : ''}</div><div class="rail">${r[1].map(posterHtml).join('')}</div></section>`
        )
        .join('') || `<div class="empty"><h3>${t('Nothing found')}</h3></div>`;
  wireItems(box);
  const slides = $$('.hs', box),
    dots = $$('.hdots button', box);
  let hi = 0;
  const show = n => {
    hi = (n + slides.length) % slides.length;
    slides.forEach((x, i) => x.classList.toggle('on', i === hi));
    dots.forEach((x, i) => x.classList.toggle('on', i === hi));
  };
  dots.forEach(
    d =>
      (d.onclick = () => {
        show(+d.dataset.hi);
        clearInterval(heroT);
      })
  );
  $$('[data-hp]', box).forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        const c = S.byKey[b.dataset.hp];
        c.seriesId ? openDetail(c) : enterFsFor(c);
      })
  );
  $$('[data-hd]', box).forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        openDetail(S.byKey[b.dataset.hd]);
      })
  );
  slides.forEach(x => {
    x.onclick = () => openDetail(S.byKey[x.dataset.k]);
    x.addEventListener('focusin', () => clearInterval(heroT));
  });
  if (slides.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    heroT = setInterval(() => {
      if (S.view === 'browse' && document.visibilityState === 'visible') show(hi + 1);
    }, 7000);
  let sx = null;
  const hero = $('#hero', box);
  if (hero) {
    hero.addEventListener(
      'touchstart',
      e => {
        sx = e.touches[0].clientX;
      },
      { passive: true }
    );
    hero.addEventListener('touchend', e => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx;
      sx = null;
      if (Math.abs(dx) > 50) {
        show(hi + (dx < 0 ? 1 : -1));
        clearInterval(heroT);
      }
    });
  }
  $$('.seeall', box).forEach(
    b =>
      (b.onclick = () => {
        if (b.dataset.sort) {
          S.sort[S.mode] = 'new';
          S.group = GDEF[S.mode] + '!';
        } else {
          S.group = b.dataset.g;
          S.gsel[S.mode] = S.group;
        }
        S.shown = 250;
        renderBrowse();
        $('#list').scrollTop = 0;
      })
  );
}
function renderSearch() {
  imdbLoad();
  const box = $('#sres'),
    q = fold(S.q.trim());
  if (q.length < 2) {
    box.innerHTML = `<div class="empty">${ic('search')}<p>${t('Type at least 2 letters')}</p></div>`;
    return;
  }
  const kinds = S.qs === 'flix' ? ['vod', 'series'] : S.qs === 'live' ? ['live'] : ['live', 'vod', 'series'],
    res = searchItems(S.q, kinds),
    sec = (k, label, f) => {
      const a = res.filter(c => c.kind === k);
      return a.length
        ? `<section class="hrow"><h3>${label} <small>${fmtN(a.length)}</small></h3>${k === 'live' ? `<div class="slist">${a.slice(0, 60).map(rowHtml).join('')}</div>` : `<div class="rail">${a.slice(0, 40).map(posterHtml).join('')}</div>`}</section>`
        : '';
    };
  box.innerHTML =
    sec('live', t('Live TV')) + sec('vod', t('Movies')) + sec('series', t('Series')) ||
    `<div class="empty"><h3>${t('Nothing found')}</h3></div>`;
  wireItems(box);
}
function render() {
  renderHeader();
  if (S.view === 'home') renderHome();
  else if (S.view === 'browse') renderBrowse();
  else if (S.view === 'search') renderSearch();
  else if (S.view === 'flix') renderFlix();
  else if (S.view === 'detail' && !$('#vDetail').innerHTML) renderDetailShell();
  updateFavBtn();
}

// ===== src/11-detail.js =====
/* ---------- detail page (movies & series) ---------- */
async function openDetail(c) {
  if (!c) return;
  S.fxSn = '';
  S.fxTabD = '';
  S.detail = c;
  S.dinfo = null;
  S.deps = null;
  $('#vDetail').innerHTML = '';
  go('detail');
  loadDetail(c);
}
function xbase() {
  const s = curSrc();
  return s && s.type === 'xtream' ? { s, base: s.server.replace(/\/+$/, ''), q: encodeURIComponent } : null;
}
async function loadDetail(c) {
  const x = xbase();
  if (!x || (!c.vodId && !c.seriesId)) {
    S.dinfo = {};
    renderDetailShell();
    return;
  }
  const url = (id, ser) =>
    `${x.base}/player_api.php?username=${x.q(x.s.user)}&password=${x.q(x.s.pass)}&action=${ser ? 'get_series_info&series_id=' + x.q(id) : 'get_vod_info&vod_id=' + x.q(id)}`;
  // one retry: providers often drop the first request after a while without use
  const get = async (id, ser) => {
    try {
      return await fetchJson(url(id, ser));
    } catch (e) {
      await new Promise(r => setTimeout(r, 800));
      return fetchJson(url(id, ser));
    }
  };
  // some providers answer episodes as a list instead of { season: [...] }
  const seasonsOf = ep => {
    if (!ep || typeof ep !== 'object') return {};
    if (!Array.isArray(ep)) return ep;
    if (ep.every(Array.isArray))
      return Object.fromEntries(ep.map((l, i) => [String((l[0] && l[0].season) || i + 1), l]));
    const o = {};
    ep.forEach(e => e && (o[String(e.season || 1)] = o[String(e.season || 1)] || []).push(e));
    return o;
  };
  const hasEps = o => Object.values(o).some(l => Array.isArray(l) && l.length);
  let d = null,
    err = null;
  try {
    d = await get(c.seriesId || c.vodId, !!c.seriesId);
  } catch (e) {
    err = e;
  }
  // a series with no episodes (or that failed): the playlist often has the same title again
  // (another quality or language) under another id, so try those before giving up
  if (c.seriesId && !(d && hasEps(seasonsOf(d.episodes)))) {
    const k = imdbNorm(c.name);
    const alts = (S.channels || [])
      .filter(o => o !== c && o.seriesId && o.seriesId !== c.seriesId && imdbNorm(o.name) === k)
      .slice(0, 4);
    for (const o of alts) {
      if (S.detail !== c) return;
      try {
        const a = await get(o.seriesId, true);
        if (a && hasEps(seasonsOf(a.episodes))) {
          d = Object.assign({}, a, {
            info: d && d.info && !Array.isArray(d.info) && Object.keys(d.info).length ? d.info : a.info
          });
          err = null;
          break;
        }
      } catch (e) {}
    }
  }
  if (S.detail !== c) return;
  if (d) {
    S.dinfo = d.info && !Array.isArray(d.info) ? d.info : {};
    if (S.dinfo.genre && !c.genre && GEN[c.key] !== S.dinfo.genre) {
      GEN[c.key] = S.dinfo.genre;
      saveGen();
    }
    if (c.seriesId) S.deps = seasonsOf(d.episodes);
    if (S.dinfo.duration_secs) c.dur = +S.dinfo.duration_secs;
  } else S.dinfo = { err: (err && err.message) || '?' };
  if (S.view === 'detail') renderDetailShell();
  if (S.autoResume && S.detail === c) {
    S.autoResume = false;
    const x = c.seriesId ? serResume(c) : null;
    if (x) enterFsFor(x.ep);
  }
}
// where to continue a series: the episode in progress, else the one after the last finished, else the first
function serResume(c) {
  if (!S.deps || S.detail !== c) return null;
  const ss = Object.keys(S.deps).sort((a, b) => a - b);
  if (!ss.length) return null;
  const all = [];
  ss.forEach(sn => (S.deps[sn] || []).forEach((e, n) => all.push({ sn, n, ep: epObj(c, sn, e, n) })));
  const last = SLAST[c.key];
  let i = last ? all.findIndex(x => x.ep.key === last.k) : -1;
  if (i < 0) {
    const w = all
      .map((x, j) => (SEEN[x.ep.key] || POS[x.ep.key] ? j : -1))
      .filter(j => j > -1)
      .pop();
    i = w == null ? -1 : w;
  }
  if (i < 0) return Object.assign({ first: true }, all[0]);
  const x = all[i];
  if (POS[x.ep.key]) return Object.assign({ resume: POS[x.ep.key] }, x);
  if (!SEEN[x.ep.key]) return Object.assign({ cont: true }, x); // not finished: the same episode, never the next one
  return all[i + 1] ? Object.assign({ next: true }, all[i + 1]) : Object.assign({ again: true }, all[0]);
}
function serPlayBtn(c) {
  const x = serResume(c);
  if (!x) return '';
  const lab = epLabel(x.ep);
  return `<button class="btn p big" id="dSer">${ic('play')} ${x.resume ? t('Resume') + ' ' + lab : t('Watch') + ' ' + lab}</button>`;
}
function renderDetailShell() {
  const c = S.detail;
  if (!c) return;
  if (S.fx) {
    renderFxDetail(c);
    return;
  }
  const i = S.dinfo || {},
    box = $('#vDetail');
  const img = i.movie_image || i.cover_big || i.cover || c.logo || '',
    back = (Array.isArray(i.backdrop_path) ? i.backdrop_path[0] : i.backdrop_path) || img;
  const year = (i.releasedate || i.releaseDate || i.release_date || '').slice(0, 4),
    rating = parseFloat(i.rating) || 0;
  const chips = [year, i.genre, i.duration, rating ? '★ ' + rating.toFixed(1) : ''].filter(Boolean),
    fav = S.favs.includes(c.key),
    pos = POS[c.key];
  const seasons = S.deps ? Object.keys(S.deps).sort((a, b) => a - b) : [];
  box.innerHTML = `<div class="dbg" style="${back ? `background-image:url('${esc(back).replace(/'/g, '%27')}')` : ''}"></div><div class="dwrap">
    <div class="dpost">${img ? `<img src="${esc(img)}" alt="" onerror="this.remove()">` : ''}<span class="lg">${esc((c.name || '?').charAt(0))}</span></div>
    <div class="dinfo"><h2>${esc(c.name)}</h2>${chips.length ? `<div class="chips">${chips.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}
      ${S.dinfo == null ? `<p class="mut">${t('Loading…')}</p>` : i.plot || i.description ? `<p class="plot">${esc(i.plot || i.description)}</p>` : `<p class="mut">${t('No details from the provider')}</p>`}
      ${i.cast ? `<p class="cast">${esc(i.cast)}</p>` : ''}
      ${S.dinfo && (i.err || (c.seriesId && !seasons.length)) ? `<p class="mut">${i.err ? t('Could not reach the provider') + ' (' + esc(i.err) + ').' : t('The provider sent no episodes for this series.')}</p><button class="btn" id="dRetry">${t('Try again')}</button>` : ''}
      <div class="dacts">${c.seriesId ? serPlayBtn(c) : `<button class="btn p big" id="dPlay">${ic('play')} ${pos ? t('Resume') + ' ' + fmtT(pos) : t('Watch')}</button>`}${c.seriesId ? '' : `<button class="btn big" id="dSeen">${ic('check')} ${SEEN[c.key] ? t('Watched') : t('Mark as watched')}</button>`}<button class="btn big ${fav ? 'on' : ''}" id="dFav">${ic(fav ? 'starF' : 'star')} ${fav ? t('In favourites') : t('Add favourite')}</button></div>
      ${seasons.length ? `<div class="seas">${seasons.map((s, n) => `<button data-sn="${esc(s)}" class="${n === 0 ? 'on' : ''}">${t('Season')} ${esc(s)}</button>`).join('')}</div><div class="eps" id="eps"></div>` : ''}
    </div></div>`;
  const p = $('#dPlay');
  if (p)
    p.onclick = () => {
      enterFsFor(c);
    };
  const ds = $('#dSeen');
  if (ds)
    ds.onclick = () => {
      markSeen(c, !SEEN[c.key]);
      renderDetailShell();
    };
  const sp = $('#dSer');
  if (sp)
    sp.onclick = () => {
      const x = serResume(c);
      if (x) enterFsFor(x.ep);
    };
  const rt = $('#dRetry');
  if (rt)
    rt.onclick = () => {
      S.dinfo = null;
      S.deps = null;
      renderDetailShell();
      loadDetail(c);
    };
  $('#dFav').onclick = () => {
    toggleFav(c);
    renderDetailShell();
  };
  if (seasons.length) {
    const draw = sn => {
      $$('.seas button').forEach(b => b.classList.toggle('on', b.dataset.sn === sn));
      $('#eps').innerHTML = (S.deps[sn] || [])
        .map((e, n) => {
          const ep = epObj(c, sn, e, n),
            ps = POS[ep.key],
            dn = DUR[ep.key] || ep.dur || 2700;
          return `<button class="ep ${SEEN[ep.key] && !ps ? 'seen' : ''}" data-i="${n}">${e.info && e.info.movie_image ? `<img loading="lazy" decoding="async" src="${esc(e.info.movie_image)}" alt="" onerror="this.remove()">` : `<span class="en">${esc(e.episode_num || n + 1)}</span>`}<span class="et"><b>${t('Episode')} ${esc(e.episode_num || n + 1)}</b><span>${esc(e.title || '')}</span>${e.info && e.info.plot ? `<span class="eplot">${esc(e.info.plot)}</span>` : ''}${ps ? `<i class="epp" style="width:${Math.max(4, Math.min(100, Math.round((ps / dn) * 100)))}%"></i>` : ''}</span>${SEEN[ep.key] && !ps ? `<i class="epseen">${ic('check')}</i>` : ic('play')}</button>`;
        })
        .join('');
      $$('#eps .ep').forEach(
        b =>
          (b.onclick = () => {
            const e = S.deps[sn][+b.dataset.i];
            enterFsFor(epObj(c, sn, e, +b.dataset.i));
          })
      );
    };
    $$('.seas button').forEach(b => (b.onclick = () => draw(b.dataset.sn)));
    const rs = serResume(c);
    draw(rs && seasons.includes(String(rs.sn)) ? String(rs.sn) : seasons[0]);
  }
}
function epObj(c, sn, e, n) {
  const x = xbase();
  const url = `${x.base}/series/${x.q(x.s.user)}/${x.q(x.s.pass)}/${e.id}.${e.container_extension || 'mp4'}`;
  return {
    name: `${c.name} · S${sn}E${e.episode_num || n + 1}`,
    logo: c.logo,
    group: c.group,
    url,
    kind: 'vod',
    num: 0,
    key: hash(c.name + '|' + url),
    dur: (e.info && +e.info.duration_secs) || 0,
    ser: c.key,
    sn,
    n
  };
}
function enterFsFor(c) {
  if (c.kind !== 'live' && !S.byKey[c.key]) {
    S.byKey[c.key] = c;
    EPS[c.key] = c;
    const ks = Object.keys(EPS);
    if (ks.length > 60) delete EPS[ks[0]];
    LS.set('ap.eps', EPS);
  }
  const p = play(c);
  if (S.cur === c) enterFs();
  else p.then(() => S.cur === c && enterFs()); // plan still being checked: go full screen once it plays
}

// ===== src/12-favourites-guide.js =====
/* ---------- favourites ---------- */
function toggleFav(c) {
  if (!c) return;
  const i = S.favs.indexOf(c.key);
  if (i < 0) {
    S.favs.push(c.key);
    toast(
      t('Added to favourites') +
        (S.set.numberMode === 'favs' && c.kind === 'live'
          ? ` · ${favList().filter(x => x.kind === 'live').length}`
          : '')
    );
  } else {
    S.favs.splice(i, 1);
    toast(t('Removed from favourites'));
  }
  LS.set('ap.favs', S.favs);
  if (S.view !== 'detail') render();
  updateFavBtn();
}
function askPin(ok) {
  openDlg(
    `<h2>${ic('lock')} ${t('Enter PIN')}</h2><input id="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="off"><div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="pOk">OK</button></div>`
  );
  const go2 = () => {
    if ($('#pin').value === String(S.set.pin || '')) {
      dlg.close();
      ok();
    } else {
      toast(t('Wrong PIN'));
      $('#pin').value = '';
    }
  };
  $('#pOk').onclick = go2;
  $('#pin').onkeydown = e => {
    if (e.key === 'Enter') go2();
  };
  $('#dx').onclick = () => dlg.close();
  setTimeout(() => $('#pin').focus(), 50);
}
function catsDialog() {
  const H = new Set(S.set.hidden || []),
    L = new Set(S.set.locked || []),
    gs = {};
  S.channels.forEach(c => {
    gs[gkey(c)] = (gs[gkey(c)] || 0) + 1;
  });
  const lab = { live: t('Live TV'), vod: t('Movies'), series: t('Series') },
    keys = Object.keys(gs).sort();
  openDlg(
    `<h2>${t('Manage categories')}</h2><label class="gq">${ic('search')}<input id="cq" placeholder="${t('Filter categories…')}"></label><div class="catm">${keys
      .map(k => {
        const [kd, ...g] = k.split(':');
        return `<div class="cm" data-n="${esc(k.toLowerCase())}"><span><b>${esc(g.join(':'))}</b><small>${lab[kd]} · ${gs[k]}</small></span><label class="tg"><input type="checkbox" data-h="${esc(k)}" ${H.has(k) ? 'checked' : ''}>${t('Hide')}</label><label class="tg"><input type="checkbox" data-l="${esc(k)}" ${L.has(k) ? 'checked' : ''} ${S.set.pin ? '' : 'disabled'}>${ic('lock')}</label></div>`;
      })
      .join('')}</div><div class="row"><button class="btn p" id="dx">OK</button></div>`
  );
  $('#cq').oninput = () => {
    const q = $('#cq').value.trim().toLowerCase();
    $$('.cm', dlg).forEach(r => (r.style.display = !q || r.dataset.n.includes(q) ? '' : 'none'));
  };
  $$('[data-h]', dlg).forEach(
    x =>
      (x.onchange = () => {
        const a = new Set(S.set.hidden || []);
        x.checked ? a.add(x.dataset.h) : a.delete(x.dataset.h);
        S.set.hidden = [...a];
        saveSet();
        refreshVis();
      })
  );
  $$('[data-l]', dlg).forEach(
    x =>
      (x.onchange = () => {
        const a = new Set(S.set.locked || []);
        x.checked ? a.add(x.dataset.l) : a.delete(x.dataset.l);
        S.set.locked = [...a];
        saveSet();
        refreshVis();
      })
  );
  $('#dx').onclick = () => {
    dlg.close();
    render();
  };
}
const ADULT = /adult|xxx|porn|\+ ?18|18 ?\+|erotic|for adults/i;
function catchUrl(c, p) {
  const x = xbase();
  if (!x || !c.sid) return '';
  const tz = S.acct && S.acct.tz,
    d = new Date(p.s);
  let parts;
  try {
    parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-GB', {
        timeZone: tz || undefined,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      })
        .formatToParts(d)
        .map(o => [o.type, o.value])
    );
  } catch (e) {
    parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-GB', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      })
        .formatToParts(d)
        .map(o => [o.type, o.value])
    );
  }
  const st = `${parts.year}-${parts.month}-${parts.day}:${parts.hour}-${parts.minute}`,
    dur = Math.max(1, Math.ceil((p.e - p.s) / 60000));
  return `${x.base}/timeshift/${x.q(x.s.user)}/${x.q(x.s.pass)}/${dur}/${st}/${c.sid}.ts`;
}
const canCatch = (c, p) =>
  c.arch && c.sid && p.e <= Date.now() + 60000 && p.s > Date.now() - (c.archD || 1) * 86400000 && xbase();
function playCatch(c, p) {
  const url = catchUrl(c, p);
  if (!url) return;
  enterFsFor({
    name: `${c.name} · ${p.t}`,
    logo: c.logo,
    group: `${t('Catch-up')} · ${hm(p.s)}–${hm(p.e)}`,
    url,
    kind: 'catchup',
    num: 0,
    key: hash(url)
  });
}
function rememberNext(c, nx) {
  EPS[nx.key] = nx;
  const ks = Object.keys(EPS);
  if (ks.length > 80) delete EPS[ks[0]];
  LS.set('ap.eps', EPS);
  SLAST[c.ser] = Object.assign({}, SLAST[c.ser] || { k: c.key, t: Date.now() }, { next: nx.key });
  saveWatch();
}
function nextEpisode() {
  const c = S.cur,
    d = S.detail;
  if (!c || !c.ser || !d || d.key !== c.ser || !S.deps) return null;
  const ss = Object.keys(S.deps).sort((a, b) => a - b),
    list = S.deps[c.sn] || [];
  if (c.n + 1 < list.length) {
    const nx = epObj(d, c.sn, list[c.n + 1], c.n + 1);
    rememberNext(c, nx);
    return nx;
  }
  const si = ss.indexOf(String(c.sn));
  if (si > -1 && ss[si + 1] && (S.deps[ss[si + 1]] || []).length) {
    const nx = epObj(d, ss[si + 1], S.deps[ss[si + 1]][0], 0);
    rememberNext(c, nx);
    return nx;
  }
  const ns = ss[ss.indexOf(String(c.sn)) + 1];
  return ns && S.deps[ns] && S.deps[ns][0] ? epObj(d, ns, S.deps[ns][0], 0) : null;
}
function newListDialog(done, edit) {
  openDlg(
    `<h2>${ic('stack')} ${edit ? t('Rename') : t('New list')}</h2><label>${t('Name')}</label><input id="lnName" maxlength="40" value="${esc(edit ? edit.name : '')}" placeholder="${t('e.g. Sport, Kids, News')}"><div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="lnOk">${t('Save')}</button></div>`
  );
  const ok = () => {
    const n = $('#lnName').value.trim();
    if (!n) {
      toast(t('Fill in the fields'));
      return;
    }
    let L = edit;
    if (L) L.name = n;
    else {
      L = { id: Date.now().toString(36), name: n, keys: [] };
      S.lists.push(L);
    }
    saveLists();
    dlg.close();
    done && done(L);
  };
  $('#lnOk').onclick = ok;
  $('#lnName').onkeydown = e => {
    if (e.key === 'Enter') ok();
  };
  $('#dx').onclick = () => dlg.close();
  setTimeout(() => $('#lnName').focus(), 50);
}
function addToListDialog(c) {
  if (!c) return;
  const draw = () => {
    openDlg(
      `<h2>${ic('stack')} ${t('Add to list')}</h2><p class="mut">${esc(c.name)}</p><div class="catlist">${S.lists.map(L => `<button data-l="${L.id}" class="${L.keys.includes(c.key) ? 'on' : ''}">${ic(L.keys.includes(c.key) ? 'check' : 'plus')}<span>${esc(L.name)}</span><small>${L.keys.length}</small></button>`).join('') || `<p class="mut">${t('No lists yet.')}</p>`}</div><div class="row" style="justify-content:space-between"><button class="btn" id="lNew">${ic('plus')} ${t('New list')}</button><button class="btn p" id="dx">OK</button></div>`
    );
    $('#dx').onclick = () => {
      dlg.close();
      if (S.view === 'browse') renderBrowse();
    };
    $('#lNew').onclick = () =>
      newListDialog(L => {
        L.keys.push(c.key);
        saveLists();
        draw();
      });
    $$('[data-l]', dlg).forEach(
      b =>
        (b.onclick = () => {
          const L = S.lists.find(x => x.id === b.dataset.l);
          const i = L.keys.indexOf(c.key);
          i < 0 ? L.keys.push(c.key) : L.keys.splice(i, 1);
          saveLists();
          draw();
          const f = $(`[data-l="${L.id}"]`, dlg);
          if (f) f.focus();
        })
    );
  };
  draw();
}
function moveFavTo(k, to) {
  const UL = curUList();
  if (UL) {
    const a = UL.keys,
      i = a.indexOf(k);
    if (i < 0) return false;
    to = Math.max(0, Math.min(a.length - 1, to));
    if (to === i) return false;
    a.splice(to, 0, a.splice(i, 1)[0]);
    saveLists();
    return true;
  }
  const live = favLive().map(c => c.key),
    i = live.indexOf(k);
  if (i < 0) return false;
  to = Math.max(0, Math.min(live.length - 1, to));
  if (to === i) return false;
  live.splice(to, 0, live.splice(i, 1)[0]);
  const slots = S.favs.map((x, n) => (live.includes(x) ? n : -1)).filter(n => n >= 0);
  slots.forEach((n, j) => {
    S.favs[n] = live[j];
  });
  LS.set('ap.favs', S.favs);
  return true;
}
function moveFav(k, d, keepLift) {
  const UL = curUList(),
    i = UL ? UL.keys.indexOf(k) : favLive().findIndex(c => c.key === k);
  if (!moveFavTo(k, i + d)) return;
  renderList();
  const r = $(`#list .ch[data-k="${k}"]`);
  if (r) {
    if (keepLift) r.classList.add('lift');
    r.focus({ preventScroll: true });
    r.scrollIntoView({ block: 'nearest' });
  }
}
function liftRow(r) {
  const was = r.classList.contains('lift');
  $$('#list .ch.lift').forEach(x => x.classList.remove('lift'));
  if (!was) r.classList.add('lift');
  else toast(t('Order saved'));
}
function dragFav(e, row) {
  e.preventDefault();
  const box = $('#list'),
    rows = $$('.ch', box),
    h = row.getBoundingClientRect().height + 4,
    y0 = e.clientY,
    i0 = rows.indexOf(row);
  let to = i0;
  row.classList.add('drag');
  row.setPointerCapture && row.setPointerCapture(e.pointerId);
  const mv = ev => {
    const dy = ev.clientY - y0;
    row.style.transform = `translateY(${dy}px)`;
    to = Math.max(0, Math.min(rows.length - 1, i0 + Math.round(dy / h)));
    rows.forEach((r2, n) => {
      if (r2 === row) return;
      const shift = n > i0 && n <= to ? -h : n < i0 && n >= to ? h : 0;
      r2.style.transform = shift ? `translateY(${shift}px)` : '';
    });
  };
  const up = () => {
    document.removeEventListener('pointermove', mv);
    document.removeEventListener('pointerup', up);
    rows.forEach(r2 => {
      r2.style.transform = '';
    });
    row.classList.remove('drag');
    if (moveFavTo(row.dataset.k, to)) {
      renderList();
      toast(t('Order saved'));
    }
  };
  document.addEventListener('pointermove', mv);
  document.addEventListener('pointerup', up);
}
function updateFavBtn() {
  const f = S.cur && S.favs.includes(S.cur.key);
  $('#cFav').innerHTML = ic(f ? 'starF' : 'star');
  $('#cFav').classList.toggle('on', !!f);
}

/* ---------- TV guide ---------- */
function openGuide() {
  const base = S.view === 'browse' && S.mode === 'live' ? baseList() : S.channels.filter(c => c.kind === 'live'),
    list = base.filter(c => c.kind === 'live').slice(0, 200);
  const PX = 4,
    step = 30 * 60000,
    now = Date.now(),
    start = Math.floor((now - (list.some(c => c.arch) ? 3 * 3600000 : 45 * 60000)) / step) * step,
    end = start + 9 * 3600000,
    W = ((end - start) / 60000) * PX;
  const ticks = [];
  for (let x = start; x < end; x += step) ticks.push(`<i style="left:${((x - start) / 60000) * PX}px">${hm(x)}</i>`);
  const rows = list
    .map(c => {
      const l = epgFor(c) || [],
        bl = l
          .filter(p => p.e > start && p.s < end)
          .map(p => {
            const s = Math.max(p.s, start),
              e = Math.min(p.e, end);
            const cp = p.e <= now && canCatch(c, p);
            return `<button class="pg ${p.s <= now && p.e > now ? 'now' : ''} ${cp ? 'cu' : ''} ${remIdx(c, p) > -1 ? 'rem' : ''}" data-st="${p.s}" ${cp ? `data-ps="${p.s}"` : ''} style="left:${((s - start) / 60000) * PX}px;width:${Math.max(24, ((e - s) / 60000) * PX - 3)}px" data-k="${c.key}"><b>${esc(p.t)}</b><small>${hm(p.s)} – ${hm(p.e)}</small></button>`;
          })
          .join('');
      return `<div class="gr"><button class="gc" data-k="${c.key}"><span class="n">${seg(shownNum(c))}</span><span class="lgw">${logoHtml(c)}</span><span class="nm">${esc(c.name)}</span></button><div class="gt" style="width:${W}px">${bl || `<span class="gnone">—</span>`}</div></div>`;
    })
    .join('');
  openDlg(
    `<div class="gh"><h2>${ic('guide')} ${t('TV guide')}</h2><button class="ib" id="dx" aria-label="${t('Close')}">${ic('back')}</button></div><div class="gscroll" id="gs"><div class="gcols"><div class="gc0"></div><div class="gaxis" style="width:${W}px">${ticks.join('')}<u style="left:${((now - start) / 60000) * PX}px"></u></div></div>${rows || `<div class="empty"><p>${t('No guide data yet')}</p></div>`}</div>`,
    'full'
  );
  $('#dx').onclick = () => dlg.close();
  const gs = $('#gs');
  gs.scrollLeft = Math.max(0, ((now - start) / 60000) * PX - 80);
  $$('#gs [data-k]').forEach(
    b =>
      (b.onclick = () => {
        const c = S.byKey[b.dataset.k];
        if (b.dataset.st && +b.dataset.st > Date.now()) {
          const p = (epgFor(c) || []).find(x => x.s === +b.dataset.st);
          if (p) {
            progDialog(c, p);
            return;
          }
        }
        dlg.close();
        if (b.dataset.ps) {
          const p = (epgFor(c) || []).find(x => x.s === +b.dataset.ps);
          if (p) {
            playCatch(c, p);
            return;
          }
        }
        if (S.view === 'browse' && S.mode === 'live') play(c);
        else {
          go('live');
          setTimeout(() => play(c), 30);
        }
      })
  );
  if (!Object.keys(S.epg).length) toast(t('No guide data yet'));
}

/* ---------- playlists dialog ---------- */
function listsDialog() {
  openDlg(`<h2>${t('Playlists')}</h2><div class="srcs">${S.sources.map(x => `<div class="srow ${x.id === S.srcId ? 'on' : ''}"><span class="sic">${ic(x.type === 'xtream' ? 'user' : 'stack')}</span><div><b>${esc(x.name)}</b><small>${x.type === 'xtream' ? 'Xtream' : 'M3U'}${x.id === S.srcId ? ' · ' + t('Active') : ''}</small></div>${x.id === S.srcId ? '' : `<button class="btn" data-u="${x.id}">${t('Use')}</button>`}<button class="ib" data-r="${x.id}" aria-label="${t('Refresh')}">${ic('refresh')}</button><button class="ib" data-e="${x.id}" aria-label="${t('Edit')}">${ic('edit')}</button><button class="btn" data-d="${x.id}">${t('Delete')}</button></div>`).join('')}</div>
  <div class="row"><button class="btn" id="lX">${ic('user')} ${t('Xtream login')}</button><button class="btn" id="lU">${ic('plus')} ${t('Add a playlist')}</button><button class="btn p" id="dx">OK</button></div>`);
  $('#dx').onclick = () => dlg.close();
  $('#lX').onclick = () => addDialog('xt');
  $('#lU').onclick = () => addDialog('url');
  $$('[data-u]', dlg).forEach(
    b =>
      (b.onclick = () => {
        dlg.close();
        selectSource(b.dataset.u);
      })
  );
  $$('[data-r]', dlg).forEach(
    b =>
      (b.onclick = () => {
        dlg.close();
        selectSource(b.dataset.r, true);
      })
  );
  $$('[data-e]', dlg).forEach(b => (b.onclick = () => editSourceDialog(b.dataset.e)));
  $$('[data-d]', dlg).forEach(
    b =>
      (b.onclick = () => {
        const id = b.dataset.d;
        S.sources = S.sources.filter(x => x.id !== id);
        LS.set('ap.sources', S.sources);
        idbDel('ch:' + id);
        idbDel('epg:' + id);
        if (id === S.srcId) selectSource(S.sources[0] && S.sources[0].id);
        listsDialog();
        render();
      })
  );
}

/* ---------- wiring ---------- */
[
  ['#bBack', 'back'],
  ['#bSearch', 'search'],
  ['#bGuide', 'guide'],
  ['#bSet', 'gear'],
  ['#qWrap .si', 'search'],
  ['#pExpand', 'expand'],
  ['#cExit', 'back'],
  ['#cBack', 'rew10'],
  ['#cFwd', 'fwd10'],
  ['#cPlay', 'pause'],
  ['#cPrev', 'skp'],
  ['#cNext', 'skn'],
  ['#cTrk', 'cc'],
  ['#cAsp', 'aspect'],
  ['#cRec', 'rec'],
  ['#cMute', 'vol'],
  ['#cInfo', 'info'],
  ['#cMore', 'dots'],
  ['#cpPrev', 'left'],
  ['#cpNext', 'right'],
  ['#csClose', 'close'],
  ['#cList i', 'stack']
].forEach(([s, n]) => {
  $(s).innerHTML = ic(n);
});
$('#bBack').onclick = () => back();
$('#bSearch').onclick = () => openSearch(S.view === 'flix' ? 'flix' : 'all');
$('#bGuide').onclick = openGuide;
$('#bSet').onclick = settingsDialog;
$('#logo').onclick = () => go('home');

// ===== src/13-remote.js =====
/* ---------- voice search: the microphone button in the search box (on a TV, the system's voice screen with the remote's mic) ---------- */
const voiceNative = () => NATIVE && Capacitor.Plugins.ExtPlayer && Capacitor.Plugins.ExtPlayer.listen;
const VoiceRec = window.SpeechRecognition || window.webkitSpeechRecognition;
async function voiceSearch() {
  const done = txt => {
    txt = (txt || '').trim();
    if (!txt) return;
    if (S.view !== 'search' && S.view !== 'browse') openSearch();
    $('#q').value = txt;
    S.q = txt;
    S.shown = 250;
    S.view === 'search' ? renderSearch() : renderList();
  };
  const lang = LANG === 'pt' ? 'pt-PT' : 'en-US',
    fail = () => toast(t('Voice search is not available on this device'));
  if (voiceNative()) {
    try {
      const r = await Capacitor.Plugins.ExtPlayer.listen({ lang, prompt: t('Say what you want to watch') });
      done(r && r.text);
    } catch (e) {
      fail();
    }
    return;
  }
  if (!VoiceRec) {
    fail();
    return;
  }
  try {
    const rec = new VoiceRec();
    rec.lang = lang;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = e => done(e.results[0][0].transcript);
    rec.onerror = fail;
    rec.start();
    toast(t('Listening…'));
  } catch (e) {
    fail();
  }
}
if (voiceNative() || VoiceRec) {
  const mb = document.createElement('button');
  mb.type = 'button';
  mb.id = 'qMic';
  mb.setAttribute('aria-label', t('Voice search'));
  mb.innerHTML = ic('mic');
  $('#qWrap').appendChild(mb);
  mb.onclick = e => {
    e.preventDefault();
    e.stopPropagation();
    voiceSearch();
  };
}
Object.assign(PT, {
  'Voice search': 'Pesquisa por voz',
  'Say what you want to watch': 'Diz o que queres ver',
  'Listening…': 'A ouvir…',
  'Voice search is not available on this device': 'A pesquisa por voz não está disponível neste aparelho'
});
let qT;
$('#q').oninput = e => {
  S.q = e.target.value;
  S.shown = 250;
  clearTimeout(qT);
  qT = setTimeout(() => (S.view === 'search' ? renderSearch() : renderList()), 150);
};
$('#cFav').onclick = () => toggleFav(S.cur);
$('#cPrev').onclick = () => zap(-1);
$('#cNext').onclick = () => zap(1);
$('#cRec').onclick = toggleRec;
$('#cMute').onclick = () => {
  v.muted = !v.muted;
  $('#cMute').innerHTML = ic(v.muted ? 'mute' : 'vol');
};
$('#pExpand').onclick = e => {
  e.stopPropagation();
  enterFs();
};
$('#cExit').onclick = e => {
  e.stopPropagation();
  if (document.activeElement) document.activeElement.blur();
  back(true);
};
$('#ovBot').addEventListener('click', () => showOv());
$('#ovTop').addEventListener('click', () => showOv());
$('#cList b').textContent = t('More channels');
$('#cList small').textContent = S.set.tv ? t('Press ◀ on the remote') : t('Tap or swipe up');
$('#cList').onclick = () => (isTouch() ? openStrip() : openPanel());
document.body.appendChild($('#num'));
$('#slot').appendChild(screenEl);

/* ---------- remote / keyboard ---------- */
function scrollerOf(el) {
  for (let x = el.parentElement; x && x !== document.body; x = x.parentElement) {
    if (x.scrollHeight > x.clientHeight + 2) {
      const o = getComputedStyle(x).overflowY;
      if (o === 'auto' || o === 'scroll') return x;
    }
  }
  return null;
}
// Settings: ▲ ▼ go through the open tab in order (tab → its fields, top to bottom → Close) instead of guessing by position
function settingsNav(k, cur) {
  const nav = $('.stabs', dlg),
    pane = $('.spane:not([hidden])', dlg);
  if (!nav || !pane || !cur) return false;
  // fields inside a closed "Advanced" block cannot take the focus: stop at its title, which opens it
  const ok = el =>
      !el.disabled &&
      !el.closest('[hidden]') &&
      (el.tagName === 'SUMMARY' || !el.closest('details:not([open])')) &&
      el.getBoundingClientRect().height > 0,
    sel = 'button, [tabindex="0"], input, select, textarea, summary';
  const items = $$(sel, pane).filter(ok),
    foot = $$(sel, dlg).filter(el => ok(el) && !nav.contains(el) && !pane.contains(el) && !el.closest('.sbody')),
    tab = $('[data-st].on', nav);
  const go = el => {
    if (!el) return false;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    return true;
  };
  if (nav.contains(cur)) return k === 'ArrowDown' ? go(items[0] || foot[0]) : false;
  const i = items.indexOf(cur);
  if (i > -1) {
    const a = cur.getBoundingClientRect();
    if (k === 'ArrowDown')
      return go(items.slice(i + 1).find(el => el.getBoundingClientRect().top >= a.bottom - 4) || foot[0]);
    return go(
      items
        .slice(0, i)
        .reverse()
        .find(el => el.getBoundingClientRect().bottom <= a.top + 4) || tab
    );
  }
  if (foot.includes(cur) && k === 'ArrowUp') return go(items[items.length - 1] || tab);
  return false;
}
/* Long lists (channels, favourites, categories, the channel panel): ▲ ▼ go to the next row directly, without measuring
   every button on the screen, and ▶ ◀ go in and out of the buttons of a row (the star). Holding ▲ ▼ places the list at
   once; steps that arrive while the TV is still drawing are added to the next one, so the speed stays the same and the
   chosen row never leaves the screen. */
const ROWS = '#list .ch, #sres .ch, #cpList .cpi, #groups .cats button, .catlist button';
let navHeld = false,
  navT = 0,
  navSkip = 0,
  heldT = 0;
document.addEventListener(
  'keydown',
  e => {
    navHeld = e.repeat;
    if (!navHeld) navSkip = 0;
  },
  true
);
// true while the last step of a held key is still being drawn: that repeat is counted instead of piling up
function navBusy() {
  const now = performance.now();
  if (navT && now - navT < 250) {
    navSkip++;
    return true;
  }
  navT = now;
  requestAnimationFrame(() => setTimeout(() => (navT = 0)));
  return false;
}
function goRow(el) {
  const box = el.parentElement;
  if (navHeld) {
    // no colour or position transitions while flying through the list
    box.classList.add('held');
    clearTimeout(heldT);
    heldT = setTimeout(() => $$('.held').forEach(x => x.classList.remove('held')), 220);
  }
  el.focus({ preventScroll: true });
  if (document.body.classList.contains('tv') && !el.closest('dialog')) tvGlide(el);
  else el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  return true;
}
function listNav(k) {
  const cur = document.activeElement,
    row = cur && cur.closest && cur.closest(ROWS);
  if (!row) return false;
  if (k === 'ArrowLeft' || k === 'ArrowRight') {
    const btns = row.matches('.ch') ? $$('button', row).filter(b => !b.disabled && b.getClientRects().length) : [],
      i = btns.indexOf(cur),
      to = k === 'ArrowRight' ? btns[i + 1] : i > 0 ? btns[i - 1] : i === 0 ? row : null;
    if (to) {
      to.focus({ preventScroll: true });
      return true;
    }
    // ◀ from the channels lands on the category that is open
    const on = k === 'ArrowLeft' && row.closest('#list') && $('#groups .cats button.on');
    return !!on && on.getClientRects().length > 0 && goRow(on);
  }
  if (navHeld && navBusy()) return true;
  const down = k === 'ArrowDown',
    step = el => {
      do el = down ? el.nextElementSibling : el.previousElementSibling;
      while (el && (el.matches('.gsep') || el.style.display === 'none')); // headings and filtered-out rows
      return el && el.matches(ROWS + ', .more') ? el : null;
    };
  let n = step(row);
  for (let more = navHeld ? Math.min(navSkip, 5) : 0; more > 0 && n && !n.matches('.more'); more--) {
    const x = step(n);
    if (!x) break;
    n = x;
  }
  navSkip = 0;
  if (n && n.matches('.more')) {
    n.click(); // the next rows load by themselves
    return true;
  }
  if (n) return goRow(n);
  // a held key stops at the ends of the list
  return navHeld && !row.closest('#sres');
}
// Episodes: ▲ ▼ go straight to the episode before or after, without measuring the page; ▶ ◀ reach its download button
function epNav(k) {
  const cur = document.activeElement,
    wrap = cur && cur.closest && cur.closest('.nfepw, .nfep, .ep');
  if (!wrap) return false;
  const main = wrap.matches('.nfepw') ? $('.nfep', wrap) : wrap;
  if (k === 'ArrowLeft' || k === 'ArrowRight') {
    const to = k === 'ArrowRight' ? cur === main && $$('button', wrap).find(b => b !== main && !b.disabled) : main;
    if (!to || to === cur) return false;
    to.focus({ preventScroll: true });
    return true;
  }
  const n = k === 'ArrowDown' ? wrap.nextElementSibling : wrap.previousElementSibling;
  // a held key stops at the ends of the list
  if (!n || !n.matches('.nfepw, .nfep, .ep')) return navHeld;
  return goRow(n.matches('.nfepw') ? $('.nfep', n) : n);
}
// Holding an arrow goes at a pace the eye can follow: one stop at a time, never piling up
let paceT = 0;
function tooSoon() {
  if (!navHeld) {
    paceT = 0;
    return false;
  }
  const now = performance.now();
  if (now - paceT < 115) return true;
  paceT = now;
  return false;
}
function spatial(k, scope) {
  const ae = document.activeElement;
  if (document.body.classList.contains('tv') && !(ae && ae.closest && ae.closest(ROWS)) && tooSoon()) return true;
  if (k.startsWith('Arrow') && epNav(k)) return true;
  if (listNav(k)) return true;
  if (
    scope === dlg &&
    dlg.classList.contains('settings') &&
    (k === 'ArrowUp' || k === 'ArrowDown') &&
    settingsNav(k, document.activeElement)
  )
    return true;
  const cur0 = document.activeElement;
  // A card with its own buttons inside (Continue watching: "i" and "⋯"): ▼ goes into the buttons, ▲ goes back to the card.
  // The buttons sit inside the card's box, so the search below (only things past the card's edge) could never reach them.
  if (cur0 && cur0 !== document.body && (k === 'ArrowDown' || k === 'ArrowUp')) {
    const usable = el => !el.disabled && el.getClientRects().length > 0;
    if (k === 'ArrowDown' && cur0.matches('[tabindex="0"]:not(.ch)')) {
      const inner = $$('button', cur0).filter(usable)[0];
      if (inner) {
        inner.focus({ preventScroll: true });
        return true;
      }
    }
    if (k === 'ArrowUp' && cur0.parentElement) {
      const card = cur0.parentElement.closest('[tabindex="0"]');
      if (card && usable(card) && !card.matches('dialog, .view')) {
        card.focus({ preventScroll: true });
        return true;
      }
    }
  }
  // Only look where the next stop can be: the same screen, and rows near the one we are in. On a big catalogue this
  // means measuring a few dozen buttons per key press instead of hundreds, which is what made weak TV boxes stutter.
  let root = scope || document;
  if (!scope && !fsOn && cur0 && cur0.closest) {
    const vw = cur0.closest('.view');
    if (vw) root = vw;
  }
  const band = cur0 && cur0 !== document.body && cur0.getBoundingClientRect ? cur0.getBoundingClientRect() : null,
    rowOf = el => el.closest('.hrow, .hero, .rail'),
    rowSeen = new Map(),
    nearRow = el => {
      if (!band) return true;
      const row = rowOf(el);
      if (!row) return true;
      let ok = rowSeen.get(row);
      if (ok === undefined) {
        const r = row.getBoundingClientRect();
        ok = r.bottom > band.top - innerHeight * 1.5 && r.top < band.bottom + innerHeight * 1.5;
        rowSeen.set(row, ok);
      }
      return ok;
    };
  const extra =
    root !== document && !scope
      ? $$('#bnav button, #top button, #top [tabindex="0"]').filter(el => !root.contains(el))
      : [];
  // from a list row, the other rows (and every star in them) are not candidates: measuring them is what was slow
  const myRow = cur0 && cur0.closest && cur0.closest(ROWS),
    myList = myRow && myRow.parentElement;
  const cur = cur0,
    els = $$('button, [tabindex="0"], input, select', root)
      .concat(extra)
      .filter(el => {
        if (el.disabled || el.closest('[hidden]')) return false;
        if (myList && el !== cur0 && myList.contains(el) && el.closest(ROWS)) return false;
        if (el.tagName === 'BUTTON' && el !== cur0 && el.parentElement.closest('.ch')) return false;
        if (!scope && dlg.contains(el)) return false;
        if (scope !== dlg && (fsOn ? !screenEl.contains(el) : screenEl.contains(el) && el.id !== 'pExpand'))
          return false;
        if (!scope && !nearRow(el)) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
  if (!cur || cur === document.body || !els.includes(cur)) {
    const vis = el => {
      const r = el.getBoundingClientRect();
      return r.top >= 0 && r.top < innerHeight;
    };
    const f = (!scope && !fsOn && els.find(el => el.closest('.view') && vis(el))) || els.find(vis) || els[0];
    if (f) {
      f.focus();
      return true;
    }
    return false;
  }
  const a = cur.getBoundingClientRect();
  let best = null,
    bs = 1e9,
    bestIn = null,
    bsIn = 1e9;
  const box = scrollerOf(cur);
  for (const el of els) {
    if (el === cur) continue;
    const b = el.getBoundingClientRect();
    let main, cross;
    // cross = gap between the boxes sideways (0 when they line up, so a wide field under a small tab is the obvious next stop); centre distance only breaks ties
    const gapX = Math.max(0, b.left - a.right, a.left - b.right),
      gapY = Math.max(0, b.top - a.bottom, a.top - b.bottom),
      cx = Math.abs((b.left + b.right) / 2 - (a.left + a.right) / 2) * 0.05,
      cy = Math.abs((b.top + b.bottom) / 2 - (a.top + a.bottom) / 2) * 0.05;
    if (k === 'ArrowRight') {
      if (b.left < a.right - 4) continue;
      main = b.left - a.right;
      cross = gapY * 4 + cy;
    } else if (k === 'ArrowLeft') {
      if (b.right > a.left + 4) continue;
      main = a.left - b.right;
      cross = gapY * 4 + cy;
    } else if (k === 'ArrowDown') {
      if (b.top < a.bottom - 4) continue;
      main = b.top - a.bottom;
      cross = gapX * 4 + cx;
    } else {
      if (b.bottom > a.top + 4) continue;
      main = a.top - b.bottom;
      cross = gapX * 4 + cx;
    }
    const sc = main + cross;
    if (sc < bs) {
      bs = sc;
      best = el;
    }
    if (box && sc < bsIn && box.contains(el)) {
      bsIn = sc;
      bestIn = el;
    }
  }
  // things further down a scrolling area (settings, lists) come before the fixed buttons under it, e.g. Close
  if (bestIn) best = bestIn;
  if (best) {
    best.focus({ preventScroll: true });
    if (document.body.classList.contains('tv') && !best.closest('dialog')) tvGlide(best);
    else best.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    return true;
  }
  return false;
}
// TV: glide like the big streaming apps — a row slides so the chosen item sits at its start,
// and the page slides so the chosen row sits near the top (the hero stays whole while you are in it)
function tvGlide(el) {
  let row = null;
  for (let sc = el.parentElement; sc && sc !== document.body; sc = sc.parentElement) {
    const cs = getComputedStyle(sc);
    if (/(auto|scroll)/.test(cs.overflowX) && sc.scrollWidth > sc.clientWidth + 2) {
      let it = el;
      while (it.parentElement && it.parentElement !== sc) it = it.parentElement; // whole card, e.g. the Top 10 number with its poster
      const pad = parseFloat(cs.paddingLeft) || 0;
      glide(sc, 'x', () => it.getBoundingClientRect().left - sc.getBoundingClientRect().left + sc.scrollLeft - pad);
      if (!row) row = sc.parentElement || sc;
    } else if (/(auto|scroll)/.test(cs.overflowY) && sc.scrollHeight > sc.clientHeight + 2) {
      const ref = row && sc.contains(row) ? row : el,
        line = el.matches('.ch, .cpi') && el.offsetHeight + (parseFloat(getComputedStyle(el).marginBottom) || 0);
      glide(sc, 'y', () => {
        const top = sc.getBoundingClientRect().top - sc.scrollTop,
          box = ref.getBoundingClientRect(),
          y = box.top - top,
          h = sc.clientHeight;
        // channel lists stop on whole rows: two rows above the chosen one, never half a row at the top
        if (line) return y + box.height < h * 0.62 ? 0 : y - line * 2;
        if (y + Math.min(box.height, h * 0.5) < h * 0.62) return 0;
        if (box.height > h * 0.7) return el.getBoundingClientRect().top - top - h * 0.3;
        return y - h * 0.22;
      });
      break;
    }
  }
}
/* The glide itself. The browser's own smooth scrolling starts again from a standstill every time it gets a new place to go,
   so quick presses on the remote looked like hiccups. Here the area keeps the speed it already has and bends towards the
   new place, like a spring without any bounce. It follows the clock, not the frames, so weak boxes stay in time too. */
const GLIDE = new Map();
let glideRaf = 0,
  glideT = 0;
function glide(sc, ax, aim) {
  const prop = ax === 'x' ? 'scrollLeft' : 'scrollTop',
    size = ax === 'x' ? 'Width' : 'Height',
    max = () => Math.max(0, sc['scroll' + size] - sc['client' + size]),
    goal = () => Math.max(0, Math.min(aim(), max()));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sc[prop] = goal();
    return;
  }
  let axes = GLIDE.get(sc);
  if (!axes) GLIDE.set(sc, (axes = {}));
  const g = axes[ax];
  if (g) g.goal = goal;
  else axes[ax] = { prop, goal, span: sc['client' + size], pos: sc[prop], set: sc[prop], v: 0 };
  if (!glideRaf) {
    glideT = 0;
    glideRaf = requestAnimationFrame(glideStep);
  }
}
function glideStep(now) {
  const dt = glideT ? Math.min(0.064, (now - glideT) / 1000) : 1 / 60;
  glideT = now;
  GLIDE.forEach((axes, sc) => {
    for (const ax in axes) {
      const g = axes[ax];
      // the page moved by itself (an image or a row above took its real size): carry on from there
      if (Math.abs(sc[g.prop] - g.set) > 1.5) g.pos = sc[g.prop];
      const to = g.goal(),
        d = g.pos - to,
        w = 12 + 13 * Math.min(1, Math.abs(d) / (g.span * 0.8)),
        c = g.v + w * d,
        e = Math.exp(-w * dt);
      g.pos = to + (d + c * dt) * e;
      g.v = (g.v - w * c * dt) * e;
      const end = !sc.isConnected || (Math.abs(g.pos - to) < 0.4 && Math.abs(g.v) < 12);
      sc[g.prop] = end ? to : g.pos;
      g.set = sc[g.prop];
      if (end) delete axes[ax];
    }
    if (!Object.keys(axes).length) GLIDE.delete(sc);
  });
  glideRaf = GLIDE.size ? requestAnimationFrame(glideStep) : 0;
}
// TV title page: the "Back" circle leaves once the page moves, so it never sits on top of the seasons and episodes
$('#vDetail').addEventListener('scroll', e => document.body.classList.toggle('scrolled', e.target.scrollTop > 120), {
  passive: true
});
// a finger, a mouse wheel or a new screen takes over from the glide
['wheel', 'touchstart', 'pointerdown'].forEach(n =>
  document.addEventListener(n, () => GLIDE.clear(), { capture: true, passive: true })
);
document.addEventListener('keydown', e => {
  const k = e.key;
  if (e.defaultPrevented) return;
  // Error overlay (#msg, e.g. "Retry"/"Next channel" when a channel fails): keep its buttons reachable
  // with the remote/D-pad even during fullscreen playback, where arrows otherwise drive the player.
  const msgEl = $('#msg');
  if (msgEl && !msgEl.hidden) {
    const btns = $$('button', msgEl).filter(b => b.offsetParent !== null);
    if (btns.length) {
      if (k === 'Enter' || k === ' ') {
        e.preventDefault();
        ((msgEl.contains(document.activeElement) && document.activeElement) || btns[0]).click();
        return;
      }
      if (k.startsWith('Arrow')) {
        e.preventDefault();
        const i = btns.indexOf(document.activeElement),
          fwd = k === 'ArrowRight' || k === 'ArrowDown';
        btns[i < 0 ? 0 : (i + (fwd ? 1 : btns.length - 1)) % btns.length].focus();
        return;
      }
    }
  }
  if (dlg.open) {
    if (k.startsWith('Arrow') && !/input|textarea|select/i.test(e.target.tagName)) {
      if (spatial(k, dlg)) e.preventDefault();
    }
    return;
  }
  if (MV.on) {
    if (k.startsWith('Arrow')) {
      e.preventDefault();
      spatial(k, $('#multi'));
    } else if (k === 'Escape' || k === 'GoBack' || k === 'BrowserBack' || k === 'Backspace') {
      e.preventDefault();
      back();
    }
    return;
  }
  if (k === 'Escape' || k === 'GoBack' || k === 'BrowserBack') {
    e.preventDefault();
    if (numBuf) {
      numBuf = '';
      $('#num').hidden = true;
      return;
    }
    back();
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') {
    if (k === 'ArrowDown' && e.target.id === 'q') {
      e.preventDefault();
      e.target.blur();
      spatial(k);
    }
    return;
  }
  if (/^[0-9]$/.test(k)) {
    e.preventDefault();
    numKey(k);
    return;
  }
  if (k === 'Enter' && numBuf) {
    e.preventDefault();
    commitNum();
    return;
  }
  if (k === 'ChannelUp' || k === 'PageUp') {
    e.preventDefault();
    zap(1);
    return;
  }
  if (k === 'ChannelDown' || k === 'PageDown') {
    e.preventDefault();
    zap(-1);
    return;
  }
  const lk = k.toLowerCase();
  if (fsOn) {
    const inPanel = !$('#chPanel').hidden,
      inStrip = !$('#chStrip').hidden,
      inOv = screenEl.classList.contains('show') && $('#ov').contains(document.activeElement);
    if (stillOpen()) {
      // "Are you still watching?": arrows move between the two buttons, OK presses, Back leaves
      if (k.startsWith('Arrow')) {
        e.preventDefault();
        spatial(k, $('#still'));
        return;
      }
      if (k === 'Enter') {
        e.preventDefault();
        (($('#still').contains(document.activeElement) && document.activeElement) || $('#stillGo')).click();
        return;
      }
    }
    if (k === 'Backspace') {
      e.preventDefault();
      back();
      return;
    }
    // "Skip intro" and the "Next episode" card: OK presses them, like on Netflix (unless the controls are open)
    if (k === 'Enter' && !inPanel && !inStrip) {
      const ae = document.activeElement,
        pop = [$('#skipIntro'), $('#nuGo')].find(b => b && !b.hidden && !b.closest('[hidden]'));
      if (ae && ((ae.id === 'skipIntro' && !ae.hidden) || (ae.closest('#nextUp') && !$('#nextUp').hidden))) {
        e.preventDefault();
        ae.click();
        return;
      }
      if (pop && !inOv) {
        e.preventDefault();
        pop.click();
        return;
      }
    }
    if (inPanel) {
      if (k === 'ArrowLeft' || k === 'ArrowRight') {
        e.preventDefault();
        cpShift(k === 'ArrowLeft' ? -1 : 1);
        return;
      }
      if (k === 'ArrowUp' || k === 'ArrowDown') {
        e.preventDefault();
        spatial(k, $('#cpList'));
        cpBump();
        return;
      }
    } else if (inStrip) {
      if (k.startsWith('Arrow')) {
        e.preventDefault();
        spatial(k, $('#chStrip'));
        return;
      }
    } else if (inOv) {
      showOv();
      if (k.startsWith('Arrow')) {
        e.preventDefault();
        spatial(k, $('#ov'));
        return;
      }
      if (k === 'Enter') return;
    } else if (isVodNow()) {
      if (k === 'ArrowLeft' || k === 'ArrowRight') {
        e.preventDefault();
        seekBy(k === 'ArrowLeft' ? -10 : 10);
        showOv();
        return;
      }
      if (k === ' ' || k === 'MediaPlayPause') {
        e.preventDefault();
        togglePlay();
        showOv();
        return;
      }
      if (k === 'Enter' || k === 'ArrowUp' || k === 'ArrowDown') {
        e.preventDefault();
        showOv();
        $('#cPlay').focus();
        return;
      }
    } else {
      if (k === 'ArrowUp') {
        e.preventDefault();
        zap(1);
        return;
      }
      if (k === 'ArrowDown') {
        e.preventDefault();
        zap(-1);
        return;
      }
      if (k === 'ArrowLeft') {
        e.preventDefault();
        openPanel();
        return;
      }
      if (k === 'Enter' || k === 'ArrowRight') {
        e.preventDefault();
        showOv();
        $('#cPlay').focus();
        return;
      }
    }
  } else if (k.startsWith('Arrow')) {
    if (spatial(k)) e.preventDefault();
    return;
  } else if (k === 'Backspace') {
    e.preventDefault();
    back();
    return;
  }
  if (lk === 'f') toggleFav(S.cur);
  else if (lk === 'l') lastChannel();
  else if (lk === 'm') $('#cMute').click();
  else if (lk === 'r') toggleRec();
  else if (lk === 'z') {
    fsOn ? back() : enterFs();
  } else if (lk === 'i' && S.cur) showOsd(S.cur);
});

// ===== src/14-updates-extras.js =====
/* ---------- app updates (Android app only; the web version updates by itself) ---------- */
const BUILD = +(window.AP_BUILD || 0);
function openExternal(url) {
  const P = window.Capacitor && Capacitor.Plugins;
  if (NATIVE && P && P.Browser) {
    P.Browser.open({ url }).catch(() => {
      location.href = url;
    });
    return;
  }
  if (NATIVE && P && P.AppLauncher) {
    P.AppLauncher.openUrl({ url }).catch(() => {
      location.href = url;
    });
    return;
  }
  const w = window.open(url, '_blank');
  if (!w) location.href = url;
}
async function checkUpdate(manual) {
  if (!NATIVE) {
    if (manual) toast(t('The web version is always up to date'));
    return;
  }
  if (!manual && Date.now() - LS.get('ap.updT', 0) < 6 * 3600e3) return;
  LS.set('ap.updT', Date.now());
  try {
    const r = await fetch('https://api.github.com/repos/JoaoAntunesss/AntunesPlayer/releases/tags/latest', {
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'AntunesPlayer-App' }
    });
    if (r.status === 404) {
      if (manual) toast(t('A new version is being prepared. Try again in a few minutes.'));
      return;
    }
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json(),
      n = +((/build\s+(\d+)/i.exec(d.name || '') || [])[1] || 0),
      a = (d.assets || []).find(x => /\.apk$/i.test(x.name));
    if (!a || !n || n <= BUILD) {
      if (manual) toast(t('You have the latest version') + (BUILD ? ' · build ' + BUILD : ''));
      return;
    }
    const UP = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.AppUpdate;
    const mb = x => (x / 1048576).toFixed(1).replace('.', ',');
    openDlg(
      `<h2>${ic('refresh')} ${t('New version available')}</h2><p>${t('Build')} ${n} · ${t('you have')} ${BUILD || '—'}${a.size ? ' · ' + mb(a.size) + ' MB' : ''}</p><p class="mut">${UP ? t('It downloads here in the app and then installs over this version; your lists and favourites stay.') : t('The download opens in the browser. Then open the file to install it over this version; your lists and favourites stay.')}</p><div class="row"><button class="btn" id="dx">${t('Later')}</button><button class="btn p" id="uGo">${ic('plus')} ${UP ? t('Update now') : t('Download')}</button></div>`
    );
    $('#dx').onclick = () => dlg.close();
    $('#uGo').onclick = () => {
      if (!UP) {
        dlg.close();
        openExternal(a.browser_download_url);
        return;
      }
      updInstalar(UP, a, n);
    };
  } catch (e) {
    if (manual) toast(t('Could not check for updates') + ': ' + e.message);
  }
}

/* In-app update (Android): download with a progress bar, then the Android installer opens on top of the app.
   The first time, Android asks to allow installs from AWplayer: we open that setting and continue when the app comes back. */
async function updInstalar(UP, a, n) {
  const mb = x => (x / 1048576).toFixed(1).replace('.', ',');
  let ouvinte = null;
  const fim = () => {
    if (ouvinte) {
      ouvinte.remove && ouvinte.remove();
      ouvinte = null;
    }
  };
  openDlg(
    `<h2>${ic('refresh')} ${t('Updating to build')} ${n}</h2><div class="upbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="upBar"><i style="width:0%"></i></div><p class="mut" id="upTxt">${t('Starting the download…')}</p><div class="row"><button class="btn" id="upX">${t('Cancel')}</button></div>`
  );
  $('#upX').onclick = () => {
    UP.cancel().catch(() => {});
    fim();
    dlg.close();
  };
  try {
    ouvinte = await UP.addListener('progress', d => {
      const tot = d.total > 0 ? d.total : a.size || 0,
        pct = tot ? Math.min(100, Math.round((d.done / tot) * 100)) : 0;
      const bar = $('#upBar');
      if (!bar) return;
      bar.setAttribute('aria-valuenow', pct);
      bar.firstElementChild.style.width = pct + '%';
      $('#upTxt').textContent = tot ? `${pct}% · ${mb(d.done)} / ${mb(tot)} MB` : `${mb(d.done)} MB`;
    });
    await UP.download({ url: a.browser_download_url });
    fim();
    await updAbrirInstalador(UP);
  } catch (e) {
    fim();
    if (String(e && e.message).includes('cancelled')) return;
    openDlg(
      `<h2>${ic('refresh')} ${t('The download failed')}</h2><p class="mut">${t('Check the internet connection and try again. You can also download it in the browser.')}</p><div class="row"><button class="btn" id="dx">${t('Close')}</button><button class="btn" id="upBr">${t('Download in the browser')}</button><button class="btn p" id="upRe">${t('Try again')}</button></div>`
    );
    $('#dx').onclick = () => dlg.close();
    $('#upBr').onclick = () => {
      dlg.close();
      openExternal(a.browser_download_url);
    };
    $('#upRe').onclick = () => updInstalar(UP, a, n);
  }
}
async function updAbrirInstalador(UP) {
  const { ok } = await UP.canInstall();
  if (ok) {
    if (dlg.open) dlg.close();
    toast(t('Confirm the installation on the Android screen'));
    await UP.install();
    return;
  }
  openDlg(
    `<h2>${ic('refresh')} ${t('One step left')}</h2><p>${t('Android needs your permission for AWplayer to install updates.')}</p><p class="mut">${t('On the next screen turn on “Allow from this source” and come back to the app: the installation continues by itself.')}</p><div class="row"><button class="btn" id="dx">${t('Later')}</button><button class="btn p" id="upPerm">${t('Allow')}</button></div>`
  );
  $('#dx').onclick = () => dlg.close();
  $('#upPerm').onclick = async () => {
    const volta = async () => {
      window.removeEventListener('ap-resume', volta);
      const r = await UP.canInstall();
      if (r.ok) {
        if (dlg.open) dlg.close();
        toast(t('Confirm the installation on the Android screen'));
        UP.install().catch(() => {});
      } else toast(t('Without that permission the update cannot be installed'));
    };
    window.addEventListener('ap-resume', volta);
    await UP.openInstallSettings();
  };
}

/* ---------- extras found in other IPTV players: sleep timer, reminders, stream info, external player, guide offset, subtitles size, User-Agent ---------- */
Object.assign(IC, {
  moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
  ext: '<path d="M14 4.5h5.5V10M19.5 4.5 11 13"/><path d="M17.5 13.5v5a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5V8A1.5 1.5 0 0 1 6 6.5h5"/>',
  signal: '<path d="M5 19v-3M9.5 19v-6M14 19v-9M18.5 19V6"/>'
});
Object.assign(PT, {
  'Sleep timer': 'Temporizador',
  'Sleep timer off': 'Temporizador desligado',
  min: 'min',
  'Off ': 'Desligado',
  'Playback stops in 30 s': 'A reprodução para daqui a 30 s',
  'Keep watching': 'Continuar a ver',
  'Stopped by the sleep timer': 'Parado pelo temporizador',
  'Remind me': 'Lembrar-me',
  'Cancel reminder': 'Cancelar lembrete',
  'Reminder set': 'Lembrete guardado',
  'Starting now': 'Vai começar',
  'Watch now': 'Ver agora',
  Dismiss: 'Ignorar',
  'Watch channel now': 'Ver o canal agora',
  Reminders: 'Lembretes',
  'Stream info': 'Info do sinal',
  Resolution: 'Resolução',
  Engine: 'Leitor',
  Bitrate: 'Débito',
  Connection: 'Ligação',
  Buffer: 'Buffer',
  'Dropped frames': 'Imagens perdidas',
  Quality: 'Qualidade',
  Auto: 'Auto',
  'Open in another player': 'Abrir noutro leitor',
  'Copy link': 'Copiar link',
  'Link copied': 'Link copiado',
  'No other video player installed': 'Não há outro leitor de vídeo instalado',
  'Guide time offset (hours)': 'Acerto de horas do guia (horas)',
  'Subtitle size': 'Tamanho das legendas',
  'Update playlists automatically (daily)': 'Atualizar listas automaticamente (todos os dias)',
  'User-Agent (optional, some providers need it)': 'User-Agent (opcional, alguns fornecedores pedem)',
  Edit: 'Editar',
  'Edit playlist': 'Editar lista',
  Saved: 'Guardado',
  Name: 'Nome',
  'TV guide link (XMLTV, optional)': 'Link do guia de TV (XMLTV, opcional)',
  'Playlist updated': 'Lista atualizada',
  'Channel list over the video': 'Lista de canais sobre o vídeo',
  'See-through': 'Transparente',
  Dark: 'Escura'
});

/* sleep timer */
let sleepT = 0,
  sleepAt = 0,
  sleepWarnT = 0;
function setSleep(min) {
  clearTimeout(sleepT);
  clearTimeout(sleepWarnT);
  sleepAt = 0;
  if (!min) {
    toast(t('Sleep timer off'));
    return;
  }
  sleepAt = Date.now() + min * 60000;
  toast(t('Sleep timer') + ': ' + min + ' ' + t('min'));
  sleepWarnT = setTimeout(
    () => {
      openDlg(
        `<h2>${ic('moon')} ${t('Sleep timer')}</h2><p>${t('Playback stops in 30 s')}</p><div class="row"><button class="btn p" id="slK">${t('Keep watching')}</button></div>`
      );
      $('#slK').onclick = () => {
        dlg.close();
        setSleep(30);
      };
    },
    Math.max(0, min * 60000 - 30000)
  );
  sleepT = setTimeout(() => {
    sleepAt = 0;
    if (dlg.open) dlg.close();
    stopPlayback();
    if (fsOn) back();
    toast(t('Stopped by the sleep timer'));
  }, min * 60000);
}
const sleepLeft = () => (sleepAt ? Math.max(1, Math.round((sleepAt - Date.now()) / 60000)) : 0);

/* programme reminders: a window while the app is open, and on Android also a notification with the app closed */
const REM = LS.get('ap.rem', []).filter(r => r.s > Date.now() - 600e3);
const saveRem = () => {
  LS.set('ap.rem', REM);
  remNotify();
};
const remPlugin = () =>
  (NATIVE && window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.LocalNotifications) || null;
const REM_EARLY = 5 * 60000; // Android may deliver a few minutes late to save battery
let remBusy = null,
  remAgain = false;
const remId = r => {
  let h = 7;
  for (const x of r.k + '|' + r.s) h = (Math.imul(h, 31) + x.charCodeAt(0)) | 0;
  return Math.abs(h % 2000000000) + 1;
};
/* puts the notifications waiting in Android in line with the reminders. ask: the user has just set one, so the permission may be asked */
function remNotify(ask) {
  const L = remPlugin();
  if (!L) return;
  if (remBusy) {
    remAgain = remAgain || !!ask || 1;
    return;
  }
  remBusy = (async () => {
    let p = await L.checkPermissions();
    if (p.display !== 'granted' && ask) p = await L.requestPermissions();
    if (p.display !== 'granted') return;
    const old = await L.getPending(),
      want = REM.filter(r => !r.done && r.s - REM_EARLY > Date.now() + 30e3).slice(0, 60),
      ids = new Set(want.map(remId)),
      had = new Set(old.notifications.map(n => n.id)),
      gone = old.notifications.filter(n => !ids.has(n.id)).map(n => ({ id: n.id })),
      add = want.filter(r => !had.has(remId(r)));
    if (gone.length) await L.cancel({ notifications: gone });
    if (add.length)
      await L.schedule({
        notifications: add.map(r => ({
          id: remId(r),
          title: r.t,
          body: hm(r.s) + ' · ' + r.n,
          extra: { k: r.k, s: r.s },
          schedule: { at: new Date(r.s - REM_EARLY), allowWhileIdle: true }
        }))
      });
  })()
    .catch(e => console.warn('reminders', e))
    .finally(() => {
      remBusy = null;
      if (remAgain) {
        const a = remAgain === true;
        remAgain = false;
        remNotify(a);
      }
    });
}
/* tapping the notification opens the channel, as soon as the playlist is loaded */
if (remPlugin())
  remPlugin().addListener('localNotificationActionPerformed', a => {
    const k = a && a.notification && a.notification.extra && a.notification.extra.k;
    let n = 0;
    const open = () => {
      const c = k && S.byKey && S.byKey[k];
      if (c) {
        if (dlg.open) dlg.close();
        go('live');
        setTimeout(() => enterFsFor(c), 30);
      } else if (k && ++n < 60) setTimeout(open, 500);
    };
    open();
  });
const remIdx = (c, p) => REM.findIndex(r => r.k === c.key && r.s === p.s);
function progDialog(c, p) {
  const has = remIdx(c, p) > -1,
    d = new Date(p.s);
  openDlg(
    `<h2>${ic('bell')} ${esc(p.t)}</h2><p class="mut">${esc(c.name)} · ${d.toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short' })} ${hm(p.s)} – ${hm(p.e)}</p>${p.d ? `<p>${esc(p.d)}</p>` : ''}<div class="row"><button class="btn" id="pgW">${ic('play')} ${t('Watch channel now')}</button>${recNative() && c.kind === 'live' && p.e > Date.now() ? `<button class="btn" id="pgRec">${ic('rec')} ${RECS.some(r => r.id === recId(c, p)) ? t('Cancel recording') : t('Record')}</button>` : ''}<button class="btn p" id="pgR">${ic('bell')} ${has ? t('Cancel reminder') : t('Remind me')}</button></div>`
  );
  $('#pgW').onclick = () => {
    dlg.close();
    if (S.view === 'browse' && S.mode === 'live') play(c);
    else {
      go('live');
      setTimeout(() => play(c), 30);
    }
  };
  const pr = $('#pgRec');
  if (pr)
    pr.onclick = () => {
      dlg.close();
      recToggle(c, p);
    };
  $('#pgR').onclick = () => {
    const i = remIdx(c, p);
    if (i > -1) {
      REM.splice(i, 1);
      followSkip(p);
    } else {
      REM.push({ k: c.key, s: p.s, t: p.t, n: c.name });
      toast(t('Reminder set') + ' · ' + hm(p.s));
    }
    saveRem();
    if (i < 0) remNotify(true);
    dlg.close();
  };
}
function checkReminders() {
  const n = Date.now();
  const due = REM.filter(r => !r.done && r.s - n <= 60e3 && r.s - n > -600e3);
  if (!due.length || dlg.open) return;
  const r = due[0];
  r.done = true;
  saveRem();
  const c = S.byKey[r.k];
  openDlg(
    `<h2>${ic('bell')} ${t('Starting now')}</h2><p><b>${esc(r.t)}</b><br><span class="mut">${esc(r.n)} · ${hm(r.s)}</span></p><div class="row"><button class="btn" id="dx">${t('Dismiss')}</button>${c ? `<button class="btn p" id="rmW">${ic('play')} ${t('Watch now')}</button>` : ''}</div>`
  );
  $('#dx').onclick = () => dlg.close();
  const w = $('#rmW');
  if (w)
    w.onclick = () => {
      dlg.close();
      if (S.view === 'browse' && S.mode === 'live') play(c);
      else {
        go('live');
        setTimeout(() => enterFsFor(c), 30);
      }
    };
  setTimeout(() => {
    for (let i = REM.length - 1; i >= 0; i--) if (REM[i].done && REM[i].s < Date.now() - 600e3) REM.splice(i, 1);
    saveRem();
  }, 1000);
}
setInterval(checkReminders, 15000);

// ===== src/15-sports.js =====
/* ---------- sports agenda: the games of the next 24 hours, taken from the TV guide ---------- */
const SPORT_CH =
  /sport|desport|dazn|eleven|eurosport|benfica|\bbtv\b|porto canal|sporting tv|canal 11|\bespn|bein|\bnba\b|ufc|motor|\bf1\b|golf|t[eé]nis|tennis|arena/i;
const SPORT_WORDS =
  /futebol|football|soccer|\bliga\b|league|champions|taça|\bcup\b|copa|primeira|premier|bundesliga|serie a|laliga|ligue 1|\bnba\b|\bnfl\b|f[oó]rmula ?1|\bf1\b|motogp|\bufc\b|t[eé]nis|tennis|basquet|andebol|h[oó]quei|v[oó]lei|rugby|ciclismo|grande pr[eé]mio|grand prix|\bjogo\b|\bao vivo\b|\blive\b/i;
const NOT_GAME =
  /resumo|magazine|not[ií]ci|\bnews\b|talk|debate|replay|reposi[cç]|highlights|melhores momentos|antevis|document[aá]ri|\btop\b|golos da/i;
function sportsEvents(hours) {
  const now = Date.now(),
    until = now + hours * 3600e3,
    ev = new Map();
  for (const c of S.vis) {
    if (c.kind !== 'live') continue;
    const l = epgFor(c);
    if (!l) continue;
    const sc = SPORT_CH.test((c.name || '') + ' ' + (c.group || ''));
    for (const p of l) {
      if (p.e < now || p.s > until) continue;
      const tt = (p.t || '').trim();
      if (!tt || NOT_GAME.test(tt)) continue;
      // a game: "Team x Team" / "Team vs Team", or a sports title on a sports channel
      if (!/\S\s+(x|vs\.?|v)\s+\S/i.test(tt) && !(sc && SPORT_WORDS.test(tt + ' ' + (p.d || '')))) continue;
      const k = tt.toLowerCase().replace(/\s+/g, ' ') + '|' + Math.round(p.s / 900e3);
      let e = ev.get(k);
      if (!e) ev.set(k, (e = { t: tt, s: p.s, e: p.e, d: p.d, ch: [] }));
      if (!e.ch.includes(c)) e.ch.push(c);
    }
  }
  // the same game on many channels (SD/HD/FHD): favourites first, then HD versions
  const score = c => (S.favs.includes(c.key) ? 0 : 10) + (/\b(fhd|hd)\b/i.test(c.name || '') ? 0 : 1);
  return [...ev.values()]
    .map(e => {
      e.ch.sort((a, b) => score(a) - score(b));
      return e;
    })
    .sort((a, b) => a.s - b.s);
}
function sportsDialog() {
  const list = sportsEvents(24),
    now = Date.now(),
    today = new Date().toDateString(),
    noEpg = !Object.keys(S.epg || {}).length;
  const when = e =>
    (e.s <= now ? `<i class="splive">${t('Live')}</i> ` : '') +
    (new Date(e.s).toDateString() === today ? '' : t('tomorrow') + ' ') +
    hm(e.s);
  openDlg(
    `<div class="gh"><h2>${ic('ball')} ${t('Games')}</h2><button class="ib" id="dx" aria-label="${t('Close')}">${ic('back')}</button></div><button class="btn" id="spFw">${ic('bell')} ${t('My teams and shows')}${FOLLOW.length ? ' · ' + FOLLOW.length : ''}</button>` +
      (list.length
        ? `<p class="mut">${t('Next 24 hours, from the TV guide. Choose a game to watch it or to be reminded.')}</p>${list.some(e => e.s <= now) ? `<button class="btn" id="spMv">${ic('stack')} ${t('Watch several games at once')}</button>` : ''}<div class="catlist sports">${list
            .map(
              (e, i) =>
                `<button data-sp="${i}"><span><b>${when(e)}</b> ${esc(e.t)}<small class="mut"> · ${esc(
                  e.ch
                    .slice(0, 3)
                    .map(c => c.name)
                    .join(' · ')
                )}${e.ch.length > 3 ? ' +' + (e.ch.length - 3) : ''}</small></span></button>`
            )
            .join('')}</div>`
        : `<p class="mut">${noEpg ? t('The TV guide has not loaded yet. Try again in a moment.') : t('No games found in the TV guide for the next 24 hours.')}</p>`),
    'sportsdlg'
  );
  $('#dx').onclick = () => dlg.close();
  $('#spFw').onclick = () => followDialog();
  $$('[data-sp]', dlg).forEach(
    b =>
      (b.onclick = () => {
        const e = list[+b.dataset.sp];
        progDialog(e.ch[0], { s: e.s, e: e.e, t: e.t, d: e.d });
      })
  );
  const smv = $('#spMv');
  if (smv)
    smv.onclick = () => {
      dlg.close();
      openMulti(
        list
          .filter(e => e.s <= now)
          .slice(0, 4)
          .map(e => e.ch[0])
      );
    };
  setTimeout(() => {
    const f = $('[data-sp]', dlg) || $('#dx');
    if (f) f.focus();
  }, 40);
}
Object.assign(PT, {
  Games: 'Desporto',
  tomorrow: 'amanhã',
  'Next 24 hours, from the TV guide. Choose a game to watch it or to be reminded.':
    'Próximas 24 horas, a partir do guia de TV. Escolhe um jogo para o ver ou para seres avisado.',
  'The TV guide has not loaded yet. Try again in a moment.': 'O guia de TV ainda não carregou. Tenta daqui a pouco.',
  'No games found in the TV guide for the next 24 hours.': 'Não há jogos no guia de TV para as próximas 24 horas.'
});

/* stream info */
let infoT = 0;
function streamInfo() {
  const row = (k, val) => `<dt>${t(k)}</dt><dd>${val}</dd>`;
  const draw = () => {
    if (!dlg.open || !$('#siBox', dlg)) {
      clearInterval(infoT);
      return;
    }
    const q = v.getVideoPlaybackQuality ? v.getVideoPlaybackQuality() : null,
      lv = hls && hls.levels && hls.levels[hls.currentLevel];
    let buf = 0;
    try {
      for (let i = 0; i < v.buffered.length; i++)
        if (v.buffered.start(i) <= v.currentTime && v.buffered.end(i) >= v.currentTime)
          buf = v.buffered.end(i) - v.currentTime;
    } catch (e) {}
    $('#siBox', dlg).innerHTML =
      row('Resolution', v.videoWidth ? `${v.videoWidth}×${v.videoHeight}` : '—') +
      row('Engine', NV.on ? 'ExoPlayer (nativo)' : hls ? 'hls.js' : mpg ? 'mpegts.js' : 'HTML5') +
      (lv && lv.bitrate
        ? row(
            'Bitrate',
            (lv.bitrate / 1e6).toFixed(1) + ' Mbps' + (lv.videoCodec ? ' · ' + esc(lv.videoCodec.split('.')[0]) : '')
          )
        : '') +
      (hls && hls.bandwidthEstimate ? row('Connection', (hls.bandwidthEstimate / 1e6).toFixed(1) + ' Mbps') : '') +
      row('Buffer', buf.toFixed(1) + ' s') +
      (q ? row('Dropped frames', q.droppedVideoFrames + ' / ' + q.totalVideoFrames) : '');
  };
  const levels = hls && hls.levels && hls.levels.length > 1 ? hls.levels : null;
  openDlg(
    `<h2>${ic('signal')} ${t('Stream info')}</h2><p class="mut">${esc(S.cur ? S.cur.name : '')}</p><dl class="sinfo" id="siBox"></dl>${levels ? `<label>${t('Quality')}</label><div class="tabs"><button data-lv="-1" class="${hls.autoLevelEnabled ? 'on' : ''}">${t('Auto')}</button>${levels.map((l, i) => `<button data-lv="${i}" class="${!hls.autoLevelEnabled && hls.currentLevel === i ? 'on' : ''}">${l.height ? l.height + 'p' : Math.round(l.bitrate / 1000) + 'k'}</button>`).join('')}</div>` : ''}<div class="row"><button class="btn p" id="dx">OK</button></div>`
  );
  $('#dx').onclick = () => dlg.close();
  $$('[data-lv]', dlg).forEach(
    b =>
      (b.onclick = () => {
        hls.currentLevel = +b.dataset.lv;
        $$('[data-lv]', dlg).forEach(x => x.classList.toggle('on', x === b));
      })
  );
  draw();
  clearInterval(infoT);
  infoT = setInterval(draw, 1000);
}

/* open the current stream in another app (VLC, MX Player, Just Player…) */
async function openElsewhere() {
  const c = S.cur;
  if (!c) return;
  const url = c.useTs ? c.url.replace(/\.m3u8(\?.*)?$/, '.ts$1') : c.url,
    P = window.Capacitor && Capacitor.Plugins;
  if (NATIVE && P && P.ExtPlayer) {
    try {
      await P.ExtPlayer.open({ url, title: c.name || '' });
      v.pause();
    } catch (e) {
      toast(t('No other video player installed'));
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    toast(t('Link copied'));
  } catch (e) {
    prompt(t('Copy link'), url);
  }
}

/* guide offset, subtitle size */
function shiftEpg(data) {
  const h = +S.set.epgOff || 0;
  if (!h) return data;
  const o = {},
    d = h * 3600e3;
  Object.keys(data).forEach(k => {
    o[k] = data[k].map(p => ({ s: p.s + d, e: p.e + d, t: p.t, d: p.d }));
  });
  return o;
}
function applySubs() {
  let st = $('#subStyle');
  if (!st) {
    st = document.createElement('style');
    st.id = 'subStyle';
    document.head.appendChild(st);
  }
  const z = +S.set.subSize || 100;
  st.textContent = `#v::cue{font-size:${z}%;background:rgba(0,0,0,.6)}`;
}
applySubs();

/* per-playlist User-Agent (Android app; browsers do not allow changing it) */
const srcUA = () => {
  const s = curSrc();
  return s && s.ua ? s.ua : '';
};
Object.assign(PT, {
  'Leave empty to keep the saved one': 'Vazio: fica a que já tens',
  'Moving your favourites…': 'A passar os teus favoritos…',
  'Save anyway': 'Guardar mesmo assim',
  'Your favourites may not come along.': 'Os favoritos podem não passar.',
  'Playlist saved.': 'Lista guardada.',
  'Favourites moved': 'Favoritos passados'
});
function editSourceDialog(id) {
  const s = S.sources.find(x => x.id === id);
  if (!s) return;
  const xt = s.type === 'xtream',
    link = !xt && s.text == null;
  openDlg(
    `<h2>${ic('edit')} ${t('Edit playlist')}</h2><label>${t('Name')}</label><input id="eN" value="${esc(s.name)}">${
      xt
        ? `<label>${t('Server (with http/https)')}</label><input id="eS" value="${esc(s.server)}" autocomplete="off" autocapitalize="off" spellcheck="false"><label>${t('Username')}</label><input id="eL" value="${esc(s.user)}" autocomplete="off" autocapitalize="off" spellcheck="false"><label>${t('Password')}</label><input id="eP" type="password" placeholder="${t('Leave empty to keep the saved one')}" autocomplete="new-password">`
        : link
          ? `<label>${t('Playlist link (M3U / M3U8)')}</label><input id="eK" type="url" value="${esc(s.url || '')}" autocomplete="off">`
          : ''
    }<label>${t('TV guide link (XMLTV, optional)')}</label><input id="eE" type="url" value="${esc(s.epg || '')}"><label>${t('User-Agent (optional, some providers need it)')}</label><input id="eU" value="${esc(s.ua || '')}" placeholder="VLC/3.0.20 LibVLC/3.0.20" autocomplete="off"><p class="fnote bad" id="eMsg" role="alert" hidden></p><div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="eOk">${t('Save')}</button></div>`
  );
  const ok = $('#eOk'),
    msg = $('#eMsg');
  let forced = '';
  $('#dx').onclick = listsDialog;
  ok.onclick = async () => {
    const n = Object.assign({}, s, {
      name: $('#eN').value.trim() || s.name,
      epg: $('#eE').value.trim(),
      ua: $('#eU').value.trim()
    });
    if (xt) {
      n.server = $('#eS').value.trim();
      if (n.server && !/^https?:\/\//i.test(n.server)) n.server = 'http://' + n.server;
      n.user = $('#eL').value.trim();
      n.pass = $('#eP').value || s.pass;
    } else if (link) n.url = $('#eK').value.trim();
    if (xt ? !/^https?:\/\/\S+$/i.test(n.server) || !n.user : link && !/^https?:\/\/\S+$/i.test(n.url)) {
      toast(t('Fill in the fields'));
      return;
    }
    const sig = srcSig(n);
    if (sig === srcSig(s)) {
      Object.assign(s, n);
      LS.set('ap.sources', S.sources);
      toast(t('Saved'));
      listsDialog();
      if (s.id === S.srcId) selectSource(s.id, true);
      return;
    }
    // the server or the login changed: check it first, then take favourites and progress along
    ok.disabled = true;
    ok.textContent = t('Checking your details…');
    const gone = () => !dlg.open || !ok.isConnected;
    let err = forced === sig ? '' : await testSource(n),
      data = null;
    if (gone()) return;
    if (!err) {
      ok.textContent = t('Moving your favourites…');
      try {
        data = await loadSource(n);
      } catch (e) {
        if (forced !== sig) err = t('Could not load the playlist') + ': ' + e.message;
      }
      if (gone()) return;
    }
    if (err) {
      forced = sig;
      msg.textContent = err + ' ' + t('Your favourites may not come along.');
      msg.hidden = false;
      ok.disabled = false;
      ok.textContent = t('Save anyway');
      msg.scrollIntoView({ block: 'nearest' });
      return;
    }
    await moveSource(s, n, data);
  };
}

/* ---------- a playlist changes server or login ----------
   Every favourite, list and progress mark is kept by a code made from the channel's name and address, and the address has
   the server and the login in it. When those change, each code is worked out again for the same channel. */
const srcSig = s => hash(s.type === 'xtream' ? [s.server, s.user, s.pass].join('\n') : s.url || '');
const srcPre = (s, kind) =>
  `${s.server.replace(/\/+$/, '')}/${kind}/${encodeURIComponent(s.user)}/${encodeURIComponent(s.pass)}/`;
// the saved channel list was loaded with another server or login (changed on another device)
function srcStale(src, data) {
  if (src.type !== 'xtream') return !!data.sig && data.sig !== srcSig(src);
  const c = (data.list || []).find(x => x.kind === 'live');
  return !!c && !c.url.startsWith(srcPre(src, 'live'));
}
const XK = ['live', 'movie', 'series'];
async function moveSource(old, neu, data) {
  const map = new Map(),
    xt = old.type === 'xtream',
    list = data ? data.list : [],
    saved = await idbGet('ch:' + old.id),
    oldList = (saved && saved.list) || [],
    oldKeys = new Set(oldList.map(c => c.key)),
    newKeys = new Set(list.map(c => c.key));
  let same = 0;
  if (xt)
    list.forEach(c => {
      const k = XK.find(x => c.url.startsWith(srcPre(neu, x)));
      if (!k) return;
      const was = hash((c.name || '') + '|' + srcPre(old, k) + c.url.slice(srcPre(neu, k).length));
      if (oldList.length && !oldKeys.has(was)) return;
      same++;
      map.set(was, c.key);
    });
  // another provider (or a channel that got another number): the same name
  const exact = new Map(),
    loose = new Map(),
    low = c => c.kind + '|' + (c.name || '').toLowerCase().trim(),
    norm = c => c.kind + '|' + normName(c.name);
  list.forEach(c => {
    if (!exact.has(low(c))) exact.set(low(c), c);
    if (normName(c.name) && !loose.has(norm(c))) loose.set(norm(c), c);
  });
  oldList.forEach(c => {
    if (map.has(c.key) || newKeys.has(c.key)) return;
    const n = exact.get(low(c)) || loose.get(norm(c));
    if (n) map.set(c.key, n.key);
  });
  try {
    if (S.cur) stopPlayback();
    LS.set('ap.pos', POS);
    LS.set('ap.dur', DUR);
    saveWatch();
  } catch (e) {}
  S.switching = true; // no sync until the reload: memory still holds the old codes
  const boxes = Object.keys(localStorage).filter(
      k => PROF_KEYS.includes(k) || ['ap.submem', 'ap.newep', 'ap.epc'].includes(k) || k.startsWith('ap.prof.')
    ),
    sameProvider = xt && same > 0 && same >= list.filter(c => c.kind !== 'series').length / 2;
  if (sameProvider) await moveEpisodes(old, neu, list, boxes, map);
  const swap = v => {
    if (typeof v === 'string') {
      if (map.has(v)) return map.get(v);
      if (/^[[{]/.test(v))
        try {
          return JSON.stringify(swap(JSON.parse(v)));
        } catch (e) {
          return v;
        }
      if (sameProvider)
        for (const k of XK) if (v.startsWith(srcPre(old, k))) return srcPre(neu, k) + v.slice(srcPre(old, k).length);
      return v;
    }
    if (Array.isArray(v)) {
      const r = v.map(swap);
      return r.every(x => typeof x === 'string') ? [...new Set(r)] : r;
    }
    if (v && typeof v === 'object')
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [map.get(k) || k, swap(x)]));
    return v;
  };
  const mine = S.favs.filter(k => map.has(k) || oldKeys.has(k)),
    moved = mine.filter(k => map.has(k) || newKeys.has(k)).length;
  boxes.forEach(k => localStorage.setItem(k, swap(localStorage.getItem(k))));
  if (data) await idbSet('ch:' + old.id, Object.assign(data, { v: 4, at: Date.now(), sig: srcSig(neu) }));
  else await idbDel('ch:' + old.id);
  await idbDel('epg:' + old.id);
  delete neu.epgUrl;
  LS.set(
    'ap.sources',
    S.sources.map(x => (x.id === old.id ? neu : x))
  );
  LS.set('ap.favs', LS.get('ap.favs', []));
  LS.set('ap.lists', LS.get('ap.lists', []));
  sessionStorage.setItem(
    'ap.moved',
    t('Playlist saved.') + (mine.length ? ` ${t('Favourites moved')}: ${moved}/${mine.length}` : '')
  );
  location.hash = '#home';
  location.reload();
}
// episodes are not in the channel list: ask the provider for the series being watched
async function moveEpisodes(old, neu, list, boxes, map) {
  const a = srcPre(old, 'series'),
    b = srcPre(neu, 'series'),
    names = {},
    want = new Set();
  const put = (name, rest) => map.set(hash(name + '|' + a + rest), hash(name + '|' + b + rest));
  const read = o => {
    if (typeof o === 'string') {
      try {
        o = JSON.parse(o);
      } catch (e) {
        return;
      }
    }
    if (!o || typeof o !== 'object') return;
    Object.entries(o).forEach(([k, x]) => {
      if (x && x.url && x.ser && x.url.startsWith(a)) put(x.name.replace(/ · S[^·]*$/, ''), x.url.slice(a.length));
      if (k === 'ap.slast') read2(x);
    });
  };
  const read2 = o => {
    try {
      Object.keys(JSON.parse(o)).forEach(k => want.add(k));
    } catch (e) {}
  };
  boxes.forEach(k => {
    const v = localStorage.getItem(k);
    if (k === 'ap.slast') read2(v);
    else if (k === 'ap.eps') read(v);
    else if (k.startsWith('ap.prof.')) {
      read(v);
      try {
        read(JSON.parse(v)['ap.eps']);
      } catch (e) {}
    }
  });
  list.forEach(c => c.kind === 'series' && (names[c.key] = c));
  const q = [...want]
      .map(k => names[k])
      .filter(Boolean)
      .slice(0, 40),
    until = Date.now() + 25000;
  const work = async () => {
    while (q.length && Date.now() < until) {
      const c = q.shift();
      try {
        const d = await fetchJson(
          `${neu.server.replace(/\/+$/, '')}/player_api.php?username=${encodeURIComponent(neu.user)}&password=${encodeURIComponent(neu.pass)}&action=get_series_info&series_id=${encodeURIComponent(c.seriesId)}`
        );
        Object.values((d && d.episodes) || {}).forEach(l =>
          (l || []).forEach(e => put(c.name, `${e.id}.${e.container_extension || 'mp4'}`))
        );
      } catch (e) {}
    }
  };
  await Promise.race([Promise.all([work(), work(), work()]), new Promise(r => setTimeout(r, 30000))]);
}
{
  const m = sessionStorage.getItem('ap.moved');
  if (m) {
    sessionStorage.removeItem('ap.moved');
    setTimeout(() => toast(m), 1200);
  }
}

/* ---------- follow a team or a show: every time it is in the guide, the reminder is set by itself ---------- */
const FOLLOW = LS.get('ap.follow', []);
const FOLLOW_NO = LS.get('ap.followNo', []).filter(x => +x.split('|').pop() > Date.now() - 600e3); // reminders the user took off
const followFold = x =>
  String(x || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
// whole words, so that "Porto" does not bring "Portugal"
const followHit = title => {
  const h = ' ' + followFold(title) + ' ';
  return FOLLOW.find(f => followFold(f) && h.includes(' ' + followFold(f) + ' '));
};
function followEvents(hours) {
  if (!FOLLOW.length) return [];
  const now = Date.now(),
    until = now + hours * 3600e3,
    ev = new Map();
  for (const c of S.vis) {
    if (c.kind !== 'live') continue;
    for (const p of epgFor(c) || []) {
      if (p.e < now || p.s > until || !followHit(p.t)) continue;
      const k = followFold(p.t) + '|' + Math.round(p.s / 900e3);
      const e = ev.get(k);
      if (!e) ev.set(k, { t: p.t, s: p.s, e: p.e, d: p.d, ch: [c] });
      else if (!e.ch.includes(c)) e.ch.push(c);
    }
  }
  const score = c => (S.favs.includes(c.key) ? 0 : 10) + (/\b(fhd|hd)\b/i.test(c.name || '') ? 0 : 1);
  return [...ev.values()]
    .map(e => {
      e.ch.sort((a, b) => score(a) - score(b));
      return e;
    })
    .sort((a, b) => a.s - b.s);
}
function followCheck() {
  let n = 0;
  for (const e of followEvents(24)) {
    if (e.s < Date.now()) continue;
    const near = r => Math.abs(r.s - e.s) < 900e3 && followFold(r.t) === followFold(e.t);
    if (REM.some(near) || FOLLOW_NO.includes(followFold(e.t) + '|' + e.s)) continue;
    REM.push({ k: e.ch[0].key, s: e.s, t: e.t, n: e.ch[0].name, f: 1 });
    n++;
  }
  if (n) saveRem();
}
setInterval(followCheck, 5 * 60000);
/* called when a reminder is taken off by hand: do not put it back */
function followSkip(p) {
  if (!followHit(p.t)) return;
  FOLLOW_NO.push(followFold(p.t) + '|' + p.s);
  LS.set('ap.followNo', FOLLOW_NO);
}
function followDialog(focusInput) {
  const list = followEvents(7 * 24).slice(0, 40),
    now = Date.now(),
    day = ms =>
      new Date(ms).toDateString() === new Date().toDateString()
        ? t('Today')
        : new Date(ms).toLocaleDateString(LOC, { weekday: 'short', day: 'numeric' });
  openDlg(
    `<div class="gh"><h2>${ic('bell')} ${t('My teams and shows')}</h2><button class="ib" id="dx" aria-label="${t('Close')}">${ic('back')}</button></div><p class="mut">${remPlugin() ? t('Write a team, a sport or a show. When it is in the TV guide, AWplayer reminds you, even when it is closed.') : t('Write a team, a sport or a show. When it is in the TV guide, AWplayer reminds you at the start, with the app open.')}</p><div class="fwadd"><input id="fwI" maxlength="40" autocomplete="off" aria-label="${t('Team or show')}" placeholder="${t('e.g. Benfica, MotoGP, MasterChef')}"><button class="btn p" id="fwA">${ic('plus')} ${t('Follow')}</button></div>${FOLLOW.length ? `<div class="fwl">${FOLLOW.map((f, i) => `<button class="btn" data-fx="${i}" aria-label="${t('Stop following')} ${esc(f)}">${esc(f)} ${ic('close')}</button>`).join('')}</div>` : ''}` +
      (list.length
        ? `<div class="catlist sports">${list
            .map(
              (e, i) =>
                `<button data-fe="${i}"><span><b>${e.s <= now ? `<i class="splive">${t('Live')}</i>` : day(e.s) + ' ' + hm(e.s)}</b> ${esc(e.t)}<small class="mut"> · ${esc(e.ch[0].name)}${e.ch.length > 1 ? ' +' + (e.ch.length - 1) : ''}</small></span></button>`
            )
            .join('')}</div>`
        : FOLLOW.length
          ? `<p class="mut">${Object.keys(S.epg || {}).length ? t('Nothing in the TV guide for now. It appears here as soon as there is.') : t('The TV guide has not loaded yet. Try again in a moment.')}</p>`
          : ''),
    'sportsdlg'
  );
  $('#dx').onclick = () => dlg.close();
  const save = () => {
    LS.set('ap.follow', FOLLOW);
    followCheck();
    followDialog(true);
  };
  const add = () => {
    const x = $('#fwI').value.trim();
    if (followFold(x).length < 2) return $('#fwI').focus();
    if (!FOLLOW.some(f => followFold(f) === followFold(x)) && FOLLOW.length < 30) FOLLOW.push(x);
    save();
    remNotify(true);
  };
  $('#fwA').onclick = add;
  $('#fwI').onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      add();
    }
  };
  $$('[data-fx]', dlg).forEach(
    b =>
      (b.onclick = () => {
        FOLLOW.splice(+b.dataset.fx, 1);
        // the reminders it had set go with it
        for (let i = REM.length - 1; i >= 0; i--)
          if (REM[i].f && !REM[i].done && !followHit(REM[i].t)) REM.splice(i, 1);
        saveRem();
        save();
      })
  );
  $$('[data-fe]', dlg).forEach(
    b =>
      (b.onclick = () => {
        const e = list[+b.dataset.fe],
          r = REM.find(x => Math.abs(x.s - e.s) < 900e3 && followFold(x.t) === followFold(e.t));
        progDialog((r && e.ch.find(c => c.key === r.k)) || e.ch[0], { s: r ? r.s : e.s, e: e.e, t: e.t, d: e.d });
      })
  );
  setTimeout(() => {
    const f = focusInput || !FOLLOW.length ? $('#fwI') : $('[data-fe]', dlg) || $('#dx');
    if (f) f.focus();
  }, 40);
}
Object.assign(PT, {
  'My teams and shows': 'As minhas equipas e programas',
  'Write a team, a sport or a show. When it is in the TV guide, AWplayer reminds you at the start, with the app open.':
    'Escreve uma equipa, um desporto ou um programa. Quando estiver no guia de TV, o AWplayer avisa-te na hora, com a app aberta.',
  'Write a team, a sport or a show. When it is in the TV guide, AWplayer reminds you, even when it is closed.':
    'Escreve uma equipa, um desporto ou um programa. Quando estiver no guia de TV, o AWplayer avisa-te, mesmo com a app fechada.',
  'Team or show': 'Equipa ou programa',
  'e.g. Benfica, MotoGP, MasterChef': 'por exemplo, Benfica, MotoGP, MasterChef',
  Follow: 'Seguir',
  'Stop following': 'Deixar de seguir',
  Today: 'Hoje',
  'Nothing in the TV guide for now. It appears here as soon as there is.':
    'Nada no guia de TV por agora. Aparece aqui assim que houver.'
});

// ===== src/16-subtitles.js =====
/* ---------- online subtitles (OpenSubtitles.com): search by film/episode, pick a language, switch on by itself ---------- */
Object.assign(PT, {
  'Online subtitles': 'Legendas online',
  'Search online': 'Procurar online',
  'Searching subtitles…': 'A procurar legendas…',
  'No subtitles found online': 'Não foram encontradas legendas online',
  Subtitles: 'Legendas',
  'Subtitle languages (in order)': 'Idiomas das legendas (por ordem)',
  'Turn on subtitles automatically': 'Ligar legendas automaticamente',
  'OpenSubtitles API key': 'Chave da API do OpenSubtitles',
  'OpenSubtitles account (optional: 20 a day instead of 5)': 'Conta OpenSubtitles (opcional: 20 por dia em vez de 5)',
  Username: 'Utilizador',
  Password: 'Palavra-passe',
  'Daily download limit reached': 'Limite diário de downloads atingido',
  'Add the OpenSubtitles key in Settings': 'Põe a chave do OpenSubtitles nas Definições',
  'Could not get subtitles': 'Não foi possível obter as legendas',
  'left today': 'restantes hoje',
  downloads: 'downloads',
  'Built in (optional: your own key)': 'Já incluída (opcional: a tua chave)',
  'as in the last episode': 'como no episódio anterior'
});
const SUBL = [
  ['pt-pt', 'Português (PT)'],
  ['pt-br', 'Português (BR)'],
  ['en', 'English'],
  ['es', 'Español'],
  ['fr', 'Français'],
  ['it', 'Italiano'],
  ['de', 'Deutsch'],
  ['nl', 'Nederlands'],
  ['ro', 'Română'],
  ['pl', 'Polski'],
  ['tr', 'Türkçe'],
  ['ar', 'العربية']
];
const subLangs = () => {
  // once: Portuguese users get PT-PT, PT-BR, English (an older remote bug could leave English alone in the first box)
  if (!S.set.subMig && LANG === 'pt') {
    S.set.subLangs = 'pt-pt,pt-br,en';
    S.set.subMig = 1;
    saveSet();
  }
  return (S.set.subLangs || (LANG === 'pt' ? 'pt-pt,pt-br,en' : 'en')).split(',').filter(Boolean);
};
const OS_APP_KEY = 'PK4BCOwRA0rHjsuJ9VKLY0OaTMZMx0oJ'; // AntunesPlayer's OpenSubtitles consumer (identifies the app, not a password)
const OSK = () => (S.set.osKey || '').trim() || OS_APP_KEY;
let osBase = 'https://api.opensubtitles.com/api/v1';
async function osFetch(path, opt) {
  const tok = LS.get('ap.ost', null),
    h = {
      'Api-Key': OSK(),
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'User-Agent': 'AntunesPlayer v1.0',
      'X-User-Agent': 'AntunesPlayer v1.0'
    };
  if (tok && tok.exp > Date.now()) {
    h.Authorization = 'Bearer ' + tok.t;
    if (tok.b) osBase = 'https://' + tok.b + '/api/v1';
  }
  const r = await fetch(osBase + path, Object.assign({ headers: h }, opt || {}));
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(j.message || (j.errors && j.errors[0]) || 'HTTP ' + r.status);
    e.status = r.status;
    e.j = j;
    throw e;
  }
  return j;
}
async function osLogin() {
  const a = LS.get('ap.osu', null);
  if (!a || !a.u || !a.p) return;
  const tok = LS.get('ap.ost', null);
  if (tok && tok.exp > Date.now()) return;
  try {
    const j = await osFetch('/login', { method: 'POST', body: JSON.stringify({ username: a.u, password: a.p }) });
    LS.set('ap.ost', { t: j.token, b: j.base_url, exp: Date.now() + 20 * 3600e3 });
  } catch (e) {}
}
const cleanTitle = n =>
  String(n || '')
    .replace(/\s*·\s*S\d+E\d+.*$/, '')
    .replace(/^[A-Z]{2,3}\s*[:|\-]\s*/, '')
    .replace(/\[[^\]]*\]|\([^)]*\)/g, ' ')
    .replace(/\b(19|20)\d\d\b/g, ' ')
    .replace(/\b(4k|uhd|fhd|hd|sd|multi|legendado|dublado|pt|vo)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
async function subsTarget(c) {
  // what to search for: TMDB id when the provider gives it, otherwise the title (+ year)
  const o = { name: cleanTitle(c.name), year: '', tmdb: '', sn: 0, ep: 0, type: 'movie' };
  if (c.ser) {
    const s = S.byKey[c.ser];
    o.name = cleanTitle(s ? s.name : c.name);
    o.sn = +c.sn || 0;
    o.ep = +(/E(\d+)/.exec(c.name) || [])[1] || 0;
    o.type = 'episode';
    const i = S.detail && S.detail.key === c.ser ? S.dinfo || {} : {};
    o.tmdb = i.tmdb || i.tmdb_id || '';
    o.year = (i.releaseDate || i.releasedate || '').slice(0, 4);
    return o;
  }
  let i = S.detail === c ? S.dinfo || {} : null;
  if (!i && c.vodId) {
    try {
      const x = xbase();
      const d = await fetchJson(
        `${x.base}/player_api.php?username=${x.q(x.s.user)}&password=${x.q(x.s.pass)}&action=get_vod_info&vod_id=${x.q(c.vodId)}`
      );
      i = d.info || {};
    } catch (e) {
      i = {};
    }
  }
  i = i || {};
  o.tmdb = i.tmdb_id || i.tmdb || '';
  o.year = (i.releasedate || i.release_date || '').slice(0, 4) || (/\b(19|20)\d\d\b/.exec(c.name) || [])[0] || '';
  return o;
}
async function subsSearch(c) {
  const o = await subsTarget(c),
    L = subLangs(),
    q = new URLSearchParams({ order_by: 'download_count' });
  if (o.type === 'episode') {
    if (o.tmdb) q.set('parent_tmdb_id', o.tmdb);
    else q.set('query', o.name);
    if (o.sn) q.set('season_number', o.sn);
    if (o.ep) q.set('episode_number', o.ep);
    q.set('type', 'episode');
  } else {
    if (o.tmdb) q.set('tmdb_id', o.tmdb);
    else {
      q.set('query', o.name);
      if (o.year) q.set('year', o.year);
    }
    q.set('type', 'movie');
  }
  // two searches: the chosen languages (so they are always there) and every language (to choose from all that exist)
  const qp = new URLSearchParams(q);
  qp.set('languages', L.join(','));
  qp.sort();
  q.sort();
  const [jp, ja] = await Promise.all([
    osFetch('/subtitles?' + qp.toString()),
    osFetch('/subtitles?' + q.toString()).catch(() => ({ data: [] }))
  ]);
  const rank = l => {
      const i = L.indexOf(String(l).toLowerCase());
      return i < 0 ? 99 : i;
    },
    seen = new Set();
  return (jp.data || [])
    .concat(ja.data || [])
    .map(d => {
      const a = d.attributes || {},
        f = (a.files || [])[0] || {};
      return {
        id: f.file_id,
        lang: String(a.language || '').toLowerCase(),
        rel: a.release || f.file_name || '',
        dl: a.download_count || 0,
        hi: !!a.hearing_impaired
      };
    })
    .filter(x => x.id && !seen.has(x.id) && seen.add(x.id))
    .sort((a, b) => rank(a.lang) - rank(b.lang) || a.lang.localeCompare(b.lang) || a.hi - b.hi || b.dl - a.dl)
    .slice(0, 80);
}
const langName = l => (SUBL.find(x => x[0] === l) || [0, l.toUpperCase()])[1];
// the subtitle file as WebVTT text (cached, so each one is downloaded once)
async function subsVtt(r) {
  let vtt = await idbGet('sub:' + r.id);
  if (!vtt) {
    await osLogin();
    const j = await osFetch('/download', {
      method: 'POST',
      body: JSON.stringify({ file_id: r.id, sub_format: 'webvtt' })
    });
    const tx = await (await fetch(j.link)).text();
    vtt = /^\uFEFF?WEBVTT/.test(tx)
      ? tx
      : 'WEBVTT\n\n' + tx.replace(/\r/g, '').replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2');
    idbSet('sub:' + r.id, vtt);
    if (j.remaining != null) S.subLeft = j.remaining;
  }
  return vtt;
}
async function subsLoad(r, c) {
  const vtt = await subsVtt(r);
  if (S.cur !== c) return false;
  if (NV.on) {
    await nvSub(vtt, r.lang, langName(r.lang) + ' · online');
    return true;
  }
  $$('#v track[data-os]').forEach(x => x.remove());
  const tr = document.createElement('track');
  tr.kind = 'subtitles';
  tr.label = langName(r.lang) + ' · online';
  tr.srclang = r.lang.slice(0, 2);
  tr.dataset.os = r.id;
  tr.src = URL.createObjectURL(new Blob([vtt], { type: 'text/vtt' }));
  v.appendChild(tr);
  const show = () =>
    [...v.textTracks].forEach(x => {
      x.mode = x.label === tr.label ? 'showing' : 'disabled';
    });
  show();
  tr.addEventListener('load', show);
  setTimeout(show, 300);
  return true;
}
function subsErr(e) {
  if (e && (e.status === 406 || /limit|quota/i.test(e.message || ''))) toast(t('Daily download limit reached'));
  else toast(t('Could not get subtitles') + (e && e.message ? ': ' + e.message : ''));
}
/* ---------- series memory: the subtitle you choose in one episode is used again in the next ones ----------
   Kept per series name (the same show in another playlist counts too), so a new episode or a new season starts with
   the same choice: the same online subtitle "family" (language, CC, and the release name with S01E02 left out),
   the same subtitle track of the stream, or subtitles off. */
const subMemKey = c => {
  if (!c || !c.ser) return '';
  const s = S.byKey[c.ser];
  return cleanTitle(s ? s.name : c.name).toLowerCase();
};
const subMem = {
  all: () => LS.get('ap.submem', {}),
  get(c) {
    const k = subMemKey(c);
    return k ? this.all()[k] || null : null;
  },
  set(c, m) {
    const k = subMemKey(c);
    if (!k) return;
    const a = this.all();
    a[k] = Object.assign(m, { t: Date.now() });
    Object.keys(a)
      .sort((x, y) => a[y].t - a[x].t)
      .slice(100)
      .forEach(x => delete a[x]); // the 100 series used last are enough
    LS.set('ap.submem', a);
  }
};
// "Show.Name.S01E03.1080p.WEB-DL.x264-GROUP" → "show name 1080p web dl x264 group": what stays the same from episode to episode
const relWords = r =>
  String(r || '')
    .toLowerCase()
    .replace(/\.(srt|vtt|ass|ssa|sub)$/, '')
    .replace(
      /s\d{1,2}[ ._-]*e\d{1,3}(?:-?e\d{1,3})?|\b\d{1,2}x\d{1,3}\b|\b(?:season|temporada|epis[oó]dio|episode|ep|e)[ ._-]*\d+/g,
      ' '
    )
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(w => w && !/^\d+$/.test(w));
/* Which online subtitle to use.
   - Same version as the video: a 1280×720 picture prefers subtitles made for "720p"/"HD", 1080 for "1080p"/"FHD", and
     the source words in the episode or film name (WEB-DL, BluRay, HDTV, x265…) count too: the same release is in sync.
   - A series remembers the choice (subMem). A language chosen while a preferred one was there (BR with PT available)
     was on purpose and is kept; one chosen only because the preferred ones were missing (fb) gives way to them again. */
const RES = [
  [2000, ['2160p', '4k', 'uhd']],
  [1000, ['1080p', '1080i', 'fhd']],
  [700, ['720p', 'hd']],
  [1, ['480p', '576p', 'sd', 'dvdrip']]
];
const RES_ALL = new Set(RES.flatMap(x => x[1]));
const SRC_WORDS = new Set(
  'web dl webdl webrip bluray brrip bdrip hdtv hdrip dvdrip remux amzn nf dsnp hmax atvp hulu x264 x265 h264 h265 hevc'.split(
    ' '
  )
);
const vidRes = () => {
  const h = v.videoHeight || 0;
  return h ? (RES.find(x => h >= x[0]) || RES[3])[1] : [];
};
// how well a subtitle's release name fits the video playing now (resolution + source words of its name)
function fitVideo(r, c) {
  const w = new Set(relWords(r.rel)),
    res = vidRes(),
    src = relWords(c && c.name).filter(x => SRC_WORDS.has(x));
  let s = 0;
  if (res.length) {
    if (res.some(x => w.has(x))) s += 0.3;
    else if ([...w].some(x => RES_ALL.has(x))) s -= 0.15; // made for another resolution
  }
  s += Math.min(src.filter(x => w.has(x)).length * 0.1, 0.3);
  return s;
}
const langRank = l => {
  const i = subLangs().indexOf(String(l).toLowerCase());
  return i < 0 ? 99 : i;
};
// the best of one language: like the remembered release, fits the video, not CC unless CC was chosen, most downloaded
function bestOf(list, lang, c, m) {
  const want = m && m.rel ? new Set(relWords(m.rel)) : null,
    like = r => {
      if (!want || !want.size) return 0;
      const w = new Set(relWords(r.rel));
      let n = 0;
      w.forEach(x => want.has(x) && n++);
      return n / (want.size + w.size - n);
    },
    cc = m ? !!m.hi : false;
  return list
    .filter(r => r.lang === lang)
    .map(r => ({ r, s: like(r) + fitVideo(r, c) + (r.hi === cc ? 0.2 : 0) + Math.min(r.dl, 1e5) / 1e7 }))
    .sort((a, b) => b.s - a.s)[0].r;
}
function subsPick(list, m, c) {
  if (m && m.k === 'os') {
    const has = l => list.some(r => r.lang === l);
    // chosen only for lack of a preferred language: if a preferred one is there now, it wins
    if (m.fb) {
      const better = list
        .filter(r => langRank(r.lang) < langRank(m.lang))
        .sort((a, b) => langRank(a.lang) - langRank(b.lang))[0];
      if (better) return { r: bestOf(list, better.lang, c, null), again: false };
    }
    if (has(m.lang)) return { r: bestOf(list, m.lang, c, m), again: true };
  }
  return { r: bestOf(list, list[0].lang, c, null), again: false };
}
// was a language the user ranks higher available when this one was chosen? if not, it was only a fallback
const subFallback = (list, r) => !(list || []).some(x => langRank(x.lang) < langRank(r.lang));
const subResLabel = r => (relWords(r.rel).find(x => vidRes().includes(x)) || '').toUpperCase();
// the stream's own subtitle tracks (same numbering as the Audio / Subtitles menu); online ones left out
async function subTracks() {
  let L = [];
  if (NV.on) L = ((await nvTracks()).text || []).map(x => ({ i: x.i, n: x.n || '' }));
  else if (hls)
    L = (hls.subtitleTracks || []).map((x, i) => ({ i, n: x.name || x.lang || 'Sub ' + (i + 1), l: x.lang || '' }));
  else
    L = [...v.textTracks]
      .filter(x => x.kind === 'subtitles' || x.kind === 'captions')
      .map((x, i) => ({ i, n: x.label || x.language || 'Sub ' + (i + 1), l: x.language || '' }));
  return L.filter(x => !/· online$/.test(x.n));
}
function subTrackSet(i) {
  if (NV.on) nvCmd('text', i);
  else if (hls) hls.subtitleTrack = i;
  else
    [...v.textTracks]
      .filter(x => x.kind === 'subtitles' || x.kind === 'captions')
      .forEach((x, n) => (x.mode = n === i ? 'showing' : 'disabled'));
}
// the stream's tracks appear a moment after it starts: look for the remembered one for a few seconds
async function subTrackAgain(c, m) {
  for (let k = 0; k < 12; k++) {
    if (S.cur !== c) return true;
    const L = await subTracks(),
      hit = L.find(x => x.n === m.n) || (m.l ? L.find(x => x.l && x.l === m.l) : null);
    if (hit) {
      subTrackSet(hit.i);
      toast(t('Subtitles') + ': ' + hit.n + ' · ' + t('as in the last episode'));
      return true;
    }
    await new Promise(r => setTimeout(r, 1000));
  }
  return false;
}
async function autoSubs(c) {
  if (c && c.local) return dlSubsApply(c); // downloaded: the subtitles saved with it, no internet needed
  if (!c || c.kind === 'live' || c.kind === 'catchup') return;
  const m = subMem.get(c);
  if (m && m.k === 'off') return; // subtitles were switched off for this series
  if (m && m.k === 'tr' && (await subTrackAgain(c, m))) return;
  if ((!m && S.set.subAuto === false) || !OSK()) return;
  try {
    const list = await subsSearch(c);
    if (S.cur !== c) return;
    S.subList = { k: c.key, list };
    if (!list.length) return;
    // the picture size is known a moment after the start: wait for it (up to 4 s) to match the subtitle's version
    for (let k = 0; k < 8 && !v.videoHeight && S.cur === c; k++) await new Promise(res => setTimeout(res, 500));
    if (S.cur !== c) return;
    const { r, again } = subsPick(list, m, c),
      q = subResLabel(r);
    const ok = await subsLoad(r, c);
    if (ok)
      toast(
        t('Subtitles') +
          ': ' +
          langName(r.lang) +
          (q ? ' · ' + q : '') +
          (again ? ' · ' + t('as in the last episode') : '')
      );
  } catch (e) {
    if (S.cur === c) subsErr(e);
  }
}
function onlineSubsHtml(c) {
  if (!c || c.kind === 'live') return '';
  const L = S.subList && S.subList.k === c.key ? S.subList.list : null;
  return (
    `<label>${t('Online subtitles')}${S.subLeft != null ? ` <small class="mut">· ${S.subLeft} ${t('left today')}</small>` : ''}</label>` +
    (L
      ? L.length
        ? `<div class="catlist">${L.map((r, i) => `${!i || L[i - 1].lang !== r.lang ? `<p class="mut oslang">${esc(langName(r.lang))}</p>` : ''}<button data-os="${i}"><span>${esc(langName(r.lang))}${r.hi ? ' · CC' : ''} <small class="mut">${esc(r.rel).slice(0, 60)} · ${r.dl} ${t('downloads')}</small></span></button>`).join('')}</div>`
        : `<p class="mut">${t('No subtitles found online')}</p>`
      : `<div class="row" style="justify-content:flex-start"><button class="btn" id="osGo">${ic('search')} ${t('Search online')}</button></div>`)
  );
}
function wireOnlineSubs(c, reopen) {
  const g = $('#osGo', dlg);
  if (g)
    g.onclick = async () => {
      if (!OSK()) {
        toast(t('Add the OpenSubtitles key in Settings'));
        return;
      }
      g.disabled = true;
      g.textContent = t('Searching subtitles…');
      try {
        S.subList = { k: c.key, list: await subsSearch(c) };
      } catch (e) {
        subsErr(e);
      }
      S.osFocus = true;
      reopen();
    };
  if (S.osFocus) {
    S.osFocus = false;
    const f0 = $('[data-os]', dlg);
    if (f0)
      setTimeout(() => {
        f0.focus();
        f0.scrollIntoView({ block: 'nearest' });
      }, 30);
  }
  $$('[data-os]', dlg).forEach(
    b =>
      (b.onclick = async () => {
        const r = S.subList.list[+b.dataset.os];
        dlg.close();
        try {
          if (await subsLoad(r, c)) {
            toast(t('Subtitles') + ': ' + langName(r.lang));
            subMem.set(c, { k: 'os', lang: r.lang, hi: r.hi, rel: r.rel, fb: subFallback(S.subList.list, r) }); // the next episodes start with this one
          }
        } catch (e) {
          subsErr(e);
        }
      })
  );
}

// ===== src/17-antunesflix.js =====
/* ---------- AWFLIX: films and series together, organised like Netflix ---------- */
Object.assign(PT, {
  'My list': 'A minha lista',
  'Top 10 best rated': 'Top 10 com melhor nota',
  'New on AWFLIX': 'Novidades no AWFLIX',
  'Top rated films': 'Filmes mais bem avaliados',
  'Top rated series': 'Séries mais bem avaliadas',
  'Your list is empty. Add films and series with the star.':
    'A tua lista está vazia. Junta filmes e séries com a estrela.',
  'Next episode in': 'Próximo episódio em',
  'Watch credits': 'Ver créditos',
  films: 'filmes',
  Play: 'Ver',
  'More info': 'Mais informação'
});
S.flixTab = 'all';
let flixHeroT = 0;
const FLIX_KINDS = { all: ['vod', 'series'], series: ['series'], movies: ['vod'] };
function contFor(kinds) {
  return contList().filter(c => kinds.includes(c.kind) || (kinds.includes('series') && (c.ser || c.cont)));
}
function top10Html(list) {
  return `<section class="hrow vrow top10"><div class="rh"><h3>${t('Top 10 best rated')}</h3></div><div class="rail">${list.map((c, i) => `<div class="t10" ><span class="t10n">${i + 1}</span>${posterHtml(c)}</div>`).join('')}</div></section>`;
}
const groupBy = (arr, f) => {
  const m = new Map();
  for (const c of arr) {
    const k = f(c);
    let a = m.get(k);
    if (!a) m.set(k, (a = []));
    a.push(c);
  }
  return m;
};
let lazyRest = [],
  lazyHtml = null,
  lazyIO = null;
function lazyRows(box) {
  if (lazyIO) lazyIO.disconnect();
  const sent = $('#fxMore', box);
  if (!sent) return;
  const more = () => {
    const div = document.createElement('div');
    div.innerHTML = lazyRest.splice(0, 8).map(lazyHtml).join('');
    sent.before(div);
    wireItems(div);
    wireSeeAll(div);
    if (!lazyRest.length) {
      lazyIO.disconnect();
      sent.remove();
    }
  };
  if (!('IntersectionObserver' in window)) {
    while (lazyRest.length) more();
    return;
  }
  const sc = /(auto|scroll)/.test(getComputedStyle(box).overflowY) ? box : null;
  lazyIO = new IntersectionObserver(
    es => {
      if (es[0].isIntersecting) more();
    },
    { root: sc, rootMargin: '900px 0px' }
  );
  lazyIO.observe(sent);
}
function wireSeeAll(root) {
  if (S.view === 'flix')
    $$('.seeall[data-sort]:not([data-g])', root).forEach(b => {
      b.classList.add('fxcat2');
    });
  $$('.seeall.fxcat2', root).forEach(
    b =>
      (b.onclick = () => {
        S.flixSort = b.dataset.sort === 'top' ? 'top' : 'new';
        S.flixKind =
          b.dataset.m === 'series' ? 'series' : S.flixTab === 'all' && b.dataset.sort === 'new' ? 'all' : 'movies';
        S.flixTab = 'catalog';
        S.flixGenre = '';
        S.flixCat = null;
        renderFlix();
        const bx = $('#vFlix');
        if (bx) bx.scrollTop = 0;
      })
  );
  $$('[data-gen]', root).forEach(
    b =>
      (b.onclick = () => {
        S.flixCat = null;
        S.flixGenre = S.flixGenre === b.dataset.gen && b.closest('.fxgen') ? '' : b.dataset.gen;
        S.flixKind = 'all';
        renderFlix();
        const bx = $('#vFlix');
        if (bx) bx.scrollTop = 0;
        if (S.set.tv)
          setTimeout(() => {
            const f = $(`.fxgen [data-gen="${S.flixGenre}"]`) || $('.fxgen [data-gen]');
            if (f) f.focus();
          }, 20);
      })
  );
  $$('.seeall[data-g]:not([data-gen])', root).forEach(b => {
    if (S.view === 'flix') b.classList.add('fxcat');
  });
  $$('.seeall.fxcat', root).forEach(
    b =>
      (b.onclick = () => {
        const sec = b.closest('section'),
          h = sec && $('h3', sec);
        S.flixCat = { m: b.dataset.m, g: b.dataset.g, label: h ? h.firstChild.textContent.trim() : '' };
        S.flixGenre = '';
        renderFlix();
        const bx = $('#vFlix');
        if (bx) bx.scrollTop = 0;
      })
  );
  $$('.seeall:not([data-gen]):not(.fxcat):not(.fxcat2)', root).forEach(
    b =>
      (b.onclick = () => {
        const m = b.dataset.m;
        go(m === 'vod' ? 'movies' : 'series');
        setTimeout(() => {
          if (b.dataset.g) {
            S.group = b.dataset.g;
            S.gsel[S.mode] = S.group;
          } else if (b.dataset.sort) {
            S.sort[S.mode] = b.dataset.sort === 'top' ? 'rate' : 'new';
            S.group = GDEF[S.mode] + '!';
          }
          S.shown = 250;
          renderBrowse();
          $('#list').scrollTop = 0;
        }, 0);
      })
  );
}
// "Because you watched X": more from the same genre as the last thing watched, best rated first, nothing already seen
function becauseRow(kinds, all) {
  const last = contFor(kinds)[0];
  if (!last) return null;
  const base = (last.ser && S.byKey[last.ser]) || last;
  if (!base.group) return null;
  const list = all
    .filter(
      c => c.kind === base.kind && c.group === base.group && c.key !== base.key && c.logo && !SEEN[c.key] && !POS[c.key]
    )
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 24);
  return list.length >= 4 ? [t('Because you watched') + ' ' + base.name, list] : null;
}
// "Surprise me": a random well-rated title you have not seen yet; opens its page
function surprise(pool) {
  const fresh = pool.filter(c => !SEEN[c.key] && !POS[c.key]),
    good = fresh.filter(c => c.rating >= 6.5),
    from = good.length >= 10 ? good : fresh.length ? fresh : pool;
  const c = from[Math.floor(Math.random() * from.length)];
  if (c) openDetail(c);
}
Object.assign(PT, { 'Surprise me': 'Surpreende-me', 'Because you watched': 'Porque viste' });
/* ---------- genres: Netflix-style rows (Comedy, Romance, Christmas…) ----------
   Series lists usually carry the genre; films often don't, so it is read from the film's details
   (when you open one, and a few at a time in the background) and kept on the device. */
const GEN = LS.get('ap.gen', {});
let genSaveT = 0;
const saveGen = () => {
  clearTimeout(genSaveT);
  genSaveT = setTimeout(() => {
    const k = Object.keys(GEN);
    if (k.length > 9000) k.slice(0, k.length - 9000).forEach(x => delete GEN[x]);
    LS.set('ap.gen', GEN);
  }, 800);
};
// [id, English label, what that genre is called in the providers' genre text (en/pt/es/fr/it/de)]
const GENRES = [
  ['xmas', 'Christmas', /christmas|xmas|\bnatal|navidad|no[eë]l\b|weihnacht/i],
  ['comedy', 'Comedy', /com[eé]d|kom[oö]die|humou?r|sitcom|rom-?com/i],
  ['romance', 'Romance', /roman(ce|tic|tico|tique|tisch|zo)|rom[aâá]ntic|rom-?com/i],
  ['action', 'Action', /\ba[cç][cç]?[aã]o\b|action|acci[oó]n|azione/i],
  ['adventure', 'Adventure', /advent|aventur|abenteuer/i],
  ['animation', 'Animation', /anima[tcç]|anime|cartoon|zeichentrick/i],
  ['family', 'Family & kids', /fam[ií]l|\bkids\b|infantil|enfant|crian[cç]/i],
  ['horror', 'Horror', /horr|terror|orrore/i],
  ['thriller', 'Thriller', /thriller|suspen/i],
  ['crime', 'Crime', /\bcrim|polic|krimi|gangster/i],
  ['drama', 'Drama', /drama/i],
  ['scifi', 'Sci-fi', /sci[- ]?fi|science.?fiction|fic[cç][aã]o cient|ciencia ficci|science-fiction/i],
  ['fantasy', 'Fantasy', /fant[aá]s/i],
  ['mystery', 'Mystery', /myst|mist[eé]ri/i],
  ['docs', 'Documentaries', /docum|\bdocu/i],
  ['war', 'War', /\bwar\b|guerr|krieg|b[eé]lic/i],
  ['history', 'History', /hist[oó]r|geschicht/i],
  ['music', 'Music', /m[uú]sic/i],
  ['western', 'Western', /western|faroeste/i],
  ['reality', 'Reality TV', /reality/i]
];
const XMAS_TITLE = /christmas|xmas|\bnatal\b|navidad|\bno[eë]l\b|grinch|santa claus|pai natal|weihnacht/i;
Object.assign(PT, {
  Christmas: 'Natal',
  Comedy: 'Comédia',
  Romance: 'Romance',
  Action: 'Ação',
  Adventure: 'Aventura',
  Animation: 'Animação',
  'Family & kids': 'Família e crianças',
  Horror: 'Terror',
  Thriller: 'Suspense',
  Crime: 'Crime',
  Drama: 'Drama',
  'Sci-fi': 'Ficção científica',
  Fantasy: 'Fantasia',
  Mystery: 'Mistério',
  Documentaries: 'Documentários',
  War: 'Guerra',
  History: 'História',
  Music: 'Música',
  Western: 'Western',
  'Reality TV': 'Reality shows',
  Genres: 'Géneros'
});
// the same genre text repeats across thousands of titles: match the ~20 genre patterns once per distinct text
const GTXT = new Map();
function genresOfText(txt) {
  if (!txt) return [];
  let r = GTXT.get(txt);
  if (!r) {
    r = GENRES.map(g => [g[0], txt.search(g[2])])
      .filter(x => x[1] > -1)
      .sort((a, b) => a[1] - b[1])
      .map(x => x[0]);
    if (GTXT.size > 50000) GTXT.clear();
    GTXT.set(txt, r);
  }
  return r;
}
function genreOf(c) {
  const txt = c.genre || GEN[c.key] || '';
  // cached per title; checked field by field (no string built per call: this runs inside sorts of thousands of titles)
  if (c._gt !== txt || c._gn !== c.name || c._gp !== c.group || c._gv !== streamVer) {
    c._gt = txt;
    c._gn = c.name;
    c._gp = c.group;
    c._gv = streamVer;
    c._g = genresOfText(txt).slice();
    if (!c._g.includes('xmas') && XMAS_TITLE.test(c.name || '')) c._g.push('xmas');
    if (PLATS) for (const p of platOf(c)) c._g.push(p); // streaming services (31-streaming.js)
  }
  return c._g;
}
const genSort = (a, b) => (b.rating || 0) - (a.rating || 0) || (b.added || 0) - (a.added || 0);
const xmasSeason = () => {
  const d = new Date(),
    m = d.getMonth();
  return m === 10 || m === 11 || (m === 0 && d.getDate() <= 6);
};
function genreGroups(all) {
  const m = {};
  for (const c of all) for (const g of genreOf(c)) (m[g] || (m[g] = [])).push(c);
  return m;
}
// one row per genre with at least 4 titles, in the order of GENRES (Christmas goes to the end out of season)
// a film whose main genre is this one comes before films that only have it as a side genre
const genByMain = id => (a, b) => (genreOf(a).indexOf(id) > 0) - (genreOf(b).indexOf(id) > 0) || genSort(a, b);
// same order as .sort(genByMain(id)), but each title's flag is worked out once instead of twice per comparison
function sortByMain(arr, id) {
  return arr
    .map(c => [genreOf(c).indexOf(id) > 0 ? 1 : 0, c])
    .sort((a, b) => a[0] - b[0] || genSort(a[1], b[1]))
    .map(x => x[1]);
}
function genreRows(all, used) {
  const m = genreGroups(all.filter(c => c.logo)),
    ids = GENRES.map(g => g[0]);
  if (!xmasSeason()) ids.push(ids.shift());
  used = used || new Set();
  return ids
    .map(id => {
      const list = sortByMain(m[id] || [], id);
      if (list.length < 4) return null;
      return [t(GENRES.find(g => g[0] === id)[1]), pickRow(list, 24, 'g:' + id, used), { gen: id }, list.length];
    })
    .filter(Boolean);
}
function genreChips(all) {
  const m = genreGroups(all),
    hideP = typeof fxLookOn === 'function' && fxLookOn(), // the new look has the "By service" row instead
    ids = GENRES.map(g => g[0]).filter(id => (m[id] || []).length >= 4 && !(hideP && id.startsWith('p-')));
  if (!xmasSeason()) {
    const i = ids.indexOf('xmas');
    if (i > -1) ids.push(ids.splice(i, 1)[0]);
  }
  return ids.length
    ? `<nav class="fxtabs fxgen" aria-label="${t('Genres')}">${ids.map(id => `<button data-gen="${id}" class="${S.flixGenre === id ? 'on' : ''}">${t(GENRES.find(g => g[0] === id)[1])}</button>`).join('')}</nav>`
    : '';
}
// background: read the genre of a few films at a time (best rated and newest first), gently, and keep it
let genBusy = false,
  genDone = 0;
async function genEnrich() {
  const x = xbase();
  if (genBusy || !x || genDone >= 150) return;
  const films = S.vis.filter(c => c.kind === 'vod' && c.vodId && c.logo && !c.genre && GEN[c.key] == null);
  if (!films.length) return;
  const seen = new Set(),
    queue = films
      .slice()
      .sort(genSort)
      .slice(0, 100)
      .concat(
        films
          .slice()
          .sort((a, b) => (b.added || 0) - (a.added || 0))
          .slice(0, 60)
      )
      .filter(c => !seen.has(c.key) && seen.add(c.key));
  genBusy = true;
  const src = S.srcId;
  let got = 0;
  try {
    for (const c of queue) {
      if (genDone >= 150 || S.srcId !== src) break;
      // while anything is playing, leave the server alone (busy IPTV servers slow the stream down)
      while (S.cur && !v.paused && S.srcId === src) await new Promise(r => setTimeout(r, 5000));
      try {
        const d = await fetchJson(
          `${x.base}/player_api.php?username=${x.q(x.s.user)}&password=${x.q(x.s.pass)}&action=get_vod_info&vod_id=${x.q(c.vodId)}`
        );
        GEN[c.key] = (d && d.info && d.info.genre) || '';
        if (GEN[c.key]) got++;
        genDone++;
        saveGen();
      } catch (e) {
        genDone++;
      }
      await new Promise(r => setTimeout(r, 1200));
    }
  } finally {
    genBusy = false;
  }
  // show the new rows if the user is still at the top of AWFLIX and not in the middle of something
  const box = $('#vFlix');
  if (
    got &&
    S.view === 'flix' &&
    box &&
    box.scrollTop < 40 &&
    !S.flixGenre &&
    !(document.activeElement && box.contains(document.activeElement) && S.set.tv)
  )
    renderFlix();
}

// ===== src/18-cast-downloads.js =====
/* ---------- send to the TV (Chromecast). In the Android app the system's device picker (ExtPlayer.cast);
   in Chrome, Google's Cast sender. Live Xtream channels are sent as HLS, which the Chromecast plays. ---------- */
Object.assign(PT, {
  'Send to TV (Chromecast)': 'Enviar para a TV (Chromecast)',
  'Looking for TVs…': 'A procurar TVs…',
  'Playing on the TV': 'A dar na TV',
  'No Chromecast found on this network': 'Nenhum Chromecast encontrado nesta rede',
  'This cannot be sent to the TV': 'Isto não pode ser enviado para a TV',
  'On now': 'A dar agora',
  Statistics: 'Estatísticas',
  Downloads: 'Descarregados',
  Download: 'Descarregar',
  Downloaded: 'Descarregado',
  'Downloading…': 'A descarregar…',
  'Download started. Follow it in AWFLIX → Downloads.': 'Começou a descarregar. Acompanha em AWFLIX → Descarregados.',
  'Nothing downloaded yet. Open a film and tap Download, or use More → Download while watching.':
    'Ainda não descarregaste nada. Abre um filme e toca em Descarregar, ou usa Mais → Descarregar enquanto vês.',
  'Delete download': 'Apagar',
  Failed: 'Falhou',
  Stopped: 'Parado',
  'Try again': 'Tentar de novo',
  Stop: 'Parar',
  'New episodes': 'Episódios novos',
  new: 'novos',
  New: 'Novo',
  'New episodes of': 'Há episódios novos de',
  'Open on YouTube': 'Abrir no YouTube',
  'Search the trailer on YouTube': 'Procurar o trailer no YouTube',
  'No trailer from the provider for this title.': 'O fornecedor não tem trailer para este título.'
});
var castable = () =>
  !!S.cur &&
  !S.cur.local &&
  (NATIVE
    ? !!(Capacitor.Plugins.ExtPlayer && Capacitor.Plugins.ExtPlayer.cast)
    : !DESKTOP && /Chrome\//.test(navigator.userAgent) && !/Edg\/|OPR\//.test(navigator.userAgent));
function castUrl(c) {
  let u = c.useTs ? c.url.replace(/\.m3u8(\?.*)?$/, '.ts$1') : c.url || '';
  if (!/^https?:/.test(u)) return '';
  if (c.kind === 'live' && /\/live\/[^?]+\.ts(\?|$)/.test(u)) u = u.replace(/\.ts(\?|$)/, '.m3u8$1');
  return u;
}
const castType = u =>
  /\.m3u8(\?|$)/i.test(u)
    ? 'application/x-mpegURL'
    : /\.mkv(\?|$)/i.test(u)
      ? 'video/x-matroska'
      : /\.webm(\?|$)/i.test(u)
        ? 'video/webm'
        : /\.ts(\?|$)/i.test(u)
          ? 'video/mp2t'
          : 'video/mp4';
let castP = null;
function castWebLoad() {
  return (
    castP ||
    (castP = new Promise((ok, ko) => {
      if (window.cast && cast.framework) {
        ok();
        return;
      }
      window.__onGCastApiAvailable = a => (a ? ok() : ko(new Error('nocast')));
      const sc = document.createElement('script');
      sc.src = 'https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1';
      sc.onerror = () => ko(new Error('load'));
      document.head.appendChild(sc);
      setTimeout(() => ko(new Error('timeout')), 12000);
    }).catch(e => {
      castP = null;
      throw e;
    }))
  );
}
async function castCur() {
  const c = S.cur;
  if (!c) return;
  const url = castUrl(c);
  if (!url) {
    toast(t('This cannot be sent to the TV'));
    return;
  }
  const live = c.kind === 'live',
    m = {
      url,
      type: castType(url),
      title: c.name || '',
      image: /^https?:/.test(c.logo || '') ? c.logo : '',
      live,
      pos: live ? 0 : Math.floor(v.currentTime || 0)
    };
  if (NATIVE) {
    try {
      toast(t('Looking for TVs…'));
      const r = await Capacitor.Plugins.ExtPlayer.cast(m);
      if (r && r.ok) {
        v.pause();
        toast(t('Playing on the TV'));
      }
    } catch (e) {
      toast(t('No Chromecast found on this network'));
    }
    return;
  }
  try {
    await castWebLoad();
    const ctx = cast.framework.CastContext.getInstance();
    ctx.setOptions({
      receiverApplicationId: chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID,
      autoJoinPolicy: chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED
    });
    if (!ctx.getCurrentSession()) await ctx.requestSession();
    const ses = ctx.getCurrentSession(),
      mi = new chrome.cast.media.MediaInfo(m.url, m.type);
    mi.streamType = live ? chrome.cast.media.StreamType.LIVE : chrome.cast.media.StreamType.BUFFERED;
    mi.metadata = new chrome.cast.media.GenericMediaMetadata();
    mi.metadata.title = m.title;
    if (m.image) mi.metadata.images = [new chrome.cast.Image(m.image)];
    const rq = new chrome.cast.media.LoadRequest(mi);
    rq.currentTime = m.pos;
    await ses.loadMedia(rq);
    v.pause();
    toast(t('Playing on the TV'));
  } catch (e) {
    if (e === 'cancel' || (e && e.code === 'cancel')) return;
    toast(t('No Chromecast found on this network'));
  }
}
// a cast button next to the others at the top of the player
(() => {
  const b = document.createElement('button');
  b.className = 'ob';
  b.id = 'cCast';
  b.setAttribute('aria-label', 'Chromecast');
  b.innerHTML = ic('cast');
  b.onclick = e => {
    e.stopPropagation();
    castCur();
  };
  const ref = $('#cMore');
  if (ref) ref.before(b);
  const upd = () => {
    b.hidden = !castable();
  };
  v.addEventListener('loadstart', upd);
  upd();
})();

/* ---------- downloads (Android app): films and episodes saved inside the app, to watch offline ---------- */
var dlNative = () => NATIVE && !!(Capacitor.Plugins.ExtPlayer && Capacitor.Plugins.ExtPlayer.dlStart);
var DLS = {},
  dlT = 0;
async function dlSync() {
  if (!dlNative()) return;
  try {
    const r = await Capacitor.Plugins.ExtPlayer.dlList();
    DLS = {};
    ((r && r.list) || []).forEach(d => (DLS[d.key] = d));
  } catch (e) {}
}
async function dlStart(c, quiet) {
  if (!c || !c.url || !dlNative()) return;
  const ext = (/\.(mp4|mkv|avi|mov|webm|ts)(\?|$)/i.exec(c.url) || [, 'mp4'])[1].toLowerCase();
  const base = c.ser && S.byKey[c.ser] ? S.byKey[c.ser] : c;
  try {
    await Capacitor.Plugins.ExtPlayer.dlStart({
      id: 'd' + Math.abs(hash(c.key)),
      key: c.key,
      url: c.url,
      ua: uaHdr()['User-Agent'] || '',
      name: c.name || '',
      ext,
      logo: base.logo || '',
      ser: c.ser || ''
    });
    if (!quiet) toast(t('Download started. Follow it in AWFLIX → Downloads.'));
    await dlSync();
    dlPoll();
  } catch (e) {
    toast(t('Failed'));
  }
}
function dlPoll() {
  clearTimeout(dlT);
  const run = Object.values(DLS).some(d => d.state === 'run' || d.state === 'queue');
  if (!run) return;
  dlT = setTimeout(async () => {
    await dlSync();
    if (S.view === 'flix' && S.flixTab === 'dl') renderFlix();
    else if (S.view === 'flix' && S.detail && $('.nfdlb')) renderFxDetail(S.detail);
    dlPoll();
  }, 2000);
}
const fmtMB = b =>
  b >= 1073741824
    ? (b / 1073741824).toFixed(1).replace('.', LANG === 'pt' ? ',' : '.') + ' GB'
    : Math.round(b / 1048576) + ' MB';
function dlHtml() {
  const grp = d => (d.ser ? (S.byKey[d.ser] && S.byKey[d.ser].name) || String(d.name).split(' · ')[0] : '');
  const L = Object.values(DLS).sort(
    (a, b) => grp(a).localeCompare(grp(b)) || String(a.name).localeCompare(String(b.name), undefined, { numeric: true })
  );
  let last = null;
  dlPoll();
  if (!L.length)
    return `<div class="empty"><p>${t('Nothing downloaded yet. Open a film and tap Download, or use More → Download while watching.')}</p></div>`;
  return `<div class="dlist">${L.map(d => {
    const g = grp(d),
      hd = g !== last ? `<h3 class="dlh">${esc(g || t('Films'))}</h3>` : '';
    last = g;
    const pct = d.total ? Math.min(100, Math.round((d.size / d.total) * 100)) : 0,
      st =
        d.state === 'ok'
          ? fmtMB(d.size)
          : d.state === 'run'
            ? `${t('Downloading…')} ${d.total ? pct + '%' : fmtMB(d.size)}`
            : d.state === 'queue'
              ? t('Waiting')
              : d.state === 'stop'
                ? t('Stopped')
                : t('Failed');
    return `${hd}<div class="dli"><button class="dlp" data-dlp="${esc(d.id)}" ${d.state === 'ok' ? '' : 'disabled'}><span class="dlimg">${d.logo ? `<img loading="lazy" src="${esc(d.logo)}" alt="" onerror="this.remove()">` : ''}${d.state === 'ok' ? `<i>${ic('play')}</i>` : ''}</span><span class="dlt"><b>${esc(d.name)}</b><small>${esc(st)}</small>${d.state === 'run' ? `<i class="dlbar"><i style="width:${pct}%"></i></i>` : ''}</span></button>${d.state === 'run' || d.state === 'queue' ? `<button class="btn" data-dls="${esc(d.id)}">${t('Stop')}</button>` : d.state !== 'ok' ? `<button class="btn" data-dlr="${esc(d.id)}">${t('Try again')}</button>` : ''}<button class="ib" data-dld="${esc(d.id)}" aria-label="${t('Delete download')}">${ic('close')}</button></div>`;
  }).join('')}</div>`;
}
function dlWire(box) {
  const byId = id => Object.values(DLS).find(d => d.id === id),
    P = () => Capacitor.Plugins.ExtPlayer;
  $$('[data-dlp]', box).forEach(
    b =>
      (b.onclick = () => {
        const d = byId(b.dataset.dlp);
        if (!d || !d.path) return;
        const orig = S.byKey[d.key] || EPS[d.key];
        enterFsFor(
          Object.assign({}, orig || { name: d.name, logo: d.logo, kind: 'vod', ser: d.ser || undefined }, {
            key: d.key,
            url: Capacitor.convertFileSrc('file://' + d.path),
            local: true,
            kind: 'vod'
          })
        );
      })
  );
  $$('[data-dld]', box).forEach(
    b =>
      (b.onclick = async () => {
        await P()
          .dlDelete({ id: b.dataset.dld })
          .catch(() => {});
        await dlSync();
        renderFlix();
      })
  );
  $$('[data-dls]', box).forEach(
    b =>
      (b.onclick = async () => {
        await P()
          .dlStop({ id: b.dataset.dls })
          .catch(() => {});
        setTimeout(async () => {
          await dlSync();
          renderFlix();
        }, 800);
      })
  );
  $$('[data-dlr]', box).forEach(
    b =>
      (b.onclick = async () => {
        const d = byId(b.dataset.dlr);
        await P()
          .dlStart(d)
          .catch(() => {});
        await dlSync();
        renderFlix();
      })
  );
}
dlSync();

// ===== src/19-flix-extras.js =====
/* ---------- trailer inside the app (YouTube), or a YouTube search when the provider has none ---------- */
function trailerDialog(c, tr, year) {
  const id =
    (/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/.exec(tr || '') || [])[1] || (/^[\w-]{11}$/.test(tr || '') ? tr : '');
  const q =
    'https://www.youtube.com/results?search_query=' +
    encodeURIComponent(cleanTitle(c.name) + ' ' + (year || '') + ' trailer');
  if (!id) {
    openDlg(
      `<h2>${t('Trailer')}</h2><p class="mut">${t('No trailer from the provider for this title.')}</p><div class="row"><button class="btn" id="dx">${t('Close')}</button><button class="btn p" id="tyq">${ic('search')} ${t('Search the trailer on YouTube')}</button></div>`
    );
    $('#dx').onclick = () => dlg.close();
    $('#tyq').onclick = () => {
      dlg.close();
      openExternal(q);
    };
    $('#tyq').focus();
    return;
  }
  if (S.cur && !v.paused) v.pause();
  openDlg(
    `<div class="trw"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="${t('Trailer')}"></iframe></div><div class="row"><button class="btn" id="tyo">${t('Open on YouTube')}</button><button class="btn p" id="dx">${t('Close')}</button></div>`,
    'trailer'
  );
  $('#dx').onclick = () => dlg.close();
  $('#tyo').onclick = () => {
    dlg.close();
    openExternal('https://www.youtube.com/watch?v=' + id);
  };
  $('#dx').focus();
  dlg.addEventListener(
    'close',
    () => {
      const f = $('.trw iframe', dlg);
      if (f) f.src = 'about:blank';
    },
    { once: true }
  );
}

/* ---------- "On now": every channel with what is on right now, favourites first ---------- */
function nowDialog() {
  const favs = new Set(S.favs),
    live = S.vis.filter(c => c.kind === 'live');
  const L = live
      .map(c => ({ c, nn: nowNext(c) }))
      .sort((a, b) => favs.has(b.c.key) - favs.has(a.c.key) || !!(b.nn && b.nn.now) - !!(a.nn && a.nn.now))
      .slice(0, 300),
    n = Date.now();
  openDlg(
    `<div class="shh"><h2>${t('On now')}</h2><button class="ib" id="dx" aria-label="${t('Close')}">${ic('close')}</button></div><div class="nowg">${
      L.map(({ c, nn }) => {
        const p = nn && nn.now,
          pr = p ? Math.round(((n - p.s) / (p.e - p.s)) * 100) : 0;
        return `<button class="nowc" data-k="${c.key}"><span class="nowl">${logoHtml(c)}</span><span class="nowt"><small>${seg(shownNum(c))} ${esc(c.name)}${favs.has(c.key) ? ' ★' : ''}</small><b>${p ? esc(p.t) : esc(c.group || '')}</b>${p ? `<i class="pb"><i style="width:${pr}%"></i></i><small>${hm(p.s)}–${hm(p.e)}${nn.next ? ` · ${t('Next')}: ${hm(nn.next.s)} ${esc(nn.next.t)}` : ''}</small>` : ''}</span></button>`;
      }).join('') || `<p class="mut">${t('Nothing found')}</p>`
    }</div>`,
    'sheet wide'
  );
  $('#dx').onclick = () => dlg.close();
  $$('.nowc', dlg).forEach(
    b =>
      (b.onclick = () => {
        const c = S.byKey[b.dataset.k];
        dlg.close();
        if (c) enterFsFor(c);
      })
  );
  const f = $('.nowc', dlg);
  if (f && S.set.tv) f.focus();
}

/* ---------- new episodes of the series you watch: checked twice a day, shown as a row and a badge ---------- */
var NEWEP = LS.get('ap.newep', {}),
  EPC = LS.get('ap.epc', {}),
  newEpBusy = false;
async function newEpCheck() {
  const x = xbase();
  if (newEpBusy || !x) return;
  const now = Date.now();
  const sers = Object.keys(SLAST)
    .map(k => S.byKey[k])
    .filter(c => c && c.seriesId && (!EPC[c.key] || now - EPC[c.key].t > 12 * 3600e3))
    .slice(0, 15);
  if (!sers.length) return;
  newEpBusy = true;
  const found = [];
  try {
    for (const c of sers) {
      if (S.cur && !v.paused) break; // leave the server alone while something plays
      try {
        const d = await fetchJson(
          `${x.base}/player_api.php?username=${x.q(x.s.user)}&password=${x.q(x.s.pass)}&action=get_series_info&series_id=${x.q(c.seriesId)}`
        );
        const cnt = Object.values((d && d.episodes) || {}).reduce((a, l) => a + (l || []).length, 0),
          old = EPC[c.key];
        if (old && cnt > old.n) {
          NEWEP[c.key] = { n: cnt - old.n + ((NEWEP[c.key] && NEWEP[c.key].n) || 0), at: now };
          found.push(c.name);
        }
        if (cnt) EPC[c.key] = { n: cnt, t: now };
      } catch (e) {}
      await new Promise(r => setTimeout(r, 800));
    }
  } finally {
    newEpBusy = false;
    LS.set('ap.epc', EPC);
    LS.set('ap.newep', NEWEP);
  }
  if (found.length) {
    toast(t('New episodes of') + ' ' + found.slice(0, 3).join(', '));
    if (S.view === 'flix' && S.flixTab === 'all') renderFlix();
  }
}

/* ---------- statistics: how much you watch, and what ---------- */
Object.assign(PT, {
  'This week': 'Esta semana',
  'Last 7 days': 'Últimos 7 dias',
  'Most watched channels': 'Canais que mais vês',
  'Most watched series': 'Séries que mais vês',
  'Most watched films': 'Filmes que mais vês',
  Since: 'Desde',
  'Nothing watched yet.': 'Ainda não viste nada.',
  h: 'h',
  'Daily average': 'Média por dia'
});
const STATS = Object.assign({ days: {}, items: {}, since: Date.now() }, LS.get('ap.stats', {}));
let statLast = 0,
  statSave = 0;
v.addEventListener('timeupdate', () => {
  const now = Date.now(),
    dt = (now - statLast) / 1000;
  statLast = now;
  const c = S.cur;
  if (!c || v.paused || dt <= 0 || dt > 15) return;
  const day = new Date(now - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  STATS.days[day] = (STATS.days[day] || 0) + dt;
  const base = c.ser && S.byKey[c.ser] ? S.byKey[c.ser] : c,
    k = base.key,
    it =
      STATS.items[k] ||
      (STATS.items[k] = {
        n: base.name,
        k: c.ser ? 'series' : c.kind === 'live' ? 'live' : base.kind === 'series' ? 'series' : 'vod',
        s: 0
      });
  it.s += dt;
  if (now - statSave > 30000) {
    statSave = now;
    const ds = Object.keys(STATS.days).sort();
    if (ds.length > 400) ds.slice(0, ds.length - 400).forEach(d => delete STATS.days[d]);
    const ks = Object.keys(STATS.items);
    if (ks.length > 600)
      ks.sort((a, b) => STATS.items[a].s - STATS.items[b].s)
        .slice(0, ks.length - 600)
        .forEach(x => delete STATS.items[x]);
    LS.set('ap.stats', STATS);
  }
});
const fmtDur = s => {
  s = Math.round(s / 60);
  const h = Math.floor(s / 60),
    m = s % 60;
  return h ? `${h} ${t('h')} ${m} min` : `${m} min`;
};
function statsDialog() {
  LS.set('ap.stats', STATS);
  const days = [],
    wd = new Intl.DateTimeFormat(LANG === 'pt' ? 'pt-PT' : undefined, { weekday: 'short' });
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 864e5),
      k = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    days.push([wd.format(d).replace('.', ''), STATS.days[k] || 0]);
  }
  const week = days.reduce((a, d) => a + d[1], 0),
    max = Math.max(1, ...days.map(d => d[1])),
    items = Object.values(STATS.items);
  const top = k =>
      items
        .filter(x => x.k === k)
        .sort((a, b) => b.s - a.s)
        .slice(0, 5),
    list = (title, l) =>
      l.length
        ? `<label>${t(title)}</label><ol class="stl">${l.map(x => `<li><span>${esc(x.n)}</span><small>${fmtDur(x.s)}</small></li>`).join('')}</ol>`
        : '';
  openDlg(
    `<div class="shh"><h2>${t('Statistics')}</h2><button class="ib" id="dx" aria-label="${t('Close')}">${ic('close')}</button></div>
    ${
      items.length
        ? `<div class="stbig"><div><small>${t('This week')}</small><b>${fmtDur(week)}</b></div><div><small>${t('Daily average')}</small><b>${fmtDur(week / 7)}</b></div></div>
    <label>${t('Last 7 days')}</label><div class="stbars">${days.map(d => `<div><i style="height:${Math.round((d[1] / max) * 100)}%" title="${fmtDur(d[1])}"></i><small>${esc(d[0])}</small></div>`).join('')}</div>
    ${list('Most watched channels', top('live'))}${list('Most watched series', top('series'))}${list('Most watched films', top('vod'))}<p class="mut" style="font-size:12px">${t('Since')} ${new Date(STATS.since).toLocaleDateString(LANG === 'pt' ? 'pt-PT' : undefined)}</p>`
        : `<p class="mut">${t('Nothing watched yet.')}</p>`
    }`,
    'sheet'
  );
  $('#dx').onclick = () => dlg.close();
}

// ===== src/20-tutorial.js =====
/* ---------- first-run tutorial, like the official apps: the button to press is lit up, everything else is dimmed;
   pressing it (or "Next") moves on to the next step, which may be on the next screen. "Skip" ends it. ---------- */
Object.assign(PT, {
  'Show the tutorial': 'Ver o tutorial',
  Skip: 'Saltar',
  'Next step': 'Seguinte',
  Finish: 'Concluir',
  of: 'de',
  'Start here': 'Começa aqui',
  'Choose how to add your channels: your Xtream login, a playlist link, or the demo channels to look around.':
    'Começa aqui: escolhe a opção que corresponde à forma como o fornecedor te enviou os dados. Se não souberes, escolhe colar a mensagem.',
  'Your films and series': 'Os teus filmes e séries',
  'AWFLIX puts all your films and series together, like Netflix. Tap it.':
    'O AWFLIX junta todos os teus filmes e séries, como na Netflix. Toca aqui.',
  'The whole catalogue': 'O catálogo todo',
  'Here you see every title, a page at a time. Tap it.': 'Aqui vês todos os títulos, sem limite. Toca aqui.',
  'Sort and filter': 'Ordenar e filtrar',
  'Choose films or series, and sort by IMDb rating, newest or A–Z.':
    'Escolhe filmes ou séries e ordena pela nota do IMDb, pelos mais recentes ou de A a Z.',
  'The best on IMDb': 'O melhor do IMDb',
  'The series you have with the best IMDb rating. Tap it.': 'As séries que tens com melhor nota no IMDb. Toca aqui.',
  'Open a title': 'Abrir um título',
  'Tap a poster to see the details, the episodes and to watch. The yellow badge is the IMDb rating.':
    'Toca num cartaz para veres os detalhes, os episódios e para começar a ver. O selo amarelo é a nota do IMDb.',
  'Back to the start': 'Voltar ao início',
  'This takes you back to the home screen. Tap it.': 'Isto leva-te de volta ao ecrã inicial. Toca aqui.',
  'Live TV': 'TV em direto',
  'All your channels, with the TV guide. Tap it.': 'Todos os teus canais, com o guia de TV. Toca aqui.',
  Categories: 'Categorias',
  'Pick a category to see only those channels. Favourites and recent channels are here too.':
    'Escolhe uma categoria para veres só esses canais. Os favoritos e os últimos canais também estão aqui.',
  'Watch a channel': 'Ver um canal',
  'Tap a channel to watch it. Tap again for full screen. The star adds it to your favourites.':
    'Toca num canal para o veres. Toca outra vez para ecrã inteiro. A estrela junta-o aos favoritos.',
  Settings: 'Definições',
  'Language, TV mode, parental control and updates. You can see this tutorial again here.':
    'Idioma, modo TV, controlo parental e atualizações. Podes ver este tutorial outra vez aqui.'
});
var TOURS = {
  welcome: [
    [
      '#vHome .wacts',
      'Start here',
      'Choose how to add your channels: your Xtream login, a playlist link, or the demo channels to look around.'
    ]
  ],
  home: [
    [
      '#vHome .t-flix',
      'Your films and series',
      'AWFLIX puts all your films and series together, like Netflix. Tap it.',
      'click'
    ],
    [
      '#vFlix [data-ft="catalog"]',
      'The whole catalogue',
      'Here you see every title, a page at a time. Tap it.',
      'click'
    ],
    ['#vFlix .fxsort', 'Sort and filter', 'Choose films or series, and sort by IMDb rating, newest or A–Z.'],
    ['#vFlix [data-ft="imdbs"]', 'The best on IMDb', 'The series you have with the best IMDb rating. Tap it.', 'click'],
    [
      '#vFlix .fxgrid .pc, #vFlix .empty',
      'Open a title',
      'Tap a poster to see the details, the episodes and to watch. The yellow badge is the IMDb rating.'
    ],
    ['#vFlix #fxH', 'Back to the start', 'This takes you back to the home screen. Tap it.', 'click'],
    ['#vHome .t-live', 'Live TV', 'All your channels, with the TV guide. Tap it.', 'click'],
    [
      '#groups, #catBtn',
      'Categories',
      'Pick a category to see only those channels. Favourites and recent channels are here too.'
    ],
    [
      '#list .ch',
      'Watch a channel',
      'Tap a channel to watch it. Tap again for full screen. The star adds it to your favourites.'
    ],
    [
      '#bnav button:last-child, #bSet',
      'Settings',
      'Language, TV mode, parental control and updates. You can see this tutorial again here.'
    ]
  ]
};
var TOUR = null;
var tourPending = '';
function tourMaybe(name) {
  const d = LS.get('ap.tour', 0);
  if (TOUR || tourPending === name || d === 'done' || (name === 'welcome' && d === 'welcome')) return;
  tourPending = name;
  // waits for the first-run questions (language, look) to be answered, and for that screen to still be showing
  let n = 0;
  const iv = setInterval(() => {
    if (tourPending !== name || ++n > 600) {
      clearInterval(iv);
      return;
    }
    if (TOUR || (dlg && dlg.open) || fsOn) return;
    const where = name === 'welcome' ? $('#vHome .wacts') : $('#vHome .t-flix');
    if (!tourVisible(where)) {
      if (name === 'welcome' && S.sources.length) {
        clearInterval(iv);
        tourPending = '';
      }
      return;
    }
    clearInterval(iv);
    tourPending = '';
    setTimeout(() => {
      if (!TOUR && !(dlg && dlg.open)) tourStart(name);
    }, 600);
  }, 1000);
}
const tourVisible = el => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return (
    r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(el).visibility !== 'hidden'
  );
};
function tourFind(sel) {
  for (const one of sel.split(',')) {
    const el = $$(one.trim()).find(tourVisible);
    if (el) return el;
  }
  return null;
}
function tourStart(name, force) {
  if (TOUR) tourEnd(false);
  const steps = TOURS[name];
  if (!steps) return;
  const o = document.createElement('div');
  o.id = 'tour';
  o.innerHTML = '<div class="tspot"></div><div class="tcard" role="dialog" aria-live="polite"></div>';
  document.body.appendChild(o);
  TOUR = { name, steps, i: -1, o, el: null, wait: 0 };
  o.addEventListener(
    'click',
    e => {
      // a tap on the lit-up button does what the button does, then the tour moves on
      if (e.target.closest('.tcard') || !TOUR || !TOUR.el) return;
      e.preventDefault();
      e.stopPropagation();
      const r = TOUR.el.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) tourPress();
    },
    true
  );
  addEventListener('resize', tourPlace);
  tourNext();
}
function tourPress() {
  if (!TOUR || !TOUR.el) return;
  const st = TOUR.steps[TOUR.i],
    el = TOUR.el;
  if (st[3] === 'click') {
    const b = el.matches('button,[data-go],[data-ft]') ? el : el.querySelector('button') || el;
    b.click();
  }
  tourNext();
}
function tourNext() {
  if (!TOUR) return;
  TOUR.i++;
  const T = TOUR;
  if (T.i >= T.steps.length) {
    tourEnd(true);
    return;
  }
  T.el = null;
  T.o.classList.add('busy');
  let tries = 0;
  clearInterval(T.wait);
  T.wait = setInterval(() => {
    // the next screen may still be opening (and the AWFLIX intro playing)
    if (TOUR !== T) {
      clearInterval(T.wait);
      return;
    }
    if (PGATE.open) return; // waits for "Who is watching?"
    const el = !$('#fxIntro') && tourFind(T.steps[T.i][0]);
    if (el) {
      clearInterval(T.wait);
      T.el = el;
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      setTimeout(() => tourShow(), 120);
    } else if (++tries > 25) {
      clearInterval(T.wait);
      tourNext();
    } // not on this screen (e.g. phone vs TV layout): skip that step
  }, 120);
}
function tourShow() {
  const T = TOUR;
  if (!T || !T.el) return;
  const st = T.steps[T.i],
    last = T.i === T.steps.length - 1,
    n = T.steps.length;
  $('.tcard', T.o).innerHTML =
    `${n > 1 ? `<small>${T.i + 1} ${t('of')} ${n}</small>` : ''}<h3>${t(st[1])}</h3><p>${t(st[2])}</p><div class="tacts"><button class="btn ghost" id="tSkip">${t('Skip')}</button><button class="btn p" id="tNext">${last ? t('Finish') : t('Next step')}</button></div>`;
  $('#tSkip', T.o).onclick = () => tourEnd(true);
  $('#tNext', T.o).onclick = () => tourPress();
  T.o.classList.remove('busy');
  tourPlace();
  $('#tNext', T.o).focus({ preventScroll: true });
}
function tourPlace() {
  const T = TOUR;
  if (!T || !T.el) return;
  const r = T.el.getBoundingClientRect(),
    pad = 8,
    sp = $('.tspot', T.o),
    cd = $('.tcard', T.o);
  Object.assign(sp.style, {
    left: r.left - pad + 'px',
    top: r.top - pad + 'px',
    width: r.width + pad * 2 + 'px',
    height: r.height + pad * 2 + 'px'
  });
  const cw = Math.min(360, innerWidth - 32);
  cd.style.width = cw + 'px';
  const below = r.bottom + 16 + cd.offsetHeight < innerHeight - 8,
    top = below ? r.bottom + 16 : Math.max(12, r.top - 16 - cd.offsetHeight);
  cd.style.top =
    (below || r.top - 16 - cd.offsetHeight > 12 ? top : Math.max(12, innerHeight - cd.offsetHeight - 12)) + 'px';
  cd.style.left = Math.min(innerWidth - cw - 16, Math.max(16, r.left + r.width / 2 - cw / 2)) + 'px';
}
function tourEnd(done) {
  const T = TOUR;
  if (!T) return;
  TOUR = null;
  clearInterval(T.wait);
  removeEventListener('resize', tourPlace);
  T.o.remove();
  if (done) LS.set('ap.tour', T.name === 'welcome' ? 'welcome' : 'done');
}
// the remote's Back key closes the tutorial
addEventListener(
  'keydown',
  e => {
    if (TOUR && (e.key === 'Escape' || e.key === 'GoBack' || e.key === 'BrowserBack' || e.keyCode === 4)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      tourEnd(true);
    }
  },
  true
);

// ===== src/21-imdb-catalogue.js =====
/* ---------- IMDb ratings: data/imdb.json (built monthly from IMDb's datasets by .github/workflows/imdb.yml)
   is matched to the playlist by title (+ year when the name has one). Powers the IMDb badge and the Top IMDb tabs. */
var IMDB = null,
  imdbBusy = false,
  IMDBIDX = new Map();
// pure function of the title, used for every title on every catalogue render: remember the results
const NORMC = new Map();
const imdbNorm = n => {
  let r = NORMC.get(n);
  if (r === undefined) {
    r = imdbNorm0(n);
    if (NORMC.size > 300000) NORMC.clear();
    NORMC.set(n, r);
  }
  return r;
};
const imdbNorm0 = n =>
  cleanTitle(n)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^(the|a|an|o|os|as) /, '');
async function imdbLoad() {
  if (IMDB || imdbBusy) return;
  imdbBusy = true;
  for (const u of ['https://player.awdigital.pt/data/imdb.json', 'data/imdb.json']) {
    try {
      const r = await fetch(u);
      if (r.ok) {
        IMDB = await r.json();
        break;
      }
    } catch (e) {}
  }
  imdbBusy = false;
  if (!IMDB) return;
  IMDB.forEach((e, i) =>
    e[0].forEach(n => {
      const k = imdbNorm(n);
      if (!k) return;
      const a = IMDBIDX.get(k);
      if (a) {
        if (!a.includes(i)) a.push(i);
      } else IMDBIDX.set(k, [i]);
    })
  );
  if (S.view === 'search') renderSearch();
  const box = $('#vFlix');
  if (S.view === 'flix' && box && (/^imdb/.test(S.flixTab) || box.scrollTop < 40)) renderFlix();
}
// IMDb rating of a film or series (0 if unknown); remembered on the item
function imdbOf(c) {
  if (!IMDB || (c.kind !== 'vod' && c.kind !== 'series')) return 0;
  if (c._imn === c.name) return c._im;
  c._imn = c.name;
  c._im = 0;
  c._imv = 0;
  c._imi = null;
  const ids = IMDBIDX.get(imdbNorm(c.name));
  if (!ids) return 0;
  const y = +((/\b(19|20)\d\d\b/.exec(c.name) || [])[0] || 0),
    want = c.kind === 'series' ? 's' : 'm';
  let best = null;
  for (const i of ids) {
    const e = IMDB[i];
    if (e[2] !== want || (y && e[1] && Math.abs(e[1] - y) > 1)) continue;
    if (!best || e[4] > best[4]) {
      best = e;
      c._imi = i;
    }
  }
  if (best) {
    c._im = best[3];
    c._imv = best[4];
  }
  return c._im;
}
Object.assign(PT, {
  'Top IMDb films': 'Top IMDb filmes',
  'Top IMDb series': 'Top IMDb séries',
  'IMDb rating': 'Nota IMDb',
  'Loading IMDb ratings…': 'A carregar as notas do IMDb…',
  'Could not load the IMDb ratings. Check the internet connection.':
    'Não foi possível carregar as notas do IMDb. Verifica a ligação à internet.',
  'Best rated on IMDb that you have, with at least 25 000 votes':
    'O que tens com melhor nota no IMDb (pelo menos 25 000 votos)'
});
/* ---------- variety and the full catalogue ----------
   Rows rotate every day: each one picks from a wider pool of good titles (not always the same top 24),
   and a title shown in one row is avoided in the next ones. "Catalogue" shows everything, a page at a time. */
const dayKey = () => new Date().toISOString().slice(0, 10);
function seeded(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
function dayShuffle(list, salt) {
  const r = seeded(dayKey() + '|' + salt),
    a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// up to n titles from a list already ordered by quality: today's mix of its best part, preferring titles not shown above
function pickRow(list, n, salt, used) {
  const pool = dayShuffle(list.slice(0, Math.max(n * 4, 80)), salt),
    fresh = pool.filter(c => !used.has(c.key));
  const pick = (fresh.length >= Math.min(n, 8) ? fresh : fresh.concat(pool.filter(c => used.has(c.key)))).slice(0, n);
  pick.forEach(c => used.add(c.key));
  return pick;
}
Object.assign(PT, {
  Catalogue: 'Catálogo',
  Newest: 'Mais recentes',
  'Best rated': 'Melhor nota',
  'All titles': 'Todos os títulos'
});
S.flixSort = 'new';
S.flixKind = 'all';
S.flixCat = null;
const FX_SORTS = [
  ['imdb', 'IMDb rating'],
  ['new', 'Newest'],
  ['top', 'Best rated'],
  ['az', 'A–Z']
];
function fxSorted(list) {
  const k = S.flixSort,
    a = list.slice();
  if (k === 'az') return a.sort((x, y) => (x.name || '').localeCompare(y.name || '', 'pt', { sensitivity: 'base' }));
  if (k === 'imdb')
    return a.sort(
      (x, y) => imdbOf(y) - imdbOf(x) || (y._imv || 0) - (x._imv || 0) || (y.rating || 0) - (x.rating || 0)
    );
  if (k === 'top') return a.sort((x, y) => (y.rating || 0) - (x.rating || 0) || (y.added || 0) - (x.added || 0));
  return a.sort((x, y) => (y.added || 0) - (x.added || 0));
}
// a grid of every title, 120 at a time as you scroll
let gridRest = [],
  gridIO = null;
function fxGridHtml(title, list, kindChips, ranked) {
  const sorted = ranked ? list : fxSorted(list);
  gridRest = sorted.slice(120);
  const chips = ranked
    ? ''
    : `<nav class="fxtabs fxsort">${
        kindChips
          ? [
              ['all', 'All'],
              ['movies', 'Movies'],
              ['series', 'Series']
            ]
              .map(x => `<button data-fk="${x[0]}" class="${S.flixKind === x[0] ? 'on' : ''}">${t(x[1])}</button>`)
              .join('') + '<span class="fxsep"></span>'
          : ''
      }${FX_SORTS.map(x => `<button data-fs="${x[0]}" class="${S.flixSort === x[0] ? 'on' : ''}">${t(x[1])}</button>`).join('')}</nav>`;
  return (
    `<div class="rh fxgh"><h3>${esc(title)} <small>${fmtN(list.length)}</small></h3></div>` +
    chips +
    (list.length
      ? `<div class="fxgrid" id="fxGrid">${sorted.slice(0, 120).map(posterHtml).join('')}</div>${gridRest.length ? '<div class="fxmore" id="fxGridMore"></div>' : ''}`
      : `<div class="empty"><p>${t('Nothing found')}</p></div>`)
  );
}
function fxGridWire(box) {
  if (gridIO) gridIO.disconnect();
  const sent = $('#fxGridMore', box),
    grid = $('#fxGrid', box);
  if (!sent || !grid) return;
  const more = () => {
    const div = document.createElement('div');
    div.innerHTML = gridRest.splice(0, 120).map(posterHtml).join('');
    const items = [...div.children];
    items.forEach(x => grid.appendChild(x));
    wireItems(grid);
    if (!gridRest.length) {
      gridIO.disconnect();
      sent.remove();
    }
  };
  if (!('IntersectionObserver' in window)) {
    while (gridRest.length) more();
    return;
  }
  const sc = /(auto|scroll)/.test(getComputedStyle(box).overflowY) ? box : null;
  gridIO = new IntersectionObserver(
    es => {
      if (es[0].isIntersecting) more();
    },
    { root: sc, rootMargin: '1200px 0px' }
  );
  gridIO.observe(sent);
}
function renderFlix() {
  const box = $('#vFlix'),
    tab = S.flixTab,
    kinds = FLIX_KINDS[tab] || FLIX_KINDS.all;
  const all = S.vis.filter(c => kinds.includes(c.kind)),
    withArt = all.filter(c => c.logo);
  const byRating = withArt.filter(c => c.rating > 0).sort((a, b) => b.rating - a.rating),
    recent = all.slice().sort((a, b) => (b.added || 0) - (a.added || 0));
  // the hero mixes what is new and what is best rated, like the Netflix billboard
  const pool = recent
    .filter(c => c.logo)
    .slice(0, 30)
    .filter(c => c.rating >= 6)
    .concat(byRating.slice(0, 20));
  const seen = {},
    top = pool.filter(c => !seen[c.key] && (seen[c.key] = 1)).slice(0, 8);
  const tabs = [
    ['all', 'Home'],
    ['series', 'Series'],
    ['movies', 'Movies'],
    ['imdbm', 'Top IMDb films'],
    ['imdbs', 'Top IMDb series'],
    ['catalog', 'Catalogue'],
    ['mylist', 'My list']
  ].concat(dlNative() ? [['dl', 'Downloads']] : []);
  let body = '';
  imdbLoad();
  streamLoad();
  newEpCheck();
  if (tab === 'dl') body = dlHtml();
  else if (tab === 'imdbm' || tab === 'imdbs') {
    const kind = tab === 'imdbm' ? 'vod' : 'series';
    if (!IMDB)
      body = `<div class="empty"><p>${imdbBusy ? t('Loading IMDb ratings…') : t('Could not load the IMDb ratings. Check the internet connection.')}</p></div>`;
    else {
      const list = S.vis.filter(c => c.kind === kind && imdbOf(c) > 0 && c._imv >= 25000),
        seenN = new Set();
      // one entry per title (playlists often repeat a film in several categories or qualities)
      const uniq = list
        .sort((a, b) => b._im - a._im || b._imv - a._imv || (b.logo ? 1 : 0) - (a.logo ? 1 : 0))
        .filter(c => {
          const k = imdbNorm(c.name);
          return !seenN.has(k) && seenN.add(k);
        });
      const prev = S.flixSort;
      S.flixSort = 'imdb';
      body =
        `<p class="mut fxnote">${t('Best rated on IMDb that you have, with at least 25 000 votes')}</p>` +
        fxGridHtml(t(tab === 'imdbm' ? 'Top IMDb films' : 'Top IMDb series'), uniq, false, true);
      S.flixSort = prev;
    }
  } else if (tab === 'catalog') {
    const ck = FLIX_KINDS[S.flixKind] || FLIX_KINDS.all;
    body = fxGridHtml(
      t('All titles'),
      S.vis.filter(c => ck.includes(c.kind)),
      true
    );
  } else if (S.flixCat) {
    const fc = S.flixCat,
      list = S.vis.filter(c => c.kind === fc.m && (c.group || '—') === fc.g.slice(2));
    body = fxGridHtml(fc.label, list, false);
  } else if (tab === 'mylist') {
    const mine = favList().filter(c => c.kind === 'vod' || c.kind === 'series');
    body = mine.length
      ? `<div class="fxgrid">${mine.map(posterHtml).join('')}</div>`
      : `<div class="empty"><p>${t('Your list is empty. Add films and series with the star.')}</p></div>`;
  } else if (S.flixGenre) {
    // plataforma ou género: Tudo / Filmes / Séries, como no catálogo
    const g = GENRES.find(x => x[0] === S.flixGenre),
      gl = all.filter(c => genreOf(c).includes(S.flixGenre)),
      both = gl.some(c => c.kind === 'vod') && gl.some(c => c.kind === 'series'),
      ck = both ? FLIX_KINDS[S.flixKind] || FLIX_KINDS.all : FLIX_KINDS.all,
      list = gl.filter(c => ck.includes(c.kind));
    body = provHeadHtml(S.flixGenre, gl.length) + fxGridHtml(t(g ? g[1] : ''), list, both);
  } else {
    const cw = contFor(kinds),
      rows = [
        [
          t('New episodes'),
          kinds.includes('series')
            ? Object.keys(NEWEP || {})
                .map(k => S.byKey[k])
                .filter(Boolean)
            : []
        ],
        [t('My list'), favList().filter(c => kinds.includes(c.kind))]
      ];
    trendLoad();
    // what everyone is watching this week, and the best of all time (series first, as people ask for them most)
    for (const k of ['series', 'vod'])
      if (kinds.includes(k)) {
        const tr = trendRow(k, all),
          ac = acclaimedRow(k, all);
        if (tr) rows.push(tr);
        if (ac) rows.push(ac);
      }
    const t10 = byRating.slice(0, 10),
      used = new Set(t10.map(c => c.key));
    const byw = becauseRow(kinds, all);
    if (byw) rows.push(byw);
    const rest = [
      [
        t('New on AWFLIX'),
        pickRow(
          recent.filter(c => c.logo),
          24,
          'new',
          used
        ),
        { sort: 'new', m: kinds.length > 1 ? 'vod' : kinds[0] }
      ]
    ];
    if (kinds.includes('vod'))
      rest.push([
        t('Top rated films'),
        pickRow(
          byRating.filter(c => c.kind === 'vod'),
          24,
          'topv',
          used
        ),
        { m: 'vod', sort: 'top' }
      ]);
    if (kinds.includes('series'))
      rest.push([
        t('Top rated series'),
        pickRow(
          byRating.filter(c => c.kind === 'series'),
          24,
          'tops',
          used
        ),
        { m: 'series', sort: 'top' }
      ]);
    const gr = genreRows(all, used),
      xmasRow = xmasSeason() ? gr.find(r => r[2].gen === 'xmas') : null;
    if (xmasRow) rows.splice(1, 0, xmasRow);
    gr.filter(r => r !== xmasRow).forEach(r => rest.push(r));
    // the provider's own categories from both, taking turns
    const cv = kinds.includes('vod')
        ? catItems('vod')
            .filter(x => x.id.indexOf('v:') === 0 && x.icon !== 'lock')
            .map(g => ['vod', g])
        : [],
      cs = kinds.includes('series')
        ? catItems('series')
            .filter(x => x.id.indexOf('s:') === 0 && x.icon !== 'lock')
            .map(g => ['series', g])
        : [];
    const cats = [];
    for (let i = 0; i < Math.max(cv.length, cs.length) && cats.length < 120; i++) {
      if (cv[i]) cats.push(cv[i]);
      if (cs[i]) cats.push(cs[i]);
    }
    const byG = groupBy(all, c => c.kind + '|' + (c.group || '—'));
    cats.forEach(([m, g]) => {
      const l = (byG.get(m + '|' + g.id.slice(2)) || []).filter(c => c.logo).sort(genSort);
      if (l.length) rest.push([g.label, pickRow(l, 24, 'c:' + g.id, used), { m, g: g.id, label: g.label }, g.n]);
    });
    const rowHtmlF = r =>
      `<section class="hrow vrow"><div class="rh"><h3>${esc(r[0])}${r[3] ? ` <small>${fmtN(r[3])}</small>` : ''}</h3>${r[2] && r[2].gen ? `<button class="seeall" data-gen="${r[2].gen}">${t('See all')}</button>` : r[2] ? `<button class="seeall" data-m="${r[2].m}" ${r[2].g ? `data-g="${esc(r[2].g)}"` : ''} ${r[2].sort ? `data-sort="${r[2].sort}"` : ''}>${t('See all')}</button>` : ''}</div><div class="rail">${r[1].map(posterHtml).join('')}</div></section>`;
    body =
      (cw.length
        ? `<section class="hrow vrow cwrow"><div class="rh"><h3>${t('Continue watching')}</h3></div><div class="rail">${cw.map(cwHtml).join('')}</div></section>`
        : '') +
      provRowHtml(all) +
      rows
        .filter(r => r[1].length)
        .map(rowHtmlF)
        .join('') +
      (t10.length >= 5 ? top10Html(t10) : '');
    // only the first rows go in now; the others are added as you scroll (a big catalogue has 100+ genre rows)
    lazyRest = rest.filter(r => r[1].length);
    lazyHtml = rowHtmlF;
    body +=
      lazyRest.splice(0, 8).map(rowHtmlF).join('') + (lazyRest.length ? '<div class="fxmore" id="fxMore"></div>' : '');
  }
  box.innerHTML =
    `<div class="fxbar"><button class="fxlogo" data-ft="all">AW<span>FLIX</span></button><nav class="fxtabs fxnav" aria-label="AWFLIX">${tabs
      .map(x => {
        const on = tab === x[0] && !S.flixCat && !S.flixGenre;
        return `<button data-ft="${x[0]}" class="${on ? 'on' : ''}"${on ? ' aria-current="page"' : ''}>${t(x[1])}</button>`;
      })
      .join(
        ''
      )}</nav><span class="fxacts">${tab !== 'mylist' && withArt.length ? `<button class="btn fxsurp" id="fxR" aria-label="${t('Surprise me')}">${ic('shuffle')} <span>${t('Surprise me')}</span></button>` : ''}<button class="ib fxic" id="fxS" aria-label="${t('Search')}">${ic('search')}</button><button class="ib fxic" id="fxP" aria-label="${t('Who is watching?')}"><span class="pfav sm" style="background:${profCur().color}">${esc(profCur().name.charAt(0).toUpperCase())}</span></button><button class="ib fxic" id="fxH" aria-label="${t('Home')}">${ic('home')}</button></span></div>${!/^(mylist|catalog|imdb|dl)/.test(tab) ? genreChips(all) : ''}` +
    (!/^(mylist|catalog|imdb|dl)/.test(tab) && !S.flixGenre && !S.flixCat && top.length
      ? `<div class="hero fxhero" id="fxhero">${top.map((c, i) => `<div class="hs ${i ? '' : 'on'}" data-k="${c.key}"><div class="hbg" style="background-image:url('${esc(c.logo).replace(/'/g, '%27')}')"></div><div class="hpo"><img src="${esc(c.logo)}" alt="" onerror="this.remove()"></div><div class="hi"><small class="fxkind">${c.kind === 'series' ? t('Series') : t('Movies').replace(/s$/, '')}</small><h3>${esc(c.name)}</h3><div class="chips">${c.rating ? `<span>★ ${c.rating.toFixed(1)}</span>` : ''}<span>${esc(c.group || '')}</span></div><div class="hacts"><button class="btn p" data-hp="${c.key}">${ic('play')} ${c.kind === 'series' ? t('Watch series') : t('Play')}</button><button class="btn" data-hl="${c.key}">${ic(S.favs.includes(c.key) ? 'check' : 'plus')} ${t('My list')}</button></div></div></div>`).join('')}<div class="hdots">${top.map((c, i) => `<button data-hi="${i}" class="${i ? '' : 'on'}" aria-label="${i + 1}"></button>`).join('')}</div></div>`
      : '') +
    body;
  wireItems(box);
  wireCw(box);
  fxImgsReady(box);
  $('#fxS', box).onclick = () => openSearch('flix');
  $('#fxP', box).onclick = () => profGate(true);
  const fr = $('#fxR', box);
  if (fr) fr.onclick = () => surprise(withArt);
  lazyRows(box);
  dlWire(box);
  $('#fxH', box).onclick = () => go('home');
  setTimeout(genEnrich, 3000);
  fxGridWire(box);
  $$('[data-fs]', box).forEach(
    b =>
      (b.onclick = () => {
        S.flixSort = b.dataset.fs;
        renderFlix();
        if (S.set.tv)
          setTimeout(() => {
            const f = $(`[data-fs="${S.flixSort}"]`, box);
            if (f) f.focus();
          }, 20);
      })
  );
  $$('[data-fk]', box).forEach(
    b =>
      (b.onclick = () => {
        S.flixKind = b.dataset.fk;
        renderFlix();
        if (S.set.tv)
          setTimeout(() => {
            const f = $(`[data-fk="${S.flixKind}"]`, box);
            if (f) f.focus();
          }, 20);
      })
  );
  $$('[data-ft]', box).forEach(
    b =>
      (b.onclick = () => {
        S.flixTab = b.dataset.ft;
        S.flixGenre = '';
        S.flixCat = null;
        renderFlix();
        box.scrollTop = 0;
        if (S.set.tv)
          setTimeout(() => {
            const f = $(`.fxnav [data-ft="${S.flixTab}"]`, box);
            if (f) f.focus();
          }, 20);
      })
  );
  wireSeeAll(box);
  const slides = $$('.hs', box),
    dots = $$('.hdots button', box);
  let hi = 0;
  clearInterval(flixHeroT);
  const show = n => {
    hi = (n + slides.length) % slides.length;
    slides.forEach((x, i) => x.classList.toggle('on', i === hi));
    dots.forEach((x, i) => x.classList.toggle('on', i === hi));
  };
  dots.forEach(
    d =>
      (d.onclick = () => {
        show(+d.dataset.hi);
        clearInterval(flixHeroT);
      })
  );
  $$('[data-hp]', box).forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        const c = S.byKey[b.dataset.hp];
        if (c.seriesId) {
          S.autoResume = true;
          openDetail(c);
        } else enterFsFor(c);
      })
  );
  $$('[data-hd]', box).forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        openDetail(S.byKey[b.dataset.hd]);
      })
  );
  $$('[data-hl]', box).forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        const c = S.byKey[b.dataset.hl];
        toggleFav(c);
        b.innerHTML = `${ic(S.favs.includes(c.key) ? 'check' : 'plus')} ${t('My list')}`;
      })
  );
  slides.forEach(x => {
    x.onclick = () => openDetail(S.byKey[x.dataset.k]);
    x.addEventListener('focusin', () => clearInterval(flixHeroT));
  });
  let sx = null;
  const hero = $('#fxhero', box);
  if (hero) {
    hero.addEventListener(
      'touchstart',
      e => {
        sx = e.touches[0].clientX;
      },
      { passive: true }
    );
    hero.addEventListener('touchend', e => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx;
      sx = null;
      if (Math.abs(dx) > 50) {
        show(hi + (dx < 0 ? 1 : -1));
        clearInterval(flixHeroT);
      }
    });
  }
  if (slides.length > 1 && !RM)
    flixHeroT = setInterval(() => {
      if (S.view === 'flix' && document.visibilityState === 'visible') show(hi + 1);
      else clearInterval(flixHeroT);
    }, 8000);
}

/* Netflix-style "next episode" card: as soon as the end credits start (when we know where they start), otherwise in
   the last seconds of the episode */
const NU_WAIT = 10; // seconds the card counts down over the credits before the next episode starts
let nuDismissed = '',
  nuNext = null,
  nuAt = null;
function nextUpTick() {
  const box = $('#nextUp');
  if (!box) return;
  const c = S.cur,
    rem = isFinite(v.duration) ? v.duration - v.currentTime : 1e9,
    cs = c && c.ser && typeof creditsAt === 'function' ? creditsAt(c) : null,
    due = cs != null ? v.currentTime >= cs && rem > 2 : rem <= 20;
  if (!c || !c.ser || !isVodNow() || v.duration < 300 || !due || nuDismissed === c.key) {
    if (!box.hidden) box.hidden = true;
    nuAt = null;
    return;
  }
  if (!nuNext || nuNext.from !== c.key) {
    const nx = nextEpisode();
    nuNext = nx ? { from: c.key, ep: nx } : { from: c.key, ep: null };
  }
  if (!nuNext.ep) return;
  if (nuAt == null) nuAt = v.currentTime;
  // over the credits: a short countdown, then the next episode; without credit times: until the episode ends
  const total = cs != null ? Math.min(NU_WAIT, rem) : 20,
    secs =
      cs != null
        ? Math.max(0, Math.ceil(Math.min(rem, NU_WAIT - (v.currentTime - nuAt))))
        : Math.max(0, Math.ceil(rem));
  const go = () => {
    const ep = nuNext.ep;
    box.hidden = true;
    nuDismissed = c.key;
    nuAt = null;
    markSeen(c);
    enterFsFor(ep);
  };
  if (box.hidden) {
    box.innerHTML = `<small>${t('Next episode')}</small><b>${esc(nuNext.ep.name)}</b><div class="nuacts"><button class="btn" id="nuC">${t('Watch credits')}</button><button class="btn p nub" id="nuGo">${ic('play')} <span>${t('Next episode in')} <em>${secs}</em></span><i class="nubar"></i></button></div>`;
    box.hidden = false;
    $('#nuGo').onclick = go;
    $('#nuC').onclick = () => {
      nuDismissed = c.key;
      nuAt = null;
      box.hidden = true;
    };
    if (S.set.tv) $('#nuGo').focus({ preventScroll: true });
  } else {
    const e = $('#nuGo em', box);
    if (e) e.textContent = secs;
  }
  const bar = $('.nubar', box);
  if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, 1 - secs / Math.max(1, total)))})`;
  if (cs != null && secs === 0 && !v.paused) go();
}
v.addEventListener('timeupdate', nextUpTick);

// ===== src/22-skip-intro.js =====
/* ---------- skip intro (and recap), like Netflix ----------
   Where the opening is changes from series to series, and often from episode to episode (a scene before the intro, a
   recap some weeks). So the times come, for each episode, from TheIntroDB (theintrodb.org: free, open, community made),
   found by the series' TMDB id that the provider gives, the season and the episode. When an episode is not there (or the
   playlist has no TMDB id), the app falls back to what it learned from your own jumps forward at the start of episodes,
   and only offers the button when those jumps agree from episode to episode.
   The button shows for a few seconds when the intro starts, and again while the controls are on screen; then it gets out
   of the way. */
const INTRO = LS.get('ap.intro', {}), // learned, per series: { L: [{ s, e }, …] } (older versions kept one { s, e })
  INTRODB = LS.get('ap.introdb', {}), // from TheIntroDB, per episode key: { i: [s, e] | null, r: [s, e] | null, c: s | null, t, v }
  CREDLEN = LS.get('ap.credlen', {}), // per series: how long the credits usually last (seconds before the end)
  SERTMDB = LS.get('ap.sertmdb', {}); // series key -> TMDB id ('' when the provider has none)
const INTRO_SHOW = 8000, // how long the button stays when the intro starts
  INTRO_API = 'https://api.theintrodb.org/v4/media';
let introLastT = 0,
  introChain = null,
  introOff = '',
  introSelf = false,
  introSeg = null, // { k: 'i' | 'r', s, e, at } the segment the button is for, and when it started
  introAct = 0;
Object.assign(PT, { 'Skip intro': 'Saltar intro', 'Skip recap': 'Saltar resumo' });

/* --- TheIntroDB --- */
const epNum = c => {
  const m = /S(\d+)\s*E(\d+)/i.exec(c.name || '');
  return m ? { sn: +m[1], ep: +m[2] } : c.sn ? { sn: +c.sn, ep: (+c.n || 0) + 1 } : null;
};
async function introTmdb(serKey) {
  if (serKey in SERTMDB) return SERTMDB[serKey];
  const s = S.byKey[serKey];
  let id = '';
  if (S.detail && S.detail.key === serKey && S.dinfo) id = S.dinfo.tmdb || S.dinfo.tmdb_id || '';
  const x = xbase();
  if (!id && x && s && s.seriesId) {
    try {
      const d = await fetchJson(
        `${x.base}/player_api.php?username=${x.q(x.s.user)}&password=${x.q(x.s.pass)}&action=get_series_info&series_id=${x.q(s.seriesId)}`
      );
      const i = (d && d.info) || {};
      id = i.tmdb || i.tmdb_id || '';
    } catch (e) {
      return ''; // try again next time
    }
  }
  id = /^\d+$/.test(String(id).trim()) ? String(id).trim() : '';
  SERTMDB[serKey] = id;
  LS.set('ap.sertmdb', SERTMDB);
  return id;
}
const introPair = a => {
  const x = (a || []).find(o => o && o.end_ms != null);
  return x ? [Math.max(0, (x.start_ms || 0) / 1000), x.end_ms / 1000] : null;
};
async function introFetch(c) {
  if (!c || !c.ser || !navigator.onLine) return;
  const old = INTRODB[c.key];
  if (old && old.v === 2 && Date.now() - old.t < (old.i || old.r || old.c ? 30 : 3) * 86400e3) return; // found: 30 days; not there yet: 3 days
  const n = epNum(c),
    id = n && (await introTmdb(c.ser));
  if (!id) return;
  const q = new URLSearchParams({ tmdb_id: id, season: n.sn, episode: n.ep });
  if (c.dur > 60) q.set('duration_ms', Math.round(c.dur * 1000));
  try {
    const r = await fetch(INTRO_API + '?' + q, { cache: 'no-store' });
    if (r.status === 429) return;
    const d = r.ok ? await r.json() : {};
    const cr = (d.credits || []).find(o => o && o.start_ms != null),
      cs = cr ? cr.start_ms / 1000 : null;
    INTRODB[c.key] = { i: introPair(d.intro), r: introPair(d.recap), c: cs, t: Date.now(), v: 2 };
    const dur = isFinite(v.duration) && S.cur === c ? v.duration : c.dur;
    if (cs && dur > 300 && dur - cs > 5 && dur - cs < 600) {
      CREDLEN[c.ser] = Math.round(dur - cs);
      LS.set('ap.credlen', CREDLEN);
    }
    const ks = Object.keys(INTRODB);
    if (ks.length > 400) ks.slice(0, ks.length - 400).forEach(k => delete INTRODB[k]);
    LS.set('ap.introdb', INTRODB);
  } catch (e) {}
}
v.addEventListener('loadstart', () => {
  const c = S.cur;
  introSeg = null;
  if (c && c.ser && isVodNow()) introFetch(c);
});

/* --- what was learned from your own jumps --- */
function introLearned(ser) {
  let w = INTRO[ser];
  if (!w) return null;
  if (!w.L) w = INTRO[ser] = { L: [{ s: w.s, e: w.e }] };
  const L = w.L;
  if (L.length === 1) return L[0];
  // two or more episodes: only when they agree (the intro is at about the same time in all of them)
  const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1],
    s = L.map(x => x.s),
    e = L.map(x => x.e),
    ms = med(s),
    me = med(e),
    near = L.filter(x => Math.abs(x.s - ms) <= 20 && Math.abs(x.e - me) <= 20);
  return near.length * 2 > L.length ? { s: ms, e: me } : null;
}

/* --- the button --- */
function introSegs(c) {
  const d = INTRODB[c.key];
  if (d && (d.i || d.r)) {
    const out = [];
    if (d.r) out.push({ k: 'r', s: d.r[0], e: d.r[1] });
    if (d.i) out.push({ k: 'i', s: d.i[0], e: d.i[1] });
    return out;
  }
  const w = introLearned(c.ser);
  return w ? [{ k: 'i', s: w.s, e: w.e }] : [];
}
function introTick() {
  let b = $('#skipIntro');
  const c = S.cur,
    tt = v.currentTime,
    now = Date.now();
  const seg =
    c && c.ser && isVodNow() && introOff !== c.key
      ? introSegs(c).find(x => x.e - x.s >= 8 && tt >= x.s && tt < x.e - 2)
      : null;
  if (!seg) {
    introSeg = null;
    if (b && !b.hidden) b.hidden = true;
    return;
  }
  if (!introSeg || introSeg.k !== seg.k || introSeg.s !== seg.s) introSeg = Object.assign({ at: now }, seg);
  // on screen when the intro starts (8 s), and while the controls are shown or you just touched something
  const show = now - introSeg.at < INTRO_SHOW || screenEl.classList.contains('show') || now - introAct < 3000;
  if (!show) {
    if (b && !b.hidden) {
      if (document.activeElement === b) b.blur();
      b.hidden = true;
    }
    return;
  }
  if (!b) {
    b = document.createElement('button');
    b.id = 'skipIntro';
    b.className = 'btn';
    b.hidden = true;
    screenEl.appendChild(b);
  }
  if (!b.hidden && b.dataset.k === seg.k) return;
  b.dataset.k = seg.k;
  b.innerHTML = `${ic('fwd')} ${t(seg.k === 'r' ? 'Skip recap' : 'Skip intro')}`;
  b.hidden = false;
  b.onclick = () => {
    introSelf = true;
    b.hidden = true;
    v.currentTime = seg.e;
    // after the recap there can still be the intro; after the intro, nothing more for this episode
    if (seg.k === 'i') introOff = c.key;
  };
  if (S.set.tv) b.focus({ preventScroll: true });
}
['pointermove', 'pointerdown', 'keydown'].forEach(n =>
  screenEl.addEventListener(n, () => (introAct = Date.now()), { passive: true })
);
v.addEventListener('timeupdate', () => {
  if (!v.seeking) introLastT = v.currentTime;
  introTick();
});
v.addEventListener('seeked', () => {
  const c = S.cur,
    to = v.currentTime,
    from = introLastT,
    now = Date.now();
  introLastT = to;
  if (introSelf) {
    introSelf = false;
    introChain = null;
    return;
  }
  if (!c || !c.ser || !isVodNow() || to <= from) {
    introChain = null;
    return;
  }
  introChain =
    introChain &&
    introChain.ser === c.ser &&
    introChain.key === c.key &&
    now - introChain.t < 5000 &&
    Math.abs(from - introChain.to) < 4
      ? Object.assign(introChain, { to, t: now })
      : { ser: c.ser, key: c.key, from, to, t: now };
  const x = introChain,
    len = x.to - x.from;
  // learn only where the episode has no times from TheIntroDB
  if (x.from < 300 && x.to < 480 && len >= 15 && len <= 200 && !(INTRODB[c.key] && INTRODB[c.key].i)) {
    const w =
        INTRO[c.ser] && INTRO[c.ser].L
          ? INTRO[c.ser]
          : { L: INTRO[c.ser] ? [{ s: INTRO[c.ser].s, e: INTRO[c.ser].e }] : [] },
      one = { s: Math.max(0, Math.round(x.from) - 2), e: Math.round(x.to), k: c.key };
    // one sample per episode (the last jump wins), the last 8 episodes
    w.L = w.L.filter(o => o.k !== c.key)
      .concat(one)
      .slice(-8);
    INTRO[c.ser] = w;
    LS.set('ap.intro', INTRO);
    introOff = c.key;
  }
});

/* where the end credits start in this episode: TheIntroDB for this episode, or how long they last in other
   episodes of the same series; null when nobody knows yet */
function creditsAt(c) {
  if (!c || !c.ser || !isFinite(v.duration) || v.duration < 300) return null;
  const d = INTRODB[c.key];
  let at = d && d.c ? d.c : CREDLEN[c.ser] ? v.duration - CREDLEN[c.ser] : null;
  if (at == null || at < v.duration * 0.6 || at > v.duration - 5) return null;
  return at;
}

// ===== src/23-flix-detail.js =====
/* ---------- AWFLIX, round 2: intro, Netflix-style continue cards, title page ---------- */
Object.assign(PT, {
  'Details and more': 'Detalhes e mais',
  'Remove from row': 'Remover da faixa',
  left: 'restantes',
  Cast: 'Com',
  Director: 'Realizador',
  Episodes: 'Episódios',
  'More like this': 'Títulos semelhantes',
  Trailer: 'Trailer',
  'Watch series': 'Ver série',
  Rate: 'Classificar',
  Continue: 'Continuar'
});
// intro: our own red "A" monogram with light streaks (shown when AWFLIX opens)
function fxIntro() {
  if (RM || document.documentElement.classList.contains('lite')) return;
  const prev = document.getElementById('fxIntro');
  if (prev) prev.remove();
  const o = document.createElement('div');
  o.id = 'fxIntro';
  o.setAttribute('aria-hidden', 'true');
  o.innerHTML = `<div class="fxi-rays">${Array.from({ length: 14 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div><div class="fxi-a">A</div><div class="fxi-word">AW<span>FLIX</span></div>`;
  document.body.appendChild(o);
  const end = () => {
    o.classList.add('out');
    setTimeout(() => o.remove(), 450);
  };
  o.onclick = end;
  setTimeout(end, 2300);
}
const fmtLeft = s => {
  s = Math.max(0, Math.round(s / 60));
  const h = Math.floor(s / 60),
    m = s % 60;
  return (h ? h + ' h ' : '') + m + ' min ' + t('left');
};
function cwHtml(c) {
  const pos = c.cont ? c.cpos : POS[c.key],
    dur = (c.cont ? c.cdur : DUR[c.key]) || c.dur || 5400,
    pct = pos ? Math.min(100, Math.round((pos / dur) * 100)) : 0;
  return `<div class="pc cw" tabindex="0" data-k="${c.key}"${c.cont ? ` data-cont="${esc(c.ser)}"` : ''}><div class="po">${c.logo ? `<img loading="lazy" decoding="async" src="${esc(c.logo)}" alt="" onerror="this.remove()">` : ''}<span class="lg">${esc((c.name || '?').charAt(0))}</span><span class="cwplay">${ic('play')}</span>${c.clabel ? `<i class="cwlab">${esc(c.clabel)}</i>` : ''}</div><div class="cwbar"><i style="width:${pct}%"></i></div><div class="cwacts"><button class="cwb" data-cwi="${c.key}" aria-label="${t('Details')}">${ic('info')}</button><span></span><button class="cwb" data-cwm="${c.key}" aria-label="${t('More')}">${ic('dots')}</button></div></div>`;
}
function cwSheet(c) {
  const isSer = !!c.cont,
    k = c.key;
  openDlg(
    `<div class="shh"><h2>${esc(c.name)}</h2><button class="ib" id="dx" aria-label="${t('Close')}">${ic('close')}</button></div><div class="shl"><button id="shD">${ic('info')} ${t('Details and more')}</button>${isSer ? '' : `<button id="shS">${ic('check')} ${SEEN[k] ? t('Watched') : t('Mark as watched')}</button>`}<button id="shF">${ic(S.favs.includes(isSer ? c.ser : k) ? 'check' : 'plus')} ${t('My list')}</button><button id="shR">${ic('close')} ${t('Remove from row')}</button></div>`,
    'sheet'
  );
  $('#dx').onclick = () => dlg.close();
  $('#shD').onclick = () => {
    dlg.close();
    openDetail(S.byKey[isSer ? c.ser : k] || c);
  };
  const ss = $('#shS');
  if (ss)
    ss.onclick = () => {
      markSeen(S.byKey[k] || c, !SEEN[k]);
      dlg.close();
      render();
    };
  $('#shF').onclick = () => {
    dlg.close();
    toggleFav(S.byKey[isSer ? c.ser : k] || c);
    render();
  };
  $('#shR').onclick = () => {
    if (isSer) {
      const l = SLAST[c.ser];
      if (l) delete POS[l.k];
      delete SLAST[c.ser];
    } else delete POS[k];
    LS.set('ap.pos', POS);
    saveWatch();
    dlg.close();
    render();
  };
}
function wireCw(box) {
  $$('[data-cwi]', box).forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        const card = b.closest('.pc'),
          sk = card.dataset.cont;
        openDetail(S.byKey[sk || b.dataset.cwi] || EPS[b.dataset.cwi]);
      })
  );
  $$('[data-cwm]', box).forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        const k = b.dataset.cwm,
          it = contList().find(x => x.key === k);
        if (it) cwSheet(it);
      })
  );
}
// title page like Netflix (used inside AWFLIX)
function renderFxDetail(c) {
  const i = S.dinfo || {},
    box = $('#vDetail'),
    back =
      (Array.isArray(i.backdrop_path) ? i.backdrop_path[0] : i.backdrop_path) ||
      i.movie_image ||
      i.cover_big ||
      i.cover ||
      c.logo ||
      '';
  const year = (i.releasedate || i.releaseDate || i.release_date || '').slice(0, 4),
    rating = parseFloat(i.rating) || 0,
    fav = S.favs.includes(c.key);
  const pos = POS[c.key],
    dur = DUR[c.key] || +i.duration_secs || 0,
    seasons = S.deps ? Object.keys(S.deps).sort((a, b) => a - b) : [];
  const x = c.seriesId ? serResume(c) : null,
    sn = S.fxSn && seasons.includes(S.fxSn) ? S.fxSn : x && seasons.includes(String(x.sn)) ? String(x.sn) : seasons[0];
  const main = c.seriesId
    ? x
      ? `<button class="nfbig" id="dSer">${ic('play')} ${x.resume ? t('Continue') + ' ' + epLabel(x.ep) : x.first ? t('Watch series') : t('Watch') + ' ' + epLabel(x.ep)}</button>`
      : ''
    : `<button class="nfbig" id="dPlay">${ic('play')} ${pos ? t('Continue') : t('Watch')}</button>`;
  const prog =
    !c.seriesId && pos && dur
      ? `<div class="nfprog"><div><i style="width:${Math.min(100, Math.round((pos / dur) * 100))}%"></i></div><small>${fmtLeft(dur - pos)}</small></div>`
      : x && x.resume
        ? `<div class="nfprog"><div><i style="width:${Math.min(100, Math.round((x.resume / (DUR[x.ep.key] || x.ep.dur || 2700)) * 100))}%"></i></div><small>${epLabel(x.ep)} · ${fmtLeft((DUR[x.ep.key] || x.ep.dur || 2700) - x.resume)}</small></div>`
        : '';
  const similar = S.vis.filter(o => o.kind === c.kind && o.key !== c.key && o.group === c.group && o.logo).slice(0, 18);
  const tab = c.seriesId && seasons.length ? S.fxTabD || 'eps' : 'sim',
    trailer = i.youtube_trailer || i.trailer || '';
  box.innerHTML = `<div class="nfd"><div class="nfhero" style="${back ? `background-image:url('${esc(back).replace(/'/g, '%27')}')` : ''}"><button class="nfcircle" id="nfP" aria-label="${t('Play')}">${ic('play')}</button></div><div class="nfbody"><div class="nftop">
    <h2>${esc(c.name)}</h2><div class="nfmeta">${[
      year,
      i.duration || (dur ? Math.round(dur / 60) + ' min' : ''),
      seasons.length ? seasons.length + ' ' + (seasons.length > 1 ? t('Seasons') : t('Season')) : '',
      rating ? '★ ' + rating.toFixed(1) : ''
    ]
      .filter(Boolean)
      .map(s => `<span>${esc(s)}</span>`)
      .join('')}</div>
    ${main}${prog}
    ${S.dinfo == null ? `<p class="mut">${t('Loading…')}</p>` : i.plot || i.description ? `<p class="nfplot">${esc(i.plot || i.description)}</p>` : ''}
    ${i.cast ? `<p class="nfsmall"><b>${t('Cast')}:</b> ${esc(i.cast)}</p>` : ''}${i.director ? `<p class="nfsmall"><b>${t('Director')}:</b> ${esc(i.director)}</p>` : ''}${i.genre ? `<p class="nfsmall">${esc(i.genre)}</p>` : ''}
    <div class="nfacts"><button id="dFav">${ic(fav ? 'check' : 'plus')}<span>${t('My list')}</span></button>${c.seriesId ? '' : `<button id="dSeen">${ic('check')}<span>${SEEN[c.key] ? t('Watched') : t('Mark as watched')}</span></button>`}<button id="dTr">${ic('film')}<span>${t('Trailer')}</span></button>${dlNative() && c.seriesId ? `<button id="dDlS">${ic('dl')}<span>${t('Download')}</span></button>` : ''}${dlNative() && !c.seriesId && c.url ? `<button id="dDl">${ic('dl')}<span>${DLS[c.key] ? (DLS[c.key].state === 'ok' ? t('Downloaded') : t('Downloading…')) : t('Download')}</span></button>` : ''}</div>
    </div><div class="nftabs">${c.seriesId && seasons.length ? `<button data-dt="eps" class="${tab === 'eps' ? 'on' : ''}">${t('Episodes')}</button>` : ''}<button data-dt="sim" class="${tab === 'sim' ? 'on' : ''}">${t('More like this')}</button></div>
    ${
      tab === 'eps'
        ? `${seasons.length > 1 ? `<select class="nfsel" id="nfSn">${seasons.map(s => `<option value="${esc(s)}" ${s === sn ? 'selected' : ''}>${t('Season')} ${esc(s)}</option>`).join('')}</select>` : ''}<div class="nfeps">${(
            S.deps[sn] || []
          )
            .map((e, n) => {
              const ep = epObj(c, sn, e, n),
                ps = POS[ep.key],
                dn = DUR[ep.key] || ep.dur || 2700,
                img = e.info && e.info.movie_image;
              return `${dlNative() ? '<div class="nfepw">' : ''}<button class="nfep ${SEEN[ep.key] && !ps ? 'seen' : ''}" data-i="${n}"><span class="nfth">${img ? `<img loading="lazy" decoding="async" src="${esc(img)}" alt="" onerror="this.remove()">` : `<em>${esc(e.episode_num || n + 1)}</em>`}<span class="cwplay">${ic('play')}</span>${ps ? `<i class="nfthp"><i style="width:${Math.max(4, Math.min(100, Math.round((ps / dn) * 100)))}%"></i></i>` : ''}</span><span class="nfet"><b>${esc(e.episode_num || n + 1)}. ${esc(e.title || t('Episode') + ' ' + (n + 1))}</b><small>${e.info && e.info.duration ? esc(e.info.duration) : ''}${SEEN[ep.key] && !ps ? ' · ' + t('Watched') : ''}</small>${e.info && e.info.plot ? `<span>${esc(e.info.plot)}</span>` : ''}</span></button>${dlNative() ? dlEpBtn(ep, n) + '</div>' : ''}`;
            })
            .join('')}</div>`
        : `<div class="fxgrid nfsim">${similar.map(posterHtml).join('') || `<p class="mut">—</p>`}</div>`
    }
  </div></div>`;
  const play = () => {
    if (c.seriesId) {
      const r = serResume(c);
      if (r) enterFsFor(r.ep);
    } else enterFsFor(c);
  };
  $('#nfP').onclick = play;
  const p = $('#dPlay') || $('#dSer');
  if (p) p.onclick = play;
  $('#dFav').onclick = () => {
    toggleFav(c);
    renderFxDetail(c);
  };
  const ds = $('#dSeen');
  if (ds)
    ds.onclick = () => {
      markSeen(c, !SEEN[c.key]);
      renderFxDetail(c);
    };
  const tr = $('#dTr');
  if (tr) tr.onclick = () => trailerDialog(c, trailer, year);
  const dd = $('#dDl');
  if (dd)
    dd.onclick = () => {
      if (DLS[c.key] && DLS[c.key].state === 'ok') {
        S.flixTab = 'dl';
        go('flix');
      } else dlAsk([c], c.name);
    };
  if (c.seriesId && NEWEP[c.key]) {
    delete NEWEP[c.key];
    LS.set('ap.newep', NEWEP);
  }
  $$('[data-dt]', box).forEach(
    b =>
      (b.onclick = () => {
        S.fxTabD = b.dataset.dt;
        renderFxDetail(c);
      })
  );
  const sel = $('#nfSn');
  if (sel)
    sel.onchange = () => {
      S.fxSn = sel.value;
      renderFxDetail(c);
    };
  const dls = $('#dDlS');
  if (dls) dls.onclick = () => dlSeriesAsk(c, sn);
  $$('[data-dle]', box).forEach(
    b =>
      (b.onclick = () => {
        const n = +b.dataset.dle,
          ep = epObj(c, sn, S.deps[sn][n], n),
          d = DLS[ep.key];
        if (d && d.state === 'ok') {
          S.flixTab = 'dl';
          go('flix');
        } else if (!d || d.state === 'stop' || d.state === 'err') dlAsk([ep], ep.name);
      })
  );
  $$('.nfep', box).forEach(
    b =>
      (b.onclick = () => {
        const e = S.deps[sn][+b.dataset.i];
        enterFsFor(epObj(c, sn, e, +b.dataset.i));
      })
  );
  wireItems(box);
}

// ===== src/24-colours.js =====
/* ---------- colours chosen by the person: app accent, AWFLIX colour, digits, background ---------- */
Object.assign(PT, {
  Colours: 'Cores',
  'App colour (Live TV, menus, effects)': 'Cor da app (TV em direto, menus, efeitos)',
  'AWFLIX colour': 'Cor do AWFLIX',
  'Numbers (clock and channels)': 'Números (relógio e canais)',
  'Theme default': 'Do tema',
  'Same as the app colour': 'Iguais à cor da app',
  Background: 'Fundo',
  'Circuit lines': 'Linhas de circuito',
  Plain: 'Liso',
  Black: 'Preto',
  Custom: 'Personalizada',
  'Reset colours': 'Repor cores'
});
const SWATCH = [
  '#2fd8ff',
  '#3d9bff',
  '#45f5d2',
  '#3ddc84',
  '#ffd400',
  '#ffb020',
  '#ff6a3d',
  '#e50914',
  '#ff4fd8',
  '#a970ff',
  '#ffffff'
];
const TRACE_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220' fill='none' stroke='%2333c6ff' stroke-opacity='.075' stroke-width='1.2'%3E%3Cpath d='M0 40h60l20 20h70l20-20h50M40 0v30l20 20M120 220v-50l20-20h40l20-20V90M0 150h40l25 25v45M220 170h-30l-15 15'/%3E%3Ccircle cx='80' cy='60' r='3'/%3E%3Ccircle cx='170' cy='40' r='3'/%3E%3Ccircle cx='140' cy='150' r='3'/%3E%3Ccircle cx='65' cy='175' r='3'/%3E%3C/svg%3E\")";
const hexRgb = h => {
  h = String(h || '').replace('#', '');
  if (h.length === 3)
    h = h
      .split('')
      .map(x => x + x)
      .join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const onColor = h => {
  const [r, g, b] = hexRgb(h).map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.45 ? '#05080c' : '#fff';
};
function applyColors() {
  const R = document.documentElement.style,
    st = S.set;
  ['--acc', '--ar', '--onacc', '--vfd', '--trace', '--fx', '--fxr', '--fxon'].forEach(k => R.removeProperty(k));
  document.documentElement.dataset.bg = st.bgStyle || 'circuit';
  if (st.accent) {
    const a = st.accent;
    R.setProperty('--acc', a);
    R.setProperty('--ar', hexRgb(a).join(','));
    R.setProperty('--onacc', onColor(a));
    R.setProperty('--trace', TRACE_SVG.replace('%2333c6ff', '%23' + a.replace('#', '')));
  }
  if (st.digits === 'accent')
    R.setProperty('--vfd', st.accent || getComputedStyle(document.documentElement).getPropertyValue('--acc').trim());
  if (st.fxColor) {
    R.setProperty('--fx', st.fxColor);
    R.setProperty('--fxr', hexRgb(st.fxColor).join(','));
    R.setProperty('--fxon', onColor(st.fxColor));
  }
}
function colorPicker(id, cur, def) {
  return `<div class="swatches" id="${id}">${SWATCH.map(c => `<button class="sw ${(cur || def) === c ? 'on' : ''}" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}<label class="swc" title="${t('Custom')}" style="${cur && !SWATCH.includes(cur) ? `background:${cur}` : ''}">+<input type="color" value="${cur || def}"></label></div>`;
}
function wireColorPicker(id, set) {
  const box = $('#' + id, dlg);
  if (!box) return;
  $$('.sw', box).forEach(
    b =>
      (b.onclick = () => {
        $$('.sw', box).forEach(x => x.classList.toggle('on', x === b));
        set(b.dataset.c);
      })
  );
  const inp = $('input', box);
  inp.oninput = () => {
    inp.parentNode.style.background = inp.value;
    $$('.sw', box).forEach(x => x.classList.remove('on'));
    set(inp.value);
  };
}

// ===== src/25-cloud-sync.js =====
/* ---------- Google account: playlists (encrypted), favourites, lists and settings follow you to every device ---------- */
const FB = {
  apiKey: 'AIzaSyAANTo-ceh1SDXu6b6oRG-ujR4_JiiL4GA',
  authDomain: 'iptv-364a1.firebaseapp.com',
  databaseURL: 'https://iptv-364a1-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iptv-364a1',
  storageBucket: 'iptv-364a1.firebasestorage.app',
  messagingSenderId: '835085103047',
  appId: '1:835085103047:web:dceffba87c28fbf73ef3e2'
};
let signing = false;
const CK = ['ap.sources', 'ap.favs', 'ap.lists', 'ap.set'],
  // progress (what you watched, where you stopped, last episode of each series): sent a little later, in batches
  WK = ['ap.pos', 'ap.seen', 'ap.wts', 'ap.slast'],
  // settings that follow you; the rest (stability, proxy, TV mode, start screen…) belong to each device
  SHARED_SET = [
    'theme',
    'style',
    'panelBg',
    'hidden',
    'locked',
    'pin',
    'subLangs',
    'subSize',
    'subAuto',
    'audio',
    'osKey',
    'numberMode'
  ],
  PEPPER = '|AntunesPlayer.sync.v1';
const C = {
  user: null,
  // only true after this device has reconciled with the account (lists loaded or account empty);
  // until then nothing is sent to the account, so a new device can never overwrite the saved playlists
  sync: false,
  pendingConnect: null,
  pushT: 0,
  applying: false,
  dev:
    LS.get('ap.dev', '') ||
    (() => {
      const d = 'd' + Math.random().toString(36).slice(2, 10);
      LS.set('ap.dev', d);
      return d;
    })()
};
Object.assign(PT, {
  'Google account': 'Conta e subscrição',
  'Sign in with email': 'Entrar com email',
  'Sign in': 'Entrar',
  'No internet connection. Try again.': 'Sem ligação à internet. Tenta outra vez.',
  'Create account': 'Criar conta',
  Password: 'Palavra-passe',
  'Forgot password': 'Esqueci-me da palavra-passe',
  'Use the same email and password on every device. Your playlists, favourites and settings follow you.':
    'Usa o mesmo email e palavra-passe em todos os aparelhos. As tuas listas, favoritos e definições vão contigo.',
  'Wrong email or password': 'Email ou palavra-passe errados',
  'There is already an account with this email. Sign in, or use Google if you created it with Google.':
    'Já existe uma conta com este email. Entra, ou usa o Google se a criaste com o Google.',
  'The password needs at least 6 characters': 'A palavra-passe precisa de pelo menos 6 caracteres',
  'Invalid email': 'Email inválido',
  'Too many attempts. Wait a few minutes.': 'Demasiadas tentativas. Espera uns minutos.',
  'Email sign-in is not active yet.': 'O login com email ainda não está ativo.',
  'Write your email first': 'Escreve primeiro o teu email',
  'If there is an account with this email, you will receive a link to choose a new password.':
    'Se existir uma conta com este email, vais receber um link para escolheres uma nova palavra-passe.',
  'Account created. Check your email to confirm it.': 'Conta criada. Vê o teu email para a confirmares.',
  'Sign in with Google': 'Entrar com Google',
  'Sign out': 'Sair',
  'Signed in as': 'Entraste como',
  'Sync now': 'Sincronizar agora',
  Synced: 'Sincronizado',
  'Not synced yet': 'Ainda não sincronizado',
  'Your playlists, favourites, lists and settings are saved in your Google account and appear on every device where you sign in. Playlist logins are encrypted before they leave this device.':
    'As tuas listas, favoritos, listas próprias e definições ficam guardados na tua conta (Google ou email) e aparecem em todos os aparelhos onde entrares. Os logins das listas são encriptados antes de saírem deste aparelho.',
  'Sign in with a code (TV)': 'Entrar com código (TV)',
  'Send to a TV': 'Enviar para uma TV',
  'Code shown on the TV': 'Código que aparece na TV',
  'Sent. Look at the TV.': 'Enviado. Olha para a TV.',
  'The code has 8 letters/numbers': 'O código tem 8 letras/números',
  'On your phone, open AWplayer (app or website), sign in with Google, then Settings → Google account → Send to a TV, and type this code:':
    'No telemóvel, abre o AWplayer (app ou site), entra na tua conta e vai a Definições → Geral → Conta e subscrição → Enviar para uma TV, e escreve este código:',
  'Waiting for your phone…': 'À espera do telemóvel…',
  'The code expired. Open it again for a new one.': 'O código expirou. Abre outra vez para teres um novo.',
  'Playlists in your account': 'Listas na tua conta',
  'Pick the playlists to connect on this device:': 'Escolhe as listas a ligar neste aparelho:',
  Connect: 'Ligar',
  Connected: 'Ligado',
  'Nothing saved in your account yet. What you add here will be saved.':
    'Ainda não tens nada guardado na conta. O que adicionares aqui fica guardado.',
  'Could not sign in': 'Não foi possível entrar',
  'Update the app to sign in': 'Atualiza a app para poderes entrar',
  'Signed out. Your data stays on this device.': 'Saíste. Os dados ficam neste aparelho.',
  Account: 'Conta',
  'Your playlists are already in your Google account. Sign in to get them back.':
    'As tuas listas podem estar na tua conta. Entra para as recuperares.',
  'on this device': 'neste aparelho',
  'Sync error': 'Erro de sincronização',
  Watched: 'Visto',
  'Mark as watched': 'Marcar como visto',
  'Opening Google…': 'A abrir o Google…',
  'Playlists you add here are saved to your account.': 'As listas que adicionares aqui ficam guardadas na conta.',
  'Your account was not changed. Sign in again to connect its playlists.':
    'A conta não foi alterada. Inicia sessão outra vez para ligar as listas dela.'
});
let fbp;
const fbLoad = () =>
  fbp ||
  (fbp = (async () => {
    for (const f of ['app', 'auth', 'database']) await loadScript(`js/vendor/firebase-${f}-compat.js`);
    if (!firebase.apps.length) firebase.initializeApp(FB);
    return firebase;
  })().catch(e => {
    fbp = null;
    throw e;
  }));
// AES-GCM; the key comes from PBKDF2 so logins never sit in the database as plain text
const toB64 = buf => {
  const u = new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(s);
};
const fromB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const KEYS = {};
const ckey = secret =>
  KEYS[secret] ||
  (KEYS[secret] = crypto.subtle
    .importKey('raw', new TextEncoder().encode(secret), 'PBKDF2', false, ['deriveKey'])
    .then(b =>
      crypto.subtle.deriveKey(
        {
          name: 'PBKDF2',
          salt: new TextEncoder().encode('AntunesPlayer-salt-v1'),
          iterations: 120000,
          hash: 'SHA-256'
        },
        b,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      )
    ));
async function seal(obj, secret) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    await ckey(secret),
    new TextEncoder().encode(JSON.stringify(obj))
  );
  return toB64(iv) + '.' + toB64(ct);
}
async function unseal(s, secret) {
  const [a, b] = String(s).split('.');
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(a) }, await ckey(secret), fromB64(b));
  return JSON.parse(new TextDecoder().decode(pt));
}
const userSecret = () => C.user.uid + PEPPER;
function bundle() {
  const set = {};
  SHARED_SET.forEach(k => {
    if (S.set[k] !== undefined) set[k] = S.set[k];
  });
  const sources = S.sources.map(x => {
    const o = Object.assign({}, x);
    if (o.text && o.text.length > 400000) delete o.text;
    return o;
  });
  const m = profMainData(); // only the main profile's lists and progress go to the account
  return {
    sources,
    favs: m ? m.favs : S.favs,
    lists: m ? m.lists : S.lists,
    set,
    watch: m ? m.watch : { pos: POS, dur: DUR, seen: SEEN, wts: WTS, slast: SLAST, eps: EPS },
    profiles: profBundle()
  };
}
// "continue watching" and watched marks follow you between devices: newest wins per title
function mergeWatch(w) {
  if (!w) return;
  const tw = w.wts || {};
  Object.keys(w.seen || {}).forEach(k => {
    if (!SEEN[k]) SEEN[k] = w.seen[k];
  });
  Object.keys(tw).forEach(k => {
    if (!WTS[k] || tw[k] > WTS[k]) {
      WTS[k] = tw[k];
      if (w.pos && w.pos[k] != null) POS[k] = w.pos[k];
      else if (SEEN[k]) delete POS[k];
      if (w.dur && w.dur[k]) DUR[k] = w.dur[k];
    }
  });
  Object.keys(w.slast || {}).forEach(k => {
    if (!SLAST[k] || w.slast[k].t > SLAST[k].t) SLAST[k] = w.slast[k];
  });
  Object.keys(w.eps || {}).forEach(k => {
    if (!EPS[k]) EPS[k] = w.eps[k];
  });
  LS.set('ap.pos', POS);
  LS.set('ap.dur', DUR);
  LS.set('ap.eps', EPS);
  saveWatch();
}
const sameSrc = (a, b) =>
  a.type === b.type &&
  (a.type === 'xtream' ? a.server === b.server && a.user === b.user : (a.url || a.name) === (b.url || b.name));
function applyBundle(b, mode, pick, sync) {
  const cs = curSrc(),
    was = cs ? srcSig(cs) : '';
  C.applying = true;
  try {
    const rs = (b.sources || []).filter(x => !pick || pick.includes(x.id));
    if (mode === 'replace') S.sources = rs.map(x => Object.assign({}, x));
    else
      rs.forEach(x => {
        if (!S.sources.some(y => sameSrc(x, y))) S.sources.push(Object.assign({}, x));
      });
    LS.set('ap.sources', S.sources);
    // profiles come with the account: every profile's lists and progress, on every device
    const pd =
      profApply(b.profiles, sync ? 'sync' : mode) ||
      (profIsMain() ? { favs: b.favs, lists: b.lists, watch: b.watch } : null);
    if (pd) {
      const f = (pd.favs || []).slice();
      if (mode !== 'replace')
        S.favs.forEach(k => {
          if (!f.includes(k)) f.push(k);
        });
      S.favs = f;
      LS.set('ap.favs', f);
      const L = (pd.lists || []).slice();
      if (mode !== 'replace')
        S.lists.forEach(l => {
          if (!L.some(x => x.id === l.id)) L.push(l);
        });
      S.lists = L;
      LS.set('ap.lists', L);
      if (b.set) {
        SHARED_SET.forEach(k => {
          if (b.set[k] !== undefined) S.set[k] = b.set[k];
        });
        saveSet();
        applyLook();
      }
      mergeWatch(pd.watch);
    }
  } finally {
    C.applying = false;
  }
  if (typeof refreshVis === 'function') refreshVis();
  const now = S.sources.find(x => x.id === S.srcId);
  if (!now) selectSource(S.sources[0] && S.sources[0].id);
  else if (was && cs.id === now.id && srcSig(now) !== was)
    selectSource(now.id); // new server or login: load its channels
  else render();
}
// what this device changed since the last sync (so a newer copy from another device does not undo it)
const dirtyK = () => LS.get('ap.dirtyK', {});
// bring in what other devices saved: progress always merges (newest wins per title);
// playlists, favourites and lists come from the other device unless they were also changed here
function integrate(b) {
  if (!b || S.switching) return;
  const d = dirtyK();
  if (!d.sources && !d.favs && !d.lists) applyBundle(b, 'replace', null, true);
  else {
    C.applying = true;
    try {
      const pd = profApply(b.profiles, 'sync', true);
      if (profIsMain()) mergeWatch(b.watch);
      else if (pd) mergeWatch(pd.watch);
    } finally {
      C.applying = false;
    }
    if (typeof refreshVis === 'function') refreshVis();
    render();
  }
}
async function cloudPush() {
  if (!C.user || !C.sync || S.switching) return;
  const fb = await fbLoad();
  try {
    const r = await readRemote();
    if (S.switching) return;
    if (r && r.dev !== C.dev && r.t > LS.get('ap.cloudT', 0)) integrate(r.data);
  } catch (e) {}
  const now = Date.now();
  await fb
    .database()
    .ref('users/' + C.user.uid)
    .set({ d: await seal(bundle(), userSecret()), t: now, dev: C.dev });
  LS.set('ap.cloudT', now);
  LS.set('ap.dirty', false);
  LS.set('ap.dirtyK', {});
  C.err = '';
}
const schedulePush = (k, wait) => {
  if (C.applying) return;
  LS.set('ap.dirty', true);
  if (k) {
    const d = dirtyK();
    if (!d[k]) {
      d[k] = 1;
      LS.set('ap.dirtyK', d);
    }
  }
  if (!C.user || !C.sync) return;
  // a playlist or favourite goes out in seconds; progress waits a bit, unless something sooner is already planned
  const due = Date.now() + (wait || 2500);
  if (C.pushT && C.pushDue && C.pushDue <= due) return;
  clearTimeout(C.pushT);
  C.pushDue = due;
  C.pushT = setTimeout(() => {
    C.pushT = 0;
    C.pushDue = 0;
    cloudPush().catch(e => {
      C.err = e.message;
      console.warn('sync', e);
    });
  }, wait || 2500);
};
// send what is pending right away (app going to the background, video paused)
const flushPush = () => {
  if (!C.user || !C.sync || !LS.get('ap.dirty', false)) return;
  clearTimeout(C.pushT);
  C.pushT = 0;
  C.pushDue = 0;
  cloudPush().catch(() => {});
};
{
  const raw = LS.set;
  LS.set = (k, v) => {
    raw(k, v);
    if (CK.includes(k)) schedulePush(k.slice(3));
    else if (WK.includes(k)) schedulePush(null, 20000);
  };
}
async function readRemote() {
  const fb = await fbLoad();
  const v = (
    await fb
      .database()
      .ref('users/' + C.user.uid)
      .get()
  ).val();
  return v && v.d ? { t: v.t || 0, dev: v.dev, data: await unseal(v.d, userSecret()) } : null;
}
async function onSignedIn(u) {
  C.user = u;
  C.sync = false;
  planoCheck().then(() => {
    if (!planoOk() && !dlg.open) planoShow();
  });
  const first = LS.get('ap.cloudUid', '') !== u.uid;
  LS.set('ap.cloudUid', u.uid);
  // a device counts as reconciled only after the account's playlists were loaded here (or the account was empty);
  // devices from before this check are asked once again, in merge mode, so nothing on them is lost
  const fresh = LS.get('ap.cloudOk', '') !== u.uid;
  const ready = () => {
    C.sync = true;
    LS.set('ap.cloudOk', u.uid);
  };
  if (signing || first) toast(t('Signed in as') + ' ' + (u.email || ''));
  render();
  let r;
  try {
    r = await readRemote();
  } catch (e) {
    C.err = e.message;
    toast(t('Sync error') + ': ' + e.message);
    return;
  }
  if (!r) {
    ready();
    await cloudPush().catch(e => {
      C.err = e.message;
    });
    if (first) toast(t('Nothing saved in your account yet. What you add here will be saved.'));
  } else if (first || fresh) {
    if ((r.data.sources || []).length) {
      connectDialog(r.data, S.sources.length ? 'merge' : 'replace', () => {
        ready();
        cloudPush().catch(() => {});
      });
      return listenRemote(u);
    }
    applyBundle(r.data, 'merge');
    ready();
    await cloudPush().catch(() => {});
  } else if ((ready(), LS.get('ap.dirty', false)))
    await cloudPush().catch(e => {
      C.err = e.message;
    });
  else if (r.t > LS.get('ap.cloudT', 0)) {
    integrate(r.data);
    LS.set('ap.cloudT', r.t);
  }
  listenRemote(u);
}
// changes made on other devices arrive while the app is open (only once this device is reconciled)
async function listenRemote(u) {
  const fb = await fbLoad();
  fb.database()
    .ref('users/' + u.uid)
    .on('value', async s => {
      const v = s.val();
      if (
        !C.sync ||
        C.user !== u ||
        !v ||
        !v.d ||
        v.dev === C.dev ||
        v.t <= LS.get('ap.cloudT', 0) ||
        (dlg.open && dlg.dataset.connect)
      )
        return;
      try {
        integrate(await unseal(v.d, userSecret()));
        LS.set('ap.cloudT', v.t);
        if (LS.get('ap.dirty', false)) schedulePush();
      } catch (e) {}
    });
}
// coming back to the app (phone unlocked, TV box woken up): fetch what the other devices did meanwhile
async function cloudRefresh() {
  if (!C.user || !C.sync) return;
  try {
    const r = await readRemote();
    if (r && r.dev !== C.dev && r.t > LS.get('ap.cloudT', 0)) {
      integrate(r.data);
      LS.set('ap.cloudT', r.t);
      if (LS.get('ap.dirty', false)) schedulePush();
    }
  } catch (e) {}
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') flushPush();
  else cloudRefresh();
});
addEventListener('pagehide', flushPush);
v.addEventListener('pause', () => {
  if (isVodNow()) setTimeout(flushPush, 1500);
});
function connectDialog(data, mode, after) {
  const src = data.sources || [];
  // another dialog (plan, devices…) is open: show this one when it closes, never on top of it
  C.pendingConnect = { data, mode, after };
  if (dlg.open) return;
  openDlg(
    `<h2>${ic('user')} ${t('Playlists in your account')}</h2><p class="mut">${t('Pick the playlists to connect on this device:')}</p><div class="srcs">${src.map(x => `<label class="srow"><input type="checkbox" data-pk="${esc(x.id)}" checked><span class="sic">${ic(x.type === 'xtream' ? 'user' : 'stack')}</span><div><b>${esc(x.name)}</b><small>${x.type === 'xtream' ? 'Xtream' : 'M3U'}${S.sources.some(y => sameSrc(x, y)) ? ' · ' + t('on this device') : ''}</small></div></label>`).join('')}</div><div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="pkGo">${t('Connect')}</button></div>`
  );
  dlg.dataset.connect = '1';
  $('#dx').onclick = () => {
    C.pendingConnect = null;
    dlg.close();
    toast(t('Your account was not changed. Sign in again to connect its playlists.'));
  };
  $('#pkGo').onclick = async () => {
    const pick = $$('[data-pk]', dlg)
      .filter(c => c.checked)
      .map(c => c.dataset.pk);
    C.pendingConnect = null;
    dlg.close();
    applyBundle(data, mode, pick);
    if (S.sources.length && !S.srcId) selectSource(S.sources[0].id);
    toast(t('Connected'));
    if (after) after();
    else if (C.user) cloudPush().catch(() => {});
  };
}
// if the connect dialog was replaced by another one, or something opened first, bring it back when that one closes
dlg.addEventListener('close', () => {
  delete dlg.dataset.connect;
  const p = C.pendingConnect;
  if (p && C.user)
    setTimeout(() => {
      if (!dlg.open && C.pendingConnect === p) connectDialog(p.data, p.mode, p.after);
    }, 300);
});
async function googleSignIn() {
  const P = window.Capacitor && Capacitor.Plugins;
  if (NATIVE) {
    if (!P || !P.FirebaseAuthentication) throw new Error(t('Update the app to sign in'));
    // open the Google account picker first (Firebase loads while the person picks)
    const fbw = fbLoad();
    const r = await P.FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true });
    const tok = r && r.credential && r.credential.idToken;
    if (!tok) throw new Error('no token');
    const fb = await fbw;
    await fb.auth().signInWithCredential(firebase.auth.GoogleAuthProvider.credential(tok));
  } else if (DESKTOP) {
    await desktopGoogle();
  } else {
    const fb = await fbLoad(),
      p = new firebase.auth.GoogleAuthProvider();
    p.setCustomParameters({ prompt: 'select_account' });
    try {
      await fb.auth().signInWithPopup(p);
    } catch (e) {
      if (/popup-blocked|operation-not-supported/.test(e.code || '')) await fb.auth().signInWithRedirect(p);
      else throw e;
    }
  }
}
// a fresh Google credential for the same account, to hand to a TV (does not change who is signed in here)
async function googleToken() {
  const P = window.Capacitor && Capacitor.Plugins;
  // accounts created with email and password: the TV gets the playlists, and signs in with the same email there
  if (C.user && !(C.user.providerData || []).some(x => x && x.providerId === 'google.com')) return null;
  if (NATIVE) {
    if (!P || !P.FirebaseAuthentication) return null;
    const r = await P.FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true });
    const c = (r && r.credential) || {};
    return c.idToken ? { idToken: c.idToken, accessToken: c.accessToken || '' } : null;
  }
  if (DESKTOP) return null;
  const fb = await fbLoad(),
    u = fb.auth().currentUser;
  if (!u) return null;
  const p = new firebase.auth.GoogleAuthProvider();
  p.setCustomParameters({ prompt: 'select_account', login_hint: u.email || '' });
  const r = await u.reauthenticateWithPopup(p),
    c = (r && r.credential) || {};
  return c.idToken ? { idToken: c.idToken, accessToken: c.accessToken || '' } : null;
}
let authHooked = false;
async function cloudBoot(force) {
  if (!force && !LS.get('ap.cloudUid', '')) return;
  const fb = await fbLoad();
  if (authHooked) return;
  authHooked = true;
  fb.auth().onAuthStateChanged(u => {
    if (u && (!C.user || C.user.uid !== u.uid)) onSignedIn(u);
    if (!u) {
      C.user = null;
      C.sync = false;
      C.pendingConnect = null;
    }
  });
}
function accountDialog() {
  const u = C.user,
    when = LS.get('ap.cloudT', 0);
  openDlg(`<h2>${ic('user')} ${t('Google account')}</h2><p class="mut">${t('Your playlists, favourites, lists and settings are saved in your Google account and appear on every device where you sign in. Playlist logins are encrypted before they leave this device.')}</p>
  ${
    u
      ? `<p>${t('Signed in as')} <b>${esc(u.email || u.displayName || '')}</b><br><small class="mut">${when ? t('Synced') + ' · ' + new Date(when).toLocaleString(LANG === 'pt' ? 'pt-PT' : undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : t('Not synced yet')}${C.err ? ' · ' + esc(C.err) : ''}</small></p>
  ${planoLinha()}<div class="row" style="justify-content:flex-start;flex-wrap:wrap"><button class="btn" id="aSync">${ic('refresh')} ${t('Sync now')}</button><button class="btn" id="aTv">${ic('tv')} ${t('Send to a TV')}</button><button class="btn" id="aOut">${t('Sign out')}</button></div>`
      : `<div class="row" style="justify-content:flex-start;flex-wrap:wrap"><button class="btn p" id="aIn">${ic('user')} ${t('Sign in with Google')}</button><button class="btn" id="aMail">${ic('user')} ${t('Sign in with email')}</button><button class="btn" id="aCode">${ic('tv')} ${t('Sign in with a code (TV)')}</button></div>`
  }
  <div class="row"><button class="btn p" id="dx">${t('Close')}</button></div>`);
  $('#dx').onclick = () => dlg.close();
  planoBind();
  if (u) {
    $('#aSync').onclick = async () => {
      try {
        await cloudPush();
        toast(t('Synced'));
        accountDialog();
      } catch (e) {
        toast(t('Sync error') + ': ' + e.message);
      }
    };
    $('#aTv').onclick = sendToTvDialog;
    $('#aOut').onclick = async () => {
      try {
        const fb = await fbLoad();
        await fb.auth().signOut();
        const P = window.Capacitor && Capacitor.Plugins;
        if (NATIVE && P && P.FirebaseAuthentication) P.FirebaseAuthentication.signOut().catch(() => {});
      } catch (e) {}
      C.user = null;
      C.sync = false;
      C.pendingConnect = null;
      LS.set('ap.cloudUid', '');
      dlg.close();
      toast(t('Signed out. Your data stays on this device.'));
    };
  } else {
    $('#aIn').onclick = signInFlow;
    $('#aMail').onclick = () => emailDialog(accountDialog);
    $('#aCode').onclick = pairDialog;
  }
}
/* email and password, for people who do not want to link a Google account */
function emailMsg(e) {
  const c = String((e && e.code) || '');
  if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return t('Wrong email or password');
  if (/email-already-in-use/.test(c))
    return t('There is already an account with this email. Sign in, or use Google if you created it with Google.');
  if (/weak-password/.test(c)) return t('The password needs at least 6 characters');
  if (/invalid-email|missing-email/.test(c)) return t('Invalid email');
  if (/too-many-requests/.test(c)) return t('Too many attempts. Wait a few minutes.');
  if (/operation-not-allowed/.test(c)) return t('Email sign-in is not active yet.');
  if (/network-request-failed/.test(c)) return t('No internet connection. Try again.');
  return t('Could not sign in') + ': ' + ((e && (e.message || e.code)) || e);
}
function emailDialog(back) {
  openDlg(
    `<h2>${ic('user')} ${t('Sign in with email')}</h2><p class="mut">${t('Use the same email and password on every device. Your playlists, favourites and settings follow you.')}</p><label>Email</label><input id="emE" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false"><label>${t('Password')}</label><input id="emP" type="password" autocomplete="current-password"><p class="mut" id="emSt" role="status"></p><div class="row" style="flex-wrap:wrap"><button class="btn" id="emBack">${t('Cancel')}</button><button class="btn" id="emForgot">${t('Forgot password')}</button><button class="btn" id="emNew">${t('Create account')}</button><button class="btn p" id="emGo">${t('Sign in')}</button></div>`
  );
  const st = m => ($('#emSt').textContent = m || ''),
    em = () => $('#emE').value.trim(),
    pw = () => $('#emP').value,
    btns = ['#emGo', '#emNew', '#emForgot'];
  const busy = b => btns.forEach(x => ($(x).disabled = b));
  $('#emBack').onclick = () => (back ? back() : dlg.close());
  const run = async criar => {
    if (signing) return;
    if (!em()) return st(t('Write your email first'));
    signing = true;
    busy(true);
    st(t('Signing in…'));
    try {
      const boot = cloudBoot(true),
        fb = await fbLoad();
      if (criar) {
        const r = await fb.auth().createUserWithEmailAndPassword(em(), pw());
        if (r && r.user) r.user.sendEmailVerification().catch(() => {});
        toast(t('Account created. Check your email to confirm it.'));
      } else await fb.auth().signInWithEmailAndPassword(em(), pw());
      await boot;
      if (typeof planoCheck === 'function') planoCheck(true);
      if (dlg.open && $('#emGo', dlg)) dlg.close();
    } catch (e) {
      st(emailMsg(e));
    } finally {
      signing = false;
      if ($('#emGo', dlg)) busy(false);
    }
  };
  $('#emGo').onclick = () => run(false);
  $('#emNew').onclick = () => run(true);
  $('#emP').onkeydown = e => {
    if (e.key === 'Enter') run(false);
  };
  $('#emForgot').onclick = async () => {
    if (!em()) return st(t('Write your email first'));
    try {
      const fb = await fbLoad();
      fb.auth().languageCode = LANG === 'pt' ? 'pt' : 'en';
      await fb.auth().sendPasswordResetEmail(em());
    } catch (e) {
      if (!/user-not-found/.test(String((e && e.code) || ''))) return st(emailMsg(e));
    }
    st(t('If there is an account with this email, you will receive a link to choose a new password.'));
  };
  setTimeout(() => $('#emE') && $('#emE').focus(), 50);
}
async function signInFlow() {
  if (signing) return;
  signing = true;
  toast(t('Opening Google…'));
  try {
    const boot = cloudBoot(true);
    await googleSignIn();
    await boot;
    if (dlg.open) dlg.close();
  } catch (e) {
    const m = String((e && (e.message || e.code)) || e);
    if (!/cancel|closed-by-user|12501|12502/i.test(m)) toast(t('Could not sign in') + ': ' + m);
  } finally {
    signing = false;
  }
}
/* TV without a keyboard: the TV shows a code, the phone (signed in) sends the encrypted data for that code */
const PAIR_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
let pairT = 0;
function pairDialog() {
  const code = Array.from(crypto.getRandomValues(new Uint8Array(8)), b => PAIR_ABC[b % 32]).join(''),
    url = FB.databaseURL + '/pair/' + code + '.json',
    end = Date.now() + 10 * 60e3;
  openDlg(
    `<h2>${ic('tv')} ${t('Sign in with a code (TV)')}</h2><p>${t('On your phone, open AWplayer (app or website), sign in with Google, then Settings → Google account → Send to a TV, and type this code:')}</p><div class="paircode">${code.slice(0, 4)}-${code.slice(4)}</div><p class="mut" id="pSt">${t('Waiting for your phone…')}</p><p class="mut"><small>player.awdigital.pt</small></p><div class="row"><button class="btn" id="dx">${t('Cancel')}</button></div>`
  );
  const stop = () => clearTimeout(pairT);
  $('#dx').onclick = () => {
    stop();
    dlg.close();
  };
  const poll = async () => {
    if (!dlg.open || !$('.paircode', dlg)) return;
    if (Date.now() > end) {
      $('#pSt').textContent = t('The code expired. Open it again for a new one.');
      return;
    }
    try {
      const r = await fetch(url, { cache: 'no-store' });
      const v = r.ok ? await r.json() : null;
      if (v && v.d) {
        fetch(url, { method: 'DELETE' }).catch(() => {});
        const data = await unseal(v.d, code + PEPPER);
        const g = data && data._g;
        if (data) delete data._g;
        if (g && g.idToken) {
          $('#pSt').textContent = t('Signing in…');
          try {
            const boot = cloudBoot(true),
              fb = await fbLoad();
            await fb
              .auth()
              .signInWithCredential(firebase.auth.GoogleAuthProvider.credential(g.idToken, g.accessToken || null));
            await boot;
            if (typeof planoCheck === 'function') planoCheck(true);
          } catch (e) {
            toast(t('Could not sign in') + ': ' + (e.message || e.code));
          }
        }
        connectDialog(data, S.sources.length ? 'merge' : 'replace', () => {
          if (C.user) {
            C.sync = true;
            LS.set('ap.cloudOk', C.user.uid);
          }
        });
        return;
      }
    } catch (e) {}
    pairT = setTimeout(poll, 3000);
  };
  pairT = setTimeout(poll, 2500);
}
/* Windows app: Google refuses to sign in inside app windows ("this browser or app may not be secure").
   The app opens the PC's own browser on the web version with a one-time code. You sign in there, and that page
   sends the Google credential back, encrypted with the code (same channel as "Send to a TV"). */
const WEB_URL = 'https://player.awdigital.pt/';
function desktopGoogle() {
  return new Promise((resolve, reject) => {
    const code = Array.from(crypto.getRandomValues(new Uint8Array(8)), b => PAIR_ABC[b % 32]).join(''),
      url = FB.databaseURL + '/pair/' + code + '.json',
      end = Date.now() + 10 * 60e3;
    const abrir = () => window.open(WEB_URL + '#login-pc=' + code, '_blank');
    openDlg(
      `<h2>${ic('user')} ${t('Sign in with Google')}</h2><p>${t('Your web browser opened. Sign in with Google there and this window carries on by itself.')}</p><div class="paircode">${code.slice(0, 4)}-${code.slice(4)}</div><p class="mut" id="pSt">${t('Waiting for the browser…')}</p><div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="pOpen">${t('Open the browser again')}</button></div>`
    );
    let tm = 0,
      done = false;
    const fim = e => {
      done = true;
      clearTimeout(tm);
      if (e) reject(e);
    };
    $('#dx').onclick = () => {
      fim(new Error('cancelled'));
      dlg.close();
    };
    $('#pOpen').onclick = abrir;
    abrir();
    const poll = async () => {
      if (done) return;
      if (!dlg.open || !$('#pOpen', dlg)) {
        fim(new Error('cancelled'));
        return;
      }
      if (Date.now() > end) {
        $('#pSt').textContent = t('The code expired. Open it again for a new one.');
        fim(new Error('cancelled'));
        return;
      }
      try {
        const r = await fetch(url, { cache: 'no-store' });
        const v = r.ok ? await r.json() : null;
        if (v && v.d) {
          fetch(url, { method: 'DELETE' }).catch(() => {});
          const g = await unseal(v.d, code + PEPPER);
          if (g && g.idToken) {
            $('#pSt').textContent = t('Signing in…');
            const fb = await fbLoad();
            await fb
              .auth()
              .signInWithCredential(firebase.auth.GoogleAuthProvider.credential(g.idToken, g.accessToken || null));
            done = true;
            resolve();
            return;
          }
        }
      } catch (e) {
        if (e && e.code && /auth\//.test(e.code)) {
          fim(e);
          return;
        }
      }
      tm = setTimeout(poll, 2500);
    };
    tm = setTimeout(poll, 2000);
  });
}
// web version opened by the Windows app: sign in here and send the credential to the PC
function loginPcDialog(code) {
  openDlg(
    `<h2>${ic('user')} ${t('Sign in on the PC app')}</h2><p>${t('Sign in with Google here to finish signing in on AWplayer for Windows. Check that the code is the same as on the PC:')}</p><div class="paircode">${code.slice(0, 4)}-${code.slice(4)}</div><p class="mut" id="lpSt"></p><div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="lpGo">${ic('user')} ${t('Continue with Google')}</button></div>`
  );
  $('#dx').onclick = () => dlg.close();
  $('#lpGo').onclick = async () => {
    const b = $('#lpGo');
    b.disabled = true;
    $('#lpSt').textContent = '';
    try {
      const fb = await fbLoad(),
        p = new firebase.auth.GoogleAuthProvider();
      p.setCustomParameters({ prompt: 'select_account' });
      const r = await fb.auth().signInWithPopup(p),
        cr = r.credential || {};
      if (!cr.idToken) throw new Error('no token');
      await fb
        .database()
        .ref('pair/' + code)
        .set({
          d: await seal({ idToken: cr.idToken, accessToken: cr.accessToken || '' }, code + PEPPER),
          t: firebase.database.ServerValue.TIMESTAMP
        });
      openDlg(
        `<h2>${ic('user')} ${t('Done')}</h2><p>${t('You can go back to the PC app: it is signing in now. You can close this tab.')}</p><div class="row"><button class="btn p" id="dx">OK</button></div>`
      );
      $('#dx').onclick = () => dlg.close();
    } catch (e) {
      b.disabled = false;
      const m = String((e && (e.message || e.code)) || e);
      if (!/closed-by-user|cancel/i.test(m)) $('#lpSt').textContent = t('Could not sign in') + ': ' + m;
    }
  };
}
Object.assign(PT, {
  'Your web browser opened. Sign in with Google there and this window carries on by itself.':
    'Abrimos o navegador do teu PC. Entra com a Google lá e esta janela continua sozinha.',
  'Waiting for the browser…': 'À espera do navegador…',
  'Open the browser again': 'Abrir o navegador outra vez',
  'Signing in…': 'A entrar…',
  'Sign in on the PC app': 'Entrar na app do PC',
  'Sign in with Google here to finish signing in on AWplayer for Windows. Check that the code is the same as on the PC:':
    'Entra com a Google aqui para acabares de entrar no AWplayer para Windows. Confirma que o código é igual ao do PC:',
  'Continue with Google': 'Continuar com a Google',
  'You can go back to the PC app: it is signing in now. You can close this tab.':
    'Podes voltar à app do PC: já está a entrar. Podes fechar este separador.'
});
function sendToTvDialog() {
  openDlg(
    `<h2>${ic('tv')} ${t('Send to a TV')}</h2><label>${t('Code shown on the TV')}</label><input id="tvC" autocomplete="off" autocapitalize="characters" placeholder="ABCD-EFGH" style="text-transform:uppercase;letter-spacing:.2em"><div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="tvGo">${t('Send to a TV')}</button></div>`
  );
  $('#dx').onclick = accountDialog;
  $('#tvGo').onclick = async () => {
    const code = $('#tvC')
      .value.toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
    if (code.length !== 8) {
      toast(t('The code has 8 letters/numbers'));
      return;
    }
    // also send a fresh Google sign-in, so the TV enters the same account (boxes often have no Google account)
    let g = null;
    try {
      g = await googleToken();
    } catch (e) {
      const m = String((e && (e.message || e.code)) || e);
      if (/cancel|closed-by-user|12501|12502/i.test(m)) return;
    }
    try {
      const fb = await fbLoad();
      await fb
        .database()
        .ref('pair/' + code)
        .set({
          d: await seal(Object.assign(bundle(), g ? { _g: g } : {}), code + PEPPER),
          t: firebase.database.ServerValue.TIMESTAMP
        });
      toast(t('Sent. Look at the TV.'));
      dlg.close();
    } catch (e) {
      toast(t('Sync error') + ': ' + e.message);
    }
  };
}
window.addEventListener('focus', () => {
  if (C.user && LS.get('ap.dirty', false)) schedulePush();
});
v.addEventListener('pause', () => {
  if (isVodNow()) schedulePush();
});
v.addEventListener('ended', () => schedulePush());

// ===== src/26-profiles.js =====
/* ---------- profiles: each person has their own favourites, lists, "continue watching" and progress ----------
   The active profile's data lives in the normal keys; the others are kept aside and swapped in when you change profile.
   A kids profile only shows children's channels, cartoons and family films; leaving it asks for the parental PIN, if set. */
const PROF_KEYS = [
  'ap.favs',
  'ap.recent',
  'ap.lists',
  'ap.pos',
  'ap.dur',
  'ap.seen',
  'ap.wts',
  'ap.slast',
  'ap.eps',
  'ap.cur',
  'ap.last',
  'ap.gsel',
  'ap.rem',
  'ap.follow',
  'ap.followNo'
];
const PROF_COLORS = ['#2fd8ff', '#e50914', '#f5a623', '#7ed321', '#bd10e0', '#ff6fb5', '#50e3c2', '#ffd400'];
const PROFS = LS.get('ap.profiles', null) || {
  list: [{ id: 'p1', name: LANG === 'pt' ? 'Principal' : 'Main', color: PROF_COLORS[0] }],
  cur: 'p1'
};
const KIDS_RX =
  /kids|infantil|crian[cç]|anima[cç]|cartoon|disney|nick|panda|baby|j[uú]nior|boomerang|cartoonito|\bclan\b|kika|toons|animados|desenhos|fam[ií]l/i;
function profCur() {
  return PROFS.list.find(p => p.id === PROFS.cur) || PROFS.list[0];
}
function profIsMain() {
  return profCur().id === PROFS.list[0].id;
}
function kidsOn() {
  return !!profCur().kids;
}
function kidsOk(c) {
  return (
    KIDS_RX.test((c.group || '') + ' ' + (c.name || '')) ||
    (c.kind !== 'live' && genreOf(c).some(g => g === 'animation' || g === 'family'))
  );
}
const profSave = () => {
  localStorage.setItem('ap.profiles', JSON.stringify(PROFS));
  schedulePush();
};
const PROF_MAX = 6;
function profUnpack(o) {
  const g = (k, d) => {
    try {
      return o && o[k] != null ? JSON.parse(o[k]) : d;
    } catch (e) {
      return d;
    }
  };
  return {
    favs: g('ap.favs', []),
    lists: g('ap.lists', []),
    watch: {
      pos: g('ap.pos', {}),
      dur: g('ap.dur', {}),
      seen: g('ap.seen', {}),
      wts: g('ap.wts', {}),
      slast: g('ap.slast', {}),
      eps: g('ap.eps', {})
    }
  };
}
function profSnapObj() {
  const o = {};
  PROF_KEYS.forEach(k => {
    const v = localStorage.getItem(k);
    if (v != null) o[k] = v;
  });
  return o;
}
// what goes to the Google account: the profiles and the lists/progress of each one
function profBundle() {
  const data = {};
  PROFS.list.forEach(p => {
    if (p.id === PROFS.cur) data[p.id] = profSnapObj();
    else {
      try {
        data[p.id] = JSON.parse(localStorage.getItem('ap.prof.' + p.id) || '{}');
      } catch (e) {
        data[p.id] = {};
      }
    }
  });
  return { list: PROFS.list, data, gone: PROFS.gone || [] };
}
// one profile's history from this device and from the account, together: for each title the newest one wins
function profMergeData(mine, theirs, theirLists) {
  const out = Object.assign({}, theirs, mine),
    read = (o, k, d) => {
      try {
        return o && o[k] != null ? JSON.parse(o[k]) : d;
      } catch (e) {
        return d;
      }
    },
    obj = (o, k) => read(o, k, {});
  const wts = obj(mine, 'ap.wts'),
    tw = obj(theirs, 'ap.wts'),
    pos = obj(mine, 'ap.pos'),
    dur = obj(mine, 'ap.dur'),
    seen = Object.assign(obj(theirs, 'ap.seen'), obj(mine, 'ap.seen')),
    slast = obj(mine, 'ap.slast'),
    tpos = obj(theirs, 'ap.pos'),
    tdur = obj(theirs, 'ap.dur'),
    tsl = obj(theirs, 'ap.slast');
  Object.keys(tw).forEach(k => {
    if (wts[k] && wts[k] >= tw[k]) return;
    wts[k] = tw[k];
    if (tpos[k] != null) pos[k] = tpos[k];
    else if (seen[k]) delete pos[k];
    if (tdur[k]) dur[k] = tdur[k];
  });
  Object.keys(tsl).forEach(k => {
    if (!slast[k] || tsl[k].t > slast[k].t) slast[k] = tsl[k];
  });
  const maps = {
    'ap.wts': wts,
    'ap.pos': pos,
    'ap.dur': dur,
    'ap.seen': seen,
    'ap.slast': slast,
    'ap.eps': Object.assign(obj(theirs, 'ap.eps'), obj(mine, 'ap.eps'))
  };
  Object.keys(maps).forEach(k => (out[k] = JSON.stringify(maps[k])));
  if (theirLists)
    ['ap.favs', 'ap.lists'].forEach(k => {
      if (theirs && theirs[k] != null) out[k] = theirs[k];
    });
  return out;
}
// what comes from the account; returns the active profile's lists/progress to apply now.
// mode: 'sync' (another device saved), 'replace' or 'merge' (connecting this device)
function profApply(bp, mode, keepLists) {
  if (!bp || !Array.isArray(bp.list) || !bp.list.length) return null;
  const gone = new Set([...(PROFS.gone || []), ...(bp.gone || [])]);
  bp.list.forEach(p => {
    const mine = PROFS.list.find(x => x.id === p.id);
    if (!mine) PROFS.list.push(Object.assign({}, p));
    else if (mode === 'replace' || (p.t || 0) > (mine.t || 0)) Object.assign(mine, p);
  });
  // a profile deleted on any device stays deleted (the one in use here only goes when you leave it)
  PROFS.gone = [...gone];
  PROFS.list = PROFS.list.filter(p => p.id === PROFS.cur || !gone.has(p.id));
  localStorage.setItem('ap.profiles', JSON.stringify(PROFS));
  Object.keys(bp.data || {}).forEach(id => {
    if (id === PROFS.cur || !PROFS.list.some(p => p.id === id)) return;
    let mine = null;
    try {
      mine = JSON.parse(localStorage.getItem('ap.prof.' + id));
    } catch (e) {}
    const theirs = bp.data[id] || {};
    localStorage.setItem(
      'ap.prof.' + id,
      JSON.stringify(mine ? profMergeData(mine, theirs, mode === 'replace' || (mode === 'sync' && !keepLists)) : theirs)
    );
  });
  return bp.data && bp.data[PROFS.cur] ? profUnpack(bp.data[PROFS.cur]) : null;
}
function profSnap(id) {
  const o = {};
  PROF_KEYS.forEach(k => {
    const v = localStorage.getItem(k);
    if (v != null) o[k] = v;
  });
  localStorage.setItem('ap.prof.' + id, JSON.stringify(o));
}
function profMainData() {
  if (profIsMain()) return null;
  try {
    const o = JSON.parse(localStorage.getItem('ap.prof.' + PROFS.list[0].id) || '{}'),
      g = (k, d) => (o[k] != null ? JSON.parse(o[k]) : d);
    return {
      favs: g('ap.favs', []),
      lists: g('ap.lists', []),
      watch: {
        pos: g('ap.pos', {}),
        dur: g('ap.dur', {}),
        seen: g('ap.seen', {}),
        wts: g('ap.wts', {}),
        slast: g('ap.slast', {}),
        eps: g('ap.eps', {})
      }
    };
  } catch (e) {
    return null;
  }
}
function switchProfile(id, hash) {
  if (id === PROFS.cur) {
    dlg.close();
    return;
  }
  try {
    if (S.cur) stopPlayback();
    LS.set('ap.pos', POS);
    LS.set('ap.dur', DUR);
    saveWatch();
  } catch (e) {}
  S.switching = true; // no sync until the reload: memory still holds the previous profile
  profSnap(PROFS.cur);
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem('ap.prof.' + id) || '{}');
  } catch (e) {}
  PROF_KEYS.forEach(k => {
    if (o[k] != null) localStorage.setItem(k, o[k]);
    else localStorage.removeItem(k);
  });
  PROFS.cur = id;
  PROFS.list = PROFS.list.filter(p => p.id === id || !(PROFS.gone || []).includes(p.id));
  profSave();
  localStorage.removeItem('ap.prof.' + id);
  location.hash = hash || '#home';
  location.reload();
}
const leaveKids = go => (kidsOn() && S.set.pin ? askPin(go) : go());
function profilesDialog() {
  const cur = profCur();
  openDlg(`<h2>${ic('user')} ${t('Who is watching?')}</h2><div class="profs">${PROFS.list.map(p => `<button class="prof ${p.id === cur.id ? 'on' : ''}" data-pf="${p.id}"><span class="pfav" style="background:${p.color}">${esc((p.name || '?').charAt(0).toUpperCase())}</span><b>${esc(p.name)}</b><small>${p.kids ? t('Kids') : p.id === cur.id ? t('In use') : '&nbsp;'}</small></button>`).join('')}</div>
    <div class="row">${PROFS.list.length < PROF_MAX ? `<button class="btn" id="pfAdd">${ic('plus')} ${t('Add profile')}</button>` : ''}<button class="btn" id="pfEd">${ic('gear')} ${t('Edit profile')}</button><button class="btn p" id="dx">${t('Close')}</button></div>`);
  $$('[data-pf]', dlg).forEach(
    b =>
      (b.onclick = () => {
        const id = b.dataset.pf;
        if (id === PROFS.cur) {
          dlg.close();
          return;
        }
        leaveKids(() => switchProfile(id));
      })
  );
  const pa = $('#pfAdd');
  if (pa) pa.onclick = () => leaveKids(() => profEdit(null));
  $('#pfEd').onclick = () => leaveKids(() => profEdit(cur.id));
  $('#dx').onclick = () => dlg.close();
  setTimeout(() => {
    const f = $('.prof.on', dlg);
    if (f) f.focus();
  }, 40);
}
function profEdit(id, done) {
  const after = done || profilesDialog;
  const p = id
      ? PROFS.list.find(x => x.id === id)
      : { name: '', kids: false, color: PROF_COLORS[PROFS.list.length % PROF_COLORS.length] },
    main = id && id === PROFS.list[0].id;
  openDlg(`<h2>${ic('user')} ${id ? t('Edit profile') : t('Add profile')}</h2><label>${t('Name')}</label><input id="pfN" maxlength="20" value="${esc(p.name)}" autocomplete="off">
    <label>${t('Colour')}</label><div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap">${PROF_COLORS.map(c => `<button class="pfc ${c === p.color ? 'on' : ''}" data-pc="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>
    ${main ? '' : `<label>${t('Kids profile')}</label><select id="pfK"><option value="0" ${p.kids ? '' : 'selected'}>${t('No')}</option><option value="1" ${p.kids ? 'selected' : ''}>${t('Yes: only cartoons and family content')}</option></select>`}
    <div class="row">${id && !main ? `<button class="btn" id="pfDel">${ic('close')} ${t('Delete profile')}</button>` : ''}<button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="pfOk">${t('Save')}</button></div>`);
  let color = p.color;
  $$('[data-pc]', dlg).forEach(
    b =>
      (b.onclick = () => {
        color = b.dataset.pc;
        $$('[data-pc]', dlg).forEach(x => x.classList.toggle('on', x === b));
      })
  );
  $('#dx').onclick = () => after();
  $('#pfOk').onclick = () => {
    const name = $('#pfN').value.trim();
    if (!name) {
      toast(t('Fill in the fields'));
      return;
    }
    const kids = $('#pfK') ? $('#pfK').value === '1' : false;
    if (id) {
      const wasKids = !!p.kids;
      Object.assign(p, { name, color, kids, t: Date.now() });
      profSave();
      if (id === PROFS.cur && wasKids !== kids) {
        refreshVis();
        render();
      }
    } else PROFS.list.push({ id: 'p' + Date.now().toString(36), name, color, kids }), profSave();
    toast(t('Saved'));
    render();
    after();
  };
  const del = $('#pfDel');
  if (del)
    del.onclick = () => {
      if (!confirm(t('Delete this profile and its lists and progress?'))) return;
      const wasCur = id === PROFS.cur;
      PROFS.list = PROFS.list.filter(x => x.id !== id);
      PROFS.gone = [...(PROFS.gone || []), id];
      localStorage.removeItem('ap.prof.' + id);
      if (wasCur) {
        S.switching = true;
        const m = PROFS.list[0].id;
        let o = {};
        try {
          o = JSON.parse(localStorage.getItem('ap.prof.' + m) || '{}');
        } catch (e) {}
        PROF_KEYS.forEach(k => {
          if (o[k] != null) localStorage.setItem(k, o[k]);
          else localStorage.removeItem(k);
        });
        PROFS.cur = m;
        profSave();
        localStorage.removeItem('ap.prof.' + m);
        location.hash = done ? '#flix' : '#home';
        location.reload();
        return;
      }
      profSave();
      after();
    };
  setTimeout(() => $('#pfN').focus(), 50);
}
/* ---------- "Who is watching?": shown when you go into AWFLIX, to pick or create a profile ---------- */
const PGATE = { ok: sessionStorage.getItem('ap.gateOk') === '1', open: false, manual: false, edit: false };
sessionStorage.removeItem('ap.gateOk');
const gateClosed = () => {
  PGATE.open = PGATE.edit = false;
};
function gatePass(id) {
  PGATE.ok = true;
  gateClosed();
  if (id === PROFS.cur) {
    if (dlg.open) dlg.close();
    if (!PGATE.manual) fxIntro();
    if (S.set.tv) setTimeout(tvFocus, 30);
    return;
  }
  sessionStorage.setItem('ap.gateOk', '1');
  switchProfile(id, '#flix');
}
function profGate(manual) {
  if (manual !== undefined) PGATE.manual = manual;
  PGATE.open = true;
  const edit = PGATE.edit;
  openDlg(
    `<div id="pgate"><h2>${edit ? t('Manage profiles') : t('Who is watching?')}</h2><div class="profs">${PROFS.list
      .map(
        p =>
          `<button class="prof" data-pf="${p.id}"><span class="pfav" style="background:${p.color}">${edit ? ic('gear') : esc((p.name || '?').charAt(0).toUpperCase())}</span><b>${esc(p.name)}</b><small>${p.kids ? t('Kids') : '&nbsp;'}</small></button>`
      )
      .join(
        ''
      )}${PROFS.list.length < PROF_MAX ? `<button class="prof" id="pgAdd"><span class="pfav add">${ic('plus')}</span><b>${t('Add profile')}</b><small>&nbsp;</small></button>` : ''}</div><button class="btn" id="pgEd">${edit ? t('Done') : t('Manage profiles')}</button></div>`,
    'pgate'
  );
  const form = id =>
    leaveKids(() =>
      profEdit(id, () => {
        PGATE.edit = false;
        profGate();
      })
    );
  $$('[data-pf]', dlg).forEach(
    b =>
      (b.onclick = () => {
        const id = b.dataset.pf;
        if (edit) form(id);
        else if (id === PROFS.cur) gatePass(id);
        else leaveKids(() => gatePass(id));
      })
  );
  const add = $('#pgAdd');
  if (add) add.onclick = () => form(null);
  $('#pgEd').onclick = () => {
    if (edit) {
      PGATE.edit = false;
      profGate();
    } else
      leaveKids(() => {
        PGATE.edit = true;
        profGate();
      });
  };
  setTimeout(() => {
    const f = $(`[data-pf="${PROFS.cur}"]`, dlg);
    if (f) f.focus();
  }, 60);
}
// back/Esc on the chooser leaves AWFLIX; closing anything opened on top of it (profile form, PIN) returns to it
dlg.addEventListener('close', () => {
  if (!PGATE.open || dlg.open) return;
  if (!$('#pgate', dlg) && S.view === 'flix') return profGate();
  const manual = PGATE.manual;
  gateClosed();
  if (!manual && S.view === 'flix') go('home', true);
});

Object.assign(PT, {
  'Manage profiles': 'Gerir perfis',
  Done: 'Concluído',
  'Who is watching?': 'Quem está a ver?',
  'Add profile': 'Adicionar perfil',
  'Edit profile': 'Editar perfil',
  'Delete profile': 'Apagar perfil',
  'Kids profile': 'Perfil infantil',
  Kids: 'Infantil',
  Colour: 'Cor',
  'Yes: only cartoons and family content': 'Sim: só desenhos animados e conteúdo para a família',
  'Delete this profile and its lists and progress?': 'Apagar este perfil, com as listas e o progresso dele?',
  'In use': 'Em uso'
});

// ===== src/27-multiscreen.js =====
/* ---------- multi-screen: 2 or 4 live channels at once, sound from the one you pick ----------
   Each picture is its own small player (lower quality is chosen automatically to save bandwidth).
   Remote: arrows move between pictures; OK gives that picture the sound; OK again changes its channel; Back closes. */
const MV = { on: false, n: 4, aud: 0, cells: [] };
function mvPlay(cell) {
  const c = cell.c,
    el = cell.el;
  if (!c || !el) return;
  const cu = c.useTs ? c.url.replace(/\.m3u8(\?.*)?$/, '.ts$1') : c.url,
    url = cu,
    isHls = /m3u8/i.test(cu);
  el.muted = MV.cells.indexOf(cell) !== MV.aud;
  const my = (cell.n = (cell.n || 0) + 1); // mvStop() changes it: a picture closed while loading must not start
  (async () => {
    try {
      if (isHls) {
        if (!window.Hls && (NATIVE || !el.canPlayType('application/vnd.apple.mpegurl')))
          await loadScript('js/hls.min.js');
        if (cell.n !== my) return;
        if (window.Hls && Hls.isSupported()) {
          const h = (cell.h = new Hls(
            Object.assign(
              { liveSyncDurationCount: 6, maxBufferLength: 30, backBufferLength: 10, capLevelToPlayerSize: true },
              nativeHttp() ? { loader: NativeLoader } : {}
            )
          ));
          h.loadSource(url);
          h.attachMedia(el);
          h.on(Hls.Events.ERROR, (_, d) => {
            if (!d.fatal || cell.h !== h) return;
            if (d.type === Hls.ErrorTypes.MEDIA_ERROR) h.recoverMediaError();
            else
              setTimeout(() => {
                if (cell.h === h) h.startLoad();
              }, 2000);
          });
        } else el.src = url;
      } else {
        if (!window.mpegts) await loadScript('js/mpegts.min.js');
        if (cell.n !== my) return;
        if (window.mpegts && mpegts.isSupported()) {
          const m = (cell.m = mpegts.createPlayer(
            { type: 'mpegts', isLive: true, url },
            {
              enableWorker: true,
              enableStashBuffer: true,
              stashInitialSize: 1024 * 1024,
              liveBufferLatencyChasing: false,
              headers: uaHdr(),
              autoCleanupSourceBuffer: true
            }
          ));
          m.attachMediaElement(el);
          m.load();
        } else el.src = url;
      }
      await el.play().catch(() => {
        if (cell.n !== my) return;
        el.muted = true;
        el.play().catch(() => {});
      });
    } catch (e) {}
  })();
}
function mvStop(cell) {
  cell.n = (cell.n || 0) + 1;
  try {
    if (cell.h) cell.h.destroy();
  } catch (e) {}
  try {
    if (cell.m) cell.m.destroy();
  } catch (e) {}
  cell.h = cell.m = null;
  if (cell.el) {
    cell.el.removeAttribute('src');
    try {
      cell.el.load();
    } catch (e) {}
  }
}
function mvLabel(i) {
  const cell = MV.cells[i],
    b = $(`[data-mv="${i}"]`);
  if (!b) return;
  b.classList.toggle('aud', i === MV.aud && !!cell.c);
  b.classList.toggle('empty', !cell.c);
  $('.mvname', b).innerHTML = cell.c
    ? `${ic(i === MV.aud ? 'vol' : 'mute')} ${esc(cell.c.name)}`
    : `${ic('plus')} ${t('Choose channel')}`;
}
function mvAudio(i) {
  MV.aud = i;
  MV.cells.forEach((x, j) => {
    if (x.el) x.el.muted = j !== i;
    mvLabel(j);
  });
}
function mvBuild() {
  let box = $('#multi');
  if (!box) {
    box = document.createElement('div');
    box.id = 'multi';
    document.body.appendChild(box);
  }
  box.hidden = false;
  box.className = 'mv' + MV.n;
  box.innerHTML = `<div class="mvgrid">${MV.cells
    .slice(0, MV.n)
    .map(
      (x, i) =>
        `<button class="mvcell" data-mv="${i}"><video playsinline muted></video><span class="mvname"></span></button>`
    )
    .join('')}</div>
    <div class="mvbar"><small class="mut">${t('OK: sound from this channel · OK again: change channel')}</small><button class="btn" id="mvN">${ic('stack')} ${MV.n === 4 ? t('2 screens') : t('4 screens')}</button><button class="btn" id="mvX">${ic('close')} ${t('Close')}</button></div>`;
  MV.cells.slice(0, MV.n).forEach((x, i) => {
    x.el = $(`[data-mv="${i}"] video`, box);
    mvLabel(i);
    mvPlay(x);
  });
  $$('[data-mv]', box).forEach(
    b =>
      (b.onclick = () => {
        const i = +b.dataset.mv,
          x = MV.cells[i];
        if (x.c && i !== MV.aud) mvAudio(i);
        else mvPick(i);
      })
  );
  $('#mvX').onclick = mvClose;
  $('#mvN').onclick = () => {
    MV.cells.forEach(mvStop);
    MV.n = MV.n === 4 ? 2 : 4;
    if (MV.aud >= MV.n) MV.aud = 0;
    mvBuild();
  };
  setTimeout(() => {
    const f = $(`[data-mv="${MV.aud}"]`, box);
    if (f) f.focus();
  }, 40);
}
function mvPick(i) {
  const live = S.vis.filter(c => c.kind === 'live'),
    favs = live.filter(c => S.favs.includes(c.key)),
    list = q =>
      (q ? live.filter(c => lname(c).includes(fold(q))) : favs.concat(live.filter(c => !S.favs.includes(c.key)))).slice(
        0,
        150
      );
  openDlg(
    `<h2>${ic('tv')} ${t('Choose channel')}</h2><input id="mvQ" placeholder="${t('Search')}" autocomplete="off"><div class="catlist" id="mvL"></div><div class="row"><button class="btn p" id="dx">${t('Close')}</button></div>`
  );
  const draw = () => {
    const L = list($('#mvQ').value.trim());
    $('#mvL').innerHTML = L.map((c, j) => `<button data-mc="${j}"><span>${esc(c.name)}</span></button>`).join('');
    $$('[data-mc]', dlg).forEach(
      b =>
        (b.onclick = () => {
          const c = L[+b.dataset.mc],
            x = MV.cells[i];
          dlg.close();
          mvStop(x);
          x.c = c;
          mvLabel(i);
          mvAudio(i);
          mvPlay(x);
          const f = $(`[data-mv="${i}"]`);
          if (f) f.focus();
        })
    );
  };
  $('#mvQ').oninput = draw;
  $('#dx').onclick = () => dlg.close();
  draw();
  setTimeout(() => {
    const f = $('[data-mc]', dlg) || $('#mvQ');
    if (f) f.focus();
  }, 40);
}
function openMulti(chs) {
  if (S.cur) stopPlayback();
  if (fsOn) doFs(false);
  MV.on = true;
  MV.aud = 0;
  MV.n = (chs || []).filter(Boolean).length > 2 ? 4 : MV.n || 4;
  MV.cells = [0, 1, 2, 3].map(i => ({ c: (chs || [])[i] || null, el: null, h: null, m: null }));
  document.body.classList.add('mvOn');
  mvBuild();
  toast(t('Each picture uses one connection of your IPTV account'));
}
function mvClose() {
  MV.cells.forEach(mvStop);
  MV.on = false;
  const box = $('#multi');
  if (box) {
    box.hidden = true;
    box.innerHTML = '';
  }
  document.body.classList.remove('mvOn');
  render();
}
Object.assign(PT, {
  'Multi-screen': 'Multi-ecrã',
  'Watch several games at once': 'Ver vários jogos ao mesmo tempo',
  'Choose channel': 'Escolher canal',
  '2 screens': '2 ecrãs',
  '4 screens': '4 ecrãs',
  'OK: sound from this channel · OK again: change channel': 'OK: som deste canal · OK outra vez: trocar de canal',
  'Each picture uses one connection of your IPTV account': 'Cada imagem usa uma ligação da tua conta de IPTV'
});

// ===== src/28-recording.js =====
/* ---------- scheduled recording (Android app): records a programme from the TV guide, even with the app closed ----------
   The recording runs in the background on the device (Rec / RecService) and is saved in Movies / AntunesPlayer. */
const recNative = () => NATIVE && Capacitor.Plugins.ExtPlayer && Capacitor.Plugins.ExtPlayer.recSchedule;
let RECS = LS.get('ap.recs', []);
const saveRecs = () => LS.set('ap.recs', RECS);
const recId = (c, p) => 'r' + hash(c.key + '|' + p.s);
const recUrl = c => (c.sid && /\.m3u8(\?|$)/i.test(c.url) ? c.url.replace(/\.m3u8(\?.*)?$/, '.ts$1') : c.url); // Xtream: the direct stream is easier to save
async function recSync() {
  if (!recNative()) return;
  try {
    const r = await Capacitor.Plugins.ExtPlayer.recList();
    RECS = (r && r.list) || [];
    saveRecs();
  } catch (e) {}
}
async function recToggle(c, p) {
  const id = recId(c, p),
    has = RECS.some(r => r.id === id);
  try {
    if (has) {
      await Capacitor.Plugins.ExtPlayer.recCancel({ id });
      RECS = RECS.filter(r => r.id !== id);
      toast(t('Recording cancelled'));
    } else {
      const r = {
        id,
        url: recUrl(c),
        ua: uaHdr()['User-Agent'] || '',
        name: `${p.t} - ${c.name}`,
        start: p.s,
        end: p.e + 120e3
      };
      await Capacitor.Plugins.ExtPlayer.recSchedule(r);
      RECS.push(r);
      toast(t('Recording scheduled') + ' · ' + hm(p.s));
    }
    saveRecs();
  } catch (e) {
    toast(t('Could not schedule the recording'));
  }
}
async function recsDialog() {
  await recSync();
  const n = Date.now(),
    L = RECS.filter(r => r.end > n).sort((a, b) => a.start - b.start),
    day = s => new Date(s).toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short' });
  openDlg(
    `<h2>${ic('rec')} ${t('Scheduled recordings')}</h2><p class="mut">${t('Saved in Movies / AntunesPlayer on this device. Each recording uses one connection of your IPTV account.')}</p>${L.length ? `<div class="catlist">${L.map((r, i) => `<button data-rc="${i}"><span><b>${r.start <= n ? `<i class="splive">${t('Recording')}</i> ` : ''}${day(r.start)} ${hm(r.start)}–${hm(r.end - 120e3)}</b> ${esc(r.name)}<small class="mut"> · ${t('Cancel')}</small></span></button>`).join('')}</div>` : `<p>${t('Nothing scheduled. Open a programme in the TV guide or in Games and choose Record.')}</p>`}<div class="row"><button class="btn p" id="dx">OK</button></div>`
  );
  $('#dx').onclick = () => dlg.close();
  $$('[data-rc]', dlg).forEach(
    b =>
      (b.onclick = async () => {
        const r = L[+b.dataset.rc];
        try {
          await Capacitor.Plugins.ExtPlayer.recCancel({ id: r.id });
        } catch (e) {}
        RECS = RECS.filter(x => x.id !== r.id);
        saveRecs();
        toast(t('Recording cancelled'));
        recsDialog();
      })
  );
}
recSync();
Object.assign(PT, {
  Record: 'Gravar',
  'Cancel recording': 'Cancelar gravação',
  'Recording scheduled': 'Gravação agendada',
  'Recording cancelled': 'Gravação cancelada',
  'Could not schedule the recording': 'Não foi possível agendar a gravação',
  'Scheduled recordings': 'Gravações agendadas',
  Recordings: 'Gravações',
  Recording: 'A gravar',
  'Saved in Movies / AntunesPlayer on this device. Each recording uses one connection of your IPTV account.':
    'Ficam guardadas em Filmes / AntunesPlayer neste aparelho. Cada gravação usa uma ligação da tua conta de IPTV.',
  'Nothing scheduled. Open a programme in the TV guide or in Games and choose Record.':
    'Nada agendado. Abre um programa no Guia de TV ou em Desporto e escolhe Gravar.'
});

// ===== src/29-start.js =====
/* ---------- start ---------- */
if (!S.set.nm2) {
  S.set.numberMode = 'favs';
  S.set.nm2 = true;
  saveSet();
}
applyTvMode();
window.addEventListener('ap-tv', applyTvMode);
$('#cList small').textContent = S.set.tv ? t('Press ◀ on the remote') : t('Tap or swipe up');
if (NATIVE && Capacitor.Plugins && Capacitor.Plugins.App)
  Capacitor.Plugins.App.addListener('backButton', () => {
    if (AMB) {
      ambientEnd(true);
      return;
    }
    if (!back()) Capacitor.Plugins.App.exitApp();
  });
/* Ambient mode: when the TV is switched on, the TV home screen opens the app like this: last channel, full screen,
   no sound, no controls. The app then puts the (see-through) home screen back on top, so the channel plays behind it
   as the background. Opening the app from the home screen turns the sound on; opening any other app stops it.
   If the stream fails (network still coming up after boot) it retries. */
let AMB = false,
  ambT = null,
  ambTries = 0,
  ambAt = 0;
function ambientStart() {
  if (!S.booted) return; // the playlist is still loading; bootLast() calls this when it is ready
  window.AP_AMBIENT = false;
  const c = S.byKey[LS.get('ap.cur', '')] || favLive()[0] || S.channels.find(x => x.kind === 'live');
  if (!c) return;
  AMB = true;
  window.AP_AMB_ON = true;
  ambAt = Date.now();
  ambTries = 0;
  v.muted = true;
  $('#cMute').innerHTML = ic('mute');
  if (dlg.open) dlg.close();
  if (!(fsOn && S.cur && S.cur.key === c.key)) {
    if (favLive().includes(c)) {
      S.gsel.live = 'fav';
      LS.set('ap.gsel', S.gsel);
    }
    go('live');
    enterFsFor(c);
  } else v.play().catch(() => {});
  setTimeout(() => {
    if (AMB) hideOv();
  }, 600);
  clearInterval(ambT);
  ambT = setInterval(() => {
    if (!AMB) {
      clearInterval(ambT);
      return;
    }
    if (S.cur && (!$('#msg').hidden || (v.paused && v.readyState < 3)) && ambTries++ < 6) play(S.cur, true);
  }, 10000);
}
function ambientEnd(leave) {
  AMB = false;
  window.AP_AMB_ON = false;
  clearInterval(ambT);
  if (leave) {
    destroyPlayer();
    if (NATIVE && Capacitor.Plugins.App) Capacitor.Plugins.App.exitApp();
    return;
  }
  v.muted = false;
  $('#cMute').innerHTML = ic('vol');
  showOv();
  toast(t('Sound on'));
}
window.addEventListener('ap-ambient', ambientStart);
window.AP_AMB_READY = true;
window.addEventListener(
  'keydown',
  e => {
    if (!AMB) return;
    if (/^(Escape|GoBack|BrowserBack|Backspace)$/.test(e.key)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      ambientEnd(true);
      return;
    }
    const ok = e.key === 'Enter' || e.key === ' ';
    ambientEnd(false);
    if (ok) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  },
  true
);
window.addEventListener(
  'pointerdown',
  () => {
    if (AMB) ambientEnd(false);
  },
  true
);
window.addEventListener('ap-resume', () => {
  if (AMB && Date.now() - ambAt > 2500) ambientEnd(false);
});
window.addEventListener('ap-stop', () => {
  if (AMB) ambientEnd(true);
});
/* Another app (or the TV home screen) in front: the web player stops too, as the native engine already does by itself
   (NativeVideo.background). Live channels are closed, which also frees the provider's connection and the memory of the
   video, and start again on the way back; films only pause. */
let bgCur = null;
window.addEventListener('ap-stop', () => {
  if (MV.on) MV.cells.forEach(mvStop);
  if (NV.on) return;
  if (S.cur && S.cur.kind !== 'live') {
    if (!v.paused) v.pause();
    savePos();
    return;
  }
  if (S.cur) bgCur = S.cur;
  clearTimeout(stallT);
  stallT = null;
  clearTimeout(startT);
  startT = 0;
  destroyPlayer();
});
window.addEventListener('ap-resume', () => {
  const c = bgCur;
  bgCur = null;
  if (c && S.cur === c && !NV.on) play(c, true);
  if (MV.on) MV.cells.forEach(mvPlay);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && AMB) ambientEnd(true);
});
Object.assign(PT, { 'OK for sound': 'OK para ligar o som', 'Sound on': 'Som ligado' });
S.last = LS.get('ap.last', '');
window.__player = { S, play, byNumber, numKey, zap, parseM3U, parseXMLTV, finish, go, back };
applyLook();
tick();
setInterval(tick, 15000);
{
  const h = location.hash.slice(1);
  history.replaceState({ d: 0 }, '', '#' + (['live', 'movies', 'series', 'search', 'flix'].includes(h) ? h : 'home'));
}
route();
if (S.sources.length) selectSource(S.srcId || S.sources[0].id);
Object.assign(PT, {
  'How should the app look?': 'Como queres a app?',
  'You can change this later in Settings → General.': 'Podes mudar depois em Definições → Geral.',
  Light: 'Leve',
  'All effects and animations': 'Com todos os efeitos e animações',
  'Smoother on weak TVs and boxes': 'Mais fluida em TVs e boxes fracas'
});
if (!LS.get('ap.lang', '') && !S.sources.length) {
  openDlg(
    `<h2>Português ou English?</h2><p class="mut">Escolha a língua da app · Choose the app language</p><div class="row" style="justify-content:center;gap:12px;margin-top:14px"><button class="btn p" data-lg="pt" style="min-width:150px">🇵🇹 Português</button><button class="btn p" data-lg="en" style="min-width:150px">🇬🇧 English</button></div>`
  );
  $$('[data-lg]', dlg).forEach(
    b =>
      (b.onclick = () => {
        LS.set('ap.lang', b.dataset.lg);
        dlg.close();
        if (b.dataset.lg !== LANG) location.reload();
        else askMode();
      })
  );
  setTimeout(() => {
    const f = $(`[data-lg="${LANG}"]`, dlg);
    if (f) f.focus();
  }, 60);
} else if (!LS.get('ap.modeAsked', false) && !S.sources.length) askMode();
// first start, after the language: full effects or the light mode for weak TVs (can be changed later in Settings → General)
function askMode() {
  LS.set('ap.modeAsked', true);
  const auto = liteOn();
  openDlg(
    `<h2>${t('How should the app look?')}</h2><p class="mut">${t('You can change this later in Settings → General.')}</p><div class="row" style="justify-content:center;gap:12px;margin-top:14px;flex-wrap:wrap"><button class="btn ${auto ? '' : 'p'}" data-md="off" style="min-width:200px;flex-direction:column;align-items:flex-start;padding:14px 18px;height:auto"><b>✨ ${t('Normal')}</b><small class="mut">${t('All effects and animations')}</small></button><button class="btn ${auto ? 'p' : ''}" data-md="on" style="min-width:200px;flex-direction:column;align-items:flex-start;padding:14px 18px;height:auto"><b>⚡ ${t('Light')}</b><small class="mut">${t('Smoother on weak TVs and boxes')}</small></button></div>`
  );
  $$('[data-md]', dlg).forEach(
    b =>
      (b.onclick = () => {
        S.set.lite = b.dataset.md;
        saveSet();
        applyLite();
        dlg.close();
      })
  );
  setTimeout(() => {
    const f = $(`[data-md="${auto ? 'on' : 'off'}"]`, dlg);
    if (f) f.focus();
  }, 60);
}
setTimeout(() => checkUpdate(false), 4000);
cloudBoot().catch(e => console.warn('cloud', e));
if (LOGIN_PC && !NATIVE && !DESKTOP) setTimeout(() => loginPcDialog(LOGIN_PC), 400);

// ===== src/30-search.js =====
/* ---------- search that finds what you mean ----------
   Playlists name things in many ways ("PT | Spider-Man: No Way Home (2021) 4K"), people type quickly and in
   Portuguese or English. A title matches when:
   1. the letters match ignoring accents, punctuation, spaces and quality tags ("spiderman" finds "Spider-Man");
   2. every word typed starts a word of the title, in any order ("home spider");
   3. a word has one typo (two in long words: "brekaing bad");
   4. or the IMDb data knows it by that name (search "Perdidos" and find "Lost", "O Padrinho" finds "The Godfather").
   Results are ranked by how good the match is, then by IMDb rating. */
var SKEY = new WeakMap(),
  IMDBN = null;
function skey(s) {
  return fold(s)
    .replace(/&/g, ' e ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}
function searchKey(c) {
  let k = SKEY.get(c);
  if (!k) {
    const base = skey(c.kind === 'live' ? c.name : cleanTitle(c.name) || c.name);
    k = { s: base, c: base.replace(/ /g, ''), w: base.split(' ').filter(Boolean) };
    SKEY.set(c, k);
  }
  return k;
}
// Opening the search prepares the titles a few at a time, so the first letters answer at once even with a big playlist
function searchWarm() {
  const all = S.vis;
  let i = 0;
  const go = () => {
    if (S.view !== 'search' || all !== S.vis) return;
    const end = performance.now() + 8;
    while (i < all.length && performance.now() < end) searchKey(all[i++]);
    if (i < all.length) setTimeout(go, 4);
  };
  setTimeout(go, 120);
}
// true when a and b differ by at most `max` edits (insert, delete, change, or swap of two letters)
function near(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  if (a === b) return true;
  const n = a.length,
    m = b.length;
  let prev2 = null,
    prev = Array.from({ length: m + 1 }, (_, j) => j);
  for (let i = 1; i <= n; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= m; j++) {
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur[j] = v;
      if (v < best) best = v;
    }
    if (best > max) return false;
    prev2 = prev;
    prev = cur;
  }
  return prev[m] <= max;
}
// the IMDb names of each title (original, English, Portuguese, Brazilian), ready to search
function imdbNames() {
  if (!IMDB) return null;
  if (!IMDBN) IMDBN = IMDB.map(e => e[0].map(n => skey(n).replace(/ /g, '')).join('|'));
  return IMDBN;
}
function searchItems(qRaw, kinds) {
  const q = skey(qRaw),
    qc = q.replace(/ /g, ''),
    qw = q.split(' ').filter(Boolean);
  if (qc.length < 2) return [];
  const names = imdbNames(),
    hits = [];
  for (const c of S.vis) {
    if (!kinds.includes(c.kind)) continue;
    const k = searchKey(c);
    let sc = 0;
    if (k.c.includes(qc)) sc = k.c.startsWith(qc) ? 100 : k.s.split(' ').some(w => w.startsWith(qw[0])) ? 90 : 70;
    else if (qw.length > 1 && qw.every(w => k.w.some(x => x.startsWith(w)))) sc = 80;
    else if (
      names &&
      (c.kind === 'vod' || c.kind === 'series') &&
      imdbOf(c) &&
      c._imi != null &&
      names[c._imi].includes(qc)
    )
      sc = 75;
    if (sc) hits.push([sc, c]);
  }
  // nothing (or very little) found: try again forgiving one typo per word
  if (hits.length < 8 && qw.some(w => w.length >= 4)) {
    const seen = new Set(hits.map(h => h[1]));
    for (const c of S.vis) {
      if (!kinds.includes(c.kind) || seen.has(c)) continue;
      const k = searchKey(c);
      const ok = qw.every(w =>
        k.w.some(x =>
          w.length < 4
            ? x.startsWith(w)
            : near(w, x.slice(0, w.length + 1), w.length >= 8 ? 2 : 1) || near(w, x, w.length >= 8 ? 2 : 1)
        )
      );
      if (ok) hits.push([40, c]);
      if (hits.length > 400) break;
    }
  }
  hits.sort((a, b) => b[0] - a[0] || (imdbOf(b[1]) || b[1].rating || 0) - (imdbOf(a[1]) || a[1].rating || 0));
  return hits.map(h => h[1]);
}

// ===== src/31-streaming.js =====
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

// ===== src/32-native-video.js =====
/* ---------- films and series: native video engine under the app's own player (Android) ----------
   Many films and episodes come as MKV files with Dolby (AC3 / E-AC3 / TrueHD) or DTS sound, which the WebView cannot
   decode: they played with no sound. In the Android app they are played by NativeVideo (ExoPlayer + FFmpeg, see
   scripts/android_patch.py), which draws the picture under the WebView. The page turns transparent there, so the app's
   own player screen, controls, resume, skip intro and next episode stay exactly as they are.
   To keep all that code unchanged, the <video> element is driven through the same properties and events it already
   uses: while the engine is on, currentTime, duration, paused, play(), pause()… are redirected to it (properties set
   on the element itself, removed again when it stops), and its state comes back as the usual media events.
   Elsewhere (web, Windows, live channels) a few seconds of video with no sound decoded show a notice offering another
   player (webkitAudioDecodedByteCount: Chrome, Edge, Electron). */
var NV = { on: false },
  audChk = { key: '', t0: -1, done: false };
Object.assign(PT, {
  'No sound in this video': 'Este vídeo não tem som aqui',
  'Its sound is in a format this player cannot play (usually Dolby AC3/E-AC3 or DTS). Another player plays it.':
    'O som vem num formato que este leitor não consegue tocar (normalmente Dolby AC3/E-AC3 ou DTS). Noutro leitor ouve-se.',
  'Open in VLC or another player': 'Abrir no VLC ou noutro leitor',
  'Copy the link for VLC': 'Copiar o link para o VLC',
  'Not available with this video': 'Não disponível neste vídeo'
});
const XP = () => Capacitor.Plugins.ExtPlayer;
const nvOk = () => NATIVE && !!(window.Capacitor && Capacitor.Plugins.ExtPlayer && Capacitor.Plugins.ExtPlayer.nvOpen);
// films and episodes always go to the engine; live channels too when watched full screen (football on a busy server:
// bigger reserve, reconnects by itself; and much less battery than decoding the stream in JavaScript). The small
// preview next to the channel list keeps the web player.
const nvFor = c => nvOk() && (c.kind === 'vod' || c.kind === 'series' || fsOn);
const nvFire = n => v.dispatchEvent(new Event(n));
const nvCmd = (c, x, s) =>
  XP()
    .nvCmd({ c, v: x || 0, s: s || '' })
    .catch(() => {});
let nvSeekT = 0;
const NVPROPS = {
  currentTime: {
    get: () => NV.t,
    set: x => {
      NV.t = Math.max(0, +x || 0);
      NV.seeking = true;
      clearTimeout(nvSeekT);
      nvSeekT = setTimeout(() => nvSeeked(), 4000);
      nvFire('seeking');
      nvFire('timeupdate');
      nvCmd('seek', Math.round(NV.t * 1000));
    }
  },
  duration: { get: () => NV.d },
  paused: { get: () => !NV.pw },
  ended: { get: () => NV.st === 4 },
  seeking: { get: () => !!NV.seeking },
  readyState: { get: () => (NV.st === 3 || NV.st === 4 ? 4 : NV.meta ? 1 : 0) },
  buffered: { get: () => ({ length: NV.meta ? 1 : 0, start: () => 0, end: () => NV.b }) },
  videoWidth: { get: () => NV.w },
  videoHeight: { get: () => NV.h },
  error: { get: () => NV.err },
  playbackRate: {
    get: () => NV.rate,
    set: x => {
      NV.rate = +x || 1;
      nvCmd('rate', NV.rate);
      nvFire('ratechange');
    }
  },
  volume: {
    get: () => NV.vol,
    set: x => {
      NV.vol = Math.max(0, Math.min(1, +x));
      nvCmd('vol', NV.muted ? 0 : NV.vol);
      nvFire('volumechange');
    }
  },
  muted: {
    get: () => NV.muted,
    set: x => {
      NV.muted = !!x;
      nvCmd('vol', NV.muted ? 0 : NV.vol);
      nvFire('volumechange');
    }
  },
  play: {
    value: () => {
      if (!NV.pw) {
        NV.pw = true;
        nvFire('play');
      }
      nvCmd('play');
      return Promise.resolve();
    }
  },
  pause: {
    value: () => {
      if (NV.pw) {
        NV.pw = false;
        nvFire('pause');
      }
      nvCmd('pause');
    }
  },
  load: { value: () => {} },
  getAttribute: { value: n => (n === 'src' ? NV.url : Element.prototype.getAttribute.call(v, n)) },
  audioTracks: { get: () => undefined },
  textTracks: { get: () => [] },
  getVideoPlaybackQuality: { value: () => ({ droppedVideoFrames: 0, totalVideoFrames: 0 }) },
  requestPictureInPicture: { value: () => Promise.reject(new Error('n/a')) },
  captureStream: { value: undefined },
  mozCaptureStream: { value: undefined }
};
function nvStart(c, url) {
  const muted = v.muted,
    vol = v.volume;
  Object.keys(NVPROPS).forEach(k => Object.defineProperty(v, k, Object.assign({ configurable: true }, NVPROPS[k])));
  NV = {
    on: true,
    live: c.kind === 'live',
    url,
    key: c.key,
    t: 0,
    d: NaN,
    b: 0,
    st: 2,
    pw: true,
    pl: false,
    w: 0,
    h: 0,
    err: null,
    seeking: false,
    meta: false,
    rate: 1,
    vol,
    muted
  };
  document.documentElement.classList.add('nv');
  nvFire('loadstart');
  nvFire('play');
  const src = c.local ? url.replace(/^.*?\/_capacitor_file_/, 'file://') : url;
  return XP()
    .nvOpen({
      url: src,
      ua: uaHdr()['User-Agent'] || '',
      pos: 0,
      subLangs: S.set.subAuto === false || c.kind === 'live' ? '' : subLangs().join(','),
      audLangs: c.kind === 'live' ? '' : audMode() === 'orig' ? 'en,pt' : audMode() === 'dub' ? LANG : '',
      live: c.kind === 'live',
      stab: stabLevel(c),
      aspect: v.style.objectFit || 'contain',
      debug: !!LS.get('ap.nvdebug', false)
    })
    .then(() => {
      if (muted) nvCmd('vol', 0);
    })
    .catch(e => nvError(String((e && e.message) || e)));
}
function nvStop() {
  if (!NV.on) return;
  NV.on = false;
  clearTimeout(nvSeekT);
  Object.keys(NVPROPS).forEach(k => delete v[k]);
  document.documentElement.classList.remove('nv');
  XP()
    .nvClose()
    .catch(() => {});
}
function nvSeeked() {
  clearTimeout(nvSeekT);
  if (!NV.seeking) return;
  NV.seeking = false;
  nvFire('seeked');
  nvFire('timeupdate');
}
function nvError(msg) {
  if (!NV.on) return;
  NV.err = { code: 4, message: msg };
  const c = S.cur;
  if (c) showMsg(t('Could not play this'), whyHtml(c.url, false, msg), true);
}
// state from the engine (about 4 times a second, and on every change)
function nvEvt(d) {
  if (!NV.on || !d) return;
  if (!NV.seeking || d.e === 'seeked') NV.t = d.t;
  NV.b = d.b;
  const dur = NV.live ? Infinity : d.d > 0 ? d.d : NaN;
  if ((d.w && d.w !== NV.w) || (d.h && d.h !== NV.h)) {
    NV.w = d.w;
    NV.h = d.h;
    nvFire('resize');
  }
  if (d.e === 'retry') nvFire('waiting'); // a live stream reconnecting by itself
  if (!NV.meta && ((dur > 0 && !NV.live) || d.st === 3)) {
    NV.meta = true;
    NV.d = dur;
    ['durationchange', 'loadedmetadata', 'loadeddata', 'canplay'].forEach(nvFire);
  } else if (dur > 0 && dur !== NV.d && !NV.live) {
    NV.d = dur;
    nvFire('durationchange');
  }
  if (d.e === 'seeked') nvSeeked();
  if (d.pw !== NV.pw) {
    NV.pw = d.pw;
    nvFire(d.pw ? 'play' : 'pause');
  }
  if (d.st !== NV.st) {
    NV.st = d.st;
    if (d.st === 2) nvFire('waiting');
    if (d.st === 3 && NV.seeking) nvSeeked();
    if (d.st === 4) nvFire('ended');
  }
  if (d.pl !== NV.pl) {
    NV.pl = d.pl;
    if (d.pl) nvFire('playing');
  }
  if (d.e === 'error') nvError(d.err || 'error');
  else if (d.e === 'time' && d.pl) nvFire('timeupdate');
}
if (nvOk()) XP().addListener('nv', nvEvt);
// the engine's audio and subtitle tracks, for the Audio / Subtitles menu
async function nvTracks() {
  try {
    return await XP().nvTracks();
  } catch (e) {
    return { audio: [], text: [] };
  }
}
// online subtitles go to the engine, which shows them under the app's controls
function nvSub(vtt, lang, label) {
  return XP()
    .nvSub({ vtt, lang, label })
    .catch(() => {});
}
// test builds only: lets the automatic test on an Android emulator drive the app
if (LS.get('ap.devhook', false))
  window.__ap = { S, NV: () => NV, v, enterFsFor, play, subsLoad, idbSet, stillNext: x => stillNext(x) };

/* ---------- no sound on the web player ---------- */
function audBox(show) {
  let el = $('#noAud');
  if (!show) {
    if (el) el.hidden = true;
    return;
  }
  if (!el) {
    el = document.createElement('div');
    el.id = 'noAud';
    $('#nextUp').insertAdjacentElement('afterend', el);
  }
  el.innerHTML =
    `<small>${ic('mute')} ${t('No sound in this video')}</small>` +
    `<p>${esc(t('Its sound is in a format this player cannot play (usually Dolby AC3/E-AC3 or DTS). Another player plays it.'))}</p>` +
    `<div class="row"><button class="btn p" id="naOpen">${ic('ext')} ${NATIVE ? t('Open in VLC or another player') : t('Copy the link for VLC')}</button>` +
    `<button class="btn" id="naX">${t('Close')}</button></div>`;
  el.hidden = false;
  $('#naOpen').onclick = () => {
    el.hidden = true;
    openElsewhere();
  };
  $('#naX').onclick = () => (el.hidden = true);
}
function audTick() {
  const c = S.cur;
  if (!c || NV.on || !('webkitAudioDecodedByteCount' in v)) return;
  if (audChk.key !== c.key) {
    audChk = { key: c.key, t0: -1, done: false };
    audBox(false);
  }
  if (audChk.done || v.paused || v.muted || v.readyState < 3) return;
  if (audChk.t0 < 0) {
    audChk.t0 = v.currentTime;
    return;
  }
  // 5 s of picture played: enough for any sound to have been decoded
  if (v.currentTime - audChk.t0 < 5) return;
  audChk.done = true;
  if (v.webkitAudioDecodedByteCount === 0 && v.webkitVideoDecodedByteCount > 0) audBox(true);
}
v.addEventListener('timeupdate', audTick);
v.addEventListener('emptied', () => audBox(false));

// ===== src/33-still-watching.js =====
/* ---------- "Are you still watching?" ----------
   Episodes play one after another by themselves. After 3 in a row with nobody touching the remote, keyboard or screen
   (or 90 minutes without a touch), the next one does not start: the app asks first, like Netflix. With no answer in
   10 minutes it leaves the player, so a series does not play all night (battery, data, and where you were). */
let stillT = Date.now(),
  stillN = 0,
  stillOff = 0;
const STILL_EPS = 3,
  STILL_IDLE = 90 * 60e3,
  STILL_WAIT = 10 * 60e3;
Object.assign(PT, {
  'Are you still watching?': 'Ainda estás a ver?',
  'Continue watching': 'Continuar a ver',
  'Stop watching': 'Sair',
  'Next: ': 'A seguir: '
});
['keydown', 'pointerdown', 'touchstart', 'wheel'].forEach(n =>
  document.addEventListener(
    n,
    () => {
      stillT = Date.now();
      stillN = 0;
    },
    { capture: true, passive: true }
  )
);
// called when an episode ended and the next one is about to start by itself
function stillNext(nx) {
  stillN++;
  if (stillN < STILL_EPS && Date.now() - stillT < STILL_IDLE) {
    enterFsFor(nx);
    return;
  }
  stillAsk(nx);
}
function stillAsk(nx) {
  let el = $('#still');
  if (!el) {
    el = document.createElement('div');
    el.id = 'still';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-labelledby', 'stillH');
    screenEl.appendChild(el);
  }
  el.innerHTML =
    `<h2 id="stillH">${t('Are you still watching?')}</h2><p>${esc(t('Next: ') + nx.name)}</p>` +
    `<div class="row"><button class="btn p" id="stillGo">${ic('play')} ${t('Continue watching')}</button>` +
    `<button class="btn" id="stillX">${t('Stop watching')}</button></div>`;
  el.hidden = false;
  screenEl.classList.add('asking');
  const done = () => {
    el.hidden = true;
    screenEl.classList.remove('asking');
    clearTimeout(stillOff);
  };
  $('#stillGo').onclick = () => {
    done();
    stillT = Date.now();
    stillN = 0;
    enterFsFor(nx);
  };
  $('#stillX').onclick = () => {
    done();
    if (fsOn)
      back(true); // leave the player (not just hide its controls)
    else stopPlayback();
  };
  $('#stillGo').focus({ preventScroll: true });
  clearTimeout(stillOff);
  stillOff = setTimeout(() => {
    if (!el.hidden) $('#stillX').click();
  }, STILL_WAIT);
}
const stillOpen = () => {
  const el = $('#still');
  return !!el && !el.hidden;
};
// leaving the player some other way closes the question
v.addEventListener('loadstart', () => {
  if (stillOpen()) {
    $('#still').hidden = true;
    screenEl.classList.remove('asking');
    clearTimeout(stillOff);
  }
});

// ===== src/34-plano.js =====
/* ---------- subscription: 24 hours free, then 1 € a month ----------
   Who paid is known by the Google account (the same sign-in that syncs playlists). The app asks the AW server
   (playerEstado, a Firebase function on aw-sites) with the account's token; payment is on a Stripe link tied to that
   account, so it works on every device where the same account is signed in (phone, TV, PC).
   Free for 24 hours from the first time the app opened on this device. Without internet, the last answer counts for
   up to 7 days. The owner and family are free (list on the server). */
const PLANO_API = 'https://europe-west1-aw-sites-e31c3.cloudfunctions.net/';
const PLANO_TESTE = 24 * 3600e3;
const planoIni = LS.get('ap.first', 0) || (LS.set('ap.first', Date.now()), Date.now());
let PLANO = LS.get('ap.plano', null), // { estado: 'gratis'|'pago'|'teste'|'pagar', ate, fimTeste, link, t }
  planoBusy = null;
Object.assign(PT, {
  'Your free day is over': 'O teu dia grátis acabou',
  'Sign in to start watching': 'Entra para começares a ver',
  'Sign in with your Google account to start your 24 free hours. Your playlists, favourites and subscription stay in the account, on every device.':
    'Entra com o Google ou com email para começares as tuas 24 horas grátis. As tuas listas, favoritos e subscrição ficam na conta, em todos os aparelhos.',
  'AWplayer costs 1 € a month. You can cancel whenever you want.':
    'O AWplayer custa 1 € por mês, ou 10 € por ano (dois meses grátis). Cancelas quando quiseres.',
  '10 € a year': '10 € por ano',
  'Sign in with your Google account to pay, so the subscription works on all your devices.':
    'Entra com a tua conta Google para pagares. Assim a subscrição funciona em todos os teus aparelhos.',
  'Pay 1 € a month': 'Pagar 1 € por mês',
  'I have paid': 'Já paguei',
  'Checking…': 'A confirmar…',
  'Payment not found yet. If you just paid, wait a minute and try again.':
    'Ainda não encontrei o pagamento. Se acabaste de pagar, espera um minuto e tenta outra vez.',
  'Thank you! Enjoy.': 'Obrigado! Bom proveito.',
  'Pay on your phone: open AWplayer there with the same Google account and tap “Pay 1 € a month”. Then tap “I have paid” here.':
    'Paga no telemóvel: abre lá o AWplayer com a mesma conta Google e carrega em “Pagar 1 € por mês”. Depois carrega aqui em “Já paguei”.',
  Subscription: 'Subscrição',
  'Free account': 'Conta grátis',
  'Active until': 'Ativa até',
  'Ends on': 'Termina a',
  'Free until': 'Grátis até',
  'Manage subscription': 'Gerir subscrição',
  'Free time left': 'Tempo grátis que falta',
  'Could not check the subscription': 'Não deu para confirmar a subscrição'
});
const planoFmt = ms =>
  new Date(ms).toLocaleString(LANG === 'pt' ? 'pt-PT' : undefined, {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit'
  });
/* The server signs its answer (ECDSA P-256) for this account and this device, valid until "x" (at most 3 days ahead,
   or the end of the free day). Only a signed answer unlocks the app: editing what is saved on the device does nothing. */
const PLANO_KEY = {
  kty: 'EC',
  crv: 'P-256',
  x: 'AEtPOwcg3a3u9zpnVB2kdU61vBXrbn-D7L7xlpTpXPA',
  y: 'TySk6YCt5kn0jNtm9F25FglDds32SM6roEydzGEVRCo'
};
let planoKeyP = null,
  PLANO_V = null; // the verified answer: { u: account, d: device, e: state, x: valid until }
const b64uDec = s => {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(s + '='.repeat((4 - (s.length % 4)) % 4)), c => c.charCodeAt(0));
};
async function planoVerify(tok) {
  try {
    if (!tok || !(window.crypto && crypto.subtle)) return null;
    const [c, s] = String(tok).split('.');
    planoKeyP =
      planoKeyP || crypto.subtle.importKey('jwk', PLANO_KEY, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      await planoKeyP,
      b64uDec(s),
      new TextEncoder().encode(c)
    );
    return ok ? JSON.parse(new TextDecoder().decode(b64uDec(c))) : null;
  } catch (e) {
    return null;
  }
}
// can watch now? (a Google account is needed: the free day and the subscription belong to the account)
function planoOk() {
  if (window.AP_TEST) return true; // automatic emulator test build only (set by native-player-test.yml)
  const v = PLANO_V;
  return !!(
    C.user &&
    v &&
    v.u === C.user.uid &&
    v.d === C.dev &&
    v.x > Date.now() &&
    ['gratis', 'pago', 'teste'].includes(v.e)
  );
}
// before playing: wait for the saved sign-in to come back, ask the server if needed
async function planoPode() {
  if (planoOk()) return true;
  if (!C.user && LS.get('ap.cloudUid', ''))
    for (let i = 0; i < 30 && !C.user; i++) await new Promise(r => setTimeout(r, 200));
  if (!C.user) return false;
  if (!PLANO_V && PLANO) PLANO_V = await planoVerify(PLANO.token);
  if (planoOk()) return true;
  await planoCheck();
  return planoOk();
}
planoVerify(PLANO && PLANO.token).then(v => (PLANO_V = PLANO_V || v));
// how this device appears in the account's list of devices
const planoDevName = () => {
  const ua = navigator.userAgent;
  const what = S.set.tv
    ? 'TV'
    : DESKTOP
      ? 'PC'
      : NATIVE
        ? /tablet|SM-T|Tab/i.test(ua)
          ? 'Tablet'
          : 'Telemóvel'
        : 'Navegador';
  const model =
    (/;\s*([^;)]+?)\s+Build\//.exec(ua) || [])[1] || (/Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'Mac' : '');
  return (what + (model ? ' · ' + model : '')).slice(0, 40);
};
async function planoCall(fn, extra) {
  const tok = await C.user.getIdToken();
  const q = new URLSearchParams(Object.assign({ inicio: planoIni, dev: C.dev, nome: planoDevName() }, extra || {}));
  const r = await fetch(PLANO_API + fn + '?' + q, { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.erro || 'HTTP ' + r.status);
  return j;
}
function planoCheck(pago) {
  if (!C.user || !navigator.onLine) return Promise.resolve(PLANO);
  if (planoBusy && !pago) return planoBusy;
  planoBusy = planoCall('playerEstado', pago ? { pago: 1 } : null)
    .then(async j => {
      PLANO = Object.assign(j, { t: Date.now(), uid: C.user.uid });
      LS.set('ap.plano', PLANO);
      PLANO_V = await planoVerify(j.token);
      if (!planoOk() && S.cur && !v.paused) {
        stopPlayback();
        planoShow();
      }
      return PLANO;
    })
    .catch(e => {
      console.warn('plano', e);
      return PLANO;
    })
    .finally(() => (planoBusy = null));
  return planoBusy;
}
// the screen shown when the free day is over
function planoShow() {
  const u = C.user,
    tv = !!S.set.tv;
  if (u && PLANO && PLANO.estado === 'limite') return planoDevices();
  openDlg(
    `${
      u
        ? `<h2>${ic('play')} ${t('Your free day is over')}</h2><p>${t('AWplayer costs 1 € a month. You can cancel whenever you want.')}</p>
    ${tv ? `<p class="mut">${t('Pay on your phone: open AWplayer there with the same Google account and tap “Pay 1 € a month”. Then tap “I have paid” here.')}</p>` : ''}`
        : `<h2>${ic('user')} ${t('Sign in to start watching')}</h2><p>${t('Sign in with your Google account to start your 24 free hours. Your playlists, favourites and subscription stay in the account, on every device.')}</p>
    <p class="mut">${t('AWplayer costs 1 € a month. You can cancel whenever you want.')}</p>`
    }
    <p class="mut" id="plSt" aria-live="polite">${u ? t('Signed in as') + ' <b>' + esc(u.email || '') + '</b>' : ''}</p>
    <div class="row" style="flex-wrap:wrap">${
      u
        ? `<button class="btn" id="plDone">${t('I have paid')}</button>${tv ? '' : `<button class="btn" id="plPayY">${t('10 € a year')}</button><button class="btn p" id="plPay">${t('Pay 1 € a month')}</button>`}`
        : `<button class="btn p" id="plIn">${ic('user')} ${t('Sign in with Google')}</button><button class="btn" id="plMail">${ic('user')} ${t('Sign in with email')}</button><button class="btn" id="plCode">${ic('tv')} ${t('Sign in with a code (TV)')}</button><button class="btn" id="plX">${t('Close')}</button>`
    }</div>`
  );
  if (!u) {
    // boxes and TVs often have no Google account: sign in with a code from the phone instead
    $('#plCode').onclick = () => pairDialog();
    $('#plMail').onclick = () => emailDialog();
    $('#plX').onclick = () => dlg.close();
    $('#plIn').onclick = async () => {
      await signInFlow();
      if (C.user) {
        await planoCheck();
        if (planoOk()) {
          if (dlg.open) dlg.close();
          toast(t('Thank you! Enjoy.'));
        } else planoShow();
      }
    };
    return;
  }
  [
    ['#plPay', 'link'],
    ['#plPayY', 'linkAno']
  ].forEach(([sel, k]) => {
    const b = $(sel);
    if (b)
      b.onclick = async () => {
        let l = PLANO && PLANO[k];
        if (!l) l = ((await planoCheck()) || {})[k];
        if (l) openExternal(l);
      };
  });
  $('#plDone').onclick = async () => {
    const st = $('#plSt');
    st.textContent = t('Checking…');
    await planoCheck(true);
    if (planoOk()) {
      dlg.close();
      toast(t('Thank you! Enjoy.'));
    } else st.textContent = t('Payment not found yet. If you just paid, wait a minute and try again.');
  };
}
// too many devices on this account: remove one to make room for this one
function planoDevices() {
  const p = PLANO || {},
    list = p.aparelhos || [];
  openDlg(
    `<h2>${ic('tv')} ${t('This account is on too many devices')}</h2>
    <p>${t('Each account can be used on up to')} ${p.max || 3} ${t('devices. To use it here, remove one you no longer use.')}</p>
    <div class="srcs">${list
      .map(
        x =>
          `<div class="srow"><span class="sic">${ic(/TV/.test(x.nome) ? 'tv' : 'user')}</span><div><b>${esc(x.nome)}</b><small>${t('Last used')} ${planoFmt(x.visto)}</small></div><button class="btn" data-pldev="${esc(x.id)}">${t('Remove')}</button></div>`
      )
      .join('')}</div>
    <p class="mut" id="plSt" aria-live="polite"></p>
    <div class="row"><button class="btn" id="dx">${t('Close')}</button></div>`
  );
  $('#dx').onclick = () => dlg.close();
  $$('[data-pldev]', dlg).forEach(
    b =>
      (b.onclick = async () => {
        $('#plSt').textContent = t('Checking…');
        try {
          await planoCall('playerTirar', { id: b.dataset.pldev });
          await planoCheck(true);
          if (planoOk()) {
            dlg.close();
            toast(t('Thank you! Enjoy.'));
          } else planoShow();
        } catch (e) {
          $('#plSt').textContent = e.message;
        }
      })
  );
}
/* no more than 2 devices watching at the same time: while something plays, the device says so every minute */
let planoVerT = 0;
async function planoVer(parar) {
  if (!C.user || !navigator.onLine || (PLANO && PLANO.estado === 'gratis')) return;
  try {
    const j = await planoCall('playerVer', parar ? { parar: 1 } : null);
    if (j && j.ok === false && S.cur) {
      stopPlayback();
      openDlg(
        `<h2>${ic('tv')} ${t('Already watching on')} ${j.max || 2} ${t('devices')}</h2><p>${t('This account is playing on')} ${esc((j.nomes || []).join(', '))}. ${t('Stop one of them to watch here.')}</p><div class="row"><button class="btn p" id="dx">${t('Close')}</button></div>`
      );
      $('#dx').onclick = () => dlg.close();
    }
  } catch (e) {}
}
v.addEventListener('playing', () => {
  if (planoVerT) return;
  planoVer();
  planoVerT = setInterval(() => {
    if (!S.cur || v.paused) {
      clearInterval(planoVerT);
      planoVerT = 0;
      return;
    }
    planoVer();
  }, 60e3);
});
v.addEventListener('emptied', () => {
  if (!planoVerT) return;
  clearInterval(planoVerT);
  planoVerT = 0;
  planoVer(true);
});
Object.assign(PT, {
  'This account is on too many devices': 'Esta conta já está em demasiados aparelhos',
  'Each account can be used on up to': 'Cada conta pode ser usada em até',
  'devices. To use it here, remove one you no longer use.': 'aparelhos. Para a usares aqui, tira um que já não uses.',
  'Last used': 'Usado pela última vez a',
  Remove: 'Tirar',
  'Already watching on': 'Já está a ver em',
  devices: 'aparelhos',
  'This account is playing on': 'Esta conta está a dar em',
  'Stop one of them to watch here.': 'Para um deles para veres aqui.'
});
// a line about the subscription in Settings → Google account
function planoLinha() {
  const p = PLANO,
    now = Date.now();
  if (!C.user || !p)
    return `<p class="mut">${t('Sign in with your Google account to start your 24 free hours. Your playlists, favourites and subscription stay in the account, on every device.')}</p>`;
  const txt =
    p.estado === 'gratis'
      ? t('Free account')
      : p.estado === 'pago'
        ? (p.cancelada ? t('Ends on') : t('Active until')) + ' ' + planoFmt(p.ate)
        : p.estado === 'teste'
          ? t('Free until') + ' ' + planoFmt(p.fimTeste)
          : t('Your free day is over');
  return `<p><b>${t('Subscription')}:</b> ${esc(txt)}</p><div class="row" style="justify-content:flex-start;flex-wrap:wrap">${
    p.estado === 'pago' ? `<button class="btn" id="plMan">${t('Manage subscription')}</button>` : ''
  }${p.estado === 'teste' || p.estado === 'pagar' ? `<button class="btn" id="plPay2">${t('Pay 1 € a month')}</button>` : ''}</div>`;
}
function planoBind() {
  const m = $('#plMan'),
    p = $('#plPay2');
  if (m)
    m.onclick = async () => {
      try {
        const j = await planoCall('playerGerir');
        if (j.url) openExternal(j.url);
      } catch (e) {
        toast(t('Could not check the subscription') + ': ' + e.message);
      }
    };
  if (p) p.onclick = () => PLANO && PLANO.link && openExternal(PLANO.link);
}
// check on start (after the account signs in), when the app comes back, and every hour
setTimeout(() => {
  if (!LS.get('ap.cloudUid', '') && !planoOk()) planoShow();
}, 4000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) planoCheck();
  onlineSignal(document.hidden);
});
// "online now" in the AW panel: a short signal every 2 minutes while the app is on screen. Nothing about what is playing.
function onlineSignal(leave) {
  if (!C.user || !navigator.onLine || window.AP_TEST) return;
  planoCall('appSinal', Object.assign({ app: 'player' }, leave ? { sair: 1 } : {})).catch(() => {});
}
setTimeout(() => document.hidden || onlineSignal(), 8000);
setInterval(() => document.hidden || onlineSignal(), 120e3);
setInterval(() => planoCheck(), 3600e3);

// ===== src/35-offline.js =====
/* ---------- offline: whole seasons or series, with the subtitles you choose ----------
   Episodes can be downloaded one by one (the icon next to each episode) or a season / the whole series at once. The
   Android app downloads two at a time and the rest wait their turn, even with the app closed (DlService).
   Subtitles: the ones inside the video file come with it; online ones (OpenSubtitles) are saved for the languages you
   pick, so they work without internet too. OpenSubtitles has a daily limit (5, or 20 with an account): what does not
   fit today is fetched the next days by itself. Without internet the app opens straight on Downloads. */
Object.assign(PT, {
  'Download episode': 'Descarregar episódio',
  'Download for offline': 'Descarregar para ver sem internet',
  'This season': 'Esta temporada',
  'Whole series': 'Série completa',
  'Episodes to download': 'Episódios a descarregar',
  All: 'Todos',
  None: 'Nenhum',
  episodes: 'episódios',
  'Subtitles to save': 'Legendas a guardar',
  'Subtitles inside the video always come with it. Online subtitles are saved for these languages:':
    'As legendas que já vêm no vídeo descarregam sempre com ele. As legendas online ficam guardadas nestas línguas:',
  'No online subtitles': 'Sem legendas online',
  'Already downloaded': 'Já descarregados',
  Waiting: 'Em espera',
  'downloads added. Follow them in AWFLIX → Downloads.':
    'transferências adicionadas. Acompanha em AWFLIX → Descarregados.',
  'Online subtitles limit for today reached. The rest will be fetched tomorrow.':
    'Chegaste ao limite de legendas online de hoje. As que faltam vêm amanhã, sozinhas.',
  'No internet. Here is what you downloaded.': 'Sem internet. Aqui está o que descarregaste.',
  Films: 'Filmes'
});
const DLQ_KEY = 'ap.dlsubq';
// the small download button next to an episode (✓ when it is on the device, ⋯ while it downloads or waits)
function dlEpBtn(ep, n) {
  const d = DLS[ep.key],
    st = d && d.state;
  const icon = st === 'ok' ? ic('check') : st === 'run' || st === 'queue' ? '⋯' : ic('dl');
  return `<button class="nfdlb${st === 'ok' ? ' ok' : ''}" data-dle="${n}" aria-label="${esc(t('Download episode') + ' ' + ep.name)}">${icon}</button>`;
}
// ask which episodes and which subtitles to save, then download
function dlAsk(eps, title) {
  const pick = new Set(subLangs()),
    todo = eps.filter(
      e => !(DLS[e.key] && (DLS[e.key].state === 'ok' || DLS[e.key].state === 'run' || DLS[e.key].state === 'queue'))
    ),
    done = eps.length - todo.length;
  const chosen = new Set(todo.map(e => e.key)),
    multi = todo.length > 1,
    epLabel = e => esc((e.n != null ? e.n + 1 + '. ' : '') + (e.name || ''));
  const draw = () => {
    openDlg(
      `<h2>${ic('dl')} ${t('Download for offline')}</h2><p><b>${esc(title)}</b><br><small class="mut">${multi ? chosen.size + '/' + todo.length : todo.length} ${t('episodes')}${done ? ' · ' + done + ' ' + t('Already downloaded').toLowerCase() : ''}</small></p>
      ${
        multi
          ? `<label>${t('Episodes to download')}</label>
      <div class="row" style="justify-content:flex-start;gap:.5rem;margin:.1rem 0 .4rem"><button class="btn" id="dlAll">${t('All')}</button><button class="btn" id="dlNone">${t('None')}</button></div>
      <div class="chips" id="dlEps">${todo.map(e => `<button class="chip${chosen.has(e.key) ? ' on' : ''}" data-dlep="${esc(e.key)}" aria-pressed="${chosen.has(e.key)}">${epLabel(e)}</button>`).join('')}</div>`
          : ''
      }
      <label>${t('Subtitles to save')}</label><p class="mut"><small>${t('Subtitles inside the video always come with it. Online subtitles are saved for these languages:')}</small></p>
      <div class="chips" id="dlLangs">${SUBL.map(([k, n]) => `<button class="chip${pick.has(k) ? ' on' : ''}" data-dll="${k}" aria-pressed="${pick.has(k)}">${esc(n)}</button>`).join('')}</div>
      <div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="dlGo" ${chosen.size ? '' : 'disabled'}>${ic('dl')} ${t('Download')}</button></div>`
    );
    $('#dx').onclick = () => dlg.close();
    const aa = $('#dlAll');
    if (aa)
      aa.onclick = () => {
        todo.forEach(e => chosen.add(e.key));
        draw();
      };
    const an = $('#dlNone');
    if (an)
      an.onclick = () => {
        chosen.clear();
        draw();
      };
    $$('[data-dlep]', dlg).forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.dlep;
          chosen.has(k) ? chosen.delete(k) : chosen.add(k);
          draw();
          const nb = $(`[data-dlep="${k}"]`, dlg);
          if (nb) nb.focus();
        })
    );
    $$('[data-dll]', dlg).forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.dll;
          pick.has(k) ? pick.delete(k) : pick.add(k);
          draw();
          const nb = $(`[data-dll="${k}"]`, dlg);
          if (nb) nb.focus();
        })
    );
    $('#dlGo').onclick = async () => {
      dlg.close();
      const sel = todo.filter(e => chosen.has(e.key));
      if (!sel.length) return;
      const langs = [...pick].slice(0, 3);
      for (const e of sel) await dlStart(e, true);
      if (sel.length > 1 || eps.length > 1)
        toast(sel.length + ' ' + t('downloads added. Follow them in AWFLIX → Downloads.'));
      else toast(t('Download started. Follow it in AWFLIX → Downloads.'));
      if (langs.length && OSK()) {
        const q = LS.get(DLQ_KEY, []);
        sel.forEach(e =>
          q.push({ ep: { key: e.key, name: e.name, ser: e.ser, sn: e.sn, n: e.n, kind: 'vod', url: e.url }, langs })
        );
        LS.set(DLQ_KEY, q);
        dlSubsRun();
      }
      if (S.view === 'flix' && S.detail) renderFxDetail(S.detail);
    };
  };
  draw();
}
// the season shown, or every season
function dlSeriesAsk(c, sn) {
  const seasons = Object.keys(S.deps || {});
  const all = () => seasons.flatMap(s => (S.deps[s] || []).map((e, n) => epObj(c, s, e, n)));
  const one = () => (S.deps[sn] || []).map((e, n) => epObj(c, sn, e, n));
  if (seasons.length <= 1) return dlAsk(one(), c.name);
  openDlg(
    `<h2>${ic('dl')} ${t('Download for offline')}</h2><p><b>${esc(c.name)}</b></p>
    <div class="row" style="flex-wrap:wrap;justify-content:flex-start"><button class="btn" id="dlS1">${t('This season')} (${t('Season')} ${esc(sn)}, ${one().length} ${t('episodes')})</button><button class="btn p" id="dlSA">${t('Whole series')} (${all().length} ${t('episodes')})</button></div>
    <div class="row"><button class="btn" id="dx">${t('Cancel')}</button></div>`
  );
  $('#dx').onclick = () => dlg.close();
  $('#dlS1').onclick = () => dlAsk(one(), c.name + ' · ' + t('Season') + ' ' + sn);
  $('#dlSA').onclick = () => dlAsk(all(), c.name);
}
// online subtitles for downloaded episodes: one at a time, kept on the device (IndexedDB) for offline viewing
let dlSubsBusy = false;
async function dlSubsRun() {
  if (dlSubsBusy || !navigator.onLine || !OSK()) return;
  dlSubsBusy = true;
  try {
    let q = LS.get(DLQ_KEY, []);
    while (q.length) {
      const it = q[0],
        have = (await idbGet('dlsub:' + it.ep.key)) || [];
      const want = it.langs.filter(l => !have.some(h => h.lang === l));
      if (want.length) {
        const list = await subsSearch(it.ep);
        for (const l of want) {
          const r = list.find(x => x.lang === l);
          if (!r) continue;
          await subsVtt(r); // downloads and keeps the file (counts towards the daily limit)
          have.push({ id: r.id, lang: r.lang, rel: r.rel });
          await idbSet('dlsub:' + it.ep.key, have);
          await new Promise(res => setTimeout(res, 1200));
        }
      }
      q = LS.get(DLQ_KEY, []).filter(x => x.ep.key !== it.ep.key);
      LS.set(DLQ_KEY, q);
    }
  } catch (e) {
    if (e && (e.status === 406 || /limit|quota/i.test(e.message || '')))
      toast(t('Online subtitles limit for today reached. The rest will be fetched tomorrow.'));
  } finally {
    dlSubsBusy = false;
  }
}
// a downloaded episode or film: its saved subtitles, without internet
async function dlSubsApply(c) {
  const list = (await idbGet('dlsub:' + c.key)) || [];
  if (!list.length || S.cur !== c) return;
  S.subList = { k: c.key, list };
  try {
    if (await subsLoad(list[0], c)) toast(t('Subtitles') + ': ' + langName(list[0].lang));
  } catch (e) {}
}
// is there really internet? (on Android "online" is true whenever Wi-Fi is on, even with no internet behind it)
async function netCheck() {
  if (!navigator.onLine) return false;
  const ac = new AbortController(),
    tm = setTimeout(() => ac.abort(), 3500);
  try {
    await fetch('https://www.gstatic.com/generate_204', { mode: 'no-cors', cache: 'no-store', signal: ac.signal });
    return true;
  } catch (e) {
    return false;
  } finally {
    clearTimeout(tm);
  }
}
// no internet: straight to Downloads (returns true when it went there)
async function dlOffline(known) {
  if (!dlNative() || (S.cur && S.cur.local)) return false;
  if (!known && (await netCheck())) return false;
  await dlSync();
  if (!Object.values(DLS).some(d => d.state === 'ok')) return false;
  S.offShown = true;
  PGATE.ok = true; // offline: straight to the downloads
  S.flixTab = 'dl';
  go('flix');
  toast(t('No internet. Here is what you downloaded.'));
  return true;
}
window.addEventListener('offline', () => setTimeout(dlOffline, 1500));
window.addEventListener('online', () => setTimeout(dlSubsRun, 5000));
setTimeout(async () => {
  await dlSync();
  if (!S.offShown) await dlOffline();
  dlSubsRun();
}, 2500);

// ===== src/36-suporte.js =====
/* ---------- report a problem: goes straight to the AWplayer support list (AW panel) and to João on Telegram ----------
   Sends what the person wrote plus a short diagnosis of the app. Never the playlist links or logins. */
Object.assign(PT, {
  'Report a problem': 'Reportar um problema',
  'What happened? Tell us what you were doing and what went wrong.':
    'O que aconteceu? Diz o que estavas a fazer e o que correu mal.',
  'How can we reply? (optional)': 'Como te respondemos? (opcional)',
  'Email or phone': 'Email ou telemóvel',
  'Sent with it: app version, device, the screen you were on and the last error. Never your playlist links or logins.':
    'Vai junto: versão da app, aparelho, o ecrã onde estavas e o último erro. Nunca os links nem os logins das tuas listas.',
  Send: 'Enviar',
  'Sending…': 'A enviar…',
  'Thank you! We will look into it.': 'Obrigado! Vamos ver o que se passa.',
  'Could not send. Check the internet and try again.': 'Não deu para enviar. Confirma a internet e tenta outra vez.',
  'Write a little more about the problem.': 'Escreve um pouco mais sobre o problema.'
});
function bugDiag() {
  const c = S.cur,
    src = typeof curSrc === 'function' ? curSrc() : null;
  return {
    app:
      'AWplayer build ' +
      (BUILD || 'web') +
      (NATIVE ? ' · Android' : DESKTOP ? ' · Windows' : ' · web') +
      (S.set.tv ? ' · TV' : ''),
    aparelho: planoDevName(),
    navegador: navigator.userAgent.slice(0, 160),
    ecra: (S.view || '') + (fsOn ? ' · ecrã inteiro' : ''),
    lista: src ? (src.type === 'xtream' ? 'Xtream' : 'M3U') : 'nenhuma',
    a_ver: c ? `${c.kind || ''}: ${String(c.name || '').slice(0, 80)}${c.local ? ' (descarregado)' : ''}` : '',
    motor: typeof NV !== 'undefined' && NV.on ? 'nativo (ExoPlayer)' : 'web',
    erro: S.lastErr || '',
    rede: navigator.onLine ? 'online' : 'sem internet',
    subscricao: PLANO ? PLANO.estado || '' : ''
  };
}
function bugDialog() {
  const d = bugDiag();
  openDlg(
    `<h2>${ic('info')} ${t('Report a problem')}</h2>
    <label for="bgTx">${t('What happened? Tell us what you were doing and what went wrong.')}</label>
    <textarea id="bgTx" rows="5" maxlength="3000" style="width:100%"></textarea>
    <label for="bgCt">${t('How can we reply? (optional)')}</label>
    <input id="bgCt" maxlength="120" placeholder="${t('Email or phone')}" value="${esc((C.user && C.user.email) || '')}">
    <p class="mut"><small>${t('Sent with it: app version, device, the screen you were on and the last error. Never your playlist links or logins.')}</small></p>
    <p class="mut" id="bgSt" aria-live="polite">${d.erro ? '<small>' + esc(d.erro) + '</small>' : ''}</p>
    <div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="bgGo">${t('Send')}</button></div>`
  );
  $('#dx').onclick = () => dlg.close();
  $('#bgTx').focus();
  $('#bgGo').onclick = async () => {
    const tx = $('#bgTx').value.trim(),
      st = $('#bgSt');
    if (tx.length < 5) {
      st.textContent = t('Write a little more about the problem.');
      return;
    }
    $('#bgGo').disabled = true;
    st.textContent = t('Sending…');
    try {
      const h = { 'Content-Type': 'application/json' };
      if (C.user) h.Authorization = 'Bearer ' + (await C.user.getIdToken());
      const r = await fetch(PLANO_API + 'playerSuporte', {
        method: 'POST',
        headers: h,
        body: JSON.stringify({ texto: tx, contacto: $('#bgCt').value.trim(), dev: C.dev, diag: d })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erro || 'HTTP ' + r.status);
      dlg.close();
      toast(t('Thank you! We will look into it.'));
    } catch (e) {
      $('#bgGo').disabled = false;
      st.textContent =
        (e && e.message && !/fetch|network/i.test(e.message) ? e.message + ' · ' : '') +
        t('Could not send. Check the internet and try again.');
    }
  };
}

// ===== src/37-reelpick.js =====
/* ---------- abrir um filme ou uma série vindos do ReelPick ----------
   O ReelPick abre  player.awdigital.pt/?ver=movie|tv&t=Título&o=Título original&y=Ano
   e o AWplayer procura esse título nas listas da própria pessoa (só filmes e séries, nunca canais).
   Encontrado sem dúvidas → abre a página do título no AWflix; com dúvidas → abre a pesquisa já escrita.
   Não há listas incluídas: se a pessoa não tiver nenhuma, é só avisada. */
Object.assign(PT, {
  'Looking for it in your playlists…': 'A procurar nas tuas listas…',
  'Add a playlist first to watch titles chosen in ReelPick.':
    'Adiciona primeiro uma lista para veres os títulos escolhidos no ReelPick.',
  'Not found in your playlists': 'Não encontrado nas tuas listas'
});
function rpAnoDe(c) {
  return (/\b(19|20)\d\d\b/.exec(c.name) || [])[0] || '';
}
function rpAbrir(ped) {
  const semAno = s =>
    s
      .replace(/\b(19|20)\d\d\b/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  const alvos = [ped.t, ped.o].filter(Boolean).map(x => semAno(skey(x)));
  let cand = [];
  for (const q of [ped.t, ped.o]) {
    if (!q) continue;
    cand = searchItems(q, [ped.kind]);
    if (cand.length) break;
  }
  // títulos exatamente iguais (sem qualidade, ano ou prefixo de país) valem mais que parecidos
  const exatos = cand.filter(c => alvos.includes(semAno(searchKey(c).s)));
  let pool = exatos;
  if (ped.y && pool.length) {
    const ano = pool.filter(c => {
      const a = rpAnoDe(c);
      return !a || Math.abs(+a - +ped.y) <= 1;
    });
    pool = ano.length ? ano : ped.y && pool.every(c => rpAnoDe(c)) ? [] : pool;
  }
  // várias versões do mesmo título (4K, HD, PT…) contam como uma: abre-se a primeira
  if (pool.length && new Set(pool.map(c => semAno(searchKey(c).s))).size === 1) {
    S.fx = true;
    document.body.classList.add('fx');
    openDetail(pool[0]);
    return;
  }
  openSearch('flix');
  $('#q').value = ped.t || ped.o;
  S.q = ped.t || ped.o;
  S.shown = 250;
  renderSearch();
  if (!cand.length) toast(t('Not found in your playlists') + ': ' + (ped.t || ped.o));
}
{
  const p = new URLSearchParams(location.search),
    ver = p.get('ver');
  if (ver === 'movie' || ver === 'tv') {
    const ped = {
      kind: ver === 'tv' ? 'series' : 'vod',
      t: (p.get('t') || '').trim().slice(0, 150),
      o: (p.get('o') || '').trim().slice(0, 150),
      y: /^(19|20)\d\d$/.test(p.get('y') || '') ? p.get('y') : ''
    };
    // tira o pedido do endereço, para não se repetir ao recarregar
    history.replaceState(history.state, '', location.pathname + location.hash);
    if (ped.t || ped.o) {
      const t0 = Date.now();
      let avisou = false;
      const tentar = () => {
        if (!S.sources.length) {
          // à espera do início de sessão (as listas podem vir da conta Google)
          if (Date.now() - t0 < 15000) return setTimeout(tentar, 700);
          toast(t('Add a playlist first to watch titles chosen in ReelPick.'));
          return;
        }
        if (!S.vis || !S.vis.some(c => c.kind === ped.kind)) {
          if (!avisou) {
            toast(t('Looking for it in your playlists…'));
            avisou = true;
          }
          if (Date.now() - t0 < 90000) return setTimeout(tentar, 700);
        }
        imdbLoad();
        rpAbrir(ped);
      };
      setTimeout(tentar, 600);
    }
  }
}

// ===== src/38-trending.js =====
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

// ===== src/39-flix-look.js =====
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

// ===== src/40-audio.js =====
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
})();
