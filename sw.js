/* 20FIT Cafe — minimal service worker (cafe.20fit.id/sw.js, must stay at the site root).
 * Only for "your order is ready" notifications (tools/src/order-notify.js): a tap on one focuses the open site tab
 * (or opens a new one) on /#order/{CODE}. No caching and no fetch handler: the site always loads from the network. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
// "Your order is ready" pushed by admin.20fit.id (lib/cafePush.ts) while the site may be closed. Same tag as the in-page
// notification (20fit-order-{CODE}), so the customer never sees it twice.
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  if (!d.title) return;
  e.waitUntil(self.registration.showNotification(d.title, {
    body: d.body || '', tag: d.tag || '20fit-order', renotify: true, icon: '/icons/icon-192.png', badge: '/icons/favicon-32.png',
    // Android: buzz–buzz–long buzz (same pattern as the open page); iPhone uses the system sound / vibration
    vibrate: d.vibrate || [300, 150, 300, 150, 500], data: { url: d.url || '/' }, requireInteraction: true
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = new URL((e.notification.data && e.notification.data.url) || '/', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (new URL(c.url).origin === self.location.origin) { c.postMessage({ type: '20fit-open', url: url }); return c.focus(); }
    }
    return self.clients.openWindow(url);
  }));
});
