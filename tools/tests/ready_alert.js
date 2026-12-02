/*
 * READY alert on the order status page (brief 2026-12-02 "NOTIFIKASI ORDER READY: BUNYI + GETAR + ANIMASI"), through the
 * demo route cafe.20fit.id/#ready-demo/{s} (a pretend order, no server call, nothing is ordered):
 *  - sound unlocked by a tap before READY → at READY: ding + vibration [300,150,300,150,500] REPEATING until the order
 *    is picked up (developer 2026-12-02), one browser notification, the pickup animation, wake lock until picked up.
 *  - "Got it": quiet for the pause (1 min, 4 s in the test), then it rings again while the order is still READY.
 *  - COMPLETE (picked up; demo: #ready-demo/{s}/{pickup s}) → vibrate(0), no more rounds, wake lock released.
 *  - no tap at all (autoplay blocked) → big "Tap to turn on sound"; tapping it rings.
 *  - mute: saved in localStorage, no dings (vibration still).
 *  - iPhone-like browser without navigator.vibrate: no error, the ding still plays.
 *  - Indonesian texts; prefers-reduced-motion → the still picture (no animation).
 *  - a real order (#order/{CODE}, the order calls faked with page.route): the barista's Ready (status → ready on the
 *    server) reaches the open page by itself (realtime / polling, no reload) and rings + vibrates; the same while the
 *    tab is in the background (notification at once, dings + vibration again when the customer comes back).
 *
 *   python3 -m http.server 8094 --bind 127.0.0.1      (from the repo root)
 *   node tools/tests/ready_alert.js [http://127.0.0.1:8094/] [screenshot folder]
 * The browser runs with --autoplay-policy=user-gesture-required, like a phone: sound only after a tap.
 * AudioContext oscillators, navigator.vibrate, navigator.wakeLock and notifications are counted by an init script.
 */
const { chromium } = require('playwright');
const path = require('path');
const BASE = (process.argv[2] || 'http://127.0.0.1:8094/').replace(/\/?$/, '/');
const SHOT = process.argv[3] || '';
const problems = [];
const ok = (c, m) => { if (c) console.log('  ✓ ' + m); else { problems.push(m); console.log('  ✗ ' + m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const PATTERN = [300, 150, 300, 150, 500];

// counts what the page asks the browser to do; noVibrate = an iPhone-like browser (no navigator.vibrate)
const stubs = noVibrate => `(() => {
  window.__osc = 0; window.__vib = []; window.__wl = []; window.__notif = [];
  const AC = window.AudioContext; if (AC) { const co = AC.prototype.createOscillator; AC.prototype.createOscillator = function () { window.__osc++; if (window.__dbg) console.log('OSC ' + String(new Error().stack).split(String.fromCharCode(10)).slice(2, 6).join(' | ')); return co.call(this); }; }
  ${noVibrate ? "try { delete Navigator.prototype.vibrate; } catch (e) {} try { Object.defineProperty(navigator, 'vibrate', { value: undefined, configurable: true }); } catch (e) {}"
    : "Object.defineProperty(Navigator.prototype, 'vibrate', { configurable: true, value: function (p) { window.__vib.push(JSON.stringify(p)); return true; } });"}
  Object.defineProperty(Navigator.prototype, 'wakeLock', { configurable: true, get: () => ({ request: () => { window.__wl.push('req'); const l = new EventTarget(); l.release = () => { window.__wl.push('rel'); return Promise.resolve(); }; return Promise.resolve(l); } }) });
  // headless Chromium always answers 'denied': pretend the customer allowed notifications (Notify me when ready)
  try { Object.defineProperty(Notification, 'permission', { configurable: true, get: () => 'granted' }); } catch (e) {}
  if (window.ServiceWorkerRegistration) { const sn = ServiceWorkerRegistration.prototype.showNotification; ServiceWorkerRegistration.prototype.showNotification = function (t, o) { window.__notif.push({ t, vibrate: o && o.vibrate, req: o && o.requireInteraction }); return Promise.resolve(); }; }
  // hide / show the tab: document.visibilityState follows window.__vis
  window.__vis = 'visible'; Object.defineProperty(Document.prototype, 'visibilityState', { configurable: true, get: () => window.__vis });
  Object.defineProperty(Document.prototype, 'hidden', { configurable: true, get: () => window.__vis === 'hidden' });
})();`;
const st = p => p.evaluate(() => ({ osc: window.__osc, vib: window.__vib.filter(v => v !== '0'), vibAll: window.__vib.slice(), wl: window.__wl.slice(), notif: window.__notif.slice(), ringing: window.OrderNotify.ringing(),
  text: document.querySelector('.fx-os') ? document.querySelector('.fx-os').innerText : '', art: !!document.querySelector('.fx-os-ra svg.ra'), anim: !!document.querySelector('.fx-os-ra svg.ra style'),
  bigTap: !!document.querySelector('.fx-os-tap') && /blocked|memblokir/i.test(document.querySelector('.fx-os-tap').innerText), tap: !!document.querySelector('.fx-os-tap'),
  mute: localStorage.getItem('20fit-order-sound') }));
const setVis = (p, v) => p.evaluate(v => { window.__vis = v; document.dispatchEvent(new Event('visibilitychange')); }, v);
// wait (max 10 s) until the page made n vibrations / n oscillators: the rounds are 2 s apart, a busy machine is slower
const until = (p, fn, arg, ms) => p.waitForFunction(fn, arg, { timeout: ms || 10000 }).catch(() => null);
const vibs = () => window.__vib.filter(v => v !== '0').length;
const ackBtn = p => p.locator('.fx-os button', { hasText: /got it|oke, saya ke counter/i });

// fake order backend for the real-order path: only these order calls are faked, the menu comes from the real backend
const orders = {};
async function fakeOrders(p) {
  await p.route('**/rest/v1/rpc/**', async r => {
    const name = r.request().url().split('/rpc/')[1].split('?')[0];
    let b = {}; try { b = JSON.parse(r.request().postData() || '{}'); } catch (e) {}
    const o = orders[String(b.p_code || '').toUpperCase()], mine = o && o.token === b.p_token ? o : null;
    const json = v => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(v) });
    if (name === 'cafe_get_order') return mine ? json(Object.assign({}, mine, { token: undefined })) : r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ code: 'P0001', message: 'Order tidak ditemukan' }) });
    if (name === 'cafe_order_queue_info') return json(mine ? { ok: true, status: mine.status, order_origin: 'grab', queue_code: 'B07', table_label: null, queued_at: mine.created_at, close_time: '21:00' } : { ok: false });
    if (name === 'cafe_order_queue_position') return json(mine ? { ok: true, status: mine.status, orders_ahead: 0, eta_minutes: null } : { ok: false });
    if (name === 'cafe_get_my_orders') return json((b.p_refs || []).map(x => orders[x.code] && orders[x.code].token === x.token ? Object.assign({}, orders[x.code], { token: undefined }) : null).filter(Boolean));
    return r.continue();
  });
}
function makeOrder(code, hoursAgo) {
  const now = new Date(Date.now() - (hoursAgo || 0) * 36e5).toISOString();
  return (orders[code] = { kind: 'order', code, token: 'tok-' + code, type: 'pickup', status: 'preparing', payment_status: 'paid', payment_method: 'qris', is_open: true, customer_name: 'Rani',
    created_at: now, updated_at: now, paid_at: now, total: 38000, items: [{ name: 'Iced Latte', qty: 1, price: 38000, subtotal: 38000, options: null }], timeline: [{ to: 'received', at: now }, { to: 'preparing', at: now }] });
}
const setDone = code => { const o = orders[code], now = new Date().toISOString(); o.status = 'completed'; o.is_open = false; o.updated_at = now; o.timeline.push({ to: 'completed', at: now }); };
// like production: the barista's READY step does not change updated_at (only the timeline gets the 'ready' entry)
const setReady = code => { const o = orders[code], now = new Date().toISOString(); o.status = 'ready'; o.timeline.push({ to: 'ready', at: now }); };

async function page(b, o) {
  o = o || {};
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: o.reduce ? 'reduce' : 'no-preference' });
  await c.grantPermissions(['notifications']);
  const p = await c.newPage(); const errs = [];
  if (process.env.DEBUG_OSC) { await p.addInitScript(() => { window.__dbg = 1; }); p.on('console', m => { if (/^OSC/.test(m.text())) console.log('    ' + m.text().slice(0, 300)); }); }
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(stubs(o.noVibrate));
  await p.route('https://admin.20fit.id/**', r => r.fulfill({ status: 204, body: '' }));
  if (o.lang) await p.addInitScript(l => { try { localStorage.setItem('20fit-lang', l); } catch (e) {} }, o.lang);
  if (o.mute) await p.addInitScript(() => { try { localStorage.setItem('20fit-order-sound', 'off'); } catch (e) {} });
  if (o.order) {
    await fakeOrders(p);
    await p.addInitScript(r => { try { if (!localStorage.getItem('20fit-order-refs')) localStorage.setItem('20fit-order-refs', JSON.stringify([r])); } catch (e) {} }, { code: o.order, token: 'tok-' + o.order, kind: 'order', lang: 'en', created_at: new Date().toISOString() });
    await p.goto(BASE + '#order/' + o.order, { waitUntil: 'load' });
    await p.waitForSelector('.fx-os-stage', { timeout: 15000 }).catch(() => null); await sleep(600);
    return { c, p, errs };
  }
  await p.goto(BASE + '#ready-demo/' + (o.sec || 5) + (o.pickup ? '/' + o.pickup : ''), { waitUntil: 'load' });
  await p.waitForSelector('.fx-os-stage', { timeout: 15000 }).catch(() => null); await sleep(600);
  return { c, p, errs };
}

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });

  console.log('Android-like phone: READY rings until the order is picked up');
  let { c, p, errs } = await page(b, { sec: 6, pickup: 40 });
  let s = await st(p);
  ok(s.tap && !s.bigTap, 'waiting: compact "Tap to turn on sound" while the browser has not allowed sound yet');
  ok(s.wl.includes('req'), 'waiting: screen wake lock requested');
  await p.locator('.fx-os-tap').click(); await sleep(500);
  s = await st(p); ok(!s.tap && s.osc >= 3, 'tap → sound unlocked (test ding), banner gone');
  const osc0 = s.osc;
  await p.evaluate(() => window.OrderNotify.setSnooze(4000));  // "Got it" pause: 4 s here (1 minute on the site)
  await until(p, () => window.__vib.filter(v => v !== '0').length >= 3, null, 25000); await sleep(600);
  s = await st(p);
  ok(/your order is ready!/i.test(s.text) && /please pick it up at the counter\. show code #a23/i.test(s.text), 'READY text EN + code #A23');
  ok(s.art && s.anim, 'READY pickup animation (SVG + CSS)');
  ok(s.osc - osc0 >= 9 && s.vib.every(v => v === JSON.stringify(PATTERN)), 'ding + vibration [300,150,300,150,500] each round: ' + s.vib.length + ' rounds, ' + (s.osc - osc0) + ' oscillators');
  ok(s.notif.length === 1 && /your order #a23 is ready!/i.test(s.notif[0].t) && s.notif[0].req === true && JSON.stringify(s.notif[0].vibrate) === JSON.stringify(PATTERN), 'one notification "Your order #A23 is ready!" (requireInteraction, vibrate)');
  ok(await ackBtn(p).isVisible(), '"Got it, I\'m on my way" button visible');
  if (SHOT) await p.screenshot({ path: path.join(SHOT, 'ready-390-en.png') });
  // nobody touches anything: it keeps ringing (not 3× only)
  await until(p, () => window.__vib.filter(v => v !== '0').length >= 6, null, 20000);
  s = await st(p);
  ok(s.vib.length >= 6 && s.ringing, 'still ringing after 6 rounds: loops until the order is picked up');
  ok(!s.wl.includes('rel'), 'READY, not picked up: wake lock kept');
  // Got it → quiet for the pause, then again (still not picked up)
  await ackBtn(p).click(); await sleep(500);
  s = await st(p);
  ok(!s.ringing && s.vibAll[s.vibAll.length - 1] === '0', '"Got it" → quiet now, vibrate(0)');
  ok(/sound paused for 1 minute/i.test(s.text) && !(await ackBtn(p).count()), '"Sound paused for 1 minute · it rings again until your order is picked up"');
  const paused = s.vib.length;
  await sleep(2500);
  ok((await st(p)).vib.length === paused, 'quiet during the pause');
  await until(p, n => window.__vib.filter(v => v !== '0').length > n, paused, 10000);
  s = await st(p);
  ok(s.vib.length > paused && s.ringing, 'pause over, order still READY → rings again');
  ok(s.notif.length === 1, 'notification still only once');
  // the barista hands it over (demo: COMPLETE after 40 s) → quiet for good
  await p.waitForFunction(() => /picked up|enjoy|sudah diambil|selesai/i.test(document.querySelector('.fx-os').innerText) && !window.OrderNotify.ringing(), null, { timeout: 45000 }).catch(() => null);
  s = await st(p);
  const done = s.vib.length;
  ok(!s.ringing && s.vibAll[s.vibAll.length - 1] === '0', 'order picked up (COMPLETE) → ringing stops, vibrate(0)');
  await sleep(6000);
  s = await st(p);
  ok(s.vib.length === done && s.wl.includes('rel'), 'picked up: no more dings / vibration, wake lock released');
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await c.close();

  console.log('Real order placed 5 hours ago: the barista presses Ready, later COMPLETE');
  makeOrder('CAFE-R0001', 5);
  ({ c, p, errs } = await page(b, { order: 'CAFE-R0001' }));
  s = await st(p);
  ok(/your order is being made/i.test(s.text) && /#B07/.test(s.text), 'status page of the real order: being made, queue code #B07');
  await p.locator('.fx-os-tap').click(); await sleep(500);
  const r0 = await st(p);
  setReady('CAFE-R0001');
  const tReady = Date.now();
  await until(p, () => window.__vib.filter(v => v !== '0').length >= 1);
  const lag = Math.round((Date.now() - tReady) / 100) / 10;
  await until(p, () => window.__vib.filter(v => v !== '0').length >= 3, null, 20000); await sleep(600);
  s = await st(p);
  ok(s.vib.length >= 3 && s.osc - r0.osc >= 9, 'server status → ready reaches the open page without a reload (' + lag + ' s) → ding + vibration, repeating');
  ok(s.art && /your order is ready!/i.test(s.text) && /show code #b07/i.test(s.text), 'READY animation + "Show code #B07"');
  ok(s.notif.length === 1 && /your order #b07 is ready!/i.test(s.notif[0].t), 'notification "Your order #B07 is ready!"');
  setDone('CAFE-R0001');
  const tDone = Date.now();
  await until(p, () => !window.OrderNotify.ringing(), null, 12000);
  const lagDone = Math.round((Date.now() - tDone) / 100) / 10;
  s = await st(p); const v1 = s.vib.length;
  ok(!s.ringing, 'barista COMPLETE (picked up) → quiet (' + lagDone + ' s)');
  await sleep(6000);
  ok((await st(p)).vib.length === v1, 'no more rounds after the pickup');
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await c.close();

  console.log('Real order: Ready while the tab is in the background');
  makeOrder('CAFE-R0002');
  ({ c, p, errs } = await page(b, { order: 'CAFE-R0002' }));
  await p.locator('.fx-os-tap').click(); await sleep(500);
  await setVis(p, 'hidden'); await sleep(300);
  setReady('CAFE-R0002');
  await until(p, () => window.__notif.length >= 1, null, 25000); await sleep(3000);
  s = await st(p);
  ok(s.notif.length === 1 && s.notif[0].req === true, 'in the background: the notification comes (polling every 15 s while hidden), stays until tapped');
  ok(s.vib.length >= 1, 'in the background: dings + vibration tried (Android shows the notification with its vibration)');
  const bg = s.vib.length;
  await setVis(p, 'visible');
  await until(p, n => window.__vib.filter(v => v !== '0').length >= n + 2, bg, 15000); await sleep(600);
  s = await st(p);
  ok(s.vib.length >= bg + 2 && s.art && s.ringing, 'back on the tab → still ringing + vibrating, READY animation');
  ok(s.notif.length === 1, 'notification still only once');
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await c.close();

  console.log('No tap at all (browser blocks the sound)');
  ({ c, p, errs } = await page(b, { sec: 3 }));
  await sleep(3500);
  s = await st(p);
  ok(s.bigTap, 'READY with blocked sound → big "Tap to turn on sound"');
  ok(s.vib.length >= 1, 'vibration still tried');
  const o1 = s.osc;
  await p.locator('.fx-os-tap').click();
  await until(p, n => window.__osc - n >= 9, o1, 20000); await sleep(800);
  s = await st(p);
  ok(!s.tap && s.osc - o1 >= 9, 'tap → sound on, dings repeating: ' + (s.osc - o1) + ' oscillators');
  if (SHOT) await p.screenshot({ path: path.join(SHOT, 'ready-blocked-tapped-390.png') });
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await c.close();

  console.log('Mute (saved) + iPhone-like browser without vibrate');
  ({ c, p, errs } = await page(b, { sec: 9, mute: true, noVibrate: true }));
  s = await st(p);
  ok(s.mute === 'off' && /sound off/i.test(s.text), 'mute saved in localStorage, button shows "Sound off"');
  ok(!s.tap, 'muted: no "Tap to turn on sound"');
  await p.locator('.fx-os button', { hasText: /sound off/i }).click(); await sleep(300);
  ok((await st(p)).mute === null, 'tap → sound on again (saved)');
  await p.locator('.fx-os button', { hasText: /sound on/i }).click(); await sleep(300);
  ok((await st(p)).mute === 'off', 'muted again before READY');
  await p.waitForSelector('.fx-os-ra', { timeout: 15000 }).catch(() => null); await sleep(4500);
  s = await st(p);
  ok(s.osc === 0 && /your order is ready!/i.test(s.text), 'muted: READY without a ding (' + s.osc + ' / ' + s.text.slice(0, 160).replace(/\s+/g, ' ') + ')');
  ok(!errs.length, 'no vibrate support: no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await c.close();

  console.log('Bahasa Indonesia + reduced motion');
  ({ c, p, errs } = await page(b, { sec: 3, lang: 'id', reduce: true }));
  await sleep(3500);
  s = await st(p);
  ok(/pesananmu sudah siap!/i.test(s.text) && /silakan ambil di counter\. tunjukkan kode #a23/i.test(s.text), 'READY text ID');
  ok(await ackBtn(p).isVisible(), 'ID button "Oke, saya ke counter"');
  ok(s.notif.length === 1 && /pesanan #a23 siap diambil!/i.test(s.notif[0].t), 'ID notification "Pesanan #A23 siap diambil!"');
  ok(s.art && !s.anim, 'reduced motion: still picture (no animation)');
  if (SHOT) await p.screenshot({ path: path.join(SHOT, 'ready-390-id-still.png') });
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await c.close();

  await b.close();
  console.log(problems.length ? `\nready alert problems (${problems.length}):\n - ` + problems.join('\n - ') : '\nready alert OK');
  process.exit(problems.length ? 1 : 0);
})();
