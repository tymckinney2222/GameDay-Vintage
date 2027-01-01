// GameDay PWA service worker
//
// Two important details after the Skipper-fantasy rewrite:
//   1. HTML is fetched NETWORK-FIRST so deploys are picked up on the
//      next page load, not after the cache happens to expire.
//   2. We listen for SKIP_WAITING messages from index.html so the
//      auto-update flow there can ask us to take over immediately.
//
// To force every existing user to get a clean cache after deploying
// these changes, bump CACHE_NAME below. (The version suffix is what
// triggers the SW to install fresh and clean out the old cache.)
const CACHE_NAME = 'gameday-vintage-v6';
const PRECACHE = [
  './',
  './index.html',
  './jerseys/jerseys.js',   // JSYSPLIT -- the jersey art, kept beside the page
  './jerseys/jerseys-cbb.js',   // CBBSPLIT -- college jerseys
  './arenas/floors-cbb.js',   // CBBSPLIT -- college floors
  'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap',
  'https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Barlow+Condensed:wght@400;600;700;800&family=Caveat:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap',
];

const GAMES = ['./games/games.js', './games/games-3d.js'];   // GAMESPLIT -- the games, kept beside the page

// Install — precache shell
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE).then(() =>
      Promise.all(GAMES.map(f => cache.add(f).catch(() => {})))))   // GAMESPLIT -- a missing games file must not stop the install
  );
  // Note: we deliberately DO NOT call skipWaiting() here. The new
  // index.html sends a SKIP_WAITING message after install, which
  // triggers a coordinated reload — that's smoother than auto-skipping
  // and accidentally activating mid-render.
});

// Activate — clean old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME && k.indexOf('gd-jsy-') !== 0).map(k => caches.delete(k)))   // GDNOTE -- the alert jerseys stay
    )
  );
  self.clients.claim();
});

// Message handler — required for the cache-busting flow in index.html.
// When index.html detects a new SW has been installed, it posts
// { type: 'SKIP_WAITING' }; we activate immediately so the page can
// reload with the new code.
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Fetch
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  // Skip non-GET (POSTs to OAuth refresh, etc.)
  if (request.method !== 'GET') return;

  // API calls — always pass through to the network, never cache
  if (url.hostname.includes('espn.com') ||
      url.hostname.includes('mlb.com') ||
      url.hostname.includes('sofascore.com') ||
      url.hostname.includes('workers.dev')) {
    return;
  }

  // Network-first for HTML — this is the key change. Every page load
  // tries the network first, falls back to cache on failure (offline).
  // Without this, deployed changes won't be visible to users until
  // the SW happens to reinstall, which can take a long time.
  const isHTML =
    request.mode === 'navigate' ||
    request.destination === 'document' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/games.js') || url.pathname.endsWith('/games-3d.js') ||   // GAMESPLIT
    url.pathname.endsWith('/jerseys.js') ||
    url.pathname.endsWith('/jerseys-cbb.js') || url.pathname.endsWith('/floors-cbb.js') ||   // CBBSPLIT   // JSYSPLIT -- fetched fresh like the page, so the two stay in step
    url.pathname === '/' ||
    url.pathname.endsWith('/');

  if (isHTML) {
    event.respondWith(
      (/\/games(-3d)?\.js$/.test(url.pathname) ? fetch(request.url, { cache: 'no-cache' }) : fetch(request))   // GAMESPLIT -- a new games file shows up right away
        .then(response => {
          // Stash a fresh copy for offline fallback
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => caches.match(request).then(cached => cached || (/\.js$/.test(url.pathname) ? Response.error() : caches.match('./index.html'))))
    );
    return;
  }

  // STADFRESH -- the 3D files (the stadium list, stadiums, arenas, parks, football): always ask GitHub
  // whether there is a newer one, so an upload shows on the next open. Unchanged files are not downloaded
  // again. With no signal, whatever the phone still holds is used.
  if (url.origin === self.location.origin && /\/(stadiums|stadium-[^\/]+|arenas?-[^\/]+|park-[^\/]+|views-[^\/]+|parks-3d|football-3d|volley-3d)\.js$/.test(url.pathname)) {
    event.respondWith(fetch(request.url, { cache: 'no-cache' }).catch(() => fetch(request)));
    return;
  }

  // Cache-first for static assets (fonts, images, etc.)
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok && (url.hostname.includes('fonts.googleapis.com') ||
            url.hostname.includes('fonts.gstatic.com'))) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        }
        return response;
      });
    })
  );
});


// GDALERTS -- phone alerts. The bracket-proxy Worker sends them (Web Push) with GameDay
// closed; this shows each one, and a tap opens GameDay (or brings it forward if it's open).
// GDNOTE -- the club's logo as the icon; if GameDay has drawn his jersey (cache gd-jsy-v1), the jersey
// is the icon instead and a picture card goes with it. Anything that fails falls back to the plain alert.
const GD_WORKER = 'https://bracket-proxy.tymckinney2222.workers.dev/gd/';
const GD_SPORT_OPEN = { nhl: 'Open the rink', nba: 'Open courtside', nfl: 'Open the game' };

async function gdDataUrl(blob) {
  const buf = new Uint8Array(await blob.arrayBuffer());
  let bin = '';
  for (let i = 0; i < buf.length; i += 8192) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
  return 'data:' + (blob.type || 'image/png') + ';base64,' + btoa(bin);
}
function gdShade(hex, f) {
  const m = String(hex || '').match(/^#?([0-9a-f]{6})$/i);
  if (!m) return '#13233d';
  const n = parseInt(m[1], 16), c = x => Math.max(0, Math.min(255, Math.round(x * f)));
  return 'rgb(' + c(n >> 16) + ',' + c((n >> 8) & 255) + ',' + c(n & 255) + ')';
}
function gdFit(ctx, text, max, size, weight) {
  let s = size;
  do { ctx.font = weight + ' ' + s + 'px sans-serif'; if (ctx.measureText(text).width <= max) break; s -= 2; } while (s > 14);
  return s;
}
async function gdJersey(d) {
  if (!d.k || typeof OffscreenCanvas === 'undefined' || typeof createImageBitmap === 'undefined') return null;
  const cache = await caches.open('gd-jsy-v1');
  const r = await cache.match('./__jsy/' + encodeURIComponent(d.k));
  if (!r) return null;
  const col = r.headers.get('X-Col') || '#13233d';
  const bmp = await createImageBitmap(await r.blob());
  // the icon: his jersey on a disc of the club's colour
  const ic = new OffscreenCanvas(192, 192), x = ic.getContext('2d');
  x.fillStyle = gdShade(col, 0.45); x.beginPath(); x.arc(96, 96, 96, 0, Math.PI * 2); x.fill();
  const sc = Math.min(150 / bmp.width, 150 / bmp.height), w = bmp.width * sc, h = bmp.height * sc;
  x.drawImage(bmp, 96 - w / 2, 100 - h / 2, w, h);
  const icon = await gdDataUrl(await ic.convertToBlob({ type: 'image/png' }));
  // the card: jersey left, the night on the right
  const W = 720, H = 360, cv = new OffscreenCanvas(W, H), c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, gdShade(col, 0.9)); g.addColorStop(0.55, gdShade(col, 0.55)); g.addColorStop(0.551, '#0b1020'); g.addColorStop(1, '#0b1020');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const s2 = Math.min(250 / bmp.width, 270 / bmp.height), w2 = bmp.width * s2, h2 = bmp.height * s2;
  c.drawImage(bmp, 40 + (250 - w2) / 2, (H - h2) / 2, w2, h2);
  const L = 320, M = W - L - 26;
  c.fillStyle = '#9fb6ff'; c.font = 'bold 22px sans-serif';
  c.fillText(String((d.score || '') + (d.clock ? '  ·  ' + d.clock : '')).toUpperCase().slice(0, 40), L, 66);
  c.fillStyle = '#ffffff'; gdFit(c, d.line || '', M, 48, '900'); c.fillText(d.line || '', L, 140);
  c.fillStyle = '#ffd24a'; gdFit(c, '★ ' + String(d.bars || '').toUpperCase(), M, 26, 'bold'); c.fillText('★ ' + String(d.bars || '').toUpperCase(), L, 196);
  c.fillStyle = '#c9d3e6'; c.font = '600 22px sans-serif';
  const lg = String(d.lg || ''), parts = lg ? lg.split(' · ') : [];
  let y = 248, row = '';
  for (const p of parts) {
    const t = row ? row + ' · ' + p : p;
    if (c.measureText(t).width > M && row) { c.fillText(row, L, y); y += 30; row = p; if (y > 320) break; } else row = t;
  }
  if (row && y <= 320) c.fillText(row, L, y);
  const image = await gdDataUrl(await cv.convertToBlob({ type: 'image/png' }));
  return { icon, image };
}
async function gdOptions(d) {
  const o = {
    body: d.body || '',
    icon: d.icon || 'icon-192v2.png',
    badge: 'badge-96.png',
    tag: d.tag || undefined,
    renotify: !!d.tag,
    data: { url: d.url || './', k: d.k || '', gid: d.gid || '', sp: d.sp || '' },
    vibrate: [60, 40, 60]
  };
  if (d.k) o.actions = [{ action: 'open', title: GD_SPORT_OPEN[d.sp] || 'Open the game' }, { action: 'quiet', title: 'Quiet him tonight' }];
  try { const j = await gdJersey(d); if (j) { o.icon = j.icon; o.image = j.image; } } catch (e) {}
  return o;
}
self.addEventListener('push', event => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (err) { d = { title: 'GameDay', body: event.data ? event.data.text() : '' }; }
  // GDSHOWSAFE -- the jersey art gets 5 seconds; if it stalls, or the phone turns the rich alert down,
  // a plain one goes up instead. An alert that silently shows nothing is the one outcome not allowed.
  const plain = { body: d.body || '', icon: 'icon-192v2.png', badge: 'badge-96.png', tag: d.tag || undefined, data: { url: d.url || './', k: d.k, gid: d.gid, sp: d.sp } };
  const art = Promise.race([gdOptions(d), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 5000))]).catch(() => plain);
  event.waitUntil(art
    .then(o => self.registration.showNotification(d.title || 'GameDay', o))
    .catch(() => self.registration.showNotification(d.title || 'GameDay', plain)));
});
self.addEventListener('notificationclick', event => {
  const n = event.notification, data = n.data || {};
  n.close();
  if (event.action === 'quiet' && data.k) {
    event.waitUntil(fetch(GD_WORKER + 'quiet', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ k: data.k }) }).catch(() => {}));
    return;
  }
  const target = new URL(data.url || './', self.registration.scope).href;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const win = list.find(c => c.url.indexOf(self.registration.scope) === 0);
    if (win) {
      if (data.gid) { try { win.postMessage({ type: 'gd-open', gid: data.gid, sp: data.sp }); } catch (e) {} }
      return win.focus();
    }
    return self.clients.openWindow(target);
  }));
});
