const CACHE = 'treno-natal-turminha-v1';
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './assets/icon-192.png', './assets/icon-512.png',
  './assets/voz/instrucao.mp3','./assets/voz/valendo.mp3','./assets/voz/presente.mp3',
  './assets/voz/estrela.mp3','./assets/voz/ai-cuidado.mp3','./assets/voz/ai-coracao.mp3',
  './assets/voz/fase2.mp3','./assets/voz/fase3.mp3','./assets/voz/vitoria.mp3',
  './assets/voz/fim.mp3','./assets/voz/pausa.mp3','./assets/voz/vida-extra.mp3',
  './assets/voz/dez.mp3','./assets/voz/turbo.mp3'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // página: rede primeiro (versão nova sempre); resto: cache primeiro
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => hit))
  );
});
