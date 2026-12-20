// HBYH 업무 앱 설치용 (캐시 없음: 항상 최신 화면)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
