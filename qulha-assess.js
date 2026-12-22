/* Qulha v267 preview: real speaking + writing assessment.
   Writing first: an on-device rules engine for grammar, mechanics and the
   common mistakes of Egyptian/Arabic learners, with a corrected version.
   Speaking: browser speech recognition compared word by word with the model
   sentence (alignment, close/missed words, pronunciation tips).
   Honest limits, shown in the UI: this is rules + recognition, not a human
   teacher and not phoneme-level scoring. Everything free, no paywall,
   no music, results stored locally only. Builds on live v266. */
(function () {
  "use strict";
  var AKEY = "qulha.assess.v1", TASK_KEY = "qulha.tasks.v1";
  function LSget(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function LSset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function isEn() { try { return document.documentElement.lang === "en"; } catch (e) { return false; } }
  function L(ar, en) { return isEn() ? en : ar; }
  function track(ev, p) { try { if (window.qTrack) window.qTrack(ev, p || {}); } catch (e) {} }
  function say(t, rate) {
    try { if (typeof speak === "function") { speak(t, rate || 0.85); return; } } catch (e) {}
    try { var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = rate || 0.85; speechSynthesis.speak(u); } catch (e) {}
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
    try { if (window.qulhaAddCardXP) window.qulhaAddCardXP(n / 10); } catch (e) {}
  }
  function assessState() {
    var s = LSget(AKEY, null);
    if (!s || typeof s !== "object") s = { history: [], bestSpeak: {}, attempts: {} };
    if (!s.history) s.history = [];
    if (!s.bestSpeak) s.bestSpeak = {};
    if (!s.attempts) s.attempts = {};
    return s;
  }
  function saveAssess(s) { s.history = s.history.slice(-40); LSset(AKEY, s); }
  function recordResult(kind, score, level, lesson) {
    var s = assessState();
    s.history.push({ t: Date.now(), kind: kind, score: score, level: level || "", lesson: lesson || "" });
    saveAssess(s);
    track("assess_" + kind, { score: score, level: level || "", lesson: lesson || "" });
  }

  /* ============================ WRITING ENGINE ============================ */
  var BASE_VERBS = ("go play watch study work live like love want need speak read write eat drink come make take see buy help learn teach visit travel cook clean listen wait look think know feel get give meet call ask answer start finish open close drive walk run swim sing dance sleep wake arrive stay leave bring send receive use try hope agree understand remember forget begin choose pay say tell find become grow drive wear break catch win sit stand put cut set let keep hold show hear speak spend lose").split(" ");
  var PAST = { went: "go", came: "come", saw: "see", ate: "eat", drank: "drink", bought: "buy", took: "take", made: "make", wrote: "write", spoke: "speak", taught: "teach", thought: "think", brought: "bring", gave: "give", got: "get", met: "meet", left: "leave", felt: "feel", found: "find", told: "tell", became: "become", began: "begin", chose: "choose", drove: "drive", forgot: "forget", grew: "grow", knew: "know", paid: "pay", ran: "run", said: "say", sat: "sit", slept: "sleep", stood: "stand", understood: "understand", won: "win", wore: "wear", broke: "break", caught: "catch", did: "do", had: "have", was: "be", were: "be", read: "read", put: "put", cut: "cut", set: "set", let: "let", kept: "keep", held: "hold", showed: "show", heard: "hear", spent: "spend", lost: "lose", swam: "swim", sang: "sing", woke: "wake", sent: "send", built: "build", lent: "lend" };
  var PAST_OF = {};
  Object.keys(PAST).forEach(function (p) { if (!PAST_OF[PAST[p]]) PAST_OF[PAST[p]] = p; });
  function thirdPerson(v) {
    if (/(s|x|z|ch|sh)$/.test(v)) return v + "es";
    if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ies";
    if (v === "have") return "has";
    if (v === "go") return "goes";
    if (v === "do") return "does";
    return v + "s";
  }
  function pastOf(v) {
    if (PAST_OF[v]) return PAST_OF[v];
    if (/e$/.test(v)) return v + "d";
    if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ied";
    if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(v) && v.length <= 4) return v + v.slice(-1) + "ed";
    return v + "ed";
  }
  var VERB_SET = {}, THIRD_SET = {};
  BASE_VERBS.forEach(function (v) { VERB_SET[v] = 1; THIRD_SET[thirdPerson(v)] = v; });
  VERB_SET.have = 1; VERB_SET.do = 1; THIRD_SET.has = "have"; THIRD_SET.does = "do";
  var PEOPLE_NOUNS = "student teacher doctor engineer driver farmer nurse worker manager writer singer player boy girl man woman friend child person baby cook policeman fireman businessman artist actor actress designer programmer";
  var ADJECTIVES = "happy sad tired busy ready hungry angry good fine sick late early young old tall short big small beautiful careful sure sorry afraid interested thirsty hot cold warm fast slow easy hard difficult important different";
  var SPELLING = { recieve: "receive", adress: "address", seperate: "separate", definately: "definitely", goverment: "government", enviroment: "environment", tommorow: "tomorrow", tomorow: "tomorrow", freind: "friend", freinds: "friends", wich: "which", thier: "their", alot: "a lot", becuse: "because", becuase: "because", peple: "people", languge: "language", writting: "writing", studing: "studying", happyness: "happiness", realy: "really", finaly: "finally", usualy: "usually", basicly: "basically", libary: "library", resturant: "restaurant", restraunt: "restaurant", beleive: "believe", acheive: "achieve", occurr: "occur", untill: "until", withing: "within", comming: "coming", geting: "getting", makeing: "making", takeing: "taking", haveing: "having", exersise: "exercise", excercise: "exercise", practise: "practice", grammer: "grammar", vocablary: "vocabulary", pronuncation: "pronunciation", prononciation: "pronunciation", sentance: "sentence", paragragh: "paragraph", knowlege: "knowledge", experince: "experience", importent: "important", diffrent: "different", beutiful: "beautiful", beatiful: "beautiful", intresting: "interesting", intrested: "interested", necesary: "necessary", neccessary: "necessary", succesful: "successful", successfull: "successful", carefull: "careful", usefull: "useful", wonderfull: "wonderful", childrens: "children", mens: "men", womens: "women", foots: "feet", tooths: "teeth", mouses: "mice", lifes: "lives", wifes: "wives", dont: "don't", cant: "can't", wont: "won't", isnt: "isn't", arent: "aren't", didnt: "didn't", doesnt: "doesn't", havent: "haven't", hasnt: "hasn't", couldnt: "couldn't", shouldnt: "shouldn't", wouldnt: "wouldn't", im: "I'm", ive: "I've", youre: "you're", theyre: "they're", thats: "that's", whats: "what's", letsgo: "let's go" };
  var PROPER = { monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday", thursday: "Thursday", friday: "Friday", saturday: "Saturday", sunday: "Sunday", january: "January", february: "February", march: "March", april: "April", june: "June", july: "July", august: "August", september: "September", october: "October", november: "November", december: "December", egypt: "Egypt", cairo: "Cairo", english: "English", arabic: "Arabic", alexandria: "Alexandria", london: "London", america: "America", ramadan: "Ramadan" };

  function capLike(orig, fixed) {
    if (/^[A-Z]/.test(orig)) return fixed.charAt(0).toUpperCase() + fixed.slice(1);
    return fixed;
  }

  function assessWriting(text, opts) {
    opts = opts || {};
    var original = String(text || "");
    var t = original.replace(/\s+/g, " ").trim();
    var issues = [];
    function add(kind, sev, found, fix, ar, en) {
      if (!found || String(found) === String(fix)) return;
      issues.push({ kind: kind, sev: sev, found: String(found).trim(), fix: String(fix).trim(), ar: ar, en: en });
    }
    /* replace helper: fn(match, groups..., offset, string) returns replacement */
    function rep(re, kind, sev, ar, en, fn) {
      t = t.replace(re, function () {
        var args = Array.prototype.slice.call(arguments);
        var match = args[0], offset = args[args.length - 2], str = args[args.length - 1];
        var out = fn(match, args, offset, str);
        if (out == null) return match;
        if (out !== match) add(kind, sev, match.replace(/^\s+|\s+$/g, ""), out.replace(/^\s+|\s+$/g, ""), ar, en);
        return out;
      });
    }
    if (!t) {
      return { score: 0, words: 0, sentences: 0, keywordHits: 0, keywordsTotal: (opts.keywords || []).length, minWords: opts.minWords || 0, lengthOk: false, issues: [], corrected: "", breakdown: { length: 0, keywords: 0, grammar: 0, mechanics: 0 }, strengths: [], pass: false };
    }
    if (/[\u0600-\u06FF]/.test(t)) {
      add("arabic", 6, (t.match(/[\u0600-\u06FF][\u0600-\u06FF\s]*/) || [""])[0], "English only", "اكتب بالإنجليزي بس، من غير عربي جوّه النص.", "Write in English only.");
      t = t.replace(/[\u0600-\u06FF]+/g, " ").replace(/\s+/g, " ").trim();
    }

    /* --- Egyptian-learner collocations & calques (before generic rules) --- */
    rep(/\b(I|he|she|we|they|you)\s+(have|has)\s+(\d{1,3})\s+years?\b/gi, "age", 6,
      "العمر بالإنجليزي بـ am/is مش have: I am 20 years old.", "Age uses am/is, not have.",
      function (m, a) { var s = a[1].toLowerCase(); return capLike(a[1], a[1]) + " " + (s === "i" ? "am" : (s === "he" || s === "she") ? "is" : "are") + " " + a[3] + " years old"; });
    rep(/\b(open|close)\s+the\s+(light|tv|television)\b/gi, "collocation", 5,
      "النور والتلفزيون بنقول turn on / turn off مش open/close.", "Use turn on/off for lights and TV.",
      function (m, a) { return (a[1].toLowerCase() === "open" ? "turn on" : "turn off") + " the " + a[2].toLowerCase(); });
    rep(/\bmake\s+a\s+(photo|picture)\b/gi, "collocation", 4,
      "الصورة بناخدها: take a photo مش make.", "Take a photo, not make.",
      function (m, a) { return "take a " + a[1].toLowerCase(); });
    rep(/\bdo\s+a\s+mistake\b/gi, "collocation", 4,
      "الغلطة بنعملها make a mistake مش do.", "Make a mistake, not do.",
      function () { return "make a mistake"; });
    rep(/\bmake\s+(my\s+|the\s+|your\s+)?homework\b/gi, "collocation", 4,
      "الواجب بنعمله do homework مش make.", "Do homework, not make.",
      function (m, a) { return "do " + (a[1] || "") + "homework"; });
    rep(/\bsay\s+(me|him|her|us|them)\b/gi, "collocation", 5,
      "say ما بيجيش وراها شخص على طول؛ قول tell me.", "Say does not take a person directly; use tell me.",
      function (m, a) { return "tell " + a[1].toLowerCase(); });
    rep(/\btell\s+to\s+(me|him|her|us|them)\b/gi, "collocation", 4,
      "tell بييجي وراها الشخص من غير to: tell me.", "Tell takes the person without to.",
      function (m, a) { return "tell " + a[1].toLowerCase(); });
    rep(/\bexplain\s+(me|him|her|us|them)\b/gi, "collocation", 4,
      "explain محتاجة to قبل الشخص: explain to me.", "Explain needs to before the person.",
      function (m, a) { return "explain to " + a[1].toLowerCase(); });
    rep(/\b(go|come|return|arrive)\s+to\s+home\b/gi, "preposition", 5,
      "home هنا من غير to: go home.", "Home takes no to here: go home.",
      function (m, a) { return a[1].toLowerCase() + " home"; });
    rep(/\bin\s+home\b/gi, "preposition", 5,
      "في البيت = at home مش in home.", "At home, not in home.",
      function () { return "at home"; });
    rep(/\b(in|at|on)\s+the\s+(morning|evening|afternoon)\b/gi, "preposition", 4,
      "الصبح/بالليل في أول اليوم: in the morning / in the evening.", "In the morning/evening.",
      function (m, a) { return a[1].toLowerCase() === "in" ? m : "in the " + a[2].toLowerCase(); });
    rep(/\bin\s+the\s+night\b/gi, "preposition", 4,
      "بالليل = at night.", "At night.",
      function () { return "at night"; });
    rep(/\bby\s+(the|a|an)\s+(bus|car|train|plane|taxi|bike)\b/gi, "preposition", 4,
      "وسيلة المواصلات بـ by من غير the: by bus.", "By bus/car, with no article.",
      function (m, a) { return "by " + a[2].toLowerCase(); });
    rep(/\bin\s+the\s+internet\b/gi, "preposition", 4,
      "على النت = on the internet.", "On the internet.",
      function () { return "on the internet"; });
    rep(/\bmarried\s+with\b/gi, "preposition", 5, "متجوز من = married to.", "Married to.",
      function () { return "married to"; });
    rep(/\bdepend\s+(in|of|from)\b/gi, "preposition", 5, "يعتمد على = depend on.", "Depend on.",
      function () { return "depend on"; });
    rep(/\binterested\s+about\b/gi, "preposition", 5, "مهتم بـ = interested in.", "Interested in.",
      function () { return "interested in"; });
    rep(/\bafraid\s+from\b/gi, "preposition", 5, "خايف من = afraid of.", "Afraid of.",
      function () { return "afraid of"; });
    rep(/\bproud\s+from\b/gi, "preposition", 4, "فخور بـ = proud of.", "Proud of.",
      function () { return "proud of"; });
    rep(/\bfull\s+from\b/gi, "preposition", 4, "مليان بـ = full of.", "Full of.",
      function () { return "full of"; });
    rep(/\bdifferent\s+with\b/gi, "preposition", 4, "مختلف عن = different from.", "Different from.",
      function () { return "different from"; });
    rep(/\b(good|bad)\s+in\s+(english|maths|math|football|sport|sports|music|cooking|driving)\b/gi, "preposition", 4,
      "شاطر في = good at.", "Good at.",
      function (m, a) { return a[1].toLowerCase() + " at " + a[2].toLowerCase(); });
    rep(/\bdiscuss\s+about\b/gi, "preposition", 4, "discuss بييجي وراها الموضوع على طول من غير about.", "Discuss takes the topic directly.",
      function () { return "discuss"; });
    rep(/\b(listen|wait)\s+(me|him|her|us|them|music)\b/gi, "preposition", 5,
      "listen محتاجة to، وwait محتاجة for قبل الشخص.", "Listen to / wait for.",
      function (m, a) { return a[1].toLowerCase() + (a[1].toLowerCase() === "listen" ? " to " : " for ") + a[2].toLowerCase(); });
    rep(/\barrive\s+to\s+(the\s+|a\s+)?(\w+)\b/gi, "preposition", 4,
      "يوصل لمكان = arrive at/in مش arrive to.", "Arrive at/in, not arrive to.",
      function (m, a) { return "arrive at " + (a[1] || "") + a[2]; });
    rep(/\bsince\s+(\d+|two|three|four|five|six|seven|eight|nine|ten)\s+(years?|months?|weeks?|days?)\b/gi, "preposition", 5,
      "مدة زمنية (٣ سنين) بـ for، وsince لنقطة بداية (since 2020).", "For + duration, since + starting point.",
      function (m, a) { return "for " + a[1] + " " + a[2]; });
    rep(/\b(in|at)\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi, "preposition", 5,
      "أيام الأسبوع بـ on: on Monday.", "Days take on: on Monday.",
      function (m, a) { return "on " + PROPER[a[2].toLowerCase()]; });

    /* --- spelling & contractions --- */
    rep(/\b[A-Za-z']+\b/g, "spelling", 3,
      "إملاء الكلمة دي كده الصح.", "Check the spelling of this word.",
      function (m) {
        var fix = SPELLING[m.toLowerCase()];
        return fix ? capLike(m, fix) : m;
      });

    /* --- proper nouns & pronoun I --- */
    rep(/\b[A-Za-z]+\b/g, "capital", 2,
      "الأيام والشهور واللغات والبلاد أولها حرف كبير.", "Days, months, languages and countries start with a capital.",
      function (m) { var fix = PROPER[m.toLowerCase()]; return fix && m !== fix ? fix : m; });
    rep(/\bi\b/g, "capital", 2, "ضمير «أنا» I دايمًا حرف كبير.", "The pronoun I is always capital.",
      function () { return "I"; });

    /* --- be / do agreement, missing be/article --- */
    rep(/\bI\s+(is|are)\b/g, "be-agreement", 6, "مع I بنقول am.", "I am.",
      function () { return "I am"; });
    rep(/\b(he|she|it)\s+(are|am)\b/gi, "be-agreement", 6, "مع he/she/it بنقول is.", "He/she/it is.",
      function (m, a) { return a[1] + " is"; });
    rep(/\b(we|they|you)\s+(is|am)\b/gi, "be-agreement", 6, "مع we/they/you بنقول are.", "We/they/you are.",
      function (m, a) { return a[1] + " are"; });
    rep(/\b(they|we|you)\s+was\b/gi, "be-agreement", 5, "الماضي مع they/we/you هو were.", "They/we/you were.",
      function (m, a) { return a[1] + " were"; });
    rep(/\b(I|he|she|it)\s+were\b/gi, "be-agreement", 5, "الماضي مع I/he/she/it هو was.", "I/he/she/it was.",
      function (m, a) { return a[1] + " was"; });
    rep(/\bpeople\s+is\b/gi, "be-agreement", 5, "people جمع، فبنقول people are.", "People are.",
      function () { return "people are"; });
    rep(/\bchildren\s+is\b/gi, "be-agreement", 5, "children جمع: children are.", "Children are.",
      function () { return "children are"; });
    rep(/\b(information|advice|homework|money|furniture|traffic)\s+are\b/gi, "be-agreement", 5,
      "الكلمة دي ما بتتعدش وبتاخد is.", "This uncountable noun takes is.",
      function (m, a) { return a[1].toLowerCase() + " is"; });
    rep(/\b(he|she|it)\s+don't\b/gi, "do-agreement", 6, "مع he/she/it بنقول doesn't.", "He/she/it doesn't.",
      function (m, a) { return a[1] + " doesn't"; });
    rep(/\b(I|we|they|you)\s+doesn't\b/g, "do-agreement", 6, "مع I/we/they/you بنقول don't.", "I/we/they/you don't.",
      function (m, a) { return a[1] + " don't"; });
    rep(/\b(he|she|it)\s+have\b/gi, "have-agreement", 6, "مع he/she/it بنقول has.", "He/she/it has.",
      function (m, a) { return a[1] + " has"; });

    /* be + base verb: I am agree / she is play */
    rep(new RegExp("\\b(I|he|she|it|we|they|you)\\s+(am|is|are)\\s+(" + BASE_VERBS.join("|") + ")\\b", "gi"),
      "be-verb", 6, "بعد am/is/are ما بيجيش فعل مجرد؛ يا فعل لوحده (I agree) يا فعل بـ ing (I am playing).",
      "No bare verb after am/is/are.",
      function (m, a) {
        var s = a[1].toLowerCase(), v = a[3].toLowerCase();
        if (v === "clean" || v === "open" || v === "like") return m;
        return a[1] + " " + ((s === "he" || s === "she" || s === "it") ? thirdPerson(v) : v);
      });
    /* missing be before adjective / people noun */
    rep(new RegExp("(^|[.!?]\\s+)(I|he|she|it|we|they|you)\\s+(" + ADJECTIVES.split(" ").join("|") + ")\\b", "gi"),
      "missing-be", 6, "الجملة محتاجة فعل be: I am happy.", "The sentence needs am/is/are.",
      function (m, a) {
        var s = a[2].toLowerCase();
        return a[1] + a[2] + " " + (s === "i" ? "am" : (s === "he" || s === "she" || s === "it") ? "is" : "are") + " " + a[3].toLowerCase();
      });
    rep(new RegExp("\\b(am|is|are|was|were)\\s+(" + PEOPLE_NOUNS.split(" ").join("|") + ")\\b", "gi"),
      "article", 6, "المهنة/الشخص المفرد محتاج a قبلها: I am a student.", "A singular job/person needs a/an.",
      function (m, a) { var n = a[2].toLowerCase(); return a[1].toLowerCase() + " " + (/^[aeiou]/.test(n) ? "an" : "a") + " " + n; });
    rep(new RegExp("(^|[.!?]\\s+)(he|she)\\s+(" + PEOPLE_NOUNS.split(" ").join("|") + ")\\b", "gi"),
      "missing-be", 6, "الجملة محتاجة is a: She is a teacher.", "The sentence needs is a.",
      function (m, a) { var n = a[3].toLowerCase(); return a[1] + a[2] + " is " + (/^[aeiou]/.test(n) ? "an" : "a") + " " + n; });

    /* --- verb forms after auxiliaries/modals/to --- */
    function baseOf(word) {
      var w = word.toLowerCase();
      if (PAST[w]) return PAST[w];
      if (THIRD_SET[w]) return THIRD_SET[w];
      if (/ied$/.test(w)) return w.slice(0, -3) + "y";
      if (/ed$/.test(w)) { var stem = w.slice(0, -2); return VERB_SET[stem] ? stem : (VERB_SET[stem + "e"] ? stem + "e" : null); }
      return null;
    }
    rep(/\b(can|could|will|would|must|should|may|might)\s+to\s+([a-z]+)\b/gi, "modal", 6,
      "بعد can/will/must ما فيش to: I can go.", "No to after modal verbs.",
      function (m, a) { return a[1].toLowerCase() + " " + a[2].toLowerCase(); });
    rep(/\b(can|could|will|would|must|should|may|might|don't|doesn't|didn't|do|does|did)\s+(I|you|he|she|it|we|they\s+)?([a-z]+)\b/gi,
      "verb-form", 6, "بعد can/did/does الفعل بيرجع لأصله من غير s ولا ماضي: did go / can play.",
      "Use the base verb after can/did/does.",
      function (m, a) {
        var subj = a[2] || "", v = a[3].toLowerCase();
        if (VERB_SET[v] || v === "be" || v === "have") return m;
        var base = baseOf(v);
        if (!base || base === v) return m;
        return a[1].toLowerCase() + " " + subj + base;
      });
    rep(/\b(want|need|hope|plan|decide|learn|try|like|love|prefer)\s+([a-z]+)\b/gi, "infinitive", 5,
      "بعد want/need/like بييجي to قبل الفعل: I want to go.", "Want/need/like + to + verb.",
      function (m, a, offset, str) {
        var v = a[2].toLowerCase();
        if (!VERB_SET[v] || v === "help") return m;
        if (/\b(to|can|could|will|would|must|should)\s+$/i.test(str.slice(0, offset))) return m;
        return a[1].toLowerCase() + " to " + v;
      });
    rep(/\bto\s+([a-z]+)\b/gi, "infinitive", 5,
      "بعد to الفعل في أصله: to go مش to goes/went.", "To + base verb.",
      function (m, a) {
        var v = a[1].toLowerCase();
        if (VERB_SET[v] || v === "be" || v === "have" || v === "the" || v === "a") return m;
        var base = baseOf(v);
        return base && base !== v ? "to " + base : m;
      });

    /* --- subject-verb s --- */
    rep(new RegExp("\\b(he|she|it)\\s+(" + BASE_VERBS.join("|") + ")\\b", "gi"),
      "subject-verb", 6, "مع he/she/it الفعل بياخد s: He goes.", "He/she/it + verb-s.",
      function (m, a, offset, str) {
        var before = str.slice(0, offset);
        if (/\b(does|did|can|could|will|would|must|should|may|might|to|let)\s+$/i.test(before)) return m;
        if (/^(does|did|can|could|will|would|must|should)\s+(he|she|it)\s+$/i.test(before.slice(-24))) return m;
        return a[1] + " " + thirdPerson(a[2].toLowerCase());
      });
    rep(/\b(I|we|they|you)\s+([a-z]+)\b/g, "subject-verb", 5,
      "مع I/we/they/you الفعل من غير s: They go.", "No verb-s with I/we/they/you.",
      function (m, a, offset, str) {
        var v = a[2].toLowerCase(), base = THIRD_SET[v];
        if (!base) return m;
        if (/\b(does|did|can|could|will|would|must|should)\s+$/i.test(str.slice(0, offset))) return m;
        return a[1] + " " + base;
      });

    rep(new RegExp("\\b(friend|brother|sister|mother|father|teacher|student|boy|girl|man|woman|doctor|driver)\\s+(" + BASE_VERBS.join("|") + ")\\b", "gi"),
      "subject-verb", 6, "الفاعل المفرد (my friend) الفعل معاه بياخد s: My friend lives.", "Singular subject + verb-s.",
      function (m, a, offset, str) {
        if (/\b(does|did|can|could|will|would|must|should|to)\s+$/i.test(str.slice(0, offset))) return m;
        return a[1] + " " + thirdPerson(a[2].toLowerCase());
      });
    rep(/\b(friend|brother|sister|mother|father|teacher|student|boy|girl|man|woman)\s+don't\b/gi,
      "do-agreement", 6, "الفاعل المفرد بياخد doesn't.", "Singular subject takes doesn't.",
      function (m, a) { return a[1] + " doesn't"; });
    rep(/\bmore\s+(good|bad)\b/gi, "comparative", 5,
      "أحسن = better وأسوأ = worse، مش more good.", "Better/worse, not more good/bad.",
      function (m, a) { return a[1].toLowerCase() === "good" ? "better" : "worse"; });

    /* yesterday / last ... + present verb */
    t = t.replace(/\b(yesterday|last night|last week|last month|last year)\b([^.!?]*)/gi, function (m, when, rest) {
      var out = rest.replace(/\b(I|we|they|you|he|she|it)\s+([a-z]+)\b/i, function (mm, subj, v) {
        var vl = v.toLowerCase(), fixed = null;
        if (VERB_SET[vl]) fixed = subj + " " + pastOf(vl);
        else if (THIRD_SET[vl]) fixed = subj + " " + pastOf(THIRD_SET[vl]);
        else if (vl === "am" || vl === "is") fixed = subj + " was";
        else if (vl === "are") fixed = subj + " were";
        else if (vl === "have" || vl === "has") fixed = subj + " had";
        if (!fixed) return mm;
        add("past-time", 6, when + " " + mm, when + " " + fixed,
          "كلمة وقت في الماضي (yesterday) محتاجة فعل ماضي.", "A past time word needs a past verb.");
        return fixed;
      });
      return when + out;
    });

    /* question word order: Where you live? */
    t = t.replace(/([^.!?]+)\?/g, function (whole, sentence) {
      var m = sentence.match(/^\s*(where|what|when|why|how|who)\s+(I|you|he|she|it|we|they)\s+([a-z]+)\b/i);
      if (!m) return whole;
      var v = m[3].toLowerCase();
      if (!VERB_SET[v] && !THIRD_SET[v]) return whole;
      var base = THIRD_SET[v] || v, s = m[2];
      var aux = /^(he|she|it)$/i.test(s) ? "does" : "do";
      var fixed = sentence.replace(m[0], capLike(m[1], m[1].toLowerCase()) + " " + aux + " " + s + " " + base);
      add("question", 6, m[0].trim() + "?", capLike(m[1], m[1].toLowerCase()) + " " + aux + " " + s + " " + base + "?",
        "السؤال محتاج do/does قبل الفاعل: Where do you live?", "Questions need do/does before the subject.");
      return fixed + "?";
    });

    /* --- a/an, quantity, plurals --- */
    rep(/\ba\s+([aeiou][a-z]*)\b/gi, "article", 4, "قبل صوت متحرك بنقول an: an apple.", "An before a vowel sound.",
      function (m, a) {
        var w = a[1].toLowerCase();
        if (/^(uni|use|user|euro|one|once)/.test(w)) return m;
        return "an " + w;
      });
    rep(/\ban\s+([bcdfgjklmnpqrstvwxyz][a-z]*)\b/gi, "article", 4, "قبل صوت ساكن بنقول a: a book.", "A before a consonant sound.",
      function (m, a) {
        var w = a[1].toLowerCase();
        if (/^(hour|honest|heir)/.test(w)) return m;
        return "a " + w;
      });
    rep(/\bmore\s+(better|easier|bigger|faster|happier|cheaper|taller|smaller|older|younger|stronger|weaker|harder|sooner|later|worse)\b/gi,
      "comparative", 5, "ما تجمعش more مع صفة مقارنة: better لوحدها كفاية.", "No more before a comparative.",
      function (m, a) { return a[1].toLowerCase(); });
    rep(/\bmuch\s+(books|people|students|cars|friends|days|children|men|women|things|questions|words)\b/gi,
      "quantity", 5, "الحاجات اللي بتتعد بـ many مش much.", "Many for countable things.",
      function (m, a) { return "many " + a[1].toLowerCase(); });
    rep(/\bmany\s+(water|money|time|information|advice|homework|bread|rice|sugar|milk|traffic|furniture)\b/gi,
      "quantity", 5, "الحاجات اللي ما بتتعدش بـ much مش many.", "Much for uncountable things.",
      function (m, a) { return "much " + a[1].toLowerCase(); });
    rep(/\b(informations|advices|homeworks|furnitures|equipments|moneys|peoples|traffics)\b/gi,
      "plural", 5, "الكلمة دي ما بتتعدش وما لهاش جمع بـ s.", "This word is uncountable; no plural s.",
      function (m) { return m.toLowerCase().replace(/s$/, ""); });
    rep(/\b(two|three|four|five|six|seven|eight|nine|ten|\d+)\s+(book|student|friend|car|day|week|month|year|child|man|woman|person|teacher|school|house|room|word|question|brother|sister)\b/gi,
      "plural", 5, "بعد عدد أكبر من واحد الاسم بيبقى جمع.", "Plural after a number above one.",
      function (m, a) {
        if (a[1] === "1") return m;
        var n = a[2].toLowerCase(), plural = { child: "children", man: "men", woman: "women", person: "people" }[n] || (n + "s");
        return a[1] + " " + plural;
      });

    /* double negative, very+verb, me-and */
    rep(/\b(don't|doesn't|didn't|can't)\s+(\w+\s+)?(nothing|nobody|nowhere)\b/gi, "negative", 5,
      "نفي واحد كفاية: don't have anything.", "One negative is enough: anything.",
      function (m, a) {
        var map = { nothing: "anything", nobody: "anybody", nowhere: "anywhere" };
        return a[1].toLowerCase() + " " + (a[2] || "") + map[a[3].toLowerCase()];
      });
    rep(/\b(I|we|they|you|he|she)\s+very\s+(like|love|want|need|enjoy)\b/g, "word-order", 4,
      "very ما بتجيش قبل الفعل كده؛ قول really like أو like ... very much.", "Use really before the verb, not very.",
      function (m, a) { return a[1] + " really " + a[2].toLowerCase(); });

    /* --- mechanics --- */
    rep(/\b(\w+)\s+\1\b/gi, "repeated", 3, "الكلمة دي مكررة ورا بعضها.", "This word is repeated.",
      function (m, a) { return a[1]; });
    rep(/\s+([,.!?;:])/g, "punctuation", 2, "ما فيش مسافة قبل النقطة/الفاصلة.", "No space before punctuation.",
      function (m, a) { return a[1]; });
    rep(/([,.!?;:])([A-Za-z])/g, "punctuation", 2, "سيب مسافة بعد النقطة/الفاصلة.", "Leave a space after punctuation.",
      function (m, a) { return a[1] + " " + a[2]; });
    rep(/([.!?,])\1+/g, "punctuation", 2, "علامة ترقيم واحدة كفاية.", "One punctuation mark is enough.",
      function (m, a) { return a[1]; });
    /* sentence-start capital */
    t = t.replace(/(^|[.!?]\s+)([a-z][a-z']*)/g, function (m, pre, word) {
      var fixed = word.charAt(0).toUpperCase() + word.slice(1);
      add("capital", 2, word, fixed, "أول الجملة حرف كبير.", "Start the sentence with a capital.");
      return pre + fixed;
    });
    if (t && !/[.!?]$/.test(t)) {
      add("punctuation", 2, t.split(" ").slice(-2).join(" "), t.split(" ").slice(-2).join(" ") + ".",
        "ما تنساش نقطة في آخر الجملة.", "End with a full stop.");
      t += ".";
    }

    /* dedupe issues (same kind+found), keep order */
    var seen = {}, uniq = [];
    issues.forEach(function (i) {
      var k = i.kind + "|" + i.found.toLowerCase();
      if (seen[k]) { seen[k].count = (seen[k].count || 1) + 1; return; }
      i.count = 1; seen[k] = i; uniq.push(i);
    });

    var words = (original.match(/[A-Za-z']+/g) || []).length;
    var sentences = (t.match(/[.!?]+/g) || []).length || (words ? 1 : 0);
    var keywords = opts.keywords || [];
    var lower = " " + original.toLowerCase() + " ";
    var hits = keywords.filter(function (k) {
      var kw = String(k).toLowerCase().replace(/[^a-z0-9\s'-]/g, "").trim().replace(/\s+/g, "\\s+");
      return new RegExp("(^|[^a-z])" + kw + "([^a-z]|$)").test(lower);
    }).length;
    var minWords = opts.minWords || 0;
    var grammarDeduct = 0, mechDeduct = 0;
    uniq.forEach(function (i) {
      var d = i.sev * Math.min(i.count, 3);
      if (i.kind === "capital" || i.kind === "punctuation" || i.kind === "repeated" || i.kind === "spelling") mechDeduct += d;
      else grammarDeduct += d;
    });
    var grammarScore = Math.max(0, 100 - Math.min(grammarDeduct * 1.6, 85));
    var mechScore = Math.max(0, 100 - Math.min(mechDeduct * 1.4, 70));
    var lengthScore = minWords ? Math.min(100, Math.round(words / minWords * 100)) : 100;
    var keywordScore = keywords.length ? Math.round(Math.min(hits, 3) / Math.min(keywords.length, 3) * 100) : 100;
    var score = (minWords || keywords.length)
      ? Math.round(grammarScore * 0.65 + mechScore * 0.15 + lengthScore * 0.1 + keywordScore * 0.1)
      : Math.round(grammarScore * 0.75 + mechScore * 0.25);
    if (words < 4) score = Math.min(score, 30);
    var strengths = [];
    if (minWords && words >= minWords) strengths.push(L("الطول كويس: " + words + " كلمة ✅", "Good length: " + words + " words ✅"));
    if (hits >= 2) strengths.push(L("استخدمت " + hits + " من كلمات الدرس ✅", "You used " + hits + " lesson words ✅"));
    if (sentences >= 3) strengths.push(L(sentences + " جمل — بناء كويس ✅", sentences + " sentences ✅"));
    if (!uniq.length && words >= 4) strengths.push(L("ما لقيناش أخطاء قواعد شائعة في النص ده 🎉", "No common grammar mistakes found 🎉"));
    if (/\b(because|but|so|however|although|first|then|finally|also)\b/i.test(original) && words >= 15)
      strengths.push(L("استخدمت كلمات ربط (because/but...) — ده بيخلي كلامك طبيعي ✅", "Linking words used ✅"));
    return {
      score: score, words: words, sentences: sentences,
      keywordHits: hits, keywordsTotal: keywords.length, minWords: minWords,
      lengthOk: !minWords || words >= minWords,
      issues: uniq, corrected: t,
      breakdown: { length: Math.round(lengthScore), keywords: Math.round(keywordScore), grammar: Math.round(grammarScore), mechanics: Math.round(mechScore) },
      strengths: strengths,
      pass: (!minWords || words >= minWords) && (!keywords.length || hits >= 2) && score >= 70
    };
  }

  /* ============================ SPEAKING ENGINE =========================== */
  var CONTRACTIONS = { "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is", "it's": "it is", "we're": "we are", "they're": "they are", "i've": "i have", "we've": "we have", "they've": "they have", "i'll": "i will", "you'll": "you will", "we'll": "we will", "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "can not", "cannot": "can not", "won't": "will not", "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not", "haven't": "have not", "hasn't": "has not", "couldn't": "could not", "shouldn't": "should not", "wouldn't": "would not", "let's": "let us", "that's": "that is", "what's": "what is", "there's": "there is", "i'd": "i would", "you'd": "you would" };
  function normWords(s) {
    var x = String(s || "").toLowerCase().replace(/[’‘]/g, "'");
    Object.keys(CONTRACTIONS).forEach(function (k) {
      x = x.replace(new RegExp("\\b" + k.replace("'", "\\'") + "\\b", "g"), CONTRACTIONS[k]);
    });
    return x.replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) { d[0][j] = j; }
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    return d[m][n];
  }
  /* fold sounds Egyptian learners often swap, to tell "close" from "missed" */
  function fold(w) {
    return w.replace(/ph/g, "f").replace(/ck/g, "k").replace(/th/g, "s").replace(/v/g, "f")
      .replace(/p/g, "b").replace(/sh/g, "ch").replace(/z/g, "s").replace(/([a-z])\1+/g, "$1")
      .replace(/e$/, "").replace(/gh/g, "g").replace(/c([aou])/g, "k$1").replace(/c/g, "s");
  }
  function wordSim(a, b) {
    if (a === b) return 1;
    if (fold(a) === fold(b)) return 0.8;
    var d = lev(a, b), sim = 1 - d / Math.max(a.length, b.length);
    if (a.length > 3 && b.length > 3 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)) sim = Math.max(sim, 0.7);
    return sim;
  }
  function assessSpeech(target, said) {
    var tw = normWords(target), sw = normWords(said);
    var m = tw.length, n = sw.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) { d[0][j] = j; }
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      var sim = wordSim(tw[i - 1], sw[j - 1]);
      var sub = d[i - 1][j - 1] + (sim === 1 ? 0 : sim >= 0.55 ? 0.45 : 2.1);
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, sub);
    }
    var words = [], extra = [], x = m, y = n, ops = [];
    while (x > 0 || y > 0) {
      if (x > 0 && y > 0) {
        var sim2 = wordSim(tw[x - 1], sw[y - 1]);
        var cost = sim2 === 1 ? 0 : sim2 >= 0.55 ? 0.45 : 2.1;
        if (Math.abs(d[x][y] - (d[x - 1][y - 1] + cost)) < 0.001) {
          ops.push({ word: tw[x - 1], heard: sw[y - 1], status: sim2 === 1 ? "ok" : sim2 >= 0.55 ? "close" : "miss" });
          x--; y--; continue;
        }
      }
      if (x > 0 && Math.abs(d[x][y] - (d[x - 1][y] + 1)) < 0.001) {
        ops.push({ word: tw[x - 1], heard: "", status: "miss" }); x--; continue;
      }
      extra.unshift(sw[y - 1]); y--;
    }
    words = ops.reverse();
    words.forEach(function (w, idx) {
      if (w.word === "i") w.word = "I";
      else if (idx === 0) w.word = w.word.charAt(0).toUpperCase() + w.word.slice(1);
    });
    var points = words.reduce(function (sum, w) { return sum + (w.status === "ok" ? 1 : w.status === "close" ? 0.6 : 0); }, 0);
    var score = n && m ? Math.max(0, Math.min(100, Math.round(100 * (points - 0.3 * extra.length) / m))) : 0;
    var tips = [];
    words.forEach(function (w) {
      if (w.status === "ok") return;
      var tip = pronTip(w.word);
      if (tip && tips.indexOf(tip) < 0) tips.push(tip);
    });
    return { score: score, heard: String(said || "").trim(), words: words, extra: extra, tips: tips.slice(0, 3),
      okCount: words.filter(function (w) { return w.status === "ok"; }).length, total: m };
  }
  function pronTip(w) {
    if (/th/.test(w)) return L("«" + w + "»: صوت th — طرف لسانك بين سنانك وانفخ هوا خفيف (مش s ولا z).", "“" + w + "”: th — tongue between your teeth.");
    if (/^p|[^a-z]p/.test(w) || /p/.test(w)) return L("«" + w + "»: حرف p بنفخة هوا، غير b. حط إيدك قدام بقك وحس الهوا.", "“" + w + "”: p has a puff of air, unlike b.");
    if (/v/.test(w)) return L("«" + w + "»: حرف v — سنانك اللي فوق على شفايفك اللي تحت (غير f).", "“" + w + "”: v — top teeth on bottom lip.");
    if (/sh/.test(w) || /(^ch|[^s]ch)/.test(w)) return L("«" + w + "»: فرّق بين sh (ش) و ch (تش).", "“" + w + "”: sh vs ch.");
    if (/ng$/.test(w)) return L("«" + w + "»: آخرها ng من مناخيرك، من غير ما تنطق g واضحة.", "“" + w + "”: final ng, no hard g.");
    if (/ed$/.test(w)) return L("«" + w + "»: آخرها ed بتتنطق خفيفة (t أو d)، ما تزودش مقطع.", "“" + w + "”: light -ed ending.");
    if (/^(ship|sit|live|fill|rich|bit)$/.test(w)) return L("«" + w + "»: الـ i قصيرة (ship غير sheep).", "“" + w + "”: short i.");
    if (/^(sheep|seat|leave|feel|reach|beat)$/.test(w)) return L("«" + w + "»: الـ ee طويلة وابتسم وانت بتنطقها.", "“" + w + "”: long ee.");
    if (/w/.test(w)) return L("«" + w + "»: حرف w بشفايف مدوّرة، غير v.", "“" + w + "”: w with rounded lips.");
    if (/r/.test(w)) return L("«" + w + "»: الـ r الإنجليزية من غير ما لسانك يلمس سقف بقك.", "“" + w + "”: English r, tongue not touching.");
    return null;
  }
  function gradeAr(score) {
    if (score >= 90) return L("ممتاز 🌟", "Excellent 🌟");
    if (score >= 75) return L("كويس جدًا 👏", "Very good 👏");
    if (score >= 60) return L("قربت — كمّل 💪", "Close — keep going 💪");
    if (score >= 40) return L("محاولة كويسة، جرّب بالراحة", "Good try, go slower");
    return L("اسمع النموذج وكرر وراه بالراحة", "Listen and repeat slowly");
  }

  /* ================================ STYLES ================================ */
  var css = document.createElement("style");
  css.textContent = [
    ".qa-card{background:var(--card);border:2px solid var(--gold);border-radius:var(--radius);padding:16px;margin:0 0 14px;cursor:pointer;color:var(--ink)}",
    ".qa-card h3{margin:0 0 4px;font-size:17px}.qa-card p{margin:0;font-size:13px;color:var(--muted);line-height:1.7}",
    ".qa-ovl{position:fixed;inset:0;background:var(--cream,#f6f3ea);z-index:9200;overflow:auto}[data-theme=dark] .qa-ovl{background:#0b1a2e}",
    ".qa-in{max-width:700px;margin:0 auto;padding:16px 14px 70px;color:var(--ink)}",
    ".qa-box{background:var(--card);border:1px solid var(--line);border-radius:var(--radius,16px);padding:14px;margin:0 0 12px}",
    ".qa-box h3{margin:0 0 6px;font-size:16px}.qa-sub{font-size:13.5px;color:var(--muted);line-height:1.8}",
    ".qa-sent{font-size:18px;font-weight:700;line-height:1.6;direction:ltr;text-align:left;margin:8px 0}",
    ".qa-row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}",
    ".qa-btn{border:0;border-radius:12px;padding:11px 15px;font:inherit;font-weight:800;cursor:pointer;min-height:46px;background:var(--navy);color:#fff}",
    ".qa-btn.gold{background:linear-gradient(180deg,var(--gold),var(--gold2));color:#2a1e00}",
    ".qa-btn.ghost{background:var(--card);color:var(--ink);border:1px solid var(--line)}",
    ".qa-btn[disabled]{opacity:.55;cursor:default}",
    ".qa-write{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:12px;padding:12px;font:inherit;font-size:16px;line-height:1.7;background:var(--surface2,var(--card));color:var(--ink);direction:ltr;text-align:left;min-height:110px}",
    ".qa-score{display:flex;align-items:center;gap:14px;margin:10px 0}",
    ".qa-ring{width:74px;height:74px;border-radius:50%;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:22px;color:var(--ink);background:conic-gradient(var(--gold) calc(var(--p)*1%),var(--line) 0);position:relative}",
    ".qa-ring:before{content:'';position:absolute;inset:7px;border-radius:50%;background:var(--card)}",
    ".qa-ring b,.qa-ring small{position:relative;z-index:1;line-height:1.1}.qa-ring small{font-size:10px;color:var(--muted);font-weight:700}",
    ".qa-bar{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;margin:5px 0}",
    ".qa-bar span{width:118px;flex:none}.qa-bar i{flex:1;height:8px;border-radius:99px;background:var(--line);overflow:hidden;display:block}",
    ".qa-bar i b{display:block;height:100%;background:var(--gold);border-radius:99px}.qa-bar em{width:38px;text-align:end;font-style:normal}",
    ".qa-issue{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0;background:var(--surface2,var(--card))}",
    ".qa-issue .qa-fix{direction:ltr;text-align:left;font-size:15px;line-height:1.7}",
    ".qa-issue s{color:var(--err-ink,#c0392b)}.qa-issue b{color:var(--ok-ink,#1e7d46)}",
    ".qa-issue .qa-why{font-size:13px;color:var(--muted);line-height:1.8;margin-top:2px}",
    ".qa-corrected{direction:ltr;text-align:left;background:var(--ex-bg,#f3ecd9);border:1px solid var(--ex-line,#e3d5a8);color:var(--ex-ink,var(--ink));border-radius:12px;padding:12px;line-height:1.8;font-size:15.5px}",
    ".qa-words{direction:ltr;text-align:left;line-height:2.1;margin:8px 0}",
    ".qa-w{display:inline-block;border-radius:9px;padding:1px 8px;margin:2px;font-weight:800;font-size:16px;cursor:pointer;border:1px solid transparent}",
    ".qa-w.ok{background:var(--ok-bg,#e2f4e7);color:var(--ok-ink,#1e7d46)}",
    ".qa-w.close{background:rgba(227,182,75,.28);color:var(--ink);border-color:var(--gold)}",
    ".qa-w.miss{background:rgba(217,83,79,.14);color:var(--err-ink,#c0392b);border-color:rgba(217,83,79,.45)}",
    ".qa-w small{display:block;font-size:10.5px;font-weight:700;line-height:1.2;opacity:.85}",
    ".qa-note{font-size:12.5px;color:var(--muted);line-height:1.8;margin-top:10px}",
    ".qa-lvls{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}",
    ".qa-lvl{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:8px 16px;font:inherit;font-weight:800;cursor:pointer;min-height:42px}",
    ".qa-lvl.on{background:var(--navy);color:#fff;border-color:var(--navy)}",
    ".qa-listening{font-weight:800;color:var(--err-ink,#c0392b)}",
    ".qa-kw{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:2px 10px;margin:2px;font-size:13px;font-weight:700;direction:ltr}"
  ].join("\n");
  document.head.appendChild(css);

  /* ============================ RESULT RENDERING ========================== */
  function scoreHtml(score, label) {
    return '<div class="qa-score"><div class="qa-ring" style="--p:' + score + '"><b>' + score + '</b><small dir="ltr">/ 100</small></div>' +
      '<div><div style="font-size:18px;font-weight:900">' + esc(gradeAr(score)) + '</div>' +
      '<div class="qa-sub">' + esc(label) + '</div></div></div>';
  }
  function barHtml(label, val) {
    return '<div class="qa-bar"><span>' + esc(label) + '</span><i><b style="width:' + val + '%"></b></i><em>' + val + '%</em></div>';
  }
  function bidi(s) {
    return esc(s).replace(/[A-Za-z][A-Za-z0-9'\s\/().,-]*[A-Za-z0-9')]/g, function (m) {
      return '<bdi dir="ltr">' + m + "</bdi>";
    });
  }
  function writingResultHtml(r) {
    var html = scoreHtml(r.score, L(r.words + " كلمة · " + r.sentences + " جملة" + (r.keywordsTotal ? " · " + r.keywordHits + " من كلمات الدرس" : ""),
      r.words + " words · " + r.sentences + " sentences"));
    html += barHtml(L("القواعد", "Grammar"), r.breakdown.grammar) +
      barHtml(L("الإملاء والترقيم", "Spelling & punctuation"), r.breakdown.mechanics) +
      barHtml(L("الطول", "Length"), r.breakdown.length) +
      (r.keywordsTotal ? barHtml(L("كلمات الدرس", "Lesson words"), r.breakdown.keywords) : "");
    if (r.strengths.length) html += '<div style="margin-top:10px;line-height:1.9;font-size:14px">' + r.strengths.map(bidi).join("<br>") + "</div>";
    if (r.issues.length) {
      html += '<h4 style="margin:14px 0 4px">' + L("أخطاء لقيناها وتصحيحها (" + r.issues.length + ")", "Mistakes found (" + r.issues.length + ")") + "</h4>" +
        r.issues.slice(0, 12).map(function (i) {
          return '<div class="qa-issue"><div class="qa-fix"><s>' + esc(i.found) + '</s> → <b>' + esc(i.fix) + "</b>" +
            (i.count > 1 ? ' <span class="qa-sub">×' + i.count + "</span>" : "") + "</div>" +
            '<div class="qa-why">' + bidi(L(i.ar, i.en)) + "</div></div>";
        }).join("") +
        (r.issues.length > 12 ? '<div class="qa-note">' + L("وفيه " + (r.issues.length - 12) + " كمان — صلّح دول الأول وجرّب تاني.", "And more — fix these first.") + "</div>" : "");
    }
    if (r.corrected && r.issues.length) {
      html += '<h4 style="margin:14px 0 6px">' + L("نسخة مصححة مقترحة", "Suggested corrected version") + '</h4>' +
        '<div class="qa-corrected">' + esc(r.corrected) + "</div>" +
        '<div class="qa-row"><button class="qa-btn ghost" type="button" data-qa-usecorrected="1">✍️ ' +
        L("حط النسخة المصححة مكان كتابتي وأعدّل عليها", "Use the corrected version") + "</button></div>";
    }
    html += '<div class="qa-note">' + L("الفحص ده قواعد وأخطاء شائعة على جهازك، مش تصحيح مدرّس بشري — ممكن يفوّت أخطاء أو ينبّه على حاجة صح في سياق تاني. كتابك مش بتتبعت لأي حد.",
      "On-device rules check, not a human teacher. Your writing is not sent anywhere.") + "</div>";
    return html;
  }
  function speechResultHtml(r, target) {
    var html = scoreHtml(r.score, L("نطقت " + r.okCount + " من " + r.total + " كلمة صح" +
      (r.words.some(function (w) { return w.status === "close"; }) ? "، وكلمات قريبة محتاجة تظبيط بسيط" : ""),
      r.okCount + " of " + r.total + " words clear"));
    html += '<div class="qa-words">' + r.words.map(function (w) {
      return '<span class="qa-w ' + w.status + '" data-qa-word="' + esc(w.word) + '" title="' + L("دوس تسمعها بالراحة", "Tap to hear it slowly") + '">' +
        esc(w.word) + (w.status !== "ok" && w.heard ? "<small>" + L("سمعتها: ", "heard: ") + esc(w.heard) + "</small>" :
          w.status === "miss" ? "<small>" + L("ما سمعتهاش", "not heard") + "</small>" : "") + "</span>";
    }).join("") + "</div>";
    if (r.heard) html += '<div class="qa-sub">' + L("اللي سمعته منك: ", "I heard: ") + '<bdi dir="ltr"><b>' + esc(r.heard) + "</b></bdi></div>";
    if (r.extra.length) html += '<div class="qa-sub">' + L("كلمات زيادة قلتها: ", "Extra words: ") + '<bdi dir="ltr">' + esc(r.extra.join(", ")) + "</bdi></div>";
    if (r.tips.length) html += '<div style="margin-top:8px;line-height:1.9;font-size:14px">💡 ' + r.tips.map(bidi).join("<br>💡 ") + "</div>";
    html += '<div class="qa-row"><button class="qa-btn gold" type="button" data-qa-listenmodel="1">🔊 ' + L("اسمع النموذج بالراحة", "Hear the model slowly") + "</button>" +
      '<button class="qa-btn ghost" type="button" data-qa-retry="1">🎙 ' + L("جرّب تاني", "Try again") + "</button></div>" +
      '<div class="qa-note">' + L("دوس على أي كلمة ملوّنة تسمعها لوحدها بالراحة. التقييم ده مقارنة كلمات سمعها المتصفح، مش قياس نطق حرف حرف — لو نطقك صح والمتصفح سمع غلط، جرّب تاني في مكان هادي.",
        "Word comparison from browser recognition, not phoneme scoring.") + "</div>";
    return html;
  }
  function wireSpeechResult(box, target, onRetry) {
    box.querySelectorAll("[data-qa-word]").forEach(function (el) {
      el.addEventListener("click", function () { say(el.getAttribute("data-qa-word"), 0.55); });
    });
    var lm = box.querySelector("[data-qa-listenmodel]");
    if (lm) lm.addEventListener("click", function () { say(target, 0.7); });
    var rt = box.querySelector("[data-qa-retry]");
    if (rt) rt.addEventListener("click", function () { onRetry(); });
  }

  /* ========================= SPEECH RECOGNITION =========================== */
  var activeRec = null;
  function speechSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  function runSpeech(target, box, opts) {
    opts = opts || {};
    if (!box) return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      box.innerHTML = '<div class="qa-sub">🎙 ' + L("المتصفح ده مش بيدعم التعرف على الكلام (جرّب كروم على أندرويد أو كمبيوتر). تقدر تسجّل صوتك وتقارنه بالنموذج بنفسك من زرار «سجّل وقارن».",
        "Speech recognition is not supported in this browser. Try Chrome, or record and compare.") + "</div>";
      if (opts.onUnsupported) opts.onUnsupported();
      return;
    }
    try { if (activeRec) activeRec.abort(); } catch (e) {}
    var rec = new SR();
    activeRec = rec;
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;
    var done = false, timer = setTimeout(function () { try { rec.stop(); } catch (e) {} }, 15000);
    box.innerHTML = '<div class="qa-listening">🔴 ' + L("بسمعك… قول الجملة دلوقتي", "Listening… say the sentence") + '</div>' +
      '<div class="qa-sub" data-qa-interim dir="ltr" style="text-align:left"></div>' +
      '<div class="qa-note">' + L("التعرف على الكلام في كروم بيحتاج نت غالبًا، وصوتك بيتحلل عند خدمة المتصفح — إحنا مش بنحفظ أي تسجيل.",
        "Chrome recognition usually needs internet; we store no recording.") + "</div>";
    rec.onresult = function (ev) {
      var interim = "", finalAlts = [];
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var res = ev.results[i];
        if (res.isFinal) { for (var j = 0; j < res.length; j++) finalAlts.push(res[j].transcript); }
        else interim += res[0].transcript;
      }
      var el = box.querySelector("[data-qa-interim]");
      if (el && interim) el.textContent = interim;
      if (finalAlts.length && !done) {
        done = true; clearTimeout(timer);
        var best = null;
        finalAlts.forEach(function (alt) {
          var r = assessSpeech(target, alt);
          if (!best || r.score > best.score) best = r;
        });
        box.innerHTML = speechResultHtml(best, target);
        wireSpeechResult(box, target, function () { runSpeech(target, box, opts); });
        recordResult("speaking", best.score, opts.level, opts.lesson);
        var s = assessState(), key = (opts.lesson || "free") + ":" + target;
        s.attempts[key] = (s.attempts[key] || 0) + 1;
        if (!s.bestSpeak[key] || best.score > s.bestSpeak[key]) s.bestSpeak[key] = best.score;
        saveAssess(s);
        if (opts.onResult) opts.onResult(best, s.attempts[key]);
      }
    };
    rec.onerror = function (ev) {
      clearTimeout(timer);
      if (done) return;
      var msg;
      if (ev && (ev.error === "not-allowed" || ev.error === "service-not-allowed"))
        msg = L("الميكروفون مقفول. دوس علامة القفل جنب لينك الموقع، فعّل الميكروفون «سماح»، وبعدين جرّب تاني.",
          "Microphone blocked. Allow it in site settings and try again.");
      else if (ev && ev.error === "no-speech")
        msg = L("مش سامعك. قرّب من المايك وقول الجملة بصوت واضح.", "I could not hear you. Move closer and speak clearly.");
      else if (ev && ev.error === "network")
        msg = L("التعرف على الكلام محتاج نت في المتصفح ده. اتأكد من النت وجرّب تاني، أو سجّل وقارن بنفسك.",
          "Recognition needs internet in this browser.");
      else
        msg = L("حصلت مشكلة في التسجيل، جرّب تاني.", "Recording problem, try again.");
      box.innerHTML = '<div class="qa-sub">🎙 ' + esc(msg) + '</div><div class="qa-row">' +
        '<button class="qa-btn gold" type="button" data-qa-retry="1">🎙 ' + L("جرّب تاني", "Try again") + "</button></div>";
      wireSpeechResult(box, target, function () { runSpeech(target, box, opts); });
      if (opts.onError) opts.onError(ev && ev.error);
    };
    rec.onend = function () { clearTimeout(timer); if (activeRec === rec) activeRec = null; };
    try { rec.start(); } catch (e) {
      box.innerHTML = '<div class="qa-sub">' + L("مش قادر أبدأ التسجيل، جرّب تاني.", "Could not start recording.") + "</div>";
    }
  }
  /* every existing pronunciation button in the app gets the real comparison */
  window.startPron = function (target, boxId) {
    var box = document.getElementById(boxId);
    if (box) runSpeech(target, box, {});
  };

  /* ========================= LESSON INTEGRATION =========================== */
  var MIN_WORDS = { A1: 12, A2: 25, B1: 45, B2: 70, C1: 90 };
  function levelOf(id) {
    if (/^a2/.test(id)) return "A2";
    if (/^b1/.test(id)) return "B1";
    if (/^b2/.test(id)) return "B2";
    if (/^c1/.test(id)) return "C1";
    return "A1";
  }
  function taskState() { return LSget(TASK_KEY, {}); }
  function saveTask(id, patch) {
    var s = taskState(); s[id] = Object.assign({}, s[id] || {}, patch); LSset(TASK_KEY, s); return s[id];
  }
  function enhanceLesson(u, el) {
    var head = el.querySelector("#qnTasks");
    if (!head || head.getAttribute("data-qa")) return;
    head.setAttribute("data-qa", "1");
    var wrap = head.parentNode;
    var level = levelOf(u.id || "");
    var banner = document.createElement("div");
    banner.className = "qa-note";
    banner.style.cssText = "border:1px dashed var(--gold);border-radius:12px;padding:10px 12px;margin:0 0 12px";
    banner.innerHTML = "🎯 <b>" + L("تقييم حقيقي جديد:", "New real assessment:") + "</b> " +
      L("الكتابة هتتفحص قواعد وأخطاء شائعة مع نسخة مصححة، والكلام هيتسمع ويتقارن كلمة كلمة بالنموذج. الـ XP بييجي لما توصل لدرجة كويسة — وتقدر تحاول على قد ما تحب، كله مجاني.",
        "Writing is checked for grammar and common mistakes; speaking is heard and compared word by word. XP comes with a good score — retry as much as you like, all free.");
    wrap.insertBefore(banner, wrap.children[2] || null);

    var speakBest = 0, speakAttempts = 0, selfCompared = false;
    var saved = assessState().bestSpeak;
    Object.keys(saved).forEach(function (k) {
      if (k.indexOf((u.id || "") + ":") === 0 && saved[k] > speakBest) speakBest = saved[k];
    });

    wrap.addEventListener("click", function (e) {
      var sayBtn = e.target.closest ? e.target.closest("[data-qn-say]") : null;
      if (sayBtn) {
        e.preventDefault(); e.stopPropagation();
        var i = +sayBtn.getAttribute("data-qn-say");
        var sents = wrap.querySelectorAll(".qn-sent");
        var target = sents[i] ? sents[i].textContent.trim() : "";
        var box = wrap.querySelector("#qnPron" + i);
        if (target && box) {
          runSpeech(target, box, {
            level: level, lesson: u.id,
            onResult: function (r, attempts) {
              speakAttempts = Math.max(speakAttempts, attempts);
              if (r.score > speakBest) speakBest = r.score;
              var doneBtn = wrap.querySelector("#qnSpeakDone");
              if (doneBtn && !doneBtn.disabled) {
                if (speakBest >= 60) {
                  doneBtn.textContent = "✓ " + L("خلصت الكلام — خد الـ XP", "Speaking done — claim XP");
                } else if (speakAttempts >= 2 && !box.querySelector("[data-qa-self]")) {
                  var row = document.createElement("div");
                  row.className = "qa-row";
                  row.innerHTML = '<button class="qa-btn ghost" type="button" data-qa-self="1">🎧 ' +
                    L("المتصفح مش سامعني كويس — قارنت صوتي بنفسي، كمّل", "Recognition keeps missing me — I compared myself, continue") + "</button>";
                  row.querySelector("[data-qa-self]").addEventListener("click", function () {
                    selfCompared = true;
                    var b = wrap.querySelector("#qnSpeakDone");
                    if (b && !b.disabled) b.click();
                  });
                  box.appendChild(row);
                }
              }
            }
          });
        }
        return;
      }
      var doneBtn2 = e.target.closest ? e.target.closest("#qnSpeakDone") : null;
      if (doneBtn2 && !doneBtn2.disabled) {
        if (speakBest >= 60 || selfCompared || !speechSupported()) return; /* original handler awards XP */
        e.preventDefault(); e.stopPropagation();
        var box0 = wrap.querySelector("#qnPron0");
        if (box0) {
          box0.innerHTML = '<div class="qa-sub">🎙 ' + L("جرّب «قولها» الأول عشان نسمعك ونقيّم نطقك — الـ XP بييجي لما تجيب 60% أو أكتر في جملة واحدة. اسمع النموذج بالراحة وكرر وراه.",
            "Try “Say it” first — XP comes at 60% or more on one sentence.") + "</div>";
          box0.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }
      var checkBtn = e.target.closest ? e.target.closest("#qnCheck") : null;
      if (checkBtn) {
        e.preventDefault(); e.stopPropagation();
        var ta = wrap.querySelector("#qnWrite"), fb = wrap.querySelector("#qnWriteFb");
        if (!ta || !fb) return;
        var keywords = [];
        wrap.querySelectorAll("[data-qn-kw]").forEach(function (c) { keywords.push(c.getAttribute("data-qn-kw")); });
        var r = assessWriting(ta.value, { level: level, keywords: keywords, minWords: MIN_WORDS[level] || 25 });
        recordResult("writing", r.score, level, u.id);
        var extra = "";
        var cur = taskState()[u.id] || {};
        if (r.pass && !cur.write) {
          saveTask(u.id, { write: Date.now(), draft: ta.value, writeScore: r.score });
          awardXP(5);
          try { if (typeof markActive === "function") markActive(); } catch (err) {}
          extra = '<div style="margin-top:10px"><b>+5 XP 🎉</b> ' + L("خلصت مهمة الكتابة بدرجة " + r.score + "%.", "Writing task complete at " + r.score + "%.") + "</div>";
        } else if (r.pass) {
          extra = '<div style="margin-top:10px" class="qa-sub">✓ ' + L("المهمة دي خلصتها قبل كده — ودي نسخة بدرجة " + r.score + "%.", "Already done — this version scores " + r.score + "%.") + "</div>";
        } else {
          var why = [];
          if (!r.lengthOk) why.push(L("زوّد كلامك لحد " + r.minWords + " كلمة على الأقل (كتبت " + r.words + ").", "Write at least " + r.minWords + " words."));
          if (r.keywordsTotal && r.keywordHits < 2) why.push(L("استخدم كلمتين على الأقل من كلمات الدرس.", "Use at least two lesson words."));
          if (r.score < 70) why.push(L("صلّح الأخطاء اللي تحت وجرّب تاني عشان توصل 70% وتاخد الـ XP.", "Fix the mistakes below to reach 55% and earn XP."));
          extra = '<div style="margin-top:10px" class="qa-sub">💪 ' + why.join(" ") + "</div>";
        }
        fb.innerHTML = writingResultHtml(r) + extra;
        var useBtn = fb.querySelector("[data-qa-usecorrected]");
        if (useBtn) useBtn.addEventListener("click", function () {
          ta.value = r.corrected;
          saveTask(u.id, { draft: ta.value });
          ta.dispatchEvent(new Event("input", { bubbles: true }));
          ta.focus();
        });
        fb.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, true);
  }
  if (typeof window.qulhaLessonTasks === "function") {
    var origTasks = window.qulhaLessonTasks;
    window.qulhaLessonTasks = function (u, el) {
      origTasks(u, el);
      try { enhanceLesson(u, el); } catch (e) {}
    };
  }

  /* ========================= STANDALONE ASSESSMENT ======================== */
  var PROMPTS = {
    A1: { speak: "I live in Cairo and I go to school every day.", speakAr: "أنا عايش في القاهرة وبروح المدرسة كل يوم.",
      writeAr: "عرّف بنفسك: اسمك، عايش فين، وبتعمل إيه كل يوم. (٢–٣ جمل)", keywords: ["live", "school", "friend", "morning", "like"], min: 12 },
    A2: { speak: "Yesterday I went to the market with my friend.", speakAr: "امبارح رحت السوق مع صاحبي.",
      writeAr: "احكي عن امبارح أو الويك إند: رحت فين، مع مين، وحسيت بإيه؟ (٣–٤ جمل)", keywords: ["yesterday", "friend", "market", "because", "happy"], min: 25 },
    B1: { speak: "I have been learning English for two years because I want a better job.", speakAr: "بتعلم إنجليزي من سنتين عشان عايز شغل أحسن.",
      writeAr: "ليه تعلّم الإنجليزي مهم ليك؟ وإيه خطتك عشان تتحسن؟ (٥–٦ جمل)", keywords: ["because", "job", "future", "practice", "important"], min: 45 },
    B2: { speak: "Although learning a language takes time, daily practice makes a real difference.", speakAr: "رغم إن تعلّم لغة بياخد وقت، التدريب اليومي بيفرق فعلًا.",
      writeAr: "اكتب رأيك: السوشيال ميديا مفيدة ولا مضيعة وقت؟ ادعم رأيك بمثال. (فقرة قصيرة)", keywords: ["although", "however", "opinion", "example", "result"], min: 70 },
    C1: { speak: "What matters most is not how fast you learn, but whether you keep going.", speakAr: "المهم مش سرعة تعلّمك، المهم إنك تكمّل.",
      writeAr: "اكتب فقرة منظمة عن عادة غيّرت حياتك، وازاي أثّرت على شغلك أو دراستك.", keywords: ["however", "consequently", "habit", "experience", "result"], min: 90 }
  };
  var view = null, curLevel = "A2";
  function lastScores() {
    var h = assessState().history, w = null, s = null;
    for (var i = h.length - 1; i >= 0; i--) {
      if (!w && h[i].kind === "writing") w = h[i];
      if (!s && h[i].kind === "speaking") s = h[i];
    }
    return { writing: w, speaking: s };
  }
  function openAssess(level) {
    if (level && PROMPTS[level]) curLevel = level;
    var p = PROMPTS[curLevel], last = lastScores();
    if (view) view.remove();
    view = document.createElement("div");
    view.className = "qa-ovl"; view.id = "qaAssess";
    view.setAttribute("role", "dialog"); view.setAttribute("aria-label", L("قيّم كلامك وكتابتك", "Assess your speaking and writing"));
    view.innerHTML = '<div class="qa-in">' +
      '<div class="qtop"><button class="qback" type="button" id="qaBack">› ' + L("رجوع", "Back") + "</button>" +
      '<div><div class="qtitle">🎯 ' + L("قيّم كلامك وكتابتك", "Assess your speaking & writing") + "</div>" +
      '<div class="qsub">' + L("قولها · تقييم حقيقي مجاني، من غير قفل ولا إعلانات", "Qulha · real, free assessment") + "</div></div></div>" +
      '<div class="qa-lvls" role="tablist">' + Object.keys(PROMPTS).map(function (lv) {
        return '<button class="qa-lvl' + (lv === curLevel ? " on" : "") + '" type="button" data-qa-lvl="' + lv + '">' + lv + "</button>";
      }).join("") + "</div>" +
      ((last.writing || last.speaking)
        ? '<div class="qa-sub" style="margin-bottom:12px">📈 ' + L("آخر نتيجة: ", "Last result: ") +
          (last.speaking ? L("كلام " + last.speaking.score + "%", "speaking " + last.speaking.score + "%") : "") +
          (last.speaking && last.writing ? " · " : "") +
          (last.writing ? L("كتابة " + last.writing.score + "%", "writing " + last.writing.score + "%") : "") + "</div>"
        : "") +
      '<div class="qa-box"><h3>✍️ ' + L("أولًا: الكتابة", "First: writing") + "</h3>" +
      '<div class="qa-sub">' + esc(p.writeAr) + "</div>" +
      '<div style="margin:8px 0">' + p.keywords.map(function (k) { return '<span class="qa-kw">' + esc(k) + "</span>"; }).join("") + "</div>" +
      '<textarea class="qa-write" id="qaWrite" placeholder="Write here in English…" aria-label="' + L("اكتب هنا", "Write here") + '"></textarea>' +
      '<div class="qa-row"><button class="qa-btn gold" type="button" id="qaCheck">🔍 ' + L("قيّم كتابتي", "Assess my writing") + "</button></div>" +
      '<div id="qaWriteFb"></div></div>' +
      '<div class="qa-box"><h3>🗣 ' + L("ثانيًا: الكلام والنطق", "Second: speaking & pronunciation") + "</h3>" +
      '<div class="qa-sub">' + L("اسمع الجملة، وبعدين قولها بصوت عالي وهنقارنها كلمة كلمة.", "Listen, then say it out loud for a word-by-word comparison.") + "</div>" +
      '<div class="qa-sent">' + esc(p.speak) + '</div><div class="qa-sub">' + esc(p.speakAr) + "</div>" +
      '<div class="qa-row"><button class="qa-btn gold" type="button" id="qaListen">🔊 ' + L("اسمع", "Listen") + "</button>" +
      '<button class="qa-btn ghost" type="button" id="qaListenSlow">' + L("بالراحة", "Slower") + "</button>" +
      '<button class="qa-btn" type="button" id="qaSay">🎙 ' + L("قولها", "Say it") + "</button></div>" +
      '<div id="qaPronBox"></div></div>' +
      '<div class="qa-note">' + L("الكلام والكتابة هنا زي مهام الدروس بالظبط: نفس التقييم شغال جوّه كل درس من A1 لحد C1. النتائج بتتحفظ على جهازك بس.",
        "The same assessment runs inside every lesson, A1 to C1. Results stay on your device.") + "</div>" +
      "</div>";
    document.body.appendChild(view);
    view.querySelector("#qaBack").addEventListener("click", function () { view.remove(); view = null; injectCard(true); });
    view.querySelectorAll("[data-qa-lvl]").forEach(function (b) {
      b.addEventListener("click", function () { openAssess(b.getAttribute("data-qa-lvl")); });
    });
    view.querySelector("#qaListen").addEventListener("click", function () { say(p.speak, 0.85); });
    view.querySelector("#qaListenSlow").addEventListener("click", function () { say(p.speak, 0.6); });
    view.querySelector("#qaSay").addEventListener("click", function () {
      runSpeech(p.speak, view.querySelector("#qaPronBox"), { level: curLevel, lesson: "assess" });
    });
    view.querySelector("#qaCheck").addEventListener("click", function () {
      var ta = view.querySelector("#qaWrite"), fb = view.querySelector("#qaWriteFb");
      var r = assessWriting(ta.value, { level: curLevel, keywords: p.keywords, minWords: p.min });
      recordResult("writing", r.score, curLevel, "assess");
      fb.innerHTML = writingResultHtml(r) + (r.pass
        ? '<div style="margin-top:10px"><b>🎉 ' + L("عدّيت مستوى " + curLevel + " في الكتابة بدرجة " + r.score + "% — جرّب المستوى اللي بعده.", "You passed " + curLevel + " writing at " + r.score + "%.") + "</b></div>"
        : '<div class="qa-sub" style="margin-top:10px">💪 ' + L("صلّح اللي فوق وجرّب تاني — الهدف " + p.min + " كلمة وكلمتين من الكلمات اللي فوق ودرجة 70% أو أكتر.", "Fix the above and retry.") + "</div>");
      var useBtn = fb.querySelector("[data-qa-usecorrected]");
      if (useBtn) useBtn.addEventListener("click", function () { ta.value = r.corrected; ta.focus(); });
      fb.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    track("assess_open", { level: curLevel });
  }

  /* ============================== HOME CARD =============================== */
  function cardHtml() {
    var last = lastScores();
    return '<div class="qa-card" id="qaHome" role="button" tabindex="0" aria-label="' + L("افتح تقييم الكلام والكتابة", "Open speaking and writing assessment") + '">' +
      "<h3>🎯 " + L("قيّم كلامك وكتابتك", "Assess your speaking & writing") + "</h3>" +
      "<p>" + L("اكتب وهنصححلك القواعد والأخطاء الشائعة، واتكلم وهنقارن نطقك كلمة كلمة — تقييم حقيقي مجاني." +
        (last.speaking || last.writing ? " آخر نتيجة: " + (last.speaking ? "كلام " + last.speaking.score + "%" : "") +
          (last.speaking && last.writing ? " · " : "") + (last.writing ? "كتابة " + last.writing.score + "%" : "") + "." : ""),
        "Write for grammar correction, speak for a word-by-word pronunciation comparison — real and free.") + "</p></div>";
  }
  function injectCard(force) {
    var viewEl = document.getElementById("view-lessons");
    if (!viewEl) return;
    var old = viewEl.querySelector("#qaHome");
    if (old && !force) return;
    if (!viewEl.querySelector(".lvl-row")) { if (old) old.remove(); return; }
    var wrap = document.createElement("div"); wrap.innerHTML = cardHtml();
    var card = wrap.firstChild;
    if (old) old.replaceWith(card);
    else {
      var anchor = viewEl.querySelector("#qdHome") || viewEl.querySelector(".q-card");
      if (anchor && anchor.parentNode === viewEl) viewEl.insertBefore(card, anchor.nextSibling);
      else viewEl.insertBefore(card, viewEl.firstChild);
    }
    card.addEventListener("click", function () { openAssess(); });
    card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openAssess(); } });
  }

  window.qulhaAssessWriting = assessWriting;
  window.qulhaAssessSpeech = assessSpeech;
  window.qulhaOpenAssess = openAssess;
  window.qulhaAssessState = function () { return assessState(); };

  function boot() {
    injectCard();
    var el = document.getElementById("view-lessons");
    if (el) new MutationObserver(function () { injectCard(); }).observe(el, { childList: true });
    try {
      var go = new URLSearchParams(location.search).get("go") || "";
      if (go === "assess" || go === "speaking" || go === "writing") setTimeout(function () { openAssess(); }, 700);
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
