/* 20FIT Cafe web: admin-driven landing campaigns (pop-up banner + landing campaign cards).
 *
 * All content comes from the POS/admin through CafeApi.getCampaigns() (RPC cafe_get_web_campaigns):
 *   { popup: [...], cards: [...] }, each already active + in-period and sorted priority desc by the backend.
 * Nothing here is hardcoded — no campaign text, image, link or schedule lives in this file. An older backend
 * without the RPC simply returns empty lists, so the page behaves exactly as before (no pop-up, no card strip).
 *
 * This is a plain script (no build step, CSP-safe: no eval / inline handlers). It renders OUTSIDE the React
 * app so it never fights the design bundle:
 *   - the pop-up is a fixed overlay appended to <body>;
 *   - the card strip is inserted right after the hero (#ch-hero) and kept in place with a MutationObserver.
 *
 * Fields per item: { id, title, description, image_desktop_url, image_mobile_url, cta_text, cta_url,
 *   voucher_code, priority, popup_frequency? }. popup_frequency ∈ every | session | day (pop-up only).
 */
(function () {
  'use strict';

  var API = window.CafeApi;
  if (!API || !API.getCampaigns) return; // nothing to do without the data layer

  function T(k, v) { return window.T ? window.T(k, v) : k; }
  function L() { return window.I18N ? window.I18N.lang() : 'en'; }

  // ---------- helpers ----------
  // CTA target: the admin link, with ?voucher=CODE added when the campaign is tied to a voucher and the admin
  // did not already put it there (so the voucher is attached in checkout — see checkout.logic.js readVoucherParam).
  function ctaHref(c) {
    var u = (c.cta_url || '').trim();
    if (!u) return '';
    if (c.voucher_code && !/[?&#]voucher=/i.test(u)) {
      u += (u.indexOf('?') >= 0 ? '&' : '?') + 'voucher=' + encodeURIComponent(c.voucher_code);
    }
    return u;
  }
  function isExternal(u) { return /^https?:\/\//i.test(u) && u.indexOf(location.host) < 0; }
  function goCta(c) {
    var u = ctaHref(c); if (!u) return;
    if (isExternal(u)) { try { window.open(u, '_blank', 'noopener'); } catch (e) { location.href = u; } }
    else { location.href = u; } // relative / same-origin / hash → keep the voucher context on our site
  }
  function el(tag, style, props) {
    var n = document.createElement(tag);
    if (style) n.setAttribute('style', style);
    if (props) for (var k in props) { if (k === 'text') n.textContent = props[k]; else n.setAttribute(k, props[k]); }
    return n;
  }
  // Responsive, lazy banner: mobile source under 768px, desktop otherwise; whichever is set is reused if the other is blank.
  function bannerPicture(c, imgStyle) {
    var desk = c.image_desktop_url || c.image_mobile_url || '';
    var mob = c.image_mobile_url || c.image_desktop_url || '';
    if (!desk) return null;
    var pic = document.createElement('picture');
    if (mob && mob !== desk) { var src = document.createElement('source'); src.media = '(max-width: 767px)'; src.srcset = mob; pic.appendChild(src); }
    var img = el('img', imgStyle, { alt: c.title || '', loading: 'lazy', decoding: 'async' });
    img.src = desk;
    pic.appendChild(img);
    return pic;
  }

  // ======================================================================
  // 1) POP-UP BANNER
  //   Highest-priority pop-up campaign on landing open. Click anywhere (image, card, backdrop) closes; a filled
  //   CTA button is the ONLY element that opens the link (it stops the close). Small X + ESC also close.
  //   Frequency from admin: every (always) | session (once per browser session) | day (once per day).
  // ======================================================================
  var POP_PREFIX = '20fit-cf-pop-';
  function todayStr() { try { return new Date().toLocaleDateString('en-CA'); } catch (e) { return String(Date.now()); } }
  function popSeen(c) {
    var f = c.popup_frequency || 'session';
    try {
      if (f === 'every') return false;
      if (f === 'session') return sessionStorage.getItem(POP_PREFIX + c.id) === '1';
      if (f === 'day') return localStorage.getItem(POP_PREFIX + c.id) === todayStr();
    } catch (e) {}
    return false;
  }
  function popMark(c) {
    var f = c.popup_frequency || 'session';
    try {
      if (f === 'session') sessionStorage.setItem(POP_PREFIX + c.id, '1');
      else if (f === 'day') localStorage.setItem(POP_PREFIX + c.id, todayStr());
    } catch (e) {}
  }

  var popOpen = false;
  function openPopup(c) {
    if (popOpen) return;
    popOpen = true;
    popMark(c);

    var overlay = el('div', 'position:fixed;inset:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;' +
      'padding:20px;box-sizing:border-box;background:rgba(13,13,13,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);' +
      'animation:cfPopFade .25s ease both',
      { role: 'dialog', 'aria-modal': 'true', 'aria-label': c.title || T('cm_promo') });

    var card = el('div', 'position:relative;box-sizing:border-box;width:min(100%,460px);max-height:88vh;overflow:hidden auto;' +
      'background:#fff;border-radius:28px;box-shadow:0 40px 90px rgba(13,13,13,.4);animation:cfPopIn .35s cubic-bezier(.2,.8,.2,1) both;' +
      "font-family:'Manrope',system-ui,sans-serif");

    // close (X)
    var x = el('button', 'all:unset;cursor:pointer;position:absolute;top:12px;right:12px;z-index:2;width:36px;height:36px;border-radius:50%;' +
      'display:flex;align-items:center;justify-content:center;background:rgba(13,13,13,.55);color:#fff;font-size:20px;line-height:1',
      { type: 'button', 'aria-label': T('cm_close'), text: '×' });

    var pic = bannerPicture(c, 'display:block;width:100%;height:auto;object-fit:cover');

    var body = el('div', 'padding:' + (pic ? '18px 22px 22px' : '40px 24px 24px') + ';display:flex;flex-direction:column;gap:10px');
    if (c.title) body.appendChild(el('div', "font-family:'Barlow Condensed',sans-serif;font-weight:800;text-transform:uppercase;" +
      'font-size:28px;line-height:1.02;letter-spacing:-.01em;color:#0d0d0d', { text: c.title }));
    if (c.description) body.appendChild(el('div', 'font-size:15px;line-height:1.55;color:#3a3a3a', { text: c.description }));
    if (c.voucher_code) body.appendChild(el('div', "align-self:flex-start;font-family:'JetBrains Mono',monospace;font-size:11px;" +
      'letter-spacing:.12em;text-transform:uppercase;color:#128c4a;background:rgba(18,140,74,.1);padding:5px 10px;border-radius:999px',
      { text: T('cm_vouchers_tag') + ' · ' + c.voucher_code }));

    // CTA: the only element that opens the link. Everything else just closes.
    if (c.cta_text && c.cta_url) {
      var cta = el('button', 'all:unset;cursor:pointer;margin-top:6px;align-self:flex-start;box-sizing:border-box;min-height:48px;' +
        'display:inline-flex;align-items:center;justify-content:center;padding:0 26px;border-radius:999px;background:#e30a2e;color:#fff;' +
        "font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:19px;letter-spacing:.04em;text-transform:uppercase;" +
        'box-shadow:0 12px 30px rgba(227,10,46,.35)', { type: 'button', text: c.cta_text });
      cta.addEventListener('click', function (e) { e.stopPropagation(); closePopup(); goCta(c); });
      body.appendChild(cta);
    }

    if (pic) card.appendChild(pic);
    card.appendChild(x);
    card.appendChild(body);
    overlay.appendChild(card);

    // Click ANYWHERE (backdrop, image, card body) closes — except the CTA (stops above).
    overlay.addEventListener('click', function () { closePopup(); });
    x.addEventListener('click', function (e) { e.stopPropagation(); closePopup(); });

    function onKey(e) { if (e.key === 'Escape' || e.keyCode === 27) closePopup(); }
    document.addEventListener('keydown', onKey);

    function closePopup() {
      if (!popOpen) return;
      popOpen = false;
      document.removeEventListener('keydown', onKey);
      overlay.style.animation = 'cfPopFade .2s ease both reverse';
      setTimeout(function () { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 180);
    }

    document.body.appendChild(overlay);
  }

  // Don't interrupt a visitor who arrived on a deep link (an order status page, a table / claim QR, a voucher link).
  function deepLinked() {
    var h = location.hash || '';
    if (/^#(order|t|claim|ready-demo)/i.test(h)) return true;
    try { if (new URLSearchParams(location.search).get('voucher')) return true; } catch (e) {}
    return false;
  }

  function maybePopup(list) {
    if (!list || !list.length || deepLinked()) return;
    var c = list.find(function (x) { return !popSeen(x); }); // highest priority not-yet-seen this frequency window
    if (!c) return;
    // wait for the boot skeleton to clear so the pop-up lands on the real page
    var tries = 0;
    (function wait() {
      var booting = document.documentElement.classList.contains('booting');
      if (booting && tries++ < 40) { setTimeout(wait, 150); return; }
      setTimeout(function () { if (!deepLinked()) openPopup(c); }, 450);
    })();
  }

  // ======================================================================
  // 2) LANDING CAMPAIGN CARDS
  //   Admin-driven card strip inserted after the hero. Only active-in-period campaigns, priority desc (backend).
  //   No active card campaign → the whole section is left out (hide-when-empty fallback).
  // ======================================================================
  var CARDS_ID = '20fit-cf-cards';
  var cardsData = [];
  var cardObserver = null;

  function buildCardsSection() {
    var sec = el('section', 'position:relative;z-index:1;box-sizing:border-box;background:#f4f4f2;padding:64px 24px;' +
      "font-family:'Manrope',system-ui,sans-serif", { id: CARDS_ID, 'aria-label': T('cm_promo') });
    var inner = el('div', 'max-width:1272px;margin:0 auto;display:flex;flex-direction:column;gap:28px');

    inner.appendChild(el('div', "font-family:'Barlow Condensed',sans-serif;font-weight:800;text-transform:uppercase;" +
      'font-size:clamp(30px,4vw,48px);line-height:.9;letter-spacing:-.01em;color:#0d0d0d', { text: T('cm_promo') }));

    var grid = el('div', 'display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:22px');
    cardsData.forEach(function (c) { grid.appendChild(buildCard(c)); });
    inner.appendChild(grid);
    sec.appendChild(inner);
    return sec;
  }

  function buildCard(c) {
    var hasCta = !!(c.cta_url);
    var card = el(hasCta ? 'button' : 'div',
      'all:unset;box-sizing:border-box;' + (hasCta ? 'cursor:pointer;' : '') + 'display:flex;flex-direction:column;' +
      'background:#fff;border-radius:24px;overflow:hidden;border:1px solid rgba(13,13,13,.08);' +
      'box-shadow:0 20px 50px rgba(13,13,13,.1);transition:transform .25s ease,box-shadow .25s ease;text-align:left',
      hasCta ? { type: 'button' } : null);

    var pic = bannerPicture(c, 'display:block;width:100%;aspect-ratio:16/10;object-fit:cover;background:#e8e6e1');
    if (pic) card.appendChild(pic);

    var body = el('div', 'padding:18px 20px 20px;display:flex;flex-direction:column;gap:9px;flex:1');
    if (c.title) body.appendChild(el('div', "font-family:'Barlow Condensed',sans-serif;font-weight:800;text-transform:uppercase;" +
      'font-size:22px;line-height:1.04;letter-spacing:-.01em;color:#0d0d0d', { text: c.title }));
    if (c.description) body.appendChild(el('div', 'font-size:14px;line-height:1.5;color:#3a3a3a;flex:1', { text: c.description }));
    if (c.voucher_code) body.appendChild(el('div', "align-self:flex-start;font-family:'JetBrains Mono',monospace;font-size:10px;" +
      'letter-spacing:.12em;text-transform:uppercase;color:#128c4a;background:rgba(18,140,74,.1);padding:4px 9px;border-radius:999px',
      { text: c.voucher_code }));
    if (hasCta) {
      var label = (c.cta_text || '').trim() || T('cm_see');
      body.appendChild(el('span', 'margin-top:4px;align-self:flex-start;display:inline-flex;align-items:center;gap:6px;' +
        "font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:16px;letter-spacing:.04em;text-transform:uppercase;color:#e30a2e",
        { text: label + '  →' }));
    }
    card.appendChild(body);

    if (hasCta) card.addEventListener('click', function () { goCta(c); });
    return card;
  }

  function placeCards() {
    if (!cardsData.length) return;
    var hero = document.getElementById('ch-hero');
    if (!hero || !hero.parentNode) return false;
    var existing = document.getElementById(CARDS_ID);
    if (existing) existing.parentNode.removeChild(existing);
    var sec = buildCardsSection();
    hero.parentNode.insertBefore(sec, hero.nextSibling); // right after the hero, in the normal flow
    watchCards(hero.parentNode);
    return true;
  }

  // Keep the strip mounted: the React app owns this subtree, so re-insert if a re-render drops our node.
  function watchCards(parent) {
    if (cardObserver || !window.MutationObserver) return;
    var pending = false;
    cardObserver = new MutationObserver(function () {
      if (pending) return;
      if (document.getElementById(CARDS_ID)) return;
      pending = true;
      requestAnimationFrame(function () { pending = false; if (cardsData.length && !document.getElementById(CARDS_ID)) placeCards(); });
    });
    cardObserver.observe(parent, { childList: true });
  }

  function mountCards() {
    if (!cardsData.length) return;
    if (placeCards()) return;
    // hero not in the DOM yet (hydration pending): retry briefly
    var tries = 0;
    var iv = setInterval(function () { if (placeCards() || tries++ > 60) clearInterval(iv); }, 200);
  }

  // Re-render on language switch (section heading + CTA fallback label; admin copy itself is not translated).
  function onLang() {
    var existing = document.getElementById(CARDS_ID);
    if (existing && cardsData.length) { existing.parentNode.removeChild(existing); placeCards(); }
  }

  // ---------- boot ----------
  function start() {
    API.getCampaigns().then(function (data) {
      cardsData = (data && data.cards) || [];
      mountCards();
      maybePopup((data && data.popup) || []);
    }).catch(function () {});
    try { window.addEventListener('20fit-lang', onLang); } catch (e) {}
  }

  // animations (once)
  try {
    var st = document.createElement('style');
    st.textContent = '@keyframes cfPopFade{from{opacity:0}to{opacity:1}}@keyframes cfPopIn{from{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:none}}' +
      '#' + CARDS_ID + ' button:hover{transform:translateY(-4px);box-shadow:0 28px 60px rgba(13,13,13,.16)}';
    document.head.appendChild(st);
  } catch (e) {}

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
