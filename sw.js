const CACHE = 'treno-natal-turminha-v4-graficos-premium';
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './assets/icon-192.png', './assets/icon-512.png',
  './assets/capa-premium.jpg', './assets/capa-treno-v4.jpg', './assets/fundo-vila.jpg', './assets/lili.jpg',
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
  // rede primeiro em tudo: a versão nova sempre chega; cache só como reserva offline
  e.respondWith(
    fetch(e.request).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      }
      return res;
    }).catch(() =>
      caches.match(e.request, { ignoreSearch: true }).then(hit =>
        hit || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())
      )
    )
  );
});
