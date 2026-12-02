/*
 * READY alert on the order status page (brief 2026-12-02 "NOTIFIKASI ORDER READY: BUNYI + GETAR + ANIMASI"), through the
 * demo route cafe.20fit.id/#ready-demo/{s} (a pretend order, no server call, nothing is ordered):
 *  - sound unlocked by a tap before READY → at READY: ding 3× + vibration [300,150,300,150,500] 3×, one browser
 *    notification, the pickup animation, "Got it"; wake lock while waiting.
 *  - tab hidden → visible again before "Got it": rings again; the notification is not shown twice.
 *  - "Got it": vibrate(0), no more rings (also after hide / show), wake lock released.
 *  - no tap at all (autoplay blocked) → big "Tap to turn on sound"; tapping it rings.
 *  - mute: saved in localStorage, no dings (vibration still).
 *  - iPhone-like browser without navigator.vibrate: no error, the ding still plays.
 *  - Indonesian texts; prefers-reduced-motion → the still picture (no animation).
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
const until = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 10000 }).catch(() => null);
const ackBtn = p => p.locator('.fx-os button', { hasText: /got it|oke, saya ke counter/i });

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
  await p.goto(BASE + '#ready-demo/' + (o.sec || 5), { waitUntil: 'load' });
  await p.waitForSelector('.fx-os-stage', { timeout: 15000 }).catch(() => null); await sleep(600);
  return { c, p, errs };
}

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });

  console.log('Android-like phone, sound unlocked by a tap before READY');
  let { c, p, errs } = await page(b, { sec: 6 });
  let s = await st(p);
  ok(s.tap && !s.bigTap, 'waiting: compact "Tap to turn on sound" while the browser has not allowed sound yet');
  ok(s.wl.includes('req'), 'waiting: screen wake lock requested');
  await p.locator('.fx-os-tap').click(); await sleep(500);
  s = await st(p); ok(!s.tap && s.osc >= 3, 'tap → sound unlocked (test ding), banner gone');
  const osc0 = s.osc;
  await until(p, () => window.__vib.filter(v => v !== '0').length >= 3); await sleep(1200);
  s = await st(p);
  ok(/your order is ready!/i.test(s.text) && /please pick it up at the counter\. show code #a23/i.test(s.text), 'READY text EN + code #A23');
  ok(s.art && s.anim, 'READY pickup animation (SVG + CSS)');
  ok(s.osc - osc0 === 9, 'ding 3× (3 oscillators each): ' + (s.osc - osc0));
  ok(s.vib.length === 3 && s.vib.every(v => v === JSON.stringify(PATTERN)), 'vibration 3× with [300,150,300,150,500]: ' + s.vib.join(' '));
  ok(s.notif.length === 1 && /your order #a23 is ready!/i.test(s.notif[0].t) && s.notif[0].req === true && JSON.stringify(s.notif[0].vibrate) === JSON.stringify(PATTERN), 'one notification "Your order #A23 is ready!" (requireInteraction, vibrate)');
  ok(!s.wl.includes('rel'), 'READY not acknowledged yet: wake lock kept');
  ok(await ackBtn(p).isVisible(), '"Got it, I\'m on my way" button visible');
  if (SHOT) await p.screenshot({ path: path.join(SHOT, 'ready-390-en.png') });
  // tab hidden and back before "Got it": rings again, no second notification
  await setVis(p, 'hidden'); await sleep(400); await setVis(p, 'visible');
  await until(p, () => window.__vib.filter(v => v !== '0').length >= 6); await sleep(1200);
  s = await st(p);
  ok(s.vib.length === 6 && s.osc - osc0 === 18, 'tab back before "Got it" → rings again (3 more dings + vibrations)');
  ok(s.notif.length === 1, 'notification not shown twice');
  // Got it
  await setVis(p, 'hidden'); await sleep(300); await setVis(p, 'visible'); await sleep(900);
  await ackBtn(p).click(); await sleep(600);
  s = await st(p);
  ok(!s.ringing && s.vibAll[s.vibAll.length - 1] === '0', '"Got it" → ringing stops, vibrate(0)');
  ok(s.wl.includes('rel'), '"Got it" → wake lock released');
  ok(/see you at the counter/i.test(s.text) && !(await ackBtn(p).count()), 'acknowledged: "See you at the counter", no button');
  const after = s;
  await setVis(p, 'hidden'); await sleep(300); await setVis(p, 'visible'); await sleep(4500);
  s = await st(p);
  ok(s.osc === after.osc && s.vib.length === after.vib.length && s.notif.length === 1, 'after "Got it": no more dings / vibration / notification');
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
  await until(p, n => window.__osc - n >= 9, o1); await sleep(800);
  s = await st(p);
  ok(!s.tap && s.osc - o1 >= 9, 'tap → sound on, ding 3×: ' + (s.osc - o1));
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
