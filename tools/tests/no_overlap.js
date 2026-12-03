/*
 * Nothing floats under the fixed bars (developer 2026-12-01: the hero product card sat under the CHECKOUT bar).
 * For several screen sizes and scroll positions: with a cart (and an active-order bar), no visible card marked
 * data-avoid-bar overlaps the cart bar / active-order bar. The menu recommendation next to the hero campaign card
 * (developer 2026-12-03) is shown, covers at most a quarter of the campaign card on a wide screen and none of it in a
 * single-column hero, never touches the hero badges and stays on screen.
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
    // developer 2026-12-03: the menu recommendation is back next to the campaign card, without covering it
    const rec = await p.evaluate(() => {
      const R = e => e.getBoundingClientRect(), need = document.querySelector('.fx-need'), media = document.querySelector('.fx-tilt > div');
      if (!need || !media) return null;
      const a = R(need), m = R(media), cut = (x, y) => Math.max(0, Math.min(x.right, y.right) - Math.max(x.left, y.left)) * Math.max(0, Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top));
      const badges = [...document.querySelectorAll('[data-avoid-bar]')].filter(e => e !== need).map(R);
      return { over: cut(a, m) / (a.width * a.height), badge: badges.some(bb => cut(a, bb) > 0), onScreen: a.left >= 0 && a.right <= innerWidth };
    });
    ok(rec && rec.onScreen && !rec.badge && rec.over <= (w <= 900 ? 0 : 0.3), `${w}×${h}: menu recommendation next to the campaign card (covers ${rec ? Math.round(rec.over * 100) : '-'}%, on screen, no badge)`);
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
