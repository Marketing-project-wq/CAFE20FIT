/*
 * Product viewer category filter (developer 2026-12-01: on mobile the chips ALL / COFFEE / SIGNATURE / … looked like
 * all there was). While chips sit off screen the row fades out on the right and shows a "›" button; scrolled, the
 * left edge fades too; at the end the button goes away; the chosen category is scrolled into view. On a wide screen
 * where everything fits: no fade, no button.
 *
 *   python3 -m http.server 8094 --bind 127.0.0.1      (from the repo root)
 *   node tools/tests/viewer_tabs.js [http://127.0.0.1:8094/] [screenshot folder]
 * Read-only: the menu comes from the real backend; nothing is ordered.
 */
const { chromium } = require('playwright');
const path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:8094/';
const SHOT = process.argv[3] || '';
const problems = [];
const ok = (c, m) => { if (c) console.log('  ✓ ' + m); else { problems.push(m); console.log('  ✗ ' + m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const state = p => p.evaluate(() => {
  const w = document.querySelector('.fx-vwrap'); if (!w) return null;
  const row = w.querySelector('.fx-vtabs'), more = w.querySelector('.fx-tabs-more'), cs = getComputedStyle(row);
  const on = row.querySelector('[aria-selected="true"]'), rr = row.getBoundingClientRect(), cr = on && on.getBoundingClientRect();
  return { more: !!more && getComputedStyle(more).display !== 'none', fade: (cs.maskImage || cs.webkitMaskImage || 'none') !== 'none',
    scrolled: w.classList.contains('fx-scrolled'), overflow: row.scrollWidth > row.clientWidth + 1,
    onVisible: !!cr && cr.left >= rr.left - 1 && cr.right <= rr.right - (more && getComputedStyle(more).display !== 'none' ? 30 : 0), on: on && on.textContent.trim(),
    chips: [...row.querySelectorAll('button')].map(x => x.textContent.trim()) };
});

async function openViewer(p) {
  const name = await p.evaluate(() => (JSON.parse(localStorage.getItem('20fit-menu-cache-v2') || 'null') || {}).items[0].name);
  const el = p.locator(`text=${name}`).first(); await el.scrollIntoViewIfNeeded(); await el.click(); await sleep(1500);
}

(async () => {
  const b = await chromium.launch();
  // phone: the chips do not fit
  let c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage();
  await p.route('https://admin.20fit.id/**', r => r.fulfill({ status: 204, body: '' }));
  await p.goto(BASE, { waitUntil: 'load' }); await sleep(5000);
  await openViewer(p);
  let s = await state(p);
  ok(s && s.overflow, '390: viewer filter is wider than the screen (' + (s && s.chips.length) + ' chips)');
  ok(s && s.fade && s.more, '390: right edge fades and the › button shows');
  ok(s && !s.scrolled, '390: at the start no left fade');
  if (SHOT) await p.screenshot({ path: path.join(SHOT, 'viewer-tabs-390-start.png') });
  await p.locator('.fx-vwrap .fx-tabs-more').click(); await sleep(900);
  s = await state(p);
  ok(s.scrolled, '390: › scrolls the chips, left edge fades');
  for (let i = 0; i < 8 && s.more; i++) { await p.locator('.fx-vwrap .fx-tabs-more').click(); await sleep(700); s = await state(p); }
  ok(!s.more, '390: at the end the › button goes away');
  // pick the last category, close, pick the first: the chosen chip is brought into view each time
  const last = s.chips[s.chips.length - 1];
  await p.locator('.fx-vtabs button', { hasText: last }).click(); await sleep(900);
  s = await state(p); ok(s.on === last && s.onVisible, '390: last category chosen and visible (' + s.on + ')');
  await p.evaluate(() => { const r = document.querySelector('.fx-vtabs'); r.scrollTo({ left: 0 }); }); await sleep(300);
  await p.locator('.fx-vwrap .fx-tabs-more').click(); await sleep(900);
  await p.locator('.fx-vtabs button').nth(1).click(); await sleep(900);
  s = await state(p); ok(s.onVisible, '390: picked "' + s.on + '" is in view');
  if (SHOT) await p.screenshot({ path: path.join(SHOT, 'viewer-tabs-390-picked.png') });
  await c.close();
  // desktop: everything fits
  c = await b.newContext({ viewport: { width: 1440, height: 900 } }); p = await c.newPage();
  await p.route('https://admin.20fit.id/**', r => r.fulfill({ status: 204, body: '' }));
  await p.goto(BASE, { waitUntil: 'load' }); await sleep(5000);
  await openViewer(p);
  s = await state(p);
  ok(s && !s.overflow && !s.more && !s.fade, '1440: all chips fit, no fade and no › button');
  if (SHOT) await p.screenshot({ path: path.join(SHOT, 'viewer-tabs-1440.png') });
  await c.close();
  await b.close();
  console.log(problems.length ? `\nviewer filter problems (${problems.length}):\n - ` + problems.join('\n - ') : '\nviewer filter OK');
  process.exit(problems.length ? 1 : 0);
})();
