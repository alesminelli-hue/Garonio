// Service worker del sito PUBBLICATO (lo scrive tools/pubblica/costruisci.mjs nel sito al posto di sw.js,
// riempiendo VERSIONE e FILE). Quello nel repository (sw.js) resta per chi apre il gioco direttamente dai sorgenti.
//
// «Prima le copie salvate»: ogni versione pubblicata ha la sua cache (garonio-<versione>) con TUTTI i file del
// gioco (pagina, codice, atlanti, icone; non la musica). All'avvio il telefono usa subito quelle copie, senza
// chiedere niente al server: niente più 136 controlli a ogni partenza.
// Le versioni nuove si scoprono da sole: il browser riscarica questo file a ogni apertura e, se è cambiato (è
// cambiata VERSIONE), il service worker nuovo si installa in sottofondo e scarica la versione nuova intera,
// riprendendo dalla cache vecchia i file che non sono cambiati (il nome di ognuno porta l'impronta del contenuto).
// Il nuovo prende il posto del vecchio solo quando la pagina lo chiede (src/app.js: sulla schermata del titolo, o al
// prossimo avvio), così una partita in corso non si ritrova mai file di due versioni diverse mescolati.
const VERSIONE = '__VERSIONE__';
const FILE = __FILE__;           // [url relativo, impronta del contenuto] di tutto ciò che va tenuto offline
const CACHE = 'garonio-' + VERSIONE;
const BASE = new URL('./', self.location).href;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const vecchie = (await caches.keys()).filter(k => k.startsWith('garonio-') && k !== CACHE);
    await Promise.all(FILE.map(async ([u, impronta]) => {
      const url = new URL(u, BASE).href;
      if (await c.match(url)) return;
      // se una versione vecchia ha già lo stesso file con la stessa impronta, si riprende da lì senza scaricarlo
      for (const k of vecchie) {
        const r = await (await caches.open(k)).match(url);
        if (r?.headers.get('x-impronta') === impronta) { await c.put(url, r); return; }
      }
      const r = await fetch(url, { cache: 'reload' });
      if (!r.ok) throw new Error('manca ' + u);   // installazione fallita: si riprova al prossimo avvio
      const h = new Headers(r.headers); h.set('x-impronta', impronta);
      await c.put(url, new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: h }));
    }));
  })());
  // niente skipWaiting qui: decide la pagina (messaggio «attiva»)
});

self.addEventListener('message', e => {
  if (e.data?.tipo === 'attiva') self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    // si tiene anche la versione precedente: una pagina rimasta aperta col codice vecchio trova ancora i suoi file
    const chiavi = (await caches.keys()).filter(k => k.startsWith('garonio-') && k !== CACHE);
    const precedente = chiavi[chiavi.length - 1];
    for (const k of chiavi) if (k !== precedente) await caches.delete(k);
    await self.clients.claim();
  })());
});

function salvabile(r) { return r && (r.ok || r.type === 'opaque') && r.status !== 206; }

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin === location.origin && /\.(mp3|ogg|m4a|wav)$/i.test(url.pathname)) return;   // musica: sempre rete

  // font di Google: non cambiano mai, prima la cache
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      const r = await fetch(req); if (salvabile(r)) c.put(req, r.clone()); return r;
    }));
    return;
  }
  if (url.origin !== location.origin) return;

  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    // la pagina si cerca senza parametri (?app=1, ?pilot...) e anche come «./»
    if (req.mode === 'navigate') {
      const p = await c.match(url.origin + url.pathname) || (url.href.startsWith(BASE) && url.pathname.endsWith('/') ? await c.match(BASE + 'index.html') : null);
      if (p) return p;
      try { return await fetch(req); } catch { return (await c.match(BASE + 'index.html')) || Response.error(); }
    }
    const hit = await c.match(req) || await caches.match(req);   // anche nella versione precedente
    if (hit) return hit;
    // qualcosa che non è nell'elenco (anteprime in tools/, playlist della musica...): rete, copia solo per l'offline
    try {
      const r = await fetch(req);
      if (salvabile(r) && /\.json$/i.test(url.pathname)) c.put(req, r.clone());
      return r;
    } catch { return (await c.match(req, { ignoreSearch: true })) || Response.error(); }
  })());
});
