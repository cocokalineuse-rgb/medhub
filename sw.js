// MedHub : service minimal pour installer l'appli.
// Pas de cache : chaque ouverture charge toujours la dernière version mise sur GitHub.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#0b1220;color:#e6ecf5;font-family:sans-serif;text-align:center;padding:60px 20px">' +
    '<h2>Pas de connexion</h2><p>MedHub a besoin d\'internet pour synchroniser tes cours. Réessaie quand tu es connecté.</p></body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
