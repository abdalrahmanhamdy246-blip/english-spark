/* Qulha v268 preview: Idioms section.
   Curated idioms by level (A2-C1, 12 each = 48) with Egyptian-Arabic
   meaning, a natural example + translation, device-voice audio for the
   idiom and the example, mark-as-known progress, an idiom of the day,
   and a 5-question practice quiz per level (meaning + choose-in-context)
   with explanations and XP. Free, no paywall, no ads, no music.
   Progress stored locally only. Builds on v267 (v266 + assessment). */
(function () {
  "use strict";
  var KEY = "qulha.idioms.v1";
  function LSget(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function LSset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function isEn() { try { return document.documentElement.lang === "en"; } catch (e) { return false; } }
  function L(ar, en) { return isEn() ? en : ar; }
  function track(ev, p) { try { if (window.qTrack) window.qTrack(ev, p || {}); } catch (e) {} }
  function say(t, rate) {
    try { if (typeof speak === "function") { speak(t, rate || 0.85); return; } } catch (e) {}
    try { var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = rate || 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
  }
  function awardXP(n) {
    try {
      if (typeof store !== "undefined" && store) {
        store.xpBonus = (store.xpBonus || 0) + n;
        if (typeof writeStore === "function") writeStore();
        if (typeof refreshHeader === "function") refreshHeader();
        return;
      }
    } catch (e) {}
  }
  function state() {
    var s = LSget(KEY, null);
    if (!s || typeof s !== "object") s = { known: {}, quizBest: {}, quizXpDay: {} };
    if (!s.known) s.known = {};
    if (!s.quizBest) s.quizBest = {};
    if (!s.quizXpDay) s.quizXpDay = {};
    return s;
  }
  function save(s) { LSset(KEY, s); }
  function todayKey() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

  /* [idiom, meaning (Egyptian Arabic), example, example translation, note] */
  var DATA = {
    A2: [
      ["a piece of cake", "سهل جدًا، زي شربة المية", "The exam was a piece of cake.", "الامتحان كان سهل جدًا.", ""],
      ["break the ice", "يكسر الجليد ويبدأ الكلام في جو متوتر", "A funny question can break the ice at the start of a class.", "سؤال خفيف ممكن يكسر الجليد في أول الحصة.", ""],
      ["under the weather", "تعبان شوية أو مش في أحسن حال", "I stayed at home because I felt under the weather.", "قعدت في البيت عشان كنت تعبان شوية.", "ألطف من I'm sick لما التعب بسيط."],
      ["once in a blue moon", "نادرًا جدًا، كل فين وفين", "We eat out once in a blue moon.", "بناكل بره نادرًا جدًا.", ""],
      ["cost an arm and a leg", "غالي جدًا، يكلف كتير أوي", "That phone costs an arm and a leg.", "الموبايل ده غالي جدًا.", ""],
      ["hit the books", "يبدأ يذاكر بجد", "The exam is tomorrow, so I need to hit the books.", "الامتحان بكرة، فلازم أبدأ أذاكر بجد.", ""],
      ["in the same boat", "في نفس الموقف الصعب زي غيرك", "Don't worry, we're all in the same boat.", "ما تقلقش، إحنا كلنا في نفس الموقف.", ""],
      ["take it easy", "خدها ببساطة وهدّي أعصابك", "Take it easy, we still have plenty of time.", "هدّي نفسك، لسه عندنا وقت كتير.", "كمان بتتقال عند الوداع بمعنى خلي بالك من نفسك."],
      ["keep an eye on", "يخلي عينه على حد أو حاجة ويراقبها", "Can you keep an eye on my bag for a minute?", "ممكن تخلي عينك على شنطتي دقيقة؟", ""],
      ["make up your mind", "يقرر ويحسم رأيه", "I can't make up my mind between tea and coffee.", "مش قادر أقرر بين الشاي والقهوة.", ""],
      ["change your mind", "يغيّر رأيه", "She changed her mind and stayed at home.", "غيّرت رأيها وقعدت في البيت.", ""],
      ["raining cats and dogs", "المطر نازل جامد جدًا", "Take an umbrella, it's raining cats and dogs.", "خد شمسية، المطر نازل جامد جدًا.", "تعبير قديم شوية، هتسمعه أكتر ما هتستخدمه."]
    ],
    B1: [
      ["spill the beans", "يفشي سر بالغلط أو يقوله", "Come on, spill the beans! What did he say?", "يلا قول السر! هو قال إيه؟", ""],
      ["miss the boat", "يفوّت فرصة كويسة", "Apply now or you'll miss the boat.", "قدّم دلوقتي وإلا هتفوّت الفرصة.", ""],
      ["get out of hand", "يخرج عن السيطرة", "The party got out of hand when too many people came.", "الحفلة خرجت عن السيطرة لما ناس كتير جت.", ""],
      ["on cloud nine", "مبسوط جدًا وطاير من الفرحة", "She was on cloud nine after passing the exam.", "كانت طايرة من الفرحة بعد ما نجحت في الامتحان.", ""],
      ["pull someone's leg", "بيهزر مع حد وبيضحك عليه هزار", "Relax, I'm only pulling your leg.", "اهدا، أنا بهزر معاك بس.", ""],
      ["hit the road", "يمشي ويبدأ الطريق أو الرحلة", "It's getting late, let's hit the road.", "الوقت اتأخر، يلا نمشي.", ""],
      ["call it a day", "نوقف شغل النهاردة ونكتفي بكده", "We've done enough, let's call it a day.", "عملنا كفاية، خلينا نوقف النهاردة.", ""],
      ["get cold feet", "يخاف ويتراجع في آخر لحظة", "He got cold feet before the interview.", "خاف وتراجع قبل المقابلة.", ""],
      ["a blessing in disguise", "حاجة شكلها وحش لكن نتيجتها خير", "Losing that job was a blessing in disguise.", "خسارة الشغل ده كانت خير مستخبي.", ""],
      ["break a leg", "بالحظ والتوفيق، خصوصًا قبل عرض أو امتحان", "Break a leg in your presentation tomorrow!", "بالتوفيق في العرض بتاعك بكرة!", "مش معناها اكسر رجلك، دي دعوة بالتوفيق."],
      ["the ball is in your court", "الدور عليك تتصرف أو تقرر", "I've sent my offer, so the ball is in your court.", "بعت عرضي، فالدور عليك دلوقتي.", ""],
      ["let the cat out of the bag", "يفشي سر كان المفروض يفضل مستخبي", "He let the cat out of the bag about the surprise party.", "فضح سر حفلة المفاجأة.", "قريبة من spill the beans."]
    ],
    B2: [
      ["burn the midnight oil", "يسهر يشتغل أو يذاكر لوقت متأخر", "She burned the midnight oil before the final exam.", "سهرت تذاكر لوقت متأخر قبل الامتحان النهائي.", ""],
      ["cut corners", "يختصر ويوفّر على حساب الجودة", "Don't cut corners on safety.", "ما تختصرش في الأمان على حساب الجودة.", ""],
      ["face the music", "يتحمّل عواقب اللي عمله", "He made a mistake and now he must face the music.", "غلط ولازم يتحمّل العواقب دلوقتي.", ""],
      ["go the extra mile", "يبذل مجهود إضافي أكتر من المطلوب", "Good teachers go the extra mile for their students.", "المدرسين الكويسين بيبذلوا مجهود إضافي لطلابهم.", ""],
      ["hit the nail on the head", "أصاب كبد الحقيقة وقال الصح بالظبط", "Your comment hit the nail on the head.", "تعليقك أصاب كبد الحقيقة.", ""],
      ["in a nutshell", "باختصار شديد", "In a nutshell, the plan worked.", "باختصار، الخطة نجحت.", ""],
      ["kill two birds with one stone", "يضرب عصفورين بحجر ويخلص حاجتين مرة واحدة", "Walking to work kills two birds with one stone.", "المشي للشغل بيضرب عصفورين بحجر.", ""],
      ["let sleeping dogs lie", "سيب المشاكل القديمة نايمة وما تصحيهاش", "Don't mention the old argument, let sleeping dogs lie.", "ما تجيبش سيرة الخناقة القديمة، سيبها نايمة.", ""],
      ["off the record", "كلام بيننا ومش للنشر أو النقل", "Off the record, the manager is leaving soon.", "بيننا كده، المدير ماشي قريب.", ""],
      ["read between the lines", "يفهم المعنى الخفي اللي مش مكتوب صراحة", "Read between the lines and you'll see he's unhappy.", "افهم ما بين السطور وهتلاقيه مش مبسوط.", ""],
      ["take it with a grain of salt", "ما تصدقش الكلام بالكامل وخده بحذر", "Take his promises with a grain of salt.", "خد وعوده بحذر وما تصدقهاش بالكامل.", ""],
      ["up in the air", "لسه مش محسوم ومش مؤكد", "Our travel plans are still up in the air.", "خطط سفرنا لسه مش محسومة.", ""]
    ],
    C1: [
      ["beat around the bush", "يلف ويدور وما يدخلش في الموضوع على طول", "Stop beating around the bush and tell me the truth.", "بطل لف ودوران وقولي الحقيقة.", ""],
      ["bite the bullet", "يتحمّل حاجة صعبة أو مؤلمة بشجاعة", "I hate dentists, but I'll bite the bullet tomorrow.", "بكره دكاترة الأسنان، بس هتحمّل وأروح بكرة.", ""],
      ["burn bridges", "يقطع علاقاته نهائي وما يسيبش طريق رجعة", "Never burn bridges when you leave a job.", "ما تقطعش علاقاتك نهائي وانت ماشي من شغل.", ""],
      ["by the skin of your teeth", "بالعافية وعلى آخر لحظة", "He passed the exam by the skin of his teeth.", "نجح في الامتحان بالعافية.", ""],
      ["jump on the bandwagon", "يركب الموجة ويقلد اللي بقى مشهور", "Every company is jumping on the AI bandwagon.", "كل الشركات بتركب موجة الذكاء الاصطناعي.", ""],
      ["leave no stone unturned", "ما يسيبش وسيلة إلا ويجربها", "The police left no stone unturned in the search.", "الشرطة ما سابتش وسيلة في البحث.", ""],
      ["not my cup of tea", "مش ذوقي ومش الحاجة اللي بحبها", "Horror films are not my cup of tea.", "أفلام الرعب مش ذوقي.", ""],
      ["sit on the fence", "ما ياخدش موقف واضح ويقف في النص", "You can't sit on the fence forever.", "ما تقدرش تفضل من غير موقف على طول.", ""],
      ["steal someone's thunder", "يسرق الأضواء والاهتمام من حد", "His announcement stole her thunder.", "إعلانه سرق الأضواء منها.", ""],
      ["the tip of the iceberg", "قمة جبل الجليد، والجزء الأكبر مستخبي", "These problems are just the tip of the iceberg.", "المشاكل دي مجرد قمة جبل الجليد.", ""],
      ["throw in the towel", "يستسلم ويعترف إنه مش قادر يكمل", "After months of trying, he threw in the towel.", "بعد شهور محاولة، استسلم.", "أصلها من الملاكمة."],
      ["wrap your head around", "يستوعب ويفهم حاجة معقدة", "I can't wrap my head around this rule.", "مش قادر أستوعب القاعدة دي.", ""]
    ]
  };
  var LEVELS = Object.keys(DATA);
  function idOf(level, i) { return level + "-" + i; }
  function allIdioms() {
    var out = [];
    LEVELS.forEach(function (lv) { DATA[lv].forEach(function (d, i) { out.push({ level: lv, i: i, id: idOf(lv, i), d: d }); }); });
    return out;
  }
  function idiomOfDay() {
    var all = allIdioms(), now = new Date();
    var seed = now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate();
    return all[seed % all.length];
  }
  function knownCount() { return Object.keys(state().known).length; }

  /* ================================ STYLES ================================ */
  var css = document.createElement("style");
  css.textContent = [
    ".qi-card{background:var(--card);border:2px solid var(--gold);border-radius:var(--radius);padding:16px;margin:0 0 14px;cursor:pointer;color:var(--ink)}",
    ".qi-card h3{margin:0 0 4px;font-size:17px}.qi-card p{margin:0;font-size:13px;color:var(--muted);line-height:1.7}",
    ".qi-ovl{position:fixed;inset:0;background:var(--cream,#f6f3ea);z-index:9200;overflow:auto}[data-theme=dark] .qi-ovl{background:#0b1a2e}",
    ".qi-in{max-width:700px;margin:0 auto;padding:16px 14px 70px;color:var(--ink)}",
    ".qi-box{background:var(--card);border:1px solid var(--line);border-radius:var(--radius,16px);padding:14px;margin:0 0 12px}",
    ".qi-box h3{margin:0 0 6px;font-size:16px}.qi-sub{font-size:13.5px;color:var(--muted);line-height:1.8}",
    ".qi-lvls{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}",
    ".qi-lvl{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:8px 16px;font:inherit;font-weight:800;cursor:pointer;min-height:42px}",
    ".qi-lvl.on{background:var(--navy);color:#fff;border-color:var(--navy)}",
    ".qi-item{background:var(--card);border:1px solid var(--line);border-radius:var(--radius,16px);padding:14px;margin:0 0 10px}",
    ".qi-item.known{border-color:var(--gold)}",
    ".qi-idiom{direction:ltr;text-align:left;font-size:19px;font-weight:900;line-height:1.5}",
    ".qi-mean{font-size:15px;line-height:1.9;margin-top:2px}",
    ".qi-ex{direction:ltr;text-align:left;background:var(--ex-bg,#f3ecd9);border:1px solid var(--ex-line,#e3d5a8);color:var(--ex-ink,var(--ink));border-radius:12px;padding:10px 12px;line-height:1.8;font-size:15px;margin-top:8px}",
    ".qi-extr{font-size:13.5px;color:var(--muted);line-height:1.8;margin-top:6px}",
    ".qi-note{font-size:12.5px;color:var(--muted);line-height:1.8;margin-top:6px}",
    ".qi-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}",
    ".qi-btn{border:0;border-radius:12px;padding:11px 15px;font:inherit;font-weight:800;cursor:pointer;min-height:46px;background:var(--navy);color:#fff}",
    ".qi-btn.gold{background:linear-gradient(180deg,var(--gold),var(--gold2));color:#2a1e00}",
    ".qi-btn.ghost{background:var(--card);color:var(--ink);border:1px solid var(--line)}",
    ".qi-btn.on{background:var(--gold);color:#2a1e00}",
    ".qi-prog{height:10px;border-radius:99px;background:var(--line);overflow:hidden;margin:8px 0}",
    ".qi-prog i{display:block;height:100%;background:var(--gold);border-radius:99px}",
    ".qi-opt{display:block;width:100%;text-align:start;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:12px 14px;font:inherit;font-weight:700;cursor:pointer;margin:0 0 8px;min-height:48px;line-height:1.7}",
    ".qi-opt.ok{background:var(--ok-bg,#e2f4e7);color:var(--ok-ink,#1e7d46);border-color:var(--ok-ink,#1e7d46)}",
    ".qi-opt.bad{background:rgba(217,83,79,.14);color:var(--err-ink,#c0392b);border-color:rgba(217,83,79,.45)}",
    ".qi-q{direction:ltr;text-align:left;font-size:17px;font-weight:800;line-height:1.7;margin:8px 0}",
    ".qi-qar{font-size:15px;font-weight:800;line-height:1.9;margin:8px 0}",
    ".qi-badge{display:inline-block;border:1px solid var(--gold);border-radius:999px;padding:1px 10px;font-size:12px;font-weight:800;margin-inline-start:6px}"
  ].join("\n");
  document.head.appendChild(css);

  /* ================================ QUIZ ================================ */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* Blank the idiom inside its example even when conjugated
     (costs/changed/got/left...) or with a different pronoun. */
  var IRREG = { got: "get", left: "leave", stole: "steal", threw: "throw", took: "take", made: "make", broke: "break", felt: "feel", kept: "keep" };
  function stem(w) {
    w = w.toLowerCase().replace(/[^a-z']/g, "");
    if (IRREG[w]) return IRREG[w];
    if (/ies$/.test(w)) return w.slice(0, -3) + "y";
    if (/(ing|ed)$/.test(w)) { var b = w.replace(/(ing|ed)$/, ""); return b.length > 2 && b.slice(-1) === b.slice(-2, -1) ? b.slice(0, -1) : b; }
    if (/es$/.test(w)) return w.slice(0, -2);
    if (/s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }
  function eqStem(a, b) { return a === b || a + "e" === b || b + "e" === a || a + a.slice(-1) === b || b + b.slice(-1) === a; }
  function blankIdiom(idiom, ex) {
    var pron = { someone: 1, "someone's": 1, your: 1, his: 1, her: 1, my: 1, their: 1, it: 1 };
    var want = idiom.toLowerCase().split(" ").map(function (w) { return pron[w] ? "*" : stem(w); });
    var toks = ex.split(" ");
    var stems = toks.map(function (w) { return pron[w.toLowerCase().replace(/[^a-z']/g, "")] ? "*" : stem(w); });
    for (var start = 0; start < toks.length; start++) {
      if (want[0] !== "*" && !eqStem(stems[start], want[0])) continue;
      var ti = start, wi = 0, gap = 0, end = -1;
      while (ti < toks.length && wi < want.length) {
        if (want[wi] === "*" || eqStem(stems[ti], want[wi])) { wi++; ti++; gap = 0; if (wi === want.length) end = ti; }
        else if (wi > 0 && gap < 2) { ti++; gap++; }
        else break;
      }
      if (end > start && !(start === 0 && end >= toks.length)) return toks.slice(0, start).join(" ") + (start ? " " : "") + "_____" + (end < toks.length ? " " + toks.slice(end).join(" ") : "");
    }
    return ex;
  }
  function makeQuiz(level) {
    var items = DATA[level].map(function (d, i) { return { d: d, i: i }; });
    var picked = shuffle(items).slice(0, 5);
    return picked.map(function (p, qi) {
      var others = shuffle(items.filter(function (x) { return x.i !== p.i; })).slice(0, 3);
      if (qi % 2 === 0) {
        /* meaning question */
        return { kind: "meaning", level: level, i: p.i,
          qAr: "إيه معنى التعبير ده؟", qEn: p.d[0],
          opts: shuffle([p].concat(others)).map(function (x) { return { text: x.d[1], ok: x.i === p.i, ltr: false }; }),
          why: p.d[0] + " = " + p.d[1] + " — " + p.d[2] };
      }
      /* choose the idiom that fits the example (idiom blanked when findable) */
      var ex = p.d[2];
      var blanked = blankIdiom(p.d[0], ex);
      if (blanked === ex) blanked = ex + "  (_____ = " + p.d[1] + ")";
      return { kind: "context", level: level, i: p.i,
        qAr: "اختار التعبير المناسب للجملة:", qEn: blanked,
        opts: shuffle([p].concat(others)).map(function (x) { return { text: x.d[0], ok: x.i === p.i, ltr: true }; }),
        why: p.d[2] + " — " + p.d[3] };
    });
  }

  /* ================================ VIEW ================================ */
  var view = null, curLevel = "A2", quiz = null;
  function itemHtml(level, d, i) {
    var s = state(), known = !!s.known[idOf(level, i)];
    return '<div class="qi-item' + (known ? " known" : "") + '" data-qi-item="' + i + '">' +
      '<div class="qi-idiom">' + esc(d[0]) + (known ? '<span class="qi-badge">✓ ' + L("عارفها", "Known") + "</span>" : "") + "</div>" +
      '<div class="qi-mean">' + esc(d[1]) + "</div>" +
      '<div class="qi-ex">' + esc(d[2]) + "</div>" +
      '<div class="qi-extr">' + esc(d[3]) + "</div>" +
      (d[4] ? '<div class="qi-note">💡 ' + esc(d[4]) + "</div>" : "") +
      '<div class="qi-row">' +
      '<button class="qi-btn gold" type="button" data-qi-say="' + i + '">🔊 ' + L("اسمع التعبير", "Hear it") + "</button>" +
      '<button class="qi-btn ghost" type="button" data-qi-ex="' + i + '">' + L("اسمع المثال", "Hear example") + "</button>" +
      '<button class="qi-btn ghost" type="button" data-qi-slow="' + i + '">' + L("بالراحة", "Slower") + "</button>" +
      '<button class="qi-btn' + (known ? " on" : " ghost") + '" type="button" data-qi-known="' + i + '">' + (known ? "✓ " + L("عارفها", "Known") : L("علّمها عارفها", "Mark known")) + "</button>" +
      "</div></div>";
  }
  function quizHtml() {
    if (!quiz) return "";
    if (quiz.done) {
      var pct = Math.round(quiz.score / quiz.qs.length * 100);
      return '<div class="qi-box" id="qiQuiz"><h3>🏁 ' + L("نتيجة الاختبار", "Quiz result") + "</h3>" +
        '<div class="qi-qar">' + L("جبت " + quiz.score + " من " + quiz.qs.length + " (" + pct + "%)", "You scored " + quiz.score + "/" + quiz.qs.length + " (" + pct + "%)") +
        (pct >= 60 ? " 🎉" : " 💪") + "</div>" +
        '<div class="qi-sub">' + (quiz.xp ? L("خدت +" + quiz.xp + " XP", "+" + quiz.xp + " XP") : L("الـ XP بتتاخد مرة واحدة في اليوم لكل مستوى لما تجيب 60% أو أكتر.", "XP is awarded once a day per level at 60%+.")) + "</div>" +
        '<div class="qi-row"><button class="qi-btn gold" type="button" id="qiAgain">🔁 ' + L("اختبار تاني", "Another quiz") + "</button></div></div>";
    }
    var q = quiz.qs[quiz.at];
    return '<div class="qi-box" id="qiQuiz"><h3>✏️ ' + L("اختبار " + curLevel + " — سؤال " + (quiz.at + 1) + " من " + quiz.qs.length, curLevel + " quiz — question " + (quiz.at + 1) + " of " + quiz.qs.length) + "</h3>" +
      '<div class="qi-qar">' + esc(q.qAr) + '</div><div class="qi-q">' + esc(q.qEn) + "</div>" +
      q.opts.map(function (o, oi) {
        var cls = "qi-opt";
        if (quiz.answered != null) { if (o.ok) cls += " ok"; else if (oi === quiz.answered) cls += " bad"; }
        return '<button class="' + cls + '" type="button" data-qi-opt="' + oi + '"' + (o.ltr ? ' dir="ltr" style="text-align:left"' : "") + ">" + esc(o.text) + "</button>";
      }).join("") +
      (quiz.answered != null
        ? '<div class="qi-sub" id="qiWhy">' + (q.opts[quiz.answered].ok ? "✅ " : "❌ ") + esc(q.why) + "</div>" +
          '<div class="qi-row"><button class="qi-btn gold" type="button" id="qiNext">' + (quiz.at + 1 < quiz.qs.length ? L("اللي بعده", "Next") : L("شوف النتيجة", "See result")) + "</button></div>"
        : "") +
      "</div>";
  }
  function openIdioms(level) {
    if (level && DATA[level]) curLevel = level;
    quiz = null;
    var s = state(), day = idiomOfDay(), total = allIdioms().length, known = knownCount();
    if (view) view.remove();
    view = document.createElement("div");
    view.className = "qi-ovl"; view.id = "qiIdioms";
    view.setAttribute("role", "dialog"); view.setAttribute("aria-label", L("تعبيرات اصطلاحية Idioms", "Idioms"));
    view.innerHTML = '<div class="qi-in">' +
      '<div class="qtop"><button class="qback" type="button" id="qiBack">› ' + L("رجوع", "Back") + "</button>" +
      '<div><div class="qtitle">💬 ' + L("تعبيرات Idioms", "Idioms") + "</div>" +
      '<div class="qsub">' + L("قولها · تعبيرات حقيقية بمعناها بالمصري ومثال ونطق واختبار", "Qulha · real idioms with meaning, example, audio and a quiz") + "</div></div></div>" +
      '<div class="qi-box"><h3>🌟 ' + L("تعبير النهاردة", "Idiom of the day") + ' <span class="qi-badge">' + day.level + "</span></h3>" +
      '<div class="qi-idiom">' + esc(day.d[0]) + '</div><div class="qi-mean">' + esc(day.d[1]) + "</div>" +
      '<div class="qi-ex">' + esc(day.d[2]) + '</div><div class="qi-extr">' + esc(day.d[3]) + "</div>" +
      '<div class="qi-row"><button class="qi-btn gold" type="button" id="qiDaySay">🔊 ' + L("اسمعه", "Hear it") + "</button></div>" +
      '<div class="qi-prog"><i style="width:' + Math.round(known / total * 100) + '%"></i></div>' +
      '<div class="qi-sub">' + L("عارف " + known + " من " + total + " تعبير", "You know " + known + " of " + total + " idioms") + "</div></div>" +
      '<div class="qi-lvls" role="tablist">' + LEVELS.map(function (lv) {
        return '<button class="qi-lvl' + (lv === curLevel ? " on" : "") + '" type="button" data-qi-lvl="' + lv + '">' + lv + "</button>";
      }).join("") + "</div>" +
      '<div class="qi-box"><h3>✏️ ' + L("اختبر نفسك في " + curLevel, "Test yourself: " + curLevel) + "</h3>" +
      '<div class="qi-sub">' + L("5 أسئلة معنى واختيار في جملة، وشرح بعد كل إجابة. 60% أو أكتر = +10 XP مرة في اليوم.", "5 meaning and in-context questions with explanations. 60%+ earns +10 XP once a day.") +
      (s.quizBest[curLevel] != null ? " " + L("أحسن نتيجة: " + s.quizBest[curLevel] + "%", "Best: " + s.quizBest[curLevel] + "%") : "") + "</div>" +
      '<div class="qi-row"><button class="qi-btn gold" type="button" id="qiStart">▶️ ' + L("ابدأ الاختبار", "Start quiz") + "</button></div>" +
      '<div id="qiQuizSlot"></div></div>' +
      '<div id="qiList">' + DATA[curLevel].map(function (d, i) { return itemHtml(curLevel, d, i); }).join("") + "</div>" +
      '<div class="qi-note">' + L("اسمع التعبير وكرره بصوت عالي، وبعدين قول المثال من عندك. التعبيرات بتتثبت لما تستخدمها في جملة من حياتك.", "Listen, repeat out loud, then make your own sentence. Idioms stick when you use them.") + "</div>" +
      "</div>";
    document.body.appendChild(view);
    view.querySelector("#qiBack").addEventListener("click", function () { view.remove(); view = null; injectCard(true); });
    view.querySelector("#qiDaySay").addEventListener("click", function () { say(day.d[0] + ". " + day.d[2], 0.85); });
    view.querySelectorAll("[data-qi-lvl]").forEach(function (b) {
      b.addEventListener("click", function () { openIdioms(b.getAttribute("data-qi-lvl")); });
    });
    view.querySelector("#qiStart").addEventListener("click", function () {
      quiz = { qs: makeQuiz(curLevel), at: 0, score: 0, answered: null, done: false, xp: 0 };
      renderQuiz(); track("idioms_quiz_start", { level: curLevel });
    });
    bindList();
    track("idioms_open", { level: curLevel });
  }
  function bindList() {
    if (!view) return;
    view.querySelectorAll("[data-qi-say]").forEach(function (b) {
      b.addEventListener("click", function () { say(DATA[curLevel][+b.getAttribute("data-qi-say")][0], 0.85); });
    });
    view.querySelectorAll("[data-qi-ex]").forEach(function (b) {
      b.addEventListener("click", function () { say(DATA[curLevel][+b.getAttribute("data-qi-ex")][2], 0.9); });
    });
    view.querySelectorAll("[data-qi-slow]").forEach(function (b) {
      b.addEventListener("click", function () { var d = DATA[curLevel][+b.getAttribute("data-qi-slow")]; say(d[0] + ". " + d[2], 0.6); });
    });
    view.querySelectorAll("[data-qi-known]").forEach(function (b) {
      b.addEventListener("click", function () {
        var i = +b.getAttribute("data-qi-known"), s = state(), id = idOf(curLevel, i);
        if (s.known[id]) delete s.known[id]; else s.known[id] = 1;
        save(s);
        var item = view.querySelector('[data-qi-item="' + i + '"]');
        if (item) { var wrap = document.createElement("div"); wrap.innerHTML = itemHtml(curLevel, DATA[curLevel][i], i); item.replaceWith(wrap.firstChild); bindList(); }
        track("idioms_known", { level: curLevel, known: knownCount() });
      });
    });
  }
  function renderQuiz() {
    var slot = view && view.querySelector("#qiQuizSlot");
    if (!slot) return;
    slot.innerHTML = quizHtml();
    slot.querySelectorAll("[data-qi-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (quiz.answered != null) return;
        var oi = +b.getAttribute("data-qi-opt");
        quiz.answered = oi;
        if (quiz.qs[quiz.at].opts[oi].ok) quiz.score++;
        try{window.__qulhaSfx&&window.__qulhaSfx(quiz.qs[quiz.at].opts[oi].ok?"ok":"bad");}catch(e){}
        renderQuiz();
      });
    });
    var next = slot.querySelector("#qiNext");
    if (next) next.addEventListener("click", function () {
      if (quiz.at + 1 < quiz.qs.length) { quiz.at++; quiz.answered = null; renderQuiz(); return; }
      quiz.done = true;
      var pct = Math.round(quiz.score / quiz.qs.length * 100), s = state();
      if (s.quizBest[curLevel] == null || pct > s.quizBest[curLevel]) s.quizBest[curLevel] = pct;
      if (pct >= 60 && s.quizXpDay[curLevel] !== todayKey()) { s.quizXpDay[curLevel] = todayKey(); quiz.xp = 10; awardXP(10); }
      save(s);
      track("idioms_quiz_done", { level: curLevel, score: pct });
      renderQuiz();
    });
    var again = slot.querySelector("#qiAgain");
    if (again) again.addEventListener("click", function () {
      quiz = { qs: makeQuiz(curLevel), at: 0, score: 0, answered: null, done: false, xp: 0 };
      renderQuiz();
    });
    var box = slot.querySelector("#qiQuiz");
    if (box) box.scrollIntoView({ block: "start" });
  }

  /* ============================== HOME CARD =============================== */
  function cardHtml() {
    var day = idiomOfDay(), known = knownCount(), total = allIdioms().length;
    return '<div class="qi-card" id="qiHome" role="button" tabindex="0" aria-label="' + L("افتح قسم التعبيرات Idioms", "Open Idioms") + '">' +
      "<h3>💬 " + L("تعبيرات Idioms", "Idioms") + "</h3>" +
      "<p>" + L(total + " تعبير من A2 لـ C1 بمعناه بالمصري ومثال ونطق واختبار. تعبير النهاردة: ", total + " idioms from A2 to C1 with meaning, examples, audio and a quiz. Today: ") +
      '<bdi dir="ltr">' + esc(day.d[0]) + "</bdi>" +
      (known ? L(" · عارف " + known + " من " + total + ".", " · " + known + "/" + total + " known.") : ".") + "</p></div>";
  }
  function injectCard(force) {
    var viewEl = document.getElementById("view-lessons");
    if (!viewEl) return;
    var old = viewEl.querySelector("#qiHome");
    if (old && !force) return;
    if (!viewEl.querySelector(".lvl-row")) { if (old) old.remove(); return; }
    var wrap = document.createElement("div"); wrap.innerHTML = cardHtml();
    var card = wrap.firstChild;
    if (old) old.replaceWith(card);
    else {
      var anchor = viewEl.querySelector("#qaHome") || viewEl.querySelector("#qdHome") || viewEl.querySelector(".q-card");
      if (anchor && anchor.parentNode === viewEl) viewEl.insertBefore(card, anchor.nextSibling);
      else viewEl.insertBefore(card, viewEl.firstChild);
    }
    card.addEventListener("click", function () { openIdioms(); });
    card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openIdioms(); } });
  }

  window.qulhaIdioms = DATA;
  window.qulhaOpenIdioms = openIdioms;
  window.qulhaIdiomsState = function () { return state(); };
  window.qulhaBlankIdiom = blankIdiom;

  function boot() {
    injectCard();
    var el = document.getElementById("view-lessons");
    if (el) new MutationObserver(function () { injectCard(); }).observe(el, { childList: true });
    try {
      var go = new URLSearchParams(location.search).get("go") || "";
      if (go === "idioms") setTimeout(function () { openIdioms(); }, 700);
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
