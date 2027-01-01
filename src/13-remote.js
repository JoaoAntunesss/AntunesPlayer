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
