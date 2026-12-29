/* Qulha (تُنطق: ئولها) — Assess Plus data + logic, preview v282, items 5-7 only.
   (5) Speech + writing assessment by EXPLICIT RULES — no real AI, no server.
   (6) Wider placement bank: listening / speaking / reading / grammar.
   (7) Phonics batch 2: pending note only — scripts supplied by عبدالرحمن in PDF,
   executed after items 1-6, sample episode 7 for approval first.
   No kids content, no music. Nothing here publishes or mutates the live app.
   Mic honesty: speech recognition exists mainly in Chrome (desktop/Android);
   it may fail inside the Uptodown/TWA wrapper. We keep NO audio recording:
   only the transcript returned by the browser is compared, in memory.
   Chrome may process recognition audio via its own service — do not promise
   "on-device" recognition. Always offer a no-mic fallback (type / skip). */
(function (root) {
  "use strict";

  var VERSION = "v282-content-preview";
  var LEVELS = ["A1", "A2", "B1", "B2", "C1"];

  var MIC_LIMITS = {
    ar: [
      "التقييم الصوتي بيشتغل أساسًا في متصفح كروم (موبايل أندرويد أو كمبيوتر) بعد سماحك بالميكروفون.",
      "داخل غلاف التطبيق من Uptodown قد لا يعمل الميكروفون؛ الحل: افتح قولها من كروم مباشرة.",
      "لا نحفظ أي تسجيل صوتي: بنقارن النص اللي المتصفح سمعه فقط، وبيفضل في الذاكرة لحد ما تقفل الشاشة.",
      "كروم نفسه قد يعالج الصوت عبر خدمته للتعرف على الكلام، فلا نعد بأن المعالجة على الجهاز فقط.",
      "لو الميكروفون مش متاح: اكتب الجملة أو تخطَّ مهمة الكلام، والنتيجة بتتحسب من باقي الأجزاء مع تنبيه إن الثقة أقل."
    ],
    en: [
      "Speech scoring works mainly in Chrome (Android or desktop) after you allow the microphone.",
      "Inside the Uptodown/TWA wrapper the mic may fail; open Qulha in Chrome instead.",
      "No audio recording is saved: only the browser transcript is compared, in memory.",
      "Chrome may process recognition audio through its own service; on-device processing is not promised.",
      "No mic? Type the sentence or skip speaking; the score is re-weighted with lower confidence."
    ],
    noRecordingSaved: true,
    wrapperMayFail: true,
    fallback: ["type", "skip"]
  };

  /* ================= (5a) SPEECH: confusion rules + minimal pairs =================
     Each rule: what Arabic-speaking learners commonly swap, how to fix it (ar),
     and drill pairs. Detection is textual: if the transcript contains the
     confusion partner of the target word, we name the exact contrast. */
  var CONFUSION_RULES = [
    { id: "p-b", contrast: "P / B", ipa: "/p/ – /b/", tipAr: "الـ P بنفخة هوا قوية والشفايف بتفتح فجأة، والـ B من غير نفخة وصوتها من الحلق. حط إيدك قدام بقك وحس الهوا مع P.", pairs: [["park", "bark"], ["pen", "Ben"], ["cap", "cab"], ["pig", "big"], ["pay", "bay"], ["rope", "robe"]] },
    { id: "f-v", contrast: "F / V", ipa: "/f/ – /v/", tipAr: "الاتنين سنانك اللي فوق على شفايفك اللي تحت؛ F هوا بس، وV معاها اهتزاز في الحلق. حط صباعك على رقبتك وحس الاهتزاز مع V.", pairs: [["fan", "van"], ["ferry", "very"], ["leaf", "leave"], ["safe", "save"], ["few", "view"], ["life", "live"]] },
    { id: "th-s-z", contrast: "TH / S / Z", ipa: "/θ/ /ð/ – /s/ /z/", tipAr: "في TH طرف لسانك بين سنانك وانفخ هوا خفيف. Think مش sink، وthis مش zis.", pairs: [["think", "sink"], ["thin", "sin"], ["three", "tree"], ["they", "day"], ["breathe", "breeze"], ["mouth", "mouse"]] },
    { id: "sh-ch", contrast: "SH / CH", ipa: "/ʃ/ – /tʃ/", tipAr: "SH صوت ش طويل ومستمر، وCH تبدأ بوقفة صغيرة وبعدها ش: تش. Share غير chair.", pairs: [["share", "chair"], ["wash", "watch"], ["shoe", "chew"], ["ship", "chip"], ["sheep", "cheap"], ["cash", "catch"]] },
    { id: "i-ee", contrast: "short i / long ee", ipa: "/ɪ/ – /iː/", tipAr: "القصيرة i صوت خفيف وسريع من غير ابتسامة، والطويلة ee بابتسامة ومدّ. Ship غير sheep.", pairs: [["ship", "sheep"], ["sit", "seat"], ["live", "leave"], ["fill", "feel"], ["bit", "beat"], ["rich", "reach"]] },
    { id: "e-a", contrast: "e / a", ipa: "/e/ – /æ/", tipAr: "الـ a في bad أوسع وبقك مفتوح أكتر من e في bed. متخليهاش واحدة.", pairs: [["bed", "bad"], ["men", "man"], ["pen", "pan"], ["said", "sad"], ["left", "laughed"], ["better", "batter"]] },
    { id: "u-o", contrast: "u / o", ipa: "/ʌ/ – /ɒ/", tipAr: "الـ u في cup صوت قصير من بطنك، والـ o في cop بقك مدوّر ومفتوح. Cup غير cop.", pairs: [["cup", "cop"], ["bus", "boss"], ["luck", "lock"], ["cut", "cot"], ["duck", "dock"], ["run", "Ron"]] },
    { id: "s-z", contrast: "S / Z", ipa: "/s/ – /z/", tipAr: "S هوا بس، وZ معاها اهتزاز. آخر الكلمة بيفرق: bus غير buzz.", pairs: [["bus", "buzz"], ["price", "prize"], ["rice", "rise"], ["close", "clothes"], ["loose", "lose"], ["advice", "advise"]] },
    { id: "w-v", contrast: "W / V", ipa: "/w/ – /v/", tipAr: "W شفايفك مدوّرة زي ما هتصفّر ومن غير ما تلمس سنانك، وV سنانك على شفايفك. West غير vest.", pairs: [["west", "vest"], ["wine", "vine"], ["wet", "vet"], ["worse", "verse"], ["wheel", "veal"], ["while", "vile"]] },
    { id: "j-y", contrast: "J / Y", ipa: "/dʒ/ – /j/", tipAr: "J صوت ج تقيلة بوقفة، وY صوت ي خفيفة وسريعة. Jet غير yet.", pairs: [["jet", "yet"], ["joke", "yolk"], ["jam", "yam"], ["jeer", "year"], ["jail", "Yale"], ["join", "yon"]] },
    { id: "ed-ending", contrast: "-ED endings", ipa: "/t/ /d/ /ɪd/", tipAr: "نهاية الماضي: بعد الأصوات المهموسة t زي watched، وبعد المجهورة d زي played، وبعد t/d بس بنزود مقطع ɪd زي wanted.", pairs: [["watched", "watch"], ["played", "play"], ["wanted", "want"], ["worked", "work"], ["called", "call"], ["needed", "need"]] },
    { id: "s-ending", contrast: "-S endings", ipa: "/s/ /z/ /ɪz/", tipAr: "نهاية الجمع والمضارع: books بـ s، وdogs بـ z، وبعد أصوات الصفير بنزود مقطع ɪz زي watches. ما تحذفش النهاية.", pairs: [["books", "book"], ["dogs", "dog"], ["watches", "watch"], ["works", "work"], ["plays", "play"], ["classes", "class"]] }
  ];

  /* Read-aloud / repeat targets per level (adult, everyday + work). */
  var SPEECH_TARGETS = [
    { id: "sp-a1-1", level: "A1", text: "I live in a small city with my family.", focus: ["live", "small"] },
    { id: "sp-a1-2", level: "A1", text: "Please put the pen on the big book.", focus: ["pen", "big", "book"] },
    { id: "sp-a2-1", level: "A2", text: "Yesterday we visited a very busy market.", focus: ["visited", "very", "busy"] },
    { id: "sp-a2-2", level: "A2", text: "She watches television after she finishes work.", focus: ["watches", "finishes"] },
    { id: "sp-b1-1", level: "B1", text: "I think three cheap tickets will help us travel.", focus: ["think", "three", "cheap"] },
    { id: "sp-b1-2", level: "B1", text: "He has worked here since he left university.", focus: ["worked", "since"] },
    { id: "sp-b2-1", level: "B2", text: "The price of the prize surprised everyone in the village.", focus: ["price", "prize", "village"] },
    { id: "sp-b2-2", level: "B2", text: "Although the weather was worse, we shared the journey.", focus: ["although", "worse", "shared"] },
    { id: "sp-c1-1", level: "C1", text: "Effective communication requires patience, precision and practice.", focus: ["effective", "requires", "precision"] },
    { id: "sp-c1-2", level: "C1", text: "The committee thoroughly reviewed the evidence before reaching a conclusion.", focus: ["thoroughly", "evidence", "conclusion"] }
  ];

  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/[’‘]/g, "'").replace(/[^a-z0-9'\s-]/g, " ")
      .replace(/-/g, " ").replace(/\s+/g, " ").trim();
  }
  function words(s) { var n = norm(s); return n ? n.split(" ") : []; }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d.push([i]);
    for (j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function wordSim(a, b) {
    if (a === b) return 1;
    var mx = Math.max(a.length, b.length);
    return mx ? 1 - lev(a, b) / mx : 0;
  }
  /* Fold known learner confusions so a swapped sound earns partial credit
     but is still flagged by name (never counted as fully correct). */
  function phoneticFold(w) {
    return w.replace(/th/g, "s").replace(/ph/g, "f").replace(/v/g, "f")
      .replace(/p/g, "b").replace(/z/g, "s").replace(/ch/g, "sh")
      .replace(/ee|ea/g, "i").replace(/ck/g, "k").replace(/(.)\1+/g, "$1");
  }
  var PAIR_LOOKUP = {};
  CONFUSION_RULES.forEach(function (r) {
    r.pairs.forEach(function (p) {
      var a = norm(p[0]), b = norm(p[1]);
      (PAIR_LOOKUP[a] = PAIR_LOOKUP[a] || []).push({ heard: b, rule: r.id });
      (PAIR_LOOKUP[b] = PAIR_LOOKUP[b] || []).push({ heard: a, rule: r.id });
    });
  });
  function ruleById(id) {
    for (var i = 0; i < CONFUSION_RULES.length; i++) if (CONFUSION_RULES[i].id === id) return CONFUSION_RULES[i];
    return null;
  }
  function classifyWord(target, heard) {
    if (!heard) return { status: "missed", credit: 0, rule: null };
    if (target === heard) return { status: "ok", credit: 1, rule: null };
    var cands = PAIR_LOOKUP[target] || [];
    for (var i = 0; i < cands.length; i++)
      if (cands[i].heard === heard) return { status: "confusion", credit: 0.45, rule: cands[i].rule };
    if (phoneticFold(target) === phoneticFold(heard))
      return { status: "confusion", credit: 0.5, rule: guessRule(target, heard) };
    var sim = wordSim(target, heard);
    if (sim >= 0.72) return { status: "close", credit: 0.65, rule: guessRule(target, heard) };
    if (sim >= 0.5) return { status: "close", credit: 0.35, rule: guessRule(target, heard) };
    return { status: "wrong", credit: 0, rule: guessRule(target, heard) };
  }
  function guessRule(t, h) {
    if (/th/.test(t) && !/th/.test(h)) return "th-s-z";
    if (/^p|p/.test(t) && /b/.test(h)) return "p-b";
    if (/v/.test(t) && /f/.test(h)) return "f-v";
    if (/w/.test(t) && /v/.test(h)) return "w-v";
    if (/sh/.test(t) && /ch/.test(h) || /ch/.test(t) && /sh/.test(h)) return "sh-ch";
    if (/ed$/.test(t) && t.slice(0, -2) === h) return "ed-ending";
    if (/s$/.test(t) && t.slice(0, -1) === h) return "s-ending";
    return null;
  }
  /* Word alignment (DP) so one missed/extra word does not shift everything. */
  function align(tw, sw) {
    var m = tw.length, n = sw.length, dp = [], i, j;
    for (i = 0; i <= m; i++) { dp.push([]); for (j = 0; j <= n; j++) dp[i][j] = 0; }
    for (i = m - 1; i >= 0; i--) for (j = n - 1; j >= 0; j--) {
      var c = classifyWord(tw[i], sw[j]).credit;
      dp[i][j] = Math.max(c + dp[i + 1][j + 1], dp[i + 1][j], dp[i][j + 1] - 0.15);
    }
    var out = [], extra = []; i = 0; j = 0;
    while (i < m || j < n) {
      if (i < m && j < n) {
        var cl = classifyWord(tw[i], sw[j]);
        if (Math.abs(dp[i][j] - (cl.credit + dp[i + 1][j + 1])) < 1e-9) {
          out.push({ word: tw[i], heard: sw[j], status: cl.status, credit: cl.credit, rule: cl.rule }); i++; j++; continue;
        }
      }
      if (j < n && (i >= m || dp[i][j] === dp[i][j + 1] - 0.15)) { extra.push(sw[j]); j++; continue; }
      out.push({ word: tw[i], heard: "", status: "missed", credit: 0, rule: guessRule(tw[i], "") }); i++;
    }
    return { words: out, extra: extra };
  }
  /* assessSpeechPlus(target, heardOrAlternatives, {durationSec})
     heardOrAlternatives: string, or array of {transcript, confidence} from
     recognition alternatives (use maxAlternatives up to 5). Best alignment
     wins; a low-confidence best match is reported, not hidden. */
  function assessSpeechPlus(target, heardOrAlternatives, opts) {
    opts = opts || {};
    var alts = Array.isArray(heardOrAlternatives)
      ? heardOrAlternatives.map(function (a) { return typeof a === "string" ? { transcript: a, confidence: null } : a; })
      : [{ transcript: String(heardOrAlternatives || ""), confidence: null }];
    if (!alts.length) alts = [{ transcript: "", confidence: null }];
    var tw = words(target), best = null;
    alts.forEach(function (a) {
      var sw = words(a.transcript), al = align(tw, sw);
      var credit = al.words.reduce(function (s, w) { return s + w.credit; }, 0);
      var raw = tw.length ? Math.max(0, (credit - 0.25 * al.extra.length) / tw.length) : 0;
      if (!best || raw > best.raw) best = { raw: raw, alt: a, align: al, heardWords: sw };
    });
    var ok = best.align.words.filter(function (w) { return w.status === "ok"; }).length;
    var completeness = tw.length ? best.align.words.filter(function (w) { return w.heard; }).length / tw.length : 0;
    var accuracy = Math.round(100 * best.raw);
    var fluency = null, wpm = null;
    if (opts.durationSec && opts.durationSec > 0 && best.heardWords.length) {
      wpm = Math.round(best.heardWords.length / (opts.durationSec / 60));
      fluency = wpm >= 90 && wpm <= 160 ? 100 : wpm < 90 ? Math.max(40, Math.round(100 * wpm / 90)) : Math.max(60, 100 - (wpm - 160));
    }
    var score = fluency == null
      ? Math.round(0.75 * accuracy + 0.25 * 100 * completeness)
      : Math.round(0.6 * accuracy + 0.25 * 100 * completeness + 0.15 * fluency);
    var tips = [], seen = {};
    best.align.words.forEach(function (w) {
      if (w.status !== "ok" && w.rule && !seen[w.rule]) {
        seen[w.rule] = 1; var r = ruleById(w.rule);
        if (r) tips.push({ rule: r.id, contrast: r.contrast, word: w.word, heard: w.heard, tipAr: r.tipAr });
      }
    });
    return {
      score: score, accuracy: accuracy, completeness: Math.round(100 * completeness),
      fluency: fluency, wpm: wpm, heard: best.alt.transcript || "",
      confidence: best.alt.confidence, lowConfidence: best.alt.confidence != null && best.alt.confidence < 0.55,
      words: best.align.words, extra: best.align.extra, okCount: ok, total: tw.length,
      tips: tips.slice(0, 3),
      gradeAr: score >= 90 && !tips.length ? "ممتاز، نطقك واضح جدًا" : score >= 75 ? "كويس جدًا، فاضل لمسات صغيرة" :
        score >= 55 ? "قربت، ركّز على الكلمات المعلّمة وجرّب تاني" : "اسمع الجملة ببطء وكررها كلمة كلمة",
      honestAr: "ده تقييم بقواعد ومقارنة نصية للي المتصفح سمعه، مش تصحيح مدرّس ولا تحليل لكل صوت. لا يُحفظ أي تسجيل."
    };
  }

  /* ================= (5b) WRITING: explicit rules, safe auto-fix ================= */
  var SPELLING = {
    recieve: "receive", adress: "address", enviroment: "environment", goverment: "government",
    libary: "library", seperate: "separate", definately: "definitely", tomorow: "tomorrow",
    writting: "writing", studing: "studying", becouse: "because", wich: "which", whit: "with",
    freind: "friend", frind: "friend", beleive: "believe", acheive: "achieve", occassion: "occasion",
    neccessary: "necessary", accomodate: "accommodate", experiance: "experience", langauge: "language",
    grammer: "grammar", sentance: "sentence", excercise: "exercise", practive: "practice",
    realy: "really", usualy: "usually", finaly: "finally", especialy: "especially",
    diffrent: "different", importent: "important", intersting: "interesting", beautifull: "beautiful",
    succesful: "successful", usefull: "useful", carefull: "careful", happyness: "happiness",
    bussiness: "business", collage: "college", knowlege: "knowledge", untill: "until"
  };
  var IRREGULAR_PLURALS = { childs: "children", peoples: "people", mans: "men", womans: "women",
    foots: "feet", tooths: "teeth", informations: "information", advices: "advice",
    furnitures: "furniture", equipments: "equipment", homeworks: "homework", moneys: "money" };
  var CONNECTORS = ["because", "but", "so", "however", "although", "first", "then", "finally",
    "for example", "in addition", "on the other hand", "therefore", "while", "after", "before", "if", "when"];
  var WRITING_RULES = [
    { id: "capital-i", ar: "ضمير I دايمًا بحرف كبير" },
    { id: "sentence-capital", ar: "أول كل جملة بحرف كبير" },
    { id: "end-punctuation", ar: "اختم الجملة بنقطة أو علامة مناسبة" },
    { id: "double-word", ar: "كلمة مكررة بالغلط" },
    { id: "a-an", ar: "a قبل صوت ساكن وan قبل صوت متحرك" },
    { id: "subject-verb", ar: "الفعل يوافق الفاعل (he/she/it + s)" },
    { id: "be-agreement", ar: "am/is/are حسب الفاعل" },
    { id: "did-past", ar: "بعد did الفعل في المصدر من غير تصريف" },
    { id: "past-marker", ar: "مع yesterday/last لازم فعل ماضي" },
    { id: "modal-to", ar: "بعد can/must/will الفعل من غير to" },
    { id: "to-past", ar: "بعد to الفعل في المصدر" },
    { id: "double-comparative", ar: "مفيش more مع صفة آخرها er" },
    { id: "since-for", ar: "since + نقطة بداية، وfor + مدة" },
    { id: "spelling", ar: "إملاء كلمات شائعة الغلط" },
    { id: "irregular-plural", ar: "جمع غير منتظم أو اسم لا يُعدّ" },
    { id: "spacing", ar: "مسافات وعلامات ترقيم" },
    { id: "make-do", ar: "تراكيب ثابتة: make a mistake / do homework" },
    { id: "very-much", ar: "very much في آخر الجملة مش قبل الفعل" }
  ];
  function capLike(orig, fixed) {
    return /^[A-Z]/.test(orig) ? fixed.charAt(0).toUpperCase() + fixed.slice(1) : fixed;
  }
  /* checkWritingPlus(text, {minWords, keywords:[], level})
     Returns issues + a corrected version applying only SAFE fixes.
     Rubric dimensions are reported separately; no fake "AI grade". */
  function checkWritingPlus(text, opts) {
    opts = opts || {};
    var original = String(text || ""), fixed = original, issues = [];
    function issue(id, found, suggestion) {
      var r = WRITING_RULES.filter(function (x) { return x.id === id; })[0];
      issues.push({ rule: id, found: found, suggestion: suggestion, explainAr: r ? r.ar : "" });
    }
    function sub(re, fn, id) {
      fixed = fixed.replace(re, function () {
        var args = Array.prototype.slice.call(arguments), m = args[0];
        var out = fn.apply(null, args);
        if (out !== m) issue(id, m, out);
        return out;
      });
    }
    sub(/\s+([,.!?;:])/g, function (m, p) { return p; }, "spacing");
    sub(/([,.!?;:])([A-Za-z])/g, function (m, p, c) { return p + " " + c; }, "spacing");
    sub(/\b(\w+)(\s+\1\b)+/gi, function (m, w) { return w; }, "double-word");
    sub(/\bi\b/g, function () { return "I"; }, "capital-i");
    sub(/(^|[.!?]\s+)([a-z])/g, function (m, pre, c) { return pre + c.toUpperCase(); }, "sentence-capital");
    sub(/\ba\s+([aeiou][a-z]*)/gi, function (m, w) { return (/^(uni|use|user|one|once|eu)/i.test(w) ? "a " : "an ") + w; }, "a-an");
    sub(/\ban\s+([^aeiou\s][a-z]*)/gi, function (m, w) { return (/^(hour|honest|heir)/i.test(w) ? "an " : "a ") + w; }, "a-an");
    sub(/\b(he|she|it)\s+(go|play|work|live|like|want|need|speak|read|write|watch|study|teach|come|make|take|help|learn|visit|cook|clean|listen|look|think|know|feel|get|give|meet|call|ask|answer|start|finish|open|close|drive|walk|run|sleep|wake|arrive|stay|leave|bring|send|use|try|hope|agree|remember|forget|begin|choose|pay|say|tell|find|become|grow|wear|break|catch|win|sit|stand|put|cut|keep|hold|show|hear|spend|lose)\b/gi,
      function (m, subj, v) {
        var base = v.toLowerCase(), third = /(s|x|z|ch|sh)$/.test(base) ? base + "es"
          : /[^aeiou]y$/.test(base) ? base.slice(0, -1) + "ies" : base === "go" || base === "do" ? base + "es" : base + "s";
        return subj + " " + capLike(v, third);
      }, "subject-verb");
    sub(/\b(they|we|you)\s+(goes|plays|works|lives|likes|wants|needs|speaks|reads|writes|watches|studies|teaches|comes|makes|takes|helps|learns|visits|cooks|cleans|listens|looks|thinks|knows|feels|gets|gives|meets|calls|asks|answers|starts|finishes|opens|closes|drives|walks|runs|sleeps|wakes|arrives|stays|leaves|brings|sends|uses|tries|hopes|agrees|remembers|forgets|begins|chooses|pays|says|tells|finds|becomes|grows|wears|breaks|catches|wins|sits|stands|puts|cuts|keeps|holds|shows|hears|spends|loses)\b/gi,
      function (m, subj, v) {
        var base = v.toLowerCase().replace(/ies$/, "y").replace(/(ches|shes|sses|xes|zes)$/, function (s) { return s.slice(0, -2); }).replace(/s$/, "");
        if (base === "goe") base = "go"; if (base === "doe") base = "do";
        return subj + " " + base;
      }, "subject-verb");
    sub(/\b(I)\s+(is|are)\b/g, function (m, s) { return s + " am"; }, "be-agreement");
    sub(/\b(he|she|it)\s+(are|am)\b/gi, function (m, s) { return s + " is"; }, "be-agreement");
    sub(/\b(they|we|you)\s+(is|am)\b/gi, function (m, s) { return s + " are"; }, "be-agreement");
    var PAST_TO_BASE = { went: "go", came: "come", saw: "see", ate: "eat", bought: "buy", took: "take",
      made: "make", wrote: "write", spoke: "speak", taught: "teach", thought: "think", brought: "bring",
      gave: "give", got: "get", met: "meet", left: "leave", felt: "feel", found: "find", told: "tell",
      became: "become", began: "begin", chose: "choose", drove: "drive", forgot: "forget", knew: "know",
      paid: "pay", ran: "run", said: "say", sat: "sit", slept: "sleep", stood: "stand", understood: "understand",
      won: "win", wore: "wear", broke: "break", caught: "catch", did: "do", had: "have" };
    sub(/\b(did(?:n't| not)?|does(?:n't| not)?|do(?:n't| not)?)\s+(?:\w+\s+)?(went|came|saw|ate|bought|took|made|wrote|spoke|taught|thought|brought|gave|got|met|left|felt|found|told|became|began|chose|drove|forgot|knew|paid|ran|said|sat|slept|stood|understood|won|wore|broke|caught|did|had)\b/gi,
      function (m, aux, v) { return m.replace(new RegExp(v + "$", "i"), PAST_TO_BASE[v.toLowerCase()]); }, "did-past");
    sub(/\b(can|could|will|would|must|should|may|might)\s+to\s+([a-z]+)/gi,
      function (m, modal, v) { return modal + " " + v; }, "modal-to");
    sub(/\bto\s+(went|came|saw|ate|bought|took|made|wrote|spoke|taught|thought|brought|gave|got|met|left|felt|found|told|became|began|chose|drove|forgot|knew|paid|ran|said|sat|slept|stood|understood|won|wore|broke|caught|did|had)\b/gi,
      function (m, v) { return "to " + PAST_TO_BASE[v.toLowerCase()]; }, "to-past");
    sub(/\bmore\s+(\w+er)\b/gi, function (m, w) { return w; }, "double-comparative");
    sub(/\bsince\s+(\d+|two|three|four|five|six|seven|eight|nine|ten)\s+(years|months|weeks|days)\b/gi,
      function (m, n, u) { return "for " + n + " " + u; }, "since-for");
    sub(/\bfor\s+(201\d|202\d)\b/g, function (m, y) { return "since " + y; }, "since-for");
    sub(/\bdo\s+a\s+mistake\b/gi, function () { return "make a mistake"; }, "make-do");
    sub(/\bmake\s+(my|your|his|her|our|their)?\s*homework\b/gi,
      function (m, poss) { return "do " + (poss ? poss + " " : "") + "homework"; }, "make-do");
    sub(/\bI\s+very\s+much\s+(like|love|enjoy|want|need)\b/gi,
      function (m, v) { return "I " + v + " very much"; }, "very-much");
    Object.keys(SPELLING).forEach(function (bad) {
      sub(new RegExp("\\b" + bad + "\\b", "gi"), function (m) { return capLike(m, SPELLING[bad]); }, "spelling");
    });
    Object.keys(IRREGULAR_PLURALS).forEach(function (bad) {
      sub(new RegExp("\\b" + bad + "\\b", "gi"), function (m) { return capLike(m, IRREGULAR_PLURALS[bad]); }, "irregular-plural");
    });
    var trimmed = fixed.trim();
    if (trimmed && !/[.!?]["']?$/.test(trimmed)) { fixed = trimmed + "."; issue("end-punctuation", trimmed.slice(-24), trimmed.slice(-24) + "."); }
    if (/\b(yesterday|last night|last week|last year)\b/i.test(original) &&
        !/\b(went|came|saw|ate|bought|took|made|wrote|spoke|was|were|had|did|visited|worked|played|watched|studied|travelled|traveled)\b/i.test(original))
      issue("past-marker", "yesterday / last …", "استخدم فعل ماضي: I went / I visited …");
    var ws = words(original), sentences = original.split(/[.!?]+/).filter(function (s) { return s.trim(); });
    var uniq = {}; ws.forEach(function (w) { uniq[w] = 1; });
    var connectorsUsed = CONNECTORS.filter(function (c) { return norm(original).indexOf(c) > -1; });
    var keywords = opts.keywords || [];
    var kwHit = keywords.filter(function (k) { return norm(original).indexOf(norm(k)) > -1; });
    var minWords = opts.minWords || 40;
    var errorsPer100 = ws.length ? Math.round(1000 * issues.length / ws.length) / 10 : 0;
    var rubric = {
      taskCompletion: keywords.length ? Math.round(100 * kwHit.length / keywords.length)
        : Math.min(100, Math.round(100 * ws.length / minWords)),
      length: Math.min(100, Math.round(100 * ws.length / minWords)),
      grammarMechanics: Math.max(0, 100 - issues.length * 8),
      vocabularyDiversity: ws.length ? Math.round(100 * Object.keys(uniq).length / ws.length) : 0,
      cohesion: Math.min(100, connectorsUsed.length * 25),
      sentenceVariety: Math.min(100, sentences.length * 20)
    };
    var score = Math.round(0.3 * rubric.grammarMechanics + 0.2 * rubric.taskCompletion +
      0.15 * rubric.length + 0.15 * rubric.cohesion + 0.1 * rubric.vocabularyDiversity + 0.1 * rubric.sentenceVariety);
    return {
      score: score, rubric: rubric, issues: issues, corrected: fixed.trim(),
      wordCount: ws.length, sentenceCount: sentences.length, errorsPer100Words: errorsPer100,
      connectorsUsed: connectorsUsed, keywordsHit: kwHit, keywordsMissed: keywords.filter(function (k) { return kwHit.indexOf(k) < 0; }),
      gradeAr: score >= 85 ? "كتابة قوية وواضحة" : score >= 70 ? "كويسة، مع تصليحات بسيطة" :
        score >= 50 ? "المعنى واصل، راجع القواعد المعلّمة" : "ابدأ بجمل قصيرة صحيحة وبعدين كبّرها",
      honestAr: "تصحيح بقواعد صريحة على الجهاز، مش ذكاء اصطناعي ومش بديل عن مدرّس يراجع الأسلوب والمعنى."
    };
  }
  var WRITING_PROMPTS = [
    { id: "wr-a1", level: "A1", minWords: 30, promptAr: "اكتب عن نفسك: اسمك، ساكن فين، وشغلك أو دراستك، وحاجة بتحبها.", keywords: ["live", "like"] },
    { id: "wr-a2", level: "A2", minWords: 50, promptAr: "اكتب عن يومك امبارح: صحيت إمتى وعملت إيه.", keywords: ["yesterday", "then"] },
    { id: "wr-b1", level: "B1", minWords: 80, promptAr: "اكتب عن خطتك لتعلم الإنجليزية السنة دي وليه مهمة ليك.", keywords: ["because", "will"] },
    { id: "wr-b2", level: "B2", minWords: 110, promptAr: "هل الشغل من البيت أفضل من المكتب؟ ادّي رأيك بسببين ومثال.", keywords: ["however", "for example"] },
    { id: "wr-c1", level: "C1", minWords: 140, promptAr: "ناقش تأثير التكنولوجيا على التعليم، مع وجهة نظر مضادة وردّ عليها.", keywords: ["although", "therefore"] }
  ];

  /* ================= (6) PLACEMENT PLUS =================
     Current live test (placement.js/json): grammar 20 drawn from 110,
     listening only 3 clips x1 question, 1 reading passage, vocab estimate,
     speaking+writing optional and NOT counted. This bank widens it:
     grammar 30, listening 15, reading 5 passages x4, speaking 10 tasks.
     Administered run: grammar 20 + listening 10 + reading 8 + speaking 3
     = 41 responses, about 18-22 minutes. Speaking counts when taken;
     when skipped (no mic / wrapper) weights re-normalise + confidence drops. */
  function G(id, level, q, opts, ans, why) { return { id: id, level: level, q: q, opts: opts, ans: ans, whyAr: why }; }
  var PLACEMENT_GRAMMAR = [
    G("pg-a1-1", "A1", "I ___ a teacher.", ["is", "am", "are", "be"], 1, "مع I بنستخدم am."),
    G("pg-a1-2", "A1", "She ___ a small car.", ["have", "has", "having", "haves"], 1, "مع she الفعل بياخد s: has."),
    G("pg-a1-3", "A1", "There ___ three books on the table.", ["is", "am", "are", "be"], 2, "الجمع مع are."),
    G("pg-a1-4", "A1", "We have English ___ Monday.", ["in", "at", "on", "by"], 2, "أيام الأسبوع مع on."),
    G("pg-a1-5", "A1", "He can ___ very well.", ["swims", "swim", "swimming", "swam"], 1, "بعد can الفعل في المصدر."),
    G("pg-a1-6", "A1", "___ you like coffee?", ["Does", "Do", "Is", "Are"], 1, "السؤال مع you بيبدأ بـ Do."),
    G("pg-a2-1", "A2", "Yesterday I ___ to the market.", ["go", "goes", "went", "going"], 2, "yesterday يعني ماضي: went."),
    G("pg-a2-2", "A2", "This bag is ___ than that one.", ["heavy", "heavier", "heaviest", "more heavy"], 1, "المقارنة بـ heavier + than."),
    G("pg-a2-3", "A2", "Look at the clouds! It ___ rain.", ["is going to", "go to", "goes", "went"], 0, "توقع من دليل حاضر: is going to."),
    G("pg-a2-4", "A2", "You ___ smoke in the hospital.", ["mustn't", "don't have to", "needn't", "wouldn't"], 0, "المنع بـ mustn't."),
    G("pg-a2-5", "A2", "Is there ___ milk in the fridge?", ["some", "any", "many", "a"], 1, "في السؤال غالبًا any."),
    G("pg-a2-6", "A2", "I stayed at home ___ I was tired.", ["so", "because", "but", "or"], 1, "because بتدي السبب."),
    G("pg-b1-1", "B1", "I have lived here ___ 2020.", ["for", "since", "from", "until"], 1, "since + نقطة بداية."),
    G("pg-b1-2", "B1", "This bridge ___ in 1990.", ["built", "was built", "has build", "is build"], 1, "مبني للمجهول في الماضي: was built."),
    G("pg-b1-3", "B1", "If it rains tomorrow, we ___ at home.", ["stay", "stayed", "will stay", "would stayed"], 2, "الشرط الأول: If + present, will."),
    G("pg-b1-4", "B1", "The man ___ called you is my uncle.", ["which", "who", "where", "whose"], 1, "who للأشخاص."),
    G("pg-b1-5", "B1", "When I was young, I ___ play football every day.", ["use to", "used to", "am used", "using"], 1, "عادة في الماضي: used to."),
    G("pg-b1-6", "B1", "___ it was cold, we went for a walk.", ["Because", "Although", "So", "Unless"], 1, "Although للتناقض."),
    G("pg-b2-1", "B2", "If I ___ known, I would have helped you.", ["have", "had", "would", "has"], 1, "الشرط التالت: If + had + p.p."),
    G("pg-b2-2", "B2", "___ the rain, the match continued.", ["Despite", "Although", "Because", "Unless"], 0, "Despite + اسم."),
    G("pg-b2-3", "B2", "She said that she ___ busy that day.", ["is", "was", "be", "will"], 1, "الكلام المنقول بيرجع خطوة للماضي."),
    G("pg-b2-4", "B2", "The report ___ already.", ["has been finished", "has finish", "finished yesterday already", "is finish"], 0, "مبني للمجهول في المضارع التام."),
    G("pg-b2-5", "B2", "You won't pass ___ you study.", ["if", "unless", "because", "so"], 1, "unless يعني إلا لو."),
    G("pg-b2-6", "B2", "I wish I ___ taller.", ["am", "was", "were", "be"], 2, "بعد wish بنستخدم were."),
    G("pg-c1-1", "C1", "Rarely ___ such a clear explanation.", ["I have heard", "have I heard", "I heard have", "did I heard"], 1, "بعد Rarely بيحصل قلب للفاعل والمساعد."),
    G("pg-c1-2", "C1", "The doctor suggested that he ___ more rest.", ["gets", "get", "gotten", "getting"], 1, "بعد suggest that الفعل في المصدر."),
    G("pg-c1-3", "C1", "It was the manager ___ approved the plan.", ["which", "who", "whom plan", "where"], 1, "جملة التركيز It was ... who."),
    G("pg-c1-4", "C1", "___ the report, she sent it to the team.", ["Having finished", "Finish", "Finished she", "To finishing"], 0, "Having + p.p. لفعل خلص قبل اللي بعده."),
    G("pg-c1-5", "C1", "He ___ have been tired; he worked all night.", ["must", "can't to", "should to", "may to"], 0, "استنتاج قوي عن الماضي: must have been."),
    G("pg-c1-6", "C1", "Please take these costs ___ account.", ["in", "into", "on", "at"], 1, "التركيب الثابت take into account.")
  ];
  function LI(id, level, text, q, opts, ans, why) {
    return { id: id, level: level, audioText: text, audioFile: null, q: q, opts: opts, ans: ans, whyAr: why };
  }
  /* audioFile stays null until recorded audio exists; TTS (speak) is fallback.
     Play each clip twice max, hide the transcript until after answering. */
  var PLACEMENT_LISTENING = [
    LI("pl-a1-1", "A1", "The train leaves at seven thirty in the morning.", "القطار بيتحرك الساعة كام؟", ["سبعة ونص الصبح", "سبعة ونص بالليل", "تمانية ونص الصبح"], 0, "قال: seven thirty in the morning."),
    LI("pl-a1-2", "A1", "My sister works in a hospital near our house.", "أخته بتشتغل فين؟", ["مدرسة", "مستشفى", "بنك"], 1, "قال: works in a hospital."),
    LI("pl-a1-3", "A1", "I would like two kilos of oranges, please.", "هو عايز إيه؟", ["كيلو برتقال", "اتنين كيلو برتقال", "اتنين كيلو تفاح"], 1, "قال: two kilos of oranges."),
    LI("pl-a2-1", "A2", "We missed the bus, so we took a taxi to the station.", "راحوا المحطة إزاي؟", ["بالأتوبيس", "بالتاكسي", "مشيًا"], 1, "فاتهم الأتوبيس فخدوا تاكسي."),
    LI("pl-a2-2", "A2", "The shop is closed on Sundays, but it opens early on Saturdays.", "المحل بيقفل إمتى؟", ["السبت", "الأحد", "كل يوم بدري"], 1, "قال: closed on Sundays."),
    LI("pl-a2-3", "A2", "Ahmed is taller than his brother, but his brother is faster.", "مين الأسرع؟", ["أحمد", "أخو أحمد", "الاتنين زي بعض"], 1, "أحمد أطول، وأخوه أسرع."),
    LI("pl-b1-1", "B1", "Although the course was difficult, she finished it with excellent results.", "إيه اللي حصل؟", ["سابت الكورس", "خلصته بنتائج ممتازة رغم صعوبته", "الكورس كان سهل"], 1, "Although بتوضح التناقض."),
    LI("pl-b1-2", "B1", "The meeting has been moved from Tuesday to Thursday afternoon.", "الاجتماع بقى إمتى؟", ["الثلاثاء", "الخميس بعد الظهر", "الخميس الصبح"], 1, "اتنقل للخميس بعد الظهر."),
    LI("pl-b1-3", "B1", "You should save your work before you close the program.", "النصيحة إيه؟", ["اقفل البرنامج الأول", "احفظ شغلك قبل القفل", "امسح الشغل"], 1, "قال: save your work before you close."),
    LI("pl-b2-1", "B2", "Had we left earlier, we would not have missed the beginning of the lecture.", "ليه فاتتهم بداية المحاضرة؟", ["خرجوا متأخر", "المحاضرة اتلغت", "خرجوا بدري"], 0, "لو كانوا خرجوا بدري ماكانش فاتتهم."),
    LI("pl-b2-2", "B2", "The new policy, which was announced last week, will affect small businesses most.", "السياسة هتأثر أكتر على مين؟", ["الشركات الكبيرة", "المشاريع الصغيرة", "الحكومة"], 1, "قال: affect small businesses most."),
    LI("pl-b2-3", "B2", "Despite his experience, he found the interview surprisingly challenging.", "المقابلة كانت إزاي بالنسبة له؟", ["سهلة بسبب خبرته", "صعبة على غير المتوقع", "اتأجلت"], 1, "Despite his experience ... challenging."),
    LI("pl-c1-1", "C1", "The findings, though preliminary, suggest a stronger link than previously assumed.", "النتائج بتقول إيه؟", ["الرابط أضعف", "الرابط أقوى مما كان متوقعًا، لكن النتائج أولية", "مفيش رابط"], 1, "though preliminary + stronger link."),
    LI("pl-c1-2", "C1", "Far from solving the problem, the decision merely postponed it.", "القرار عمل إيه؟", ["حل المشكلة", "أجّل المشكلة بس", "لغى القرار"], 1, "Far from solving ... merely postponed."),
    LI("pl-c1-3", "C1", "Were the budget to increase, the team could hire two additional researchers.", "لو الميزانية زادت، هيعملوا إيه؟", ["يقللوا الفريق", "يعيّنوا باحثين اتنين كمان", "يوقفوا البحث"], 1, "Were the budget to increase = لو زادت.")
  ];
  function RD(id, level, title, text, qs) { return { id: id, level: level, title: title, text: text, questions: qs }; }
  function RQ(q, opts, ans, why) { return { q: q, opts: opts, ans: ans, whyAr: why }; }
  var PLACEMENT_READING = [
    RD("pr-a1", "A1", "My Day", "Omar gets up at six every day. He drinks tea and eats bread with cheese. Then he goes to work by bus. In the evening, he reads a book and sleeps at ten.",
      [RQ("Omar gets up at ___.", ["five", "six", "ten"], 1, "أول جملة."),
       RQ("He goes to work by ___.", ["car", "bus", "train"], 1, "قال by bus."),
       RQ("In the evening, he ___.", ["reads a book", "plays football", "cooks dinner"], 0, "قال reads a book."),
       RQ("He sleeps at ___.", ["six", "nine", "ten"], 2, "آخر جملة.")]),
    RD("pr-a2", "A2", "A Trip to Alexandria", "Last summer, Mona travelled to Alexandria with her family. They stayed in a small hotel near the sea. Every morning they walked on the beach, and in the afternoon they visited old places in the city. Mona liked the trip because the weather was nice and the food was delicious.",
      [RQ("Mona travelled ___ summer.", ["next", "last", "every"], 1, "Last summer."),
       RQ("The hotel was near ___.", ["the sea", "the station", "a market"], 0, "near the sea."),
       RQ("In the afternoon, they ___.", ["slept", "visited old places", "swam all day"], 1, "visited old places."),
       RQ("Mona liked the trip because ___.", ["it was cheap", "the weather and food were good", "she travelled alone"], 1, "آخر جملة.")]),
    RD("pr-b1", "B1", "Learning Online", "Online courses have become popular because students can study at any time. However, learning alone is not always easy. Some students stop after a few weeks because they miss a teacher who can answer their questions. Experts advise learners to make a weekly plan and study with a friend, even online, to stay motivated.",
      [RQ("Online courses are popular because ___.", ["they are always free", "students can study at any time", "they need no plan"], 1, "أول جملة."),
       RQ("Some students stop because ___.", ["the courses are short", "they miss a teacher's help", "they have no internet"], 1, "they miss a teacher."),
       RQ("Experts advise learners to ___.", ["study alone", "make a plan and study with a friend", "stop after a week"], 1, "آخر جملة."),
       RQ("The word 'motivated' is closest to ___.", ["wanting to continue", "tired", "confused"], 0, "stay motivated يعني يكمل بحماس.")]),
    RD("pr-b2", "B2", "The Value of Sleep", "Research shows that sleep affects memory more than most people realise. During deep sleep, the brain organises what we learned during the day. Students who sleep well after studying usually remember more than those who stay up all night. Nevertheless, many adults sacrifice sleep for work, unaware that tiredness reduces both creativity and decision-making the following day.",
      [RQ("Deep sleep helps the brain ___.", ["forget the day", "organise what was learned", "work faster at night"], 1, "organises what we learned."),
       RQ("Students who sleep well ___.", ["remember more", "study less", "wake up later"], 0, "usually remember more."),
       RQ("Many adults sacrifice sleep for ___.", ["sport", "work", "travel"], 1, "sacrifice sleep for work."),
       RQ("'Nevertheless' introduces ___.", ["a result", "a contrast", "an example"], 1, "Nevertheless للتناقض.")]),
    RD("pr-c1", "C1", "Cities and Green Space", "Urban planners increasingly argue that green space is not a luxury but a necessity. Parks reduce heat, absorb rainwater and provide residents with places to exercise and meet. Critics counter that land in dense cities is too valuable for parks, yet studies suggest that neighbourhoods near green areas enjoy better health and even higher property values, which complicates the purely economic argument.",
      [RQ("Planners argue green space is ___.", ["a luxury", "a necessity", "a waste of land"], 1, "not a luxury but a necessity."),
       RQ("Parks do NOT ___.", ["reduce heat", "absorb rainwater", "increase traffic"], 2, "المذكور: حرارة ومية ومقابلة الناس."),
       RQ("Critics say land is ___.", ["too valuable for parks", "useless", "only for housing"], 0, "too valuable for parks."),
       RQ("The last sentence suggests the economic argument is ___.", ["fully proven", "more complex than it seems", "irrelevant"], 1, "complicates the argument.")])
  ];
  var PLACEMENT_SPEAKING = [
    { id: "ps-a1-1", level: "A1", type: "repeat", text: "I live in a small city with my family.", seconds: 15 },
    { id: "ps-a1-2", level: "A1", type: "free", promptAr: "عرّف بنفسك: اسمك وساكن فين وبتعمل إيه.", keywords: ["my name", "live", "work", "study"], seconds: 30 },
    { id: "ps-a2-1", level: "A2", type: "repeat", text: "Yesterday we visited a very busy market.", seconds: 15 },
    { id: "ps-a2-2", level: "A2", type: "free", promptAr: "اتكلم عن يومك امبارح من الصبح لليل.", keywords: ["yesterday", "then", "after"], seconds: 40 },
    { id: "ps-b1-1", level: "B1", type: "repeat", text: "I think three cheap tickets will help us travel.", seconds: 15 },
    { id: "ps-b1-2", level: "B1", type: "free", promptAr: "اتكلم عن خطتك لتعلم الإنجليزية وليه مهمة ليك.", keywords: ["because", "will", "plan"], seconds: 45 },
    { id: "ps-b2-1", level: "B2", type: "repeat", text: "Although the weather was worse, we shared the journey.", seconds: 15 },
    { id: "ps-b2-2", level: "B2", type: "free", promptAr: "هل الشغل من البيت أفضل؟ ادّي رأيك بسببين.", keywords: ["however", "because", "for example"], seconds: 60 },
    { id: "ps-c1-1", level: "C1", type: "repeat", text: "Effective communication requires patience, precision and practice.", seconds: 15 },
    { id: "ps-c1-2", level: "C1", type: "free", promptAr: "ناقش تأثير التكنولوجيا على التعليم مع وجهة نظر مضادة.", keywords: ["although", "however", "therefore"], seconds: 75 }
  ];
  var PLACEMENT_BLUEPRINT = {
    minutes: "18-22",
    administered: { grammar: 20, listening: 10, readingQuestions: 8, speakingTasks: 3, totalResponses: 41 },
    weights: { grammar: 30, listening: 25, reading: 25, speaking: 20 },
    rulesAr: [
      "القواعد: 4 أسئلة من كل مستوى A1–C1 مخلوطة، والإجابة الصح مش بتظهر إلا في النهاية.",
      "الاستماع: 10 مقاطع (2 من كل مستوى)، كل مقطع يتشغل مرتين بالكتير والنص مخفي لحد الإجابة.",
      "القراءة: قطعتين، التانية في مستوى نتيجة القواعد التقريبية، كل قطعة 4 أسئلة.",
      "الكلام: جملة تكرار + قراءة جملة + كلام حر قصير. اختياري لو الميكروفون مش متاح، وساعتها الأوزان بتتوزع على الباقي والثقة بتقل.",
      "النتيجة: مستوى عام + مستوى كل مهارة + أضعف مهارة وخطوة جاية مقترحة. تقدير إرشادي مش شهادة CEFR رسمية."
    ]
  };
  function levelFromPct(pct) {
    return pct >= 88 ? "C1" : pct >= 72 ? "B2" : pct >= 55 ? "B1" : pct >= 38 ? "A2" : "A1";
  }
  function seededPick(arr, n, seed) {
    var a = arr.slice(), s = (seed || 1) % 2147483647; if (s <= 0) s += 2147483646;
    function rnd() { return (s = s * 16807 % 2147483647) / 2147483647; }
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a.slice(0, n);
  }
  /* selectPlacementPlus({seed, grammarLevel}) -> administered ids per skill */
  function selectPlacementPlus(opts) {
    opts = opts || {}; var seed = opts.seed || 42;
    var grammar = [], listening = [];
    LEVELS.forEach(function (lv, i) {
      grammar = grammar.concat(seededPick(PLACEMENT_GRAMMAR.filter(function (x) { return x.level === lv; }), 4, seed + i));
      listening = listening.concat(seededPick(PLACEMENT_LISTENING.filter(function (x) { return x.level === lv; }), 2, seed + 50 + i));
    });
    var gIdx = Math.max(0, LEVELS.indexOf(opts.grammarLevel || "B1"));
    var readingLevels = [LEVELS[Math.max(0, gIdx - 1)], LEVELS[gIdx]];
    var reading = readingLevels.map(function (lv) {
      return PLACEMENT_READING.filter(function (x) { return x.level === lv; })[0];
    });
    var speaking = [
      PLACEMENT_SPEAKING.filter(function (x) { return x.level === LEVELS[gIdx] && x.type === "repeat"; })[0],
      PLACEMENT_SPEAKING.filter(function (x) { return x.level === LEVELS[Math.min(4, gIdx + 1)] && x.type === "repeat"; })[0],
      PLACEMENT_SPEAKING.filter(function (x) { return x.level === LEVELS[gIdx] && x.type === "free"; })[0]
    ];
    return { grammar: grammar, listening: listening, reading: reading, speaking: speaking,
      totalResponses: grammar.length + listening.length +
        reading.reduce(function (s, p) { return s + p.questions.length; }, 0) + speaking.length };
  }
  /* scorePlacementPlus({grammar:{correct,total}, listening:{...}, reading:{...},
        speaking:{score:0-100}|null}) — speaking null = skipped / no mic. */
  function scorePlacementPlus(res) {
    res = res || {};
    var pct = {};
    ["grammar", "listening", "reading"].forEach(function (k) {
      var r = res[k] || {}; pct[k] = r.total ? Math.round(100 * (r.correct || 0) / r.total) : null;
    });
    pct.speaking = res.speaking && typeof res.speaking.score === "number"
      ? Math.max(0, Math.min(100, Math.round(res.speaking.score))) : null;
    var w = PLACEMENT_BLUEPRINT.weights, sumW = 0, sum = 0;
    Object.keys(w).forEach(function (k) { if (pct[k] != null) { sumW += w[k]; sum += w[k] * pct[k]; } });
    var overallPct = sumW ? Math.round(sum / sumW) : 0;
    var skillLevels = {}, weakest = null;
    Object.keys(pct).forEach(function (k) {
      skillLevels[k] = pct[k] == null ? null : levelFromPct(pct[k]);
      if (pct[k] != null && (weakest == null || pct[k] < pct[weakest])) weakest = k;
    });
    var nextAr = { grammar: "ابدأ بدروس القواعد في مستواك وراجع أخطاء الاختبار.",
      listening: "اسمع كل يوم 10 دقائق: حلقة شادوينج واحدة وكرر وراها بصوت عالي.",
      reading: "اقرأ قصة قصيرة من مكتبة القراءة في مستواك كل يومين.",
      speaking: "سجّل نفسك في مهمة كلام واحدة يوميًا وقارن بالجملة النموذج." };
    return {
      overallPct: overallPct, level: levelFromPct(overallPct), skillPct: pct, skillLevels: skillLevels,
      weakest: weakest, speakingSkipped: pct.speaking == null,
      confidence: pct.speaking == null ? "متوسطة (من غير كلام)" : "عالية",
      recommendationAr: weakest ? nextAr[weakest] : "",
      honestAr: "تقدير إرشادي من قواعد وأسئلة ثابتة، مش شهادة CEFR رسمية ومش تصحيح مدرّس."
    };
  }

  /* ================= (7) PHONICS BATCH 2 — AFTER ITEMS 1-6 =================
     سكريبتات عبدالرحمن وصلت كاملة في PDF (انظر sourcePdf). التنفيذ بعد
     البنود 1-6، بدءًا من بعد الست حلقات اللي نزلوا: الباقي 16 حلقة
     (7-22). تُنتج عينة حلقة 7 أولًا لاعتماد عبدالرحمن قبل إكمال الست
     عشرة، بنفس شروط الصوتيات المعتمدة. لا إنتاج داخل هذه المعاينة. */
  var PHONICS_BATCH2 = {
    status: "pending-after-items-1-6",
    sourcePdf: "~/workspace/user/files/upload-42ef2850.pdf",
    currentEpisodes: 6,
    remainingEpisodes: 16,
    episodeRange: "7-22",
    gateAr: "عينة حلقة 7 لاعتماد عبدالرحمن أولًا، وبعد الاعتماد تُكمل الحلقات 8-22.",
    conditionsAr: [
      "صوت معلم راجل حماسي من دون تهتهة، والعربي بالعامية الخفيفة",
      "Qulha تُكتب Qulha دائمًا وتُنطق «ئولها»",
      "المقدمة: سلسلة صوتيات قولها من تطبيق قولها",
      "افتتاحية مشهد تفاعلي وكل جملة شادوينج لوحدها على الشاشة",
      "من دون موسيقى"
    ],
    noteAr: "البند 7 يُنفذ من سكريبتات PDF عبدالرحمن بعد البنود 1-6، ولا يُنتج الآن داخل مهمة المعاينة هذه."
  };

  /* ================= Mic helper (no recording kept) ================= */
  function micSupport() {
    if (typeof window === "undefined") return { supported: false, reason: "no-window" };
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    return { supported: !!SR, reason: SR ? "ok" : "unsupported-browser",
      hintAr: SR ? "" : "المتصفح ده مش بيدعم التعرف على الكلام. افتح قولها من كروم، أو اكتب الجملة بدل الكلام." };
  }
  /* startRecognitionPlus({onResult(alternatives), onError(code, hintAr), lang})
     Returns the recognition object or null. Transcript only; nothing stored. */
  function startRecognitionPlus(opts) {
    opts = opts || {};
    var sup = micSupport();
    if (!sup.supported) { if (opts.onError) opts.onError(sup.reason, sup.hintAr); return null; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var rec = new SR();
    rec.lang = opts.lang || "en-US";
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 5;
    var startedAt = Date.now();
    rec.onresult = function (ev) {
      var alts = [], r = ev.results && ev.results[0];
      if (r) for (var i = 0; i < r.length; i++)
        alts.push({ transcript: (r[i].transcript || "").trim(), confidence: r[i].confidence == null ? null : r[i].confidence });
      if (opts.onResult) opts.onResult(alts, (Date.now() - startedAt) / 1000);
    };
    rec.onerror = function (ev) {
      var code = (ev && ev.error) || "unknown";
      var hints = {
        "not-allowed": "الميكروفون مرفوض. اسمح للمتصفح بالميكروفون من إعدادات الموقع، أو اكتب الجملة.",
        "service-not-allowed": "خدمة التعرف على الكلام مش متاحة هنا (ممكن بسبب غلاف التطبيق). جرّب من كروم مباشرة.",
        "no-speech": "مش سامعك. قرّب من المايك واتكلم بصوت واضح وجرّب تاني.",
        "audio-capture": "مفيش ميكروفون متاح على الجهاز ده.",
        "network": "التعرف على الكلام محتاج نت في كروم. اتأكد من الاتصال أو اكتب الجملة."
      };
      if (opts.onError) opts.onError(code, hints[code] || "حصلت مشكلة في التسجيل، جرّب تاني أو اكتب الجملة.");
    };
    try { rec.start(); } catch (e) { if (opts.onError) opts.onError("start-failed", "مش قادر أبدأ التسجيل، جرّب تاني."); return null; }
    return rec;
  }

  function counts() {
    return {
      confusionRules: CONFUSION_RULES.length,
      minimalPairs: CONFUSION_RULES.reduce(function (s, r) { return s + r.pairs.length; }, 0),
      speechTargets: SPEECH_TARGETS.length,
      writingRules: WRITING_RULES.length,
      spellingEntries: Object.keys(SPELLING).length,
      irregularPlurals: Object.keys(IRREGULAR_PLURALS).length,
      writingPrompts: WRITING_PROMPTS.length,
      placementGrammar: PLACEMENT_GRAMMAR.length,
      placementListening: PLACEMENT_LISTENING.length,
      placementReadingPassages: PLACEMENT_READING.length,
      placementReadingQuestions: PLACEMENT_READING.reduce(function (s, p) { return s + p.questions.length; }, 0),
      placementSpeaking: PLACEMENT_SPEAKING.length,
      phonicsBatch2Status: PHONICS_BATCH2.status
    };
  }

  var api = {
    VERSION: VERSION, LEVELS: LEVELS, MIC_LIMITS: MIC_LIMITS,
    CONFUSION_RULES: CONFUSION_RULES, SPEECH_TARGETS: SPEECH_TARGETS,
    assessSpeechPlus: assessSpeechPlus, classifyWord: classifyWord,
    WRITING_RULES: WRITING_RULES, WRITING_PROMPTS: WRITING_PROMPTS,
    SPELLING: SPELLING, checkWritingPlus: checkWritingPlus,
    PLACEMENT_GRAMMAR: PLACEMENT_GRAMMAR, PLACEMENT_LISTENING: PLACEMENT_LISTENING,
    PLACEMENT_READING: PLACEMENT_READING, PLACEMENT_SPEAKING: PLACEMENT_SPEAKING,
    PLACEMENT_BLUEPRINT: PLACEMENT_BLUEPRINT,
    selectPlacementPlus: selectPlacementPlus, scorePlacementPlus: scorePlacementPlus,
    levelFromPct: levelFromPct, PHONICS_BATCH2: PHONICS_BATCH2,
    micSupport: micSupport, startRecognitionPlus: startRecognitionPlus, counts: counts
  };
  root.QulhaAssessPlus = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);
