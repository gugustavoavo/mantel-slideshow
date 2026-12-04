// Serves the decrypted slideshow under v/ once the key is in IndexedDB. Everything on the server is ciphertext.
const CFG = {"salt":"265c1d71e2a56b6025a113ec891d4866","iter":600000};
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', woff2: 'font/woff2', mp4: 'video/mp4' };
const db = () => new Promise((ok, no) => { const r = indexedDB.open('show', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const getKey = async () => { const d = await db(); const v = await new Promise((ok) => { const r = d.transaction('k').objectStore('k').get(CFG.salt); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); }); d.close(); return v && v.raw && v.until > Date.now() ? crypto.subtle.importKey('raw', v.raw, 'AES-GCM', false, ['decrypt']) : null; };
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('message', (e) => { if (e.data === 'claim') e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), root = new URL('./', self.registration.scope).pathname + 'v/';
  if (u.origin !== location.origin || !u.pathname.startsWith(root)) return;
  e.respondWith((async () => {
    const key = await getKey(); if (!key) return new Response('Please log in again.', { status: 401 });
    const p = decodeURIComponent(u.pathname.slice(root.length));
    const id = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(CFG.salt + p))).slice(0, 32);
    const r = await fetch(new URL('x/' + id + '.bin', self.registration.scope), { cache: 'no-cache' }); if (!r.ok) return new Response('Not found', { status: 404 });
    const b = new Uint8Array(await r.arrayBuffer());
    const out = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12));
    return new Response(out, { headers: { 'Content-Type': T[p.split('.').pop().toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' } });
  })().catch(() => new Response('Could not load', { status: 500 })));
});
