/* 20FIT Cafe — minimal service worker (cafe.20fit.id/sw.js, must stay at the site root).
 * Only for "your order is ready" notifications (tools/src/order-notify.js): a tap on one focuses the open site tab
 * (or opens a new one) on /#order/{CODE}. No caching and no fetch handler: the site always loads from the network. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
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
