/* Progress sync: keeps an app's own browser storage in step with a small store on your own PC, so progress follows
   you between devices. This file is the same in every app; the original and its guide live in the store's repo.

   How it works. The app keeps using localStorage as before. This file cuts the listed keys into items (one run, one
   word, one setting), stamps each item when it changes, and combines them with the store's items one by one.
   - Something missing is never taken as a delete. Only forget() deletes, and the app calls it when the person does.
   - Nothing happens until a link with #store=<address> has been opened, and nothing here ever holds the app up. */
(function (root) {
  'use strict';
  const HOST = /^[a-z0-9-]+\.[a-z0-9-]+\.ts\.net(:\d{2,5})?$/;
  const plain = o => !!o && typeof o === 'object' && !Array.isArray(o);
  const canon = v => JSON.stringify(v, (k, x) => plain(x) ? Object.fromEntries(Object.keys(x).sort().map(n => [n, x[n]])) : x);
  const cut = s => { const i = s.indexOf('>'); return [s.slice(0, i), s.slice(i + 1)]; };
  function hash(s) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    return (a >>> 0).toString(36) + (b >>> 0).toString(36);
  }

  // ---------- shapes: how a stored value is cut into items and put back ----------
  // Options: time(v) the moment the item was made; strict: that moment always decides; combine(newer, older, {first, id});
  // known: the fields this version writes, so any other field is carried over; start: a value nobody chose yet.
  const shapes = {
    value: (o = {}) => ({
      split: v => v === undefined ? {} : { '': { v, weak: 'start' in o && canon(v) === canon(o.start) } },
      join: its => its[''] && !its[''].x ? its[''].v : undefined,
      rule: () => o,
    }),
    // { id: entry, ... }. gone(v): the app keeps its own deleted entries. ok(v, id): skip entries this app cannot read.
    map: (o = {}) => ({
      split: v => plain(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, { v: x, ...(o.gone?.(x) ? { x: 1 } : {}) }])) : {},
      join: its => Object.fromEntries(Object.entries(its).filter(([k, i]) => (!i.x || o.gone) && i.v !== undefined && (!o.ok || o.ok(i.v, k))).map(([k, i]) => [k, i.v])),
      rule: () => o,
    }),
    // [entry, ...]. id(v) names an entry, cap is the app's own size limit (the store keeps the rest).
    list: o => ({
      split: v => Array.isArray(v) ? Object.fromEntries(v.filter(x => x != null && o.id(x) != null).map(x => [String(o.id(x)), { v: x }])) : {},
      join: its => { const a = Object.values(its).filter(i => !i.x && i.v !== undefined && (!o.ok || o.ok(i.v))).map(i => i.v); if (o.time) a.sort((x, y) => o.time(x) - o.time(y)); return o.cap ? a.slice(-o.cap) : a; },
      rule: () => o,
    }),
    // { field: shape }. Fields in `local` stay on the device; fields nobody listed are carried along as they are.
    object: (fields, o = {}) => {
      const other = shapes.value(), of = f => Object.hasOwn(fields, f) ? fields[f] : other;
      return {
        split(v) { const out = {}; if (plain(v)) for (const [f, x] of Object.entries(v)) if (!o.local?.includes(f)) for (const [k, i] of Object.entries(of(f).split(x))) out[f + '>' + k] = i; return out; },
        join(its, now) {
          if (!Object.keys(its).length) return undefined;
          const by = {}; for (const id in its) { const [f, k] = cut(id); (by[f] = by[f] || {})[k] = its[id]; }
          const out = { ...o.base }; for (const f of o.local || []) if (plain(now) && f in now) out[f] = now[f];
          for (const f of new Set([...Object.keys(fields), ...Object.keys(by)])) { const v = of(f).join(by[f] || {}, plain(now) ? now[f] : undefined); if (v !== undefined) out[f] = v; }
          return out;
        },
        rule(id) { const [f, k] = cut(id); return of(f).rule(k); },
      };
    },
  };

  // ---------- one app ----------
  function start(spec) {
    const NOTE = 'progress-sync:' + spec.app, POLL = 25e3, TOO_LONG = 10e3;
    let works = true, seen = {}, state = '', why = '', busy = null, again = false, next = 0, fails = 0, frozen = false, lockWait = 0, painted = '';
    const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
    try { localStorage.getItem(NOTE); localStorage.setItem(NOTE + ':try', '1'); localStorage.removeItem(NOTE + ':try'); } catch { works = false; }
    const note = () => { try { const m = JSON.parse(get(NOTE)); return plain(m) ? m : {}; } catch { return {}; } };
    const keepNote = m => { try { localStorage.setItem(NOTE, JSON.stringify(m)); return true; } catch { return false; } };
    const on = (m = note()) => works && !!m.host && !m.off;
    const shapeOf = id => { const [key, sub] = cut(id); return spec.keys[key] ? [key, sub] : null; };
    const rule = id => { const s = shapeOf(id); return s ? spec.keys[s[0]].rule(s[1]) || {} : {}; };
    const raws = () => Object.fromEntries(Object.keys(spec.keys).map(k => [k, get(k)]).filter(([, r]) => r != null));

    // ---------- reading this device ----------
    const parse = (key, raw) => { if (raw == null) return undefined; if (spec.text?.includes(key)) return raw; try { return JSON.parse(raw); } catch { return undefined; } };
    function here() {
      const out = {};
      for (const key in spec.keys) { let its = {}; try { its = spec.keys[key].split(parse(key, get(key))); } catch { /* unreadable: nothing to send, and nothing is deleted */ } for (const k in its) out[key + '>' + k] = its[k]; }
      return out;
    }
    // Compares the device with what it held at the last look, stamps what changed, and returns this device's items.
    function scan(m) {
      const first = !m.items, had = m.items || {}, items = {}, mine = {}, t0 = Date.now(), found = here(); m.dels = m.dels || {};
      for (const id in found) {
        const i = found[id], s = had[id], r = rule(id), h = hash(canon(i.v)), own = r.time ? +r.time(i.v) || 0 : null, back = !!(s?.x && !i.x) || id in m.dels; let t;
        if (s && s.h === h && !s.x === !i.x) t = s.t;
        else if (i.weak && !s && !(id in m.dels)) { t = -1; m.dirty = (m.dirty || 0) + 1; } // a value nobody chose, e.g. after the key went missing
        else {
          t = first ? own ?? (i.weak ? -1 : 0) : own != null && (r.strict || !back) ? own : Math.max(t0, (s?.t || 0) + 1, (m.dels[id]?.t || 0) + 1);
          m.dirty = (m.dirty || 0) + 1;
        }
        if (id in m.dels && !m.dels[id].f) delete m.dels[id]; // it was put back
        items[id] = { h, t, ...(i.x ? { x: 1 } : {}) }; mine[id] = { v: i.v, t, ...(i.x ? { x: 1 } : {}) };
      }
      for (const id in had) if (!(id in found)) {
        if (had[id].x) items[id] = had[id];
        else m.dirty = (m.dirty || 0) + 1; // missing here: fetched again from the store, never sent as a delete
        if (had[id].f) mine[id] = { x: 1, f: 1, t: had[id].t };
      }
      for (const id in m.dels) mine[id] = { x: 1, ...m.dels[id] };
      m.items = items; return mine;
    }

    // ---------- combining ----------
    function pair(id, a, b, how) { // a from the store, b from this device
      if (a.f || b.f) return a.f ? a : b; // finished for good
      if (!a.x !== !b.x) {
        if (how.first || how.fresh) return { ...(a.x ? b : a), t: Math.max(a.t, b.t) + 1 }; // a new meeting only adds
        return a.t === b.t ? (a.x ? a : b) : a.t > b.t ? a : b;
      }
      const r = rule(id), [n, o] = b.t > a.t ? [b, a] : [a, b], t = Math.max(a.t, b.t);
      if (canon(a.v) === canon(b.v)) return { ...a, t };
      let v = r.combine ? r.combine(n.v, o.v, { first: how.first, id: cut(id)[1] }) : n.v;
      if (r.known && plain(v) && plain(o.v)) { const extra = Object.fromEntries(Object.entries({ ...o.v, ...n.v }).filter(([k]) => !r.known.includes(k))); v = { ...extra, ...v }; }
      return { ...o, ...n, v, t };
    }
    function combine(store, mine, how) {
      const out = { ...store }; for (const id in mine) out[id] = Object.hasOwn(store, id) ? pair(id, store[id], mine[id], how) : mine[id];
      spec.settle?.(out); return out;
    }
    // Writes the combined items into the app's keys, remembers them, and has the app read them again.
    function apply(items, m, wipe) {
      const by = {}, changed = []; for (const id in items) { const s = shapeOf(id); if (s) (by[s[0]] = by[s[0]] || {})[s[1]] = items[id]; }
      for (const key in spec.keys) {
        const raw = get(key), was = parse(key, raw); let v; try { v = spec.keys[key].join(by[key] || {}, was); } catch { continue; }
        try {
          if (v === undefined) { if (raw != null && (wipe || (by[key] && was !== undefined))) { localStorage.removeItem(key); changed.push(key); } }
          else if (was === undefined || canon(v) !== canon(was)) { localStorage.setItem(key, spec.text?.includes(key) ? v : JSON.stringify(v)); changed.push(key); }
        } catch { /* storage full: the item stays in the store and is tried again */ }
      }
      const found = here(); m.items = {};
      for (const id in items) if (items[id].x && !(id in found)) m.items[id] = { x: 1, t: items[id].t, ...(items[id].f ? { f: 1 } : {}) };
      for (const id in found) m.items[id] = { h: hash(canon(found[id].v)), t: items[id]?.t ?? 0, ...(found[id].x ? { x: 1 } : {}) };
      seen = raws(); return changed;
    }
    const tell = changed => { if (changed.length) try { spec.changed(changed); } catch (e) { console.error(e); } };

    // ---------- talking to the store ----------
    async function call(method, tail, body) {
      const m = note(), r = await fetch(`https://${m.host}/v1/${spec.app}${tail}`, { method, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(TOO_LONG),
        ...(body ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}) });
      const j = await r.json(); if (r.ok || r.status === 409) return { status: r.status, ...j };
      throw Object.assign(new Error(j.error || 'error'), { status: r.status });
    }
    const keepCopy = (m, reason, raw) => call('POST', '/keep', { why: reason, device: m.dev, raw });
    const resetOf = d => d.reset?.g || 0;
    async function round() {
      let m = note(); if (!on(m) || frozen) return; const host = m.host, still = () => { m = note(); return on(m) && m.host === host && !frozen; };
      scan(m); keepNote(m);
      let got = await call('GET', m.id && !m.dirty && !m.swap ? `?id=${m.id}&rev=${m.rev}` : '');
      for (let tries = 0; tries < 8; tries++) {
        if (!still()) return;
        if (got.same) { m.last = Date.now(); keepNote(m); return; }
        if (got.doc.v > spec.version) { m.need = got.doc.v; keepNote(m); freeze(); return; }
        const how = { first: !m.id, fresh: !!m.id && (m.id !== got.id || got.rev < m.rev) };
        // The untouched data of a device is kept before anything is combined with it, or cleared from it.
        if (how.first && !m.kept) { const raw = raws(); if (Object.keys(raw).length) await keepCopy(m, 'first', raw); if (!still()) return; m.kept = 1; keepNote(m); }
        if (m.swap?.old) { await keepCopy(m, 'before-load', m.swap.old); if (!still()) return; delete m.swap.old; keepNote(m); }
        const wiped = !how.first && !how.fresh && !m.swap && resetOf(got.doc) > (m.g || 0) ? got.doc.reset.t : null;
        if (wiped != null) { const raw = raws(); if (Object.keys(raw).length) await keepCopy(m, 'before-reset', raw); if (!still()) return; }
        // From here to the send, nothing waits, so nothing the person does can fall in between.
        if (how.fresh) m.dels = {};
        const mine = scan(m), count = m.dirty || 0, sentDels = Object.keys(m.dels); let base = got.doc.items, reset = got.doc.reset;
        if (wiped != null) for (const id in mine) if (mine[id].t <= wiped) delete mine[id];
        if (m.swap) { base = Object.fromEntries(Object.entries(base).filter(([, i]) => i.t > m.swap.t)); reset = { ...reset, g: Math.max(resetOf(got.doc), m.g || 0) + 1, t: m.swap.t }; }
        const items = combine(base, mine, how), doc = { ...got.doc, v: spec.version, items, ...(reset ? { reset } : {}) }, swapping = !!m.swap;
        const changed = apply(items, m, wiped != null);
        if (!swapping) m.g = resetOf(doc);
        const send = got.rev === 0 || canon(doc) !== canon(got.doc);
        if (!send) { Object.assign(m, { id: got.id, rev: got.rev, last: Date.now(), dirty: 0, dels: {} }); keepNote(m); tell(changed); return; }
        keepNote(m); tell(changed);
        const r = await call('PUT', '', { id: got.id, rev: got.rev, doc, ...(swapping ? { keep: 'load' } : {}) });
        if (!still()) return;
        if (r.status === 409) { got = r; continue; }
        Object.assign(m, { id: r.id, rev: r.rev, last: Date.now(), g: resetOf(doc), dirty: (m.dirty || 0) > count ? 1 : 0 }); if (swapping) delete m.swap;
        for (const id of sentDels) if (id in m.dels && m.dels[id].t <= (items[id]?.t ?? Infinity)) delete m.dels[id];
        keepNote(m); if (m.dirty) again = true; return;
      }
      throw new Error('too many savers at once');
    }
    // One tab at a time; a tab that was put to sleep while holding the turn does not block the others for ever.
    async function turn() {
      if (!root.navigator?.locks || lockWait > 5) { lockWait = 0; return round(); }
      let free = true; await navigator.locks.request(NOTE, { ifAvailable: true }, l => { if (l) return round(); free = false; });
      if (free) lockWait = 0; else { lockWait++; next = Date.now() + 2000; throw Object.assign(new Error('another tab'), { quiet: true }); }
    }
    function sync() {
      if (busy) { again = true; return busy; }
      if (!on()) { show(); return Promise.resolve(false); }
      return busy = turn().then(() => { fails = 0; why = ''; next = Date.now() + POLL; if (on() && !frozen) state = 'synced'; return true; }, async e => {
        if (e.quiet) return false;
        next = Date.now() + Math.min(20e3, 2000 * 2 ** fails++);
        if (e.status === 403) { state = 'off'; why = 'refused'; } else { state = 'waiting'; why = ''; for (const name of ['local-network', 'local-network-access']) try { if ((await navigator.permissions.query({ name })).state === 'denied') { state = 'off'; why = 'blocked'; } break; } catch { /* this browser has no such permission: try the older name */ } }
        return false;
      }).then(ok => { busy = null; show(); if (again) { again = false; if (ok) return sync(); } return ok; });
    }
    function look() {
      if (!on() || frozen) return false;
      const r = raws(), names = new Set([...Object.keys(r), ...Object.keys(seen)]); let moved = false;
      for (const k of names) if (r[k] !== seen[k]) moved = true;
      if (!moved) return false;
      seen = r; const m = note(); scan(m); keepNote(m); return !!m.dirty;
    }
    function tick() { if (look() || (on() && !document.hidden && Date.now() >= next)) sync(); paint(); }

    // ---------- newer data than this app understands: change nothing ----------
    function freeze() {
      if (frozen) return; frozen = true; state = 'reload';
      const keys = new Set(Object.keys(spec.keys)), P = root.Storage.prototype;
      for (const f of ['setItem', 'removeItem']) { const real = P[f]; P[f] = function (k, ...a) { if (keys.has(String(k)) && this === root.localStorage) return undefined; return real.call(this, k, ...a); }; }
      show();
    }

    // ---------- connecting ----------
    const hostIn = text => { const m = /[#&]store=([^&\s]*)/.exec(text); let h = m ? m[1] : String(text).trim(); try { h = decodeURIComponent(h); } catch { return ''; } h = h.toLowerCase(); return HOST.test(h) ? h : ''; };
    const controls = new Set();
    function join(host) { const m = note(); keepNote({ host, dev: m.dev || Math.random().toString(36).slice(2, 8) }); state = 'waiting'; why = ''; next = 0; fails = 0; seen = {}; for (const draw of controls) draw(); show(); return sync(); }
    function connect(text) {
      const host = hostIn(text), m = note(); if (!host) return 'bad'; if (!works) { state = 'off'; why = 'storage'; show(); return 'storage'; }
      if (m.host && m.host !== host) {
        box('Use a different PC?', [`This link would move your progress to ${host}.`, `This app is set up for ${m.host}. If you did not expect this, keep it as it is.`], [['Keep it as it is', () => {}, 'ps-main'], ['Move to the new one', () => join(host)]]);
        return 'asked';
      }
      if (on(m)) sync(); else join(host); return 'ok';
    }
    let lastHash = '';
    function link(e) {
      const h = location.hash; if (!/[#&]store=/.test(h)) { lastHash = h; return; }
      history.replaceState(history.state, '', location.pathname + location.search + lastHash); e?.stopImmediatePropagation(); connect(h);
    }

    // ---------- clearing ----------
    function clearHere() { const m = note(); for (const k in spec.keys) try { localStorage.removeItem(k); } catch { /* blocked */ } keepNote({ host: m.host, dev: m.dev, off: 1, last: m.last }); location.reload(); }
    async function clearAll() {
      if (!await sync() || busy) return false;
      let m = note(), got = await call('GET', '');
      for (let i = 0; i < 8; i++) {
        const t = Math.max(Date.now(), ...Object.values(got.doc.items).map(x => x.t + 1)), reset = { ...got.doc.reset, g: resetOf(got.doc) + 1, t };
        const r = await call('PUT', '', { id: got.id, rev: got.rev, doc: { ...got.doc, v: spec.version, items: {}, reset }, keep: 'reset' });
        if (r.status === 409) { got = r; continue; }
        m = note(); for (const k in spec.keys) localStorage.removeItem(k);
        keepNote({ host: m.host, dev: m.dev, kept: 1, id: r.id, rev: r.rev, g: reset.g, items: {}, dels: {}, last: Date.now() }); location.reload(); return true;
      }
      return false;
    }

    // ---------- what the person sees ----------
    const el = (tag, props, ...kids) => { const e = document.createElement(tag); for (const k in props) k === 'onclick' ? e.addEventListener('click', props[k]) : e.setAttribute(k, props[k]); e.append(...kids); return e; };
    const WORDS = { synced: 'Synced', waiting: 'Waiting for PC', off: 'Not connected', reload: 'Reload app' };
    const ago = t => { if (!t) return 'Not synced yet.'; const s = (Date.now() - t) / 1000; return 'Last synced ' + (s < 60 ? 'just now' : s < 3600 ? `${Math.floor(s / 60)} min ago` : new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })) + '.'; };
    const help = () => ({
      synced: ['Your progress is on your PC and follows you to your other devices.', 'Nothing to do.'],
      waiting: ['Your PC is not answering. Keep going: your progress is saved on this device and is sent by itself later.', 'To fix it: check that the PC is on, and that Tailscale is on here.'],
      reload: ['Your saved progress comes from a newer version of this app, so nothing is being changed or saved.', 'Reload the app to get the new version.'],
      off: { refused: ['Your PC did not accept this device.', 'Check that Tailscale is on here and signed in as you.'], blocked: ['This browser is blocking the way to your PC.', 'Allow local network access for this site in the browser’s site settings, then reload.'],
        storage: ['This browser is blocking storage, so progress cannot be kept here.', 'Allow storage for this site, then open your Homebase link again.'] }[why] || ['This device keeps its progress to itself.', 'Open the app from Homebase, or paste its link below, to connect.'],
    })[state];
    function status() { const m = note(); if (frozen) return 'reload'; if (!works) return why === 'storage' ? 'off' : ''; if (!m.host) return ''; return m.off ? 'off' : state || 'waiting'; }
    let sheet = null;
    function box(title, lines, acts = [], extra) {
      sheet?.remove(); const close = () => { sheet?.remove(); sheet = null; };
      sheet = el('div', { class: 'ps-box', role: 'dialog', 'aria-label': title }, el('b', {}, title), ...lines.map(l => el('p', {}, l)), ...(extra ? [extra] : []),
        el('div', { class: 'ps-row' }, ...acts.map(([name, run, cls]) => el('button', { type: 'button', class: cls || '', onclick: () => { close(); run(); } }, name)), ...(acts.length > 1 ? [] : [el('button', { type: 'button', onclick: close }, 'Close')])));
      document.body.append(sheet);
    }
    function paste() {
      const input = el('input', { type: 'text', 'aria-label': 'Homebase link', placeholder: 'Paste the Homebase link', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' }), say = el('p', { role: 'status' });
      const go = () => { const r = connect(input.value); if (r === 'bad') say.textContent = 'That is not a Homebase link. Nothing was changed.'; else if (r === 'ok') { sheet?.remove(); sheet = null; } };
      return el('div', { class: 'ps-paste' }, input, el('button', { type: 'button', class: 'ps-go', onclick: go }, 'Connect'), say);
    }
    function open() { state = status(); if (state) box(WORDS[state], [...(state === 'reload' ? [] : [ago(note().last)]), ...help()], state === 'reload' ? [['Reload', () => location.reload(), 'ps-main']] : [], state === 'off' && !why ? paste() : null); }
    function paint() {
      const s = status();
      for (const slot of document.querySelectorAll('[data-progress-label]')) {
        const b = slot.firstChild; if (!s) { if (b) slot.replaceChildren(); continue; }
        if (b?.dataset?.s === s) continue;
        slot.replaceChildren(el('button', { type: 'button', class: 'ps-label', 'data-s': s, title: 'Progress sync', onclick: open }, el('i', { 'aria-hidden': 'true' }), WORDS[s]));
      }
      if (painted !== s) { painted = s; spec.painted?.(s); }
    }
    const show = () => { if (document.body) paint(); };
    // A quiet way to connect by pasting, for home screen icons that keep their own storage.
    function connectControl(slot) {
      const draw = () => slot.replaceChildren(el('button', { type: 'button', class: 'ps-quiet', onclick: () => { const s = status(); if (s && s !== 'off') return open(); if (slot.querySelector('.ps-paste')) return draw(); slot.append(paste()); slot.querySelector('input').focus(); } }, on() ? 'Progress sync' : 'Connect to my PC')); controls.add(draw); draw();
    }
    // Two choices, each asked twice. `lost` says what goes, `also` adds a warning.
    function resetControl(slot, { lost, also }) {
      const say = el('p', { role: 'status' }), armed = {};
      const choice = (id, name, text, run) => { const b = el('button', { type: 'button', class: 'ps-danger', 'data-reset': id }, name); let timer;
        b.addEventListener('click', async () => {
          if (!armed[id]) { armed[id] = Date.now(); b.textContent = `Tap again: clear ${id === 'here' ? 'this device' : 'every device'}`; timer = setTimeout(() => { armed[id] = 0; b.textContent = name; }, 8000); return; }
          if (Date.now() - armed[id] < 500) return; // a double tap is one tap
          clearTimeout(timer); armed[id] = 0; b.textContent = name; if (await run().catch(() => false) === false) say.textContent = 'Your PC did not answer, so nothing was cleared. Try again when the label says Synced.';
        });
        return el('div', { class: 'ps-choice' }, b, el('p', {}, text)); };
      slot.replaceChildren(el('div', { class: 'ps-reset' }, el('b', {}, `Clear ${lost}?`),
        choice('here', 'This device', 'Clears it here and disconnects this device. Your PC and other devices keep theirs.', async () => clearHere()),
        choice('all', 'Everywhere', 'Saves a backup on your PC first, then clears your PC and every device the next time it connects.', clearAll),
        ...(also ? [el('p', {}, also)] : []), say, el('button', { type: 'button', class: 'ps-quiet', onclick: () => slot.replaceChildren() }, 'Cancel')));
    }

    // ---------- go ----------
    const m0 = note(); state = m0.host && !m0.off ? 'waiting' : '';
    let newest = m0.need || 0; try { newest = Math.max(newest, +spec.versionOf?.() || 0); } catch { /* unreadable */ }
    if (newest > spec.version) freeze(); else if (m0.need) { delete m0.need; keepNote(m0); }
    root.addEventListener('hashchange', link, true); // before the app's own router
    lastHash = /[#&]store=/.test(location.hash) ? '' : location.hash;
    if (on() && !frozen) { const m = note(); scan(m); keepNote(m); seen = raws(); }
    setTimeout(tick, 0); setInterval(tick, 1000);
    document.addEventListener('visibilitychange', () => { if (!on() || frozen) return; look(); fails = 0; next = 0; sync(); });
    root.addEventListener('pageshow', e => { if (e.persisted && on()) sync(); });
    root.addEventListener('online', () => { next = 0; });
    root.addEventListener('storage', e => { if (on() && !frozen && e.key in spec.keys) { seen = raws(); tell([e.key]); } }); // another tab of this app
    if (root.CSSStyleSheet?.prototype.replaceSync && document.adoptedStyleSheets) { const c = new CSSStyleSheet(); c.replaceSync(CSS_TEXT); document.adoptedStyleSheets = [...document.adoptedStyleSheets, c]; }
    link();
    return {
      get connected() { return on(); }, get frozen() { return frozen; },
      // The person deleted this item. `last` means it is over for good, whatever another device still holds.
      forget(key, id, last) { if (!on() || frozen) return; const m = note(), k = key + '>' + id; m.dels = m.dels || {}; m.dels[k] = { t: Math.max(Date.now(), (m.items?.[k]?.t || 0) + 1), ...(last ? { f: 1 } : {}) }; m.dirty = (m.dirty || 0) + 1; keepNote(m); next = 0; },
      // The person replaced everything here (a loaded save). before = copy(), write the new data, then replaced(before).
      copy: raws,
      replaced(old) { if (!on() || frozen) return; const m = note(), t = Math.max(Date.now(), ...Object.values(m.items || {}).map(i => i.t + 1)); m.dels = {}; m.items = {}; scan(m); for (const id in m.items) m.items[id].t = t + 1; m.dirty = (m.dirty || 0) + 1; m.swap = { t, old: m.swap?.old || old }; keepNote(m); seen = raws(); next = 0; },
      connectControl, resetControl, paint, sync,
    };
  }

  const CSS_TEXT = `
[data-progress-label]:empty{display:none}
.ps-label{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:7px;min-height:28px;padding:2px 10px;border:1px solid #7f8ba0;border-radius:99px;background:#10151f;color:#e8edf5;font:500 13px/1.3 system-ui,"Segoe UI",sans-serif;white-space:nowrap;cursor:pointer;touch-action:manipulation}
@media (pointer:coarse){.ps-label{min-height:44px;padding:2px 12px}}
.ps-label i{width:9px;height:9px;border-radius:50%;background:#46c46a;flex:none}
.ps-label[data-s=waiting] i{background:#e8b93c;border-radius:2px}
.ps-label[data-s=off] i{background:none;border:2px solid #c3cad6}
.ps-label[data-s=reload] i{background:#ff7b6b;border-radius:2px;transform:rotate(45deg)}
.ps-label:focus-visible,.ps-box button:focus-visible{outline:3px solid #6aa9ff;outline-offset:2px}
.ps-box{position:fixed;z-index:999;left:50%;bottom:16px;transform:translateX(-50%);box-sizing:border-box;width:min(440px,calc(100vw - 24px));max-height:calc(100vh - 32px);overflow:auto;padding:16px 18px;border:1px solid #5b6880;border-radius:14px;background:#151b27;color:#eef2f8;box-shadow:0 12px 40px #000b;font:400 16px/1.45 system-ui,"Segoe UI",sans-serif;text-align:left}
.ps-box b,.ps-reset b{font-weight:650;font-size:17px}.ps-box p,.ps-reset p,.ps-paste p{margin:8px 0 0}
.ps-row,.ps-paste{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.ps-box button,.ps-paste button,.ps-reset button,.ps-quiet{all:unset;box-sizing:border-box;min-height:44px;padding:9px 16px;border:1px solid #7f8ba0;border-radius:10px;cursor:pointer;text-align:center;font:500 15px/1.3 system-ui,"Segoe UI",sans-serif;touch-action:manipulation}
.ps-box .ps-main{background:#2f6fde;border-color:#2f6fde;color:#fff}
.ps-paste input{all:unset;box-sizing:border-box;flex:1 1 200px;min-width:0;min-height:44px;padding:9px 12px;border:1px solid #7f8ba0;border-radius:10px;background:#0b0f17;color:#eef2f8;font:400 16px/1.3 system-ui,sans-serif}
.ps-paste input:focus-visible{outline:3px solid #6aa9ff}.ps-paste p{flex-basis:100%}.ps-paste p:empty,.ps-reset p:empty{display:none}
.ps-quiet{border-color:transparent;padding-left:0;text-decoration:underline;text-underline-offset:3px;opacity:.85}
.ps-quiet:focus-visible,.ps-reset button:focus-visible{outline:3px solid #6aa9ff}
.ps-reset{box-sizing:border-box;max-width:560px;margin-top:12px;padding:14px 16px;border:1px solid #7f8ba0;border-radius:12px;font:400 15px/1.45 system-ui,"Segoe UI",sans-serif;text-align:left}
.ps-choice{margin-top:12px}.ps-choice p{margin-top:5px;opacity:.85}.ps-reset .ps-danger{border-color:#c9534c;color:#fff;background:#7c2622;min-width:180px}`;

  root.ProgressSync = { start, shapes };
})(typeof window === 'object' ? window : globalThis);
