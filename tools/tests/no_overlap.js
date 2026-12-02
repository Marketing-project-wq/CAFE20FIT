/*
 * Nothing floats under the fixed bars (developer 2026-12-01: the hero product card sat under the CHECKOUT bar).
 * For several screen sizes and scroll positions: with a cart (and an active-order bar), no visible card marked
 * data-avoid-bar overlaps the cart bar / active-order bar; no product card floats over the hero (developer 2026-12-02).
 *
 *   python3 -m http.server 8092 --bind 127.0.0.1      (from the repo root)
 *   node tools/tests/no_overlap.js [http://127.0.0.1:8092/] [screenshot folder]
 * Read-only: the menu comes from the real backend; nothing is ordered.
 */
const { chromium } = require('playwright');
const path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:8092/';
const SHOT = process.argv[3] || '';
const problems = [];
const ok = (c, m) => { if (c) console.log('  ✓ ' + m); else { problems.push(m); console.log('  ✗ ' + m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SIZES = [[1000, 625], [1280, 720], [1440, 900], [768, 1024], [390, 844]];

(async () => {
  const b = await chromium.launch();
  let menuId = null;
  for (const [w, h] of SIZES) {
    const c = await b.newContext({ viewport: { width: w, height: h } });
    const p = await c.newPage();
    await p.route('https://admin.20fit.id/**', r => r.fulfill({ status: 204, body: '' }));
    await p.goto(BASE, { waitUntil: 'load' }); await sleep(5000);
    if (!menuId) menuId = await p.evaluate(() => { try { return (JSON.parse(localStorage.getItem('20fit-menu-cache-v2') || 'null') || {}).items.find(i => i.available !== false && !(i.addons || []).length).id; } catch (e) { return null; } });
    // developer 2026-12-02: no drink card floats over the hero video
    ok(await p.evaluate(() => !document.querySelector('.fx-need')), `${w}×${h}: no product card over the hero`);
    await p.evaluate(id => localStorage.setItem('20fit-cart', JSON.stringify({ [id]: { id, opts: [], qty: 2 } })), menuId);
    await p.reload({ waitUntil: 'load' }); await sleep(4500);
    let worst = 0;
    for (const y of [0, 120, 300, 600, 1200, 2400]) {
      await p.evaluate(y => window.scrollTo(0, y), y); await sleep(700);
      const r = await p.evaluate(() => {
        const bars = [...document.querySelectorAll('[data-cartbar],[data-orderbar]')].map(e => e.getBoundingClientRect()).filter(x => x.width);
        const bad = [...document.querySelectorAll('[data-avoid-bar]')].filter(el => {
          const s = getComputedStyle(el); if (el.classList.contains('fx-under-bar') || s.visibility === 'hidden' || Number(s.opacity) < .05) return false;
          const q = el.getBoundingClientRect(); if (!q.width) return false;
          return bars.some(b => q.left < b.right && q.right > b.left && q.top < b.bottom && q.bottom > b.top);
        }).map(el => (el.className || el.tagName) + '');
        return { bars: bars.length, bad };
      });
      if (y === 0) ok(r.bars >= 1, `${w}×${h}: cart bar shown`);
      worst = Math.max(worst, r.bad.length);
      if (r.bad.length) console.log('    overlap at y=' + y + ': ' + r.bad.join(', '));
    }
    ok(worst === 0, `${w}×${h}: no visible card under the bar at any scroll position`);
    await p.evaluate(() => window.scrollTo(0, 0)); await sleep(600);
    if (SHOT) await p.screenshot({ path: path.join(SHOT, `no-overlap-${w}.png`) });
    // cart emptied → the hero badges come back
    await p.evaluate(() => localStorage.setItem('20fit-cart', '{}')); await p.reload({ waitUntil: 'load' }); await sleep(4000);
    ok(await p.evaluate(() => [...document.querySelectorAll('[data-avoid-bar]')].some(e => !e.classList.contains('fx-under-bar') && e.getBoundingClientRect().width)), `${w}×${h}: cart emptied → hero badges visible`);
    await c.close();
  }
  await b.close();
  console.log(problems.length ? `\noverlap problems (${problems.length}):\n - ` + problems.join('\n - ') : '\nno overlap OK');
  process.exit(problems.length ? 1 : 0);
})();
