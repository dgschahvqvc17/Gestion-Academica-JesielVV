const CACHE_NAME = "app-cache-v1";

const urlsToCache = [
  "/",
  "/index.html",
  "/estudiante.html",
  "/profesor.html",
  "/css/styles.css",
  "/js/app.js",
  "/js/estudianteApp.js",
  "/js/profesorApp.js"
];

// Instalar
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Activar
self.addEventListener("activate", event => {
  console.log("Service Worker activado");
});

// Interceptar requests
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});