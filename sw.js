// DevForge Service Worker
const CACHE_NAME = 'devforge-v1';
const STATIC_ASSETS = [
    '/',
    '/css/styles.css',
    '/js/common.js',
    '/tools/json-formatter/',
    '/tools/regex-tester/',
    '/tools/jwt-decoder/',
    '/tools/css-clamp-generator/',
    '/tools/color-palette-extractor/',
    '/tools/minify-beautify/',
    '/manifest.json'
];

// Install event - cache static assets
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('DevForge: Caching static assets');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(() => self.skipWaiting())
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                return Promise.all(
                    cacheNames
                        .filter(name => name !== CACHE_NAME)
                        .map(name => caches.delete(name))
                );
            })
            .then(() => self.clients.claim())
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') return;
    
    // Skip external requests
    if (!event.request.url.startsWith(self.location.origin)) return;
    
    event.respondWith(
        caches.match(event.request)
            .then(cached => {
                // Return cached version or fetch from network
                const fetched = fetch(event.request)
                    .then(response => {
                        // Cache successful responses
                        if (response.ok) {
                            const clone = response.clone();
                            caches.open(CACHE_NAME)
                                .then(cache => cache.put(event.request, clone));
                        }
                        return response;
                    })
                    .catch(() => {
                        // Return offline page if available
                        return cached;
                    });
                
                return cached || fetched;
            })
    );
});

// Background sync for future feature
self.addEventListener('sync', event => {
    if (event.tag === 'sync-history') {
        console.log('DevForge: Syncing history');
    }
});

console.log('DevForge Service Worker loaded');