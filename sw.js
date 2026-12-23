/* MIS DIAMANTES PRO: hace que la app abra sin internet, avisa cuando subís una versión nueva
   y recibe los comprobantes que le compartís desde WhatsApp.
   Tus ventas, clientes y fotos NO pasan por aquí ni van a GitHub: viven solo en tu teléfono. */
const SELLO = '20261223-v18';
const APP = 'diamantes-app', BUZON = 'diamantes-buzon';
const RAIZ = new URL('./', self.location).href;
const EXTRAS = ['manifest.json', 'icono-192.png', 'icono-512.png', 'icono-borde-512.png'];

// Pide la página y confirma que de verdad es la app (no el aviso de una red wifi ni un error de GitHub)
async function pedir() {
  const r = await fetch(RAIZ, { cache: 'no-cache' });
  if (!r.ok || r.redirected) throw new Error('no-app');
  if (!(await r.clone().text()).includes('name="app-id" content="mis-diamantes-pro"')) throw new Error('no-app');
  return r;
}
async function extras(c) {
  await Promise.all(EXTRAS.map(async (x) => {
    try { const r = await fetch(x, { cache: 'no-cache' }); if (r.ok) await c.put(new URL(x, RAIZ).href, r); } catch (e) { }
  }));
}
// Solo les avisa a las ventanas de esta app: en el mismo usuario de GitHub puede haber otras
async function avisar() {
  (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).forEach((w) => { if (w.url.startsWith(RAIZ)) w.postMessage('version-nueva'); });
}
// Guarda la página si es distinta a la que ya estaba, y dice si cambió
async function guardar(c, r) {
  const vieja = await c.match(RAIZ);
  if (vieja && (await vieja.text()) === (await r.clone().text())) return false;
  await c.put(RAIZ, r); await extras(c);
  return !!vieja;
}

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const c = await caches.open(APP);
    const cambio = await guardar(c, await pedir());
    await self.skipWaiting();
    if (cambio) await avisar();
  })());
});
self.addEventListener('activate', (ev) => ev.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (ev) => {
  const q = ev.request;
  if (!q.url.startsWith(RAIZ)) return;
  const nombre = q.url.slice(RAIZ.length).split(/[?#]/)[0];
  if (q.method === 'POST' && nombre === 'recibir') { ev.respondWith(recibir(q)); return; }
  if (q.method !== 'GET') return;
  /* solo la app se abre desde el teléfono: las otras carpetas (como version-16/) se piden a internet */
  if (q.mode === 'navigate') { if (nombre === '' || nombre === 'index.html') ev.respondWith(abrir(ev)); return; }
  if (EXTRAS.includes(nombre)) ev.respondWith(guardado(q.url));
});

// Abre al instante lo que ya está en el teléfono y, si hay internet, revisa si subiste algo nuevo
async function abrir(ev) {
  const c = await caches.open(APP), g = await c.match(RAIZ);
  if (!g) { try { const r = await pedir(); await c.put(RAIZ, r.clone()); return r; } catch (e) { return fetch(ev.request); } }
  ev.waitUntil((async () => { try { if (await guardar(c, await pedir())) await avisar(); } catch (e) { } })());
  return g;
}
async function guardado(url) {
  const c = await caches.open(APP), g = await c.match(url, { ignoreSearch: true });
  if (g) return g;
  const r = await fetch(url);
  if (r.ok) await c.put(url, r.clone());
  return r;
}
// Lo que compartís desde otra app se deja en el buzón y se abre la app para decir de quién es
async function recibir(q) {
  try {
    const c = await caches.open(BUZON), t = Date.now(); let n = 0;
    for (const f of (await q.formData()).getAll('archivos')) {
      if (f && f.size) await c.put(RAIZ + 'buzon/' + t + '-' + (n++), new Response(f, { headers: { 'content-type': f.type || 'application/octet-stream' } }));
    }
  } catch (e) { }
  return Response.redirect(RAIZ + '?recibido=1', 303);
}
