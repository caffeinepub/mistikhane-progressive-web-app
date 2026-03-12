// MistikHane Service Worker for Hybrid Online/Offline PWA Support
const CACHE_NAME = 'mistikhane-v2';
const RUNTIME_CACHE = 'mistikhane-runtime-v2';
const API_CACHE = 'mistikhane-api-v2';

// Core assets to cache on install
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/assets/generated/app-icon.dim_512x512.png',
  '/assets/generated/mistik-hane-logo-transparent.dim_300x100.png',
  '/assets/generated/hero-background.dim_1200x800.png',
  '/assets/generated/niyet-tavşanı-transparent.dim_200x200.png',
  '/assets/generated/frekanshane-icon-transparent.dim_200x200.png',
  '/assets/generated/mini-games-icon-transparent.dim_200x200.png',
  '/assets/generated/tarot-reading-icon-transparent.dim_200x200.png',
  '/assets/generated/yildizname-icon-transparent.dim_200x200.png',
  '/assets/generated/dream-interpretation-icon-transparent.dim_200x200.png',
  '/assets/generated/coffee-cup-icon.dim_200x200.png',
  '/assets/generated/palm-reading-icon-transparent.dim_200x200.png',
  '/assets/generated/zodiac-wheel.dim_400x400.png',
  '/assets/generated/tarot-card-back.dim_200x300.png',
  '/assets/generated/frequency-wave-bg.dim_800x600.png'
];

// Paths that must always be fetched from the network (never cached)
const NETWORK_ONLY_PATHS = [
  '/app-ads.txt'
];

// Install event - cache core assets
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing v2 with hybrid support...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[Service Worker] Caching core assets');
        return cache.addAll(CORE_ASSETS);
      })
      .then(() => self.skipWaiting())
      .catch((error) => {
        console.error('[Service Worker] Cache installation failed:', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating v2...');
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE && cacheName !== API_CACHE) {
              console.log('[Service Worker] Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

// Helper to determine if request is for API/backend
function isApiRequest(url) {
  return url.pathname.includes('/api/') || 
         url.pathname.includes('canister') ||
         url.hostname.includes('ic0.app') ||
         url.hostname.includes('icp0.io');
}

// Helper to determine if request should bypass cache entirely
function isNetworkOnlyRequest(url) {
  return NETWORK_ONLY_PATHS.some((path) => url.pathname === path);
}

// Network-first strategy for API calls
async function networkFirstStrategy(request) {
  const cache = await caches.open(API_CACHE);
  
  try {
    // Try network first
    const networkResponse = await fetch(request);
    
    // Cache successful responses
    if (networkResponse && networkResponse.status === 200) {
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    // Network failed, try cache
    console.log('[Service Worker] Network failed, trying cache for:', request.url);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      console.log('[Service Worker] Serving API response from cache');
      return cachedResponse;
    }
    
    // Return offline response
    return new Response(
      JSON.stringify({ 
        error: 'Çevrimdışı mod - veri önbellekte bulunamadı',
        offline: true 
      }),
      {
        status: 503,
        statusText: 'Service Unavailable',
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}

// Cache-first strategy for static assets
async function cacheFirstStrategy(request) {
  const cachedResponse = await caches.match(request);
  
  if (cachedResponse) {
    console.log('[Service Worker] Serving from cache:', request.url);
    return cachedResponse;
  }
  
  // Not in cache, fetch from network
  try {
    const networkResponse = await fetch(request);
    
    // Cache runtime assets
    if (networkResponse && networkResponse.status === 200) {
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    console.error('[Service Worker] Fetch failed:', error);
    
    // Return offline page for navigation requests
    if (request.mode === 'navigate') {
      return caches.match('/index.html');
    }
    
    throw error;
  }
}

// Fetch event - hybrid online/offline strategy
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip cross-origin requests (except IC canisters)
  if (url.origin !== location.origin && !isApiRequest(url)) {
    return;
  }

  // Always fetch network-only paths directly (e.g. app-ads.txt for AdMob verification)
  if (isNetworkOnlyRequest(url)) {
    event.respondWith(fetch(request));
    return;
  }

  // Use network-first for API calls
  if (isApiRequest(url)) {
    event.respondWith(networkFirstStrategy(request));
    return;
  }

  // Use cache-first for static assets
  event.respondWith(cacheFirstStrategy(request));
});

// Background sync for pending actions
self.addEventListener('sync', (event) => {
  console.log('[Service Worker] Background sync triggered:', event.tag);
  
  if (event.tag === 'sync-pending-actions') {
    event.waitUntil(
      // Notify clients to sync
      self.clients.matchAll().then((clients) => {
        clients.forEach((client) => {
          client.postMessage({
            type: 'SYNC_PENDING_ACTIONS'
          });
        });
      })
    );
  }
});

// Message event - handle skip waiting and sync requests
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'SYNC_NOW') {
    // Trigger background sync
    self.registration.sync.register('sync-pending-actions').catch((error) => {
      console.error('[Service Worker] Background sync registration failed:', error);
    });
  }
});

// Periodic background sync (if supported)
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'sync-pending-actions') {
    event.waitUntil(
      self.clients.matchAll().then((clients) => {
        clients.forEach((client) => {
          client.postMessage({
            type: 'SYNC_PENDING_ACTIONS'
          });
        });
      })
    );
  }
});
