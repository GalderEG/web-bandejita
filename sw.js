const CACHE_NAME = 'bandejita-cache-v9';

// Aquí listamos los archivos estáticos que queremos guardar en el teléfono del usuario
const urlsToCache = [
  '/',
  '/index.html',
  '/app.js',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
  '/Imagotipo.png',
  '/maskable_icon_x192.png',
  '/maskable_icon_x512.png',
  '/Encabezado%20bandejita.jpg',
  '/Encabezado%20bandejita.webp'
];

// 1. INSTALACIÓN: Guardamos los archivos en caché la primera vez que entran
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Archivos cacheados exitosamente');
        // Usamos addAll individualmente para silenciar errores si algún recurso externo falla
        return Promise.all(
          urlsToCache.map(url => {
            return cache.add(url).catch(err => console.log('Fallo al cachear: ', url, err));
          })
        );
      })
  );
  self.skipWaiting();
});

// 2. ACTIVACIÓN: Limpiamos cachés viejos al actualizar la versión
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Borrando caché antiguo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// 3. INTERCEPCIÓN (FETCH): Cómo responder cuando la app pide datos
self.addEventListener('fetch', event => {
  // Solo manejar peticiones GET (Cache API no soporta POST/PUT/etc.)
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  if (!requestUrl.protocol.startsWith('http')) return;

  // EXCEPCIÓN: NUNCA cachear el CSV de Google Sheets para garantizar que el menú esté siempre vivo
  if (
    requestUrl.hostname === 'docs.google.com' ||
    requestUrl.hostname.endsWith('.googleusercontent.com') ||
    requestUrl.href.includes('output=csv')
  ) {
    event.respondWith(fetch(event.request));
    return;
  }

  // No interceptar analítica externa ni scripts de Cloudflare
  if (
    requestUrl.hostname.includes('googletagmanager.com') ||
    requestUrl.hostname.includes('google-analytics.com') ||
    requestUrl.hostname === 'analytics.google.com' ||
    requestUrl.hostname.includes('cloudflareinsights.com') ||
    requestUrl.pathname.startsWith('/cdn-cgi/')
  ) {
    return;
  }

  // PARA EL RESTO DE LA WEB (Diseño, fuentes, imágenes):
  // Estrategia: Network First, fallback to Cache (con ignoreSearch para ?origen=pwa)
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(event.request, responseToCache);
            });
        }
        return response;
      })
      .catch(async () => {
        const cachedResponse = await caches.match(event.request, { ignoreSearch: true });
        if (cachedResponse) {
          return cachedResponse;
        }
        if (event.request.mode === 'navigate') {
          return (await caches.match('/index.html')) || Response.error();
        }
        return Response.error();
      })
  );
});
