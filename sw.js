// Service Worker — Trường THPT Gia Viễn B (Hệ thống Thi đua & Giao việc v9)
// Đặt tệp sw.js này cùng thư mục với index.html (và manifest.json) trên GitHub Pages (HTTPS)
const SW_VERSION = 'gvb-hd10-sw-v9';
const IDB_NAME = 'gvb_sw_bridge_db';
const IDB_STORE = 'kv';
const DEFAULT_ICON = "data:image/png;base64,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";

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Network-first passthrough (required for PWA installability on Chrome/Edge/Android)
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

// IndexedDB helper shared between index.html and sw.js
function idbOpen() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet(key) {
  try {
    const db = await idbOpen();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (e) { return null; }
}

async function idbSet(key, val) {
  try {
    const db = await idbOpen();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const req = tx.objectStore(IDB_STORE).put(val, key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  } catch (e) { return false; }
}

function buildDeepLinkUrl(data) {
  const base = (data && data.baseUrl) ? data.baseUrl : new URL('./index.html', self.registration.scope).href;
  const u = new URL(base);
  if (data.notifId) u.searchParams.set('notifId', data.notifId);
  if (data.tab)     u.searchParams.set('notifTab', data.tab);
  if (data.subTab)  u.searchParams.set('notifSub', data.subTab);
  if (data.itemId)  u.searchParams.set('notifItem', data.itemId);
  if (data.email)   u.searchParams.set('notifEmail', data.email);
  if (data.title)   u.searchParams.set('notifTitle', String(data.title).slice(0, 140));
  return u.href;
}

async function displayOsNotification(payload) {
  const title = payload.title || 'Trường THPT Gia Viễn B — Thông báo mới';
  const body = payload.body || 'Bấm vào thông báo để đăng nhập và xem chi tiết.';
  const data = {
    notifId: payload.notifId || payload.id || ('n_' + Date.now()),
    tab: payload.tab || 'assignments',
    subTab: payload.subTab || 'received',
    itemId: payload.itemId || '',
    email: payload.email || payload.targetEmail || '',
    title: title,
    baseUrl: payload.baseUrl || ''
  };
  return self.registration.showNotification(title, {
    body,
    icon: payload.icon || DEFAULT_ICON,
    badge: DEFAULT_ICON,
    tag: data.notifId,
    renotify: true,
    requireInteraction: true,
    vibrate: [200, 100, 200],
    data
  });
}

// 1. TRUE BACKGROUND PUSH EVENT (Works even when browser/tab is completely closed!)
self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (e) {
    payload = { title: 'Thông báo từ Trường THPT Gia Viễn B', body: event.data ? event.data.text() : 'Bạn có công việc hoặc thông báo mới.' };
  }
  const notif = payload.notification || {};
  const pdata = payload.data || {};
  const merged = {
    title: notif.title || payload.title || pdata.title || 'Trường THPT Gia Viễn B',
    body: notif.body || payload.body || pdata.body || 'Bấm vào để đăng nhập và xem chi tiết.',
    notifId: pdata.notifId || payload.notifId || ('push_' + Date.now()),
    tab: pdata.tab || payload.tab || 'assignments',
    subTab: pdata.subTab || payload.subTab || 'received',
    itemId: pdata.itemId || payload.itemId || '',
    email: pdata.email || payload.email || '',
    baseUrl: pdata.baseUrl || payload.baseUrl || ''
  };
  event.waitUntil(displayOsNotification(merged));
});

// 2. PERIODIC BACKGROUND SYNC (Checks Firebase Realtime DB even when page is closed on installed PWA)
async function checkCloudNotificationsInBackground() {
  const bridge = await idbGet('bridge');
  if (!bridge || !bridge.databaseURL || !bridge.userEmail) return;
  const dbUrl = bridge.databaseURL.replace(/\/+$/, '');
  const resp = await fetch(`${dbUrl}/gvb_hd10_notifications.json`, { cache: 'no-store' });
  if (!resp.ok) return;
  const raw = await resp.json();
  if (!raw) return;
  const list = Array.isArray(raw) ? raw : Object.values(raw);
  const seenArr = (await idbGet('seenIds')) || [];
  const seen = new Set(seenArr);
  const uEmail = String(bridge.userEmail || '').toLowerCase();
  const uDept = bridge.userDept || '';
  let changed = false;

  for (const n of list) {
    if (!n || !n.id || seen.has(n.id)) continue;
    const matchUser = (n.targetEmail && String(n.targetEmail).toLowerCase() === uEmail)
      || (n.targetScope === 'ALL')
      || (n.targetScope && n.targetScope === uDept);
    if (!matchUser) continue;
    if (n.senderEmail && String(n.senderEmail).toLowerCase() === uEmail) continue;
    if (Array.isArray(n.readBy) && n.readBy.includes(uEmail)) continue;

    seen.add(n.id);
    changed = true;
    await displayOsNotification({
      title: n.title,
      body: n.body,
      notifId: n.id,
      tab: n.tab || 'assignments',
      subTab: n.subTab || 'received',
      itemId: n.itemId || '',
      email: n.targetEmail || bridge.userEmail,
      baseUrl: bridge.appUrl || ''
    });
  }
  if (changed) {
    await idbSet('seenIds', Array.from(seen).slice(-400));
  }
}

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'gvb-bg-notif-sync') {
    event.waitUntil(checkCloudNotificationsInBackground());
  }
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'gvb-bg-notif-sync') {
    event.waitUntil(checkCloudNotificationsInBackground());
  }
});

// 3. CLICK NOTIFICATION -> FOCUS EXISTING WINDOW OR OPEN LOGIN & ROUTE STRAIGHT TO ITEM
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const targetUrl = buildDeepLinkUrl(data);

  event.waitUntil((async () => {
    const allClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of allClients) {
      if ('focus' in client) {
        await client.focus();
        client.postMessage({ type: 'NOTIF_CLICK', data });
        return;
      }
    }
    if (self.clients.openWindow) {
      await self.clients.openWindow(targetUrl);
    }
  })());
});

// 4. MESSAGES FROM OPEN PAGE (Test notification, sync bridge config)
self.addEventListener('message', (event) => {
  const msg = event.data || {};
  if (msg.type === 'SYNC_BRIDGE' && msg.bridge) {
    event.waitUntil(idbSet('bridge', msg.bridge));
  } else if (msg.type === 'MARK_SEEN' && Array.isArray(msg.ids)) {
    event.waitUntil((async () => {
      const prev = new Set((await idbGet('seenIds')) || []);
      msg.ids.forEach(id => prev.add(id));
      await idbSet('seenIds', Array.from(prev).slice(-400));
    })());
  } else if (msg.type === 'SHOW_NOTIF' && msg.payload) {
    event.waitUntil(displayOsNotification(msg.payload));
  } else if (msg.type === 'SCHEDULE_TEST_NOTIF' && msg.payload) {
    const delay = Math.min(30000, Math.max(1000, Number(msg.delayMs) || 5000));
    event.waitUntil(new Promise(res => setTimeout(() => displayOsNotification(msg.payload).then(res), delay)));
  }
});
