/* Qulha — المستوى الأول (A1) units 1-3. Data: level1.json (lazy, cached by the SW). */
(function () {
  var DATA = null, LOADING = null, SRC = "level1.json", KEY = "qulha.a1";
  var CUR = null, ANSW = {};
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function load() {
    if (DATA) return Promise.resolve(DATA);
    if (LOADING) return LOADING;
    LOADING = fetch(SRC, { cache: "force-cache" }).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (j) { DATA = j; return j; }).catch(function (e) { LOADING = null; throw e; });
    return LOADING;
  }
  function prog() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function saveProg(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function say(t) {
    try { if (typeof speak === "function") { speak(t, 0.85); return; } } catch (e) {}
    try { var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = 0.85; speechSynthesis.speak(u); } catch (e) {}
  }
  function view() {
    var el = document.getElementById("view-level1");
    if (!el) {
      el = document.createElement("section");
      el.id = "view-level1"; el.className = "view hidden";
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
  function top(title, backAttr) {
    return '<div class="pr-top"><button class="pr-back" type="button" ' + backAttr + '>‹ رجوع</button><div class="pr-h">' + esc(title) + "</div></div>";
  }
  function list() {
    return load().then(function (D) {
      var p = prog(), el = view();
      var html = top(D.level.title, 'data-l1-back="lessons"') +
        '<div class="pr-sub" style="margin-bottom:12px">' + esc(D.level.sub) + "</div>";
      D.units.forEach(function (u) {
        var done = p[u.id] && p[u.id].done;
        html += '<div class="card series-tile" data-l1-unit="' + esc(u.id) + '" style="margin-bottom:12px">' +
          '<div class="series-head"><div class="series-icon">' + (done ? "✅" : u.n) + "</div>" +
          '<div style="flex:1;min-width:0"><div class="series-title">' + esc(u.title) + "</div>" +
          '<div class="series-sub">' + esc(u.goal) + "</div></div>" +
          '<div class="tile-arrow">‹</div></div>' +
          (done ? '<div class="series-prog"><div class="bar"><i style="width:100%"></i></div><div class="bar-label"><span>خلصت الوحدة · ' + (p[u.id].score || 0) + ' من ' + (u.exercises || []).length + '</span><span>100%</span></div></div>' : "") +
          "</div>";
      });
      html += '<div class="hintline">المستوى ده 3 وحدات. كل وحدة: كلمات، قاعدة، استماع، قراءة، تمارين، ومهمة كلام.</div>';
      el.innerHTML = html;
      show(el);
      el.querySelectorAll("[data-l1-unit]").forEach(function (b) {
        b.addEventListener("click", function () { ANSW = {}; unit(b.getAttribute("data-l1-unit")); });
      });
      var back = el.querySelector("[data-l1-back]");
      if (back) back.addEventListener("click", function () { try { showTab("lessons"); } catch (e) {} });
    });
  }
  function unit(id) {
    return load().then(function (D) {
      var u = D.units.filter(function (x) { return x.id === id; })[0];
      if (!u) return list();
      CUR = u;
      var el = view();
      var html = top(D.level.title + " · وحدة " + u.n, 'data-l1-back="list"') +
        "<h2 class=\"section-title\">" + esc(u.title) + "</h2>" +
        '<div class="pr-sub" style="margin-bottom:12px">' + esc(u.goal) + "</div>";

      /* vocabulary */
      html += '<h2 class="section-title">كلمات الوحدة</h2>';
      u.vocab.forEach(function (v, i) {
        html += '<div class="card ph-item" style="margin-bottom:10px">' +
          '<div class="ph-head"><span class="word-latin" dir="ltr">' + esc(v[0]) + "</span>" +
          '<button class="btn btn-gold btn-sm" type="button" data-l1-say="' + esc(v[0]) + '">اسمع</button></div>' +
          '<div class="word-ar">' + esc(v[1]) + "</div>" +
          '<div class="word-ex" dir="ltr" style="text-align:left">' + esc(v[2]) + "</div>" +
          '<div class="word-ex-ar">' + esc(v[3]) + "</div></div>";
      });

      /* grammar */
      html += '<h2 class="section-title">' + esc(u.grammar.title) + "</h2>" +
        '<div class="card">' + u.grammar.body.map(function (b) { return '<div class="pr-sub" style="margin:6px 0;line-height:1.8">' + esc(b) + "</div>"; }).join("") +
        '<div style="margin-top:10px">' + u.grammar.table.map(function (r) {
          return '<div class="pr-line" style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--line)">' +
            '<bdi dir="ltr">' + esc(r[0]) + "</bdi><b>" + esc(r[1]) + '</b><span class="pr-sub">' + esc(r[2]) + "</span></div>";
        }).join("") + "</div>" +
        '<div style="margin-top:12px">' + u.grammar.examples.map(function (e) {
          return '<div class="pr-line" style="margin:8px 0"><div class="pr-en" dir="ltr">' + esc(e[0]) + "</div>" +
            '<div class="pr-ar">' + esc(e[1]) + "</div>" +
            '<button class="btn btn-ghost btn-sm" type="button" data-l1-say="' + esc(e[0]) + '">اسمع</button></div>';
        }).join("") + "</div></div>";

      /* listening */
      html += '<h2 class="section-title">استماع</h2>';
      u.listen.forEach(function (l, i) {
        html += '<div class="card" style="margin-bottom:10px">' +
          '<button class="btn btn-gold btn-sm" type="button" data-l1-say="' + esc(l.say) + '">اسمع الجملة</button>' +
          '<div class="pr-sub" style="margin-top:8px">' + esc(l.q) + "</div>" +
          '<div class="pr-btns" style="flex-wrap:wrap;margin-top:8px">' +
          l.opts.map(function (o, k) { return '<button class="pr-back" type="button" data-l1-l="' + i + ":" + k + '">' + esc(o) + "</button>"; }).join("") +
          '</div><div class="pr-sub" data-l1-lfb="' + i + '" style="margin-top:8px"></div></div>';
      });

      /* reading */
      html += '<h2 class="section-title">قراءة</h2><div class="card">' +
        '<div class="pr-name">' + esc(u.read.title) + "</div>" +
        '<div class="pr-en" dir="ltr" style="text-align:left;line-height:1.8;margin-top:8px">' + esc(u.read.text) + "</div>" +
        '<div class="pr-ar" style="margin-top:10px">' + esc(u.read.ar) + "</div></div>";
      u.read.q.forEach(function (q, i) {
        html += '<div class="card" style="margin-top:10px"><div class="pr-sub">' + esc(q.q) + "</div>" +
          '<div class="pr-btns" style="flex-wrap:wrap;margin-top:8px">' +
          q.opts.map(function (o, k) { return '<button class="pr-back" type="button" data-l1-r="' + i + ":" + k + '">' + esc(o) + "</button>"; }).join("") +
          '</div><div class="pr-sub" data-l1-rfb="' + i + '" style="margin-top:8px"></div></div>';
      });

      /* exercises */
      html += '<h2 class="section-title">تمارين</h2><div class="card">' +
        u.exercises.map(function (q, i) {
          return '<div style="padding:10px 0;border-bottom:1px solid var(--line)">' +
            '<div class="pr-sub" style="margin-bottom:8px">' + (i + 1) + ". " + esc(q.q) + "</div>" +
            '<div class="pr-btns" style="flex-wrap:wrap">' +
            q.opts.map(function (o, k) { return '<button class="pr-back" type="button" data-l1-ex="' + i + ":" + k + '">' + esc(o) + "</button>"; }).join("") +
            '</div><div class="pr-sub" data-l1-exfb="' + i + '" style="margin-top:8px;min-height:18px"></div></div>';
        }).join("") + "</div>";

      /* speaking */
      html += '<h2 class="section-title">مهمة الكلام</h2><div class="card">' +
        '<div class="pr-sub" style="line-height:1.8">' + esc(u.speak.task) + "</div>" +
        '<div style="margin-top:10px">' + u.speak.checklist.map(function (c, i) {
          return '<label style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" data-l1-chk="' + i + '"><span class="pr-sub">' + esc(c) + "</span></label>";
        }).join("") + "</div></div>" +
        '<button class="btn btn-gold btn-block" type="button" data-l1-done="1" style="margin-top:14px">خلصت الوحدة</button>' +
        '<div class="pr-sub" data-l1-donefb="1" style="margin-top:10px;min-height:20px"></div>';

      el.innerHTML = html;
      show(el);

      el.querySelectorAll("[data-l1-say]").forEach(function (b) { b.addEventListener("click", function () { say(b.getAttribute("data-l1-say")); }); });

      el.querySelectorAll("[data-l1-l]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-l1-l").split(":"), i = +parts[0], k = +parts[1];
          var fb = el.querySelector('[data-l1-lfb="' + i + '"]');
          var ok = k === u.listen[i].ans;
          if (fb) fb.innerHTML = (ok ? "✅ صح. " : "❌ لأ. ") + esc(u.listen[i].ar);
        });
      });
      el.querySelectorAll("[data-l1-r]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-l1-r").split(":"), i = +parts[0], k = +parts[1];
          var q = u.read.q[i], fb = el.querySelector('[data-l1-rfb="' + i + '"]');
          var ok = k === q.ans;
          if (fb) fb.innerHTML = (ok ? "✅ صح. " : "❌ لأ. ") + esc(q.why || "");
        });
      });
      el.querySelectorAll("[data-l1-ex]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-l1-ex").split(":"), i = +parts[0], k = +parts[1];
          var q = u.exercises[i], fb = el.querySelector('[data-l1-exfb="' + i + '"]');
          var ok = k === q.ans;
          ANSW[i] = ok;
          if (fb) fb.innerHTML = (ok ? "✅ صح. " : "❌ لأ. ") + esc(q.why || "");
        });
      });
      var back = el.querySelector("[data-l1-back]");
      if (back) back.addEventListener("click", function () { list(); });
      var done = el.querySelector("[data-l1-done]");
      if (done) done.addEventListener("click", function () {
        var total = u.exercises.length, right = 0;
        for (var k in ANSW) if (ANSW[k]) right++;
        var answered = Object.keys(ANSW).length;
        var p = prog();
        p[u.id] = { done: answered >= total, score: right, at: Date.now() };
        saveProg(p);
        var fb = el.querySelector('[data-l1-donefb="1"]');
        if (fb) fb.innerHTML = answered < total
          ? "جاوبت " + answered + " من " + total + " تمرين. كمّل الباقي وبعدين اضغط تاني."
          : "تم ✅ جبت " + right + " من " + total + ". " + (right === total ? "ممتاز، الوحدة كاملة." : "راجع التمارين اللي غلطت فيها.");
        if (answered >= total) setTimeout(function () { list(); }, 1200);
      });
    });
  }
  function open() { return list(); }
  window.QulhaLevel1 = { open: open, load: load };
})();
