/*
 * Browser check of the customize options per product (spec pos-20fit 2026-11-30 opsi customize per produk):
 *  - a product the POS gives no options (smoothie) goes straight into the cart; a coffee opens the sheet with defaults
 *  - Hot hides Ice Level, Iced shows it; milk price adds to the total; a note is kept on the line
 *  - an old cart with options the product no longer offers is cleaned and the customer is told
 *  - Customize on a cart line edits it (same sheet, over the checkout); identical lines merge; the voucher is checked again
 *  - what is sent: only real choices (Temperature always) + the note
 *  - the 20FIT header logo never gets the white payment-logo box
 *
 *   python3 -m http.server 8092 --bind 127.0.0.1      (from the repo root)
 *   node tools/tests/menu_options.js [http://127.0.0.1:8092/] [screenshot folder]
 *
 * The options RPC and the voucher check are faked with page.route; no order or payment is ever made. The menu comes from
 * the real backend (read-only).
 */
const { chromium } = require('playwright');
const path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:8092/';
const SHOT = process.argv[3] || '';
const problems = [];
const ok = (c, m) => { if (c) console.log('  ✓ ' + m); else { problems.push(m); console.log('  ✗ ' + m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));

let LATTE = null, BANA = null, voucherBodies = [], SHOT_SOLD_OUT = false;
const ID = n => '00000000-0000-4000-8000-' + String(n).padStart(12, '0');
const O = { iced: ID(1), hot: ID(2), nIce: ID(3), lIce: ID(4), noIce: ID(5), nSug: ID(6), lSug: ID(7), noSug: ID(8), reg: ID(9), oat: ID(10), alm: ID(11), shot: ID(12) };
const lv = (what, labels) => Object.fromEntries(labels.map((l, i) => [l, { en: ['Normal', 'Less', 'None'][i], id: ['Normal', 'Sedikit', 'Tanpa'][i], en_line: l, id_line: [what + ' normal', what + ' sedikit', 'Tanpa ' + what.toLowerCase()][i] }]));
// the allowlist as the POS sends it (MenuOptions::webAllowlist): meta = till titles, words, kind, required, sold out
const latteGroups = (shotSoldOut) => [
  { group: 'Temperature', default: 'Iced', show_if: null, meta: { kind: 'temperature', required: true, title: { en: 'Temperature', id: 'Suhu' }, names: { Iced: { en: 'Iced', id: 'Dingin', en_line: 'Iced', id_line: 'Dingin' }, Hot: { en: 'Hot', id: 'Panas', en_line: 'Hot', id_line: 'Panas' } } },
    options: [{ id: O.iced, label: 'Iced', price: 0 }, { id: O.hot, label: 'Hot', price: 0 }] },
  { group: 'Ice Level', default: 'Normal ice', show_if: { group: 'Temperature', label: 'Iced' }, meta: { kind: 'ice', required: true, title: { en: 'Ice level', id: 'Level es' }, names: lv('Es', ['Normal ice', 'Less ice', 'No ice']) },
    options: [{ id: O.nIce, label: 'Normal ice', price: 0 }, { id: O.lIce, label: 'Less ice', price: 0 }, { id: O.noIce, label: 'No ice', price: 0 }] },
  { group: 'Sweetness', default: 'Normal sugar', show_if: null, meta: { kind: 'sweet', required: true, title: { en: 'Sugar level', id: 'Level gula' }, names: lv('Gula', ['Normal sugar', 'Less sugar', 'No sugar']) },
    options: [{ id: O.nSug, label: 'Normal sugar', price: 0 }, { id: O.lSug, label: 'Less sugar', price: 0 }, { id: O.noSug, label: 'No sugar', price: 0 }] },
  { group: 'Milk', default: 'Regular milk', show_if: null, meta: { kind: 'milk', required: true, title: { en: 'Milk', id: 'Susu' }, sold_out: ['Almond Milk'],
      names: { 'Regular milk': { en: 'Regular', id: 'Biasa', en_line: 'Regular milk', id_line: 'Susu biasa' }, 'Oat Milk': { en: 'Oat Milk', id: 'Oat Milk', en_line: 'Milk: Oat Milk', id_line: 'Susu: Oat Milk' }, 'Almond Milk': { en: 'Almond Milk', id: 'Almond Milk', en_line: 'Milk: Almond Milk', id_line: 'Susu: Almond Milk' } } },
    options: [{ id: O.reg, label: 'Regular milk', price: 0 }, { id: O.oat, label: 'Oat Milk', price: 13200 }, { id: O.alm, label: 'Almond Milk', price: 16500 }] },
  { group: 'Extra Shot', default: null, show_if: null, meta: { kind: 'addon', required: false, title: { en: 'Add-ons', id: 'Add-on' }, sold_out: shotSoldOut ? ['Extra Shot'] : [], names: { 'Extra Shot': { en: 'Extra Shot', id: 'Extra Shot', en_line: '+Extra Shot', id_line: '+Extra Shot' } } },
    options: [{ id: O.shot, label: 'Extra Shot', price: 11000 }] },
  { group: 'Whey Protein', default: null, show_if: null, meta: { kind: 'addon', required: false, title: { en: 'Add-ons', id: 'Add-on' }, sold_out: [], names: { 'Whey Protein': { en: 'Whey Protein', id: 'Whey Protein', en_line: '+Whey Protein', id_line: '+Whey Protein' } } },
    options: [{ id: ID(13), label: 'Whey Protein', price: 22000 }] },
];

async function fake(page) {
  await page.route('**/rest/v1/rpc/**', async r => {
    const name = r.request().url().split('/rpc/')[1].split('?')[0];
    const json = v => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(v) });
    if (name === 'cafe_get_web_menu') {
      const res = await r.fetch(); const body = await res.json();
      LATTE = (body.items || []).find(x => x.name === 'Latte'); BANA = (body.items || []).find(x => x.name === 'Bana Berry');
      return r.fulfill({ response: res, json: body });
    }
    if (['cafe_get_web_menu_text', 'cafe_get_web_config', 'cafe_get_slot_availability'].includes(name)) return r.continue();
    if (name === 'cafe_get_web_menu_options') return json([LATTE && { id: LATTE.id, groups: latteGroups(SHOT_SOLD_OUT) }, BANA && { id: BANA.id, groups: [] }].filter(Boolean));
    let b = {}; try { b = JSON.parse(r.request().postData() || '{}'); } catch (e) {}
    if (name === 'cafe_check_voucher') { voucherBodies.push(b); return json({ ok: false, message: 'Voucher tidak ditemukan' }); }
    if (name === 'cafe_get_my_orders') return json([]);
    return json(null);
  });
  await page.route('https://admin.20fit.id/**', r => r.fulfill({ status: 204, body: '' }));
}

const cart = p => p.evaluate(() => JSON.parse(localStorage.getItem('20fit-cart') || '{}'));
const sheetOpen = p => p.locator('.fx-optsheet').isVisible();
const sheetText = p => p.locator('.fx-optsheet').innerText();
const chip = (p, label) => p.locator('.fx-optsheet button', { hasText: new RegExp('^\\s*' + label.replace(/[+]/g, '\\+'), 'i') }).first();

async function addOnCard(p, name) {
  // FULL MENU card: the name, then "+ Add" (or the stepper's "+" once in the cart) in .fx-full-act
  const card = p.locator(`xpath=//div[normalize-space()='${name}']/parent::div[.//div[contains(@class,'fx-full-act')]]`).first();
  const btn = card.locator('.fx-full-act button').last();
  await btn.scrollIntoViewIfNeeded(); await btn.click();
}

(async () => {
  const b = await chromium.launch();
  for (const w of [390, 1280]) {
    console.log(`\n— ${w}px`);
    voucherBodies = [];
    const c = await b.newContext({ viewport: { width: w, height: w === 390 ? 844 : 860 } });
    const p = await c.newPage();
    p.on('pageerror', e => problems.push(`${w}: page error ${e.message}`));
    await fake(p);
    // an old cart: Bana Berry with an option of the old global add-on groups (e.g. "Less Ice")
    await p.addInitScript(() => { try { if (window.top !== window || sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); localStorage.setItem('20fit-lang', 'en'); } catch (e) {} });
    await p.goto(BASE, { waitUntil: 'load' });
    await sleep(4500);
    ok(LATTE && BANA, 'menu has Latte + Bana Berry');
    // re-seed the old line with the real Bana Berry id, then reload so the clean-up runs on start
    await p.evaluate(id => localStorage.setItem('20fit-cart', JSON.stringify({ [id + '~11111111-1111-4111-8111-111111111111']: { id, opts: ['11111111-1111-4111-8111-111111111111'], qty: 1 } })), BANA.id);
    await p.reload({ waitUntil: 'load' });
    let told = false; for (let i = 0; i < 40 && !told; i++) { await sleep(200); told = /Some options were updated/i.test(await p.locator('body').innerText()); }
    await sleep(1000);
    const c0 = await cart(p);
    ok(Object.values(c0).length === 1 && Object.values(c0)[0].opts.length === 0, 'old smoothie option dropped from the cart');
    ok(told, 'customer told: "Some options were updated…"');

    // header logo: no white box, also after the checkout loaded
    await p.evaluate(() => { location.hash = '#menu'; }); await sleep(1500);
    // smoothie: straight into the cart, no sheet
    await addOnCard(p, 'Bana Berry'); await sleep(500);
    ok(!(await sheetOpen(p)), 'smoothie (note only): + Add goes straight to the cart');
    ok(Object.values(await cart(p)).reduce((a, l) => a + (l.id === BANA.id ? l.qty : 0), 0) === 2, 'smoothie qty 2 in the cart');

    // latte: the sheet with defaults
    await addOnCard(p, 'Latte'); await sleep(600);
    ok(await sheetOpen(p), 'coffee: + Add opens the sheet');
    let t = await sheetText(p);
    ok(/TEMPERATURE · REQUIRED/i.test(t) && /ICE LEVEL · REQUIRED/i.test(t) && /SUGAR LEVEL · REQUIRED/i.test(t) && /MILK · REQUIRED/i.test(t) && /ADD-ONS · OPTIONAL/i.test(t), 'sections as at the till, with Required / Optional: Temperature, Ice level, Sugar level, Milk, Add-ons');
    ok((t.match(/ADD-ONS/gi) || []).length === 1 && /Extra Shot/.test(t) && /Whey Protein/.test(t), 'all add-ons in one Add-ons section');
    ok(await chip(p, 'Almond Milk').isDisabled() && /Almond Milk · Sold out/i.test(t), 'sold-out milk greyed out "Sold out", cannot be chosen');
    ok(/Notes/i.test(t), 'sheet has Notes');
    ok((await chip(p, 'Iced').getAttribute('aria-pressed')) === 'true' && (await chip(p, 'Regular').getAttribute('aria-pressed')) === 'true', 'defaults chosen as at the till (Iced, Regular)');
    await chip(p, 'Hot').click(); await sleep(250);
    ok(!/ICE LEVEL/i.test(await sheetText(p)), 'Hot → Ice Level hidden');
    await chip(p, 'Iced').click(); await sleep(250);
    ok(/ICE LEVEL/i.test(await sheetText(p)), 'Iced → Ice Level back');
    await chip(p, 'Less').first().click(); await chip(p, 'Oat Milk').click(); await chip(p, 'Extra Shot').click(); await sleep(250);
    const price = Number(LATTE.price_display || LATTE.price) + 13200 + 11000;
    const st = (await sheetText(p)).replace(/\./g, '').replace(/RP/g, 'Rp');
    ok(st.includes('Rp' + price), 'total = latte + oat + shot (Rp' + price + ')' + (st.includes('Rp' + price) ? '' : ' — sheet: ' + JSON.stringify(st)));
    await chip(p, 'Extra Shot').click(); await sleep(200);
    ok((await chip(p, 'Extra Shot').getAttribute('aria-pressed')) === 'false', 'optional Extra Shot can be removed again');
    await p.locator('.fx-optsheet input').fill('extra hot please');
    if (SHOT) await p.screenshot({ path: path.join(SHOT, `opt-sheet-latte-${w}.png`) });
    await p.locator('.fx-optsheet button', { hasText: /add to cart/i }).click(); await sleep(500);
    let lines = Object.values(await cart(p)).filter(l => l.id === LATTE.id);
    ok(lines.length === 1 && lines[0].opts.includes(O.lIce) && lines[0].opts.includes(O.oat) && lines[0].opts.includes(O.iced) && lines[0].note === 'extra hot please', 'line saved with Iced, Less ice, Oat, note');
    // a second, plain latte = its own line
    await addOnCard(p, 'Latte'); await sleep(500);
    ok(!/extra hot/.test(await p.locator('.fx-optsheet input').inputValue()), 'next sheet starts clean (defaults, no note)');
    await p.locator('.fx-optsheet button', { hasText: /add to cart/i }).click(); await sleep(400);
    ok(Object.values(await cart(p)).filter(l => l.id === LATTE.id).length === 2, 'different choices = separate lines');

    // checkout: Customize the plain latte into the same choices as the first → merged
    await p.evaluate(() => { location.hash = ''; }); await sleep(300);
    await p.locator('[data-cartbar] button, [data-cartbar]').first().click(); await sleep(1500);
    let body = await p.locator('body').innerText();
    ok(/Iced · Less ice · Normal sugar · Milk: Oat Milk \(\+Rp13\.200\)/i.test(body), 'cart row in the till words: "Iced · Less ice · Normal sugar · Milk: Oat Milk (+Rp13.200)"');
    ok(/Note: extra hot please/i.test(body), 'cart row shows the note');
    // a voucher applied → re-checked after the edit
    const promo = p.locator('input[placeholder*="oucher" i], input[placeholder*="code" i]').first();
    if (await promo.count()) { await promo.fill('TESTONLY'); const ap = p.locator('button', { hasText: /^apply$/i }).first(); if (await ap.count()) { await ap.click(); await sleep(800); } }
    const before = voucherBodies.length;
    const customs = p.locator('button', { hasText: /Customize/ });
    ok((await customs.count()) >= 2 && /Add note/i.test(body), 'Customize on coffee lines, Add note on the smoothie');
    if (SHOT) await p.screenshot({ path: path.join(SHOT, `opt-cart-${w}.png`), fullPage: false });
    // the plain latte line is the one without a note line: click the last Customize
    await customs.nth((await customs.count()) - 1).click(); await sleep(700);
    ok(await sheetOpen(p), 'Customize opens the sheet over the checkout');
    const z = await p.evaluate(() => { const s = document.querySelector('.fx-optsheet'); return Number(getComputedStyle(s.parentElement).zIndex) || 0; });
    ok(z >= 100, 'sheet is above the checkout (z ' + z + ')');
    await chip(p, 'Less').first().click(); await chip(p, 'Oat Milk').click();
    await p.locator('.fx-optsheet input').fill('extra hot please');
    await p.locator('.fx-optsheet button', { hasText: /^\s*save/i }).click(); await sleep(1200);
    lines = Object.values(await cart(p)).filter(l => l.id === LATTE.id);
    ok(lines.length === 1 && lines[0].qty === 2, 'identical lines merged (1 line, qty 2)');
    if (before > 0) ok(voucherBodies.length > before, 'voucher checked again after the edit');
    const last = voucherBodies[voucherBodies.length - 1];
    if (last) {
      const it = (last.p_items || last.items || []).find(i => i.menu_id === LATTE.id) || {};
      ok(JSON.stringify((it.addon_option_ids || []).slice().sort()) === JSON.stringify([O.iced, O.lIce, O.nSug, O.oat].sort()), 'sent: every choice the till stores (Iced, Less ice, Normal sugar, Oat; not Regular milk)');
    }
    // ID: the till's own words
    await p.evaluate(() => { localStorage.setItem('20fit-lang', 'id'); });
    SHOT_SOLD_OUT = true;
    await p.evaluate(() => { location.hash = '#menu'; }); await p.reload({ waitUntil: 'load' }); await sleep(4500);
    await p.evaluate(() => { if (location.hash !== '#menu') location.hash = '#menu'; }); await sleep(1200);
    const c1 = Object.values(await cart(p));
    ok(c1.every(l => !l.opts.includes(O.shot)), 'shot marked sold out at the POS: dropped from old cart lines');
    await addOnCard(p, 'Latte'); await sleep(700);
    t = await sheetText(p);
    ok(/SUHU · WAJIB/i.test(t) && /LEVEL ES · WAJIB/i.test(t) && /LEVEL GULA/i.test(t) && /SUSU · WAJIB/i.test(t) && /ADD-ON · OPSIONAL/i.test(t), 'ID sections = till titles (Suhu, Level es, Level gula, Susu, Add-on)');
    ok(/Dingin/.test(t) && /Sedikit/.test(t) && /Tanpa/.test(t) && /Biasa/.test(t), 'ID chips = till chips (Dingin, Sedikit, Tanpa, Biasa)');
    ok(await chip(p, 'Extra Shot').isDisabled(), 'sold-out Extra Shot cannot be chosen');
    if (SHOT) await p.screenshot({ path: path.join(SHOT, `opt-sheet-latte-id-${w}.png`) });
    SHOT_SOLD_OUT = false;
    // header logo transparent with the checkout loaded
    const logo = await p.evaluate(() => { const l = document.querySelector('header .fx-logo, .fx-header .fx-logo'); return l ? getComputedStyle(l).backgroundColor : 'none'; });
    ok(logo === 'rgba(0, 0, 0, 0)' || logo === 'none', 'header logo has no white background (' + logo + ')');
    await c.close();
  }
  await b.close();
  console.log(problems.length ? `\nmenu options problems (${problems.length}):\n - ` + problems.join('\n - ') : '\nmenu options flow OK');
  process.exit(problems.length ? 1 : 0);
})();
