{
const T = window.TRIP, LEGS = window.ROUTE_LEGS || [];
const $ = s => document.querySelector(s);
const TZ = "Africa/Johannesburg";
const RED = "#d4502a", BLUE = "#2f6f95";
const FRESH_MS = 3 * 3600e3;
// ?at=2026-12-19T12:00 previews the page at another SA time (for testing)
const AT = (() => { const m = /[?&]at=([\dT:-]{16})/.exec(location.search); return m ? Date.parse(m[1] + ":00+02:00") - Date.now() : 0; })();
const now = () => Date.now() + AT;

/* ---------- geometry ---------- */
const rad = Math.PI / 180;
const hav = (a, b) => {
  const d = Math.sin((b[0] - a[0]) * rad / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin((b[1] - a[1]) * rad / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(d));
};
const path = []; // [lat, lon, km, legId]
LEGS.forEach(l => l.pts.forEach(p => {
  const q = path[path.length - 1];
  path.push([p[0], p[1], q ? q[2] + hav(q, p) : 0, l.id]);
}));
const OUT_KM = path.length ? path[path.length - 1][2] : 0;
const HOME_ON = T.showHome !== false;
const HOME_ROUTE = HOME_ON ? T.homeRoute : [];
const TOTAL_KM = OUT_KM + (HOME_ON ? T.homeKm : 0);
const HOME_STOPS = HOME_ON ? T.homeStops || [] : [], HOME_PLACES = HOME_ON ? T.homePlaces || [] : [];
const DAYS = T.days.filter(d => HOME_ON || !d.home);

const S = {};
let from = 0;
T.stops.forEach(s => {
  S[s.id] = s;
  if (s.lat == null) { s.lat = path[0][0]; s.lon = path[0][1]; s.km = 0; return; }
  let best = from, bd = Infinity;
  for (let i = from; i < path.length; i++) { const d = hav(path[i], [s.lat, s.lon]); if (d < bd) { bd = d; best = i; } }
  s.km = path[best][2]; from = best;
});

function pointAt(km) {
  if (km <= 0) return [path[0][0], path[0][1]];
  for (let i = 1; i < path.length; i++) {
    if (path[i][2] >= km) {
      const a = path[i - 1], b = path[i], f = (km - a[2]) / ((b[2] - a[2]) || 1);
      return [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])];
    }
  }
  const z = path[path.length - 1]; return [z[0], z[1]];
}
function pathTo(km) {
  const out = [];
  for (const p of path) { if (p[2] > km) break; out.push([p[0], p[1]]); }
  out.push(pointAt(km));
  return out;
}
const homeLens = HOME_ROUTE.slice(1).map((p, i) => hav(HOME_ROUTE[i], p));
const homeLen = homeLens.reduce((a, b) => a + b, 0);
function homeTo(f) {
  let left = f * homeLen; const out = [HOME_ROUTE[0]];
  for (let i = 0; i < homeLens.length; i++) {
    const a = HOME_ROUTE[i], b = HOME_ROUTE[i + 1];
    if (left <= homeLens[i]) { const g = left / homeLens[i]; out.push([a[0] + g * (b[0] - a[0]), a[1] + g * (b[1] - a[1])]); return out; }
    left -= homeLens[i]; out.push(b);
  }
  return out;
}
function nearestOnPath(ll) {
  let bd = Infinity, km = 0;
  for (const p of path) { const d = hav(p, ll); if (d < bd) { bd = d; km = p[2]; } }
  return { d: bd, km };
}
function nearestStop(ll, maxKm) {
  let best = null, bd = maxKm;
  for (const s of [...T.stops, ...T.sideTrips, ...HOME_STOPS, ...HOME_PLACES]) { const d = hav([s.lat, s.lon], ll); if (d < bd) { bd = d; best = s; } }
  return best;
}

/* ---------- time ---------- */
const ts = s => Date.parse(s + ":00+02:00");
const parts = (t, o) => Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, ...o }).formatToParts(t).map(p => [p.type, p.value]));
const ymd = t => { const p = parts(t, { year: "numeric", month: "2-digit", day: "2-digit" }); return `${p.year}-${p.month}-${p.day}`; };
const dayStr = t => { const p = parts(t, { weekday: "short", day: "numeric", month: "short" }); return `${p.weekday} ${p.day} ${p.month}`; };
const hm = t => { const p = parts(t, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }); return `${p.hour}:${p.minute}`; };
const noon = d => Date.parse(d + "T12:00:00+02:00");
const ago = t => {
  const m = Math.round((now() - t) / 60000);
  if (m < 2) return "just now";
  if (m < 60) return `${m} min ago`;
  if (m < 36 * 60) return `${Math.round(m / 60)} h ago`;
  return `on ${dayStr(t)}`;
};
const fmtKm = k => Math.round(k).toLocaleString("en-US");

/* ---------- where the plan says we are ---------- */
const D = T.drives.map(d => ({ t0: ts(d[0]), t1: ts(d[1]), a: S[d[2]], b: S[d[3]] }));
const H = (HOME_ON ? T.homeDrives : []).map(h => ({ t0: ts(h[0]), t1: ts(h[1]), f0: h[2], f1: h[3] }));
function plan(t) {
  if (t < D[0].t0) return { state: "before", km: 0, stop: S.start, next: D[0] };
  for (let i = 0; i < D.length; i++) {
    const d = D[i];
    if (t < d.t0) return { state: "at", km: D[i - 1].b.km, stop: D[i - 1].b, next: d };
    if (t <= d.t1) return { state: "drive", km: d.a.km + (t - d.t0) / (d.t1 - d.t0) * (d.b.km - d.a.km), from: d.a, to: d.b, eta: d.t1 };
  }
  const last = D[D.length - 1].b;
  if (!H.length) return { state: "at", km: last.km, stop: last, next: null };
  if (t < H[0].t0) return { state: "at", km: last.km, stop: last, next: { t0: H[0].t0, home: true } };
  for (let i = 0; i < H.length; i++) {
    const h = H[i];
    if (t < h.t0) return { state: "overnight", km: OUT_KM, ret: H[i - 1].f1, stop: HOME_STOPS[i - 1], next: { t0: h.t0, home: true } };
    if (t <= h.t1) return { state: "homeward", km: OUT_KM, ret: h.f0 + (t - h.t0) / (h.t1 - h.t0) * (h.f1 - h.f0), eta: H[H.length - 1].t1 };
  }
  return { state: "home", km: OUT_KM, ret: 1 };
}

/* ---------- status (check-ins) ---------- */
let status = { checkins: [] };
let track = []; // [isoTime, lat, lon] recorded by the phone
const ISO = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z$/;
let famStatus = null;
const LS = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const queue = () => { try { const q = JSON.parse(LS.get("tripQueue") || "[]"); return Array.isArray(q) ? q : []; } catch (e) { return []; } };
const clean = list => (Array.isArray(list) ? list : []).filter(c => c && typeof c.t === "string" && !isNaN(Date.parse(c.t))).map(c => ({
  t: c.t,
  lat: typeof c.lat === "number" ? c.lat : null,
  lon: typeof c.lon === "number" ? c.lon : null,
  msg: typeof c.msg === "string" ? c.msg.slice(0, 140) : "",
  stop: typeof c.stop === "string" ? c.stop.slice(0, 60) : "",
  auto: c.auto === true,
  photos: Array.isArray(c.photos) ? c.photos.filter(p => typeof p === "string" && PHOTO_RE.test(p)).slice(0, 4) : [],
  waiting: Array.isArray(c.pics) ? c.pics.length : 0,
  pending: !!c.pending
}));
const PHOTO_RE = /^photos\/[\w-]+\.jpg$/;
function checkins() {
  let base = status;
  if (famStatus && (famStatus.updated || "") > (status.updated || "")) base = famStatus;
  const pend = isFamily() ? queue().map(c => ({ ...c, pending: true })) : [];
  const seen = new Set();
  return clean([...pend, ...(base.checkins || [])]).filter(c => !seen.has(c.t) && seen.add(c.t)).sort((a, b) => Date.parse(b.t) - Date.parse(a.t));
}
async function loadStatus() {
  try {
    const r = await fetch("status.json?t=" + Date.now(), { cache: "no-store" });
    if (r.ok) { const d = await r.json(); if (d && Array.isArray(d.checkins)) status = d; }
  } catch (e) {}
  try {
    const r = await fetch("track.json?t=" + Date.now(), { cache: "no-store" });
    if (r.ok) {
      const d = await r.json();
      if (d && Array.isArray(d.points)) track = d.points.filter(p => Array.isArray(p) && ISO.test(p[0]) && typeof p[1] === "number" && typeof p[2] === "number");
    }
  } catch (e) {}
  render();
}

/* ---------- current position: fresh check-in beats the plan ---------- */
function current() {
  const t = now(), p = plan(t), list = checkins();
  const loc = list.find(c => c.lat != null);
  const cur = { p, list, loc, fresh: false, km: p.km, ret: p.ret || 0, ll: null };
  if (loc && t - Date.parse(loc.t) < FRESH_MS && t - Date.parse(loc.t) > -6e5) {
    cur.fresh = true; cur.ll = [loc.lat, loc.lon];
    if (!p.ret) { const n = nearestOnPath(cur.ll); if (n.d < 15) cur.km = n.km; }
  } else {
    cur.ll = p.ret ? homeTo(p.ret).pop() : pointAt(p.km);
  }
  return cur;
}

/* ---------- map ---------- */
let map = null, doneLine, doneHome, usMarker, trackLine, photoLayer, photoSig = "";
const CAM = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M5.5 2.5h5l1 1.5H14a1 1 0 0 1 1 1V13a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h2.5zM8 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 1.4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z"/></svg>';
const zoomLabels = []; // [marker, text, options]: labels shown only when zoomed in
const labelOn = new Map();
function syncLabels() {
  const on = map.getZoom() >= 7;
  for (const [m, text, o] of zoomLabels) {
    if (labelOn.get(m) === on) continue;
    m.unbindTooltip(); m.bindTooltip(text, { ...o, permanent: on }); labelOn.set(m, on);
  }
}
function popupFor(s) {
  const box = el("div", "pop");
  box.append(el("b", "", s.name));
  const sub = [s.kind === "fuel" ? (s.opt ? "Fuel stop (optional)" : "Fuel stop") : s.kind === "permit" ? "Park permit" : "", s.nights || s.when || ""].filter(Boolean).join(", ");
  if (sub) box.append(el("span", "", sub));
  if (s.note) box.append(el("p", "", s.note));
  return box;
}
const PUMP = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M2.5 2h7v12h-7zM4 3.5v3.5h4V3.5z"/><path d="M9.5 6h1.3c.5 0 .9.4.9.9v4.3a1 1 0 0 0 2 0V5.6L12 3.6" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
function initMap() {
  if (!window.L || !path.length) { $("#map").textContent = "The map could not load. The route list below still works."; return; }
  const dark = document.documentElement.dataset.theme === "dark" || (document.documentElement.dataset.theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  map = L.map("map", { scrollWheelZoom: false, zoomSnap: 0.5, attributionControl: true });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  document.documentElement.classList.toggle("darkmap", dark);
  L.polyline(HOME_ROUTE, { color: BLUE, weight: 3, opacity: .7, dashArray: "6 9" }).addTo(map);
  LEGS.forEach(l => L.polyline(l.pts, { color: BLUE, weight: 4, opacity: .85 }).addTo(map));
  doneLine = L.polyline([], { color: RED, weight: 6, opacity: .95 }).addTo(map);
  doneHome = L.polyline([], { color: RED, weight: 5, opacity: .95, dashArray: "6 9" }).addTo(map);
  const pin = (cls, size) => L.divIcon({ className: "", html: `<div class="pin ${cls}" style="width:${size}px;height:${size}px"></div>`, iconSize: [size, size], iconAnchor: [size / 2, size / 2] });
  const narrow = $("#map").clientWidth < 600;
  [...T.stops, ...HOME_PLACES].forEach(s => {
    const night = s.kind === "night" || s.kind === "home";
    let icon;
    if (s.kind === "fuel") icon = L.divIcon({ className: "", html: `<div class="fuel${s.opt ? " opt" : ""}">${PUMP}</div>`, iconSize: [20, 20], iconAnchor: [10, 10] });
    else if (s.kind === "permit") icon = L.divIcon({ className: "", html: '<div class="park"></div>', iconSize: [18, 18], iconAnchor: [9, 9] });
    else icon = pin(s.kind, night ? 18 : 11);
    const m = L.marker([s.lat, s.lon], { icon, keyboard: false, title: s.name, zIndexOffset: night ? 200 : s.kind === "permit" ? 150 : 0 }).addTo(map);
    m.bindPopup(popupFor(s), { closeButton: true, maxWidth: 260 });
    const o = { className: "lbl", direction: s.side || "right", offset: [s.side === "left" ? -10 : 10, 0] };
    if (night) m.bindTooltip(narrow ? (s.short || s.name) : s.name + (s.nights ? ", " + s.nights : ""), { ...o, permanent: true });
    else if (s.kind === "permit") m.bindTooltip(`${s.short || s.name}: permit`, { ...o, className: "lbl park-lbl", permanent: true });
    else if (s.kind === "fuel") zoomLabels.push([m, `Fuel${s.opt ? " (optional)" : ""}: ${s.short || s.name}`, { ...o, className: "lbl fuel-lbl" }]);
    else m.bindTooltip(s.name, o);
  });
  (HOME_ON ? T.homeStops || [] : []).forEach(s => {
    const m = L.marker([s.lat, s.lon], { icon: pin("night", 18), keyboard: false, title: s.name, zIndexOffset: 200 }).addTo(map);
    m.bindPopup(popupFor(s), { closeButton: true, maxWidth: 260 });
    m.bindTooltip(narrow ? s.name : `${s.name}, ${s.nights}`, { className: "lbl", direction: s.side || "right", offset: [10, 0], permanent: true });
  });
  if (T.dayTrip) L.polyline(T.dayTrip, { className: "daytrip", weight: 3, dashArray: "2 7", lineCap: "round", interactive: false }).addTo(map);
  T.sideTrips.forEach(s => L.marker([s.lat, s.lon], { icon: pin("side", 14), keyboard: false }).addTo(map).bindTooltip(`${s.name}: ${s.note}`, { className: "lbl", direction: "top" }));
  trackLine = L.polyline([], { color: "#ff1fb4", weight: 3.5, opacity: .95 }).addTo(map);
  photoLayer = L.layerGroup().addTo(map);
  usMarker = L.marker(pointAt(0), { icon: L.divIcon({ className: "", html: '<div class="us"><img src="img/rig.png" alt="" width="84" height="19"><b></b><i></i></div>', iconSize: [84, 40], iconAnchor: [42, 28] }), zIndexOffset: 1000, title: "Where we are" }).addTo(map);
  fitAll();
  syncLabels();
  map.on("zoomend", syncLabels);
  $("#btnAll").onclick = fitAll;
  $("#btnUs").onclick = () => map.setView(usMarker.getLatLng(), 10);
}
function fitAll() {
  if (!map) return;
  const n = $("#map").clientWidth < 600;
  map.fitBounds(L.latLngBounds([...path.map(p => [p[0], p[1]]), ...HOME_ROUTE]), { paddingTopLeft: [n ? 80 : 170, 30], paddingBottomRight: [n ? 80 : 110, 60] });
}
function showDay(day) {
  if (!map) return;
  if (day.legs) map.fitBounds(L.latLngBounds(LEGS.filter(l => day.legs.includes(l.id)).flatMap(l => l.pts)), { padding: [30, 30] });
  else if (day.dayTrip && T.dayTrip) map.fitBounds(L.latLngBounds(T.dayTrip), { padding: [30, 30] });
  else if (day.home && HOME_ROUTE.length) map.fitBounds(L.latLngBounds(HOME_ROUTE), { padding: [30, 30] });
  else if (day.at) map.setView([S[day.at].lat, S[day.at].lon], 11);
  $("#map").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
}

/* ---------- render ---------- */
const STRIP = ["start", "redsands", "kakamas", "hondeklip", "waterval", "yzerfontein"];
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

function renderTop(cur) {
  const nowT = now(), today = ymd(nowT);
  const driven = Math.min(cur.km, OUT_KM) + (cur.ret || 0) * T.homeKm;
  $("#kmDone").textContent = fmtKm(driven);
  $("#kmTotal").textContent = fmtKm(TOTAL_KM);
  $("#kmBar").style.width = Math.min(100, driven / TOTAL_KM * 100).toFixed(1) + "%";
  const n = Math.round((noon(today) - noon("2026-12-15")) / 864e5) + 1;
  // Trip length in days, from the first day to the last day of the plan
  const N = Math.round((noon(DAYS[DAYS.length - 1].to || DAYS[DAYS.length - 1].d) - noon("2026-12-15")) / 864e5) + 1;
  if (n >= 1 && n <= N) $("#dayline").textContent = `Day ${n} of ${N}, ${dayStr(nowT)}`;
  else if (n > N) $("#dayline").textContent = "Trip over. Thanks for following along.";
}

function renderNow(cur) {
  const p = cur.p, nowT = now();
  let kind = "Right now", where = "", src = "", next = "";
  const near = nearestStop(cur.ll, 25);
  if (cur.fresh) {
    kind = cur.loc.auto ? `Phone GPS, ${ago(Date.parse(cur.loc.t))}` : `Checked in ${ago(Date.parse(cur.loc.t))}`;
    where = cur.loc.stop ? `At ${cur.loc.stop}` : near ? `Near ${near.name}` : "On the road";
    if (p.state === "drive" && !cur.loc.stop) where += `, heading for ${p.to.name}`;
    src = cur.loc.msg ? `“${cur.loc.msg}”` : "";
  } else {
    kind = "Best guess from our plan";
    if (p.state === "before") {
      const days = Math.round((noon(ymd(p.next.t0)) - noon(ymd(nowT))) / 864e5);
      kind = "Countdown";
      where = days <= 0 ? `Leaving today at ${hm(p.next.t0)}` : days === 1 ? `Leaving tomorrow at ${hm(p.next.t0)}` : `Leaving in ${days} days`;
    } else if (p.state === "drive") {
      const nearPlan = nearestStop(cur.ll, 30);
      where = nearPlan && nearPlan !== p.to ? `Near ${nearPlan.name}, heading for ${p.to.name}` : `On the road to ${p.to.name}`;
    } else if (p.state === "at") where = `At ${p.stop.name}`;
    else if (p.state === "overnight") { const hs = p.stop; where = hs ? `Overnight in ${hs.name}, on the way home` : "Stopped for the night on the way home"; }
    else if (p.state === "homeward") where = "On the way home";
    else where = "Home again";
    src = "";
  }
  if (p.state === "drive") next = `<b>${esc(p.to.name)}</b>about ${hm(p.eta)}, ${fmtKm(Math.max(0, p.to.km - cur.km))} km to go`;
  else if ((p.state === "before" || p.state === "at") && p.next) next = p.next.home ? `<b>Heading home</b>${dayStr(p.next.t0)}, about ${hm(p.next.t0)}` : `<b>Next: ${esc(p.next.b.name)}</b>leaving ${dayStr(p.next.t0)} about ${hm(p.next.t0)}`;
  else if (p.state === "overnight" || p.state === "homeward") next = `<b>Home</b>${dayStr(H[H.length - 1].t1)}, rough guess`;
  $("#nowKind").textContent = kind;
  $("#nowWhere").textContent = where;
  $("#nowSrc").textContent = src;
  const fix = $("#nowFix"); fix.textContent = "";
  if (cur.loc) {
    const t = Date.parse(cur.loc.t), ll = `${cur.loc.lat.toFixed(2)}, ${cur.loc.lon.toFixed(2)}`;
    const a = el("a", "", ll); a.href = `https://www.google.com/maps?q=${cur.loc.lat},${cur.loc.lon}`; a.target = "_blank"; a.rel = "noopener";
    const rel = ago(t);
    fix.append("Last position ", a, el("span", "", ` at ${hm(t)} on ${dayStr(t)}${rel.startsWith("on ") ? "" : ` (${rel})`}`));
  } else fix.textContent = "No position received yet.";
  loadWxNow(cur.ll);
  $("#nowNext").innerHTML = next;
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderStrip(cur) {
  const ol = $("#strip"); ol.textContent = "";
  const items = STRIP.map(id => S[id]);
  const HS = HOME_ON ? T.homeStops || [] : [], HF = HS.length ? T.homeDrives.slice(0, -1).map(h => h[3]) : [];
  let pos;
  if (cur.ret) {
    // between the last stop, the overnight stops on the way home, and Home
    const marks = [0, ...HF, 1]; let j = 0;
    while (j < marks.length - 2 && cur.ret >= marks[j + 1]) j++;
    pos = items.length - 1 + j + Math.min(1, (cur.ret - marks[j]) / ((marks[j + 1] - marks[j]) || 1));
  }
  else {
    pos = 0;
    for (let i = 0; i < items.length - 1; i++) if (cur.km >= items[i].km) pos = i + Math.min(1, (cur.km - items[i].km) / ((items[i + 1].km - items[i].km) || 1));
    if (cur.km >= items[items.length - 1].km - .5) pos = items.length - 1;
  }
  const all = [...items.map(s => [s.short || s.name, s.nights || "Leave 15 Dec"]), ...HS.map(s => [s.short || s.name, s.nights]), ...(HOME_ON ? [["Home", T.homeArrive || ""]] : [])];
  all.forEach((a, i) => {
    const li = el("li", Math.abs(pos - i) < .03 ? "here" : i < pos ? "done" : "");
    li.append(el("b", "", a[0]), el("span", "", a[1])); ol.append(li);
  });
  const fill = el("i", "strip-fill"); ol.append(fill);
  requestAnimationFrame(() => {
    const lis = ol.querySelectorAll("li"), i = Math.floor(pos), f = pos - i;
    const c = k => lis[k] ? lis[k].offsetLeft + lis[k].offsetWidth / 2 : 0;
    const x = c(i) + (lis[i + 1] ? f * (c(i + 1) - c(i)) : 0);
    fill.style.width = Math.max(0, x - 12) + "px";
    const box = ol.parentElement;
    if (box.scrollWidth > box.clientWidth) box.scrollLeft = Math.max(0, x - box.clientWidth / 2);
  });
}

/* ---------- weather (Open-Meteo: free, no key) ---------- */
const WX_URL = "https://api.open-meteo.com/v1/forecast?timezone=Africa%2FJohannesburg&";
const ALL_STOPS = [...T.stops, ...(HOME_ON ? T.homeStops || [] : [])];
const WX_PLACES = [...new Set(DAYS.map(d => d.wx).filter(Boolean))].map(id => ALL_STOPS.find(s => s.id === id)).filter(Boolean);
const WX_CODES = [[0, "☀️", "Clear"], [1, "🌤️", "Mostly clear"], [2, "⛅", "Partly cloudy"], [3, "☁️", "Cloudy"], [45, "🌫️", "Fog"],
  [51, "🌦️", "Drizzle"], [61, "🌧️", "Light rain"], [63, "🌧️", "Rain"], [65, "🌧️", "Heavy rain"], [66, "🌧️", "Freezing rain"],
  [71, "🌨️", "Snow"], [80, "🌦️", "Showers"], [81, "🌧️", "Heavy showers"], [82, "⛈️", "Violent showers"], [85, "🌨️", "Snow showers"],
  [95, "⛈️", "Thunderstorms"], [96, "⛈️", "Thunderstorms with hail"]];
const wxInfo = c => { let r = WX_CODES[0]; for (const x of WX_CODES) if (c >= x[0]) r = x; return { icon: r[1], text: r[2] }; };
const addDays = (d, n) => new Date(Date.parse(d + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
let wx = null;
try { const c = JSON.parse(LS.get("tripWx") || "null"); if (c && c.places && c.v === 1) wx = c; } catch (e) {}
let wxBusy = false;
async function loadWeather() {
  if (wxBusy || !WX_PLACES.length || (wx && Date.now() - wx.at < 3 * 3600e3)) return;
  wxBusy = true;
  try {
    const q = `latitude=${WX_PLACES.map(s => s.lat.toFixed(2)).join(",")}&longitude=${WX_PLACES.map(s => s.lon.toFixed(2)).join(",")}` +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max&forecast_days=16";
    const r = await fetch(WX_URL + q);
    if (r.ok) {
      let d = await r.json(); if (!Array.isArray(d)) d = [d];
      const places = {};
      WX_PLACES.forEach((s, i) => { const x = d[i] && d[i].daily; if (x && Array.isArray(x.time)) places[s.id] = x; });
      wx = { v: 1, at: Date.now(), places }; LS.set("tripWx", JSON.stringify(wx)); renderDays();
    }
  } catch (e) {} finally { wxBusy = false; }
}
function wxDay(id, date) {
  const x = wx && wx.places[id]; if (!x) return null;
  const i = x.time.indexOf(date); if (i < 0) return null;
  const n = k => (Array.isArray(x[k]) && typeof x[k][i] === "number" ? x[k][i] : null);
  if (n("temperature_2m_max") == null) return null;
  return { code: n("weather_code") || 0, max: Math.round(n("temperature_2m_max")), min: Math.round(n("temperature_2m_min")),
    rain: n("precipitation_probability_max"), wind: Math.round(n("wind_speed_10m_max") || 0), gust: Math.round(n("wind_gusts_10m_max") || 0) };
}
function wxBox(d, today) {
  if (!d.wx) return null;
  const s = ALL_STOPS.find(x => x.id === d.wx); if (!s) return null;
  const place = s.short || s.name, end = d.to || d.d;
  if (end < today) return null;
  const dates = []; for (let x = d.d; x <= end; x = addDays(x, 1)) if (x >= today) dates.push(x);
  const box = el("div", "wx"), have = dates.map(x => [x, wxDay(d.wx, x)]).filter(p => p[1]);
  if (!have.length) {
    const from = addDays(dates[0], -15);
    if (wx) box.append(el("span", "later", from > today ? `${place} forecast from ${dayStr(noon(from))}` : `${place} forecast soon`));
    return wx ? box : null;
  }
  const detail = w => `${wxInfo(w.code).text}, ${w.max}° / ${w.min}°` + (w.rain >= 20 ? `, ${w.rain}% chance of rain` : "") + `, wind ${w.wind} km/h` + (w.gust >= 50 ? `, gusts ${w.gust}` : "");
  if (dates.length === 1) {
    const w = have[0][1], c = el("span", "w");
    c.title = detail(w);
    c.append(el("span", "e", wxInfo(w.code).icon), el("b", "", `${w.max}° / ${w.min}°`), el("small", "", `${place}: ${wxInfo(w.code).text.toLowerCase()}` + (w.rain >= 20 ? `, ${w.rain}% rain` : "") + `, wind ${w.wind} km/h`));
    if (w.gust >= 50) c.append(el("small", "gust", `gusts ${w.gust}`));
    box.append(c);
  } else {
    box.append(el("small", "later", `${place}:`));
    have.forEach(([x, w]) => {
      const c = el("span", "w"); c.title = `${dayStr(noon(x))}: ${detail(w)}`;
      c.append(el("small", "", dayStr(noon(x)).slice(0, 6)), el("span", "e", wxInfo(w.code).icon), el("b", "", `${w.max}°`));
      if (w.gust >= 50) c.append(el("small", "gust", "windy"));
      box.append(c);
    });
    const last = have[have.length - 1][0];
    if (last < dates[dates.length - 1]) {
      const from = addDays(addDays(last, 1), -15), left = dates.filter(x => x > last).length;
      box.append(el("small", "later", from > today ? `${left} more day${left > 1 ? "s" : ""} from ${dayStr(noon(from))}` : `${left} more day${left > 1 ? "s" : ""} soon`));
    }
  }
  return box;
}
let wxNow = null, wxNowBusy = false;
async function loadWxNow(ll) {
  const box = $("#nowWx"); if (!box || !ll) return;
  const key = ll.map(v => v.toFixed(1)).join(",");
  const show = () => {
    box.textContent = "";
    if (!wxNow || wxNow.key !== key) return;
    const i = wxInfo(wxNow.code);
    box.append(`${i.icon} Weather here now: `, el("b", "", `${wxNow.temp}°`), `, ${i.text.toLowerCase()}, wind ${wxNow.wind} km/h` + (wxNow.gust >= 50 ? `, gusts ${wxNow.gust}` : ""));
  };
  show();
  if (wxNowBusy || (wxNow && wxNow.key === key && Date.now() - wxNow.at < 3600e3)) return;
  wxNowBusy = true;
  try {
    const [la, lo] = key.split(",");
    const r = await fetch(WX_URL + `latitude=${la}&longitude=${lo}&current=temperature_2m,weather_code,wind_speed_10m,wind_gusts_10m`);
    if (r.ok) {
      const c = (await r.json()).current;
      if (c && typeof c.temperature_2m === "number") { wxNow = { key, at: Date.now(), temp: Math.round(c.temperature_2m), code: c.weather_code || 0, wind: Math.round(c.wind_speed_10m || 0), gust: Math.round(c.wind_gusts_10m || 0) }; show(); }
    }
  } catch (e) {} finally { wxNowBusy = false; }
}

function renderDays() {
  const today = ymd(now()), ol = $("#days"); ol.textContent = "";
  DAYS.forEach(d => {
    const end = d.to || d.d, isToday = today >= d.d && today <= end;
    const li = el("li", isToday ? "today" : end < today ? "past" : "");
    li.tabIndex = 0;
    const when = el("div", "when", d.to ? `${dayStr(noon(d.d)).slice(4)} to ${dayStr(noon(d.to)).slice(4)}` : dayStr(noon(d.d)));
    when.append(el("span", "", `Day ${d.n}`));
    const body = el("div");
    const h = el("h3", "", d.title); if (isToday) h.append(el("span", "chip", "Today"));
    const meta = [d.km ? `${fmtKm(d.km)} km` + (d.hrs ? `, ${d.hrs}` : "") : "", `Night: ${d.night}`].filter(Boolean).join(". ");
    body.append(h, el("p", "", d.text), el("p", "meta", meta));
    const w = wxBox(d, today); if (w) body.append(w);
    li.append(when, body);
    li.onclick = () => showDay(d);
    li.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showDay(d); } };
    ol.append(li);
  });
}

function renderLog(list) {
  const ul = $("#log"); ul.textContent = "";
  if (!list.length) { ul.append(el("li", "empty", "Nothing yet. Our first check-in will appear here once we're on the road.")); return; }
  list.filter((c, i) => i === 0 || !c.auto || c.msg).slice(0, 40).forEach(c => {
    const li = el("li"), t = Date.parse(c.t);
    const near = c.lat != null ? nearestStop([c.lat, c.lon], 30) : null;
    li.append(el("time", "", `${dayStr(t)}, ${hm(t)}`));
    li.append(el("span", "pl", c.stop ? c.stop : near ? `Near ${near.name}` : c.lat != null ? "On the road" : "Message"));
    if (c.msg) li.append(el("span", "m", c.msg));
    if (c.photos.length) li.append(photoStrip(c.photos, c.photos.length === 1 ? "ph one" : "ph"));
    if (c.waiting) li.append(el("span", "wait", c.waiting === 1 ? "1 photo waiting to send" : `${c.waiting} photos waiting to send`));
    if (c.auto) li.append(el("span", "au", "Automatic update"));
    if (c.pending) li.append(el("span", "wait", "Waiting for signal on this phone"));
    ul.append(li);
  });
}

function photoStrip(list, cls) {
  const box = el("div", cls);
  list.forEach(p => {
    const a = el("a"); a.href = p; a.target = "_blank"; a.rel = "noopener";
    const img = el("img"); img.src = p; img.alt = "Photo from the road"; img.loading = "lazy"; img.decoding = "async";
    // A brand-new photo takes about a minute to appear on the site: hide it until then
    img.onerror = () => { a.hidden = true; };
    a.append(img); box.append(a);
  });
  return box;
}
function renderPhotos(list) {
  const shown = list.filter(c => c.photos.length && c.lat != null).slice(0, 80);
  const sig = shown.map(c => c.t + c.photos.length).join();
  if (sig === photoSig) return;
  photoSig = sig; photoLayer.clearLayers();
  shown.forEach(c => {
    const m = L.marker([c.lat, c.lon], { icon: L.divIcon({ className: "", html: `<div class="cam">${CAM}</div>`, iconSize: [26, 26], iconAnchor: [13, 13] }), zIndexOffset: 500, keyboard: false, title: "Photo" });
    m.bindPopup(() => {
      const d = el("div", "pop pop-ph"), t = Date.parse(c.t);
      d.append(photoStrip(c.photos.slice(0, 1), ""));
      d.append(el("b", "", c.stop || (nearestStop([c.lat, c.lon], 30) ? "Near " + nearestStop([c.lat, c.lon], 30).name : "On the road")));
      d.append(el("span", "", `${dayStr(t)}, ${hm(t)}${c.photos.length > 1 ? ` · ${c.photos.length} photos, see "From the road"` : ""}`));
      if (c.msg) d.append(el("p", "", c.msg));
      return d;
    }, { maxWidth: 260, minWidth: 200 });
    photoLayer.addLayer(m);
  });
}

function render() {
  const cur = current();
  renderTop(cur); renderNow(cur); renderStrip(cur); renderLog(cur.list);
  if (map) {
    usMarker.setLatLng(cur.ll);
    doneLine.setLatLngs(pathTo(Math.min(cur.km, OUT_KM)));
    doneHome.setLatLngs(cur.ret ? homeTo(cur.ret) : []);
    trackLine.setLatLngs(track.map(p => [p[1], p[2]]));
    renderPhotos(cur.list);
  }
}

/* ---------- family check-in (#family) ---------- */
function isFamily() { return location.hash === "#family"; }
const tok = () => LS.get("tripToken") || "";
const API = `https://api.github.com/repos/${T.repo}/contents/`;
async function gh(method, body, path = "status.json") {
  const r = await fetch(API + path + (method === "GET" ? `?ref=${T.branch}&t=${Date.now()}` : ""), {
    method, cache: "no-store",
    headers: { Authorization: "Bearer " + tok(), Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!r.ok) { const e = new Error("GitHub " + r.status); e.status = r.status; throw e; }
  return r.json();
}
const b64d = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, "")), c => c.charCodeAt(0)));
const b64e = s => { let b = ""; for (const x of new TextEncoder().encode(s)) b += String.fromCharCode(x); return btoa(b); };
async function commit(mutate, message) {
  for (let attempt = 0; ; attempt++) {
    const cur = await gh("GET");
    let d; try { d = JSON.parse(b64d(cur.content)); } catch (e) { d = {}; }
    if (!Array.isArray(d.checkins)) d.checkins = [];
    mutate(d);
    d.checkins.sort((a, b) => Date.parse(b.t) - Date.parse(a.t));
    d.updated = new Date().toISOString();
    try { await gh("PUT", { message, content: b64e(JSON.stringify(d, null, 1) + "\n"), sha: cur.sha, branch: T.branch }); return d; }
    catch (e) { if (attempt || (e.status !== 409 && e.status !== 422)) throw e; }
  }
}
function setState(msg, bad) { const m = $("#ciState"); m.textContent = msg; m.classList.toggle("bad", !!bad); }
let flushing = false;
async function flush() {
  const q = queue();
  if (!q.length || !tok() || flushing) return;
  flushing = true; setState(q.length > 1 ? `Sending ${q.length} check-ins` : "Sending");
  try {
    for (const c of q) {
      while (c.pics && c.pics.length) {
        const key = c.pics[0];
        setState("Sending photo");
        const blob = await idb.get(key);
        if (blob) await putPhoto(`photos/${key}.jpg`, blob);
        c.photos = [...(c.photos || []), `photos/${key}.jpg`].filter((p, i, a) => a.indexOf(p) === i);
        c.pics = c.pics.slice(1);
        saveQueued(c); idb.del(key).catch(() => {});
      }
    }
    const sent = new Set(q.map(c => c.t));
    const out = q.map(({ pics, pending, ...c }) => c);
    famStatus = await commit(d => {
      const have = new Set(d.checkins.map(c => c.t));
      const all = [...out.filter(c => !have.has(c.t)), ...d.checkins].sort((a, b) => Date.parse(b.t) - Date.parse(a.t));
      d.checkins = [...all.filter(c => !c.auto).slice(0, 150), ...all.filter(c => c.auto).slice(0, 20)];
    }, q.every(c => c.auto) ? "Automatic check-in" : "Check-in");
    LS.set("tripQueue", JSON.stringify(queue().filter(c => !sent.has(c.t))));
    setState("Sent. Friends will see it within a few minutes.");
  } catch (e) {
    setState([401, 403, 404].includes(e.status) ? "GitHub refused the token. Check it has write access to this trip, or save a new one." : "No signal right now. It's saved on this phone and will be sent when you're back online.", true);
  } finally { flushing = false; render(); }
}
async function addCheckin(extra) {
  const c = { t: new Date().toISOString(), ...extra };
  const m = $("#ciMsg").value.trim().slice(0, 140);
  if (m) c.msg = m;
  if (c.lat == null && !c.msg && !picked.length) { setState("Type a message or add a photo first.", true); return; }
  if (picked.length) {
    const id = c.t.replace(/\D/g, "").slice(0, 14) + "-" + Math.random().toString(36).slice(2, 7);
    c.pics = [];
    try { for (let i = 0; i < picked.length; i++) { const key = `${id}-${i + 1}`; await idb.put(key, picked[i].blob); c.pics.push(key); } }
    catch (e) { c.pics.forEach(k => idb.del(k).catch(() => {})); setState("Couldn't save the photos on this phone. Try fewer photos.", true); return; }
    clearPicked();
  }
  const q = queue(); q.unshift(c); LS.set("tripQueue", JSON.stringify(q));
  $("#ciMsg").value = ""; render(); flush();
}

/* ---------- photos: picked on the phone, kept in IndexedDB until sent ---------- */
const idb = (() => {
  let p;
  const open = () => p || (p = new Promise((res, rej) => {
    const r = indexedDB.open("tripPhotos", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("p");
    r.onsuccess = () => res(r.result); r.onerror = () => { p = null; rej(r.error); };
  }));
  const run = (mode, fn) => open().then(db => new Promise((res, rej) => {
    const tx = db.transaction("p", mode), req = fn(tx.objectStore("p"));
    tx.oncomplete = () => res(req.result); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error);
  }));
  return { get: k => run("readonly", s => s.get(k)), put: (k, v) => run("readwrite", s => s.put(v, k)), del: k => run("readwrite", s => s.delete(k)) };
})();
let picked = []; // [{ blob, url }]
function clearPicked() { picked.forEach(x => URL.revokeObjectURL(x.url)); picked = []; drawPicked(); }
function drawPicked() {
  const box = $("#ciThumbs"); box.textContent = "";
  picked.forEach((x, i) => {
    const d = el("div"), img = el("img"), b = el("button", "", "×");
    img.src = x.url; img.alt = `Photo ${i + 1}`;
    b.type = "button"; b.setAttribute("aria-label", `Remove photo ${i + 1}`);
    b.onclick = () => { URL.revokeObjectURL(x.url); picked.splice(i, 1); drawPicked(); };
    d.append(img, b); box.append(d);
  });
  $("#ciPhotoBtn").textContent = picked.length ? `Add more photos (${picked.length} of 4)` : "Add photos";
  $("#ciPhotoBtn").disabled = picked.length >= 4;
}
// Redraw the photo at most 1600 px on the long side as a new JPEG. The new file carries no
// EXIF data, so the camera's GPS position, date and phone model never leave the phone.
async function shrink(file) {
  let src;
  try { src = await createImageBitmap(file, { imageOrientation: "from-image" }); }
  catch (e) {
    src = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("decode")); i.src = URL.createObjectURL(file); });
  }
  const k = Math.min(1, 1600 / Math.max(src.width, src.height));
  const cv = document.createElement("canvas");
  cv.width = Math.round(src.width * k); cv.height = Math.round(src.height * k);
  cv.getContext("2d").drawImage(src, 0, 0, cv.width, cv.height);
  if (src.close) src.close();
  return new Promise((res, rej) => cv.toBlob(b => (b ? res(b) : rej(new Error("encode"))), "image/jpeg", 0.8));
}
const blobB64 = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.onerror = () => rej(r.error); r.readAsDataURL(b); });
async function putPhoto(path, blob) {
  try { await gh("PUT", { message: "Photo", content: await blobB64(blob), branch: T.branch }, path); }
  catch (e) { if (e.status !== 422) throw e; } // 422: already uploaded by an earlier try
}
function saveQueued(c) { LS.set("tripQueue", JSON.stringify(queue().map(x => (x.t === c.t ? c : x)))); }
async function deletePhotos(list) {
  for (const p of list) {
    try { const f = await gh("GET", null, p); await gh("DELETE", { message: "Remove photo", sha: f.sha, branch: T.branch }, p); } catch (e) {}
  }
}
const r2 = x => Math.round(x * 100) / 100;

/* Automatic check-in every 30 min, only while the #family page is open on screen */
const AUTO_MS = 30 * 60e3;
let wake = null, autoBusy = false;
const autoOn = () => LS.get("tripAuto") === "1";
function autoMsg(extra) {
  const at = Number(LS.get("tripAutoAt") || 0);
  $("#autoState").textContent = autoOn()
    ? `${extra ? extra + " " : ""}Next one about ${hm(Math.max(Date.now(), at + AUTO_MS))}. It only runs while this page is open on screen.`
    : "Off. When on, it only runs while this page is open on screen.";
}
function autoTick(force) {
  if (!autoOn() || !tok() || !isFamily() || document.hidden || autoBusy || !navigator.geolocation) return;
  if (!force && Date.now() - Number(LS.get("tripAutoAt") || 0) < AUTO_MS) return;
  autoBusy = true; LS.set("tripAutoAt", String(Date.now()));
  navigator.geolocation.getCurrentPosition(p => {
    autoBusy = false;
    const ll = [r2(p.coords.latitude), r2(p.coords.longitude)];
    const prev = checkins().find(c => c.lat != null);
    if (prev && hav([prev.lat, prev.lon], ll) < 1 && Date.now() - Date.parse(prev.t) < 2.5 * 3600e3) { autoMsg(`Not moved since ${hm(Date.parse(prev.t))}, so nothing sent.`); return; }
    const q = queue(); q.unshift({ t: new Date().toISOString(), lat: ll[0], lon: ll[1], auto: true }); LS.set("tripQueue", JSON.stringify(q));
    render(); flush(); autoMsg(`Sent at ${hm(Date.now())}.`);
  }, err => {
    autoBusy = false;
    if (err.code !== 1) LS.set("tripAutoAt", String(Date.now() - AUTO_MS + 5 * 60e3)); // retry in 5 min
    autoMsg(err.code === 1 ? "Location is blocked for this site: allow it in the browser settings." : "No GPS fix this time.");
  }, { enableHighAccuracy: true, timeout: 30000, maximumAge: 300000 });
}
async function wakeOn() {
  try {
    if (LS.get("tripWake") === "1" && autoOn() && isFamily() && !document.hidden && "wakeLock" in navigator && !wake) {
      wake = await navigator.wakeLock.request("screen");
      wake.addEventListener("release", () => { wake = null; });
    }
  } catch (e) { wake = null; }
}
function wakeOff() { if (wake) { wake.release().catch(() => {}); wake = null; } }
function initFamily() {
  const sec = $("#family");
  const show = () => {
    sec.hidden = !isFamily();
    $("#famSetup").hidden = !!tok(); $("#famMain").hidden = !tok();
    render(); if (isFamily()) flush();
  };
  addEventListener("hashchange", show);
  const sel = $("#ciStop");
  [...T.stops.filter(s => s.kind !== "home"), ...T.sideTrips, ...HOME_STOPS, ...HOME_PLACES].forEach(s => { const o = el("option", "", s.name); o.value = s.name; sel.append(o); });
  $("#tokSave").onclick = async () => {
    const v = $("#tok").value.trim(), m = $("#tokMsg");
    if (!v) { m.textContent = "Paste the token first."; return; }
    LS.set("tripToken", v); m.textContent = "Checking";
    try { await gh("GET"); $("#tok").value = ""; m.textContent = ""; show(); setState("Token works. You can check in."); }
    catch (e) {
      if ([401, 403, 404].includes(e.status)) { LS.del("tripToken"); m.textContent = "GitHub refused that token. Check it's for this trip with Contents read and write."; }
      else { $("#tok").value = ""; show(); setState("Saved. Couldn't test it without signal; it will be used when you're online."); }
    }
  };
  $("#tokForget").onclick = () => { LS.del("tripToken"); show(); };
  $("#gpxBtn").onclick = () => {
    if (!track.length) { $("#gpxState").textContent = "No track points recorded yet."; return; }
    const pts = track.map(p => `   <trkpt lat="${p[1]}" lon="${p[2]}"><time>${p[0]}</time></trkpt>`).join("\n");
    const gpx = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="West Coast road trip tracker" xmlns="http://www.topografix.com/GPX/1/1">\n <trk><name>West Coast road trip</name><trkseg>\n${pts}\n </trkseg></trk>\n</gpx>\n`;
    const url = URL.createObjectURL(new Blob([gpx], { type: "application/gpx+xml" }));
    const a = el("a"); a.href = url; a.download = "west-coast-road-trip.gpx"; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    $("#gpxState").textContent = `Downloaded ${track.length.toLocaleString("en-US")} points.`;
  };
  $("#ciGps").onclick = e => {
    const b = e.currentTarget;
    if (!navigator.geolocation) { setState("This browser can't share location. Pick a stop instead.", true); return; }
    b.disabled = true; setState("Getting your location");
    navigator.geolocation.getCurrentPosition(
      p => { b.disabled = false; addCheckin({ lat: r2(p.coords.latitude), lon: r2(p.coords.longitude) }); },
      err => { b.disabled = false; setState(err.code === 1 ? "Location is blocked for this site. Allow it in the browser settings, or pick a stop below." : "No GPS fix. Try again outside, or pick a stop below.", true); },
      { enableHighAccuracy: true, timeout: 25000, maximumAge: 120000 });
  };
  $("#ciNoLoc").onclick = () => addCheckin({});
  $("#ciPhotoBtn").onclick = () => $("#ciPhoto").click();
  $("#ciPhoto").onchange = async e => {
    const files = [...e.target.files].slice(0, 4 - picked.length); e.target.value = "";
    if (!files.length) return;
    setState(files.length > 1 ? "Preparing photos" : "Preparing photo");
    let bad = 0;
    for (const f of files) {
      try { const blob = await shrink(f); picked.push({ blob, url: URL.createObjectURL(blob) }); } catch (err) { bad++; }
    }
    drawPicked();
    setState(bad ? "One or more photos couldn't be read. Try a JPEG from the camera." : "Photos ready. Add a message if you like, then check in.", !!bad);
  };
  $("#ciStopGo").onclick = () => {
    const s = [...T.stops, ...T.sideTrips, ...HOME_STOPS, ...HOME_PLACES].find(x => x.name === sel.value);
    if (s) addCheckin({ lat: s.lat, lon: s.lon, stop: s.name });
  };
  let armed = 0;
  $("#ciUndo").onclick = async e => {
    const b = e.currentTarget;
    if (Date.now() - armed > 4000) { armed = Date.now(); b.textContent = "Tap again to remove it"; setTimeout(() => { b.textContent = "Remove last check-in"; }, 4000); return; }
    armed = 0; b.textContent = "Remove last check-in";
    const q = queue();
    if (q.length) {
      const gone = q.shift(); LS.set("tripQueue", JSON.stringify(q));
      (gone.pics || []).forEach(k => idb.del(k).catch(() => {}));
      if (gone.photos && gone.photos.length) deletePhotos(gone.photos);
      setState("Removed the unsent check-in."); render(); return;
    }
    try {
      let gone = null;
      famStatus = await commit(d => { d.checkins.sort((a, b) => Date.parse(b.t) - Date.parse(a.t)); gone = d.checkins.shift(); }, "Remove last check-in");
      setState("Removed."); render();
      if (gone && Array.isArray(gone.photos)) deletePhotos(gone.photos.filter(p => PHOTO_RE.test(p)));
    }
    catch (err) { setState("Couldn't remove it right now. Try again with signal.", true); }
  };
  $("#autoOn").checked = autoOn();
  $("#autoWake").checked = LS.get("tripWake") === "1";
  $("#autoOn").onchange = e => {
    LS.set("tripAuto", e.target.checked ? "1" : "0");
    if (e.target.checked) { autoTick(true); wakeOn(); } else wakeOff();
    autoMsg();
  };
  $("#autoWake").onchange = e => { LS.set("tripWake", e.target.checked ? "1" : "0"); if (e.target.checked) wakeOn(); else wakeOff(); };
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { autoTick(); wakeOn(); } });
  addEventListener("hashchange", () => { if (isFamily()) { autoTick(); wakeOn(); } else wakeOff(); });
  addEventListener("online", flush);
  setInterval(() => { if (isFamily()) { flush(); autoTick(); } }, 60000);
  autoMsg();
  show();
  autoTick(); wakeOn();
}

/* ---------- "watching now" badge ----------
   Placeholder at the owner's request: a number from MIN to MAX that drifts by up to 3 every 20 to 40 s.
   Not a real count of viewers. */
{
  const MIN = 5, MAX = 8;
  let n = MIN + Math.floor(Math.random() * (MAX - MIN + 1));
  const show = () => { $("#watchN").textContent = n; };
  const step = () => {
    n = Math.min(MAX, Math.max(MIN, n + [-1, 0, 1][Math.floor(Math.random() * 3)]));
    show(); setTimeout(step, 20000 + Math.random() * 20000);
  };
  show(); setTimeout(step, 20000 + Math.random() * 20000);
}

/* ---------- start ---------- */
renderDays();
initMap();
initFamily();
render();
loadStatus();
setInterval(loadStatus, 120000);
setInterval(render, 60000);
loadWeather();
setInterval(loadWeather, 3600e3);
document.addEventListener("visibilitychange", () => { if (!document.hidden) { loadStatus(); renderDays(); loadWeather(); } });
/* Floating "scroll down to itinerary" button: shown while the map is on screen and the itinerary is not */
{
  const btn = $("#toItin"), mapEl = $("#map"), itin = $("#itinerary");
  if (btn && mapEl && itin && "IntersectionObserver" in window) {
    let mapSeen = false, itinSeen = false;
    const upd = () => btn.classList.toggle("on", mapSeen && !itinSeen);
    new IntersectionObserver(es => { mapSeen = es[es.length - 1].intersectionRatio >= 0.3; upd(); }, { threshold: [0, 0.3, 0.6, 1] }).observe(mapEl);
    new IntersectionObserver(es => { itinSeen = es[es.length - 1].isIntersecting; upd(); }).observe(itin);
    btn.onclick = () => {
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      itin.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
      itin.focus({ preventScroll: true });
    };
  }
}

if ("serviceWorker" in navigator) {
  // When a new version of the page is installed, reload once so it shows straight away
  // (otherwise the saved copy would only be replaced on the next visit).
  const hadWorker = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadWorker || reloaded) return;
    reloaded = true;
    const typing = document.activeElement && /^(TEXTAREA|INPUT)$/.test(document.activeElement.tagName) && document.activeElement.value;
    if (!typing && !picked.length) location.reload();
  });
  navigator.serviceWorker.register("sw.js").then(r => { r.update().catch(() => {}); }).catch(() => {});
  document.addEventListener("visibilitychange", () => { if (!document.hidden) navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); });
}
}
