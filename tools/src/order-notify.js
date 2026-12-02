/* 20FIT Cafe web: "your order is ready" signals (window.OrderNotify), used by the order status page (root.logic.js).
 *
 * READY alert (brief 2026-12-02 "NOTIFIKASI ORDER READY: BUNYI + GETAR + ANIMASI"), REPEATING until the order is picked
 * up (developer 2026-12-02: looping sampai customer benar-benar ambil); "Got it" pauses it for 1 minute:
 *  - ring(): a short friendly "ding" (WebAudio, synthesised: no audio file to download) + navigator.vibrate(PATTERN),
 *    again 3 s after each vibration, until stopRing(). Browsers only allow sound after the visitor touched the page: the AudioContext is
 *    created / resumed and a silent buffer played on every tap or key press (any button of the order flow: Continue,
 *    pay, Notify me…), so it is unlocked long before READY. When the browser still refuses (no tap on this page yet,
 *    iPhone suspended the audio while the tab was in the background) ring() reports 'blocked' and the page shows
 *    "Tap to turn on sound": that tap unlocks the audio and rings. Mute toggle: 20fit-order-sound (sound only).
 *    Vibration: Android Chrome only (iPhone Safari has no navigator.vibrate: skipped without error); the phone's
 *    silent / vibrate mode is respected (WebAudio follows the ring/silent switch on iPhone).
 *  - stopRing(): the order is no longer READY (picked up / cancelled) → quiet (navigator.vibrate(0)).
 *  - ack(code): "Got it" → quiet for 1 minute (localStorage 20fit-order-snooze), then '20fit-order-snooze-end'.
 *  - wakeOn() / wakeOff(): Screen Wake Lock while the customer waits on the status page (re-taken when the tab returns).
 * Once per order (codes kept in localStorage 20fit-order-notified, so a reload never repeats it):
 *  - the tab title blinks ("✅ Order Ready! — 20FIT Cafe") while the tab is hidden; the normal title (I18N meta_title)
 *    comes back as soon as the tab is visible again.
 *  - a browser notification, only when the visitor allowed it from the opt-in card (Notification.requestPermission()
 *    is called only on that tap, and never again after a denial). Shown through the service worker /sw.js so it also
 *    appears while the tab is in the background; tapping it opens /#order/{CODE}.
 * Web Push (tab / browser closed): pushSubscribe() below + admin.20fit.id lib/cafePush.ts (needs its VAPID keys).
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

  // ---------- sound (unlocked by every tap / key press) ----------
  var ctx = null;
  var UNLOCK = ['pointerdown', 'keydown', 'touchend', 'click'];
  // Inside a tap: create / resume the AudioContext and play one silent sample (older iPhones only unlock on a real play).
  function unlock() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return Promise.resolve(false);
      if (!ctx) ctx = new AC();
      loadVoice();
      try { var b = ctx.createBuffer(1, 1, 22050), src = ctx.createBufferSource(); src.buffer = b; src.connect(ctx.destination); src.start(0); } catch (e) {}
      if (ctx.state !== 'running' && ctx.resume) return ctx.resume().then(function () { return ctx.state === 'running'; }, function () { return false; });
      return Promise.resolve(ctx.state === 'running');
    } catch (e) { return Promise.resolve(false); }
  }
  // Kept on for the whole visit: iPhone suspends the audio again in the background, the next tap wakes it up.
  UNLOCK.forEach(function (ev) { window.addEventListener(ev, function () { if (!ctx || ctx.state !== 'running') unlock().then(function (okk) { if (okk) emit('20fit-order-sound', null); }); }, { capture: true, passive: true }); });
  function muted() { return lsGet(SOUND_KEY) === 'off'; }
  function setMuted(m) { lsSet(SOUND_KEY, m ? 'off' : null); if (m) stopSound(); try { window.dispatchEvent(new CustomEvent('20fit-order-sound')); } catch (e) {} }
  function soundReady() { return !!ctx && ctx.state === 'running'; }
  // Without a tap the browser may still let a context that was unlocked before resume (e.g. back from the background).
  function wake() {
    if (!ctx) return Promise.resolve(false);
    if (ctx.state === 'running') return Promise.resolve(true);
    var t = new Promise(function (r) { setTimeout(function () { r(false); }, 400); });
    var res = ctx.resume ? ctx.resume().then(function () { return ctx.state === 'running'; }, function () { return false; }) : Promise.resolve(false);
    return Promise.race([res, t]).then(function (okk) { return okk || ctx.state === 'running'; });
  }
  var nodes = [];
  // One friendly "ding-dong" (two soft bell notes, ~0.8 s). Returns true when it played.
  function chime() {
    if (muted() || !soundReady()) return false;
    try {
      var t = ctx.currentTime;
      [[987.8, 0, 0.26], [1318.5, 0.18, 0.22], [1975.5, 0.18, 0.05]].forEach(function (n) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t + n[1]);
        g.gain.exponentialRampToValueAtTime(n[2], t + n[1] + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.7);
        o.connect(g); g.connect(ctx.destination); o.start(t + n[1]); o.stop(t + n[1] + 0.75);
        nodes.push(o); o.onended = function () { nodes = nodes.filter(function (x) { return x !== o; }); };
      });
      return true;
    } catch (e) { return false; }
  }
  function stopSound() { nodes.forEach(function (o) { try { o.stop(); } catch (e) {} }); nodes = []; }
  // "Pick up your 20FIT order" (developer 2026-12-02; sounds/pick-up-your-20fit-order.mp3, Piper TTS, LJSpeech voice =
  // public domain). Decoded once into the AudioContext; the ding is the fallback while it loads / if it cannot.
  var VOICE_URL = '/sounds/pick-up-your-20fit-order.mp3', voiceBuf = null, voiceP = null;
  function loadVoice() {
    if (voiceBuf || voiceP || !ctx || typeof fetch !== 'function') return voiceP;
    voiceP = fetch(VOICE_URL).then(function (r) { if (!r.ok) throw new Error('voice ' + r.status); return r.arrayBuffer(); })
      .then(function (b) { return new Promise(function (res, rej) { var p = ctx.decodeAudioData(b, res, rej); if (p && p.then) p.then(res, rej); }); })
      .then(function (buf) { voiceBuf = buf; return buf; })
      .catch(function () { voiceP = null; return null; });
    return voiceP;
  }
  // One "Pick up your 20FIT order". Returns its length in seconds (0 = nothing played).
  function voice() {
    if (muted() || !soundReady()) return 0;
    if (!voiceBuf) { loadVoice(); return chime() ? 0.8 : 0; }
    try {
      var src = ctx.createBufferSource(), g = ctx.createGain();
      src.buffer = voiceBuf; g.gain.value = 1; src.connect(g); g.connect(ctx.destination); src.start(0);
      nodes.push(src); src.onended = function () { nodes = nodes.filter(function (x) { return x !== src; }); };
      return voiceBuf.duration || 1.5;
    } catch (e) { return chime() ? 0.8 : 0; }
  }
  // Android Chrome: buzz–buzz–long buzz. iPhone Safari has no navigator.vibrate: nothing happens, no error.
  var PATTERN = [300, 150, 300, 150, 500];
  function canVibrate() { return typeof navigator.vibrate === 'function'; }
  function vibrate(p) { try { if (canVibrate()) return navigator.vibrate(p || PATTERN); } catch (e) {} return false; }

  // ---------- READY alert: ding + vibration repeating until the order is picked up ----------
  // Developer 2026-12-02: "bunyi notifnya looping sampai akhirnya customer benar-benar ambil orderan". ring() repeats
  // a round (ding + vibration) every gap ms after the vibration until stopRing() — the page calls it when the order is no
  // longer READY (picked up = completed, or cancelled). "Got it, I'm on my way" (ack) only pauses it for snoozeMs (1 min):
  // if the order is still not picked up after that, it rings again.
  var BURST = 3, burstGap = 30000;            // 3 times, then 30 s quiet (setBurstGap: tests / demo)
  function setBurstGap(ms) { burstGap = Math.max(1000, Number(ms) || 30000); }
  var SNOOZE_KEY = '20fit-order-snooze';      // { code: until (ms) }
  var snoozeMs = 60000;
  function snoozes() { var o; try { o = JSON.parse(lsGet(SNOOZE_KEY) || '{}'); } catch (e) { o = {}; } var n = Date.now(), out = {}; if (o && typeof o === 'object') for (var k in o) if (o[k] > n) out[k] = o[k]; return out; }
  function snoozedUntil(code) { return snoozes()[code] || 0; }
  function isSnoozed(code) { return snoozedUntil(code) > Date.now(); }
  var ringT = null, ringCode = null, snoozeT = null, lastRing = { code: null, sound: null, vibrate: false, rounds: 0 };
  function emit(name, detail) { try { window.dispatchEvent(new CustomEvent(name, { detail: detail })); } catch (e) {} }
  function stopRing() {
    var was = ringCode;
    clearTimeout(ringT); ringT = null; ringCode = null; stopSound();
    try { if (canVibrate()) navigator.vibrate(0); } catch (e) {}
    if (was) emit('20fit-order-ring', { ringing: false });
  }
  function ringing() { return ringCode; }   // the code that is ringing, or null
  // Repeats until stopRing() (opts.rounds = a fixed number, for a short alert). Resolves after the first round with
  // { sound: 'played' | 'muted' | 'blocked', vibrate, rounds }; lastRing() keeps counting.
  function ring(code, opts) {
    opts = opts || {};
    if (!code || isSnoozed(code)) return Promise.resolve({ sound: 'none', vibrate: false });
    if (ringCode === code) return Promise.resolve(lastRing);   // already ringing for it
    stopRing(); ringCode = code;
    var max = opts.rounds || 0;
    var res = { code: code, sound: muted() ? 'muted' : 'none', vibrate: false, rounds: 0 };
    lastRing = res;
    emit('20fit-order-ring', { ringing: true, code: code });
    return (muted() ? Promise.resolve(false) : wake()).then(function (canSound) {
      if (ringCode !== code) return res;
      if (!muted()) res.sound = canSound ? 'played' : 'blocked';
      if (res.sound === 'blocked') emit('20fit-order-sound-blocked', { code: code });
      var round = function () {
        ringT = null;
        if (ringCode !== code) return;
        if (isSnoozed(code)) { stopRing(); return; }
        // the sound may be allowed later (a tap anywhere): checked every round
        var len = 0;
        if (!muted() && (soundReady() || canSound)) { len = voice(); if (len) res.sound = 'played'; }
        if (vibrate(PATTERN)) res.vibrate = true;
        res.rounds++;
        if (max && res.rounds >= max) { ringT = setTimeout(function () { if (ringCode === code) { ringCode = null; emit('20fit-order-ring', { ringing: false }); } }, 1500); return; }
        // 3 in a row ("Pick up your 20FIT order" ×3 with the vibration), then burstGap of quiet, again until picked up
        var inBurst = res.rounds % BURST !== 0;
        ringT = setTimeout(round, inBurst ? Math.max(1400, len * 1000) + 600 : burstGap);
      };
      round();
      return res;
    });
  }
  // From the "Tap to turn on sound" banner (a tap, so the browser allows it): unlock, ding now, keep ringing.
  function tapSound(code) {
    if (muted()) setMuted(false);
    return unlock().then(function (okk) {
      emit('20fit-order-sound', null);
      if (!okk) return { sound: 'blocked' };
      if (ringCode === code) { chime(); lastRing.sound = 'played'; return lastRing; }
      return ring(code);
    });
  }
  // "Got it, I'm on my way": quiet for snoozeMs, then the page rings again if the order is still not picked up.
  function ack(code) {
    stopRing();
    if (code) { var o = snoozes(); o[code] = Date.now() + snoozeMs; lsSet(SNOOZE_KEY, JSON.stringify(o)); }
    clearTimeout(snoozeT);
    snoozeT = setTimeout(function () { emit('20fit-order-snooze-end', { code: code }); }, snoozeMs + 200);
    emit('20fit-order-ack', { code: code });
  }
  function setSnooze(ms) { snoozeMs = Math.max(1000, Number(ms) || 60000); }

  // ---------- Screen Wake Lock while waiting on the status page ----------
  var wl = null, wlWant = false;
  function wakeOn() {
    wlWant = true;
    if (wl || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
    try {
      navigator.wakeLock.request('screen').then(function (l) {
        if (!wlWant) { l.release().catch(function () {}); return; }
        wl = l; l.addEventListener && l.addEventListener('release', function () { if (wl === l) wl = null; });
      }).catch(function () {});
    } catch (e) {}
  }
  function wakeOff() { wlWant = false; if (wl) { try { wl.release().catch(function () {}); } catch (e) {} wl = null; } }
  function wakeActive() { return !!wl; }
  // the browser drops the lock when the tab is hidden: take it again when the customer comes back
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && wlWant) wakeOn(); });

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
  var regP = null, SW_V = '20261202';   // raise when sw.js changes
  function swReg() {
    if (!('serviceWorker' in navigator)) return Promise.resolve(null);
    // ?v=: the CDN keeps /sw.js for hours; a new version number makes every browser load the new worker at once
    if (!regP) regP = navigator.serviceWorker.register('/sw.js?v=' + SW_V).catch(function () { regP = null; return null; });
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
    var opts = { body: body || '', tag: '20fit-order-' + code, renotify: true, requireInteraction: true, vibrate: PATTERN, icon: '/icons/icon-192.png', badge: '/icons/favicon-32.png', lang: document.documentElement.lang || 'en', data: { url: url } };
    var direct = function () {
      try { var n = new Notification(title, opts); n.onclick = function () { try { window.focus(); } catch (e) {} location.hash = '#order/' + code; n.close(); }; return true; } catch (e) { return false; }
    };
    return swReady().then(function (reg) {
      if (reg && reg.showNotification) return reg.showNotification(title, opts).then(function () { return true; }, direct);
      return direct();
    }).catch(direct);
  }
  // Web Push: after notifications are allowed, this browser subscribes for the order so "ready" arrives even with the tab
  // or browser closed (the server sends it, sw.js shows it with the same tag, so it never doubles the in-page one).
  var PUSH_KEY = '20fit-push-subs';
  function b64u(s) { var p = '='.repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function pushDone() { try { var l = JSON.parse(lsGet(PUSH_KEY) || '[]'); var cut = Date.now() - 2 * 864e5; return Array.isArray(l) ? l.filter(function (x) { return x && x.at > cut; }) : []; } catch (e) { return []; } }
  function pushSubscribe(code, token, lang) {
    var A = window.CafeApi;
    if (!code || !token || !A || !A.pushKey || permission() !== 'granted' || !('PushManager' in window)) return Promise.resolve(false);
    if (pushDone().some(function (x) { return x.code === code; })) return Promise.resolve(true);
    return Promise.all([swReady(), A.pushKey()]).then(function (r) {
      var reg = r[0], key = r[1];
      if (!reg || !reg.pushManager || !key) return false;
      return reg.pushManager.getSubscription().then(function (s) { return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(key) }); })
        .then(function (s) { return A.pushSubscribe(code, token, s.toJSON ? s.toJSON() : s, lang); })
        .then(function (res) { if (res && res.ok) { var l = pushDone(); l.push({ code: code, at: Date.now() }); lsSet(PUSH_KEY, JSON.stringify(l.slice(-30))); return true; } return false; });
    }).catch(function () { return false; });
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
    chime: chime, vibrate: vibrate, canVibrate: canVibrate, PATTERN: PATTERN, muted: muted, setMuted: setMuted, soundReady: soundReady, unlock: unlock,
    ring: ring, stopRing: stopRing, ringing: ringing, lastRing: function () { return lastRing; }, tapSound: tapSound, ack: ack,
    isAcked: isSnoozed, isSnoozed: isSnoozed, snoozedUntil: snoozedUntil, setSnooze: setSnooze, setBurstGap: setBurstGap, voiceReady: function () { return !!voiceBuf; },
    wakeOn: wakeOn, wakeOff: wakeOff, wakeActive: wakeActive,
    blinkStart: blinkStart, blinkStop: blinkStop, blinking: blinking, hidden: hidden,
    supported: supported, permission: permission, canAsk: canAsk, dismissAsk: dismissAsk, ask: ask, showReady: showReady, swReg: swReg, pushSubscribe: pushSubscribe
  };
})();
