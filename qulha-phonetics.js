/* ============================================================
   صوتيات قولها — سلسلة حلقات فيديو للنطق
   كل حلقة: حط رابط يوتيوب في youtube (الأخف، بعد ما الحلقة تنزل علني)
   أو ملف فيديو في src (زي media/phonetics-ep1.mp4).
   لو الاتنين فاضيين الحلقة بتظهر «قريبًا» ومش بتتفتح.
   الروابط المباشرة: #phonetics و #phonetics/1 لحد #phonetics/22. الحلقات 7-22 مجدولة يوتيوب كل اثنين 8 مساءً القاهرة من 2027-02-08، وتتفتح في التطبيق تلقائيًا بعد ميعادها.
   ============================================================ */
(function () {
  "use strict";
  var EPISODES = [
    { n: 1, pair: "P / B", title: "P ولا B؟", sub: "park ولا bark — النفخة والرنة", dur: "١١:٢٢",
      src: "media/phonetics-ep1.mp4", youtube: "" },
    { n: 2, pair: "F / V", title: "F ولا V؟", sub: "fan ولا van — الشفة والسنّة", dur: "١١:٤١",
      src: "media/phonetics-ep2.mp4", youtube: "" },
    { n: 3, pair: "TH", title: "صوت TH", sub: "think و this — لسانك بين سنانك", dur: "١١:٤٥",
      src: "media/phonetics-ep3.mp4", youtube: "" },
    { n: 4, pair: "ship / sheep", title: "ship ولا sheep؟", sub: "الصوت القصير والطويل", dur: "١١:٠٠",
      src: "media/phonetics-ep4.mp4", youtube: "" },
    { n: 5, pair: "bed / bad", title: "bed ولا bad؟", sub: "الفرق بين /e/ و /æ/", dur: "١١:٣٨",
      src: "media/phonetics-ep5.mp4", youtube: "" },
    { n: 6, pair: "cup / cop", title: "cup ولا cop؟", sub: "الفرق بين /ʌ/ و /ɒ/", dur: "١٢:٥٤",
      src: "media/phonetics-ep6.mp4", youtube: "" },
    { n: 7, pair: "ship / chip", title: "ship ولا chip؟", sub: "sh ولا ch — الصوت اللي بيتلخبط", dur: "",
      src: "", youtube: "NXCjUN335SI", release: "2027-02-08T20:00:00+02:00" },
    { n: 8, pair: "J", title: "صوت J", sub: "J مش جيم مصرية", dur: "",
      src: "", youtube: "9YdtH7NPr6U", release: "2027-02-15T20:00:00+02:00" },
    { n: 9, pair: "note / not", title: "note ولا not؟", sub: "الصوت الطويل والمفتوح", dur: "",
      src: "", youtube: "BTFmsPx4Bx4", release: "2027-02-22T20:00:00+02:00" },
    { n: 10, pair: "-ng", title: "آخر الصوت من الأنف", sub: "نهاية -ng من غير جيم زيادة", dur: "",
      src: "", youtube: "r0VVeNiHNZA", release: "2027-03-01T20:00:00+02:00" },
    { n: 11, pair: "R / L", title: "الراء واللام", sub: "R و L من غير لخبطة", dur: "",
      src: "", youtube: "1TQPx10Dll4", release: "2027-03-08T20:00:00+02:00" },
    { n: 12, pair: "word stress", title: "نبرة الكلمة", sub: "النبرة بتغير المعنى", dur: "",
      src: "", youtube: "Det-JTiJhLw", release: "2027-03-15T20:00:00+02:00" },
    { n: 13, pair: "ə", title: "الصوت الضعيف ə", sub: "الشوا — أضعف صوت وأكتر صوت", dur: "",
      src: "", youtube: "yjLuYFo6aQ8", release: "2027-03-22T20:00:00+02:00" },
    { n: 14, pair: "sentence stress", title: "نبرة الجملة", sub: "الكلمات المهمة بتعلا", dur: "",
      src: "", youtube: "vEGpw62Xvu4", release: "2027-03-29T20:00:00+02:00" },
    { n: 15, pair: "linking", title: "ربط الكلمات", sub: "الكلام بيتلزق في بعضه", dur: "",
      src: "", youtube: "yOhkRACoZKA", release: "2027-04-05T20:00:00+02:00" },
    { n: 16, pair: "intonation", title: "لحن السؤال", sub: "صوتك بيطلع وينزل إزاي", dur: "",
      src: "", youtube: "QQsdaE7TOqY", release: "2027-04-12T20:00:00+02:00" },
    { n: 17, pair: "-ed", title: "نهاية الماضي ed", sub: "t ولا d ولا id", dur: "",
      src: "", youtube: "KFzLghSBrxc", release: "2027-04-19T20:00:00+02:00" },
    { n: 18, pair: "-s", title: "نهاية الجمع s", sub: "s ولا z ولا iz", dur: "",
      src: "", youtube: "qhTddTQm7Rw", release: "2027-04-26T20:00:00+02:00" },
    { n: 19, pair: "silent letters", title: "حروف صامتة", sub: "حروف مكتوبة ومش بتتنطق", dur: "",
      src: "", youtube: "kQWH-9fOaNU", release: "2027-05-03T20:00:00+02:00" },
    { n: 20, pair: "flap T", title: "التاء الأمريكاني", sub: "water بتتقال إزاي", dur: "",
      src: "", youtube: "wwc-fqVzpGY", release: "2027-05-10T20:00:00+02:00" },
    { n: 21, pair: "no extra vowel", title: "من غير «إ» زيادة", sub: "بلاش صوت زيادة قبل الكلمة", dur: "",
      src: "", youtube: "CgF9O5NIKvY", release: "2027-05-17T20:00:00+02:00" },
    { n: 22, pair: "final challenge", title: "التحدي الأخير", sub: "اختبار كل اللي اتعلمناه", dur: "",
      src: "", youtube: "w7WsAGNjkI4", release: "2027-05-24T20:00:00+02:00" }
  ];
  function released(ep) { return !ep.release || Date.now() >= Date.parse(ep.release); }
  function ready(ep) { return !!(ep.src || (ep.youtube && released(ep))); }
  function releaseLabel(ep) {
    try {
      var d = new Date(ep.release);
      return d.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Cairo" }) + " · ٨ مساءً";
    } catch (e) { return ep.release || ""; }
  }
  function L2(ar, en) { try { return L(ar, en); } catch (e) { return ar; } }
  function esc2(s) { try { return esc(s); } catch (e) { return String(s == null ? "" : s); } }

  /* ---------- تقدّم المشاهدة ---------- */
  var KEY = "qulha.phonetics";
  function loadProg() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function saveProg(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }

  /* ---------- الشكل ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".phv-card{border:2px solid var(--gold);background:linear-gradient(160deg,rgba(227,182,75,.14),rgba(227,182,75,.02))}" +
    ".phv-ic{width:46px;height:46px;border-radius:14px;background:linear-gradient(160deg,var(--navy),var(--navy2));color:#f0cf7a;display:grid;place-items:center;flex:0 0 auto}" +
    ".phv-ic svg{width:24px;height:24px}" +
    ".phv-new{display:inline-block;background:var(--gold);color:#2a1e00;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:800;margin-inline-start:6px;vertical-align:2px}" +
    "#phoneticsView{position:fixed;inset:0;background:var(--cream);z-index:90;overflow-y:auto;padding:14px 14px calc(30px + env(safe-area-inset-bottom))}" +
    "#phoneticsView.hidden{display:none !important}" +
    ".phv-wrap{max-width:560px;margin:0 auto}" +
    ".phv-hero{background:linear-gradient(160deg,var(--navy),var(--navy2));color:#fff;border-radius:var(--radius);padding:16px;margin-bottom:12px}" +
    ".phv-hero h3{margin:0;font-size:20px}" +
    ".phv-hero p{margin:6px 0 0;font-size:13px;line-height:1.8;color:#c8d6e6}" +
    ".phv-player{margin-bottom:12px}" +
    ".phv-player video,.phv-player iframe{display:block;width:100%;max-width:420px;margin:0 auto;aspect-ratio:9/16;max-height:72vh;background:#000;border:0;border-radius:16px}" +
    ".phv-now{font-size:15px;font-weight:800;margin:10px 0 2px}" +
    ".phv-now-sub{font-size:12.5px;color:var(--muted);margin-bottom:4px}" +
    ".phv-ep{display:flex;align-items:center;gap:12px;width:100%;text-align:start;background:var(--card);border:1.5px solid var(--line);border-radius:16px;padding:12px;margin-bottom:10px;font-family:inherit;cursor:pointer;color:var(--ink);touch-action:manipulation;min-height:64px}" +
    ".phv-ep.on{border-color:var(--gold);box-shadow:0 0 0 2px rgba(201,162,39,.22)}" +
    ".phv-ep.soon{opacity:.62;cursor:default}" +
    ".phv-num{width:42px;height:42px;border-radius:50%;background:linear-gradient(160deg,var(--navy),var(--navy2));color:#f0cf7a;display:grid;place-items:center;font-weight:900;font-size:16px;flex:0 0 auto}" +
    ".phv-ep.soon .phv-num{background:var(--surface3);color:var(--muted)}" +
    ".phv-ep-t{flex:1;min-width:0}" +
    ".phv-ep-title{font-size:15px;font-weight:800}" +
    ".phv-ep-sub{font-size:12.5px;color:var(--muted);margin-top:2px;line-height:1.6}" +
    ".phv-badge{flex:0 0 auto;font-size:11px;font-weight:800;border-radius:999px;padding:4px 10px;background:rgba(227,182,75,.18);color:var(--gold2)}" +
    ".phv-badge.soon{background:var(--surface3);color:var(--muted)}" +
    ".phv-badge.done{background:#e7f6ee;color:#0f5c3e}" +
    "[data-theme=\"dark\"] .phv-badge.done{background:#12332a;color:#6fd6a8}" +
    ".phv-bar{height:6px;border-radius:999px;background:var(--track);margin-top:8px;overflow:hidden}" +
    ".phv-bar>i{display:block;height:100%;background:linear-gradient(90deg,var(--gold),#f6d98a);border-radius:999px}";
  document.head.appendChild(css);

  var PLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0116 0v2"/><path d="M4 14h2.5v5H5a1 1 0 01-1-1z"/><path d="M20 14h-2.5v5H19a1 1 0 001-1z"/><path d="M10 10.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg>';

  function cardHtml() {
    var prog = loadProg();
    var done = EPISODES.filter(function (e) { return prog[e.n] && prog[e.n].done; }).length;
    var avail = EPISODES.filter(ready).length;
    return '<div class="card series-tile phv-card" data-phonetics-videos="1" role="button" tabindex="0" aria-label="' +
      esc2(L2("صوتيات قولها", "Qulha Phonetics")) + '">' +
      '<div class="series-head"><div class="phv-ic">' + PLAY + "</div>" +
      '<div style="flex:1;min-width:0"><div class="series-title">' +
        L2("صوتيات قولها", "Qulha Phonetics") +
        '<span class="phv-new">' + L2("جديد", "New") + "</span></div>" +
      '<div class="series-sub">' +
        L2("حلقات فيديو: الفرق بين الأصوات اللي بتتلخبط — اسمع وكرر واتكلم بصوت عالي",
           "Video episodes: the sounds Egyptians mix up — listen, repeat, speak out loud") + "</div>" +
      '<div class="ph-count">' +
        L2(avail + " من " + EPISODES.length + " حلقات متاحة دلوقتي" + (done ? " · خلصت " + done : ""),
           avail + " of " + EPISODES.length + " episodes available" + (done ? " · " + done + " done" : "")) +
      "</div></div>" +
      '<div class="tile-arrow">‹</div></div></div>';
  }

  function injectCard() {
    try {
      if (typeof seriesView !== "undefined" && seriesView) return;
      var el = document.getElementById("view-lessons");
      if (!el || el.classList.contains("hidden")) return;
      if (el.querySelector("[data-phonetics-videos]")) return;
      var tab = (typeof lessonsTab !== "undefined") ? lessonsTab : "all";
      if (tab !== "all" && tab !== "sounds") return;
      var anchor = el.querySelector("[data-phonics]");
      var holder = document.createElement("div");
      holder.innerHTML = cardHtml();
      var card = holder.firstChild;
      if (anchor && tab === "sounds") anchor.parentNode.insertBefore(card, anchor);
      else if (anchor) anchor.parentNode.insertBefore(card, anchor.nextSibling);
      else el.appendChild(card);
    } catch (e) {}
  }

  /* ---------- صفحة القسم ---------- */
  var view = document.createElement("div");
  view.id = "phoneticsView";
  view.className = "hidden";
  document.body.appendChild(view);
  var current = null;

  function epBadge(ep) {
    var p = loadProg()[ep.n];
    if (!ready(ep)) return '<span class="phv-badge soon">' + (ep.release ? L2("مجدولة · " + releaseLabel(ep), "Scheduled · " + ep.release.slice(0, 10)) : L2("قريبًا", "Soon")) + "</span>";
    if (p && p.done) return '<span class="phv-badge done">' + L2("خلصتها ✓", "Done ✓") + "</span>";
    if (p && p.t > 10) return '<span class="phv-badge">' + L2("استكمل", "Resume") + "</span>";
    return '<span class="phv-badge">' + L2("شاهد", "Watch") + (ep.dur ? " · " + ep.dur : "") + "</span>";
  }
  function epBar(ep) {
    var p = loadProg()[ep.n];
    if (!p || !p.dur || p.done) return "";
    var pct = Math.min(100, Math.round(p.t / p.dur * 100));
    return pct > 1 ? '<div class="phv-bar"><i style="width:' + pct + '%"></i></div>' : "";
  }

  function renderView() {
    var ep = EPISODES.filter(function (e) { return e.n === current; })[0];
    var player = "";
    if (ep && ready(ep)) {
      var media = ep.youtube
        ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc2(ep.youtube) +
          '?rel=0" title="' + esc2(ep.title) + '" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>'
        : '<video id="phvVideo" controls controlsList="nodownload" playsinline preload="metadata" src="' + esc2(ep.src) + '"></video>';
      player = '<div class="card phv-player">' + media +
        '<div class="phv-now">' + L2("الحلقة " + ep.n + ": ", "Episode " + ep.n + ": ") + esc2(ep.title) +
        ' <span dir="ltr">(' + esc2(ep.pair) + ")</span></div>" +
        '<div class="phv-now-sub">' + esc2(ep.sub) + "</div></div>";
    }
    view.innerHTML = '<div class="phv-wrap">' +
      '<div class="quiz-top"><button class="quiz-close" type="button" id="phvBack">' + L2("رجوع", "Back") + "</button>" +
      '<div class="quiz-head"><h3>' + L2("صوتيات قولها", "Qulha Phonetics") + "</h3><p>" +
      L2("٢٢ حلقة فيديو في النطق", "22 pronunciation video episodes") + "</p></div></div>" +
      '<div class="phv-hero"><h3>' + L2("اتكلم بصوت عالي، مش تتفرج بس", "Speak out loud, don't just watch") + "</h3>" +
      "<p>" + L2("كل حلقة بتظبط صوتين بيتلخبطوا عندنا: بنفهم الفرق، نسمعه، نتمرن شادوينج، ونختبر نفسنا. أول ست حلقات متاحين دلوقتي، وباقي الحلقات مجدولة كل اثنين ٨ مساءً.",
                 "Each episode fixes two sounds that get mixed up: understand, listen, shadow, self-test. The first six are available now; the rest are scheduled every Monday at 8pm Cairo.") + "</p></div>" +
      player +
      EPISODES.map(function (e) {
        return '<button type="button" class="phv-ep' + (e.n === current ? " on" : "") + (ready(e) ? "" : " soon") +
          '" data-phv-ep="' + e.n + '"' + (ready(e) ? "" : ' aria-disabled="true"') + ">" +
          '<span class="phv-num">' + e.n + "</span>" +
          '<span class="phv-ep-t"><span class="phv-ep-title">' + esc2(e.title) +
          ' <span dir="ltr">' + esc2(e.pair) + "</span></span>" +
          '<span class="phv-ep-sub" style="display:block">' + esc2(e.sub) + "</span>" + epBar(e) + "</span>" +
          epBadge(e) + "</button>";
      }).join("") +
      "</div>";
    document.getElementById("phvBack").addEventListener("click", function () { close(true); });
    view.querySelectorAll("[data-phv-ep]").forEach(function (b) {
      b.addEventListener("click", function () {
        var n = +b.getAttribute("data-phv-ep");
        var e = EPISODES.filter(function (x) { return x.n === n; })[0];
        if (!e || !ready(e)) { try { toast(e.release ? L2("الحلقة دي مجدولة وهتنزل " + releaseLabel(e), "This episode is scheduled for " + e.release.slice(0, 10)) : L2("الحلقة دي لسه بتتجهز، هتنزل قريب", "This episode is still in the works")); } catch (err) {} return; }
        open(n, true);
      });
    });
    var v = document.getElementById("phvVideo");
    if (v && ep) {
      var saved = loadProg()[ep.n];
      v.addEventListener("loadedmetadata", function () {
        if (saved && saved.t > 10 && saved.t < v.duration - 15) { try { v.currentTime = saved.t; } catch (e) {} }
      });
      var lastSave = 0;
      v.addEventListener("timeupdate", function () {
        var now = Date.now();
        if (now - lastSave < 5000 || !v.duration) return;
        lastSave = now;
        var p = loadProg();
        p[ep.n] = { t: Math.floor(v.currentTime), dur: Math.floor(v.duration), done: !!(p[ep.n] && p[ep.n].done) };
        saveProg(p);
      });
      v.addEventListener("ended", function () {
        var p = loadProg();
        p[ep.n] = { t: 0, dur: Math.floor(v.duration || 0), done: true };
        saveProg(p);
        renderView();
      });
    }
  }

  function setHash(n) {
    try { history.pushState(null, "", "#phonetics" + (n ? "/" + n : "")); } catch (e) { location.hash = "phonetics" + (n ? "/" + n : ""); }
  }
  function open(n, push) {
    var ep = EPISODES.filter(function (e) { return e.n === n; })[0];
    current = (ep && ready(ep)) ? n : null;
    var ob = document.getElementById("onboard");
    if (ob) ob.remove();
    view.classList.remove("hidden");
    renderView();
    view.scrollTop = 0;
    document.title = L2("صوتيات قولها", "Qulha Phonetics") + " — قولها Qulha";
    if (push) setHash(current);
  }
  function close(push) {
    var v = document.getElementById("phvVideo");
    if (v) { try { v.pause(); } catch (e) {} }
    current = null;
    view.classList.add("hidden");
    view.innerHTML = "";
    try { setViewMeta("lessons"); } catch (e) {}
    if (push) { try { history.pushState(null, "", location.pathname + location.search); } catch (e) {} }
    try { renderLessons(); } catch (e) {}
  }
  function fromHash() {
    var m = /^#phonetics(?:\/([1-9]|1[0-9]|2[0-2]))?$/.exec(location.hash || "");
    if (m) open(m[1] ? +m[1] : null, false);
    else if (!view.classList.contains("hidden")) close(false);
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-phonetics-videos]") : null;
    if (t) open(null, true);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !view.classList.contains("hidden")) close(true);
    if ((e.key === "Enter" || e.key === " ") && e.target && e.target.hasAttribute && e.target.hasAttribute("data-phonetics-videos")) {
      e.preventDefault(); open(null, true);
    }
  });
  window.addEventListener("hashchange", fromHash);
  window.__qulhaPhonetics = { open: open, close: close, episodes: EPISODES };

  /* الكارت بيظهر بعد كل رسم لصفحة الدروس */
  if (typeof renderLessons === "function") {
    var _render = renderLessons;
    renderLessons = function () { var r = _render.apply(this, arguments); injectCard(); return r; };
  }
  injectCard();
  fromHash();
})();
