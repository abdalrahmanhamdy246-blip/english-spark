/* محادثة قولها الذكية — شريك تمرين كلام داخل التطبيق.
   صدق: ده مش نموذج لغوي خارجي (مش ChatGPT) ومفيش سيرفر ولا مفتاح API.
   الردود من سيناريوهات وقواعد ذكية على الجهاز: بتفهم كلمات مفتاحية،
   بتتابع السياق، وبتصحح أخطاء شائعة. التعرف على الصوت من المتصفح
   (كروم + إنترنت غالبًا)؛ الكتابة شغالة دايمًا. مفيش تسجيل بيتحفظ. */
(function () {
  "use strict";
  function L2(ar, en) { try { return L(ar, en); } catch (e) { return ar; } }
  function esc2(s) { try { return esc(s); } catch (e) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); } }

  var SCENES = [
    { id: "intro", icon: "👋", title: "التعارف", en: "Introductions", level: "A1",
      turns: [
        { q: "Hi! I'm Sara. What's your name?", hint: "My name is ...", keys: ["my name", "i am", "i'm"] },
        { q: "Nice to meet you! Where are you from?", hint: "I'm from Egypt.", keys: ["from", "egypt", "cairo"] },
        { q: "What do you do? Are you a student or do you work?", hint: "I work as a teacher. / I'm a student.", keys: ["work", "student", "teacher", "job"] },
        { q: "What do you like doing in your free time?", hint: "I like reading and walking.", keys: ["like", "love", "enjoy"] },
        { q: "Why are you learning English?", hint: "I want to travel and speak with people.", keys: ["want", "travel", "work", "because", "learn"] }
      ] },
    { id: "cafe", icon: "☕", title: "في الكافيه", en: "At the café", level: "A1–A2",
      turns: [
        { q: "Good morning! Welcome to our café. What would you like?", hint: "I'd like a cup of coffee, please.", keys: ["coffee", "tea", "juice", "like", "want"] },
        { q: "Sure! Would you like it with milk or sugar?", hint: "With milk, please. No sugar.", keys: ["milk", "sugar", "without", "no"] },
        { q: "Anything to eat with your drink?", hint: "Yes, a piece of cake, please. / No, thank you.", keys: ["cake", "sandwich", "no", "yes"] },
        { q: "Would you like to sit here or take it away?", hint: "I'll sit here, please.", keys: ["here", "away", "sit", "take"] },
        { q: "Great choice! That will be fifty pounds. How would you like to pay?", hint: "By card, please. / In cash.", keys: ["card", "cash", "pay"] }
      ] },
    { id: "shopping", icon: "🛍️", title: "التسوق", en: "Shopping", level: "A2",
      turns: [
        { q: "Hello! Can I help you find something?", hint: "Yes, I'm looking for a jacket.", keys: ["looking", "want", "need", "jacket", "shirt", "shoes"] },
        { q: "What size do you wear?", hint: "Medium, please.", keys: ["small", "medium", "large", "size"] },
        { q: "We have it in blue and black. Which colour do you prefer?", hint: "I prefer the blue one.", keys: ["blue", "black", "prefer", "colour", "color"] },
        { q: "Would you like to try it on? The fitting room is over there.", hint: "Yes, please. Where is it?", keys: ["yes", "try", "where"] },
        { q: "It looks great on you! Shall I wrap it for you?", hint: "Yes, please. How much is it?", keys: ["yes", "much", "price", "wrap"] }
      ] },
    { id: "travel", icon: "✈️", title: "السفر والمطار", en: "Travel", level: "A2–B1",
      turns: [
        { q: "Good evening. May I see your passport and ticket, please?", hint: "Here you are.", keys: ["here", "passport", "ticket"] },
        { q: "Thank you. Do you have any bags to check in?", hint: "Yes, one bag. / No, only hand luggage.", keys: ["bag", "yes", "no", "luggage"] },
        { q: "Would you prefer a window seat or an aisle seat?", hint: "A window seat, please.", keys: ["window", "aisle", "seat"] },
        { q: "Your flight leaves at nine thirty from gate twelve. Any questions?", hint: "How long is the flight?", keys: ["long", "when", "where", "gate", "question"] },
        { q: "Have a wonderful trip! Is this your first time in London?", hint: "Yes, it's my first time. I'm excited!", keys: ["yes", "first", "excited", "no"] }
      ] },
    { id: "job", icon: "💼", title: "مقابلة شغل", en: "Job interview", level: "B1",
      turns: [
        { q: "Thanks for coming in. Tell me a little about yourself.", hint: "I'm a teacher with three years of experience.", keys: ["i am", "i'm", "experience", "work"] },
        { q: "Why do you want this job?", hint: "Because I love helping people learn.", keys: ["because", "love", "want", "help"] },
        { q: "What are your strengths?", hint: "I'm patient, organised, and a good communicator.", keys: ["patient", "organised", "organized", "good", "hard"] },
        { q: "Can you tell me about a problem you solved at work?", hint: "Once, a student was struggling, so I made a special plan for him.", keys: ["once", "problem", "helped", "solved", "student"] },
        { q: "Do you have any questions for us?", hint: "Yes. What does a typical day look like here?", keys: ["yes", "what", "when", "day", "team"] }
      ] },
    { id: "daily", icon: "🌤️", title: "يومك وروتينك", en: "Your day", level: "A1–A2",
      turns: [
        { q: "Hi! How was your day today?", hint: "It was good, thank you. I worked and studied English.", keys: ["good", "great", "busy", "fine", "okay", "tired"] },
        { q: "What time do you usually wake up?", hint: "I usually wake up at six.", keys: ["wake", "at", "six", "seven", "morning"] },
        { q: "What did you have for breakfast?", hint: "I had eggs and bread with tea.", keys: ["egg", "bread", "tea", "coffee", "had", "ate"] },
        { q: "What are your plans for tomorrow?", hint: "Tomorrow I'm going to visit my family.", keys: ["going", "will", "visit", "work", "plan"] },
        { q: "Sounds nice! What do you do to relax in the evening?", hint: "I read a book and listen to music.", keys: ["read", "music", "watch", "walk", "relax"] }
      ] }
  ];

  var FIXES = [
    [/i am agree/i, "بنقول I agree من غير am."],
    [/\bhe go\b|\bshe go\b/i, "مع he/she بنزود s: He goes."],
    [/\bi goes\b/i, "مع I بنقول I go من غير s."],
    [/yesterday i go\b/i, "امبارح يعني ماضي: Yesterday I went."],
    [/\bmore better\b/i, "بنقول better بس، من غير more."],
    [/\bi have (\d+) years\b/i, "العمر بنقوله I am ... years old."],
    [/\bpeoples\b/i, "people جمع أصلًا، من غير s."],
    [/\bi didn't went\b/i, "بعد didn't الفعل في المصدر: I didn't go."]
  ];
  function feedback(text, turn) {
    var t = " " + text.toLowerCase() + " ", notes = [], hit = false;
    (turn.keys || []).forEach(function (k) { if (t.indexOf(k) > -1) hit = true; });
    FIXES.forEach(function (f) { if (f[0].test(text)) notes.push(f[1]); });
    var words = text.trim().split(/\s+/).filter(Boolean).length;
    var praise = hit ? ["Great! 👏", "Well done! 🌟", "Nice answer! 👍", "Perfect! 🎉"][Math.floor(Math.random() * 4)]
                     : "Good try! Keep going 💪";
    if (words >= 8) praise += " And a nice long sentence!";
    else if (words <= 2) notes.push("حاول تقول جملة كاملة، مش كلمة واحدة.");
    return { praise: praise, notes: notes, hit: hit, words: words };
  }

  var css = document.createElement("style");
  css.textContent =
    ".qcv-card{border:2px solid var(--gold);background:linear-gradient(160deg,rgba(227,182,75,.16),rgba(227,182,75,.02))}" +
    "#convView{position:fixed;inset:0;background:var(--cream);z-index:92;overflow-y:auto;padding:14px 14px calc(30px + env(safe-area-inset-bottom))}" +
    "#convView.hidden{display:none!important}.qcv-wrap{max-width:560px;margin:0 auto}" +
    ".qcv-hero{background:linear-gradient(160deg,var(--navy),var(--navy2));color:#fff;border-radius:var(--radius);padding:16px;margin-bottom:12px}" +
    ".qcv-hero h3{margin:0;font-size:20px}.qcv-hero p{margin:6px 0 0;font-size:13px;line-height:1.8;color:#c8d6e6}" +
    ".qcv-scene{display:flex;gap:12px;align-items:center;width:100%;text-align:start;background:var(--card);border:1.5px solid var(--line);border-radius:16px;padding:13px;margin-bottom:10px;font-family:inherit;cursor:pointer;color:var(--ink);min-height:64px}" +
    ".qcv-scene b{font-size:15px}.qcv-scene small{display:block;color:var(--muted);margin-top:2px}" +
    ".qcv-ic{font-size:26px;width:48px;height:48px;border-radius:14px;background:rgba(227,182,75,.18);display:grid;place-items:center;flex:0 0 auto}" +
    ".qcv-chat{display:flex;flex-direction:column;gap:10px;margin-bottom:12px}" +
    ".qcv-msg{max-width:86%;padding:11px 14px;border-radius:16px;line-height:1.7;font-size:15px;direction:ltr;text-align:left}" +
    ".qcv-bot{background:var(--card);border:1.5px solid var(--line);align-self:flex-start;border-bottom-left-radius:4px}" +
    ".qcv-me{background:linear-gradient(160deg,var(--navy),var(--navy2));color:#fff;align-self:flex-end;border-bottom-right-radius:4px}" +
    ".qcv-note{align-self:stretch;background:rgba(227,182,75,.15);border:1px dashed var(--gold);border-radius:12px;padding:9px 12px;font-size:13px;line-height:1.8}" +
    ".qcv-row{display:flex;gap:8px;position:sticky;bottom:0;background:var(--cream);padding:8px 0}" +
    ".qcv-row input{flex:1;min-width:0;border:1.5px solid var(--line);border-radius:13px;padding:12px;font-family:inherit;font-size:15px;background:var(--card);color:var(--ink);direction:ltr}" +
    ".qcv-btn{border:0;border-radius:13px;padding:12px 16px;font-family:inherit;font-weight:800;cursor:pointer;background:linear-gradient(180deg,var(--gold),var(--gold2));color:#2a1e00;min-height:48px}" +
    ".qcv-btn.alt{background:var(--card);border:1.5px solid var(--line);color:var(--ink)}" +
    ".qcv-tools{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.qcv-tools .qcv-btn{flex:1}" +
    ".qcv-prog{height:7px;border-radius:999px;background:var(--track);overflow:hidden;margin:8px 0 12px}.qcv-prog>i{display:block;height:100%;background:linear-gradient(90deg,var(--gold),#f6d98a)}";
  document.head.appendChild(css);

  var view = document.createElement("div");
  view.id = "convView"; view.className = "hidden";
  document.body.appendChild(view);
  var state = null, recog = null;

  function speakEn(t) { try { if (typeof speak === "function") speak(t, 0.92); } catch (e) {} }
  function stopAll() { try { speechSynthesis.cancel(); } catch (e) {} if (recog) { try { recog.stop(); } catch (e) {} recog = null; } }

  function home() {
    stopAll(); state = null;
    view.innerHTML = '<div class="qcv-wrap"><button class="qcv-btn alt" data-qcv-back="1">‹ ' + L2("رجوع", "Back") + "</button>" +
      '<div class="qcv-hero" style="margin-top:12px"><h3>🗣️ ' + L2("محادثة قولها الذكية", "Qulha Smart Conversation") + "</h3><p>" +
      L2("اتكلم بصوتك أو اكتب، وشريك المحادثة هيرد عليك ويصححلك ويشجعك. اختار موقف وابدأ.",
         "Speak or type, and your conversation partner replies, corrects and encourages you.") + "</p></div>" +
      SCENES.map(function (s) {
        return '<button class="qcv-scene" data-qcv-scene="' + s.id + '"><span class="qcv-ic">' + s.icon + "</span><span><b>" +
          esc2(L2(s.title, s.en)) + "</b><small>" + s.en + " · " + s.level + " · " + s.turns.length + " " + L2("أسئلة", "questions") + "</small></span></button>";
      }).join("") + "</div>";
    view.classList.remove("hidden"); view.scrollTop = 0;
  }

  function start(id) {
    var s = SCENES.filter(function (x) { return x.id === id; })[0]; if (!s) return;
    state = { scene: s, i: 0, words: 0, hits: 0, done: false };
    view.innerHTML = '<div class="qcv-wrap"><button class="qcv-btn alt" data-qcv-home="1">‹ ' + L2("المواقف", "Scenes") + "</button>" +
      '<div class="qcv-hero" style="margin-top:12px"><h3>' + s.icon + " " + esc2(L2(s.title, s.en)) + "</h3><p>" +
      L2("رد بصوتك أو بالكتابة. دوس «تلميح» لو وقفت.", "Reply by voice or typing. Tap Hint if you get stuck.") + "</p></div>" +
      '<div class="qcv-prog"><i id="qcvBar" style="width:0%"></i></div>' +
      '<div class="qcv-chat" id="qcvChat"></div>' +
      '<div class="qcv-tools"><button class="qcv-btn" id="qcvMic">🎤 ' + L2("اتكلم", "Speak") + '</button>' +
      '<button class="qcv-btn alt" id="qcvHint">💡 ' + L2("تلميح", "Hint") + '</button>' +
      '<button class="qcv-btn alt" id="qcvStop">⏹ ' + L2("إيقاف الصوت", "Stop") + "</button></div>" +
      '<div class="qcv-row"><input id="qcvInput" placeholder="Type your answer in English…" autocomplete="off">' +
      '<button class="qcv-btn" id="qcvSend">' + L2("ابعت", "Send") + "</button></div></div>";
    view.classList.remove("hidden");
    document.getElementById("qcvSend").addEventListener("click", function () { submit(document.getElementById("qcvInput").value); });
    document.getElementById("qcvInput").addEventListener("keydown", function (e) { if (e.key === "Enter") submit(this.value); });
    document.getElementById("qcvHint").addEventListener("click", hint);
    document.getElementById("qcvStop").addEventListener("click", stopAll);
    document.getElementById("qcvMic").addEventListener("click", mic);
    botSay(s.turns[0].q);
  }
  function addMsg(cls, html) {
    var c = document.getElementById("qcvChat"); if (!c) return;
    var d = document.createElement("div"); d.className = cls; d.innerHTML = html; c.appendChild(d);
    view.scrollTop = view.scrollHeight;
  }
  function botSay(t) { addMsg("qcv-msg qcv-bot", esc2(t)); speakEn(t); }
  function hint() {
    if (!state || state.done) return;
    addMsg("qcv-note", "💡 " + L2("قول مثلًا:", "Try saying:") + ' <span dir="ltr"><b>' + esc2(state.scene.turns[state.i].hint) + "</b></span>");
  }
  function submit(text) {
    text = (text || "").trim(); if (!text || !state || state.done) return;
    document.getElementById("qcvInput").value = "";
    addMsg("qcv-msg qcv-me", esc2(text));
    var turn = state.scene.turns[state.i], fb = feedback(text, turn);
    state.words += fb.words; if (fb.hit) state.hits++;
    var note = fb.praise + (fb.notes.length ? "<br>" + fb.notes.map(esc2).join("<br>") : "");
    addMsg("qcv-note", note);
    state.i++;
    var bar = document.getElementById("qcvBar");
    if (bar) bar.style.width = Math.round(state.i / state.scene.turns.length * 100) + "%";
    if (state.i >= state.scene.turns.length) {
      state.done = true;
      try {
        var k = "qulha.conversation", p = JSON.parse(localStorage.getItem(k) || "{}");
        p[state.scene.id] = { done: true, words: state.words, at: Date.now() };
        localStorage.setItem(k, JSON.stringify(p));
      } catch (e) {}
      setTimeout(function () {
        botSay("Excellent work! You finished the conversation. 🎉");
        addMsg("qcv-note", "🏆 " + L2("خلصت المحادثة! اتكلمت " + state.words + " كلمة بالإنجليزي. عيدها بصوت عالي عشان تثبت، أو اختار موقف تاني.",
          "Conversation complete! You used " + state.words + " English words."));
        var c = document.getElementById("qcvChat");
        var b = document.createElement("button"); b.className = "qcv-btn"; b.textContent = L2("موقف تاني", "Another scene");
        b.addEventListener("click", home); c.appendChild(b); view.scrollTop = view.scrollHeight;
      }, 600);
    } else {
      setTimeout(function () { botSay(state.scene.turns[state.i].q); }, 600);
    }
  }
  function mic() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { addMsg("qcv-note", "🎤 " + L2("الميكروفون مش متاح في المتصفح ده. جرّب كروم، أو اكتب إجابتك تحت.", "Microphone is not available here. Try Chrome, or type below.")); return; }
    stopAll();
    recog = new SR(); recog.lang = "en-US"; recog.interimResults = false;
    var btn = document.getElementById("qcvMic");
    btn.textContent = "🔴 " + L2("بسمعك… اتكلم", "Listening… speak");
    recog.onresult = function (e) { submit(e.results[0][0].transcript); };
    recog.onerror = function () { addMsg("qcv-note", "🎤 " + L2("ما سمعتكش كويس. اتأكد من إذن الميكروفون والإنترنت، أو اكتب إجابتك.", "I could not hear you. Check microphone permission and internet, or type.")); };
    recog.onend = function () { btn.textContent = "🎤 " + L2("اتكلم", "Speak"); recog = null; };
    try { recog.start(); } catch (e) { btn.textContent = "🎤 " + L2("اتكلم", "Speak"); }
  }

  function cardHtml() {
    var done = 0;
    try { var p = JSON.parse(localStorage.getItem("qulha.conversation") || "{}"); done = Object.keys(p).length; } catch (e) {}
    return '<div class="card series-tile qcv-card" data-conversation="1" role="button" tabindex="0" aria-label="' + esc2(L2("محادثة قولها الذكية", "Qulha Smart Conversation")) + '">' +
      '<div class="series-head"><div class="qcv-ic">🗣️</div><div style="flex:1;min-width:0">' +
      '<div class="series-title">' + L2("محادثة قولها الذكية", "Qulha Smart Conversation") + '<span class="phv-new">' + L2("جديد", "New") + "</span></div>" +
      '<div class="series-sub">' + L2("اتكلم مع شريك محادثة في مواقف حقيقية: كافيه، سفر، شغل… بيرد ويصحح ويشجعك",
        "Talk with a partner in real situations: café, travel, work…") + "</div>" +
      '<div class="ph-count">' + SCENES.length + " " + L2("مواقف", "scenes") + (done ? " · " + L2("خلصت " + done, done + " done") : "") + "</div></div>" +
      '<div class="tile-arrow">‹</div></div></div>';
  }
  function inject() {
    try {
      if (typeof seriesView !== "undefined" && seriesView) return;
      var el = document.getElementById("view-lessons");
      if (!el || el.classList.contains("hidden") || el.querySelector("[data-conversation]")) return;
      var tab = (typeof lessonsTab !== "undefined") ? lessonsTab : "all";
      if (tab !== "all") return;
      var anchor = el.querySelector("[data-phonetics-videos]") || el.querySelector("[data-phonics]");
      var holder = document.createElement("div"); holder.innerHTML = cardHtml();
      if (anchor) anchor.parentNode.insertBefore(holder.firstChild, anchor);
      else el.appendChild(holder.firstChild);
    } catch (e) {}
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-conversation],[data-qcv-scene],[data-qcv-back],[data-qcv-home]") : null;
    if (!t) return;
    if (t.hasAttribute("data-conversation")) home();
    else if (t.hasAttribute("data-qcv-scene")) start(t.getAttribute("data-qcv-scene"));
    else if (t.hasAttribute("data-qcv-home")) home();
    else { stopAll(); view.classList.add("hidden"); }
  });
  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  inject();
  if (location.hash === "#conversation") setTimeout(home, 600);
  window.qulhaConversation = { scenes: SCENES, feedback: feedback, open: home };
})();
