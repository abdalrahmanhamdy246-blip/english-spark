/* Qulha service worker: keeps the app shell available offline.
   Navigations go to the network first so a new deploy lands, and fall back
   to the cached shell when there is no connection. */
const CACHE = "qulha-v285";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-32.png", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./icon-512-maskable.png", "./qulha-mark.png", "./practice.js", "./qulha-plus.js", "./qulha-stop.js", "./qulha-daily.js", "./reading-data.js", "./qulha-next.js", "./qulha-assess.js", "./qulha-idioms.js", "./qulha-back.js", "./qulha-photo.js", "./qulha-words.js", "./qulha-phonetics.js", "./qulha-lesson-audio.js", "./qulha-content-plus-data.js", "./qulha-content-plus-ui.js", "./qulha-assess-plus-data.js", "./qulha-conversation.js", "./shadowing-data.js", "./dict.js", "./privacy.html", "./placement.js", "./phonics.js", "./phonics.json", "./placement.json", "./level1.js", "./level1.json", "./level2.js", "./level2.json", "./level3.js", "./level3.json", "./level4.js", "./level4.json", "./level5.js", "./level5.json", "./content.json", "./shadow.json", "./situations.json", "./stories.json", "./accents.json", "./b32/a0.b64", "./b32/h0.b64", "./b32/h1.b64", "./b32/s0.b64", "./b32/s1.b64", "./b32/g0.b64", "./b32/g1.b64", "./b32/g2.b64", "./b32/g3.b64", "./audio/pl-l1.mp3", "./audio/pl-l2.mp3", "./audio/pl-l3.mp3", "./audio/r1-c1.mp3", "./audio/r1-c2.mp3", "./audio/r1-c3.mp3", "./audio/r1-c4.mp3", "./audio/r1-c5.mp3", "./audio/r1-c6.mp3", "./audio/r2-c1.mp3", "./audio/r2-c2.mp3", "./audio/r2-c3.mp3", "./audio/r2-c4.mp3", "./audio/r2-c5.mp3", "./audio/r2-c6.mp3", "./audio/r3-c1.mp3", "./audio/r3-c2.mp3", "./audio/r3-c3.mp3", "./audio/r3-c4.mp3", "./audio/r3-c5.mp3", "./audio/r3-c6.mp3", "./audio/r4-c1.mp3", "./audio/r4-c2.mp3", "./audio/r4-c3.mp3", "./audio/r4-c4.mp3", "./audio/r4-c5.mp3", "./audio/r4-c6.mp3"];

/* بنحاول النت الأول، بس لو اتأخر بنقدم الكاش: النت البطيء مايخليش الدرس المحفوظ يفشل */
function netFirst(req, ms, opts) {
  var ctrl = ("AbortController" in self) ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctrl) { try { ctrl.abort(); } catch (e) {} } }, ms);
  var init = {};
  if (ctrl) init.signal = ctrl.signal;
  if (opts) { for (var k in opts) { if (opts.hasOwnProperty(k)) init[k] = opts[k]; } }
  return fetch(req, init).then(function (res) {
    clearTimeout(timer);
    return res;
  }, function (err) {
    clearTimeout(timer);
    throw err;
  });
}

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(SHELL).then(function () { return c.add("./dict.json").catch(function () {}); }); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* الفيديوهات ما تتخزنش في الكاش: حجمها كبير ومحتاجة range requests */
  if (url.pathname.indexOf("/media/") > -1) return;
  if (url.pathname.indexOf("/turjuman/") > -1) return;
  if (/\.(mp4|webm|m4a)$/i.test(url.pathname)) return;
  if (/\.mp3$/i.test(url.pathname)) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {}); }
        return res;
      });
    }));
    return;
  }

  if (req.mode === "navigate") {
    e.respondWith(
      netFirst(req, 6000, { cache: "no-store" }).then(function (res) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put("./index.html", copy); }).catch(function () {});
        return res;
      }).catch(function () {
        return caches.match("./index.html").then(function (hit) {
          return hit || caches.match("./");
        });
      })
    );
    return;
  }

  /* Network first for the app's own files so a new deploy shows up straight
     away; the cache is the offline fallback. */
  e.respondWith(
    netFirst(req, 4000).then(function (res) {
      if (res && res.ok && res.type === "basic") {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || Response.error(); });
    })
  );
});
























