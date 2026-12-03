/*
 * The drinks in the 3D story's last step ("Filled to fuel your day") are real menu products (developer 2026-12-03:
 * "jangan sampai minuman yang ditampilan aslinya enggak ada di menu"): cycling through them shows only names that are
 * on the web menu and not sold out, and ORDER NOW opens the product on show.
 *
 *   python3 -m http.server 8094 --bind 127.0.0.1      (from the repo root)
 *   node tools/tests/hero_drinks.js [http://127.0.0.1:8094/] [screenshot.png]
 * Read-only: the menu comes from the real backend; nothing is ordered.
 */
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8094/';
const SHOT = process.argv[3] || '';
const problems = [];
const ok = (c, m) => { if (c) console.log('  ✓ ' + m); else { problems.push(m); console.log('  ✗ ' + m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const norm = s => String(s || '').replace(/\*+$/, '').trim().toUpperCase();

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
    await p.route('https://admin.20fit.id/**', r => r.fulfill({ status: 204, body: '' }));
    await p.goto(BASE, { waitUntil: 'load' }); await sleep(4000);
    const menu = await p.evaluate(() => window.CafeApi.getMenu().then(r => r.items.map(i => ({ id: i.id, name: i.name, available: i.available !== false }))));
    const avail = new Set(menu.filter(m => m.available).map(m => norm(m.name)));
    // scroll to the end of the story track (the finished drink)
    await p.evaluate(() => { const t = [...document.querySelectorAll('section')].find(e => e.offsetHeight > window.innerHeight * 3 && e.querySelector('canvas')); const top = t.getBoundingClientRect().top + window.scrollY; window.scrollTo(0, top + (t.offsetHeight - window.innerHeight) * 0.97); });
    const nameSel = 'span[style*="font-size:19px"]';
    const name = () => p.evaluate(sel => { const v = [...document.querySelectorAll('span')].filter(s => s.offsetParent && /font-size: 19px/.test(s.getAttribute('style') || '') && /Barlow/.test(s.getAttribute('style') || '')); return v.length ? v[0].innerText : ''; }, nameSel);
    let first = ''; for (let i = 0; i < 40 && !first; i++) { await sleep(250); first = await name(); }
    ok(!!first, `${w}×${h}: drink switcher shows a drink (${first || '-'})`);
    const seen = [first];
    const next = p.locator('button[aria-label="Next drink"]').filter({ visible: true }).first();
    for (let i = 0; i < 8; i++) { await next.click().catch(() => {}); await sleep(1700); const n = await name(); if (n && n !== seen[seen.length - 1]) seen.push(n); }
    const uniq = [...new Set(seen)];
    console.log('    drinks:', uniq.join(' · '));
    for (const n of uniq) ok(avail.has(norm(n)), `${w}×${h}: "${n}" is on the menu and available`);
    ok(!uniq.some(n => /matcha/i.test(n)), `${w}×${h}: no Matcha Latte (not on the menu)`);
    if (SHOT && w === 390) await p.screenshot({ path: SHOT });
    // ORDER NOW → the product on show opens (product viewer with that name)
    const cur = await name();
    // the ORDER NOW of the drink step (inside the story section)
    await p.evaluate(() => { const sec = [...document.querySelectorAll('section')].find(e => e.querySelector('canvas')); const btn = [...sec.querySelectorAll('button')].find(x => x.offsetParent && /order now/i.test(x.innerText)); btn.click(); });
    await sleep(1500);
    const opened = await p.evaluate(n => [...document.querySelectorAll('h1,h2,h3,div,span')].some(e => e.offsetParent && e.children.length === 0 && e.innerText.trim().toUpperCase().replace(/\*+$/, '') === n), norm(cur));
    ok(opened, `${w}×${h}: ORDER NOW opens "${cur}"`);
    await p.close();
  }
  await b.close();
  console.log(problems.length ? `\n${problems.length} problem(s)` : '\nall good'); process.exit(problems.length ? 1 : 0);
})();
