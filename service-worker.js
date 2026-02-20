// Enhanced Driving Assistant Service Worker
// Enables offline functionality and PWA capabilities

const CACHE_NAME = 'driving-assistant-v2.0';
const ASSETS_TO_CACHE = [
  '/',
  '/enhanced_driving_assistant.html',
  'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@latest/dist/tf.min.js',
  'https://cdn.jsdelivr.net/npm/@tensorflow-models/speech-commands@latest/dist/speech-commands.min.js',
  'https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@latest/dist/coco-ssd.min.js',
  'https://cdn.jsdelivr.net/npm/chart.js@latest/dist/Chart.min.js'
];

// Install event - cache resources
self.addEventListener('install', event => {
  console.log('🔧 Service Worker installing...');

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('📦 Caching app assets');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .catch(err => {
        console.error('❌ Cache installation failed:', err);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  console.log('🔧 Service Worker activating...');

  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', event => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        return response || fetch(event.request)
          .catch(err => {
            console.warn('🌐 Network request failed, serving offline page');
            // Could return a custom offline page here
            return new Response('Application is offline', {
              status: 503,
              statusText: 'Service Unavailable',
              headers: new Headers({
                'Content-Type': 'text/plain'
              })
            });
          });
      })
  );
});

// Background sync for data upload when connection is restored
self.addEventListener('sync', event => {
  if (event.tag === 'driving-data-sync') {
    console.log('🔄 Background syncing driving data...');
    event.waitUntil(syncDrivingData());
  }
});

async function syncDrivingData() {
  try {
    // Sync any pending data to cloud when connection is restored
    const pendingData = await getPendingData();
    if (pendingData.length > 0) {
      for (const data of pendingData) {
        await uploadToCloud(data);
      }
      await clearPendingData();
      console.log('✅ Driving data synced successfully');
    }
  } catch (error) {
    console.error('❌ Background sync failed:', error);
  }
}

// Helper functions (would implement actual data storage/retrieval)
async function getPendingData() {
  // Implementation would retrieve data from IndexedDB
  return [];
}

async function uploadToCloud(data) {
  // Implementation would upload to actual cloud endpoint
  console.log('☁️ Uploading data:', data);
}

async function clearPendingData() {
  // Implementation would clear synced data from IndexedDB
  console.log('🗑️ Cleared pending data');
}

console.log('🚗 Enhanced Driving Assistant Service Worker loaded');