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
function editSourceDialog(id) {
  const s = S.sources.find(x => x.id === id);
  if (!s) return;
  openDlg(
    `<h2>${ic('edit')} ${t('Edit playlist')}</h2><label>${t('Name')}</label><input id="eN" value="${esc(s.name)}"><label>${t('TV guide link (XMLTV, optional)')}</label><input id="eE" type="url" value="${esc(s.epg || '')}"><label>${t('User-Agent (optional, some providers need it)')}</label><input id="eU" value="${esc(s.ua || '')}" placeholder="VLC/3.0.20 LibVLC/3.0.20" autocomplete="off"><div class="row"><button class="btn" id="dx">${t('Cancel')}</button><button class="btn p" id="eOk">${t('Save')}</button></div>`
  );
  $('#dx').onclick = listsDialog;
  $('#eOk').onclick = () => {
    s.name = $('#eN').value.trim() || s.name;
    s.epg = $('#eE').value.trim();
    s.ua = $('#eU').value.trim();
    LS.set('ap.sources', S.sources);
    toast(t('Saved'));
    listsDialog();
    if (s.id === S.srcId) selectSource(s.id, true);
  };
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
