/* Qulha v266 preview: daily 5-minute challenge + streak/badges + smart mistake review + share.
   Builds on live v264. Everything free, local-only storage, no new tracker. */
(function () {
  "use strict";
  var DKEY = "qulha.daily.v1", MKEY = "qulha.mistakes.v1", HKEY = "qulha.daily.history";
  function LSget(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function LSset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function isEn() { try { return document.documentElement.lang === "en"; } catch (e) { return false; } }
  function L(ar, en) { return isEn() ? en : ar; }
  function dayKey(d) { var x = d || new Date(); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
  function ordinal() { var x = new Date(); return Math.floor(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / 86400000); }
  function seedRand(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function pick(arr, rnd) { return arr[Math.floor(rnd() * arr.length) % arr.length]; }
  function shuffle(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var FALLBACK_WORDS = [["coffee","قهوة","I drink coffee in the morning.","بشرب قهوة الصبح."],["ticket","تذكرة","I need a ticket.","محتاج تذكرة."],["busy","مشغول","I am busy today.","أنا مشغول النهاردة."],["window","شباك","Open the window, please.","افتح الشباك من فضلك."],["market","سوق","The market is near my home.","السوق قريب من بيتي."]];
  function vocab() { try { if (typeof VOCAB !== "undefined" && VOCAB.length > 10) return VOCAB; } catch (e) {} return FALLBACK_WORDS; }
  function allQuestions() {
    var out = [];
    try {
      if (typeof QUESTIONS !== "undefined") Object.keys(QUESTIONS).forEach(function (k) {
        (QUESTIONS[k] || []).forEach(function (q) { if (q && q[0] && q[1] && q[1].length >= 3) out.push({ text: q[0], opts: q[1], ans: q[2] || 0, expl: q[3] || "" }); });
      });
    } catch (e) {}
    return out;
  }
  function todayPlan() {
    var rnd = seedRand(ordinal() * 7919 + 17);
    var words = vocab(), eps = window.QULHA_SHADOWING || [], qs = allQuestions();
    var word = pick(words, rnd);
    var ep = eps.length ? pick(eps, rnd) : null;
    var line = ep && ep.lines && ep.lines.length ? pick(ep.lines, rnd) : null;
    var q = qs.length ? pick(qs, rnd) : null;
    if (!q) { /* word-meaning question fallback */
      var others = shuffle(words.filter(function (w) { return w[0] !== word[0]; }), rnd).slice(0, 3);
      var opts = shuffle([word[1]].concat(others.map(function (w) { return w[1]; })), rnd);
      q = { text: L("«" + word[0] + "» معناها إيه؟", "What does “" + word[0] + "” mean?"), opts: opts, ans: opts.indexOf(word[1]), expl: word[0] + " = " + word[1] };
    } else {
      var idx = q.opts.map(function (_, i) { return i; }), order = shuffle(idx, rnd);
      q = { text: q.text, opts: order.map(function (i) { return q.opts[i]; }), ans: order.indexOf(q.ans), expl: q.expl };
    }
    return { word: word, ep: ep, line: line, q: q };
  }
  function state() {
    var s = LSget(DKEY, null), today = dayKey();
    if (!s || s.date !== today) { s = { date: today, steps: { word: false, shadow: false, quiz: false }, quizRight: null, xp: false }; LSset(DKEY, s); }
    return s;
  }
  function saveState(s) { LSset(DKEY, s); }
  function doneCount(s) { return ["word", "shadow", "quiz"].filter(function (k) { return s.steps[k]; }).length; }
  function history() { return LSget(HKEY, []); }
  function streak() {
    try { var st = (LSget("qulha.v1", {}) || {}).streak || {}; if (st.last === dayKey() || st.cur) return st.cur || 0; } catch (e) {}
    var h = history(), n = 0, d = new Date();
    if (h.indexOf(dayKey(d)) < 0) d.setDate(d.getDate() - 1);
    while (h.indexOf(dayKey(d)) >= 0) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  var BADGES = [
    { id: "first", icon: "🌱", ar: "أول تحدي", en: "First challenge", test: function (h) { return h.length >= 1; } },
    { id: "d3", icon: "🔥", ar: "3 أيام ورا بعض", en: "3-day streak", test: function (h, st) { return st >= 3; } },
    { id: "d7", icon: "⭐", ar: "أسبوع كامل", en: "Full week", test: function (h, st) { return st >= 7; } },
    { id: "d30", icon: "🏆", ar: "30 تحدي", en: "30 challenges", test: function (h) { return h.length >= 30; } }
  ];
  function badgesHtml() {
    var h = history(), st = streak();
    return '<div class="qd-badges">' + BADGES.map(function (b) {
      var on = b.test(h, st);
      return '<span class="qd-badge' + (on ? " on" : "") + '" title="' + esc(L(b.ar, b.en)) + '">' + b.icon + " " + esc(L(b.ar, b.en)) + (on ? " ✓" : "") + "</span>";
    }).join("") + "</div>";
  }

  /* ---------- smart mistake review ---------- */
  function mistakes() { return LSget(MKEY, []); }
  function saveMistakes(m) { LSset(MKEY, m.slice(0, 200)); }
  function recordMistake(m) {
    if (!m || !m.text) return;
    var list = mistakes(), id = m.type + ":" + m.text;
    var found = null;
    list.forEach(function (x) { if (x.id === id) found = x; });
    if (found) { found.count = (found.count || 1) + 1; found.last = dayKey(); found.opts = m.opts; found.ans = m.ans; found.expl = m.expl || found.expl; }
    else list.unshift({ id: id, type: m.type, text: m.text, opts: m.opts, ans: m.ans, expl: m.expl || "", count: 1, last: dayKey(), wins: 0 });
    saveMistakes(list);
  }
  window.qulhaRecordMistake = recordMistake;
  /* Hook existing quiz answers so real mistakes are collected automatically. */
  function hookAnswer(name, getState) {
    try {
      var orig = window[name] || eval(name); /* eslint-disable-line */
      if (typeof orig !== "function" || orig.__qdHooked) return;
      var wrapped = function (pickIdx) {
        try {
          var st = getState(), q = st && st.qs ? st.qs[st.qi != null ? st.qi : st.i] : null;
          if (q && st && !st.answered && pickIdx !== q.ans)
            recordMistake({ type: "quiz", text: q.text, opts: q.opts, ans: q.ans, expl: q.expl || "" });
        } catch (e) {}
        return orig.apply(null, arguments);
      };
      wrapped.__qdHooked = 1;
      eval(name + " = wrapped"); /* eslint-disable-line */
    } catch (e) {}
  }
  function hookAll() {
    hookAnswer("answer", function () { return typeof quiz !== "undefined" ? quiz : null; });
    hookAnswer("answerStory", function () { return typeof storyState !== "undefined" ? storyState : null; });
    hookAnswer("answerReview", function () { return typeof srs !== "undefined" ? srs : null; });
  }

  /* ---------- styles ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".qd-card{background:linear-gradient(135deg,var(--navy),var(--navy2));color:#fff;border-radius:var(--radius);padding:16px;margin:0 0 14px;border:1px solid rgba(227,182,75,.5);cursor:pointer}",
    ".qd-card h3{margin:0 0 4px;font-size:17px}.qd-card p{margin:0;font-size:13px;opacity:.9;line-height:1.7}",
    ".qd-steps{display:flex;gap:6px;margin-top:10px}.qd-steps span{flex:1;text-align:center;background:rgba(255,255,255,.12);border-radius:10px;padding:7px 2px;font-size:12px;font-weight:700}",
    ".qd-steps span.done{background:rgba(227,182,75,.9);color:#2a1e00}",
    ".qd-badges{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.qd-badge{font-size:11.5px;font-weight:700;border:1px solid var(--line);color:var(--muted);border-radius:999px;padding:3px 9px;background:var(--card)}",
    ".qd-card .qd-badge{background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.35)}.qd-badge.on{border-color:var(--gold);color:var(--gold2)}.qd-card .qd-badge.on{color:var(--gold)}",
    ".qd-ovl{position:fixed;inset:0;background:var(--cream,#f6f3ea);z-index:9100;overflow:auto}[data-theme=dark] .qd-ovl{background:#0b1a2e}",
    ".qd-in{max-width:700px;margin:0 auto;padding:16px 14px 60px;color:var(--ink)}",
    ".qd-opt{display:block;width:100%;text-align:start;background:var(--card);border:1px solid var(--line);color:var(--ink);border-radius:12px;padding:13px;margin:0 0 8px;font:inherit;font-weight:700;cursor:pointer;min-height:48px}",
    ".qd-opt.correct{border-color:#2e9e5b;background:var(--ok-bg)}.qd-opt.wrong{border-color:#d9534f;background:rgba(217,83,79,.12)}",
    ".qd-share{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.qd-share a,.qd-share button{flex:1;min-width:130px;text-align:center;text-decoration:none}"
  ].join("\n");
  document.head.appendChild(css);

  function shareText() {
    var s = state(), st = streak();
    return L("خلصت تحدي النهاردة في تطبيق قُلها 🎧 كلمة + شادوينج + سؤال في 5 دقايق" + (st ? "، وسلسلتي " + st + " يوم 🔥" : "") + ". جرّبه إنت كمان:",
             "I finished today's Qulha challenge 🎧 a word, shadowing and a question in 5 minutes" + (st ? ", " + st + "-day streak 🔥" : "") + ". Try it:");
  }
  function shareHtml() {
    var url = location.origin + location.pathname, msg = shareText() + "\n" + url;
    return '<div class="qd-share">' +
      '<a class="qbtn gold" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(msg) + '">💬 ' + L("شارك على واتساب", "Share on WhatsApp") + "</a>" +
      '<a class="qbtn ghost" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + "&quote=" + encodeURIComponent(shareText()) + '">📘 ' + L("شارك على فيسبوك", "Share on Facebook") + "</a>" +
      '<button class="qbtn ghost" type="button" id="qdCopy">🔗 ' + L("انسخ النتيجة", "Copy result") + "</button></div>";
  }
  function wireShare(root) {
    var b = root.querySelector("#qdCopy");
    if (b) b.addEventListener("click", function () {
      var msg = shareText() + "\n" + location.origin + location.pathname;
      function done() { b.textContent = L("اتنسخت ✓", "Copied ✓"); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(done, done);
      else done();
      if (window.qTrack) window.qTrack("daily_share", { method: "copy" });
    });
    root.querySelectorAll(".qd-share a").forEach(function (a) {
      a.addEventListener("click", function () { if (window.qTrack) window.qTrack("daily_share", { method: a.href.indexOf("wa.me") >= 0 ? "whatsapp" : "facebook" }); });
    });
  }

  function speak(text, rate) {
    try { if (typeof window.speak === "function") { window.speak(text, rate || 0.9); return; } } catch (e) {}
    try { var u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = rate || 0.9; speechSynthesis.speak(u); } catch (e) {}
  }

  var view = null; /* overlay element */
  function closeDaily() { if (view) { view.remove(); view = null; } injectCard(true); }
  function completeStep(key, s) {
    s.steps[key] = true; saveState(s);
    if (doneCount(s) === 3 && !s.xp) {
      s.xp = true; saveState(s);
      var h = history(); if (h.indexOf(dayKey()) < 0) { h.push(dayKey()); LSset(HKEY, h); }
      try { if (window.qulhaAddCardXP) window.qulhaAddCardXP(2); } catch (e) {} /* +20 XP */
      try { if (typeof markActive === "function") markActive(); } catch (e) {}
      if (window.qTrack) window.qTrack("daily_challenge_complete", { streak: streak() });
    }
  }

  function openDaily(step) {
    hookAll();
    var plan = todayPlan(), s = state();
    if (!step) step = !s.steps.word ? "word" : (!s.steps.shadow ? "shadow" : (!s.steps.quiz ? "quiz" : "done"));
    if (view) view.remove();
    view = document.createElement("div"); view.className = "qd-ovl"; view.id = "qdDaily";
    var n = doneCount(s), mCount = mistakes().length;
    var head = '<div class="qtop"><button class="qback" type="button" id="qdBack">‹ ' + L("رجوع", "Back") + '</button>' +
      '<div><div class="qtitle">⏱ ' + L("تحدي النهاردة — 5 دقايق", "Today's challenge — 5 minutes") + '</div>' +
      '<div class="qsub">' + L("كلمة + شادوينج + سؤال · خلصت " + n + " من 3" + (streak() ? " · 🔥 سلسلة " + streak() + " يوم" : ""), "Word + shadowing + question · " + n + " of 3 done") + "</div></div></div>" +
      '<div class="qd-steps"><span class="' + (s.steps.word ? "done" : "") + '">1 · ' + L("كلمة", "Word") + '</span><span class="' + (s.steps.shadow ? "done" : "") + '">2 · ' + L("شادوينج", "Shadowing") + '</span><span class="' + (s.steps.quiz ? "done" : "") + '">3 · ' + L("سؤال", "Question") + "</span></div>";
    var body = "";
    if (step === "word") {
      var w = plan.word;
      body = '<div class="qline" style="margin-top:14px"><div class="who">' + L("كلمة النهاردة", "Word of the day") + '</div>' +
        '<div class="en" style="font-size:26px">' + esc(w[0]) + '</div><div class="ar" style="font-size:16px">' + esc(w[1]) + "</div>" +
        (w[2] ? '<div class="en" style="margin-top:8px">' + esc(w[2]) + '</div><div class="ar">' + esc(w[3] || "") + "</div>" : "") + "</div>" +
        '<div class="qctl"><button class="qbtn gold" type="button" id="qdSayWord">🔊 ' + L("اسمع الكلمة", "Hear it") + '</button>' +
        '<button class="qbtn ghost" type="button" id="qdSaySlow">' + L("بالراحة", "Slower") + "</button></div>" +
        '<div class="qctl"><button class="qbtn gold" type="button" id="qdWordKnown">✓ ' + L("عرفتها، كمّل", "Got it, continue") + '</button>' +
        '<button class="qbtn ghost" type="button" id="qdWordLearn">' + L("لسه بتعلمها", "Still learning it") + "</button></div>" +
        '<div class="qnote">' + L("لو لسه بتعلمها هنحطها في مراجعة أخطائك وترجع لك تاني.", "If you're still learning it, we'll add it to your mistake review.") + "</div>";
    } else if (step === "shadow") {
      var ep = plan.ep, line = plan.line;
      body = '<div class="qline" style="margin-top:14px"><div class="who">' + L("شادوينج النهاردة", "Today's shadowing") + (ep ? " · " + esc(ep.level) + " · " + esc(ep.arTitle || ep.title) : "") + "</div>" +
        (line ? '<div class="en">' + esc(line.t) + '</div><div class="ar">' + esc(line.ar || "") + "</div>" : "") + "</div>" +
        '<div class="qnote">' + L("اسمع الجملة وكررها بصوت عالي مع المتكلم مرتين. دي دقيقة واحدة من الحلقة، وتقدر تفتح الحلقة كاملة لو عايز.", "Listen and repeat out loud along with the speaker twice. One minute from the episode; open the full episode if you like.") + "</div>" +
        '<div class="qctl"><button class="qbtn gold" type="button" id="qdPlayLine">▶ ' + L("اسمع وكرر", "Listen & repeat") + '</button>' +
        '<button class="qbtn ghost" type="button" id="qdStopLine" style="display:none">⏹ ' + L("إيقاف", "Stop") + '</button>' +
        (ep ? '<button class="qbtn ghost" type="button" id="qdOpenEp">' + L("افتح الحلقة كاملة", "Open full episode") + "</button>" : "") + "</div>" +
        '<div class="qctl"><button class="qbtn gold" type="button" id="qdShadowDone">✓ ' + L("كررتها، كمّل", "Repeated it, continue") + "</button></div>";
    } else if (step === "quiz") {
      body = '<div class="qline" style="margin-top:14px"><div class="who">' + L("سؤال النهاردة", "Question of the day") + '</div>' +
        '<div style="font-size:17px;font-weight:700;line-height:1.7">' + esc(plan.q.text) + "</div></div>" +
        '<div id="qdOpts">' + plan.q.opts.map(function (o, i) {
          return '<button class="qd-opt" type="button" data-qd-opt="' + i + '"><span dir="auto">' + esc(o) + "</span></button>";
        }).join("") + "</div>" + '<div id="qdQuizMsg"></div>';
    } else if (step === "review") {
      body = reviewHtml();
    } else { /* done */
      body = '<div class="qline" style="margin-top:14px;text-align:center"><div style="font-size:40px">🎉</div>' +
        '<div style="font-size:19px;font-weight:800">' + L("خلصت تحدي النهاردة!", "Today's challenge done!") + "</div>" +
        '<div class="ar">' + L("+20 XP · سلسلتك " + streak() + " يوم 🔥 ارجع بكرة لتحدي جديد.", "+20 XP · " + streak() + "-day streak 🔥 Come back tomorrow.") + "</div>" +
        badgesHtml() + shareHtml() + "</div>";
    }
    var reviewBtn = step !== "review" && mCount
      ? '<div class="qctl"><button class="qbtn ghost" type="button" id="qdReview">🎯 ' + L("راجع أخطائك (" + mCount + ")", "Review your mistakes (" + mCount + ")") + "</button></div>" : "";
    view.innerHTML = '<div class="qd-in">' + head + body + reviewBtn + "</div>";
    document.body.appendChild(view);
    view.querySelector("#qdBack").addEventListener("click", closeDaily);
    var rb = view.querySelector("#qdReview");
    if (rb) rb.addEventListener("click", function () { openDaily("review"); });
    wireShare(view);
    if (step === "word") {
      view.querySelector("#qdSayWord").addEventListener("click", function () { speak(plan.word[0], 0.9); });
      view.querySelector("#qdSaySlow").addEventListener("click", function () { speak(plan.word[0], 0.55); });
      view.querySelector("#qdWordKnown").addEventListener("click", function () { completeStep("word", s); openDaily("shadow"); });
      view.querySelector("#qdWordLearn").addEventListener("click", function () {
        var others = shuffle(vocab().filter(function (w) { return w[0] !== plan.word[0]; }), Math.random).slice(0, 3);
        var opts = shuffle([plan.word[1]].concat(others.map(function (w) { return w[1]; })), Math.random);
        recordMistake({ type: "word", text: L("«" + plan.word[0] + "» معناها إيه؟", "What does “" + plan.word[0] + "” mean?"), opts: opts, ans: opts.indexOf(plan.word[1]), expl: plan.word[0] + " = " + plan.word[1] });
        completeStep("word", s); openDaily("shadow");
      });
    }
    if (step === "shadow") {
      /* v271: زر إيقاف جنب «اسمع وكرر» بيوقف الجملة ويلغي الإعادة التانية */
      var stopBtn = view.querySelector("#qdStopLine");
      var playToken = 0, repeatTimer = null, curAudio = null, watchTimer = null;
      function showStop(v) { if (stopBtn) stopBtn.style.display = v ? "" : "none"; }
      function stopLine() {
        playToken++;
        if (repeatTimer) { clearTimeout(repeatTimer); repeatTimer = null; }
        if (watchTimer) { clearInterval(watchTimer); watchTimer = null; }
        if (curAudio) { try { curAudio.pause(); curAudio.currentTime = 0; } catch (e) {} curAudio = null; }
        try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
        showStop(false);
      }
      window.addEventListener("qulha-stop-audio", stopLine);
      if (stopBtn) stopBtn.addEventListener("click", stopLine);
      view.querySelector("#qdPlayLine").addEventListener("click", function () {
        stopLine();
        var token = ++playToken;
        var line2 = plan.line;
        showStop(true);
        if (line2 && line2.audio) {
          var a = new Audio(line2.audio);
          curAudio = a;
          var plays = 0;
          a.onended = function () {
            plays++;
            if (token !== playToken) return;
            if (plays < 2) {
              repeatTimer = setTimeout(function () {
                if (token !== playToken) return;
                try { a.currentTime = 0; a.play(); } catch (e) {}
              }, 1200);
            } else showStop(false);
          };
          a.play().catch(function () {
            if (token !== playToken) return;
            speak(line2.t, 0.85);
            watchTimer = setInterval(function () {
              var sp = false;
              try { sp = !!(window.speechSynthesis && speechSynthesis.speaking); } catch (e) {}
              if (!sp && token === playToken) { clearInterval(watchTimer); watchTimer = null; showStop(false); }
            }, 500);
          });
        } else if (line2) {
          speak(line2.t, 0.85);
          var started = Date.now();
          watchTimer = setInterval(function () {
            var sp = false;
            try { sp = !!(window.speechSynthesis && speechSynthesis.speaking); } catch (e) {}
            if (!sp && Date.now() - started > 900 && token === playToken) {
              clearInterval(watchTimer); watchTimer = null; showStop(false);
            }
          }, 500);
        } else showStop(false);
      });
      var oe = view.querySelector("#qdOpenEp");
      if (oe) oe.addEventListener("click", function () { closeDaily(); if (window.qulhaOpenShadowing) window.qulhaOpenShadowing(null, plan.ep.id); });
      view.querySelector("#qdShadowDone").addEventListener("click", function () { completeStep("shadow", s); openDaily("quiz"); });
    }
    if (step === "quiz") {
      view.querySelectorAll("[data-qd-opt]").forEach(function (b) {
        b.addEventListener("click", function () {
          var pickIdx = parseInt(b.getAttribute("data-qd-opt"), 10), right = pickIdx === plan.q.ans;
          try{window.__qulhaSfx&&window.__qulhaSfx(right?"ok":"bad");}catch(e){}
          view.querySelectorAll("[data-qd-opt]").forEach(function (x, i) {
            x.disabled = true;
            if (i === plan.q.ans) x.classList.add("correct"); else if (i === pickIdx) x.classList.add("wrong");
          });
          if (!right) recordMistake({ type: "quiz", text: plan.q.text, opts: plan.q.opts, ans: plan.q.ans, expl: plan.q.expl });
          s.quizRight = right; completeStep("quiz", s);
          view.querySelector("#qdQuizMsg").innerHTML =
            '<div class="qnote">' + (right ? "✅ " + L("صح! ", "Correct! ") : "💡 " + L("الصح: ", "Answer: ") + esc(plan.q.opts[plan.q.ans]) + " — ") + esc(plan.q.expl || "") + "</div>" +
            '<div class="qctl"><button class="qbtn gold" type="button" id="qdFinish">' + L("شوف نتيجتك", "See your result") + "</button></div>";
          view.querySelector("#qdFinish").addEventListener("click", function () { openDaily("done"); });
        });
      });
    }
    if (step === "review") wireReview(view);
    if (window.qTrack) window.qTrack("daily_challenge_open", { step: step });
  }

  var reviewIdx = 0;
  function reviewHtml() {
    var list = mistakes();
    if (!list.length) return '<div class="qnote" style="margin-top:14px">🎉 ' + L("مفيش أخطاء محفوظة. كل ما تغلط في سؤال هيظهر هنا عشان تراجعه لحد ما يثبت.", "No saved mistakes. Wrong answers will appear here until they stick.") + "</div>";
    if (reviewIdx >= list.length) reviewIdx = 0;
    var m = list[reviewIdx];
    var order = shuffle(m.opts.map(function (_, i) { return i; }), Math.random);
    reviewHtml._order = order; reviewHtml._m = m;
    return '<div class="qline" style="margin-top:14px"><div class="who">🎯 ' + L("مراجعة أخطائك · " + (reviewIdx + 1) + " من " + list.length + " · غلطت فيها " + (m.count || 1) + " مرة", "Mistake review · " + (reviewIdx + 1) + " of " + list.length) + '</div>' +
      '<div style="font-size:17px;font-weight:700;line-height:1.7">' + esc(m.text) + "</div></div>" +
      '<div id="qdRevOpts">' + order.map(function (oi, i) {
        return '<button class="qd-opt" type="button" data-qd-rev="' + i + '"><span dir="auto">' + esc(m.opts[oi]) + "</span></button>";
      }).join("") + '</div><div id="qdRevMsg"></div>';
  }
  function wireReview(root) {
    var m = reviewHtml._m, order = reviewHtml._order;
    if (!m) return;
    root.querySelectorAll("[data-qd-rev]").forEach(function (b) {
      b.addEventListener("click", function () {
        var pickOi = order[parseInt(b.getAttribute("data-qd-rev"), 10)], right = pickOi === m.ans;
        try{window.__qulhaSfx&&window.__qulhaSfx(right?"ok":"bad");}catch(e){}
        root.querySelectorAll("[data-qd-rev]").forEach(function (x, i) {
          x.disabled = true;
          if (order[i] === m.ans) x.classList.add("correct"); else if (order[i] === pickOi) x.classList.add("wrong");
        });
        var list = mistakes(), cur = null;
        list.forEach(function (x) { if (x.id === m.id) cur = x; });
        var msg;
        if (right && cur) {
          cur.wins = (cur.wins || 0) + 1;
          if (cur.wins >= 2) { list = list.filter(function (x) { return x.id !== m.id; }); msg = L("✅ ثبتت! شلناها من أخطائك.", "✅ Mastered! Removed from your mistakes."); }
          else msg = L("✅ صح! مرة كمان صح في يوم تاني وتتشال من القائمة.", "✅ Correct! Once more on another day and it leaves the list.");
          saveMistakes(list);
        } else if (cur) {
          cur.count = (cur.count || 1) + 1; cur.wins = 0; saveMistakes(list);
          msg = "💡 " + L("الصح: ", "Answer: ") + esc(m.opts[m.ans]) + (m.expl ? " — " + esc(m.expl) : "");
        }
        root.querySelector("#qdRevMsg").innerHTML = '<div class="qnote">' + msg + '</div>' +
          '<div class="qctl"><button class="qbtn gold" type="button" id="qdRevNext">' + (mistakes().length ? L("اللي بعده", "Next") : L("خلصت المراجعة 🎉", "Review done 🎉")) + "</button></div>";
        root.querySelector("#qdRevNext").addEventListener("click", function () {
          if (mistakes().length) { reviewIdx++; openDaily("review"); } else openDaily();
        });
        if (window.qTrack) window.qTrack("mistake_review_answer", { right: right ? 1 : 0 });
      });
    });
  }

  /* ---------- home card ---------- */
  function cardHtml() {
    var s = state(), n = doneCount(s), st = streak(), mc = mistakes().length;
    return '<div class="qd-card" id="qdHome" role="button" tabindex="0" aria-label="' + L("افتح تحدي النهاردة", "Open today's challenge") + '">' +
      "<h3>⏱ " + L("تحدي النهاردة — 5 دقايق", "Today's challenge — 5 minutes") + "</h3>" +
      "<p>" + (n === 3
        ? L("خلصته النهاردة 🎉 +20 XP" + (st ? " · سلسلتك " + st + " يوم 🔥" : "") + ". دوس تشارك نتيجتك أو تراجع أخطائك.", "Done today 🎉 +20 XP. Tap to share or review mistakes.")
        : L("كلمة + شادوينج + سؤال. خلصت " + n + " من 3" + (st ? " · 🔥 سلسلة " + st + " يوم" : "") + (mc ? " · 🎯 عندك " + mc + " غلطة للمراجعة" : "") + ".", "Word + shadowing + question. " + n + " of 3 done.")) + "</p>" +
      '<div class="qd-steps"><span class="' + (s.steps.word ? "done" : "") + '">📖 ' + L("كلمة", "Word") + '</span><span class="' + (s.steps.shadow ? "done" : "") + '">🎧 ' + L("شادوينج", "Shadowing") + '</span><span class="' + (s.steps.quiz ? "done" : "") + '">❓ ' + L("سؤال", "Question") + "</span></div>" +
      badgesHtml() + "</div>";
  }
  function injectCard(force) {
    var viewEl = document.getElementById("view-lessons");
    if (!viewEl) return;
    var old = viewEl.querySelector("#qdHome");
    if (old && !force) return;
    if (!viewEl.querySelector(".lvl-row")) { if (old) old.remove(); return; } /* All tab only */
    var wrap = document.createElement("div"); wrap.innerHTML = cardHtml();
    var card = wrap.firstChild;
    if (old) old.replaceWith(card);
    else {
      var anchor = viewEl.querySelector(".q-card") || viewEl.firstChild;
      if (anchor && anchor.parentNode === viewEl) viewEl.insertBefore(card, anchor.nextSibling);
      else viewEl.insertBefore(card, viewEl.firstChild);
    }
    card.addEventListener("click", function () { openDaily(); });
    card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDaily(); } });
  }
  window.qulhaOpenDaily = openDaily;
  window.qulhaDailyState = function () { return { state: state(), streak: streak(), mistakes: mistakes().length, history: history() }; };

  function boot() {
    hookAll(); injectCard();
    var el = document.getElementById("view-lessons");
    if (el) new MutationObserver(function () { injectCard(); }).observe(el, { childList: true });
    try {
      var go = new URLSearchParams(location.search).get("go") || "";
      if (go === "daily" || go === "challenge") setTimeout(function () { openDaily(); }, 700);
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
