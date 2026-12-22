/* ============================================================
   Qulha Plus layer (preview v263)
   - Shadowing series (A1 Ep2-5 + A2/B1/B2, 19 episodes, 6 stages, recorded audio)
   - Install prompt (PWA) + iOS instructions, share, deep links
   - Analytics event layer (no new tracker; forwards to existing GA if present)
   - Monetization-ready gate: everything FREE now; Plus can switch on later
   ============================================================ */
(function () {
  "use strict";
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function isEn() { try { return document.documentElement.lang === "en"; } catch (e) { return false; } }
  function L(ar, en) { return isEn() ? en : ar; }

  /* ---------- monetization-ready structure (free first) ---------- */
  window.QULHA_PLAN = {
    tier: "free",
    plus: {
      enabled: false, /* flip later after retention/demand is proven */
      name: "Qulha Plus",
      features: ["all-shadowing", "offline-packs", "speaking-feedback", "certificates", "no-ads"]
    }
  };
  /* Gate check: while Plus is disabled everything is open.
     When enabled later, return true only for Plus users on gated features. */
  window.qulhaGate = function (feature) {
    if (!window.QULHA_PLAN.plus.enabled) return true;
    return window.QULHA_PLAN.tier === "plus" || window.QULHA_PLAN.plus.features.indexOf(feature) < 0;
  };

  /* ---------- analytics event layer (privacy-light, no new tracker) ---------- */
  window.qTrack = function (event, params) {
    try {
      var p = params || {};
      if (window.__QULHA_DEBUG) console.info("[qTrack]", event, p);
      if (typeof window.gtag === "function") window.gtag("event", event, p);
      if (Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({ event: "qulha_" + event }, p));
    } catch (e) {}
  };

  /* ---------- styles ---------- */
  var css = document.createElement("style");
  css.textContent = [
    "@media (min-width:900px){main{max-width:700px}}",
    ":focus-visible{outline:3px solid var(--gold);outline-offset:2px;border-radius:6px}",
    ".tab{min-height:52px}.btn,.btn-go,.wlisten,.wdel{min-height:44px}",
    ".qplus-card{background:linear-gradient(135deg,var(--navy),var(--navy2));color:#fff;border-radius:var(--radius);padding:16px;margin:0 0 14px;cursor:pointer;border:1px solid rgba(227,182,75,.45)}",
    ".qplus-card h3{margin:0 0 4px;font-size:17px}.qplus-card p{margin:0;font-size:13px;opacity:.88;line-height:1.7}",
    ".qplus-chips{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}.qplus-chips span{background:rgba(227,182,75,.18);color:var(--gold);border:1px solid rgba(227,182,75,.5);border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700}",
    ".qovl{position:fixed;inset:0;background:var(--cream,#f6f3ea);z-index:9000;overflow:auto;-webkit-overflow-scrolling:touch}",
    "[data-theme=dark] .qovl{background:#0b1a2e}",
    ".qovl-in{max-width:700px;margin:0 auto;padding:16px 14px 60px}",
    ".qtop{display:flex;align-items:center;gap:10px;margin-bottom:12px}",
    ".qback{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:9px 14px;font:inherit;font-weight:700;cursor:pointer;min-height:44px}",
    ".qtitle{font-size:19px;font-weight:800;color:var(--ink)}",
    ".qsub{font-size:13px;color:var(--muted);line-height:1.7}",
    ".qltabs{display:flex;gap:8px;margin:12px 0}",
    ".qltab{flex:1;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:11px;font:inherit;font-weight:800;cursor:pointer;min-height:48px}",
    ".qltab.on{background:var(--navy);color:var(--gold);border-color:var(--navy)}",
    ".qep{display:flex;gap:12px;align-items:center;width:100%;text-align:start;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;margin:0 0 10px;font:inherit;cursor:pointer;color:var(--ink)}",
    ".qep-n{flex:0 0 auto;width:44px;height:44px;border-radius:50%;background:var(--chip);color:var(--chip-ink);display:flex;align-items:center;justify-content:center;font-weight:800}",
    ".qep.done .qep-n{background:var(--ok-bg);color:var(--ok-ink)}",
    ".qep img.qthumb{flex:0 0 auto;width:84px;height:48px;object-fit:cover;border-radius:10px;border:1px solid var(--line)}",
    ".qhero{width:100%;border-radius:16px;border:1px solid var(--line);display:block;margin:0 0 12px}",
    ".qhostrow{display:flex;gap:12px;align-items:stretch;margin:0 0 12px}.qhostrow img{width:104px;object-fit:cover;border-radius:14px;border:1px solid var(--line)}.qhostrow .qline{flex:1;margin:0}",
    ".qep b{display:block;font-size:15px}.qep small{color:var(--muted);font-size:12.5px;line-height:1.6}",
    ".qstage{display:flex;gap:4px;margin:14px 0}",
    ".qstage span{flex:1;text-align:center;font-size:11px;font-weight:700;color:var(--muted);padding:7px 2px;border-radius:8px;background:var(--surface2)}",
    ".qstage span.on{background:var(--navy);color:var(--gold)}",
    ".qstage span.done{background:var(--ok-bg);color:var(--ok-ink)}",
    ".qline{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:0 0 8px;color:var(--ink)}",
    ".qline.now{border-color:var(--gold);box-shadow:0 0 0 2px rgba(227,182,75,.35)}",
    ".qline .who{font-size:11.5px;font-weight:800;color:var(--gold2)}",
    ".qline .en{font-size:17px;font-weight:600;line-height:1.55;direction:ltr;text-align:left}",
    ".qline .ar{font-size:13.5px;color:var(--muted);margin-top:3px}",
    ".qline.mine{border-style:dashed}",
    ".qctl{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}",
    ".qbtn{border:0;border-radius:12px;padding:12px 16px;font:inherit;font-weight:800;cursor:pointer;min-height:48px;background:var(--navy);color:#fff}",
    ".qbtn.gold{background:linear-gradient(180deg,var(--gold),var(--gold2));color:#2a1e00}",
    ".qbtn.ghost{background:var(--card);color:var(--ink);border:1px solid var(--line)}",
    ".qbtn[disabled]{opacity:.5;cursor:default}",
    ".qnote{background:var(--ex-bg);border:1px solid var(--ex-line);color:var(--ex-ink);border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.7;margin:10px 0}",
    ".qtog{display:flex;gap:8px;align-items:center;font-size:13px;color:var(--muted);margin:8px 0}",
    ".qmodal{position:fixed;inset:0;background:rgba(8,24,40,.72);z-index:9500;display:flex;align-items:center;justify-content:center;padding:18px}",
    ".qmodal-card{background:var(--card);color:var(--ink);border-radius:18px;padding:20px;width:100%;max-width:420px;max-height:88vh;overflow:auto}",
    ".qmodal-card h3{margin:0 0 8px;font-size:17px}.qmodal-card p{font-size:14px;line-height:1.8;color:var(--muted)}",
    ".qinstall{position:fixed;inset-inline:12px;bottom:calc(env(safe-area-inset-bottom) + 76px);z-index:8000;max-width:520px;margin:0 auto;background:var(--navy);color:#fff;border:1px solid rgba(227,182,75,.55);border-radius:16px;padding:14px;box-shadow:0 14px 40px rgba(0,0,0,.35)}",
    ".qinstall b{display:block;margin-bottom:2px}.qinstall p{margin:0;font-size:12.5px;opacity:.88;line-height:1.6}",
    ".qinstall .row{display:flex;gap:8px;margin-top:10px}",
    ".qgroup{font-size:13px;font-weight:800;color:var(--muted);margin:16px 2px 8px}",
    ".qguest{width:100%;margin-top:10px;background:transparent;border:1px solid var(--line);color:var(--ink);border-radius:12px;padding:12px;font:inherit;font-weight:700;cursor:pointer;min-height:48px}",
    ".on-logo{width:72px;height:72px;border-radius:18px;display:block;margin:0 auto 10px}",
    ".qvidtabs{display:flex;gap:8px;margin:12px 0 4px}",
    ".qvidtab{flex:1;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:11px;font:inherit;font-weight:800;cursor:pointer;min-height:48px}",
    ".qvidtab.on{background:var(--navy);color:var(--gold);border-color:var(--navy)}",
    ".qvidwrap{position:relative;width:100%;aspect-ratio:16/9;background:#0d2340;border-radius:16px;overflow:hidden;border:1px solid var(--line);margin:10px 0}",
    ".qvidwrap iframe{position:absolute;inset:0;width:100%;height:100%;border:0}",
    ".qvidsoon{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;height:100%;color:#fff;text-align:center;padding:20px}",
    ".qvidsoon .big{font-size:44px}.qvidsoon b{font-size:17px}.qvidsoon span{opacity:.85;font-size:13.5px;line-height:1.7}",
    ".qvidlink{display:inline-block;margin-top:4px;color:var(--gold2);font-weight:800}",
  ].join("\n");
  document.head.appendChild(css);

  /* ---------- share ---------- */
  window.qShare = function (text, url) {
    var u = url || (location.origin + location.pathname);
    var msg = text + "\n" + u;
    window.qTrack("share_click", { method: navigator.share ? "native" : "fallback" });
    if (navigator.share) { navigator.share({ title: "قولها Qulha", text: text, url: u }).catch(function () {}); return; }
    showModal(
      "<h3>" + L("شارك قولها", "Share Qulha") + "</h3>" +
      '<div class="qctl" style="flex-direction:column">' +
      '<a class="qbtn gold" style="text-align:center;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(msg) + '">' + L("شارك على واتساب", "Share on WhatsApp") + "</a>" +
      '<button class="qbtn ghost" type="button" id="qCopyLink">' + L("انسخ الرابط", "Copy link") + "</button></div>",
      function (card) {
        var b = card.querySelector("#qCopyLink");
        if (b) b.addEventListener("click", function () {
          function done() { b.textContent = L("اتنسخ ✓", "Copied ✓"); }
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(done, done);
          else { var ta = document.createElement("textarea"); ta.value = msg; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); done(); }
        });
      }
    );
  };

  /* ---------- modal helper ---------- */
  function showModal(html, wire) {
    closeModal();
    var m = document.createElement("div");
    m.className = "qmodal"; m.id = "qModal";
    m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    m.innerHTML = '<div class="qmodal-card">' + html +
      '<button class="qbtn ghost" type="button" id="qModalClose" style="width:100%;margin-top:8px">' + L("إغلاق", "Close") + "</button></div>";
    document.body.appendChild(m);
    m.addEventListener("click", function (e) { if (e.target === m) closeModal(); });
    m.querySelector("#qModalClose").addEventListener("click", closeModal);
    if (wire) wire(m.querySelector(".qmodal-card"));
    var f = m.querySelector("button,a"); if (f) try { f.focus(); } catch (e) {}
    return m;
  }
  function closeModal() { var m = document.getElementById("qModal"); if (m) m.remove(); }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  /* ---------- locked level: offer placement shortcut ---------- */
  window.__qulhaLockedLevel = function (n) {
    var names = { 2: "A2", 3: "B1", 4: "B2", 5: "C1" };
    window.qTrack("locked_level_tap", { level: names[n] || n });
    showModal(
      "<h3>🔒 " + L("المستوى ده لسه مقفول", "This level is locked") + "</h3>" +
      "<p>" + L("بيفتح لما تعدّي الاختبار النهائي في المستوى اللي قبله. ولو إنت أصلاً مستواك أعلى، اعمل اختبار تحديد المستوى وهيفتح لك المستوى المناسب على طول من غير ما تبدأ من الصفر.",
        "It opens when you pass the previous level's final test. If your level is already higher, take the placement test and it will open the right level straight away.") + "</p>" +
      '<div class="qctl" style="flex-direction:column">' +
      '<button class="qbtn gold" type="button" id="qGoPlace">' + L("اعمل اختبار تحديد المستوى", "Take the placement test") + "</button>" +
      '<button class="qbtn ghost" type="button" id="qGoShadow">' + L("أو جرّب الشادوينج (مفتوح لكل المستويات)", "Or try Shadowing (open for all levels)") + "</button></div>",
      function (card) {
        card.querySelector("#qGoPlace").addEventListener("click", function () {
          closeModal(); window.qTrack("placement_start", { from: "locked_level" });
          if (typeof window.openPlacement === "function") window.openPlacement();
          else { var b = document.querySelector("[data-place]"); if (b) b.click(); }
        });
        card.querySelector("#qGoShadow").addEventListener("click", function () { closeModal(); openShadowing(); });
      }
    );
  };

  /* ============================================================
     Shadowing series
     ============================================================ */
  var SH_DONE_KEY = "qulha.shadowing.done";
  function shDone() { return LS.get(SH_DONE_KEY, {}); }
  function shMarkDone(id) { var d = shDone(); var first = !d[id]; d[id] = Date.now(); LS.set(SH_DONE_KEY, d); return first; }
  var FEMALE = { Mona: 1, Anna: 1 };
  var RATE = { A1: 0.8, A2: 0.85, B1: 0.95, B2: 1.0 };
  var player = null; /* {ep, stage, idx, playing, timer, role, pass, slow, showText, showAr, rec, chunks} */

  function pickVoices() {
    var vs = [];
    try { vs = window.speechSynthesis.getVoices() || []; } catch (e) {}
    var en = vs.filter(function (v) { return /^en/i.test(v.lang); });
    function score(v, female) {
      var s = 0, n = (v.name || "").toLowerCase();
      if (/en[-_]us/i.test(v.lang)) s += 4;
      if (/natural|neural|google|microsoft/.test(n)) s += 3;
      if (female && /female|zira|aria|jenny|samantha|google us english/.test(n)) s += 5;
      if (!female && /male|david|guy|christopher|daniel/.test(n)) s += 5;
      return s;
    }
    function best(female) {
      var b = null, bs = -1;
      en.forEach(function (v) { var s = score(v, female); if (s > bs) { bs = s; b = v; } });
      return b;
    }
    return { male: best(false), female: best(true), any: en[0] || null };
  }
  var lineAudio = null;
  function speakLine(text, speaker, rate, onend, audioSrc) {
    /* recorded line audio (lazy-loaded, not in SW shell); TTS fallback */
    if (audioSrc) {
      try {
        if (lineAudio) { try { lineAudio.pause(); } catch (e) {} }
        lineAudio = new Audio(audioSrc);
        lineAudio.playbackRate = (player && player.slow) ? 0.75 : 1;
        var doneA = false;
        var finA = function () { if (!doneA) { doneA = true; if (onend) onend(); } };
        lineAudio.onended = finA;
        lineAudio.onerror = function () { if (!doneA) { doneA = true; speakLine(text, speaker, rate, onend, null); } };
        var pr = lineAudio.play();
        if (pr && pr.catch) pr.catch(function () { if (!doneA) { doneA = true; speakLine(text, speaker, rate, onend, null); } });
        setTimeout(finA, Math.max(6000, text.length * 220));
        return;
      } catch (e) {}
    }
    if (!("speechSynthesis" in window)) { if (onend) setTimeout(onend, 600); return; }
    var vs = pickVoices();
    var u = new SpeechSynthesisUtterance(text);
    var v = FEMALE[speaker] ? (vs.female || vs.any) : (vs.male || vs.any);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-US";
    u.rate = rate;
    u.pitch = FEMALE[speaker] ? 1.08 : 0.94;
    var done = false;
    function fin() { if (!done) { done = true; if (onend) onend(); } }
    u.onend = fin; u.onerror = fin;
    /* safety: some devices never fire onend */
    setTimeout(fin, Math.max(2500, text.length * 160 / rate));
    try { window.speechSynthesis.speak(u); } catch (e) { fin(); }
  }
  function stopSpeech() { try { window.speechSynthesis.cancel(); } catch (e) {} try { if (lineAudio) lineAudio.pause(); } catch (e) {} }

  var STAGES = [
    { id: "intro", ar: "المقدمة", en: "Intro" },
    { id: "listen", ar: "اسمع", en: "Listen" },
    { id: "repeat", ar: "اسمع وكرر", en: "Repeat" },
    { id: "shadow", ar: "شادوينج", en: "Shadow" },
    { id: "yourturn", ar: "دورك", en: "Your turn" },
    { id: "outro", ar: "الختام", en: "Outro" }
  ];


  /* v263: YouTube video inside the episode (real IDs only; null = coming soon) */
  var A1_EP1_YT = "PeBDtaFrCiY";
  function ytEmbed(id, title) {
    return '<div class="qvidwrap"><iframe src="https://www.youtube-nocookie.com/embed/' + id +
      '?rel=0" title="' + esc(title) + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" ' +
      'allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
  }
  function videoHtml(ep) {
    if (ep.youtubeId) {
      return '<div class="qnote">' + L("ده فيديو الحلقة الكامل من قناة «الباشمترجم English» على يوتيوب، شغّله هنا على طول. وبعد ما تشوفه، ارجع لتبويب «التدريب» وكمل المراحل الستة بصوتك.",
        "This is the full episode video from the channel on YouTube — play it right here, then switch back to Practice for the six steps.") + "</div>" +
        ytEmbed(ep.youtubeId, ep.title) +
        '<a class="qvidlink" href="https://youtu.be/' + ep.youtubeId + '" target="_blank" rel="noopener">' +
        L("افتح على يوتيوب ↗", "Open on YouTube ↗") + "</a>";
    }
    return '<div class="qvidwrap"><div class="qvidsoon"><div class="big">🎬</div><b>' +
      L("فيديو الحلقة جاي قريب", "Episode video coming soon") + "</b><span>" +
      L("الحلقة دي لسه ما نزلتش فيديو على يوتيوب، هتظهر هنا أول ما تنزل. لحد ما تنزل، اتدرب عليها دلوقتي بالصوت المسجل في تبويب «التدريب».",
        "This episode is not on YouTube yet; it will appear here once published. Meanwhile, practise with the recorded audio in the Practice tab.") +
      "</span></div></div>";
  }
  function viewTabs() {
    return '<div class="qvidtabs" role="tablist">' +
      '<button class="qvidtab' + (player.view !== "video" ? " on" : "") + '" type="button" data-qview="practice">🎧 ' + L("التدريب", "Practice") + "</button>" +
      '<button class="qvidtab' + (player.view === "video" ? " on" : "") + '" type="button" data-qview="video">🎬 ' + L("شوف الفيديو", "Watch video") + "</button></div>";
  }

  function openShadowing(level, epId) {
    var data = window.QULHA_SHADOWING || [];
    closeShadowing();
    var ovl = document.createElement("div");
    ovl.className = "qovl"; ovl.id = "qShadowOvl";
    ovl.setAttribute("role", "dialog"); ovl.setAttribute("aria-label", L("سلسلة الشادوينج", "Shadowing series"));
    document.body.appendChild(ovl);
    document.body.style.overflow = "hidden";
    window.qTrack("shadowing_open", { level: level || "A1" });
    if (epId) {
      var ep = data.filter(function (e) { return e.id === epId; })[0];
      if (ep) { renderEpisode(ovl, ep); return; }
    }
    renderSeries(ovl, level || "A1");
  }
  function closeShadowing() {
    stopPlayer();
    var o = document.getElementById("qShadowOvl");
    if (o) o.remove();
    document.body.style.overflow = "";
  }
  window.qulhaOpenShadowing = openShadowing;

  function renderSeries(ovl, level) {
    var data = window.QULHA_SHADOWING || [];
    var done = shDone();
    var eps = data.filter(function (e) { return e.level === level; });
    ovl.innerHTML = '<div class="qovl-in">' +
      '<div class="qtop"><button class="qback" type="button" id="qShClose">› ' + L("رجوع", "Back") + '</button>' +
      '<div><div class="qtitle">🎧 ' + L("الشادوينج", "Shadowing") + '</div>' +
      '<div class="qsub">' + L("اسمع، كرر، وبعدين اتكلم مع الشخصيات في نفس الوقت. كل حلقة حوالي ٥ دقايق ومن غير موسيقى — ومفتوحة لكل المستويات من غير قفل.",
        "Listen, repeat, then speak along with the characters. Each episode is about 5 minutes, no music, and open for every level.") + "</div></div></div>" +
      '<div class="qltabs" role="tablist">' + ["A1", "A2", "B1", "B2"].map(function (lv) {
        return '<button class="qltab' + (lv === level ? " on" : "") + '" type="button" data-qlv="' + lv + '">' + lv + "</button>";
      }).join("") + "</div>" +
      eps.map(function (e) {
        var d = done[e.id];
        return '<button class="qep' + (d ? " done" : "") + '" type="button" data-qep="' + e.id + '">' +
          (e.img ? '<img class="qthumb" src="' + e.img + '" alt="" loading="lazy">' : '<span class="qep-n">' + (d ? "✓" : e.num) + "</span>") +
          "<span style=\"flex:1;min-width:0\"><b>" + esc(e.arTitle) + ' · <span dir="ltr">' + esc(e.title) + "</span></b>" +
          "<small>" + esc(e.speakers.join(" & ")) + " · " + esc(e.focus) + (e.introAudio ? " · 🎙 " + L("صوت مسجل", "recorded voice") : "") + (e.youtubeId ? " · 🎬 " + L("فيه فيديو", "video inside") : "") + " · " + L("حوالي ٥ دقايق", "~5 min") + (d ? " · " + L("خلصتها قبل كده", "completed") : "") + "</small></span>" +
          '<span aria-hidden="true">‹</span></button>';
      }).join("") +
      (level === "A1" ? '<div class="qnote">' + L("الحلقة الأولى من A1 (التحيات: أول ٥ كلمات تحية) موجودة على يوتيوب دلوقتي، وهنضيفها هنا بصوتها المسجل قريب. ابدأ من الحلقة التانية «العيلة والبيت».",
        "A1 Episode 1 (greetings) is on YouTube for now; it will join here with recorded audio soon. Start with Episode 2.") +
        "</div>" + ytEmbed(A1_EP1_YT, "A1 Episode 1") : "") +
      '<div class="qnote">' + L("مش عارف تبدأ من أي مستوى؟ A1 أبطأ وأبسط حاجة للمبتدئين، A2 هادية وواضحة، B1 قريبة من الطبيعي، B2 طبيعية مع ربط الكلمات. كل الحلقات بصوت الشخصيات المسجل الحقيقي. جرّب حلقة، ولو سهلة عليك اطلع للمستوى اللي بعده.",
        "Not sure where to start? A1 is slowest and simplest, A2 slow and clear, B1 near-natural, B2 natural with connected speech. Every episode uses the characters' real recorded voices.") + "</div></div>";
    ovl.querySelector("#qShClose").addEventListener("click", closeShadowing);
    ovl.querySelectorAll("[data-qlv]").forEach(function (b) {
      b.addEventListener("click", function () { renderSeries(ovl, b.getAttribute("data-qlv")); });
    });
    ovl.querySelectorAll("[data-qep]").forEach(function (b) {
      b.addEventListener("click", function () {
        var ep = data.filter(function (e) { return e.id === b.getAttribute("data-qep"); })[0];
        if (ep) renderEpisode(ovl, ep);
      });
    });
    ovl.scrollTop = 0;
  }

  function stopPlayer() {
    if (!player) return;
    player.playing = false;
    if (player.timer) clearTimeout(player.timer);
    if (player.rec) { try { player.rec.stop(); } catch (e) {} player.rec = null; }
    stopSpeech();
  }

  function renderEpisode(ovl, ep) {
    stopPlayer();
    player = { ep: ep, stage: 0, idx: -1, playing: false, timer: null, role: ep.speakers[1] || ep.speakers[0],
      pass: 1, slow: false, view: "practice", showText: true, showAr: false, rec: null, chunks: [], recUrl: null };
    window.qTrack("shadowing_episode_open", { episode: ep.id, level: ep.level });
    drawEpisode(ovl);
  }

  function stageBar() {
    return '<div class="qstage">' + STAGES.map(function (s, i) {
      return '<span class="' + (i === player.stage ? "on" : (i < player.stage ? "done" : "")) + '">' + L(s.ar, s.en) + "</span>";
    }).join("") + "</div>";
  }
  function lineHtml(l, i, opts) {
    opts = opts || {};
    var mine = opts.mine;
    return '<div class="qline' + (player.idx === i ? " now" : "") + (mine ? " mine" : "") + '" data-qline="' + i + '">' +
      '<div class="who">' + esc(l.s) + (mine ? " · " + L("ده دورك، قولها بصوت عالي", "your line — say it out loud") : "") + "</div>" +
      (opts.hideText ? '<div class="en" aria-hidden="true">···</div>'
        : '<div class="en">' + esc(l.t) + "</div>" +
          (player.showAr && l.ar ? '<div class="ar">' + esc(l.ar) + "</div>" : "")) +
      "</div>";
  }
  function rateNow() { return (RATE[player.ep.level] || 0.9) * (player.slow ? 0.7 : 1); }

  function drawEpisode(ovl) {
    var ep = player.ep, st = STAGES[player.stage].id;
    var head = '<div class="qovl-in">' +
      '<div class="qtop"><button class="qback" type="button" id="qEpBack">› ' + L("الحلقات", "Episodes") + '</button>' +
      '<div><div class="qtitle">' + ep.level + " · " + esc(ep.arTitle) + '</div>' +
      '<div class="qsub"><span dir="ltr">' + esc(ep.title) + "</span> · " + esc(ep.speakers.join(" & ")) + " · " + esc(ep.focus) + "</div></div></div>" +
      viewTabs() + (player.view === "video" ? "" : stageBar());
    var body = "";
    if (player.view === "video") { body = videoHtml(ep); } else 
    if (st === "intro") {
      body = '<div class="qnote">' + L("أهلاً بيك في حلقة الشادوينج. هنمشي ٦ خطوات: تسمع المشهد كله، تكرر كل جملة، تتكلم مع الشخصيات، وبعدين تاخد دور واحد منهم.",
        "Welcome. Six steps: listen to the scene, repeat each line, speak along, then take a role.") + "</div>" +
        (ep.img ? '<img class="qhero" src="' + ep.img + '" alt="' + esc(ep.arTitle) + '">' : "") +
        '<div class="qhostrow"><img src="img/shadow/host.jpg" alt="Abdalrahman">' +
        '<div class="qline"><div class="who">Abdalrahman 🎙</div><div class="en">' + esc(ep.introText || ("Welcome to Qulha English. Today's topic is: " + ep.title + ". First, just listen.")) + "</div></div></div>" +
        ctl([["play", "▶ " + L("اسمع المقدمة", "Play intro"), "gold"], ["next", L("ابدأ الاستماع ›", "Start listening ›"), ""]]);
    } else if (st === "listen") {
      body = '<div class="qnote">' + L("اسمع المشهد كله من غير ما تقرا. ركّز في المعنى والإيقاع بس.", "Listen to the whole scene without reading. Focus on meaning and rhythm.") + "</div>" +
        ep.lines.map(function (l, i) { return lineHtml(l, i, { hideText: true }); }).join("") +
        ctl([["play", "▶ " + L("شغّل المشهد", "Play scene"), "gold"], ["stop", "⏸ " + L("وقف", "Stop"), "ghost"], ["next", L("الخطوة الجاية ›", "Next step ›"), ""]]) + speedTog();
    } else if (st === "repeat") {
      body = '<div class="qnote">' + L("كل جملة هتتقال مرتين، وبعد كل مرة في سكتة عشان تكرر بصوت عالي. ما تهمسش — قولها زيهم بالظبط.",
        "Each line plays twice with a pause for you to repeat out loud.") +
        (ep.note ? "<br>💡 " + esc(ep.note) : "") + "</div>" +
        ep.lines.map(function (l, i) { return lineHtml(l, i, {}); }).join("") +
        ctl([["play", "▶ " + L("ابدأ التكرار", "Start repeating"), "gold"], ["stop", "⏸ " + L("وقف", "Stop"), "ghost"], ["next", L("الخطوة الجاية ›", "Next step ›"), ""]]) +
        speedTog() + arTog(ep);
    } else if (st === "shadow") {
      var hide = player.pass === 2 && !player.showText;
      body = '<div class="qnote">' + L("اتكلم مع " + ep.speakers.join(" و") + " في نفس الوقت، متأخر عنهم بنص ثانية، وما توقفش. المرة الأولى بالنص، والتانية من غيره.",
        "Speak along with the characters, half a second behind, and do not stop. First pass with text, second without.") + "</div>" +
        '<div class="qtog"><b>' + L("المرة", "Pass") + " " + player.pass + " / 2</b>" +
        '<label><input type="checkbox" id="qShowText"' + (player.showText ? " checked" : "") + "> " + L("إظهار النص", "Show text") + "</label></div>" +
        ep.lines.map(function (l, i) { return lineHtml(l, i, { hideText: hide }); }).join("") +
        ctl([["play", "▶ " + L("ابدأ الشادوينج", "Start shadowing"), "gold"], ["stop", "⏸ " + L("وقف", "Stop"), "ghost"], ["next", L("الخطوة الجاية ›", "Next step ›"), ""]]) + speedTog();
    } else if (st === "yourturn") {
      body = '<div class="qnote">' + L("اختار دورك. صوت الشخصية التانية هيتكلم، وجملك إنت هتظهر عشان تقولها بنفسك. تقدر تسجّل صوتك وتقارن.",
        "Pick your role. The other character speaks; your lines appear for you to say. You can record and compare.") + "</div>" +
        '<div class="qltabs">' + ep.speakers.map(function (s) {
          return '<button class="qltab' + (player.role === s ? " on" : "") + '" type="button" data-qrole="' + esc(s) + '">' + L("أنا ", "I am ") + esc(s) + "</button>";
        }).join("") + "</div>" +
        ep.lines.map(function (l, i) { return lineHtml(l, i, { mine: l.s === player.role }); }).join("") +
        ctl([["play", "▶ " + L("ابدأ دورك", "Start your turn"), "gold"], ["stop", "⏸ " + L("وقف", "Stop"), "ghost"],
             ["rec", "🎙 " + L("سجّل صوتك", "Record yourself"), "ghost"], ["next", L("الختام ›", "Finish ›"), ""]]) +
        '<div id="qRecBox"></div>' + speedTog();
    } else if (st === "outro") {
      var first = shMarkDone(ep.id);
      if (first) {
        try { if (typeof window.qulhaAddCardXP === "function") window.qulhaAddCardXP(2); } catch (e) {} /* +20 XP */
        try { if (typeof window.markActive === "function") window.markActive(); } catch (e) {}
        window.qTrack("shadowing_complete", { episode: ep.id, level: ep.level });
        maybeShowInstall("shadowing_complete");
      }
      body = '<div class="qnote" style="text-align:center;font-size:16px">🎉 ' +
        L("برافو! خلصت حلقة «" + ep.arTitle + "»" + (first ? " وكسبت ٢٠ XP." : ".") + " كررها تاني النهاردة عشان تثبت.",
          "Great job! You finished this episode" + (first ? " and earned 20 XP." : ".") + " Practise it again today.") + "</div>" +
        '<div class="qline"><div class="who">Abdalrahman</div><div class="en">Great job! Practise it again today. See you in the next episode.</div></div>' +
        ctl([["again", "↻ " + L("العبها تاني", "Play again"), "gold"], ["share", "↗ " + L("شارك إنجازك", "Share your achievement"), "ghost"], ["list", L("باقي الحلقات", "More episodes"), ""]]);
    }
    ovl.innerHTML = head + body + "</div>";
    ovl.scrollTop = 0;
    wireEpisode(ovl);
  }
  function ctl(btns) {
    return '<div class="qctl">' + btns.map(function (b) {
      return '<button class="qbtn ' + b[2] + '" type="button" data-qact="' + b[0] + '">' + b[1] + "</button>";
    }).join("") + "</div>";
  }
  function speedTog() {
    return '<div class="qtog"><label><input type="checkbox" id="qSlow"' + (player.slow ? " checked" : "") + "> 🐢 " +
      L("سرعة أبطأ", "Slower speed") + "</label></div>";
  }
  function arTog(ep) {
    if (!ep.lines.some(function (l) { return l.ar; })) return "";
    return '<div class="qtog"><label><input type="checkbox" id="qShowAr"' + (player.showAr ? " checked" : "") + "> " +
      L("إظهار الترجمة", "Show translation") + "</label></div>";
  }
  function highlight(ovl, i) {
    player.idx = i;
    ovl.querySelectorAll("[data-qline]").forEach(function (el) {
      el.classList.toggle("now", +el.getAttribute("data-qline") === i);
    });
    var el = ovl.querySelector('[data-qline="' + i + '"]');
    if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  function playSequence(ovl, mode) {
    stopPlayer(); player.playing = true;
    var ep = player.ep, i = 0;
    window.qTrack("shadowing_stage_play", { episode: ep.id, stage: STAGES[player.stage].id });
    function gap(ms, cb) { player.timer = setTimeout(function () { if (player.playing) cb(); }, ms); }
    function step() {
      if (!player.playing) return;
      if (i >= ep.lines.length) {
        player.playing = false; highlight(ovl, -1);
        if (mode === "shadow" && player.pass === 1) {
          player.pass = 2; player.showText = false;
          drawEpisode(ovl);
        }
        return;
      }
      var l = ep.lines[i];
      highlight(ovl, i);
      if (mode === "yourturn" && l.s === player.role) {
        gap(Math.max(2200, l.t.length * 130), function () { i++; step(); });
        return;
      }
      if (mode === "repeat") {
        speakLine(l.t, l.s, rateNow(), function () {
          if (!player.playing) return;
          gap(Math.max(1800, l.t.length * 110), function () {
            speakLine(l.t, l.s, rateNow(), function () {
              if (!player.playing) return;
              gap(Math.max(2200, l.t.length * 130), function () { i++; step(); });
            }, l.audio);
          });
        }, l.audio);
        return;
      }
      speakLine(l.t, l.s, rateNow(), function () {
        if (!player.playing) return;
        gap(mode === "shadow" ? 250 : 450, function () { i++; step(); });
      }, l.audio);
    }
    step();
  }
  function wireEpisode(ovl) {
    ovl.querySelector("#qEpBack").addEventListener("click", function () { stopPlayer(); renderSeries(ovl, player.ep.level); });
    ovl.querySelectorAll("[data-qview]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-qview");
        if (v === player.view) return;
        stopPlayer(); player.view = v;
        if (v === "video") window.qTrack("shadowing_video_open", { episode: player.ep.id, has_video: !!player.ep.youtubeId });
        drawEpisode(ovl);
      });
    });
    ovl.querySelectorAll("[data-qrole]").forEach(function (b) {
      b.addEventListener("click", function () { player.role = b.getAttribute("data-qrole"); drawEpisode(ovl); });
    });
    var slow = ovl.querySelector("#qSlow");
    if (slow) slow.addEventListener("change", function () { player.slow = slow.checked; });
    var st = ovl.querySelector("#qShowText");
    if (st) st.addEventListener("change", function () { player.showText = st.checked; drawEpisode(ovl); });
    var sa = ovl.querySelector("#qShowAr");
    if (sa) sa.addEventListener("change", function () { player.showAr = sa.checked; drawEpisode(ovl); });
    ovl.querySelectorAll("[data-qact]").forEach(function (b) {
      b.addEventListener("click", function () {
        var act = b.getAttribute("data-qact"), stage = STAGES[player.stage].id;
        if (act === "next") { stopPlayer(); player.stage = Math.min(STAGES.length - 1, player.stage + 1); player.idx = -1; drawEpisode(ovl); }
        else if (act === "stop") { stopPlayer(); highlight(ovl, -1); }
        else if (act === "again") { stopPlayer(); player.stage = 0; player.pass = 1; player.showText = true; drawEpisode(ovl); }
        else if (act === "list") { stopPlayer(); renderSeries(ovl, player.ep.level); }
        else if (act === "share") {
          window.qShare(L("خلصت حلقة شادوينج «" + player.ep.arTitle + "» على تطبيق قولها 🎧 جرّبه إنت كمان:",
            "I finished a shadowing episode on Qulha 🎧 Try it:"),
            location.origin + location.pathname + "?go=shadow-" + player.ep.id);
        }
        else if (act === "rec") toggleRecord(ovl, b);
        else if (act === "play") {
          if (stage === "intro") {
            stopSpeech();
            speakLine(player.ep.introText || "Welcome to Ool-ha English. First, just listen.", "Omar", 0.92, null, player.ep.introAudio || null);
          } else playSequence(ovl, stage);
        }
      });
    });
  }
  function toggleRecord(ovl, btn) {
    var box = ovl.querySelector("#qRecBox");
    if (player.rec) { try { player.rec.stop(); } catch (e) {} return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      if (box) box.innerHTML = '<div class="qnote">' + L("المتصفح ده مش بيدعم التسجيل. جرّب كروم على الموبايل أو الكمبيوتر.", "Recording is not supported in this browser. Try Chrome.") + "</div>";
      return;
    }
    if (box) box.innerHTML = '<div class="qnote">' + L("هنطلب إذن الميكروفون عشان تسجل صوتك، والتسجيل على جهازك بس", "We will ask for microphone permission to record your voice; the recording stays on your device only.") + "</div>";
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      player.chunks = [];
      var rec = new MediaRecorder(stream);
      player.rec = rec;
      rec.ondataavailable = function (e) { if (e.data.size) player.chunks.push(e.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        player.rec = null;
        btn.textContent = "🎙 " + L("سجّل صوتك", "Record yourself");
        var blob = new Blob(player.chunks, { type: rec.mimeType || "audio/webm" });
        if (player.recUrl) URL.revokeObjectURL(player.recUrl);
        player.recUrl = URL.createObjectURL(blob);
        if (box) box.innerHTML = '<div class="qnote">' + L("اسمع تسجيلك وقارنه بالمشهد:", "Listen to your recording and compare:") +
          '<br><audio controls src="' + player.recUrl + '" style="width:100%;margin-top:8px"></audio></div>';
        window.qTrack("shadowing_record", { episode: player.ep.id });
      };
      rec.start();
      btn.textContent = "⏹ " + L("وقف التسجيل", "Stop recording");
      if (box) box.innerHTML = '<div class="qnote">🔴 ' + L("بيسجّل… اتكلم دلوقتي، واضغط «وقف التسجيل» لما تخلص.", "Recording… speak now, then tap stop.") + "</div>";
    }).catch(function () {
      if (box) box.innerHTML = '<div class="qnote">' + L("مش قادر أوصل للمايك. لو رفضت الإذن أو ما ظهرش: دوس علامة القفل جنب لينك الموقع، اختار الأذونات، فعّل الميكروفون «سماح»، وبعدين حدّث الصفحة وجرّب تاني.",
        "Microphone access was blocked. Allow it in site settings and try again.") + "</div>";
    });
  }

  /* ============================================================
     Install prompt (after first value, dismissible, remembered)
     ============================================================ */
  var deferredInstall = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferredInstall = e; });
  window.addEventListener("appinstalled", function () {
    window.qTrack("install_accepted", {});
    LS.set("qulha.install.done", 1);
    var el = document.getElementById("qInstall"); if (el) el.remove();
  });
  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }
  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent); }
  function maybeShowInstall(reason) {
    if (isStandalone() || LS.get("qulha.install.done", 0)) return;
    var dismissed = LS.get("qulha.install.dismissed", 0);
    if (dismissed && Date.now() - dismissed < 14 * 86400000) return;
    if (document.getElementById("qInstall")) return;
    if (!deferredInstall && !isIOS()) return; /* nothing actionable to offer */
    var el = document.createElement("div");
    el.className = "qinstall"; el.id = "qInstall";
    el.innerHTML = "<b>📲 " + L("ثبّت تطبيق قولها على موبايلك", "Install Qulha on your phone") + "</b>" +
      "<p>" + L("هيفتح زي أي تطبيق، ويشتغل من غير نت، وتقدمك محفوظ.", "Opens like an app, works offline, progress saved.") + "</p>" +
      '<div class="row"><button class="qbtn gold" type="button" id="qInstallGo" style="flex:1">' + L("ثبّت التطبيق", "Install app") + "</button>" +
      '<button class="qbtn ghost" type="button" id="qInstallNo">' + L("بعدين", "Later") + "</button></div>";
    document.body.appendChild(el);
    window.qTrack("install_prompt_shown", { reason: reason || "", platform: isIOS() ? "ios" : "android" });
    el.querySelector("#qInstallNo").addEventListener("click", function () {
      LS.set("qulha.install.dismissed", Date.now());
      window.qTrack("install_prompt_dismissed", {});
      el.remove();
    });
    el.querySelector("#qInstallGo").addEventListener("click", function () {
      if (deferredInstall) {
        deferredInstall.prompt();
        deferredInstall.userChoice.then(function (c) {
          window.qTrack("install_choice", { outcome: c && c.outcome });
          if (c && c.outcome === "accepted") LS.set("qulha.install.done", 1);
          deferredInstall = null; el.remove();
        }).catch(function () { el.remove(); });
      } else if (isIOS()) {
        el.remove();
        showModal("<h3>📲 " + L("تثبيت قولها على آيفون", "Install Qulha on iPhone") + "</h3>" +
          "<p>" + L("١) اضغط زرار المشاركة ⬆️ تحت في سفاري.<br>٢) اختار «إضافة إلى الشاشة الرئيسية».<br>٣) اضغط «إضافة» — هتلاقي أيقونة قولها على شاشتك.",
            "1) Tap Share in Safari. 2) Choose Add to Home Screen. 3) Tap Add.") + "</p>");
        window.qTrack("install_ios_instructions", {});
      }
    });
  }
  window.qulhaMaybeInstall = maybeShowInstall;

  /* ============================================================
     Home + hub entry cards, progress Plus-interest card
     ============================================================ */
  function shadowCardHtml() {
    var done = shDone(), n = Object.keys(done).length;
    return '<div class="qplus-card" id="qShadowHome" role="button" tabindex="0" aria-label="' + L("افتح سلسلة الشادوينج", "Open shadowing series") + '">' +
      "<h3>🎧 " + L("الشادوينج — اتكلم مع الشخصيات", "Shadowing — speak with the characters") + "</h3>" +
      "<p>" + L("١٩ حلقة بمستويات A1 وA2 وB1 وB2 بصوت الشخصيات المسجل: اسمع، كرر، واتكلم في نفس الوقت. مفتوحة على طول لكل المستويات.",
        "19 episodes at A1, A2, B1 and B2 with the characters' recorded voices: listen, repeat, speak along. Open for every level.") +
      (n ? " " + L("خلصت " + n + " من ١٩.", "Done " + n + " of 19.") : "") + "</p>" +
      '<div class="qplus-chips"><span>A1</span><span>A2</span><span>B1</span><span>B2</span><span>🎙 ' + L("صوت مسجل", "recorded voice") + "</span><span>" + L("حوالي ٥ دقايق للحلقة", "~5 min each") + "</span></div></div>";
  }
  function injectHomeCard() {
    var view = document.getElementById("view-lessons");
    if (!view || view.querySelector("#qShadowHome")) return;
    if (!view.querySelector(".lvl-row")) return; /* only on the All tab */
    var anchor = view.querySelector("[data-place]");
    var wrap = document.createElement("div");
    wrap.innerHTML = shadowCardHtml();
    var card = wrap.firstChild;
    if (anchor && anchor.parentNode === view) view.insertBefore(card, anchor.nextSibling);
    else view.appendChild(card);
    card.addEventListener("click", function () { openShadowing("A1"); });
    card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openShadowing("A1"); } });
  }
  function injectHubCard() {
    var view = document.getElementById("view-practice");
    if (!view || view.querySelector("#qShadowHub")) return;
    var title = view.querySelector(".section-title");
    if (!title) return;
    var wrap = document.createElement("div");
    wrap.innerHTML = shadowCardHtml().replace('id="qShadowHome"', 'id="qShadowHub"');
    var card = wrap.firstChild;
    /* place under the speaking group header if present */
    var groups = view.querySelectorAll(".qgroup");
    var anchor = null;
    groups.forEach(function (g) { if (/الكلام|Speaking/.test(g.textContent)) anchor = g; });
    if (anchor) anchor.parentNode.insertBefore(card, anchor.nextSibling);
    else title.parentNode.insertBefore(card, title.nextSibling);
    card.addEventListener("click", function () { openShadowing("A1"); });
  }
  function injectPlusCard() {
    var view = document.getElementById("view-progress");
    if (!view || view.querySelector("#qPlusCard")) return;
    var interested = LS.get("qulha.plus.interest", 0);
    var card = document.createElement("div");
    card.className = "card"; card.id = "qPlusCard";
    card.innerHTML = '<div class="series-title">✨ Qulha Plus</div>' +
      '<div class="series-sub" style="line-height:1.8">' +
      L("التطبيق مجاني بالكامل دلوقتي. لاحقًا هنضيف نسخة بلس اختيارية: كل حلقات الشادوينج بجودة أعلى، حزم أوفلاين، تقييم نطق متقدم، وشهادات — من غير ما نقفل أي حاجة مجانية موجودة.",
        "The app is fully free now. Later, an optional Plus tier: premium shadowing, offline packs, advanced speaking feedback and certificates — without locking anything free today.") + "</div>" +
      (interested
        ? '<div class="series-sub" style="margin-top:8px;color:var(--ok-ink);font-weight:700">' + L("تمام، سجلنا اهتمامك ✓ هنعرفك أول ما تنزل.", "Thanks — we will let you know when it launches ✓") + "</div>"
        : '<button class="qbtn ghost" type="button" id="qPlusInterest" style="margin-top:10px">' + L("مهتم — عرّفني لما تنزل", "I am interested — notify me") + "</button>") +
      '<div class="qctl" style="margin-bottom:0"><button class="qbtn ghost" type="button" id="qShareApp">↗ ' + L("شارك التطبيق مع صاحبك", "Share the app") + "</button>" +
      '<button class="qbtn ghost" type="button" id="qInstallBtn">📲 ' + L("ثبّت التطبيق", "Install app") + "</button></div>";
    view.appendChild(card);
    var ib = card.querySelector("#qPlusInterest");
    if (ib) ib.addEventListener("click", function () {
      LS.set("qulha.plus.interest", Date.now());
      window.qTrack("plus_interest", {});
      injectPlusCardRefresh();
    });
    card.querySelector("#qShareApp").addEventListener("click", function () {
      window.qShare(L("تطبيق قولها لتعلم الإنجليزي بالمصري — دروس وتمارين وشادوينج، مجاني وبيشتغل من غير نت:",
        "Qulha — learn English with Egyptian Arabic explanations, free and offline:"));
    });
    card.querySelector("#qInstallBtn").addEventListener("click", function () {
      LS.set("qulha.install.dismissed", 0);
      if (deferredInstall || isIOS()) maybeShowInstall("progress_button");
      else showModal("<h3>📲 " + L("تثبيت التطبيق", "Install the app") + "</h3><p>" +
        L("افتح التطبيق من متصفح الموبايل (كروم على أندرويد أو سفاري على آيفون) وهيظهر لك اختيار التثبيت، أو من قائمة المتصفح اختار «تثبيت التطبيق» / «إضافة إلى الشاشة الرئيسية».",
          "Open the app in your phone browser and choose Install app / Add to Home Screen from the browser menu.") + "</p>");
    });
  }
  function injectPlusCardRefresh() {
    var old = document.getElementById("qPlusCard");
    if (old) old.remove();
    injectPlusCard();
  }

  /* ============================================================
     Analytics hooks + deep links
     ============================================================ */
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest(".tab,[data-place],[data-l1],[data-l2],[data-l3],[data-l4],[data-l5],[data-quiz]") : null;
    if (!t) return;
    if (t.classList.contains("tab")) window.qTrack("screen_view", { screen: t.getAttribute("data-tab") });
    else if (t.hasAttribute("data-place")) window.qTrack("placement_start", { from: "home" });
    else if (t.hasAttribute("data-quiz")) window.qTrack("lesson_start", { lesson: t.getAttribute("data-quiz") });
    else window.qTrack("level_open", {});
  }, true);

  function routeDeepLink() {
    var go = "";
    try { go = new URLSearchParams(location.search).get("go") || ""; } catch (e) {}
    if (!go && location.hash) go = location.hash.replace(/^#\/?/, "");
    if (!go) return;
    window.qTrack("deep_link", { go: go });
    setTimeout(function () {
      if (go === "placement") {
        if (typeof window.openPlacement === "function") window.openPlacement();
      } else if (go === "shadowing" || go === "shadow") openShadowing("A1");
      else if (go.indexOf("shadow-") === 0) openShadowing(null, go.slice(7));
      else if (["words", "stories", "progress", "lessons", "practice"].indexOf(go) >= 0) {
        var tab = document.querySelector('.tab[data-tab="' + go + '"]');
        if (tab) tab.click();
      }
    }, 600);
  }

  function boot() {
    injectHomeCard(); injectHubCard(); injectPlusCard();
    var obs = new MutationObserver(function () { injectHomeCard(); injectHubCard(); injectPlusCard(); });
    ["view-lessons", "view-practice", "view-progress"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) obs.observe(el, { childList: true });
    });
    /* practice view is created by practice.js; watch main for it */
    var main = document.querySelector("main");
    if (main) new MutationObserver(function () {
      var pv = document.getElementById("view-practice");
      if (pv && !pv.__qObs) { pv.__qObs = 1; obs.observe(pv, { childList: true }); injectHubCard(); }
    }).observe(main, { childList: true });
    routeDeepLink();
    window.qTrack("app_open", { standalone: isStandalone() ? 1 : 0 });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
