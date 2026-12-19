/* Offline copy of the trip page. Bump VERSION whenever any file here changes. */
const VERSION = "trip-v24";
const FILES = ["./", "index.html", "css/style.css", "js/app.js", "js/trip.js", "js/data.js",
  "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "manifest.webmanifest", "icon.svg", "img/rig.png"];
const TILES = "trip-tiles";
const PHOTOS = "trip-photos";
const MAX_TILES = 800;

self.addEventListener("install", e => {
  // cache: "reload" skips the browser cache, so a new version never saves an older copy of a file
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== TILES && k !== PHOTOS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function trimTiles() {
  const c = await caches.open(TILES), keys = await c.keys();
  for (let i = 0; i < keys.length - MAX_TILES; i++) await c.delete(keys[i]);
}

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.hostname === "api.github.com") return;
  // Live check-ins: network first, saved copy when offline
  const live = url.origin === location.origin && (url.pathname.endsWith("/status.json") ? "status.json" : url.pathname.endsWith("/track.json") ? "track.json" : "");
  if (live) {
    const empty = live === "status.json" ? '{"checkins":[]}' : '{"points":[]}';
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(live, copy)); return r; })
      .catch(() => caches.match(live).then(r => r || new Response(empty, { headers: { "Content-Type": "application/json" } }))));
    return;
  }
  // Photos never change once uploaded: keep each one after the first view
  if (url.origin === location.origin && url.pathname.includes("/photos/")) {
    e.respondWith(caches.open(PHOTOS).then(c => c.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  // Map tiles: keep the ones already seen so the map works without signal
  if (url.hostname === "tile.openstreetmap.org") {
    e.respondWith(caches.open(TILES).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === "opaque") { c.put(req, r.clone()); trimTiles(); } return r; }))));
    return;
  }
  // Page files and fonts: saved copy at once, refreshed in the background
  if (url.origin === location.origin || url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com")) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreSearch: url.origin === location.origin }).then(hit => {
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
  }
});
