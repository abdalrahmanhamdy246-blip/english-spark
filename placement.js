/* Qulha — اختبار تحديد المستوى (5 أجزاء). Data: placement.json (lazy, cached by the SW).
   Parts: 1 adaptive grammar/vocab (30) · 2 listening (3 clips) · 3 reading (4 q) ·
   4 vocabulary size estimate (20) · 5 optional speaking + writing. */
(function () {
  var DATA = null, LOADING = null, SRC = "placement.json?v=" + (window.__QV || "75"), KEY = "qulha.placement", WKEY = "qulha.placement.writing";
  var S = null; /* session state */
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
  function top(title, sub) {
    return '<div class="pr-top"><button class="pr-back" type="button" data-pl-back="lessons">‹ رجوع</button><div class="pr-h">' + esc(title) + "</div></div>" +
      (sub ? '<div class="pr-sub" style="margin:-4px 0 10px">' + esc(sub) + "</div>" : "");
  }
  function bar(pct, left, right) {
    return '<div class="bar"><i style="width:' + Math.max(0, Math.min(100, pct)) + '%"></i></div>' +
      '<div class="bar-label" style="margin-top:6px"><span>' + esc(left) + "</span><span>" + esc(right) + "</span></div>";
  }
  function say(t) {
    try { if (typeof speak === "function") { speak(t, 0.9); return; } } catch (e) {}
    try { var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = 0.9; speechSynthesis.speak(u); } catch (e) {}
  }
  function bindBack(el) {
    el.querySelectorAll("[data-pl-back]").forEach(function (b) {
      b.addEventListener("click", function () {
        try { stopRec(); } catch (e) {}
        showTab("lessons");
      });
    });
  }

  /* ---------- session ---------- */
  function reset(D) {
    S = {
      gi: 0, cur: 3, gseen: [], ghist: [], gright: 0,
      li: 0, lright: 0, lans: [],
      read: [], rright: 0,
      vi: 0, vright: 0, vans: [],
      speakBlob: null, speakUrl: null, wrote: "",
      startedAt: Date.now()
    };
    CUR = 0; PICKS = [];
  }

  /* ---------- part 1: adaptive ---------- */
  function pickItem(D) {
    var items = D.grammar.items, best = -1, bd = 99;
    for (var j = 0; j < items.length; j++) {
      if (S.gseen.indexOf(j) > -1) continue;
      var d = Math.abs(items[j].d - S.cur);
      if (d < bd) { bd = d; best = j; }
    }
    return best;
  }
  function grammar() {
    var D = DATA, el = view(), items = D.grammar.items, total = D.grammar.count;
    if (S.gi >= total) return listenStart();
    var j = pickItem(D);
    if (j < 0) return listenStart();
    S.gcur = j;
    var it = items[j];
    var pct = Math.round((S.gi / total) * 100);
    el.innerHTML = top(D.intro.title, "الجزء 1 من 5 · قواعد وكلمات") +
      bar(pct, "سؤال " + (S.gi + 1) + " من " + total, pct + "%") +
      '<div class="card" style="margin-top:14px">' +
        '<div class="pr-en" dir="ltr" style="text-align:left;font-size:19px;line-height:1.7">' + esc(it.q) + "</div>" +
        '<div class="pr-btns" style="flex-direction:column;gap:8px;margin-top:14px">' +
        it.opts.map(function (o, k) {
          return '<button class="pr-back" type="button" dir="ltr" style="text-align:left;width:100%" data-pl-opt="' + k + '">' + esc(o) + "</button>";
        }).join("") + "</div></div>";
    show(el);
    bindBack(el);
    el.querySelectorAll("[data-pl-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = +b.getAttribute("data-pl-opt"), ok = k === it.ans;
        S.gseen.push(j);
        S.ghist.push({ d: it.d, ok: ok });
        if (ok) S.gright++;
        S.gi++;
        S.cur = Math.max(1, Math.min(5, S.cur + (ok ? 1 : -1)));
        grammar();
      });
    });
  }
  function grammarLevel() {
    var by = { 1: [], 2: [], 3: [], 4: [], 5: [] };
    S.ghist.forEach(function (h) { by[h.d].push(h.ok ? 1 : 0); });
    var est = 1;
    for (var lv = 1; lv <= 5; lv++) {
      var v = by[lv];
      if (v.length >= 2 && (v.reduce(function (a, b) { return a + b; }, 0) / v.length) >= 0.5) est = lv;
      else if (v.length >= 2) break;
    }
    return est;
  }
  var LNAME = { 1: "A1", 2: "A2", 3: "B1", 4: "B2", 5: "C1" };

  /* ---------- part 2: listening ---------- */
  function listenStart() {
    var D = DATA, el = view();
    el.innerHTML = top(D.intro.title, "الجزء 2 من 5 · استماع") +
      '<div class="card"><div class="pr-name">3 مقاطع قصيرة</div>' +
      '<div class="pr-sub" style="margin-top:8px;line-height:1.9">كل مقطع بيتسمع <b>مرة واحدة</b>، وفيه <b>تكرار واحد بس</b> لو حبيت. اسمع الأول وبعدين اختار.</div>' +
      '<div class="pr-sub" style="margin-top:8px">' + esc(D.listening.note) + "</div></div>" +
      '<button class="btn btn-gold btn-block" type="button" data-pl-lstart="1" style="margin-top:14px">ابدأ الاستماع</button>';
    show(el);
    bindBack(el);
    el.querySelector('[data-pl-lstart]').addEventListener("click", function () { S.li = 0; listenItem(); });
  }
  function listenItem() {
    var D = DATA, el = view(), clips = D.listening.clips;
    if (S.li >= clips.length) return readStart();
    var c = clips[S.li], plays = 0, audio = null, usingTts = false;
    el.innerHTML = top(D.intro.title, "الجزء 2 من 5 · استماع") +
      bar(Math.round((S.li / clips.length) * 100), "مقطع " + (S.li + 1) + " من " + clips.length, "") +
      '<div class="card" style="margin-top:14px">' +
        '<button class="btn btn-gold btn-block" type="button" data-pl-play="1">اسمع المقطع</button>' +
        '<div class="pr-sub" data-pl-playfb="1" style="margin-top:8px;min-height:18px"></div>' +
        '<div class="pr-sub" style="margin-top:10px">' + esc(c.q) + "</div>" +
        '<div class="pr-btns" style="flex-direction:column;gap:8px;margin-top:10px">' +
        c.opts.map(function (o, k) { return '<button class="pr-back" type="button" style="text-align:right;width:100%" data-pl-lopt="' + k + '">' + esc(o) + "</button>"; }).join("") +
        "</div>" +
        '<div class="pr-sub" data-pl-lfb="1" style="margin-top:10px;min-height:20px"></div>' +
        '<button class="btn btn-ghost btn-block" type="button" data-pl-lnext="1" style="margin-top:10px;display:none">كمّل</button>' +
      "</div>";
    show(el);
    bindBack(el);
    var fb = el.querySelector('[data-pl-playfb]');
    var playBtn = el.querySelector('[data-pl-play]');
    function doPlay() {
      plays++;
      if (plays >= 2) { playBtn.disabled = true; playBtn.style.opacity = ".5"; }
      fb.innerHTML = plays === 1 ? "اتسمع مرة. فيه تكرار واحد بس لو محتاجه." : "ده التكرار الأخير. مفيش تاني.";
      if (audio && audio.error === null && audio.readyState > 0) { try { audio.currentTime = 0; audio.play(); return; } catch (e) {} }
      say(c.text);
    }
    function startAudio() {
      audio = new Audio(c.file || ("audio/" + c.id + ".mp3"));
      audio.preload = "auto";
      audio.onerror = function () { audio = null; usingTts = true; };
      audio.load();
    }
    startAudio();
    playBtn.addEventListener("click", function () { if (plays < 2) doPlay(); });
    var answered = false;
    el.querySelectorAll("[data-pl-lopt]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        var k = +b.getAttribute("data-pl-lopt"), ok = k === c.ans;
        if (ok) S.lright++;
        S.lans.push({ id: c.id, ok: ok });
        var lf = el.querySelector('[data-pl-lfb]');
        lf.innerHTML = (ok ? "✅ صح. " : "❌ لأ. ") + esc(c.why) +
          '<div class="pr-en" dir="ltr" style="text-align:left;margin-top:8px;line-height:1.7">' + esc(c.text) + "</div>" +
          '<div class="pr-ar" style="margin-top:6px">' + esc(c.ar) + "</div>";
        el.querySelector('[data-pl-lnext]').style.display = "block";
        el.querySelectorAll("[data-pl-lopt]").forEach(function (x) { x.disabled = true; x.style.opacity = ".6"; });
      });
    });
    el.querySelector('[data-pl-lnext]').addEventListener("click", function () { S.li++; listenItem(); });
  }

  /* ---------- part 3: reading ---------- */
  function readStart() {
    var D = DATA, el = view(), r = D.reading;
    el.innerHTML = top(D.intro.title, "الجزء 3 من 5 · قراءة") +
      '<div class="card"><div class="pr-name" dir="ltr" style="text-align:left">' + esc(r.title) + "</div>" +
      '<div class="pr-en" dir="ltr" style="text-align:left;line-height:1.9;margin-top:8px">' + esc(r.text) + "</div></div>" +
      r.q.map(function (q, i) {
        return '<div class="card" style="margin-top:10px"><div class="pr-sub">' + (i + 1) + ". " + esc(q.q) + "</div>" +
          '<div class="pr-btns" style="flex-direction:column;gap:8px;margin-top:8px">' +
          q.opts.map(function (o, k) { return '<button class="pr-back" type="button" style="text-align:right;width:100%" data-pl-r="' + i + ":" + k + '">' + esc(o) + "</button>"; }).join("") +
          "</div></div>";
      }).join("") +
      '<button class="btn btn-gold btn-block" type="button" data-pl-rnext="1" style="margin-top:14px">كمّل للجزء اللي بعده</button>';
    show(el);
    bindBack(el);
    el.querySelectorAll("[data-pl-r]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = b.getAttribute("data-pl-r").split(":"), i = +p[0], k = +p[1];
        S.read[i] = k === r.q[i].ans;
        el.querySelectorAll('[data-pl-r^="' + i + ':"]').forEach(function (x) { x.style.opacity = ".6"; });
        b.style.opacity = "1"; b.style.borderColor = "var(--gold)";
      });
    });
    el.querySelector('[data-pl-rnext]').addEventListener("click", function () {
      S.rright = S.read.filter(Boolean).length;
      S.vi = 0; S.vright = 0; S.vans = [];
      vocabItem();
    });
  }

  /* ---------- part 4: vocabulary size ---------- */
  function vocabItem() {
    var D = DATA, el = view(), items = D.vocab.items;
    if (S.vi >= items.length) return optional();
    var it = items[S.vi];
    var pct = Math.round((S.vi / items.length) * 100);
    el.innerHTML = top(D.intro.title, "الجزء 4 من 5 · تقدير الكلمات") +
      bar(pct, "كلمة " + (S.vi + 1) + " من " + items.length, pct + "%") +
      '<div class="pr-sub" style="margin:10px 0">اختار المعنى الصح للكلمة دي:</div>' +
      '<div class="card">' +
        '<div class="pr-en" dir="ltr" style="text-align:center;font-size:26px;font-weight:700;margin:6px 0 14px">' + esc(it.w) + "</div>" +
        '<div class="pr-btns" style="flex-direction:column;gap:8px">' +
        it.opts.map(function (o, k) { return '<button class="pr-back" type="button" style="text-align:right;width:100%" data-pl-v="' + k + '">' + esc(o) + "</button>"; }).join("") +
        "</div></div>" +
      '<div class="hintline" style="margin-top:10px">' + esc(D.vocab.note) + "</div>";
    show(el);
    bindBack(el);
    el.querySelectorAll("[data-pl-v]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = +b.getAttribute("data-pl-v");
        var ok = k === it.ans;
        if (ok) S.vright++;
        S.vans.push({ band: it.band, ok: ok });
        S.vi++;
        vocabItem();
      });
    });
  }
  function vocabEstimate(D) {
    var est = 0, se = 0, rows = [];
    D.vocab.bands.forEach(function (b) {
      var v = S.vans.filter(function (x) { return x.band === b.id; });
      var n = v.length || 1;
      var c = v.filter(function (x) { return x.ok; }).length;
      var p = c / n;
      var size = b.size;
      est += p * size;
      se += Math.sqrt(Math.max(p * (1 - p), 0) / n) * size;
      rows.push({ id: b.id, label: b.label, c: c, n: v.length, size: size });
    });
    var lo = Math.max(0, Math.round((est - se) / 100) * 100);
    var hi = Math.round((est + se) / 100) * 100;
    return { est: Math.round(est / 100) * 100, lo: lo, hi: hi, rows: rows };
  }

  /* ---------- part 5: optional speaking + writing ---------- */
  var rec = null, recChunks = [], recTimer = null, recLeft = 0;
  function stopRec() {
    if (recTimer) { clearInterval(recTimer); recTimer = null; }
    if (rec && rec.state !== "inactive") { try { rec.stop(); } catch (e) {} }
    rec = null;
  }
  function optional() {
    var D = DATA, el = view(), sp = D.speaking, wr = D.writing;
    var saved = "";
    try { saved = localStorage.getItem(WKEY) || ""; } catch (e) {}
    S.wrote = saved;
    el.innerHTML = top(D.intro.title, "الجزء 5 من 5 · اختياري") +
      '<div class="card" style="border:1px solid var(--line)">' +
        '<div class="pr-name">' + esc(sp.title) + "</div>" +
        '<div class="pr-sub" style="margin-top:8px;line-height:1.9">' + esc(sp.prompt) + "</div>" +
        '<div class="pr-btns" style="margin-top:12px;gap:8px;flex-wrap:wrap">' +
          '<button class="btn btn-gold btn-sm" type="button" data-pl-rec="1">ابدأ التسجيل</button>' +
          '<button class="btn btn-ghost btn-sm" type="button" data-pl-recstop="1" style="display:none">وقف التسجيل</button>' +
        "</div>" +
        '<div class="pr-sub" data-pl-recfb="1" style="margin-top:8px;min-height:18px"></div>' +
        '<div data-pl-recout="1" style="margin-top:8px"></div>' +
        '<div class="pr-sub" style="margin-top:10px">' + esc(sp.note) + "</div>" +
      "</div>" +
      '<div class="card" style="margin-top:12px">' +
        '<div class="pr-name">' + esc(wr.title) + "</div>" +
        '<div class="pr-sub" style="margin-top:8px">' + esc(wr.prompt) + "</div>" +
        '<textarea data-pl-write="1" rows="3" dir="ltr" style="width:100%;margin-top:10px;padding:10px;border-radius:12px;border:1px solid var(--line);background:transparent;color:inherit;font-size:15px" placeholder="Two lines in English...">' + esc(saved) + "</textarea>" +
        '<div class="pr-sub" style="margin-top:8px">' + esc(wr.note) + "</div>" +
      "</div>" +
      '<button class="btn btn-gold btn-block" type="button" data-pl-finish="1" style="margin-top:14px">شوف النتيجة</button>' +
      '<button class="btn btn-ghost btn-block" type="button" data-pl-skip="1" style="margin-top:10px">تخطي الجزء الاختياري</button>';
    show(el);
    bindBack(el);
    var fb = el.querySelector('[data-pl-recfb]'), out = el.querySelector('[data-pl-recout]');
    var startBtn = el.querySelector('[data-pl-rec]'), stopBtn = el.querySelector('[data-pl-recstop]');
    var ta = el.querySelector('[data-pl-write]');
    ta.addEventListener("input", function () { S.wrote = ta.value; try { localStorage.setItem(WKEY, ta.value); } catch (e) {} });
    startBtn.addEventListener("click", function () {
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        fb.innerHTML = "المتصفح ده مش بيسجل صوت. تقدر تتخطى الجزء ده.";
        return;
      }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        recChunks = [];
        rec = new MediaRecorder(stream);
        rec.ondataavailable = function (e) { if (e.data && e.data.size) recChunks.push(e.data); };
        rec.onstop = function () {
          try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
          if (!recChunks.length) { fb.innerHTML = "التسجيل فضي، جرب تاني."; return; }
          var blob = new Blob(recChunks, { type: recChunks[0].type || "audio/webm" });
          S.speakBlob = blob;
          if (S.speakUrl) { try { URL.revokeObjectURL(S.speakUrl); } catch (e) {} }
          S.speakUrl = URL.createObjectURL(blob);
          out.innerHTML = '<audio controls src="' + S.speakUrl + '" style="width:100%"></audio>' +
            '<a class="btn btn-ghost btn-sm" style="display:inline-block;margin-top:8px" download="qulha-speaking.webm" href="' + S.speakUrl + '">نزّل التسجيل</a>';
          fb.innerHTML = "تم التسجيل. اسمعه، ولو عايز تعيد اضغط «ابدأ التسجيل» تاني.";
          startBtn.style.display = "inline-block"; stopBtn.style.display = "none";
        };
        rec.start();
        startBtn.style.display = "none"; stopBtn.style.display = "inline-block";
        recLeft = sp.seconds;
        fb.innerHTML = "بسجل… فاضل " + recLeft + " ثانية";
        recTimer = setInterval(function () {
          recLeft--;
          if (recLeft <= 0) { stopRec(); return; }
          fb.innerHTML = "بسجل… فاضل " + recLeft + " ثانية";
        }, 1000);
      }).catch(function () {
        fb.innerHTML = "مش قادر أوصل للمايك. لازم تسمح للمتصفح بالمايك، أو تتخطى الجزء ده.";
      });
    });
    stopBtn.addEventListener("click", function () { stopRec(); });
    el.querySelector('[data-pl-finish]').addEventListener("click", function () { stopRec(); S.wrote = ta.value; result(); });
    el.querySelector('[data-pl-skip]').addEventListener("click", function () { stopRec(); S.wrote = ta.value; result(); });
  }

  /* ---------- result ---------- */
  function result() {
    var D = DATA, el = view();
    var lv = grammarLevel(), key = LNAME[lv], L = D.levels[key] || {};
    var ve = vocabEstimate(D);
    var lTotal = D.listening.clips.length, rTotal = D.reading.q.length;
    var wrote = (S.wrote || "").trim().length > 0;
    saveRes({ level: key, right: S.gright, listening: S.lright + "/" + lTotal, reading: S.rright + "/" + rTotal, vocab: [ve.lo, ve.hi], at: Date.now() });

    var html = top(D.intro.title) +
      '<div class="card" style="text-align:center;border:2px solid var(--gold)">' +
        '<div class="pr-sub">مستوى البداية المقترح</div>' +
        '<div class="pr-name" style="font-size:26px;margin:6px 0">' + esc(L.name || key) + "</div>" +
        '<div class="pr-sub" style="margin-top:4px">من ' + D.grammar.count + " سؤال، جاوبت " + S.gright + " صح</div>" +
      "</div>" +
      '<div class="card" style="margin-top:12px"><div class="pr-sub" style="line-height:1.9">' + esc(L.line || "") + "</div></div>" +

      '<h2 class="section-title" style="margin-top:16px">إيه اللي اتقاس</h2>' +
      '<div class="card">' +
        row("القواعد والكلمات", S.gright + " من " + D.grammar.count, "ده اللي بيحدد مستوى البداية") +
        row("الاستماع", S.lright + " من " + lTotal, "مش داخل في حساب المستوى") +
        row("القراءة", S.rright + " من " + rTotal, "مش داخل في حساب المستوى") +
      "</div>" +

      '<h2 class="section-title" style="margin-top:16px">تقدير حجم كلماتك</h2>' +
      '<div class="card">' +
        '<div class="pr-name">' + vocabPhrase(ve) + "</div>" +
        '<div class="pr-sub" style="margin-top:8px;line-height:1.9">ده تقدير تقريبي، مش رقم دقيق. بيقيس الكلمات اللي بتعرف معناها لما تشوفها، في حدود أول 5,000 كلمة شايعة في الإنجليزي. الكلمات النادرة والكلام اللي بتقوله بنفسك مش داخلين في الحساب.</div>' +
        '<div style="margin-top:10px">' + ve.rows.map(function (r) {
          return '<div class="pr-line" style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--line)"><span class="pr-sub">' + esc(r.label) + "</span><b>" + r.c + " من " + r.n + "</b></div>";
        }).join("") + "</div>" +
      "</div>" +

      '<h2 class="section-title" style="margin-top:16px">الكلام والكتابة</h2>' +
      '<div class="card">' +
        '<div class="pr-sub" style="line-height:1.9">الجزء ده اختياري: ' +
          (S.speakBlob ? "سجلت مقطع صوتي. " : "مسجلتش. ") +
          (wrote ? "وكتبت سطرين." : "ومكتبتش.") +
        "</div>" +
        '<div class="pr-sub" style="margin-top:8px;line-height:1.9">الجزء ده <b>محتاج مراجعة من مدرّس</b>، فمش داخل في حساب المستوى ولا في تقدير الكلمات. لو عايز تتصحح، نزّل التسجيل وابعت الكتابة للمدرّس.</div>' +
        (S.speakUrl ? '<audio controls src="' + S.speakUrl + '" style="width:100%;margin-top:10px"></audio>' : "") +
        (wrote ? '<div class="pr-en" dir="ltr" style="text-align:left;margin-top:10px;white-space:pre-wrap">' + esc(S.wrote) + "</div>" : "") +
      "</div>" +

      '<div class="hintline" style="margin-top:14px;line-height:1.9">ده مش شهادة ولا امتحان رسمي. ده تقدير من إجاباتك عشان تعرف تبدأ منين، وفيه هامش خطأ. لو حاسس إنه أقل منك، ابدأ بالمستوى اللي بعده وجرب.</div>' +
      '<button class="btn btn-gold btn-block" type="button" data-pl-go="1" style="margin-top:14px">ابدأ من المستوى الأول</button>' +
      (key !== "A1" ? '<div class="hintline" style="margin-top:10px">المستوى الأول هو المتاح دلوقتي. المستويات التانية لسه بنبنيها، وهتلاقيها هنا أول ما تخلص.</div>' : "") +
      '<button class="btn btn-ghost btn-block" type="button" data-pl-again="1" style="margin-top:10px">أعد الاختبار</button>';
    el.innerHTML = html;
    show(el);
    bindBack(el);
    el.querySelector('[data-pl-go]').addEventListener("click", function () {
      try { if (typeof window.openLevel1 === "function") { window.openLevel1(); return; } } catch (e) {}
      try { showTab("lessons"); } catch (e) {}
    });
    el.querySelector('[data-pl-again]').addEventListener("click", function () { reset(D); intro(); });
  }
  function row(a, b, c) {
    return '<div class="pr-line" style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)">' +
      '<span><b>' + esc(a) + '</b><div class="pr-sub" style="margin-top:2px">' + esc(c) + "</div></span>" +
      '<b style="white-space:nowrap">' + esc(b) + "</b></div>";
  }
  function vocabPhrase(ve) {
    if (ve.hi < 400) return "أقل من 500 كلمة";
    if (ve.hi >= 5000) return "حوالي 5,000 كلمة أو أكتر";
    if (ve.hi - ve.lo < 400) return "حوالي " + fmt(Math.round((ve.lo + ve.hi) / 200) * 100) + " كلمة";
    return "حوالي " + fmt(ve.lo) + " – " + fmt(ve.hi) + " كلمة";
  }
  function fmt(n) { try { return n.toLocaleString("en-US"); } catch (e) { return String(n); } }

  /* ---------- intro ---------- */
  function intro() {
    return load().then(function (D) {
      var el = view(), s = saved();
      var html = top(D.intro.title) +
        '<div class="pr-sub" style="margin-bottom:14px;line-height:1.9">' + esc(D.intro.sub) + "</div>" +
        '<div class="card">' + D.intro.lines.map(function (l) {
          return '<div class="pr-sub" style="margin:8px 0;line-height:1.9">· ' + esc(l) + "</div>";
        }).join("") + "</div>" +
        (s ? '<div class="card" style="margin-top:12px"><div class="pr-name">آخر نتيجة: ' + esc((D.levels[s.level] || {}).name || s.level) + "</div>" +
          '<div class="pr-sub" style="margin-top:6px">' + esc((D.levels[s.level] || {}).line || "") + "</div></div>" : "") +
        '<button class="btn btn-gold btn-block" type="button" data-pl-start="1" style="margin-top:14px">' + esc(D.intro.start) + "</button>";
      el.innerHTML = html;
      show(el);
      bindBack(el);
      el.querySelector('[data-pl-start]').addEventListener("click", function () {
        reset(D);
        grammar();
      });
    });
  }
  function open() { return intro(); }
  window.QulhaPlacement = { open: open, load: load, saved: saved };
})();
