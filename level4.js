/* Qulha — المستوى الرابع (B2): ٢٠ درس بمستوى B2، كل درس لوحده.
   Data: level1.json (lazy, cached by the SW). */
(function () {
  var DATA = null, LOADING = null, SRC = "level4.json?v=" + (window.__QV || "107"), KEY = "qulha.b2";
  function shufIdx(n) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(i);
    for (var j = a.length - 1; j > 0; j--) { var t = Math.floor(Math.random() * (j + 1)), x = a[j]; a[j] = a[t]; a[t] = x; }
    return a;
  }
  var CUR = null, ANSW = {};
  var ICOLOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/></svg>';
  var ICOV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="12" height="12" rx="2.5"/><path d="M15 10.5l6-3v9l-6-3z"/></svg>';
  var ICOH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0116 0v2"/><path d="M4 14h2.5v5H5a1 1 0 01-1-1z"/><path d="M20 14h-2.5v5H19a1 1 0 001-1z"/></svg>';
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
  /* الخطوة بتتحسب خلصت لما نسبة النجاح توصل 70% */
  function passedStep(e) { if (!e || !e.done) return false; if (!e.of) return true; return ((e.score || 0) / e.of) >= 0.7; }
  function say(t) {
    try { if (typeof speak === "function") { speak(t, 0.85); return; } } catch (e) {}
    try { var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = 0.85; speechSynthesis.speak(u); } catch (e) {}
  }
  var AUD = null;
  function play(file, text) {
    if (file) {
      try {
        if (!AUD) AUD = new Audio();
        AUD.onerror = function () { AUD = null; say(text); };
        AUD.src = file;
        var p = AUD.play();
        if (p && p.catch) p.catch(function () { say(text); });
        return;
      } catch (e) {}
    }
    say(text);
  }
  function view() {
    var el = document.getElementById("view-level4");
    if (!el) {
      el = document.createElement("section");
      el.id = "view-level4"; el.className = "view hidden";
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
  function unitById(D, id) { for (var i = 0; i < D.units.length; i++) if (D.units[i].id === id) return D.units[i]; return null; }
  function reviewById(D, id) { for (var i = 0; i < D.reviews.length; i++) if (D.reviews[i].id === id) return D.reviews[i]; return null; }
  function stageDone(D, st, p) {
    for (var i = 0; i < st.items.length; i++) {
      var it = st.items[i];
      if (!(p[it.id] && p[it.id].done)) return false;
    }
    return true;
  }
  function stageCount(D, st, p) {
    var done = 0;
    st.items.forEach(function (it) { if (p[it.id] && p[it.id].done) done++; });
    return { done: done, total: st.items.length };
  }

  /* ---------- level screen: one step per lesson and per review ---------- */
  function stepList(D) {
    var out = [];
    D.stages.forEach(function (st) { st.items.forEach(function (it) { out.push(it); }); });
    return out;
  }
  /* الخطوة مقفولة لحد ما اللي قبلها يعدّي اختباره (70%) */
  function lockOf(D, id) {
    if (window.__OPEN_ALL) return { locked: false, title: "" };
    var steps = stepList(D), p = prog(), prevLessonOpen = false, blocker = "";
    for (var i = 0; i < steps.length; i++) {
      var it = steps[i];
      if (it.id === id) {
        var tu = unitById(D, id), isFree = !!(tu && tu.free);
        return { locked: isFree ? false : prevLessonOpen, title: blocker };
      }
      var done = passedStep(p[it.id]);
      if (!done) {
        var fu = unitById(D, it.id);
        if (fu && fu.free) continue; /* الاختبار النهائي مفتوح دايمًا ومش بيقفل اللي بعده */
        prevLessonOpen = true;
        var rv = fu ? null : reviewById(D, it.id);
        blocker = fu ? fu.title : (rv ? rv.title : "");
      }
    }
    return { locked: false, title: "" };
  }
  function list() {
    return load().then(function (D) {
      var p = prog(), el = view();
      var steps = stepList(D);
      var doneCount = 0, nextTitle = "", nextId = "", nextKind = "unit", prevLessonOpen = false, chips = [];
      steps.forEach(function (it, i) {
        var done = passedStep(p[it.id]);
        if (done) doneCount++;
        var fu0 = it.type === "lesson" ? unitById(D, it.id) : null;
        var freeStep = !!(fu0 && fu0.free);
        var locked = window.__OPEN_ALL ? false : (prevLessonOpen && !freeStep);
        if (!done && !freeStep) prevLessonOpen = true;
        var title = "", kind = "unit", glyph = "", soon = false;
        if (it.type === "lesson") {
          var u = unitById(D, it.id);
          if (!u) { soon = true; title = it.t || ""; glyph = ICOH; }
          else { title = u.title; glyph = u.video ? ICOV : ICOH; }
        } else {
          var r = reviewById(D, it.id);
          if (!r) { soon = true; kind = "rev"; title = it.t || ""; glyph = ICOH; }
          else { kind = "rev"; title = r.title; glyph = ICOH; }
        }
        if (soon) { locked = true; }
        var isNext = (!done && !locked && !nextTitle);
        if (isNext) { nextTitle = title; nextId = it.id; nextKind = kind; }
        var cls = done ? "done" : (locked ? "locked" : "open");
        var state = done ? "\u2713" : (locked ? ICOLOCK : "");
        var advCls = done ? "done" : (isNext ? "next" : "faded");
        chips.push('<div class="adv-st ' + advCls + " " + (i % 2 ? "even" : "odd") + '">' +
          '<button class="adv-node" type="button" ' + (soon ? 'data-l1-soon="' + esc(it.id) + '"' : 'data-l1-' + (kind === "rev" ? "rev" : "unit") + '="' + esc(it.id) + '"') + ' aria-label="' + esc(title || "") + '">' +
          (done ? "\u2713" : (i + 1)) +
          (state && !done ? '<span class="st">' + state + "</span>" : "") + "</button>" +
          '<button class="adv-lab" type="button" ' + (soon ? 'data-l1-soon="' + esc(it.id) + '"' : 'data-l1-' + (kind === "rev" ? "rev" : "unit") + '="' + esc(it.id) + '"') + '>' +
          (isNext ? '<span class="adv-next-tag">' + esc("محطتك الجاية") + "</span>" : "") +
          "<b>" + esc(title || "") + "</b>" +
          "<small>" + glyph + esc(kind === "rev" ? "مراجعة" : "حلقة") + " " + (i + 1) + "</small></button></div>");
      });
      var html = top(D.level.title, 'data-l1-back="lessons"') +
        '<div class="pr-sub" style="margin-bottom:10px">' + esc(D.level.sub) + " · " + doneCount + " من " + steps.length + "</div>" +
        (D.level.canDo ? '<div class="card" style="margin-bottom:12px"><div class="series-title">هتتدرّب على إيه؟</div><div class="pr-sub" style="margin-top:6px;line-height:1.9">' + esc(D.level.canDo) + "</div></div>" : "") +
        (nextTitle ? '<button class="adv-continue" type="button" data-l1-' + (nextKind === "rev" ? "rev" : "unit") + '="' + esc(nextId) + '">' +
          esc(doneCount ? "كمّل من حيث وقفت" : "ابدأ المغامرة") + "<small>" + esc("محطتك الجاية: " + nextTitle) + "</small></button>" : "") +
        '<div class="adv-map">' + chips.join("") + "</div>" +
        '<div class="adv-legend"><span><i class="lg-done"></i>' + esc("خلصت") + '</span>' +
          '<span><i class="lg-next"></i>' + esc("محطتك الجاية") + '</span>' +
          '<span><i class="lg-faded"></i>' + esc("اللي بعدها") + "</span></div>" +
        (nextTitle ? "" : '<div class="l1-next">' + esc("خلصت كل خطوات المستوى ده.") + "</div>");
      el.className = "view adv-wrap adv-l4";
      el.innerHTML = html;
      show(el);
      el.querySelectorAll("[data-l1-unit]").forEach(function (b) {
        b.addEventListener("click", function () { ANSW = {}; unit(b.getAttribute("data-l1-unit")); });
      });
      el.querySelectorAll("[data-l1-rev]").forEach(function (b) {
        b.addEventListener("click", function () { ANSW = {}; review(b.getAttribute("data-l1-rev")); });
      });
      el.querySelectorAll("[data-l1-soon]").forEach(function (b) {
        b.addEventListener("click", function () { try { toast("الخطوة دي لسه بتتسجل. أول ما تنزل هتلاقيها هنا."); } catch (e) {} });
      });
      var back = el.querySelector("[data-l1-back]");
      if (back) back.addEventListener("click", function () { try { showTab("lessons"); } catch (e) {} });
    });
  }

  /* ---------- one stage ---------- */
  function stage(id) {
    return load().then(function (D) {
      var p = prog(), el = view();
      var st = null, idx = -1;
      D.stages.forEach(function (s, i) { if (s.id === id) { st = s; idx = i; } });
      if (!st) return list();
      var prev = idx > 0 ? D.stages[idx - 1] : null;
      var locked = window.__OPEN_ALL ? false : (prev && !stageDone(D, prev, p));
      var html = top(D.level.title + " · " + st.title, 'data-l1-back="list"') +
        "<h2 class=\"section-title\">" + esc(st.title) + " · " + esc(st.sub) + "</h2>";
      if (locked) {
        html += '<div class="hintline" style="margin-bottom:12px">المرحلة دي بعد «' + esc(prev.title) + '». الحلقات هنا بتفتح واحدة ورا التانية: كل حلقة تفتح بعد ما تعدّي اختبار اللي قبلها.</div>';
      }
      st.items.forEach(function (it, i) {
        var done = passedStep(p[it.id]);
        if (it.type === "lesson") {
          var u = unitById(D, it.id);
          if (!u) return;
          html += '<div class="card series-tile" data-l1-unit="' + esc(u.id) + '" style="margin-bottom:12px">' +
            '<div class="series-head"><div class="series-icon">' + (done ? "✅" : (u.video ? "🎬" : u.n)) + "</div>" +
            '<div style="flex:1;min-width:0"><div class="series-title">' + esc(u.title) + "</div>" +
            '<div class="series-sub">' + esc(u.goal) + "</div></div>" +
            '<div class="tile-arrow">‹</div></div>' +
            (done ? '<div class="series-prog"><div class="bar"><i style="width:100%"></i></div><div class="bar-label"><span>خلصت الحلقة · اختبارها ' + (p[u.id].score || 0) + ' من ' + (p[u.id].of || (u.quiz || []).length) + '</span><span>100%</span></div></div>' : "") +
            "</div>";
        } else {
          var r = reviewById(D, it.id);
          if (!r) return;
          html += '<div class="card series-tile" data-l1-rev="' + esc(r.id) + '" style="margin-bottom:12px">' +
            '<div class="series-head"><div class="series-icon">' + (done ? "✅" : "🎧") + "</div>" +
            '<div style="flex:1;min-width:0"><div class="series-title">' + esc(r.title) + "</div>" +
            '<div class="series-sub">' + esc(r.sub) + " · " + r.phrases.length + " جمل و" + r.q.length + " أسئلة</div></div>" +
            '<div class="tile-arrow">‹</div></div></div>';
        }
      });
      el.innerHTML = html;
      show(el);
      el.querySelectorAll("[data-l1-unit]").forEach(function (b) {
        b.addEventListener("click", function () { ANSW = {}; unit(b.getAttribute("data-l1-unit")); });
      });
      el.querySelectorAll("[data-l1-rev]").forEach(function (b) {
        b.addEventListener("click", function () { ANSW = {}; review(b.getAttribute("data-l1-rev")); });
      });
      var back = el.querySelector("[data-l1-back]");
      if (back) back.addEventListener("click", function () { list(); });
    });
  }

  /* ---------- one lesson ---------- */
  function unit(id) {
    return load().then(function (D) {
      var u = unitById(D, id);
      if (!u) return list();
      var lk = lockOf(D, id);
      if (lk.locked) {
        try { toast("الحلقة دي مقفولة. عدّي اختبار «" + lk.title + "» الأول عشان تفتح."); } catch (e) {}
        return list();
      }
      CUR = u;
      var el = view();
      el.removeAttribute("data-qz-checked");
      var blocks = Array.isArray(u.grammar) ? u.grammar : (u.grammar ? [u.grammar] : []);
      var html = top(D.level.title + " · " + u.title, 'data-l1-back="stage"') +
        "<h2 class=\"section-title\">" + esc(u.title) + "</h2>" +
        (u.titleEn ? '<div class="pr-sub" dir="ltr" style="text-align:left;margin:-4px 0 8px;opacity:.85">' + esc(u.titleEn) + "</div>" : "") +
        '<div class="pr-sub pr-goal" style="margin-bottom:12px;font-size:15px;line-height:1.95;font-weight:600;color:var(--ink);opacity:1">' + esc(u.goal) + "</div>";

      if (u.video) {
        html += '<div class="card" style="padding:0;overflow:hidden;margin-bottom:10px">' +
          '<video controls controlsList="nodownload" playsinline preload="metadata"' + (u.poster ? ' poster="' + esc(u.poster) + '"' : "") + ' src="' + esc(u.video) + (u.video.indexOf("?") < 0 ? "?v=" + (window.__QV || "107") : "") + '" style="display:block;width:100%;height:auto;max-width:100%;background:#000"></video>' +
          "</div>" +
          (u.videoNote ? '<div class="hintline" style="margin-bottom:14px;line-height:1.8">' + esc(u.videoNote) + "</div>" : "");
      }

      if (u.vocab && u.vocab.length) {
        html += '<h2 class="section-title">كلمات جديدة</h2>';
        u.vocab.forEach(function (v) {
          html += '<div class="card ph-item" style="margin-bottom:10px">' +
            '<div class="ph-head"><span class="word-latin" dir="ltr">' + esc(v[0]) + "</span>" +
            '<button class="btn btn-gold btn-sm" type="button" data-l1-say="' + esc(v[0]) + '">اسمع</button></div>' +
            '<div class="word-ar">' + esc(v[1]) + "</div>" +
            '<div class="word-ex" dir="ltr" style="text-align:left">' + esc(v[2]) + "</div>" +
            '<div class="word-ex-ar">' + esc(v[3]) + "</div></div>";
        });
        html += '<div class="hintline" data-l1-deck="1" style="margin-top:6px"></div>';
      }

      blocks.forEach(function (g) {
        html += '<h2 class="section-title">' + esc(g.title) + "</h2>" +
          '<div class="card">' + g.body.map(function (b) { return '<div class="pr-sub" style="margin:6px 0;line-height:1.8">' + esc(b) + "</div>"; }).join("") +
          '<div style="margin-top:10px">' + g.table.map(function (r) {
            return '<div class="pr-line" style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--line)">' +
              '<bdi dir="ltr">' + esc(r[0]) + "</bdi><b>" + esc(r[1]) + '</b><span class="pr-sub">' + esc(r[2]) + "</span></div>";
          }).join("") + "</div>" +
          '<div style="margin-top:12px">' + g.examples.map(function (e) {
            return '<div class="pr-line" style="margin:8px 0"><div class="pr-en" dir="ltr">' + esc(e[0]) + "</div>" +
              '<div class="pr-ar">' + esc(e[1]) + "</div>" +
              '<button class="btn btn-ghost btn-sm" type="button" data-l1-say="' + esc(e[0]) + '">اسمع</button></div>';
          }).join("") + "</div></div>";
      });

      if (u.listen) {
        html += '<h2 class="section-title">تدريب سمعي</h2>';
        u.listen.forEach(function (l, i) {
          html += '<div class="card" style="margin-bottom:10px">' +
            '<button class="btn btn-gold btn-sm" type="button" data-l1-say="' + esc(l.say) + '">اسمع الجملة</button>' +
            '<div class="pr-sub" style="margin-top:8px">' + esc(l.q) + "</div>" +
            '<div class="pr-btns" style="flex-wrap:wrap;margin-top:8px">' +
            l.opts.map(function (o, k) { return '<button class="pr-back iso" dir="auto" type="button" data-l1-l="' + i + ":" + k + '">' + esc(o) + "</button>"; }).join("") +
            '</div><div class="pr-sub" data-l1-lfb="' + i + '" style="margin-top:8px"></div></div>';
        });
      }

      if (u.practice) {
        html += '<h2 class="section-title">جمل للممارسة الفورية</h2>' +
          '<div class="pr-sub" style="margin-bottom:10px;line-height:1.8">اسمع الجملة، وبعدين قولها بصوت عالي باسمك ومعلوماتك.</div>';
        u.practice.forEach(function (sn) {
          html += '<div class="card" style="margin-bottom:10px">' +
            '<div class="pr-en" dir="ltr" style="text-align:left">' + esc(sn[0]) + "</div>" +
            '<div class="pr-ar" style="margin-top:6px">' + esc(sn[1]) + "</div>" +
            '<button class="btn btn-gold btn-sm" type="button" style="margin-top:8px" data-l1-say="' + esc(sn[0]) + '">اسمع</button></div>';
        });
      }

      if (u.read) {
        html += '<h2 class="section-title">قراءة</h2><div class="card">' +
          '<div class="pr-name">' + esc(u.read.title) + "</div>" +
          '<div class="pr-en" dir="ltr" style="text-align:left;line-height:1.8;margin-top:8px">' + esc(u.read.text) + "</div>" +
          '<div class="pr-ar" style="margin-top:10px">' + esc(u.read.ar) + "</div></div>";
        u.read.q.forEach(function (q, i) {
          html += '<div class="card" style="margin-top:10px"><div class="pr-sub">' + esc(q.q) + "</div>" +
            '<div class="pr-btns" style="flex-wrap:wrap;margin-top:8px">' +
            q.opts.map(function (o, k) { return '<button class="pr-back iso" dir="auto" type="button" data-l1-r="' + i + ":" + k + '">' + esc(o) + "</button>"; }).join("") +
            '</div><div class="pr-sub" data-l1-rfb="' + i + '" style="margin-top:8px"></div></div>';
        });
      }

      if (u.exercises) {
        html += '<h2 class="section-title">تمرين</h2><div class="card">' +
          u.exercises.map(function (q, i) {
            return '<div style="padding:10px 0;border-bottom:1px solid var(--line)">' +
              '<div class="pr-sub" style="margin-bottom:8px">' + (i + 1) + ". " + esc(q.q) + "</div>" +
              '<div class="pr-btns" style="flex-wrap:wrap">' +
              q.opts.map(function (o, k) { return '<button class="pr-back iso" dir="auto" type="button" data-l1-ex="' + i + ":" + k + '">' + esc(o) + "</button>"; }).join("") +
              '</div><div class="pr-sub" data-l1-exfb="' + i + '" style="margin-top:8px;min-height:18px"></div></div>';
          }).join("") + "</div>";
      }

      if (u.speak) {
        html += '<h2 class="section-title">مهمة الكلام</h2><div class="card">' +
          '<div class="pr-sub" style="line-height:1.8">' + esc(u.speak.task) + "</div>" +
          '<div style="margin-top:10px">' + u.speak.checklist.map(function (c, i) {
            return '<label style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" data-l1-chk="' + i + '"><span class="pr-sub">' + esc(c) + "</span></label>";
          }).join("") + "</div></div>";
      }

      if (!u.video && !(u.quiz || []).length) {
        html += '<div class="card" style="padding:18px;text-align:center"><div style="font-size:30px;line-height:1">🎬</div>' +
          '<h4 style="margin:8px 0 6px;font-size:16px">الحلقة دي لسه بتتسجل</h4>' +
          '<p class="pr-sub" style="line-height:1.9">أول ما الحلقة تنزل هتلاقي هنا الفيديو والكلمات والاختبار.</p></div>';
      }

      if ((u.quiz || []).length) {
      html += '<h2 class="section-title">اختبار الحلقة</h2>' +
        '<div class="pr-sub" style="margin-bottom:10px;line-height:1.8">ده اختبار الحلقة: ' + ((u.quiz || []).length) + ' أسئلة على اللي اتعلمته فيها. مش هيبان صح ولا غلط غير لما تصحّح، والتصحيح هو اللي بيسجل إنك خلصت الحلقة.</div>' +
        '<div class="card">' +
        shufIdx((u.quiz || []).length).map(function (i, pos) { var q = u.quiz[i];
          return '<div style="padding:10px 0;border-bottom:1px solid var(--line)">' +
            '<div class="pr-sub" style="margin-bottom:8px">' + (pos + 1) + ". " + esc(q.q) + "</div>" +
            '<div class="pr-btns" style="flex-wrap:wrap">' +
            shufIdx(q.opts.length).map(function (k) { return '<button class="pr-back iso" dir="auto" type="button" data-l1-qz="' + i + ":" + k + '">' + esc(q.opts[k]) + "</button>"; }).join("") +
            '</div><div class="pr-sub" data-l1-qzfb2="' + i + '" style="margin-top:8px;min-height:18px"></div></div>';
        }).join("") + "</div>" +
        '<button class="btn btn-gold btn-block" type="button" data-l1-qzcheck="1" style="margin-top:14px">صحّح الاختبار</button>' +
        '<div class="pr-sub" data-l1-qzfb="1" style="margin-top:10px;min-height:20px"></div>' +
        '<button class="btn btn-ghost btn-block" type="button" data-l1-backstage="1" style="margin-top:10px;display:none">ارجع للخطوات</button>';
      }

      el.innerHTML = html;
      show(el);
      try { if (window.qulhaLessonTasks) window.qulhaLessonTasks(u, el); } catch (e) {}

      /* new lesson words go into the spaced-review deck (no duplicates) */
      if (u.vocab && u.vocab.length) {
        var added = 0;
        try { if (window.qulhaAddDeckWords) added = window.qulhaAddDeckWords(u.vocab); } catch (e) {}
        var deckNote = el.querySelector("[data-l1-deck]");
        if (deckNote) deckNote.innerHTML = added > 0
          ? "اتضافت " + added + " كلمة من الحلقة دي لمراجعة الكلمات، وهتلاقيها في المراجعة المتباعدة."
          : "كلمات الحلقة دي موجودة في مراجعة الكلمات بالفعل.";
      }

      el.querySelectorAll("[data-l1-say]").forEach(function (b) { b.addEventListener("click", function () { say(b.getAttribute("data-l1-say")); }); });

      el.querySelectorAll("[data-l1-l]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-l1-l").split(":"), i = +parts[0], k = +parts[1];
          var fb = el.querySelector('[data-l1-lfb="' + i + '"]');
          var ok = k === u.listen[i].ans; try{window.__qulhaSfx&&window.__qulhaSfx(ok?"ok":"bad");}catch(e){}
          if (fb) fb.innerHTML = (ok ? "✅ صح. " : "❌ لأ. ") + esc(u.listen[i].ar);
        });
      });
      el.querySelectorAll("[data-l1-r]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-l1-r").split(":"), i = +parts[0], k = +parts[1];
          var q = u.read.q[i], fb = el.querySelector('[data-l1-rfb="' + i + '"]');
          var ok = k === q.ans; try{window.__qulhaSfx&&window.__qulhaSfx(ok?"ok":"bad");}catch(e){}
          if (fb) fb.innerHTML = (ok ? "✅ صح. " : "❌ لأ. ") + esc(q.why || "");
        });
      });
      el.querySelectorAll("[data-l1-ex]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-l1-ex").split(":"), i = +parts[0], k = +parts[1];
          var q = u.exercises[i], fb = el.querySelector('[data-l1-exfb="' + i + '"]');
          var ok = k === q.ans; try{window.__qulhaSfx&&window.__qulhaSfx(ok?"ok":"bad");}catch(e){}
          ANSW[i] = ok;
          if (fb) fb.innerHTML = (ok ? "✅ صح. " : "❌ لأ. ") + esc(q.why || "");
        });
      });
      var back = el.querySelector("[data-l1-back]");
      if (back) back.addEventListener("click", function () { backToStage(u.id); });

      /* lesson quiz */
      var QZ = {};
      el.querySelectorAll("[data-l1-qz]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-l1-qz").split(":"), i = +parts[0], k = +parts[1];
          if (el.getAttribute("data-qz-checked")) return;
          QZ[i] = k;
          el.querySelectorAll('[data-l1-qz^="' + i + ':"]').forEach(function (x) { x.style.borderColor = ""; x.style.opacity = ".7"; });
          b.style.borderColor = "var(--gold)"; b.style.opacity = "1";
        });
      });
      var qzCheck = el.querySelector("[data-l1-qzcheck]");
      if (qzCheck) qzCheck.addEventListener("click", function () {
        var qs = u.quiz || [], total = qs.length, right = 0, missing = 0;
        for (var i = 0; i < total; i++) {
          if (QZ[i] === undefined) { missing++; continue; }
          var ok = QZ[i] === qs[i].ans;
          if (ok) right++;
          var fb2 = el.querySelector('[data-l1-qzfb2="' + i + '"]');
          if (fb2) fb2.innerHTML = (ok ? "✅ صح. " : "❌ الصح: " + '<bdi class="iso" dir="ltr">' + esc(qs[i].opts[qs[i].ans]) + "</bdi>. ") + esc(qs[i].why || "");
        }
        var fb = el.querySelector('[data-l1-qzfb]');
        if (missing) {
          if (fb) fb.innerHTML = "فاضل " + missing + " سؤال من غير إجابة. جاوبهم كلهم وبعدين صحّح.";
          return;
        }
        if (!total) { if (fb) fb.innerHTML = "اختبار الحلقة دي هيظهر أول ما الحلقة تنزل."; return; }
        try{window.__qulhaSfx&&window.__qulhaSfx(right>=Math.ceil(total*0.7)?"ok":"bad");}catch(e){} el.setAttribute("data-qz-checked", "1");
        if (qzCheck) { qzCheck.disabled = true; qzCheck.style.opacity = ".5"; }
        var p = prog();
        p[u.id] = { done: true, score: right, of: total, quiz: true, at: Date.now() };
        saveProg(p);
        try { if (window.qulhaAwardStep) window.qulhaAwardStep(u.id, right, total); } catch (e) {}
        var topicMsg = "";
        var topics = {};
        qs.forEach(function (q, i) { if (!q.topic) return; topics[q.topic] = topics[q.topic] || { r: 0, n: 0 }; topics[q.topic].n++; if (QZ[i] === q.ans) topics[q.topic].r++; });
        var weak = Object.keys(topics).filter(function (k) { return topics[k].r < topics[k].n; });
        if (weak.length) topicMsg = "<br>راجع المواضيع دي: " + weak.map(function (k) { return esc(k) + " (" + topics[k].r + "/" + topics[k].n + ")"; }).join(" · ");
        var passMsg = total >= 30 ? ((right / total) >= 0.7 ? "نجحت في الاختبار الشامل (النجاح من ٧٠٪). " : "لسه ما نجحتش، النجاح من ٧٠٪. راجع المواضيع اللي تحت وحاول تاني، الأسئلة هتترتب بشكل مختلف. ") : "";
        if (fb) fb.innerHTML = "تم ✅ جبت " + right + " من " + total + " في الاختبار. " + passMsg + (right === total ? "ممتاز، الحلقة كاملة." : (right >= Math.ceil(total / 2) ? "كويس، راجع اللي غلطت فيه وبعدين كمّل." : "راجع الحلقة تاني، وبعدين ارجع للاختبار.")) + topicMsg;
        var bs = el.querySelector("[data-l1-backstage]");
        if (bs) bs.style.display = "block";
      });
      var bsBtn = el.querySelector("[data-l1-backstage]");
      if (bsBtn) bsBtn.addEventListener("click", function () { backToStage(u.id); });
    });
  }

  function backToStage(id) { return list(); }

  /* ---------- one audio review ---------- */
  function review(id) {
    return load().then(function (D) {
      var r = reviewById(D, id);
      if (!r) return list();
      var lk2 = lockOf(D, id);
      if (lk2.locked) {
        try { toast("المراجعة دي مقفولة. عدّي اختبار «" + lk2.title + "» الأول عشان تفتح."); } catch (e) {}
        return list();
      }
      var el = view(), answers = {};
      var html = top(D.level.title + " · " + r.title, 'data-l1-back="stage"') +
        "<h2 class=\"section-title\">" + esc(r.title) + " · " + esc(r.sub) + "</h2>" +
        '<div class="pr-sub" style="margin-bottom:12px;line-height:1.9">' + esc(r.intro) + "</div>";
      if (r.video) {
        html += '<div class="card" style="padding:0;overflow:hidden;margin-bottom:10px">' +
          '<video controls controlsList="nodownload" playsinline preload="metadata"' + (r.poster ? ' poster="' + esc(r.poster) + '"' : "") + ' src="' + esc(r.video) + (r.video.indexOf("?") < 0 ? "?v=" + (window.__QV || "107") : "") + '" style="display:block;width:100%;height:auto;max-width:100%;background:#000"></video>' +
          "</div>" +
          (r.videoNote ? '<div class="hintline" style="margin-bottom:14px;line-height:1.8">' + esc(r.videoNote) + "</div>" : "");
      }
      if (r.vocab) {
        html += '<h2 class="section-title">كلمات المراجعة</h2>';
        r.vocab.forEach(function (v) {
          html += '<div class="card ph-item" style="margin-bottom:10px">' +
            '<div class="ph-head"><span class="word-latin" dir="ltr">' + esc(v[0]) + "</span>" +
            '<button class="btn btn-gold btn-sm" type="button" data-l1-say="' + esc(v[0]) + '">اسمع</button></div>' +
            '<div class="word-ar">' + esc(v[1]) + "</div>" +
            '<div class="word-ex" dir="ltr" style="text-align:left">' + esc(v[2]) + "</div>" +
            '<div class="word-ex-ar">' + esc(v[3]) + "</div></div>";
        });
        html += '<div class="hintline" data-l1-deck="1" style="margin-top:6px"></div>';
      }
      if (r.phrases && r.phrases.length) html += '<h2 class="section-title">الجمل</h2>';
      (r.phrases || []).forEach(function (ph, i) {
        html += '<div class="card" style="margin-bottom:10px">' +
          '<div class="ph-head"><span class="word-latin" dir="ltr">' + (i + 1) + "</span>" +
          '<button class="btn btn-gold btn-sm" type="button" data-l1-clip="' + esc(ph.id) + '">اسمع</button></div>' +
          '<div class="pr-en" dir="ltr" style="text-align:left;margin-top:6px">' + esc(ph.en) + "</div>" +
          '<div class="pr-ar" style="margin-top:6px">' + esc(ph.ar) + "</div>" +
          '<label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" data-l1-rep="' + i + '"><span class="pr-sub">كررتها بصوت عالي</span></label>' +
          "</div>";
      });
      html += '<h2 class="section-title">أسئلة</h2>';
      r.q.forEach(function (q, i) {
        html += '<div class="card" style="margin-bottom:10px">' +
          '<button class="btn btn-ghost btn-sm" type="button" data-l1-clip="' + esc(q.clip) + '">اسمع تاني</button>' +
          '<div class="pr-sub" style="margin-top:8px">' + esc(q.q) + "</div>" +
          '<div class="pr-btns" style="flex-wrap:wrap;margin-top:8px">' +
          q.opts.map(function (o, k) { return '<button class="pr-back iso" dir="auto" type="button" data-l1-rq="' + i + ":" + k + '">' + esc(o) + "</button>"; }).join("") +
          '</div><div class="pr-sub" data-l1-rqfb="' + i + '" style="margin-top:8px;min-height:18px"></div></div>';
      });
      html += '<button class="btn btn-gold btn-block" type="button" data-l1-revdone="1" style="margin-top:14px">خلصت المراجعة</button>' +
        '<div class="pr-sub" data-l1-revfb="1" style="margin-top:10px;min-height:20px"></div>';
      el.innerHTML = html;
      show(el);
      el.querySelectorAll("[data-l1-say]").forEach(function (b) { b.addEventListener("click", function () { say(b.getAttribute("data-l1-say")); }); });
      if (r.vocab && r.vocab.length) {
        var radded = 0;
        try { if (window.qulhaAddDeckWords) radded = window.qulhaAddDeckWords(r.vocab); } catch (e) {}
        var rnote = el.querySelector("[data-l1-deck]");
        if (rnote) rnote.innerHTML = radded > 0
          ? "اتضافت " + radded + " كلمة من المراجعة دي لمراجعة الكلمات."
          : "كلمات المراجعة دي موجودة في مراجعة الكلمات بالفعل.";
      }
      var files = {};
      r.phrases.forEach(function (ph) { files[ph.id] = ph; });
      el.querySelectorAll("[data-l1-clip]").forEach(function (b) {
        b.addEventListener("click", function () {
          var cid = b.getAttribute("data-l1-clip"), ph = files[cid];
          if (ph) play(ph.file, ph.en);
          else say("");
        });
      });
      el.querySelectorAll("[data-l1-rq]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = b.getAttribute("data-l1-rq").split(":"), i = +parts[0], k = +parts[1];
          var q = r.q[i], fb = el.querySelector('[data-l1-rqfb="' + i + '"]');
          var ok = k === q.ans; try{window.__qulhaSfx&&window.__qulhaSfx(ok?"ok":"bad");}catch(e){}
          answers[i] = ok;
          if (fb) fb.innerHTML = (ok ? "✅ صح. " : "❌ لأ. ") + esc(q.why || "");
        });
      });
      var back = el.querySelector("[data-l1-back]");
      if (back) back.addEventListener("click", function () { backToStage(r.id); });
      var doneBtn = el.querySelector("[data-l1-revdone]");
      if (doneBtn) doneBtn.addEventListener("click", function () {
        var total = r.q.length, right = 0;
        for (var k in answers) if (answers[k]) right++;
        var answered = Object.keys(answers).length;
        var p = prog();
        p[r.id] = { done: answered >= total, score: right, of: total, at: Date.now() };
        saveProg(p);
        try { if (window.qulhaAwardStep) window.qulhaAwardStep(r.id, right, total); } catch (e) {}
        var fb = el.querySelector('[data-l1-revfb]');
        if (fb) fb.innerHTML = answered < total
          ? "جاوبت " + answered + " من " + total + " سؤال. كمّل الباقي وبعدين اضغط تاني."
          : "تم ✅ " + right + " من " + total + ". " + (right === total ? "المراجعة كاملة." : "اسمع الجمل تاني وراجع.");
        if (answered >= total) setTimeout(function () { backToStage(r.id); }, 1200);
      });
    });
  }

  function errorScreen() {
    var el = view();
    el.innerHTML = '<div class="pr-top"><button class="pr-back iso" dir="auto" type="button" data-l1-back="lessons">‹ رجوع</button><div class="pr-h">المستوى الرابع</div></div>' +
      '<div class="empty-state"><h4>مش قادر أحمل المنهج</h4><p>يمكن النت قطع في النص. اضغط تحديث وجرب تاني.</p></div>' +
      '<button class="btn btn-gold btn-block" type="button" onclick="location.reload()" style="margin-top:12px">حدّث الصفحة</button>';
    show(el);
    var b = el.querySelector("[data-l1-back]");
    if (b) b.addEventListener("click", function () { try { showTab("lessons"); } catch (e) {} });
  }
  function open() { return list().catch(function () { errorScreen(); }); }
  window.QulhaLevel4 = { open: open, load: load, list: list, stage: stage, unit: unit, review: review };
})();

