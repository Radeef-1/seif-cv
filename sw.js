const CACHE_NAME = 'seifelden-portfolio-v14';
const ASSETS = [
  './index.html',
  './manifest.json',
  './sw.js',
  './alfont_com_SFProAR_semibold.ttf',
  './WhatsApp Image 2026-06-02 at 5.01.03 PM.jpeg',
  './SeifeldenMohamed_Optimized_CV.md',
  './SeifeldenMohamed_Optimized_CV_AR.md',
  './logo/ادفان للاثاث.png',
  './logo/اكليريزيه.png',
  './logo/بروست زون.png',
  './logo/توتس.png',
  './logo/تيلر كوفي.png',
  './logo/جملة سلطان.png',
  './logo/دار الزبرج.png',
  './logo/دستة.png',
  './logo/دون كيتشن.png',
  './logo/ريال البركة.png',
  './logo/سارز.png',
  './logo/عنان العقارية.png',
  './logo/فليكس برو للاستشارات المهنية.jpeg',
  './logo/فنادق العييري.jpeg',
  './logo/قضمة مطبخ سحابي.png',
  './logo/مزبوط.png',
  './logo/مصنع الحبيب للزجاج و الالومنيوم.png',
  './logo/مصنع العنود.jpeg',
  './logo/مطاعم مضياف.jpg',
  './logo/مطبخ المعالي.jpeg',
  './logo/مناديل سلطان.png',
  './logo/مناديل سيدال.png',
  './logo/مناديل صبا.png',
  './logo/مناديل كارما.png',
  './logo/مناديل مرمر.png',
  './logo/مناديل ميلاف.png',
  './logo/هاينس كافيه.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // addAll fails if any asset fails - use individual adds with error handling
      return Promise.allSettled(
        ASSETS.map(asset => cache.add(asset).catch(err => console.warn('Cache miss:', asset, err)))
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      return cachedResponse || fetch(e.request).catch(() => cachedResponse);
    })
  );
});
