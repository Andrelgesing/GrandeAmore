const PREFIX = 'ga-v2-';
const CACHE = PREFIX + 'release-23';
const ASSETS = ["legendary-policy.js","duel-policy.js","./", "index.html", "app.css", "app.js", "account.js", "profile.js", "upcoming.js", "team-assignments.js", "assets/teams/2026-12-13/team-1.png", "assets/teams/2026-12-13/team-2.png", "assets/teams/2026-12-13/team-3.png", "assets/teams/2026-12-13/team-4.png", "assets/teams/2026-12-13/all-teams.png", "club.js", "weekly-mvp.js", "weekly-mvp.css", "templates/weekly-mvp.html", "config.js", "seed.js", "players.js", "goals.js", "matches.js", "season.js", "fight.js", "match-archive.css", "manifest.webmanifest", "player-placeholder.svg", "icons/icon.svg", "icons/icon-192.png", "icons/grande-amore-original-192.png", "icons/grande-amore-original-512.png", "icons/icon-512.png", "players/philipp.jpg", "players/dash.jpg", "players/davide_polli.jpg", "players/othon.jpg", "players/laurenz.jpg", "players/fabien_v.jpg", "players/samu.jpg", "players/shahrom.jpg", "players/ahmed.jpg", "players/mohamed.jpg", "players/andre.jpg", "players/alexg.jpg", "players/baraa.jpg", "players/luka.jpg", "players/gabi.jpg", "players/manuel.jpg", "players/mostafa.jpg", "players/lucas.jpg", "players/nikita.jpg", "players/momo.jpg", "players/leo.jpg", "players/inca.jpg", "players/danilo.jpg", "players/paolo.jpg", "players/damien.jpg", "players/snow.jpg", "players/Teodor.jpg", "players/johny.jpg", "players/alexander.jpg", "players/ali.jpg", "players/ronaldo.jpg", "players/OmarB.jpg", "players/Milan.jpeg", "players/jack.jpg", "players/leandro-cropped.jpg", "players/giorgios.jpg", "players/takunda.jpg", "players/stevealex.jpg", "players/omar.jpg", "players/loay.jpg", "players/davideb.jpg", "players/ronaldo_2.jpg", "players/fabian.jpg", "players/carlo.jpg", "players/hay.jpg", "players/darius.jpg", "players/daniel.jpg", "players/levi.jpg", "players/enil.jpg", "arenas/neon-city.svg", "arenas/moonlit-docks.svg", "arenas/sunset-rooftop.svg", "arenas/mountain-temple.svg", "assets/tournament-2026-10-18.png", "assets/tournament-2026-10-25.png", "assets/tournament-2026-10-11.png", "assets/teams/2026-12-06/final-teams.png", "assets/teams/2026-11-22/final-teams.png", "assets/teams/2026-11-15/final-teams.png", "assets/teams/2026-10-25/final-teams.png", "assets/teams/2026-11-08/final-teams.png", "assets/teams/2026-11-01/final-teams.png", "fantasy/fantasy.css", "fantasy/ui.js", "fantasy/official.mjs", "fantasy/market.mjs", "fantasy/official-data.js", "fantasy/engine.mjs", "fantasy/data.js", "fantasy/art/home.webp", "fantasy/art/team.webp", "fantasy/art/market.webp", "fantasy/art/league.webp"];
const SAFE = new Set(ASSETS.map(path => new URL(path, self.registration.scope).href));
self.addEventListener('install', event => {
 event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('activate', event => {
 event.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('message', event => {
 if (event.data?.type === 'ACTIVATE_UPDATE') self.skipWaiting();
});
self.addEventListener('fetch', event => {
 const request = event.request;
 const url = new URL(request.url);
 if (request.method !== 'GET' || url.origin !== self.location.origin || /^\/(auth|account-api|fantasy-api|club-api|shared-ratings|mvp-api)\//.test(url.pathname)) return;
 // Only explicit static app assets are cacheable. API endpoints and credentials never enter the cache.
 const canonical = new URL(url.pathname, url.origin).href;
 if (request.mode !== 'navigate' && !SAFE.has(canonical)) return;
 event.respondWith((async () => {
  const cache = await caches.open(CACHE);
  const key = request.mode === 'navigate' ? new URL('index.html', self.registration.scope).href : canonical;
  try {
   const response = await fetch(request);
   if (response.ok && response.type === 'basic') await cache.put(key, response.clone());
   return response;
  } catch (error) {
   const cached = await cache.match(key);
   if (cached) return cached;
   throw error;
  }
 })());
});
