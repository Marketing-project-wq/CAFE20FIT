/*
 * Browser check of the e-receipt fields on the checkout: "Email (for your receipt)" is optional (pay without it),
 * a typed email must be valid, the separate "Send me promos from 20FIT" checkbox shows only with a valid email and is
 * unticked by default, and the order sent to the admin API carries customer_email + marketing_opt_in. EN + ID, 390 px.
 * Exit code 1 on any problem.
 *
 *   python3 -m http.server 8095 --bind 127.0.0.1      (from the repo root)
 *   node tools/tests/receipt_email.js [http://127.0.0.1:8095/] [screenshot folder]
 *
 * The order / payment calls are faked with page.route: no real order or payment is ever made. The menu and config
 * come from the real backend (read-only).
 */
const { chromium } = require('playwright');
const path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:8095/';
const SHOT = process.argv[3] || '';
const problems = [];
const ok = (c, m) => { if (c) console.log('  ✓ ' + m); else { problems.push(m); console.log('  ✗ ' + m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sent = [];

async function fake(page) {
  await page.route('**/rest/v1/rpc/**', async r => {
    const name = r.request().url().split('/rpc/')[1].split('?')[0];
    if (['cafe_get_web_menu', 'cafe_get_web_menu_text', 'cafe_get_web_config', 'cafe_get_slot_availability'].includes(name)) return r.continue();
    const json = v => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(v) });
    if (name === 'cafe_get_my_orders') return json([]);
    if (name === 'cafe_check_voucher') return json({ ok: false });
    return r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ code: 'P0001', message: 'not faked: ' + name }) });
  });
  await page.route('https://admin.20fit.id/**', async r => {
    const u = new URL(r.request().url());
    if (u.pathname === '/api/cafe/order') {
      sent.push(JSON.parse(r.request().postData() || '{}'));
      // refuse: the test only needs the request body, no order exists afterwards
      return r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ error: 'test only' }) });
    }
    return r.fulfill({ status: 204, body: '' });
  });
}

async function open(b, lang, customer) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  const p = await c.newPage();
  p.on('pageerror', e => problems.push(`${lang}: page error ${e.message}`));
  await fake(p);
  await p.addInitScript(([lang, customer]) => {
    if (window.top !== window || sessionStorage.getItem('__init')) return;
    sessionStorage.setItem('__init', '1');
    localStorage.setItem('20fit-lang', lang);
    localStorage.setItem('20fit-customer', JSON.stringify(customer));
  }, [lang, customer]);
  await p.goto(BASE, { waitUntil: 'load' });
  await p.waitForFunction(() => window.CafeApi && document.querySelector('.fx-header'), null, { timeout: 20000 });
  const drink = await p.evaluate(() => window.CafeApi.getMenu().then(r => (r.items || []).find(i => i.available !== false && !(i.addons || []).length) || r.items[0]));
  await p.evaluate(d => window.CafeApi.cartSet({ [d.id]: { id: d.id, opts: [], qty: 1 } }), drink);
  await p.waitForSelector('[data-cartbar]', { timeout: 10000 }); await p.click('[data-cartbar]');
  await p.locator('input[type=email]').first().waitFor({ timeout: 15000 });
  return { c, p };
}
const details = p => p.locator('input[type=email]').first().evaluate(e => e.closest('div').innerText);
const locked = p => p.evaluate(() => /first to choose a payment method|dulu untuk memilih metode pembayaran/i.test(document.body.innerText));
const optIn = p => p.locator('[data-optin]');
async function pay(p) {
  const q = p.locator('button').filter({ hasText: /^\s*QRIS/ }).first(); await q.waitFor({ timeout: 15000 }); await q.click();
  await p.locator('button').filter({ hasText: /continue to pay|lanjut bayar/i }).last().click();
  await p.locator('button').filter({ hasText: /yes, continue|ya, lanjut/i }).first().click();
  for (let i = 0; i < 40 && !sent.length; i++) await sleep(250);
  return sent.shift();
}

(async () => {
  const b = await chromium.launch();
  console.log('1 · EN, no email: optional, pay works, no promo flag');
  {
    const { c, p } = await open(b, 'en', { name: 'Rani Test', phone: '081234567890', email: '' });
    let t = await details(p);
    ok(/Email \(for your receipt\)/.test(t), 'label "Email (for your receipt)"');
    ok(!(await optIn(p).count()), 'promo checkbox hidden without an email');
    ok(!(await locked(p)), 'payment methods open without an email');
    if (SHOT) await p.locator('input[type=email]').first().evaluate(e => e.closest('div').scrollIntoView({ block: 'center' }));
    if (SHOT) await p.screenshot({ path: path.join(SHOT, 'web-receipt-noemail-en.png') });
    const body = await pay(p);
    ok(body && body.customer_email === '' && body.marketing_opt_in === false, 'order without email: customer_email "" + marketing_opt_in false (' + JSON.stringify(body && [body.customer_email, body.marketing_opt_in]) + ')');
    await c.close();
  }
  console.log('2 · EN, invalid → valid email, checkbox unticked by default, tick → opt-in');
  {
    const { c, p } = await open(b, 'en', { name: 'Rani Test', phone: '081234567890', email: '' });
    const inp = p.locator('input[type=email]').first();
    await inp.fill('rani@'); await sleep(300);
    ok(/valid email/i.test(await details(p)), 'invalid email shows the error');
    ok(await locked(p), 'invalid email locks the payment methods');
    ok(!(await optIn(p).count()), 'no promo checkbox for an invalid email');
    await inp.fill('rani@example.com'); await sleep(300);
    ok(!(await locked(p)), 'valid email unlocks the payment methods');
    ok(await optIn(p).count() === 1 && (await optIn(p).getAttribute('aria-checked')) === 'false', 'promo checkbox shown, unticked by default');
    ok(/Send me promos from 20FIT/.test(await optIn(p).innerText()), 'checkbox text "Send me promos from 20FIT"');
    if (SHOT) { await inp.evaluate(e => e.closest('div').scrollIntoView({ block: 'center' })); await p.screenshot({ path: path.join(SHOT, 'web-receipt-email-en.png') }); }
    let body = await pay(p);
    ok(body && body.customer_email === 'rani@example.com' && body.marketing_opt_in === false, 'email without the tick: marketing_opt_in false');
    const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('20fit-customer') || '{}').email);
    ok(saved === undefined || saved === '' || saved === 'rani@example.com', 'email remembered on this phone only after an order (' + saved + ')');
    await p.keyboard.press('Escape').catch(() => {});
    await c.close();
  }
  console.log('3 · ID, email remembered from this phone, tick the promo box');
  {
    const { c, p } = await open(b, 'id', { name: 'Rani Test', phone: '081234567890', email: 'rani@example.com' });
    const t = await details(p);
    ok(/Email \(untuk struk\)/.test(t), 'label "Email (untuk struk)"');
    ok((await p.locator('input[type=email]').first().inputValue()) === 'rani@example.com', 'remembered email prefilled');
    ok(/Kirimi saya promo dari 20FIT/.test(await optIn(p).innerText()) && (await optIn(p).getAttribute('aria-checked')) === 'false', 'ID checkbox text, unticked even with a remembered email');
    await optIn(p).click(); await sleep(200);
    ok((await optIn(p).getAttribute('aria-checked')) === 'true', 'tick → aria-checked true');
    if (SHOT) { await optIn(p).scrollIntoViewIfNeeded(); await p.screenshot({ path: path.join(SHOT, 'web-receipt-optin-id.png') }); }
    const body = await pay(p);
    ok(body && body.customer_email === 'rani@example.com' && body.marketing_opt_in === true && body.language === 'id', 'order carries the email, marketing_opt_in true, language id');
    await c.close();
  }
  await b.close();
  console.log(problems.length ? `\n${problems.length} problem(s)` : '\nall good');
  process.exit(problems.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
