/*
 * Browser check of the order status flow: payment → #order/{CODE}, Back → homepage + active-order bar, live statuses
 * (paid / waiting for claim / in queue / being made / ready / completed), READY signals (title blink while hidden,
 * browser notification when allowed, once per order), My Orders tabs, two active orders, reload, no token, EN + ID,
 * reduced motion, 390 px and 1440 px. Exit code 1 on any problem.
 *
 *   python3 -m http.server 8092 --bind 127.0.0.1      (from the repo root)
 *   node tools/tests/order_status.js [http://127.0.0.1:8092/] [screenshot folder]
 *
 * Every order / payment / status call is faked with page.route (admin.20fit.id and the order RPCs): no real order or
 * payment is ever made. The menu, config and slots come from the real backend (read-only).
 */
const { chromium } = require('playwright');
const path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:8092/';
const SHOT = process.argv[3] || '';
const problems = [];
const ok = (c, m) => { if (c) console.log('  ✓ ' + m); else { problems.push(m); console.log('  ✗ ' + m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TITLE_EN = '20FIT Cafe — Order Online';

// ---------- fake backend (orders live here, the page only sees them through the faked calls) ----------
const orders = {}; const calls = []; let seq = 0; let menuNames = {};
const iso = () => new Date().toISOString();
function make(code, o) {
  return (orders[code] = Object.assign({ kind: 'order', code, token: 'tok-' + code, type: 'pickup', status: 'pending_payment', payment_status: 'pending', payment_method: 'qris', is_open: true,
    customer_name: 'Rani', created_at: iso(), updated_at: iso(), paid_at: null, subtotal: 34000, service_charge: 0, ppn: 0, delivery_fee: 0, total: 34000,
    items: [{ name: 'Shakerato', qty: 1, price: 34000, subtotal: 34000, options: null }], timeline: [{ to: 'pending_payment', at: iso() }],
    order_origin: 'grab', table_label: null, queue_code: null, queued_at: null }, o || {}));
}
function set(code, status, extra) {
  const o = orders[code]; o.status = status; o.updated_at = iso();
  if (status !== 'pending_payment' && status !== 'cancelled') { o.payment_status = 'paid'; o.paid_at = o.paid_at || iso(); }
  o.is_open = !['completed', 'cancelled', 'unclaimed', 'no_show'].includes(status);
  if (status === 'accepted' && !o.queue_code) { o.queued_at = iso(); }
  if (['received', 'preparing', 'ready', 'completed'].includes(status)) o.timeline.push({ to: status, at: iso() });
  Object.assign(o, extra || {});
}
// cafe_get_order / cafe_get_my_orders do not return the queue fields (only cafe_order_queue_info does)
const pub = o => { const r = Object.assign({}, o); ['token', 'order_origin', 'table_label', 'queue_code', 'queued_at'].forEach(k => delete r[k]); return r; };
async function fake(page) {
  await page.route('**/rest/v1/rpc/**', async r => {
    const name = r.request().url().split('/rpc/')[1].split('?')[0];
    if (['cafe_get_web_menu', 'cafe_get_web_menu_text', 'cafe_get_web_config', 'cafe_get_slot_availability'].includes(name)) return r.continue();  // read-only, real
    let b = {}; try { b = JSON.parse(r.request().postData() || '{}'); } catch (e) {}
    calls.push([name, b.p_code || '']);
    const json = v => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(v) });
    const err = m => r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ code: 'P0001', message: m, details: null, hint: null }) });
    const get = () => { const o = orders[String(b.p_code || '').toUpperCase()]; return o && o.token === b.p_token ? o : null; };
    if (name === 'cafe_get_order') { const o = get(); return o ? json(pub(o)) : err('Order tidak ditemukan'); }
    // place in the barista queue (cafe_order_queue_position): 2 ahead, ±12 min while in the queue
    if (name === 'cafe_order_queue_position') { const o = get(); return json(o ? { ok: true, status: o.status, orders_ahead: o.status === 'accepted' ? 2 : o.status === 'preparing' ? 0 : null, eta_minutes: o.status === 'accepted' ? 12 : o.status === 'preparing' ? 4 : null } : { ok: false }); }
    if (name === 'cafe_order_queue_info') { const o = get(); return json(o ? { ok: true, status: o.status, order_origin: o.order_origin, queue_code: o.queue_code, table_label: o.table_label, queued_at: o.queued_at, close_time: '21:00', claimable: o.status === 'waiting_claim' } : { ok: false }); }
    if (name === 'cafe_get_my_orders') return json((b.p_refs || []).map(x => orders[x.code] && orders[x.code].token === x.token ? pub(orders[x.code]) : null).filter(Boolean).sort((a, c) => (a.created_at < c.created_at ? 1 : -1)));
    if (name === 'cafe_order_set_origin') { const o = get(); if (o) Object.assign(o, b.p_table_token ? { order_origin: 'table', table_label: 'Meja 7' } : { order_origin: 'grab' }); return json({ ok: true }); }
    if (name === 'cafe_table_resolve') return json({ ok: true, table_id: 't7', code: 'T7', label: 'Meja 7', session_hours: 4 });
    if (name === 'cafe_rate_order') return json(null);
    if (name === 'cafe_check_voucher') return json({ ok: false });
    if (name === 'cafe_find_order') return json({ error: 'Order not found. Check the code and WhatsApp number.' });
    return err('not faked in the test: ' + name);
  });
  await page.route('https://admin.20fit.id/**', async r => {
    const u = new URL(r.request().url()), json = v => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(v) });
    const qr = { kind: 'qr', qr_string: 'TEST-ONLY-NOT-A-REAL-QRIS', expires_at: new Date(Date.now() + 15 * 60e3).toISOString() };
    if (u.pathname === '/api/cafe/order') {
      const b = JSON.parse(r.request().postData() || '{}'), code = 'CAFE-T' + String(++seq).padStart(4, '0');
      const items = (b.items || []).map(i => ({ name: menuNames[i.menu_id] || 'Item', qty: i.qty, price: 30000, subtotal: 30000 * i.qty, options: null }));
      const o = make(code, { customer_name: b.customer_name, items, total: items.reduce((a, i) => a + i.subtotal, 0), language: undefined });
      return json({ code, access_token: o.token, subtotal: o.total, service_charge: 0, ppn: 0, delivery_fee: 0, total: o.total, pay: qr });
    }
    if (u.pathname === '/api/cafe/pay') return json({ pay: qr });
    if (u.pathname === '/api/cafe/pay/status') return json({ ok: true });
    return r.fulfill({ status: 204, body: '' });  // tracker etc.: never sent from a test
  });
}
async function newPage(b, opt) {
  const c = await b.newContext({ viewport: { width: opt.w || 390, height: opt.h || 844 }, reducedMotion: opt.reduce ? 'reduce' : 'no-preference' });
  if (opt.notify) await c.grantPermissions(['notifications'], { origin: new URL(BASE).origin });
  const p = await c.newPage();
  p.on('pageerror', e => problems.push(`${opt.name}: page error ${e.message}`));
  await fake(p);
  await p.addInitScript(([init]) => {
    if (window.top !== window) return;
    window.__notes = [];
    try { const orig = ServiceWorkerRegistration.prototype.showNotification; ServiceWorkerRegistration.prototype.showNotification = function (t, o) { window.__notes.push(['sw', t, o && o.body]); return orig.call(this, t, o).catch(() => {}); }; } catch (e) {}
    try { if (window.Notification) window.Notification = new Proxy(window.Notification, { construct(t, a) { window.__notes.push(['page', a[0], a[1] && a[1].body]); return new t(...a); } }); } catch (e) {}
    if (!sessionStorage.getItem('__init')) { sessionStorage.setItem('__init', '1'); Object.keys(init).forEach(k => localStorage.setItem(k, typeof init[k] === 'string' ? init[k] : JSON.stringify(init[k]))); }
  }, [opt.ls || {}]);
  return { c, p };
}
const shot = (p, n) => (SHOT ? p.screenshot({ path: path.join(SHOT, 'os-' + n + '.png') }) : Promise.resolve());
const text = p => p.evaluate(() => document.body.innerText);
const osText = p => p.evaluate(() => { const e = document.querySelector('.fx-os'); return e ? e.innerText : ''; });
async function waitFor(p, fn, arg, ms, what) { try { await p.waitForFunction(fn, arg, { timeout: ms || 15000 }); return true; } catch (e) { problems.push('timeout: ' + what); console.log('  ✗ timeout: ' + what); return false; } }
async function setHidden(p, h) { await p.evaluate(h => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (h ? 'hidden' : 'visible') }); document.dispatchEvent(new Event('visibilitychange')); }, h); }
const overlap = (a, b) => a && b && !(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y);
const customer = { name: 'Rani Test', email: 'rani@example.com', phone: '081234567890' };

async function menuPick(p) {
  await waitFor(p, () => window.CafeApi && document.querySelector('.fx-header'), null, 20000, 'page ready');
  const items = await p.evaluate(() => window.CafeApi.getMenu().then(r => (r.items || []).map(i => ({ id: i.id, name: i.name, available: i.available !== false, addons: (i.addons || []).length, cat: i.category }))));
  items.forEach(i => { menuNames[i.id] = i.name; });
  const av = items.filter(i => i.available);
  const drink = av.find(i => !/food|makanan/i.test(i.cat || '') && !i.addons) || av.find(i => !/food|makanan/i.test(i.cat || '')) || av[0];
  const food = av.find(i => /food|makanan/i.test(i.cat || ''));
  return { drink, food };
}
// cart → QRIS → Continue to pay → Yes, continue (orders + payments faked)
async function payFlow(p, lines) {
  await p.evaluate(l => window.CafeApi.cartSet(l), lines);
  await p.waitForSelector('[data-cartbar]', { timeout: 10000 }); await p.click('[data-cartbar]');
  const q = p.locator('button').filter({ hasText: /^\s*QRIS/ }).first(); await q.waitFor({ timeout: 15000 }); await q.click();
  await p.locator('button').filter({ hasText: /continue to pay|lanjut bayar/i }).last().click();
  await p.locator('button').filter({ hasText: /yes, continue|ya, lanjut/i }).first().click();
  await waitFor(p, () => /^#order\/CAFE-T\d+$/.test(location.hash), null, 15000, 'payment page');
  return (await p.evaluate(() => location.hash)).slice(7);
}

(async () => {
  // full Chromium in new headless mode: the old headless shell always denies notifications
  const b = await chromium.launch({ channel: 'chromium' }).catch(() => chromium.launch());
  // ===== 1 · dine-in (table QR), EN, 390 px, notifications allowed =====
  console.log('1 · dine-in order, 390 px, EN');
  {
    const ts = { token: 'tabletoken1234', label: 'Meja 7', at: Date.now(), until: Date.now() + 4 * 36e5 };
    const { c, p } = await newPage(b, { name: 'dine-in', notify: true, ls: { '20fit-table-session': ts, '20fit-customer': customer } });
    await p.goto(BASE, { waitUntil: 'load' });
    const { drink, food } = await menuPick(p);
    const lines = { [drink.id]: { id: drink.id, opts: [], qty: 1 } }; if (food) lines[food.id] = { id: food.id, opts: [], qty: 1 };
    const code = await payFlow(p, lines);
    ok(!!orders[code] && orders[code].order_origin === 'table', 'order made as a table order (' + code + ')');
    await p.keyboard.press('Shift');  // a key press = user interaction (sound allowed from now on)
    set(code, 'accepted', { queue_code: 'A23' });  // table orders: paid → straight into the queue
    await waitFor(p, c => location.hash === '#order/' + c && !!document.querySelector('.fx-os'), code, 20000, 'status page after payment');
    const st = await p.evaluate(() => ({ cart: localStorage.getItem('20fit-cart'), checkout: !!document.querySelector('[data-screen-label="Order page"]'), full: !!document.querySelector('[data-screen-label="Full menu"]'), cartbar: !!document.querySelector('[data-cartbar]'), refs: JSON.parse(localStorage.getItem('20fit-order-refs') || '[]') }));
    ok(st.cart === '{}' && !st.cartbar, 'cart emptied after payment');
    ok(!st.checkout && !st.full, 'checkout and FULL MENU closed');
    ok(st.refs.some(r => r.code === code && r.token && r.lang), 'order ref kept (code + token + lang)');
    await waitFor(p, () => /in the queue/i.test((document.querySelector('.fx-os') || {}).innerText || ''), null, 10000, 'IN QUEUE content');
    let t = await osText(p);
    ok(/dine-in · table 7/i.test(t), 'type "DINE-IN · TABLE 7"');
    ok(/#A23/.test(t) && /your order is in the queue/i.test(t), 'IN QUEUE + queue code #A23');
    await waitFor(p, () => /2 orders ahead of you/i.test((document.querySelector('.fx-os') || {}).innerText || ''), null, 12000, 'orders ahead');
    t = await p.evaluate(() => (document.querySelector('.fx-os') || {}).innerText || '');
    ok(/2 orders ahead of you/i.test(t) && /±12 min/i.test(t), 'IN QUEUE shows "2 orders ahead of you" + "Estimated ±12 min"');
    ok(/self service/i.test(t), 'SELF SERVICE box');
    ok(/paid[\s\S]*in queue[\s\S]*being made[\s\S]*ready[\s\S]*completed/i.test(t) && !/waiting for claim/i.test(t), 'dine-in stepper Paid → In queue → Being made → Ready → Completed');
    await sleep(600); await shot(p, 'in-queue-en');
    // Back → homepage (never the payment / QR screen) + active-order bar
    await p.goBack(); await sleep(1200);
    const hb = await p.evaluate(() => ({ hash: location.hash, os: !!document.querySelector('.fx-os'), co: !!document.querySelector('[data-screen-label="Order page"]'), bar: (document.querySelector('[data-orderbar]') || {}).innerText || '' }));
    ok(!hb.os && !hb.co && !/^#order/.test(hb.hash), 'Back from the status page → homepage (hash "' + hb.hash + '")');
    ok(/1 active order/i.test(hb.bar) && /#A23/.test(hb.bar) && /in queue/i.test(hb.bar), 'active-order bar "1 active order · #A23 · In queue"');
    await shot(p, 'home-bar-390');
    await p.evaluate(l => window.CafeApi.cartSet(l), { [drink.id]: { id: drink.id, opts: [], qty: 2 } }); await sleep(800);
    const bx = await p.evaluate(() => [document.querySelector('[data-cartbar]'), document.querySelector('[data-orderbar]')].map(e => e && e.getBoundingClientRect().toJSON()));
    ok(bx[0] && bx[1] && !overlap(bx[0], bx[1]) && bx[1].x >= 0 && bx[1].x + bx[1].width <= 390, 'cart bar and active-order bar do not overlap at 390 px');
    await shot(p, 'home-bar-cart-390');
    await p.evaluate(() => window.CafeApi.cartSet({})); await sleep(300);
    // bar → status page; PREPARING arrives live (no reload)
    await p.click('[data-orderbar]'); await waitFor(p, () => !!document.querySelector('.fx-os'), null, 8000, 'bar opens the status page');
    await p.evaluate(() => { window.__same = 1; });
    set(code, 'preparing');
    await waitFor(p, () => !!document.querySelector('.fx-os .osa-liq'), null, 15000, 'being made animation');
    ok(await p.evaluate(() => window.__same === 1), 'status changed without a reload');
    t = await osText(p); ok(/your order is being made/i.test(t) && /our barista is preparing your order/i.test(t), 'BEING MADE texts');
    ok(!food || await p.evaluate(() => !!document.querySelector('.fx-os svg.osa .osa-steam')), 'croissant with steam when the order has food');
    ok(await p.evaluate(() => getComputedStyle(document.querySelector('.osa-liq')).animationName !== 'none'), 'cup filling animation runs');
    await sleep(2500); await shot(p, 'being-made-en');
    // READY while the tab is hidden → title blinks + notification (allowed) + chime, once
    await setHidden(p, true);
    set(code, 'ready'); await p.evaluate(() => window.dispatchEvent(new Event('online')));
    await waitFor(p, () => document.title.indexOf('Order Ready') >= 0, null, 10000, 'title blink while hidden');
    ok((await p.evaluate(() => document.title)) === '✅ Order Ready! — 20FIT Cafe', 'blinking title "✅ Order Ready! — 20FIT Cafe"');
    await waitFor(p, () => window.__notes.length > 0, null, 8000, 'notification shown');
    const notes = await p.evaluate(() => window.__notes);
    ok(notes.length >= 1 && /#A23 is ready/.test(notes[0][1]) && /counter/i.test(notes[0][2] || ''), 'browser notification "Your order #A23 is ready! Pick it up at the counter." (' + (notes[0] || []).join(' / ') + ')');
    await setHidden(p, false); await sleep(400);
    ok((await p.evaluate(() => document.title)) === TITLE_EN, 'title restored when the tab is visible');
    t = await osText(p); ok(/your order is ready!/i.test(t) && /show code #A23/i.test(t), 'READY view');
    ok(await p.evaluate(c => JSON.parse(localStorage.getItem('20fit-order-notified') || '[]').some(x => x.code === c), code), 'READY remembered (once per order)');
    await shot(p, 'ready-en');
    // reload keeps the page; READY is not announced again
    await p.reload({ waitUntil: 'load' });
    await waitFor(p, () => /ready/i.test((document.querySelector('.fx-os') || {}).innerText || ''), null, 15000, 'status page after reload');
    await sleep(2500);
    ok((await p.evaluate(() => window.__notes.length)) === 0, 'no second notification after reload');
    await p.goBack(); await sleep(1000);
    ok(await p.evaluate(() => !document.querySelector('.fx-os') && location.pathname === '/' && !/^#order/.test(location.hash)), 'Back after a reload on #order/… → homepage');
    await p.goForward(); await waitFor(p, () => !!document.querySelector('.fx-os'), null, 8000, 'forward to the status page');
    set(code, 'completed');
    await waitFor(p, () => /enjoy your order/i.test((document.querySelector('.fx-os') || {}).innerText || ''), null, 40000, 'COMPLETED view');
    t = await osText(p); ok(/order again/i.test(t) && /back to home/i.test(t), 'COMPLETED: Order again + Back to home');
    await shot(p, 'completed-en');
    await p.locator('.fx-os button').filter({ hasText: /^order again$/i }).first().click(); await sleep(1200);
    const re = await p.evaluate(() => ({ cart: JSON.parse(localStorage.getItem('20fit-cart') || '{}'), co: !!document.querySelector('[data-screen-label="Order page"]') }));
    ok(Object.keys(re.cart).length > 0 && re.co, 'Order again puts the items in the cart and opens it');
    await c.close();
  }
  // ===== 2 · Grab n Go pickup: paid → waiting for claim → claimed → in queue; opt-in card; then 2 active orders + history =====
  console.log('2 · pickup order, 390 px, EN');
  {
    const { c, p } = await newPage(b, { name: 'pickup', ls: { '20fit-customer': customer } });
    await p.goto(BASE, { waitUntil: 'load' });
    const { drink } = await menuPick(p);
    const code = await payFlow(p, { [drink.id]: { id: drink.id, opts: [], qty: 1 } });
    set(code, 'received');
    await waitFor(p, c => location.hash === '#order/' + c && /payment received/i.test((document.querySelector('.fx-os') || {}).innerText || ''), code, 20000, 'status page after payment (pickup)');
    let t = await osText(p);
    ok(/pickup/i.test(t) && /payment received/i.test(t), 'PAID view (payment received, waiting for the barista)');
    ok(/paid[\s\S]*waiting for claim[\s\S]*in queue[\s\S]*being made[\s\S]*ready[\s\S]*completed/i.test(t), 'pickup stepper Paid → Waiting for claim → In queue → Being made → Ready → Completed');
    ok(/get notified when your order is ready/i.test(t), 'notification opt-in card after payment');
    await shot(p, 'paid-en');
    set(code, 'waiting_claim', { queue_code: 'A24' });
    await waitFor(p, () => /claim it at the cafe/i.test((document.querySelector('.fx-os') || {}).innerText || ''), null, 15000, 'WAITING CLAIM view');
    t = await osText(p); ok(/qr claim order/i.test(t) && /#A24/.test(t), 'claim instructions + code #A24');
    await shot(p, 'waiting-claim-en');
    set(code, 'accepted');
    await waitFor(p, () => /your order is in the queue/i.test((document.querySelector('.fx-os') || {}).innerText || ''), null, 15000, 'claimed → IN QUEUE');
    // opt-in: asks only on the tap; a refusal is never asked again
    const optBtn = p.locator('.fx-os button').filter({ hasText: /turn on notifications/i });
    if (await optBtn.count()) { await optBtn.click(); await sleep(1200); }
    const perm = await p.evaluate(() => [Notification.permission, localStorage.getItem('20fit-notify-ask')]);
    t = await osText(p);
    ok(!/get notified when your order is ready/i.test(t) || perm[0] === 'default', 'opt-in card gone after the answer (' + perm.join('/') + ')');
    await shot(p, 'in-queue-pickup-en');
    // a second active order (preparing) + past orders on this phone
    const o2 = make('CAFE-T0901', { order_origin: 'table', table_label: 'Meja 3', queue_code: 'A25', items: [{ name: drink.name, qty: 2, price: 30000, subtotal: 60000 }], total: 60000 }); set(o2.code, 'preparing');
    const o3 = make('CAFE-T0902', { created_at: new Date(Date.now() - 2 * 864e5).toISOString(), items: [{ name: drink.name, qty: 1, price: 30000, subtotal: 30000 }, { name: 'Old Item No Longer On Menu', qty: 1, price: 20000, subtotal: 20000 }], total: 50000 }); set(o3.code, 'completed', { queue_code: 'B07' });
    const o4 = make('CAFE-T0903', { created_at: new Date(Date.now() - 3 * 864e5).toISOString() }); set(o4.code, 'cancelled', { payment_status: 'refunded', cancel_reason: 'Stock habis' });
    await p.evaluate(list => list.forEach(o => window.CafeApi.addRef({ code: o.code, token: o.token, kind: 'order', lang: 'en' })), [o2, o3, o4]);
    await p.locator('.fx-os button').filter({ hasText: /^‹?\s*home$/i }).first().click(); await sleep(2500);
    let bar = await p.evaluate(() => (document.querySelector('[data-orderbar]') || {}).innerText || '');
    ok(/2 active orders/i.test(bar), 'active-order bar "2 active orders" (' + bar.replace(/\n/g, ' ') + ')');
    await shot(p, 'home-bar-2-390');
    await p.click('[data-orderbar]'); await sleep(1500);
    t = await text(p);
    ok(/my orders/i.test(t) && /current orders · 2/i.test(t) && (t.match(/view status/gi) || []).length === 2, 'My Orders opens on CURRENT ORDERS with both active orders');
    ok(/dine-in · table 3/i.test(t) && /#A25/.test(t) && /pickup/i.test(t), 'history cards: type, queue code');
    ok(!/find an order/i.test(t) && !/find order/i.test(t), 'My Orders has no "Find an order" box (developer 2026-12-01)');
    await shot(p, 'history-current-390');
    await p.locator('[role="tab"]').filter({ hasText: /past orders/i }).click(); await sleep(600);
    t = await text(p);
    ok(/past orders · 2/i.test(t) && /order again/i.test(t) && /cancelled/i.test(t) && /picked up/i.test(t), 'PAST ORDERS: completed + cancelled, Order again');
    await shot(p, 'history-past-390');
    await p.locator('button').filter({ hasText: /^order again$/i }).first().click(); await sleep(1500);
    t = await text(p);
    ok(/no longer available/i.test(t) && /old item no longer on menu/i.test(t), 'Order again skips items no longer on the menu, with a note');
    const cart = await p.evaluate(() => JSON.parse(localStorage.getItem('20fit-cart') || '{}'));
    ok(Object.values(cart).some(l => l.id === drink.id), 'Order again: current menu item in the cart');
    await p.evaluate(() => window.CafeApi.cartSet({}));
    // reload keeps everything (refs on this phone + latest statuses from the backend)
    await p.goto(BASE, { waitUntil: 'load' }); await sleep(4000);
    bar = await p.evaluate(() => (document.querySelector('[data-orderbar]') || {}).innerText || '');
    ok(/2 active orders/i.test(bar), 'after reload: still 2 active orders');
    // the empty state of CURRENT ORDERS
    set(code, 'completed'); set(o2.code, 'completed');
    await p.goto(BASE, { waitUntil: 'load' }); await sleep(3500);
    ok(!(await p.$('[data-orderbar]')), 'no active-order bar when nothing is active');
    await p.locator('.fx-nav button').last().click(); await sleep(1200);
    await p.locator('[role="tab"]').filter({ hasText: /current orders/i }).click(); await sleep(400);
    t = await text(p); ok(/no current orders/i.test(t) && /view menu/i.test(t), 'empty state "No current orders" + "View menu"');
    await c.close();
  }
  // ===== 3 · no token on this phone → never data =====
  console.log('3 · no token');
  {
    make('CAFE-T0950', { queue_code: 'Z99', customer_name: 'Secret Person' }); set('CAFE-T0950', 'preparing');
    const { c, p } = await newPage(b, { name: 'no-token' });
    const before = calls.length;
    await p.goto(BASE + '#order/CAFE-T0950', { waitUntil: 'load' }); await sleep(3500);
    const t = await osText(p);
    ok(/order not found on this phone/i.test(t) && /find an order/i.test(t), '"Order not found on this phone" + "Find an order"');
    ok(!/secret person|Z99/i.test(await text(p)) && !calls.slice(before).some(x => x[0] === 'cafe_get_order'), 'no order data and no order request without the token');
    await shot(p, 'not-found-en');
    await c.close();
  }
  // ===== 3a · unpaid order: "pay before … min left", over after 10 min (cancelled automatically by the server) =====
  console.log('3a · payment window');
  {
    make('CAFE-T0940', { created_at: new Date(Date.now() - 2 * 60e3).toISOString() });
    make('CAFE-T0941', { created_at: new Date(Date.now() - 11 * 60e3).toISOString() });
    const refs = ['CAFE-T0940', 'CAFE-T0941'].map(c => ({ code: c, token: 'tok-' + c, kind: 'order', created_at: iso() }));
    const { c, p } = await newPage(b, { name: 'pay-window', ls: { '20fit-order-refs': refs } });
    await p.goto(BASE + '#order/CAFE-T0940', { waitUntil: 'load' });
    await waitFor(p, () => /pay before/i.test((document.querySelector('.fx-os') || {}).innerText || ''), null, 12000, 'pay before');
    let t = await osText(p);
    ok(/pay before \d\d[:.]\d\d · [78] min left/i.test(t) && /cancelled automatically/i.test(t) && /complete payment/i.test(t), 'unpaid: "Pay before HH:MM · 8 min left … cancelled automatically" + Complete payment');
    await p.goto(BASE + '#order/CAFE-T0941', { waitUntil: 'load' });
    await waitFor(p, () => /payment time is over/i.test((document.querySelector('.fx-os') || {}).innerText || ''), null, 12000, 'over');
    t = await osText(p);
    ok(/payment time is over/i.test(t) && !/complete payment/i.test(t), 'after 10 min: "Payment time is over", no payment button');
    await c.close();
  }
  // ===== 3b · link from the purchase email: #order/{CODE}/{TOKEN} opens the order on any device =====
  console.log('3b · email link');
  {
    make('CAFE-T0955', { queue_code: 'B12', customer_name: 'Email Person' }); set('CAFE-T0955', 'accepted');
    const { c, p } = await newPage(b, { name: 'email-link' });
    await p.goto(BASE + '#order/CAFE-T0955/tok-CAFE-T0955', { waitUntil: 'load' });
    await waitFor(p, () => /in the queue/i.test((document.querySelector('.fx-os') || {}).innerText || ''), null, 15000, 'email link → status');
    const t = await osText(p);
    ok(/#B12/.test(t) && /email person/i.test(t), 'email link opens the order (#B12, name) on a device without the order');
    ok(await p.evaluate(() => location.hash === '#order/CAFE-T0955'), 'token removed from the address bar');
    ok(await p.evaluate(() => JSON.parse(localStorage.getItem('20fit-order-refs') || '[]').some(r => r.code === 'CAFE-T0955' && r.token === 'tok-CAFE-T0955')), 'order remembered on this device (My Orders)');
    await c.close();
  }
  // ===== 4 · ID order (status page in the order's language) + reduced motion + 1440 px =====
  console.log('4 · ID, reduced motion, 1440 px');
  {
    make('CAFE-T0960', { order_origin: 'table', table_label: 'Meja 7', queue_code: 'A31', items: [{ name: 'Iced Latte', qty: 1, price: 30000, subtotal: 30000 }, { name: 'Butter Croissant', qty: 1, price: 25000, subtotal: 25000 }], total: 55000 }); set('CAFE-T0960', 'preparing');
    const ref = [{ code: 'CAFE-T0960', token: 'tok-CAFE-T0960', kind: 'order', lang: 'id', created_at: iso() }];
    let { c, p } = await newPage(b, { name: 'id', ls: { '20fit-lang': 'id', '20fit-order-refs': ref } });
    await p.goto(BASE + '#order/CAFE-T0960', { waitUntil: 'load' });
    await waitFor(p, () => /pesananmu sedang dibuat/i.test((document.querySelector('.fx-os') || {}).innerText || ''), null, 15000, 'ID being made');
    const t = await osText(p);
    ok(/barista kami sedang menyiapkan pesananmu/i.test(t) && /dine-in · meja 7/i.test(t) && /dibayar[\s\S]*dalam antrean[\s\S]*sedang dibuat/i.test(t), 'status page in Indonesian');
    await sleep(2500); await shot(p, 'being-made-id');
    await c.close();
    ({ c, p } = await newPage(b, { name: 'reduce', reduce: true, ls: { '20fit-order-refs': ref } }));
    await p.goto(BASE + '#order/CAFE-T0960', { waitUntil: 'load' });
    await waitFor(p, () => !!document.querySelector('.fx-os .osa-liq'), null, 15000, 'reduced motion page');
    ok(await p.evaluate(() => [...document.querySelectorAll('.fx-os svg.osa *')].every(e => getComputedStyle(e).animationName === 'none')), 'prefers-reduced-motion: still illustration');
    await shot(p, 'being-made-reduced-motion');
    await c.close();
    ({ c, p } = await newPage(b, { name: '1440', w: 1440, h: 900, ls: { '20fit-order-refs': ref } }));
    await p.goto(BASE + '#order/CAFE-T0960', { waitUntil: 'load' }); await sleep(3500);
    await shot(p, 'status-1440');
    await p.goBack(); await sleep(1500);
    const { drink } = await menuPick(p);
    await p.evaluate(l => window.CafeApi.cartSet(l), { [drink.id]: { id: drink.id, opts: [], qty: 1 } }); await sleep(1000);
    const bx = await p.evaluate(() => [document.querySelector('[data-cartbar]'), document.querySelector('[data-orderbar]')].map(e => e && e.getBoundingClientRect().toJSON()));
    ok(bx[0] && bx[1] && !overlap(bx[0], bx[1]), 'cart bar and active-order bar do not overlap at 1440 px');
    await shot(p, 'home-bar-1440');
    await c.close();
  }
  await b.close();
  if (problems.length) { console.log('\n✗ order status problems:\n  ' + problems.join('\n  ')); process.exit(1); }
  console.log('\n✓ order status flow OK');
})().catch(e => { console.error(e); process.exit(1); });
