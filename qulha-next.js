/* ============================================================
   Qulha next phase (preview v261)
   - Speaking + writing task in every level lesson (A1–C1)
   - Graded reading library (A2/B1/B2/C1) in the Stories tab
   Everything stays free; Plus remains disabled. Progress for the
   new tasks lives in its own keys so qulha.v1 stays compatible.
   ============================================================ */
(function () {
  "use strict";
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function isEn() { try { return document.documentElement.lang === "en"; } catch (e) { return false; } }
  function L(ar, en) { return isEn() ? en : ar; }
  function track(ev, p) { try { if (window.qTrack) window.qTrack(ev, p || {}); } catch (e) {} }
  function say(t, rate) { try { if (typeof speak === "function") { speak(t, rate || 0.85); return; } } catch (e) {}
    try { var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = rate || 0.85; speechSynthesis.speak(u); } catch (e) {} }
  function awardXP(n) {
    try {
      if (typeof store !== "undefined" && store) {
        store.xpBonus = (store.xpBonus || 0) + n;
        if (typeof writeStore === "function") writeStore();
        if (typeof refreshHeader === "function") refreshHeader();
        return;
      }
    } catch (e) {}
    try { if (window.qulhaAddCardXP) window.qulhaAddCardXP(n / 10); } catch (e) {}
  }

  var css = document.createElement("style");
  css.textContent = [
    ".qn-task{background:var(--card);border:1px solid var(--line);border-radius:var(--radius,16px);padding:14px;margin:0 0 12px;color:var(--ink)}",
    ".qn-task h3{margin:0 0 6px;font-size:16px}",
    ".qn-sub{font-size:13.5px;color:var(--muted);line-height:1.8}",
    ".qn-sent{font-size:17px;font-weight:700;line-height:1.6;direction:ltr;text-align:left;margin:8px 0 2px}",
    ".qn-sent-ar{font-size:13px;color:var(--muted);margin-bottom:8px}",
    ".qn-row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}",
    ".qn-btn{border:0;border-radius:12px;padding:11px 15px;font:inherit;font-weight:800;cursor:pointer;min-height:46px;background:var(--navy);color:#fff}",
    ".qn-btn.gold{background:linear-gradient(180deg,var(--gold),var(--gold2));color:#2a1e00}",
    ".qn-btn.ghost{background:var(--card);color:var(--ink);border:1px solid var(--line)}",
    ".qn-btn[disabled]{opacity:.55;cursor:default}",
    ".qn-done{color:var(--ok-ink);font-weight:800;font-size:13.5px}",
    ".qn-write{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:12px;padding:12px;font:inherit;font-size:16px;line-height:1.7;background:var(--surface2,var(--card));color:var(--ink);direction:ltr;text-align:left;min-height:110px}",
    ".qn-fb{font-size:13.5px;line-height:1.9;margin-top:8px}",
    ".qn-model{background:var(--ex-bg);border:1px solid var(--ex-line);color:var(--ex-ink);border-radius:12px;padding:10px 12px;margin-top:10px;font-size:14px;line-height:1.8}",
    ".qn-kw{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:2px 10px;margin:2px;font-size:13px;font-weight:700;direction:ltr}",
    ".qn-kw.hit{background:var(--ok-bg);color:var(--ok-ink);border-color:transparent}",
    ".qn-read-text{font-size:17px;line-height:1.95;direction:ltr;text-align:left;color:var(--ink)}",
    ".qn-read-text .wd{cursor:pointer;border-radius:4px;padding:0 1px}",
    ".qn-read-text .wd.on{background:rgba(227,182,75,.35)}",
    ".qn-gloss{font-size:13.5px;line-height:1.9;color:var(--muted)}",
    ".qn-opt{display:block;width:100%;text-align:start;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:12px 14px;margin:0 0 8px;font:inherit;font-weight:600;cursor:pointer;min-height:48px;direction:ltr}",
    ".qn-opt.right{border-color:var(--ok-ink);background:var(--ok-bg)}",
    ".qn-opt.wrong{border-color:var(--err-ink);background:var(--err-bg,transparent)}"
  ].join("\n");
  document.head.appendChild(css);

  /* ==========================================================
     Speaking + writing task per lesson
     ========================================================== */
  var TASK_KEY = "qulha.tasks.v1";
  function taskState() { return LS.get(TASK_KEY, {}); }
  function saveTask(id, patch) {
    var s = taskState(); s[id] = Object.assign({}, s[id] || {}, patch); LS.set(TASK_KEY, s); return s[id];
  }
  function levelOf(id) {
    if (/^a2/.test(id)) return "A2";
    if (/^b1/.test(id)) return "B1";
    if (/^b2/.test(id)) return "B2";
    if (/^c1/.test(id)) return "C1";
    return "A1";
  }
  var MIN_WORDS = { A1: 12, A2: 25, B1: 45, B2: 70, C1: 90 };
  var WRITE_SENT = { A1: "٢–٣ جمل قصيرة", A2: "٣–٤ جمل", B1: "٥–٦ جمل", B2: "فقرة قصيرة (٧–٩ جمل)", C1: "فقرة منظمة (٩–١٢ جملة)" };

  function pickExamples(u) {
    var ex = (u.vocab || []).filter(function (v) { return v && v[2]; })
      .map(function (v) { return { word: v[0], ar: v[1], en: v[2], enAr: v[3] || "" }; });
    if (!ex.length) {
      ex = [{ word: u.titleEn || u.title, ar: "", en: "I can talk about this topic in English.", enAr: "أقدر أتكلم عن الموضوع ده بالإنجليزي." }];
    }
    var picks = [ex[0]];
    if (ex.length > 2) picks.push(ex[Math.floor(ex.length / 2)]);
    if (ex.length > 4) picks.push(ex[ex.length - 1]);
    return { all: ex, picks: picks };
  }

  window.qulhaLessonTasks = function (u, el) {
    if (!u || !el || el.querySelector("#qnTasks")) return;
    var level = levelOf(u.id);
    var data = pickExamples(u);
    var st = taskState()[u.id] || {};
    var keywords = data.all.slice(0, 5).map(function (v) { return v.word; });
    var model = data.picks.map(function (p) { return p.en; }).join(" ");

    var speakHtml = data.picks.slice(0, 2).map(function (p, i) {
      return '<div class="qn-sent">' + esc(p.en) + '</div>' +
        (p.enAr ? '<div class="qn-sent-ar">' + esc(p.enAr) + "</div>" : "") +
        '<div class="qn-row">' +
        '<button class="qn-btn gold" type="button" data-qn-listen="' + i + '">🔊 ' + L("اسمع", "Listen") + "</button>" +
        '<button class="qn-btn ghost" type="button" data-qn-say="' + i + '">🎙 ' + L("قولها", "Say it") + "</button>" +
        '<button class="qn-btn ghost" type="button" data-qn-rec="' + i + '">⏺ ' + L("سجّل وقارن", "Record & compare") + "</button>" +
        '</div><div class="pron-box" id="qnPron' + i + '"></div><div id="qnRecBox' + i + '"></div>';
    }).join("");

    var html =
      '<h2 class="section-title" id="qnTasks">' + L("مهمة الكلام والكتابة", "Speaking & writing task") + "</h2>" +
      '<div class="qn-sub" style="margin-bottom:10px">' + L("الجزء ده هو اللي بيحوّل الدرس لمهارة حقيقية. مش إجباري عشان تعدّي الدرس، بس هو أهم جزء فيه — وكل مهمة بتخلصها أول مرة عليها ٥ XP.",
        "This turns the lesson into a real skill. It is not required to pass, but it matters most — each task earns 5 XP the first time.") + "</div>" +
      '<div class="qn-task"><h3>🗣 ' + L("اتكلم", "Speak") + "</h3>" +
      '<div class="qn-sub">' + L("اسمع الجملة، وبعدين قولها بصوت عالي زيها بالظبط. جرّب «قولها» عشان التطبيق يسمعك، أو سجّل صوتك وقارنه.",
        "Listen, then say it out loud just like the model. Use Say it for feedback, or record and compare.") + "</div>" +
      speakHtml +
      '<div class="qn-row"><button class="qn-btn" type="button" id="qnSpeakDone"' + (st.speak ? " disabled" : "") + ">" +
      (st.speak ? "✓ " + L("خلصت الكلام", "Speaking done") : L("خلصت الكلام ✓", "I finished speaking ✓")) + "</button>" +
      (st.speak ? '<span class="qn-done">' + L("أحسنت، كمل كده كل درس.", "Well done — keep it up every lesson.") + "</span>" : "") + "</div></div>" +
      '<div class="qn-task"><h3>✍️ ' + L("اكتب", "Write") + "</h3>" +
      '<div class="qn-sub">' + L("اكتب " + WRITE_SENT[level] + " بالإنجليزي عن موضوع الدرس، واستخدم على قد ما تقدر من الكلمات دي:",
        "Write in English about this lesson's topic, using as many of these words as you can:") + "</div>" +
      '<div style="margin:8px 0">' + keywords.map(function (k) {
        return '<span class="qn-kw" data-qn-kw="' + esc(k.toLowerCase()) + '">' + esc(k) + "</span>";
      }).join("") + "</div>" +
      '<textarea class="qn-write" id="qnWrite" placeholder="Write here in English…" aria-label="' + L("اكتب هنا", "Write here") + '">' + esc(st.draft || "") + "</textarea>" +
      '<div class="qn-row"><button class="qn-btn gold" type="button" id="qnCheck">' + L("راجع كتابتي", "Check my writing") + "</button>" +
      '<button class="qn-btn ghost" type="button" id="qnModel">' + L("شوف إجابة نموذجية", "See a model answer") + "</button></div>" +
      '<div class="qn-fb" id="qnWriteFb">' + (st.write ? '<span class="qn-done">✓ ' + L("خلصت الكتابة في الدرس ده قبل كده. تقدر تكتب تاني وتطوّرها.", "You already finished this writing task. Write again to improve it.") + "</span>" : "") + "</div>" +
      '<div id="qnModelBox"></div></div>';

    var quizHead = null;
    el.querySelectorAll("h2.section-title").forEach(function (h) {
      if ((h.textContent || "").indexOf("اختبار الحلقة") > -1) quizHead = h;
    });
    var wrap = document.createElement("div");
    wrap.innerHTML = html;
    if (quizHead) el.insertBefore(wrap, quizHead); else el.appendChild(wrap);

    wrap.querySelectorAll("[data-qn-listen]").forEach(function (b) {
      b.addEventListener("click", function () { say(data.picks[+b.getAttribute("data-qn-listen")].en, level === "A1" ? 0.75 : 0.85); });
    });
    wrap.querySelectorAll("[data-qn-say]").forEach(function (b) {
      b.addEventListener("click", function () {
        var i = +b.getAttribute("data-qn-say");
        if (typeof startPron === "function") startPron(data.picks[i].en, "qnPron" + i);
        else say(data.picks[i].en, 0.8);
      });
    });
    wrap.querySelectorAll("[data-qn-rec]").forEach(function (b) {
      b.addEventListener("click", function () { toggleRec(b, wrap.querySelector("#qnRecBox" + b.getAttribute("data-qn-rec"))); });
    });
    var speakDone = wrap.querySelector("#qnSpeakDone");
    if (speakDone) speakDone.addEventListener("click", function () {
      var cur = taskState()[u.id] || {};
      if (cur.speak) return;
      saveTask(u.id, { speak: Date.now() });
      awardXP(5);
      try { if (typeof markActive === "function") markActive(); } catch (e) {}
      track("lesson_speaking_done", { lesson: u.id, level: level });
      speakDone.disabled = true;
      speakDone.textContent = "✓ " + L("خلصت الكلام", "Speaking done") + " · +5 XP";
    });

    var ta = wrap.querySelector("#qnWrite");
    var fb = wrap.querySelector("#qnWriteFb");
    ta.addEventListener("input", function () { saveTask(u.id, { draft: ta.value }); markKeywords(); });
    function markKeywords() {
      var text = " " + ta.value.toLowerCase() + " ";
      var hits = 0;
      wrap.querySelectorAll("[data-qn-kw]").forEach(function (chip) {
        var kw = chip.getAttribute("data-qn-kw");
        var hit = text.indexOf(kw) > -1;
        chip.classList.toggle("hit", hit);
        if (hit) hits++;
      });
      return hits;
    }
    markKeywords();
    wrap.querySelector("#qnModel").addEventListener("click", function () {
      wrap.querySelector("#qnModelBox").innerHTML =
        '<div class="qn-model"><b>' + L("إجابة نموذجية:", "Model answer:") + '</b><div dir="ltr" style="text-align:left;margin-top:6px">' + esc(model) + "</div>" +
        '<div style="margin-top:6px">' + L("قارنها بكتابك: إيه الجمل اللي تقدر تاخدها وتغيّر فيها كلمة أو اتنين عشان تبقى عنك إنت؟",
          "Compare it with yours: which sentences can you borrow and change a word or two to make them about you?") + "</div></div>";
      track("lesson_writing_model", { lesson: u.id, level: level });
    });
    wrap.querySelector("#qnCheck").addEventListener("click", function () {
      var text = ta.value.trim();
      var words = text ? text.split(/\s+/).length : 0;
      var hits = markKeywords();
      var min = MIN_WORDS[level] || 25;
      var tips = [];
      if (words < min) tips.push(L("كتبت " + words + " كلمة، والهدف على الأقل " + min + ". زوّد جملة أو اتنين.", "You wrote " + words + " words; aim for at least " + min + "."));
      else tips.push(L("طول كويس: " + words + " كلمة ✅", "Good length: " + words + " words ✅"));
      if (hits >= 2) tips.push(L("استخدمت " + hits + " من كلمات الدرس ✅", "You used " + hits + " lesson words ✅"));
      else tips.push(L("حاول تستخدم كلمتين على الأقل من الكلمات اللي فوق.", "Try to use at least two of the words above."));
      if (text && !/[.!?]\s*$/.test(text)) tips.push(L("ما تنساش النقطة في آخر الجملة.", "Remember a full stop at the end."));
      if (text && !/^[A-Z]/.test(text)) tips.push(L("ابدأ أول جملة بحرف كبير.", "Start with a capital letter."));
      var ok = words >= min && hits >= 2;
      var cur = taskState()[u.id] || {};
      if (ok && !cur.write) {
        saveTask(u.id, { write: Date.now(), draft: ta.value });
        awardXP(5);
        try { if (typeof markActive === "function") markActive(); } catch (e) {}
        track("lesson_writing_done", { lesson: u.id, level: level, words: words });
        tips.push("<b>+5 XP 🎉</b> " + L("خلصت مهمة الكتابة.", "Writing task complete."));
      } else if (ok) {
        tips.push(L("تمام، المهمة دي خلصتها قبل كده — ودي نسخة أحسن.", "Task already done — this version is better."));
      }
      fb.innerHTML = tips.join("<br>");
    });
  };

  var recState = null;
  function toggleRec(btn, box) {
    if (recState) { try { recState.stop(); } catch (e) {} return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      if (box) box.innerHTML = '<div class="qn-sub">' + L("المتصفح ده مش بيدعم التسجيل. جرّب كروم.", "Recording is not supported here. Try Chrome.") + "</div>";
      return;
    }
    if (box) box.innerHTML = '<div class="qn-sub">' + L("هنطلب إذن الميكروفون عشان تسجل صوتك، والتسجيل على جهازك بس", "We will ask for microphone permission; recording stays on your device only.") + "</div>";
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var chunks = [], rec = new MediaRecorder(stream);
      recState = rec;
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        recState = null;
        btn.textContent = "⏺ " + L("سجّل وقارن", "Record & compare");
        var url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" }));
        if (box) box.innerHTML = '<div class="qn-sub">' + L("اسمع نفسك وقارن بالنموذج:", "Listen to yourself and compare:") +
          '<br><audio controls src="' + url + '" style="width:100%;margin-top:6px"></audio></div>';
      };
      rec.start();
      btn.textContent = "⏹ " + L("وقف التسجيل", "Stop recording");
      if (box) box.innerHTML = '<div class="qn-sub">🔴 ' + L("بيسجّل… قول الجملة وبعدين وقف.", "Recording… say the sentence, then stop.") + "</div>";
    }).catch(function () {
      if (box) box.innerHTML = '<div class="qn-sub">' + L("مش قادر أوصل للمايك. لو رفضت الإذن أو ما ظهرش: دوس علامة القفل جنب لينك الموقع، اختار الأذونات، فعّل الميكروفون «سماح»، وبعدين حدّث الصفحة وجرّب تاني.",
        "Microphone blocked. Allow it in site settings and try again.") + "</div>";
    });
  }

  /* ==========================================================
     Graded reading library
     ========================================================== */
  var READ_KEY = "qulha.reading.done";
  function readDone() { return LS.get(READ_KEY, {}); }
  var readLevel = "B2";

  function readingHtml() {
    var data = window.QULHA_READING || [];
    if (!data.length) return "";
    var done = readDone();
    var levels = ["A2", "B1", "B2", "C1"];
    var list = data.filter(function (p) { return p.level === readLevel; });
    return '<div id="qnReading"><h2 class="section-title">📖 ' + L("قراءة متدرجة", "Graded reading") + "</h2>" +
      '<div class="qn-sub" style="margin-bottom:10px">' + L("نصوص قصيرة بمستواك مع أسئلة فهم. دوس على أي كلمة صعبة تشوف معناها.",
        "Short texts at your level with comprehension questions. Tap a hard word for its meaning.") + "</div>" +
      '<div class="qltabs" role="tablist">' + levels.map(function (lv) {
        return '<button class="qltab' + (lv === readLevel ? " on" : "") + '" type="button" data-qn-rlv="' + lv + '">' + lv + "</button>";
      }).join("") + "</div>" +
      list.map(function (p) {
        var words = p.paragraphs.join(" ").split(/\s+/).length;
        return '<button class="qep' + (done[p.id] ? " done" : "") + '" type="button" data-qn-read="' + esc(p.id) + '">' +
          '<span class="qep-n">' + (done[p.id] ? "✓" : "📖") + "</span>" +
          '<span style="flex:1;min-width:0"><b><span dir="ltr">' + esc(p.title) + "</span> · " + esc(p.titleAr) + "</b>" +
          "<small>" + p.level + " · " + words + " " + L("كلمة", "words") + " · " + p.questions.length + " " + L("أسئلة", "questions") +
          (done[p.id] ? " · " + L("خلصتها", "done") : "") + "</small></span><span aria-hidden=\"true\">‹</span></button>";
      }).join("") + "</div>";
  }

  function injectReading() {
    var el = document.getElementById("view-stories");
    if (!el || el.classList.contains("hidden")) return;
    var old = el.querySelector("#qnReading");
    if (old) old.remove();
    var wrap = document.createElement("div");
    wrap.innerHTML = readingHtml();
    if (!wrap.firstChild) return;
    el.appendChild(wrap.firstChild);
    el.querySelectorAll("[data-qn-rlv]").forEach(function (b) {
      b.addEventListener("click", function () { readLevel = b.getAttribute("data-qn-rlv"); injectReading(); });
    });
    el.querySelectorAll("[data-qn-read]").forEach(function (b) {
      b.addEventListener("click", function () { openPassage(b.getAttribute("data-qn-read")); });
    });
  }

  function openPassage(id) {
    var p = (window.QULHA_READING || []).filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    track("reading_open", { passage: id, level: p.level });
    var gloss = {};
    (p.glossary || []).forEach(function (g) { gloss[g.en.toLowerCase()] = g.ar; });
    var old = document.getElementById("qnReadOvl");
    if (old) old.remove();
    var ovl = document.createElement("div");
    ovl.className = "qovl"; ovl.id = "qnReadOvl";
    ovl.setAttribute("role", "dialog"); ovl.setAttribute("aria-label", p.title);
    var paras = p.paragraphs.map(function (para) {
      var html = para.split(/(\s+)/).map(function (tok) {
        if (/^\s+$/.test(tok)) return tok;
        var clean = tok.replace(/[^A-Za-z'-]/g, "");
        return '<span class="wd" data-qn-w="' + esc(clean.toLowerCase()) + '">' + esc(tok) + "</span>";
      }).join("");
      return "<p>" + html + "</p>";
    }).join("");
    var answered = {}, correct = 0;
    ovl.innerHTML = '<div class="qovl-in">' +
      '<div class="qtop"><button class="qback" type="button" id="qnReadBack">› ' + L("رجوع", "Back") + "</button>" +
      '<div><div class="qtitle"><span dir="ltr">' + esc(p.title) + "</span></div>" +
      '<div class="qsub">' + esc(p.titleAr) + " · " + p.level + "</div></div></div>" +
      '<div class="qn-task"><div class="qn-read-text" id="qnReadText">' + paras + "</div>" +
      '<div class="qn-row"><button class="qn-btn gold" type="button" id="qnReadListen">🔊 ' + L("اسمع النص", "Listen") + "</button>" +
      '<button class="qn-btn ghost" type="button" id="qnReadStop">' + L("وقف", "Stop") + "</button></div>" +
      '<div class="qn-gloss" id="qnGloss">' + L("دوس على أي كلمة تشوف معناها وتسمع نطقها.", "Tap any word to see its meaning and hear it.") + "</div></div>" +
      '<h2 class="section-title">' + L("أسئلة الفهم", "Comprehension questions") + "</h2>" +
      p.questions.map(function (q, qi) {
        return '<div class="qn-task"><div class="qn-sent" style="font-size:16px">' + (qi + 1) + ". " + esc(q.q) + "</div>" +
          q.opts.map(function (o, oi) {
            return '<button class="qn-opt" type="button" data-qn-q="' + qi + ":" + oi + '">' + esc(o) + "</button>";
          }).join("") + '<div class="qn-fb" id="qnQFb' + qi + '"></div></div>';
      }).join("") +
      '<div class="qn-fb" id="qnReadScore" style="text-align:center;font-size:16px"></div></div>';
    document.body.appendChild(ovl);
    document.body.style.overflow = "hidden";
    ovl.scrollTop = 0;
    ovl.querySelector("#qnReadBack").addEventListener("click", function () {
      try { speechSynthesis.cancel(); } catch (e) {}
      ovl.remove(); document.body.style.overflow = ""; injectReading();
    });
    ovl.querySelector("#qnReadListen").addEventListener("click", function () {
      try { speechSynthesis.cancel(); } catch (e) {}
      p.paragraphs.forEach(function (para) { say(para, p.level === "A2" ? 0.8 : 0.92); });
    });
    ovl.querySelector("#qnReadStop").addEventListener("click", function () { try { speechSynthesis.cancel(); } catch (e) {} });
    ovl.querySelector("#qnReadText").addEventListener("click", function (e) {
      var w = e.target.closest ? e.target.closest("[data-qn-w]") : null;
      if (!w) return;
      ovl.querySelectorAll(".wd.on").forEach(function (x) { x.classList.remove("on"); });
      w.classList.add("on");
      var word = w.getAttribute("data-qn-w");
      var meaning = gloss[word];
      /* try simple stem variants */
      if (!meaning) {
        ["s", "es", "ed", "ing", "ly"].forEach(function (suf) {
          if (!meaning && word.slice(-suf.length) === suf) meaning = gloss[word.slice(0, -suf.length)];
        });
      }
      ovl.querySelector("#qnGloss").innerHTML = '<b dir="ltr">' + esc(word) + "</b>" +
        (meaning ? " = " + esc(meaning) : " — " + L("الكلمة دي مش في قاموس النص، جرّب تفهمها من السياق.", "Not in this text's glossary — guess it from context."));
      say(word, 0.85);
    });
    ovl.querySelectorAll("[data-qn-q]").forEach(function (b) {
      b.addEventListener("click", function () {
        var parts = b.getAttribute("data-qn-q").split(":"), qi = +parts[0], oi = +parts[1];
        if (answered[qi] !== undefined) return;
        answered[qi] = oi;
        var q = p.questions[qi], ok = oi === q.ans;
        if (ok) correct++;
        ovl.querySelectorAll('[data-qn-q^="' + qi + ':"]').forEach(function (x) {
          var k = +x.getAttribute("data-qn-q").split(":")[1];
          if (k === q.ans) x.classList.add("right");
          else if (k === oi) x.classList.add("wrong");
          x.disabled = true;
        });
        ovl.querySelector("#qnQFb" + qi).innerHTML = (ok ? "✅ " + L("صح. ", "Correct. ") : "❌ " + L("لأ. ", "Not quite. ")) + esc(q.why || "");
        if (Object.keys(answered).length === p.questions.length) {
          var total = p.questions.length, done = readDone(), first = !done[p.id];
          var pass = correct / total >= 0.6;
          if (pass && first) {
            done[p.id] = { score: correct, of: total, at: Date.now() };
            LS.set(READ_KEY, done);
            awardXP(10);
            try { if (typeof markActive === "function") markActive(); } catch (e) {}
          }
          track("reading_complete", { passage: p.id, level: p.level, score: correct, of: total });
          ovl.querySelector("#qnReadScore").innerHTML = "🎉 " + L("جبت " + correct + " من " + total, "You scored " + correct + " of " + total) +
            (pass && first ? " · +10 XP" : pass ? "" : " — " + L("اقرا النص تاني وحاول مرة كمان.", "Read it again and retry."));
        }
      });
    });
  }
  window.qulhaOpenReading = openPassage;

  /* inject reading section whenever Stories renders */
  function hookStories() {
    if (typeof renderStories === "function" && !renderStories.__qnHooked) {
      var orig = renderStories;
      renderStories = function () { var r = orig.apply(null, arguments); try { injectReading(); } catch (e) {} return r; };
      renderStories.__qnHooked = true;
    }
    injectReading();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hookStories);
  else hookStories();
})();
