// Service worker của Shime: chạy được khi mạng yếu / mất mạng, và hiện thông báo nhắc ôn.
// Đổi VERSION khi sửa file trong danh sách để máy tải bản mới.
const VERSION = 'shime-v18';
const IMG = 'shime-img';
const CORE = ['/', '/index.html', '/app.css?v=18', '/mon/khtn6.js?v=18', '/mon/tienganh.js?v=18', '/mon/su6.js?v=18', '/mon/dia6.js?v=18', '/mon/mau.js?v=18', '/mon/tsa-hoa.js?v=18', '/mon/tsa-sinh.js?v=18', '/fsrs.js?v=18', '/app.js?v=18', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/favicon.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION && k !== IMG).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Ảnh "Bài trên lớp": tên là mã băm nội dung, không bao giờ đổi, nên lưu riêng và giữ qua các bản.
  if (url.pathname.startsWith('/api/img/')) {
    e.respondWith(caches.open(IMG).then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (url.pathname.startsWith('/api/')) return;
  // Trang: lấy từ mạng trước (để có bản mới), mất mạng thì dùng bản đã lưu.
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(VERSION).then((x) => x.put('/', c)); return r; }).catch(() => caches.match('/')));
    return;
  }
  // Code, ảnh, font: dùng bản đã lưu, chưa có thì tải và lưu lại.
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(VERSION).then((x) => x.put(e.request, c)); }
    return r;
  })));
});

// Nội dung gửi từ máy chủ: { title, body, url, tag }.
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Shime', {
    body: d.body || 'Đến giờ ôn bài rồi!',
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    tag: d.tag || 'shime-nhac',
    data: { url: d.url || '/' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) if ('navigate' in c) return c.focus().then(() => c.navigate(url));
    return self.clients.openWindow(url);
  }));
});
