/*
 * Browser check: no raw template text ({{ … }}, i18n key names) on the customer pages, in EN and ID, and the tab
 * title / <html lang> follow the language. Exit code 1 on any problem.
 *
 *   python3 -m http.server 8090 --bind 127.0.0.1      (from the repo root)
 *   node tools/tests/no_raw_template.js [http://127.0.0.1:8090/]
 *
 * The menu comes from the real backend (read-only). Order data is faked (page.route), no order is ever placed.
 */
const { chromium } = require('playwright');
const URL = process.argv[2] || 'http://127.0.0.1:8090/';
const RAW = /\{\{|\}\}|\b(?:home|co|api|st|os|meta)_[a-z0-9]+(?:_[a-z0-9]+)*\b|\bt\.[a-z]+_[a-z0-9_]+/;
const problems = [];
const fakeOrder = { code: 'CAFE-TEST1', type: 'pickup', order_origin: 'table', table_label: 'Meja 7', status: 'ready', payment_status: 'paid', payment_method: 'qris',
  customer_name: 'Rani', total: 34000, subtotal: 34000, created_at: new Date().toISOString(), queue_code: 'A23', items: [{ name: 'Shakerato', qty: 1, subtotal: 34000 }] };

async function check(p, where, lang) {
  const r = await p.evaluate(() => ({ text: document.body.innerText, title: document.title, lang: document.documentElement.lang,
    attrs: [...document.querySelectorAll('[aria-label],[placeholder],[title],img[alt]')].map(e => [e.getAttribute('aria-label'), e.getAttribute('placeholder'), e.getAttribute('title'), e.getAttribute('alt')].filter(Boolean).join(' ')).join('\n') }));
  for (const [what, v] of [['text', r.text], ['title', r.title], ['attributes', r.attrs]]) {
    const m = v.match(RAW); if (m) problems.push(`${lang} ${where} ${what}: "${m[0]}" …${v.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\n/g, ' ')}…`);
  }
  if (r.lang !== lang) problems.push(`${lang} ${where}: <html lang="${r.lang}">`);
  const want = lang === 'id' ? '20FIT Cafe — Pesan Online' : '20FIT Cafe — Order Online';
  if (r.title !== want) problems.push(`${lang} ${where}: title "${r.title}" (want "${want}")`);
}

(async () => {
  const b = await chromium.launch();
  for (const lang of ['en', 'id']) {
    for (const [vp, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
      const c = await b.newContext({ viewport: { width: w, height: h } }); const p = await c.newPage();
      p.on('pageerror', e => problems.push(`${lang} ${vp} page error: ${e.message}`));
      await p.route('**/rpc/cafe_get_my_orders', r => r.fulfill({ json: [fakeOrder] }));
      await p.addInitScript(([l, o]) => { try { if (window.top === window) { if (l === 'id') localStorage.setItem('20fit-lang', 'id');
        localStorage.setItem('20fit-order-refs', JSON.stringify([{ code: o.code, token: 'tok', kind: 'order', lang: l, created_at: o.created_at }])); } } catch (e) {} }, [lang, fakeOrder]);
      await p.goto(URL, { waitUntil: 'load' }); await p.waitForTimeout(5000);
      if (!(await p.$('link[rel="icon"]'))) problems.push(`${lang} ${vp}: no favicon link`);
      const H = await p.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 800) { await p.evaluate(yy => scrollTo(0, yy), y); await p.waitForTimeout(120); }
      await check(p, vp + ' landing', lang);
      // FULL MENU (the "Menu" link of the header, present at every width) → add a product → cart / checkout
      await p.evaluate(() => scrollTo(0, 0)); await p.locator('.fx-nav button').first().click(); await p.waitForTimeout(1500);
      await check(p, vp + ' full menu', lang);
      const add = p.locator('[role="dialog"] button').filter({ hasText: /^\s*\+\s*(add|tambah)\s*$/i }).first();
      if (await add.count()) { await add.click({ timeout: 8000 }); await p.waitForTimeout(800); }
      // a product with add-ons opens the add-on sheet first: check it, then Add to cart
      if (await p.locator('.fx-optsheet').count()) { await check(p, vp + ' add-on sheet', lang); await p.locator('.fx-optsheet button').last().click(); await p.waitForTimeout(800); }
      const co = p.locator('button, [role="button"], a').filter({ hasText: /checkout ›/i }).last();
      if (await co.count()) { await co.click({ timeout: 8000, force: true }); await p.waitForTimeout(2000); await check(p, vp + ' cart', lang); }
      else problems.push(`${lang} ${vp}: could not open the cart`);
      // Purchase History with a READY table order (status labels in the order's language)
      await p.goto(URL, { waitUntil: 'load' }); await p.waitForTimeout(4000);
      await p.locator('.fx-nav button').last().click(); await p.waitForTimeout(2500);
      await check(p, vp + ' history', lang);
      const hist = await p.evaluate(() => document.body.innerText);
      const ready = lang === 'id' ? /silakan ambil di counter/i : /pick it up at the counter/i;
      if (!ready.test(hist)) problems.push(`${lang} ${vp} history: READY text for a table order not found`);
      // switch language → title + lang follow
      const other = lang === 'en' ? 'id' : 'en';
      await p.evaluate(l => window.I18N.set(l), other); await p.waitForTimeout(500);
      const t2 = await p.evaluate(() => [document.title, document.documentElement.lang]);
      if (t2[1] !== other || t2[0] !== (other === 'id' ? '20FIT Cafe — Pesan Online' : '20FIT Cafe — Order Online')) problems.push(`${lang}→${other} ${vp}: title/lang did not follow (${t2.join(' / ')})`);
      await c.close();
    }
  }
  await b.close();
  if (problems.length) { console.log('✗ raw template / language problems:\n  ' + problems.join('\n  ')); process.exit(1); }
  console.log('✓ no raw template text in EN and ID (landing, full menu, cart, history); title + <html lang> follow the language');
})();
