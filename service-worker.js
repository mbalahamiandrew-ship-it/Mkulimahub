// ==========================================================================
// SERVICE WORKER — MkulimaTech PWA
// Caches core app-shell files for offline access and faster repeat loads.
// Firestore/Auth calls are always network-based (not cached) since they
// need live data — Firebase's own SDK handles offline persistence for that.
// ==========================================================================

const CACHE_NAME = "mkulimatech-cache-v1";

const APP_SHELL = [
  "/index.html",
  "/login.html",
  "/register.html",
  "/marketplace.html",
  "/product.html",
  "/dashboard.html",
  "/profile.html",
  "/css/style.css",
  "/css/landing.css",
  "/css/auth.css",
  "/css/dashboard.css",
  "/css/marketplace.css",
  "/js/firebase-config.js",
  "/js/utils.js",
  "/js/auth.js",
  "/js/app.js",
  "/js/products.js",
  "/js/components.js",
  "/js/market-prices.js",
  "/js/weather.js",
  "/js/ai-assistant.js",
  "/js/dashboard.js",
  "/js/product-detail.js",
  "/js/profile.js",
  "/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Never cache Firebase/Firestore/Google API traffic — always go to network
  if (
    url.hostname.includes("firebaseio.com") ||
    url.hostname.includes("googleapis.com") ||
    url.hostname.includes("firebaseapp.com") ||
    url.hostname.includes("gstatic.com")
  ) {
    return;
  }

  // App-shell: cache-first, fallback to network
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (event.request.method === "GET" && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});
