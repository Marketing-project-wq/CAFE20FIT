/* 20FIT Cafe web: "your order is ready" signals (window.OrderNotify), used by the order status page (root.logic.js).
 *
 * Once per order (codes kept in localStorage 20fit-order-notified, so a reload never repeats it):
 *  - a short chime (WebAudio, no audio file) + navigator.vibrate. Browsers only allow sound after the visitor has
 *    touched the page: the AudioContext is created / resumed on the first tap or key press. Mute toggle: 20fit-order-sound.
 *  - the tab title blinks ("✅ Order Ready! — 20FIT Cafe") while the tab is hidden; the normal title (I18N meta_title)
 *    comes back as soon as the tab is visible again.
 *  - a browser notification, only when the visitor allowed it from the opt-in card (Notification.requestPermission()
 *    is called only on that tap, and never again after a denial). Shown through the service worker /sw.js so it also
 *    appears while the tab is in the background; tapping it opens /#order/{CODE}.
 * True Web Push (browser / tab closed) needs a push server + VAPID keys on the backend and is not built here.
 * Loaded as a plain script before the page logic (no build step), like cafe-api.js.
 */
(function () {
  'use strict';
  var NOTIFIED_KEY = '20fit-order-notified';  // [{ code, at }] orders already announced as READY
  var SOUND_KEY = '20fit-order-sound';         // 'off' = chime muted
  var ASK_KEY = '20fit-notify-ask';            // 'no' = opt-in card dismissed / permission denied: never ask again

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  // ---------- once per order ----------
  function notifiedList() {
    var l; try { l = JSON.parse(lsGet(NOTIFIED_KEY) || '[]'); } catch (e) { l = []; }
    if (!Array.isArray(l)) l = [];
    var cut = Date.now() - 30 * 864e5;
    return l.filter(function (x) { return x && x.code && (x.at || 0) > cut; });
  }
  function isNotified(code) { return notifiedList().some(function (x) { return x.code === code; }); }
  function markNotified(code) {
    if (!code || isNotified(code)) return false;
    var l = notifiedList(); l.push({ code: code, at: Date.now() });
    lsSet(NOTIFIED_KEY, JSON.stringify(l.slice(-200))); return true;
  }

  // ---------- sound (unlocked by the first tap / key press) ----------
  var ctx = null;
  var UNLOCK = ['pointerdown', 'keydown', 'touchend', 'click'];
  function unlock() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return stopUnlock();
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume().then(function () { if (ctx.state === 'running') stopUnlock(); }).catch(function () {});
      else if (ctx.state === 'running') stopUnlock();
    } catch (e) {}
  }
  function stopUnlock() { UNLOCK.forEach(function (ev) { window.removeEventListener(ev, unlock, true); }); }
  UNLOCK.forEach(function (ev) { window.addEventListener(ev, unlock, { capture: true, passive: true }); });
  function muted() { return lsGet(SOUND_KEY) === 'off'; }
  function setMuted(m) { lsSet(SOUND_KEY, m ? 'off' : null); try { window.dispatchEvent(new CustomEvent('20fit-order-sound')); } catch (e) {} }
  function soundReady() { return !!ctx && ctx.state === 'running'; }
  // Two soft bell notes (~0.7 s). Returns true when it played.
  function chime() {
    if (muted() || !soundReady()) return false;
    try {
      var t = ctx.currentTime;
      [[987.8, 0], [1318.5, 0.17]].forEach(function (n) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t + n[1]);
        g.gain.exponentialRampToValueAtTime(0.22, t + n[1] + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.55);
        o.connect(g); g.connect(ctx.destination); o.start(t + n[1]); o.stop(t + n[1] + 0.6);
      });
      return true;
    } catch (e) { return false; }
  }
  function vibrate() { try { if (navigator.vibrate) return navigator.vibrate([180, 90, 180]); } catch (e) {} return false; }

  // ---------- blinking tab title while the tab is hidden ----------
  var blinkT = null, blinkText = '';
  function hidden() { return document.visibilityState === 'hidden' || document.hidden === true; }
  function baseTitle() { var t = window.T ? window.T('meta_title') : ''; return t || '20FIT Cafe'; }
  function blinkStart(text) {
    blinkText = text || blinkText; if (!blinkText || !hidden()) return false;
    if (blinkT) return true;
    var on = true; document.title = blinkText;
    blinkT = setInterval(function () { if (!hidden()) { blinkStop(); return; } on = !on; document.title = on ? blinkText : baseTitle(); }, 1000);
    return true;
  }
  function blinkStop() {
    var was = !!blinkT; clearInterval(blinkT); blinkT = null;
    if (was) { if (window.I18N && window.I18N.head) window.I18N.head(); else document.title = baseTitle(); }
  }
  function blinking() { return !!blinkT; }
  document.addEventListener('visibilitychange', function () { if (!hidden()) blinkStop(); });
  window.addEventListener('focus', function () { if (!hidden()) blinkStop(); });

  // ---------- browser notifications (opt-in) + the tiny service worker /sw.js ----------
  function supported() { return typeof window.Notification === 'function' && window.isSecureContext !== false; }
  function permission() { if (!supported()) return 'unsupported'; try { return Notification.permission || 'default'; } catch (e) { return 'unsupported'; } }
  function canAsk() { return permission() === 'default' && lsGet(ASK_KEY) !== 'no'; }
  function dismissAsk() { lsSet(ASK_KEY, 'no'); }
  var regP = null;
  function swReg() {
    if (!('serviceWorker' in navigator)) return Promise.resolve(null);
    if (!regP) regP = navigator.serviceWorker.register('/sw.js').catch(function () { regP = null; return null; });
    return regP;
  }
  function swReady() {
    if (!('serviceWorker' in navigator)) return Promise.resolve(null);
    return swReg().then(function (reg) {
      if (!reg) return null;
      if (reg.active) return reg;
      return Promise.race([navigator.serviceWorker.ready, new Promise(function (r) { setTimeout(function () { r(null); }, 4000); })]);
    }).catch(function () { return null; });
  }
  // Only ever called from the visitor's tap on "Turn on notifications".
  function ask() {
    if (!supported()) return Promise.resolve('unsupported');
    var fired = false;
    var done = function (p) { p = p || permission(); if (fired) return p; fired = true; if (p === 'denied') dismissAsk(); if (p === 'granted') swReg(); try { window.dispatchEvent(new CustomEvent('20fit-notify', { detail: p })); } catch (e) {} return p; };
    try {
      var r = Notification.requestPermission(done);
      return r && r.then ? r.then(done, function () { return done(); }) : Promise.resolve(permission());
    } catch (e) { return Promise.resolve(done()); }
  }
  function showReady(code, title, body) {
    if (permission() !== 'granted') return Promise.resolve(false);
    var url = '/#order/' + encodeURIComponent(code);
    var opts = { body: body || '', tag: '20fit-order-' + code, renotify: true, icon: '/icons/icon-192.png', badge: '/icons/favicon-32.png', lang: document.documentElement.lang || 'en', data: { url: url } };
    var direct = function () {
      try { var n = new Notification(title, opts); n.onclick = function () { try { window.focus(); } catch (e) {} location.hash = '#order/' + code; n.close(); }; return true; } catch (e) { return false; }
    };
    return swReady().then(function (reg) {
      if (reg && reg.showNotification) return reg.showNotification(title, opts).then(function () { return true; }, direct);
      return direct();
    }).catch(direct);
  }
  // A tap on the notification while the site is open: the service worker focuses this tab and asks it to open the order.
  try {
    if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', function (e) {
      var d = e && e.data; if (!d || d.type !== '20fit-open' || !d.url) return;
      try { var h = new URL(d.url, location.href).hash; if (h && location.hash !== h) location.hash = h; } catch (x) {}
    });
  } catch (e) {}
  // Already allowed earlier: keep the service worker registered so a later READY can be shown in the background.
  try { if (permission() === 'granted') setTimeout(swReg, 1500); } catch (e) {}

  window.OrderNotify = {
    isNotified: isNotified, markNotified: markNotified,
    chime: chime, vibrate: vibrate, muted: muted, setMuted: setMuted, soundReady: soundReady,
    blinkStart: blinkStart, blinkStop: blinkStop, blinking: blinking, hidden: hidden,
    supported: supported, permission: permission, canAsk: canAsk, dismissAsk: dismissAsk, ask: ask, showReady: showReady, swReg: swReg
  };
})();
