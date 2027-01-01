/* App ghi chú riêng — nhớ trang để mở được khi mất mạng. Luôn thử lấy bản mới trước; mất mạng mới dùng bản đã nhớ. Không đụng các yêu cầu tới GitHub. */
const KHO = 'ghi-chu-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r, { cache: 'no-store' }).then(res => { if (res && res.ok) { const c = res.clone(); caches.open(KHO).then(k => k.put(r, c)).catch(() => {}); } return res; }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./'))));
});
