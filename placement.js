/* Qulha — اختبار تحديد المستوى. Data: placement.json (lazy, cached by the SW). */
(function () {
  var DATA = null, LOADING = null, SRC = "placement.json", KEY = "qulha.placement";
  var CUR = 0, PICKS = [];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function load() {
    if (DATA) return Promise.resolve(DATA);
    if (LOADING) return LOADING;
    LOADING = fetch(SRC, { cache: "force-cache" }).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (j) { DATA = j; return j; }).catch(function (e) { LOADING = null; throw e; });
    return LOADING;
  }
  function saved() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } }
  function saveRes(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function view() {
    var el = document.getElementById("view-placement");
    if (!el) {
      el = document.createElement("section");
      el.id = "view-placement"; el.className = "view hidden";
      document.querySelector("main").appendChild(el);
    }
    return el;
  }
  function show(el) {
    var vs = document.querySelectorAll(".view");
    for (var i = 0; i < vs.length; i++) vs[i].classList.add("hidden");
    el.classList.remove("hidden");
    var ts = document.querySelectorAll("nav .tab");
    for (var j = 0; j < ts.length; j++) ts[j].classList.toggle("active", ts[j].getAttribute("data-tab") === "lessons");
    window.scrollTo(0, 0);
  }
  function top(title) {
    return '<div class="pr-top"><button class="pr-back" type="button" data-pl-back="lessons">‹ رجوع</button><div class="pr-h">' + esc(title) + "</div></div>";
  }
  function intro() {
    return load().then(function (D) {
      var el = view(), s = saved();
      var html = top(D.intro.title) +
        '<div class="pr-sub" style="margin-bottom:14px;line-height:1.8">' + esc(D.intro.sub) + "</div>" +
        '<div class="card">' + D.intro.lines.map(function (l) {
          return '<div class="pr-sub" style="margin:8px 0;line-height:1.8">· ' + esc(l) + "</div>";
        }).join("") +
        '<div class="pr-sub" style="margin:8px 0">· عدد الأسئلة: ' + D.questions.length + "</div></div>" +
        (s ? '<div class="card" style="margin-top:12px"><div class="pr-name">آخر نتيجة: ' + esc((D.levels[s.level] || {}).name || s.level) + "</div>" +
          '<div class="pr-sub" style="margin-top:6px">' + esc((D.levels[s.level] || {}).line || "") + "</div></div>" : "") +
        '<button class="btn btn-gold btn-block" type="button" data-pl-start="1" style="margin-top:14px">' + esc(D.intro.start) + "</button>";
      el.innerHTML = html;
      show(el);
      el.querySelectorAll("[data-pl-back]").forEach(function (b) { b.addEventListener("click", function () { try { showTab("lessons"); } catch (e) {} }); });
      var st = el.querySelector("[data-pl-start]");
      if (st) st.addEventListener("click", function () { CUR = 0; PICKS = []; question(); });
    });
  }
  function question() {
    return load().then(function (D) {
      var el = view(), q = D.questions[CUR], n = D.questions.length;
      if (!q) return result();
      var pct = Math.round((CUR / n) * 100);
      var html = top(D.intro.title) +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="bar-label" style="margin-top:6px"><span>سؤال ' + (CUR + 1) + " من " + n + "</span><span>" + pct + "%</span></div>" +
        '<div class="card" style="margin-top:14px">' +
          '<div class="pr-en" dir="ltr" style="text-align:left;font-size:19px;line-height:1.7">' + esc(q.q) + "</div>" +
          '<div class="pr-btns" style="flex-direction:column;gap:8px;margin-top:14px">' +
          q.opts.map(function (o, k) {
            return '<button class="pr-back" type="button" dir="ltr" style="text-align:left;width:100%" data-pl-opt="' + k + '">' + esc(o) + "</button>";
          }).join("") +
          "</div></div>" +
        (CUR > 0 ? '<button class="btn btn-ghost btn-block" type="button" data-pl-prev="1" style="margin-top:12px">‹ السؤال اللي فات</button>' : "");
      el.innerHTML = html;
      show(el);
      el.querySelectorAll("[data-pl-opt]").forEach(function (b) {
        b.addEventListener("click", function () {
          PICKS[CUR] = +b.getAttribute("data-pl-opt");
          CUR++;
          if (CUR >= D.questions.length) result(); else question();
        });
      });
      var pv = el.querySelector("[data-pl-prev]");
      if (pv) pv.addEventListener("click", function () { if (CUR > 0) { CUR--; question(); } });
      el.querySelectorAll("[data-pl-back]").forEach(function (b) { b.addEventListener("click", function () { try { showTab("lessons"); } catch (e) {} }); });
    });
  }
  function grade(D) {
    var c = { A1: 0, A2: 0, B1: 0, B2: 0 }, right = 0;
    D.questions.forEach(function (q, i) {
      if (PICKS[i] === q.ans) { c[q.band]++; right++; }
    });
    var lvl = "A1";
    if (c.A2 >= 3) lvl = "A2";
    if (c.A2 >= 3 && c.B1 >= 3) lvl = "B1";
    if (c.B1 >= 3 && c.B2 >= 2) lvl = "B2";
    return { level: lvl, right: right, byBand: c };
  }
  function result() {
    return load().then(function (D) {
      var el = view(), r = grade(D), L = D.levels[r.level] || {};
      saveRes({ level: r.level, right: r.right, at: Date.now() });
      var html = top(D.intro.title) +
        '<div class="card" style="text-align:center;border:2px solid var(--gold)">' +
          '<div class="pr-sub">مستواك</div>' +
          '<div class="pr-name" style="font-size:26px;margin:6px 0">' + esc(L.name || r.level) + "</div>" +
          '<div class="pr-sub" style="margin-top:4px">' + r.right + " من " + D.questions.length + " صح</div>" +
        "</div>" +
        '<div class="card" style="margin-top:12px"><div class="pr-sub" style="line-height:1.9">' + esc(L.line || "") + "</div></div>" +
        '<button class="btn btn-gold btn-block" type="button" data-pl-go="1" style="margin-top:14px">ابدأ من المستوى الأول</button>' +
        (r.level !== "A1" ? '<div class="hintline" style="margin-top:10px">المستوى الأول هو المتاح دلوقتي. المستويات التانية لسه بنبنيها، وهتلاقيها هنا أول ما تخلص.</div>' : "") +
        '<button class="btn btn-ghost btn-block" type="button" data-pl-again="1" style="margin-top:10px">أعد الاختبار</button>' +
        '<h2 class="section-title" style="margin-top:18px">راجع إجاباتك</h2>' +
        D.questions.map(function (q, i) {
          var ok = PICKS[i] === q.ans;
          return '<div class="card" style="margin-bottom:10px">' +
            '<div class="pr-en" dir="ltr" style="text-align:left">' + (ok ? "✅ " : "❌ ") + esc(q.q) + "</div>" +
            '<div class="pr-sub" style="margin-top:6px" dir="ltr">الصح: <bdi>' + esc(q.opts[q.ans]) + "</bdi></div>" +
            '<div class="pr-sub" style="margin-top:4px">' + esc(q.why || "") + "</div></div>";
        }).join("");
      el.innerHTML = html;
      show(el);
      el.querySelectorAll("[data-pl-back]").forEach(function (b) { b.addEventListener("click", function () { try { showTab("lessons"); } catch (e) {} }); });
      var go = el.querySelector("[data-pl-go]");
      if (go) go.addEventListener("click", function () {
        try { if (typeof window.openLevel1 === "function") { window.openLevel1(); return; } } catch (e) {}
        try { showTab("lessons"); } catch (e) {}
      });
      var ag = el.querySelector("[data-pl-again]");
      if (ag) ag.addEventListener("click", function () { CUR = 0; PICKS = []; question(); });
    });
  }
  function open() { CUR = 0; PICKS = []; return intro(); }
  window.QulhaPlacement = { open: open, load: load, saved: saved };
})();
