// Cache Name
const CACHE = "kbp-v1";

// Website Files
const FILES = [
    "./",
    "./index.html",
    "./manifest.json",
    "./leaf.jpg",
    "./icon-192.png",
    "./icon-512.png"
];

// Install Event
self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE).then(cache => {
            return cache.addAll(FILES);
        })
    );

    self.skipWaiting();

});

// Activate Event
self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(keys => {

            return Promise.all(
                keys
                    .filter(key => key !== CACHE)
                    .map(key => caches.delete(key))
            );

        })
    );

    self.clients.claim();

});

// Fetch Event
self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") return;

    event.respondWith(

        caches.match(event.request).then(cached => {

            return cached || fetch(event.request);

        })

    );

});
