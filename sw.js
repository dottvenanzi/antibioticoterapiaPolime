// Network-first: con connessione carica sempre la versione più recente; offline usa la copia salvata.
const CACHE = "amspolime-v48";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./algoritmo-diagnostico-endocarditi.svg", "./algoritmo-terapeutico-endocarditi.svg", "./alg-pneumo-1.webp", "./alg-pneumo-2.webp", "./alg-ivu-1.webp", "./alg-ivu-2.webp", "./alg-sk-1.webp", "./alg-sk-2.webp", "./alg-pd-1.webp", "./alg-pd-2.webp", "./alg-oa-1.webp", "./alg-oa-2.webp", "./alg-gi-1.webp", "./alg-gi-2.webp", "./alg-se-1.webp", "./alg-se-2.webp", "./alg-cns-1.webp", "./alg-cns-2.webp", "./alg-fn-1.webp", "./alg-fn-2.webp", "./alg-ist-1.webp", "./alg-ist-2.webp", "./alg-tc-1.webp", "./alg-tc-2.webp", "./alg-ab-1.webp", "./alg-ab-2.webp", "./alg-ca-1.webp", "./alg-ca-2.webp", "./alg-co-1.webp", "./alg-co-2.webp", "./alg-al-1.webp", "./alg-al-2.webp", "./allergie-beta-lattamici.pdf"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // risorse esterne: nessuna copia
  const nav = req.mode === "navigate";
  // Chiave di cache senza parametri: una sola copia per file; le pagine vanno su index.html.
  const key = nav ? new URL("./index.html", self.registration.scope).href : url.origin + url.pathname;
  e.respondWith(
    fetch(nav ? req.url : req, { cache: "no-store" })
      .then((res) => {
        // Si salvano solo le risposte valide dello stesso sito, mai le pagine di errore.
        if (res.ok && res.type === "basic") { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(key, cp)); }
        return res;
      })
      .catch(() => caches.match(key).then((r) => r || caches.match(req, { ignoreSearch: true })).then((r) => r || caches.match("./index.html")))
  );
});
