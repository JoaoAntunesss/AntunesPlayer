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
