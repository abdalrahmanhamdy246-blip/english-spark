/* ============================================================
   قولها — تحدي المحادثة (المرحلة الأولى)
   كل حاجة هنا بيانات جاهزة + محرك بسيط، مفيش سيرفر ولا إنترنت.
   ============================================================ */
(function () {
  "use strict";
  var PKEY = "qulha.practice";
  var LANG = (typeof store !== "undefined" && store && store.lang === "en") ? "en" : "ar";
  var EXKEY = "qulha.explang";
  var EX_LANG = (function () {
    try { var v = localStorage.getItem(EXKEY); if (v === "ar" || v === "en") return v; } catch (e) {}
    return LANG;
  })();
  function pstate() {
    try { var d = JSON.parse(localStorage.getItem(PKEY) || "{}"); return (d && typeof d === "object") ? d : {}; }
    catch (e) { return {}; }
  }
  function psave(s) { try { localStorage.setItem(PKEY, JSON.stringify(s)); } catch (e) {} }

  var RP = [
    {
      id: "airport", name: "في المطار", icon: "✈️", sub: "Check-in والبوابة",
      turns: [
        { a: "Good morning. Where are you flying today?", aa: "صباح الخير. مسافر فين النهاردة؟",
          opts: [
            { t: "I'm flying to London.", ar: "مسافر لندن.", ok: 1, why: "بعد I'm flying to بنقول الوجهة على طول." },
            { t: "I am go to London.", ar: "أنا أذهب إلى لندن.", ok: 0, why: "بعد I'm بنستخدم الفعل + ing: I'm flying." },
            { t: "My fly is London.", ar: "طيراني لندن.", ok: 0, why: "مش إنجليزي طبيعي؛ قول I'm flying to London." }
          ] },
        { a: "May I see your passport and your booking, please?", aa: "ممكن أشوف جواز السفر والحجز؟",
          opts: [
            { t: "Sure, here you are.", ar: "أكيد، اتفضل.", ok: 1, why: "Here you are هي الجملة المعتادة وقت التسليم." },
            { t: "Yes, take it.", ar: "أيوه خده.", ok: 0, why: "take it بتبان أوامر؛ here you are أدب." },
            { t: "Give you.", ar: "أعطيك.", ok: 0, why: "مش جملة كاملة؛ قول Here you are." }
          ] },
        { a: "Do you have any bags to check in?", aa: "عندك شنط تسلمها؟",
          opts: [
            { t: "Yes, one suitcase.", ar: "أيوه، شنطة واحدة.", ok: 1, why: "suitcase مفرد، والعدد قبل الاسم: one suitcase." },
            { t: "Yes, one luggages.", ar: "أيوه، شنطة.", ok: 0, why: "luggage مالوش جمع بـ s؛ قول one suitcase." },
            { t: "Yes, I have one baggages.", ar: "أيوه عندي شنطة.", ok: 0, why: "baggage كلمة غير معدودة، مفيش baggages." }
          ] },
        { a: "Your gate is B12. Boarding starts at half past ten.", aa: "بوابتك B12. الصعود يبدأ الساعة ١٠:٣٠.",
          opts: [
            { t: "Thank you. How do I get to gate B12?", ar: "شكراً. أوصل بوابة B12 إزاي؟", ok: 1, why: "How do I get to…؟ هي الطريقة الطبيعية للسؤال عن الطريق." },
            { t: "Thank you. Where is the gate B12 go?", ar: "شكراً، بوابة B12 بتروح فين؟", ok: 0, why: "ترتيب الكلمات غلط؛ قول How do I get to…؟" },
            { t: "Thanks. What time the gate?", ar: "شكراً، البوابة إمتى؟", ok: 0, why: "ناقص فعل مساعد: What time does boarding start?" }
          ] }
      ]
    },
    {
      id: "restaurant", name: "في المطعم", icon: "🍽️", sub: "طلب الأكل والحساب",
      turns: [
        { a: "Good evening. A table for how many?", aa: "مساء الخير. طاولة لكام فرد؟",
          opts: [
            { t: "A table for two, please.", ar: "طاولة لفردين لو سمحت.", ok: 1, why: "a table for + العدد هي الصيغة المعتادة." },
            { t: "We are two persons table.", ar: "إحنا اتنين طاولة.", ok: 0, why: "جملة مكسّرة؛ قول A table for two." },
            { t: "I want table two.", ar: "عايز طاولة اتنين.", ok: 0, why: "ده معناه طاولة رقم ٢، مش لفردين." }
          ] },
        { a: "Are you ready to order?", aa: "جاهز تطلب؟",
          opts: [
            { t: "Yes, I'll have the grilled chicken, please.", ar: "أيوه، هاخد الفراخ المشوية لو سمحت.", ok: 1, why: "I'll have… هي أسهل وأدب طريقة للطلب." },
            { t: "Yes, I want to eat grilled chicken now.", ar: "أيوه عايز آكل فراخ مشوية دلوقتي.", ok: 0, why: "صح نحوياً بس جافة؛ I'll have أنسب في المطعم." },
            { t: "Yes, give me chicken.", ar: "أيوه هاتلي فراخ.", ok: 0, why: "give me بتبان أوامر؛ قول I'll have…" }
          ] },
        { a: "Would you like anything to drink?", aa: "تحب تشرب حاجة؟",
          opts: [
            { t: "Just water, please.", ar: "مية بس لو سمحت.", ok: 1, why: "just + الطلب = «بس»، وبعدها please." },
            { t: "I like water.", ar: "أنا بحب المية.", ok: 0, why: "ده بيوصف حبك للمية، مش طلب." },
            { t: "Water for drink me.", ar: "مية للشرب بتاعي.", ok: 0, why: "ترتيب غلط؛ قول Just water, please." }
          ] },
        { a: "Here is your bill. How would you like to pay?", aa: "ده الحساب. هتدفع إزاي؟",
          opts: [
            { t: "By card, please.", ar: "بالكارت لو سمحت.", ok: 1, why: "by card هي الصيغة الثابتة للدفع بالكارت." },
            { t: "With the card my.", ar: "بالكارت بتاعي.", ok: 0, why: "ترتيب الكلمات غلط؛ قول By card." },
            { t: "I pay card.", ar: "أنا أدفع كارت.", ok: 0, why: "ناقص by: I'll pay by card." }
          ] }
      ]
    }
  ];

  RP.push(
    {
      id: "interview", name: "مقابلة عمل", icon: "💼", sub: "أسئلة شائعة وإجابات ذكية",
      turns: [
        { a: "Tell me a little about yourself.", aa: "احكيلي عن نفسك.",
          opts: [
            { t: "I'm a translator with three years of experience.", ar: "أنا مترجم وعندي ٣ سنين خبرة.", ok: 1, why: "شغلك + خبرتك في جملة واحدة قصيرة: ده المطلوب." },
            { t: "I am work as translator three years.", ar: "أنا أعمل مترجم ٣ سنين.", ok: 0, why: "ناقص I have … experience، والفعل مش مظبوط." },
            { t: "Myself translator, three years.", ar: "نفسي مترجم، ٣ سنين.", ok: 0, why: "Myself مش بداية جملة؛ قول I'm a translator…" }
          ] },
        { a: "Why do you want this job?", aa: "ليه عايز الشغلانة دي؟",
          opts: [
            { t: "Because I want to grow in a team that values clear communication.", ar: "عشان أتطور في فريق بيهتم بالتواصل الواضح.", ok: 1, why: "تربط رغبتك بقيمة الشركة — ده أقوى رد." },
            { t: "Because I need money.", ar: "عشان محتاج فلوس.", ok: 0, why: "صح بس مش مناسب في مقابلة؛ اربطها بالتطور." },
            { t: "Because I like it so much yes.", ar: "عشان بحبها أوي أيوه.", ok: 0, why: "كلام ناقص من غير سبب واضح." }
          ] },
        { a: "What would you say is your greatest strength?", aa: "إيه أقوى حاجة فيك؟",
          opts: [
            { t: "I'm organised, and I stay calm under pressure.", ar: "منظم، وبفضل هادي تحت الضغط.", ok: 1, why: "صفة + دليل سلوكي، مش كلام عام." },
            { t: "I am very good and perfect in everything.", ar: "أنا كويس ومثالي في كل حاجة.", ok: 0, why: "مبالغة من غير مثال بتضعف الرد." },
            { t: "My strength is I can work hard very much.", ar: "قوتي إني بشتغل بجد جداً.", ok: 0, why: "very much مش طبيعية هنا؛ قول I work hard." }
          ] },
        { a: "Do you have any questions for us?", aa: "عندك أي أسئلة لينا؟",
          opts: [
            { t: "Yes — what does success look like in the first three months?", ar: "أيوه: النجاح شكله إيه في أول ٣ شهور؟", ok: 1, why: "سؤال ذكي يوريهم إنك بتفكر في الشغل نفسه." },
            { t: "No, I have nothing.", ar: "لأ معنديش حاجة.", ok: 0, why: "بيتفهم كعدم اهتمام؛ جهّز سؤال واحد على الأقل." },
            { t: "How much you pay me?", ar: "بتدفعولي كام؟", ok: 0, why: "ترتيب غلط وأسلوب مباشر بدري؛ الأفضل تسأل عن الراتب في الآخر وبأدب." }
          ] }
      ]
    },
    {
      id: "directions", name: "تسأل عن الطريق", icon: "🧭", sub: "من الشارع للعنوان",
      turns: [
        { a: "Yes, of course. The station is about ten minutes on foot.", aa: "أيوه طبعاً. المحطة حوالي ١٠ دقايق مشي.",
          opts: [
            { t: "Great — which way should I go?", ar: "تمام، أروح في أي اتجاه؟", ok: 1, why: "which way should I go؟ سؤال مباشر ومؤدب." },
            { t: "Ten minutes? Why?", ar: "١٠ دقايق؟ ليه؟", ok: 0, why: "بيبان استنكار؛ الأفضل تسأل عن الاتجاه." },
            { t: "How I go?", ar: "أروح إزاي؟", ok: 0, why: "ناقص do: How do I go?" }
          ] },
        { a: "Go straight, then turn left at the traffic lights.", aa: "امشي على طول، وبعدين خد شمال عند الإشارة.",
          opts: [
            { t: "So straight ahead, then left at the lights. Got it.", ar: "يعني على طول وبعدين شمال عند الإشارة. فهمت.", ok: 1, why: "بتعيد اللي فهمته — أسرع طريقة تتأكد." },
            { t: "Straight and left? I don't understand nothing.", ar: "على طول وشمال؟ أنا مش فاهم حاجة.", ok: 0, why: "don't + nothing = نفي مزدوج؛ قول I don't understand." },
            { t: "Turn left then straight?", ar: "شمال بعدين على طول؟", ok: 0, why: "عكست الترتيب — هتتوه." }
          ] },
        { a: "That's right. You'll see it next to the bank.", aa: "صح. هتشوفها جنب البنك.",
          opts: [
            { t: "Thank you so much for your help.", ar: "شكراً جداً على مساعدتك.", ok: 1, why: "شكر كامل — أحسن من thanks وبس." },
            { t: "Thanks you very much.", ar: "شكراً جزيلاً.", ok: 0, why: "الصح Thank you أو Thanks، مش Thanks you." },
            { t: "Ok bye.", ar: "أوكي باي.", ok: 0, why: "قليل أدب بعد مساعدة؛ اشكره الأول." }
          ] },
        { a: "No problem at all. Have a good day.", aa: "ولا يهمك. يوم سعيد.",
          opts: [
            { t: "You too. Thanks again.", ar: "وإنت كمان. شكراً تاني.", ok: 1, why: "You too هي الرد المعتاد على Have a good day." },
            { t: "Same to you too also.", ar: "وإنت كمان برضه كذلك.", ok: 0, why: "تكرار زيادة؛ You too كفاية." },
            { t: "Good day for you.", ar: "يوم سعيد لك.", ok: 0, why: "مش رد طبيعي؛ قول You too." }
          ] }
      ]
    }
  );

  var SURV = [
    { name: "لو احتجت مساعدة", icon: "🆘", items: [
      ["Could you help me, please?", "ممكن تساعدني لو سمحت؟"],
      ["I'm lost.", "أنا تايه."],
      ["Could you say that again more slowly?", "ممكن تعيدها تاني بالراحة؟"],
      ["I don't understand.", "أنا مش فاهم."]
    ] },
    { name: "لو غلطت", icon: "🙏", items: [
      ["I'm sorry, that was my mistake.", "آسف، الغلط مني."],
      ["Excuse me, may I get past?", "عن إذنك، ممكن أعدي؟"],
      ["Sorry I'm late.", "آسف إني اتأخرت."],
      ["I didn't mean to.", "ماكانش قصدي."]
    ] },
    { name: "تسأل عن السعر", icon: "💵", items: [
      ["How much is this?", "ده بكام؟"],
      ["Is there a cheaper one?", "فيه حاجة أرخص؟"],
      ["Can I pay by card?", "أقدر أدفع بالكارت؟"],
      ["That's a bit too expensive for me.", "ده غالي عليّا شوية."]
    ] },
    { name: "تسأل عن الوقت", icon: "⏰", items: [
      ["What time does it open?", "بتفتح الساعة كام؟"],
      ["How long does it take?", "بتاخد وقت قد إيه؟"],
      ["Is it far from here?", "بعيد من هنا؟"],
      ["When is the next train?", "القطر اللي جاي إمتى؟"]
    ] },
    { name: "عند الدكتور", icon: "🩺", items: [
      ["I have a headache.", "عندي صداع."],
      ["It hurts here.", "بيوجعني هنا."],
      ["I'm allergic to penicillin.", "عندي حساسية من البنسلين."],
      ["Do I need a prescription?", "محتاج روشتة؟"]
    ] }
  ];

  var SB = [
    { ar: "أنا ساكن في القاهرة من ٣ سنين.", en: "I have lived in Cairo for three years." },
    { ar: "ممكن تقولي المحطة فين؟", en: "Could you tell me where the station is?" },
    { ar: "أنا مش متعود على الأكل الحار.", en: "I'm not used to spicy food." },
    { ar: "بقالي ساعة مستني.", en: "I've been waiting for an hour." },
    { ar: "لازم أروح الشغل بدري بكرة.", en: "I have to get to work early tomorrow." },
    { ar: "هو مش هيعرف يوصل في الوقت.", en: "He won't be able to make it on time." },
    { ar: "لو سمحت، ممكن تفتح الشباك؟", en: "Could you open the window, please?" },
    { ar: "أنا عايز أحجز أوضة لليلتين.", en: "I'd like to book a room for two nights." }
  ];

  var MIST = [
    ["I am agree with you.", "I agree with you.", "agree فعل، مش صفة — فمش بنحط am قبله."],
    ["We discussed about the plan.", "We discussed the plan.", "discuss بياخد المفعول على طول، من غير about."],
    ["She is married with a doctor.", "She is married to a doctor.", "بنقول married to + الشخص، مش married with."],
    ["I have 25 years.", "I'm 25 years old.", "العمر بنقوله بـ be: I'm 25."],
    ["I am living here since 2020.", "I have lived here since 2020.", "since مع المضارع التام، مش المضارع المستمر."],
    ["She don't like it.", "She doesn't like it.", "مع she/he/it بنقول doesn't."],
    ["I look forward to meet you.", "I look forward to meeting you.", "to هنا حرف جر، فالفعل بعدها + ing."],
    ["Explain me this.", "Explain this to me.", "explain بياخد to قبل الشخص: explain to me."]
  ];

  /* ---------- ستايل ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".pr-sub{font-size:12.5px;color:var(--muted);margin-top:2px}" +
    ".pr-card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:14px;margin-bottom:14px}" +
    ".pr-row{display:flex;align-items:flex-start;gap:10px}" +
    ".pr-ic{width:40px;height:40px;flex:0 0 auto;border-radius:12px;display:grid;place-items:center;background:var(--tint);font-size:19px}" +
    ".pr-name{font-size:16px;font-weight:700;line-height:1.35}" +
    ".pr-go{font-size:20px;color:var(--muted)}" +
    ".pr-line{background:var(--surface3);border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:12px}" +
    ".pr-en{font-size:17px;font-weight:600;line-height:1.5;unicode-bidi:plaintext;text-align:start}" +
    ".pr-ar{font-size:13px;color:var(--muted);margin-top:6px}" +
    ".pr-opt{display:block;width:100%;text-align:start;background:var(--surface);border:1.6px solid var(--line);border-radius:13px;padding:11px 12px;margin-bottom:9px;font-family:inherit;cursor:pointer;color:var(--ink)}" +
    ".pr-opt .t{font-size:15px;font-weight:600;unicode-bidi:plaintext;display:block}" +
    ".pr-opt .a{font-size:12px;color:var(--muted);margin-top:3px;display:block}" +
    ".pr-opt.ok{border-color:var(--green);background:var(--ok-bg)}" +
    ".pr-opt.no{border-color:var(--red);background:var(--err-bg)}" +
    ".pr-why{font-size:13px;line-height:1.7;background:var(--ex-bg);border:1px solid var(--ex-line);color:var(--ex-ink);border-radius:12px;padding:10px 12px;margin:4px 0 12px}" +
    ".pr-btns{display:flex;gap:8px;flex-wrap:wrap}" +
    ".ep-actions{flex-wrap:wrap}" +
    ".ep-actions .btn{flex:1 1 46%}" +
    ".pr-chip{background:var(--surface);border:1.6px solid var(--line);border-radius:11px;padding:8px 11px;font-size:14px;font-family:inherit;color:var(--ink);cursor:pointer;unicode-bidi:plaintext}" +
    ".pr-chip.used{opacity:.35}" +
    ".pr-slot{min-height:52px;background:var(--surface3);border:1.6px dashed var(--dash);border-radius:13px;padding:10px;margin-bottom:10px;display:flex;flex-wrap:wrap;gap:7px;align-items:center}" +
    ".pr-slot .pr-chip{border-color:var(--navy3)}" +
    ".pr-mist{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:12px;margin-bottom:12px}" +
    ".pr-wrong{color:var(--red);font-size:15px;unicode-bidi:plaintext;text-decoration:line-through}" +
    ".pr-right{color:var(--green);font-size:15.5px;font-weight:600;unicode-bidi:plaintext;margin-top:4px}" +
    ".pr-why2{font-size:12.5px;color:var(--muted);margin-top:6px;line-height:1.7}" +
    ".pr-top{display:flex;align-items:center;gap:8px;margin-bottom:12px}" +
    ".pr-back{border:1.6px solid var(--line);background:var(--surface);color:var(--ink);border-radius:11px;padding:7px 12px;font-family:inherit;font-size:13px;cursor:pointer}" +
    ".pr-h{font-size:17px;font-weight:700}" +
    ".pr-big{font-size:15.5px;font-weight:600;margin-bottom:8px}" +
    ".pr-done{font-size:12.5px;color:var(--ok-ink);background:var(--ok-bg);border-radius:10px;padding:6px 10px;display:inline-block;margin-top:8px}";
  document.head.appendChild(css);

  /* ---------- الحالة ---------- */
  var st = pstate();
  function save() { psave(st); try { schedulePush(); } catch (e) {} }
  function doneCount(kind) { var o = st[kind] || {}, n = 0; for (var k in o) if (o[k]) n++; return n; }
  function frac(a, b) { return a + L(" من ", " of ") + b; }

  /* ---------- الشاشة والتاب ---------- */
  var view = document.createElement("section");
  view.id = "view-practice";
  view.className = "view hidden";
  var mainEl = document.querySelector("main");
  mainEl.appendChild(view);
  /* شاشة الحساب ليها شاشتها الخاصة، مش جوه «تحدي» */
  var accView = document.createElement("section");
  accView.id = "view-account";
  accView.className = "view hidden";
  mainEl.appendChild(accView);
  function showAccView() {
    var vs = document.querySelectorAll(".view");
    for (var i = 0; i < vs.length; i++) vs[i].classList.add("hidden");
    accView.classList.remove("hidden");
    var ts = document.querySelectorAll(".tab");
    for (var j = 0; j < ts.length; j++) ts[j].classList.toggle("active", ts[j].getAttribute("data-tab") === "progress");
    window.scrollTo(0, 0);
  }
  try { if (EX_LANG === "en") view.classList.add("ex-ltr"); } catch (e) {}

  var navEl = document.querySelector("nav");
  var tabBtn = document.createElement("button");
  tabBtn.className = "tab";
  tabBtn.type = "button";
  tabBtn.setAttribute("data-tab", "practice");
  /* أيقونة «تحدي» = فقاعة كلام، و«تقدمي» سايبة أيقونتها الأصلية (الرسم البياني) */
  tabBtn.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.5 8.5 0 01-8.5 8.5H8l-4 3v-4.6A8.5 8.5 0 1121 11.5z\"/><path d=\"M8 11h8\"/><path d=\"M8 8h5\"/></svg>" +
    '<span class="tab-txt">' + L("تحدي", "Practice") + "</span>";
  if (navEl) {
    /* الترتيب المطلوب (من الشمال لليمين): تقدمي، قصص، تحدي، الكلمات، الدروس */
    var storiesTab = navEl.querySelector('.tab[data-tab="stories"]');
    if (storiesTab) navEl.insertBefore(tabBtn, storiesTab); else navEl.appendChild(tabBtn);
    var progTab = navEl.querySelector('.tab[data-tab="progress"]');
    if (progTab) navEl.appendChild(progTab);
  }

  /* ---------- زرار الحساب في الهيدر ---------- */
  var ICON_USER = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-5.6 7-5.6s7 2 7 5.6"/></svg>';
  function refreshAcctBtn() {
    var b = document.getElementById("acctBtn");
    if (!b) return;
    var u = authUser();
    b.innerHTML = ICON_USER + '<span style="font-size:11.5px;font-weight:700;margin-inline-start:4px">' + (u ? L("حسابي", "Me") : L("دخول", "Sign in")) + '</span>' +
      '<span style="position:absolute;inset-inline-end:4px;top:3px;width:7px;height:7px;border-radius:50%;background:' + (u ? "#3ecf8e" : "#e3b64b") + '"></span>';
    b.setAttribute("aria-label", u ? L("حسابك", "Your account") : L("تسجيل الدخول", "Sign in"));
    b.title = b.getAttribute("aria-label");
  }
  /* صورة الحساب: صورة جوجل لو موجودة، وإلا أول حرف من الاسم في دايرة */
  function avatarHtml(size) {
    size = size || 44;
    var u = authUser();
    var av = (u && u.avatar) ? String(u.avatar) : "";
    var nm = u ? (u.name || u.email || "?") : "?";
    var initial = (nm.trim().charAt(0) || "?").toUpperCase();
    if (!u) {
      /* من غير حساب: أيقونة شخص بدل علامة استفهام */
      return '<div style="width:' + size + 'px;height:' + size + 'px;border-radius:50%;background:#3b5b8c;display:flex;align-items:center;justify-content:center;color:#fff;overflow:hidden;flex:0 0 auto">' +
        '<svg viewBox="0 0 24 24" width="' + Math.round(size * 0.6) + '" height="' + Math.round(size * 0.6) + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-5.6 7-5.6s7 2 7 5.6"/></svg></div>';
    }
    var cols = ["#3b5b8c", "#4a7a5f", "#8c6a3b", "#6b4a7a", "#7a4a4a", "#3b6b7a"];
    var bg = cols[(initial.charCodeAt(0) || 0) % cols.length];
    var fs = Math.round(size * 0.42);
    var inner = av
      ? '<img data-av="1" src="' + esc(av) + '" alt="" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block">' +
        '<span data-avfb="1" style="display:none;font:700 ' + fs + 'px/1 inherit">' + esc(initial) + '</span>'
      : '<span style="font:700 ' + fs + 'px/1 inherit">' + esc(initial) + '</span>';
    return '<div style="width:' + size + 'px;height:' + size + 'px;border-radius:50%;background:' + bg +
      ';display:flex;align-items:center;justify-content:center;color:#fff;overflow:hidden;flex:0 0 auto">' + inner + '</div>';
  }
  function wireAvatars(root) {
    var imgs = (root || document).querySelectorAll("img[data-av]");
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].addEventListener("error", function () {
        this.style.display = "none";
        var fb = this.parentNode.querySelector("[data-avfb]");
        if (fb) fb.style.display = "block";
      });
    }
  }
  /* مدخل الحساب بقى في تبويب «تقدمي» بدل الهيدر */
  function injectProgressAccount() {
    var el = document.getElementById("view-progress");
    if (!el || el.querySelector("[data-acccard]")) return;
    var u = authUser(), p = pointsState();
    var name = u ? (u.name || u.email || L("حسابي", "My account")) : L("حسابك", "Your account");
    var sub = u
      ? rankBadge(p.total) + flameTag(streakGet())
      : '<span style="font-size:12px">' + L("سجّل دخولك عشان تقدمك يمشي معاك على أي جهاز", "Sign in so your progress follows you across devices") + '</span>';
    var card = '<div class="card" data-acccard="1" style="display:flex;align-items:center;gap:12px;margin-bottom:14px">' +
      avatarHtml(46) +
      '<div style="flex:1;min-width:0"><div class="pr-name" style="font-size:15px">' + esc(name) + '</div>' +
      '<div class="pr-sub" style="margin-top:3px">' + sub + '</div></div>' +
      '<div class="pr-go">‹</div></div>';
    el.insertAdjacentHTML("afterbegin", card);
    var node = el.querySelector("[data-acccard]");
    if (node) node.addEventListener("click", function () { try { renderAccount(); } catch (e) {} });
    /* لغة الشرح قاعدة جنب الحساب في «تقدمي» */
    if (!el.querySelector("[data-acclang]")) {
      var langRow = '<div class="pr-track" data-acclang="1" style="margin-bottom:14px">' + U("explang", "لغة الشرح") + ": <b>" + (EX_LANG === "ar" ? "عربي" : "English") + '</b> · ' + U("change", "غيّره") + '</div>';
      if (node) node.insertAdjacentHTML("afterend", langRow); else el.insertAdjacentHTML("afterbegin", langRow);
      var ln = el.querySelector("[data-acclang]");
      if (ln) ln.addEventListener("click", function () {
        try { localStorage.setItem(EXKEY, EX_LANG === "ar" ? "en" : "ar"); } catch (e) {}
        location.reload();
      });
    }
    /* اقتراح أو شكوى + مشاركة التطبيق */
    if (!el.querySelector("[data-accmore]")) {
      var moreRow = '<div class="pr-track" data-accfb="1" style="margin-bottom:14px">✉️ ' + L("اقتراح أو شكوى", "Suggestion or complaint") + '</div>' +
        '<div class="pr-track" data-accsh="1" style="margin-bottom:14px">📤 ' + L("شارك التطبيق", "Share the app") + ' · ' + L("شارك ولك الأجر", "Share it and earn reward") + '</div>';
      var anchor = el.querySelector("[data-acclang]") || node;
      if (anchor) anchor.insertAdjacentHTML("afterend", '<div data-accmore="1">' + moreRow + '</div>');
      else el.insertAdjacentHTML("afterbegin", '<div data-accmore="1">' + moreRow + '</div>');
      var fbRow = el.querySelector("[data-accfb]");
      if (fbRow) fbRow.addEventListener("click", function () {
        try { window.open(FORM_URL, "_blank", "noopener"); } catch (e) {}
      });
      var shRow = el.querySelector("[data-accsh]");
      if (shRow) shRow.addEventListener("click", function () { shareApp(); });
    }
    wireAvatars(el);
  }
  /* نموذج الاقتراحات على حساب المستخدم — مفيش إيميل شخصي جوّه التطبيق */
  var FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScP-eFoDGuQ0FSuz5aG5pAvAGOXMTdR--IvMsDLUdQVd35PsA/viewform";
  var APP_URL = "https://abdalrahmanhamdy246-blip.github.io/english-spark/";
  function shareApp() {
    var txt = L("قولها — تطبيق إنجليزي بدروس وتمارين. شارك ولك الأجر.", "Qulha — English lessons and practice. Share it and earn reward.");
    if (navigator.share) {
      try { navigator.share({ title: "قولها — Qulha", text: txt, url: APP_URL }).catch(function () {}); return; } catch (e) {}
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(APP_URL).then(function () {
          try { toast(L("اتنسخ لينك التطبيق، ابعته لأي حد", "App link copied. Send it to anyone.")); } catch (e) {}
        }).catch(function () { try { prompt(L("لينك التطبيق", "App link"), APP_URL); } catch (e) {} });
        return;
      }
    } catch (e) {}
    try { prompt(L("لينك التطبيق", "App link"), APP_URL); } catch (e) {}
  }
  function mountAcctBtn() {
    try {
      var _rp = renderProgress;
      renderProgress = function () { _rp(); try { injectProgressAccount(); } catch (e) {} };
    } catch (e) {}
  }

  /* ---------- صوت الترحيب: جملة قصيرة أول ما يفتح التطبيق ---------- */
  /* ضيف هنا كل مقطع: { id: "g1", src: "media/greet-1.mp3" } */
  window.QULHA_GREET = window.QULHA_GREET || { items: [
    { id: "m01", src: "media/m01.mp3" },
    { id: "m02", src: "media/m02.mp3" },
    { id: "m03", src: "media/m03.mp3" },
    { id: "m04", src: "media/m04.mp3" },
    { id: "m05", src: "media/m05.mp3" },
    { id: "m06", src: "media/m06.mp3" },
    { id: "m07", src: "media/m07.mp3" }
  ] };
  var GREET = window.QULHA_GREET;
  function greetOff() { try { return localStorage.getItem("qulha.greet.off") === "1"; } catch (e) { return false; } }
  function greetSetOff(v) { try { if (v) localStorage.setItem("qulha.greet.off", "1"); else localStorage.removeItem("qulha.greet.off"); } catch (e) {} }
  function greetLast() { try { return localStorage.getItem("qulha.greet.last") || ""; } catch (e) { return ""; } }
  function greetPick() {
    var it = GREET.items || [];
    if (!it.length) return null;
    var last = greetLast(), pool = [];
    for (var i = 0; i < it.length; i++) if (it[i].id !== last) pool.push(it[i]);
    if (!pool.length) pool = it;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  var greetAudio = null, greetState = { last: null, via: null, error: null };
  window.__qulhaGreetState = function () { return greetState; };
  function greetFallback(item) {
    /* لو ملف الصوت ما وصلش (أوفلاين/مش موجود) ما نسكتش: جملة تشجيع بصوت الجهاز */
    greetState = { last: item && item.id, via: "tts-fallback", error: greetState.error };
    try { if (typeof speak === "function") speak("You can do it. One small step today is enough. Keep going!", 0.9); } catch (e) {}
  }
  function greetPlay(item) {
    if (!item) return;
    greetState = { last: item.id, via: null, error: null };
    try {
      if (greetAudio) { try { greetAudio.pause(); } catch (e) {} }
      var a = new Audio();
      greetAudio = a;
      a.preload = "auto";
      a.volume = 1;
      a.src = item.src;
      var settled = false;
      a.addEventListener("error", function () {
        if (settled) return; settled = true;
        greetState.error = "media-error"; greetFallback(item);
      });
      var pr = a.play();
      if (pr && pr.then) pr.then(function () {
        settled = true; greetState.via = "file";
        try { localStorage.setItem("qulha.greet.last", item.id); } catch (e) {}
      }).catch(function (err) {
        if (settled) return; settled = true;
        greetState.error = (err && err.name) || "play-rejected"; greetFallback(item);
      });
      else { settled = true; greetState.via = "file"; try { localStorage.setItem("qulha.greet.last", item.id); } catch (e) {} }
    } catch (e) { greetState.error = "throw"; greetFallback(item); }
  }
  function greetRemoveChip() { var c = document.getElementById("greetChip"); if (c && c.parentNode) c.parentNode.removeChild(c); }
  /* v274: الشريحة كانت بتختفي بعد 12 ثانية ومبترجعش، و✕ كان بيقفلها
     نهائيًا، فالمستخدم ما كانش بيلاقيها. دلوقتي: بتفضل موجودة (وبتصغر
     لزرار 🎧 بعد 20 ثانية)، ✕ بيخفيها للجلسة دي بس، وبترجع لما التطبيق
     يرجع للمقدمة (غلاف أندرويد ممكن ما يعيدش تحميل الصفحة)، وكل ضغطة
     بتشغّل جملة مختلفة. القفل النهائي من «حسابك» زي ما هو. */
  var greetSessionHide = false, greetPlayed = false;
  try {
    if (localStorage.getItem("qulha.greet.v274") !== "1") {
      localStorage.removeItem("qulha.greet.off");
      localStorage.setItem("qulha.greet.v274", "1");
    }
  } catch (e) {}
  function mountGreetChip() {
    greetRemoveChip();
    if (greetOff() || greetSessionHide || !(GREET.items || []).length) return;
    var chip = document.createElement("div");
    chip.id = "greetChip";
    chip.setAttribute("style", "position:fixed;inset-inline-start:12px;bottom:84px;z-index:60;display:flex;align-items:center;gap:4px;background:#1b2b47;color:#f4ecdc;border:1px solid rgba(227,182,75,.45);border-radius:999px;padding:5px 6px 5px 11px;box-shadow:0 6px 18px rgba(0,0,0,.35);font:600 12.5px/1.2 inherit");
    chip.innerHTML = '<button type="button" id="greetPlay" aria-label="' + L("جملة تشجيع", "A cheer for you") + '" style="background:none;border:0;color:inherit;font:inherit;display:flex;align-items:center;gap:5px;padding:3px 2px;cursor:pointer">🎧 <span id="greetLbl">' + L("جملة تشجيع", "A cheer for you") + '</span></button>' +
      '<button type="button" id="greetOffBtn" aria-label="' + L("اخفي جملة التشجيع دلوقتي", "Hide the cheer for now") + '" style="background:rgba(255,255,255,.1);border:0;color:inherit;border-radius:999px;width:21px;height:21px;font:600 11px/1 inherit;cursor:pointer">✕</button>';
    document.body.appendChild(chip);
    var lastPlay = 0;
    function play() {
      lastPlay = Date.now(); greetPlayed = true;
      var item = greetPick();
      if (item) greetPlay(item);
    }
    document.getElementById("greetPlay").addEventListener("click", function () {
      if (Date.now() - lastPlay > 700) play();
    });
    document.getElementById("greetOffBtn").addEventListener("click", function () {
      greetSessionHide = true;
      greetRemoveChip();
      try { toast(L("خبيناها دلوقتي، هتظهر تاني لما تفتح التطبيق. القفل النهائي من «حسابك».", "Hidden for now; it will show again next time you open the app. Turn it off for good in Your account.")); } catch (e) {}
    });
    /* المتصفح بيمنع الصوت من غير لمسة، فبنشغّله مع أول تفاعل —
       بس مش فوق ضغطة زرار تمرين/إجابة عشان ما يزاحمش صوت التمرين */
    var firstTouch = function (e) {
      if (greetPlayed) { document.removeEventListener("pointerdown", firstTouch, true); return; }
      var t = e.target;
      if (t && t.closest && t.closest("button,a,input,select,textarea,[data-opt],[data-l1-ex],[data-qi-opt],[data-qd-opt]")) return;
      document.removeEventListener("pointerdown", firstTouch, true);
      if (Date.now() - lastPlay > 700) play();
    };
    document.addEventListener("pointerdown", firstTouch, true);
    /* ما تختفيش: بتصغر لزرار 🎧 بس عشان ما تغطيش المحتوى، وبتفضل قابلة للضغط */
    setTimeout(function () {
      var lbl = document.getElementById("greetLbl");
      if (lbl) lbl.style.display = "none";
      var c = document.getElementById("greetChip");
      if (c) c.style.padding = "5px 6px";
    }, 20000);
  }
  /* غلاف أندرويد ممكن يرجّع التطبيق للمقدمة من غير إعادة تحميل:
     نرجّع الشريحة لو مش موجودة ومش مخفية في الجلسة دي */
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && !document.getElementById("greetChip")) {
      try { mountGreetChip(); } catch (e) {}
    }
  });
  window.addEventListener("pageshow", function () {
    if (!document.getElementById("greetChip")) {
      try { mountGreetChip(); } catch (e) {}
    }
  });

  /* ---------- فيديو الدرس جوه التطبيق (بيتشغّل من ملف MP4 مستضاف مع الموقع) ---------- */
  /* ضيف هنا أي درس ليه فيديو: المفتاح = id الحلقة، والقيمة = مسار الملف + العنوان */
  var LESSON_VIDEO = {
    g5: { src: "media/g5-plural.mp4", title: "الدرس ٥: المفرد والجمع", sub: "Grammar Bites · ٢٠ مقطع" },
    p7: { src: "clothes-ep7.mp4", title: "حلقة ٧: في محل الملابس", sub: "إنجليزي ينفعك في موقف · size / fitting room / exchange" },
    kAp: { src: "bonny-leo-ap.mp4", title: "حلقة ٨: عيلة ap", sub: "بوني وليو · cap, map, tap, nap" }
  };
  function vidCard(epId) {
    var v = LESSON_VIDEO[epId];
    if (!v) return "";
    return '<div class="card" data-vidcard="' + esc(epId) + '">' +
      '<div class="series-title">' + esc(v.title) + '</div>' +
      '<div class="series-sub">' + esc(v.sub) + '</div>' +
      '<video data-vid="' + esc(epId) + '" controls playsinline preload="metadata" src="' + esc(v.src) + '" ' +
        'style="width:100%;border-radius:14px;display:none;background:#000;margin-top:10px"></video>' +
      '<div data-vidnote="' + esc(epId) + '" class="series-sub" style="margin-top:10px">' +
        L("الفيديو بيتجهز دلوقتي. هيتشغّل هنا أول ما يخلص.", "The video is being prepared. It will play here when it is ready.") + '</div>' +
      '<button class="btn btn-quiz" type="button" data-vstart="' + esc(epId) + '">' + L("ابدأ التمرين", "Start the quiz") + '</button>' +
    '</div>';
  }
  function wireVideoCards(el) {
    var vids = el.querySelectorAll("[data-vid]");
    for (var i = 0; i < vids.length; i++) {
      (function (v) {
        var id = v.getAttribute("data-vid");
        var note = el.querySelector('[data-vidnote="' + id + '"]');
        v.addEventListener("loadedmetadata", function () {
          if (v.videoWidth || v.duration) {
            v.style.display = "block";
            if (note) note.style.display = "none";
          }
        });
        v.addEventListener("error", function () { v.style.display = "none"; if (note) note.style.display = ""; });
      })(vids[i]);
    }
    var bts = el.querySelectorAll("[data-vstart]");
    for (var j = 0; j < bts.length; j++) {
      bts[j].addEventListener("click", function () {
        var id = this.getAttribute("data-vstart");
        try { if (typeof startQuiz === "function") startQuiz(id); } catch (e) {}
      });
    }
  }
  /* الدرس اللي بقى ليه فيديو جوه التطبيق: نشيل منه شارة «الفيديو لسه» وزرار يوتيوب */
  try {
    var _epRowVid = epRow;
    epRow = function (ep) {
      var h = _epRowVid(ep);
      if (LESSON_VIDEO[ep.id]) {
        h = h.replace('<span class="badge soon">الفيديو لسه</span>', "");
        /* الفيديو بيلعب جوه التطبيق، بس لو ليه لينك يوتيوب لازم يفضل زرار المشاهدة */
        var _ym = (typeof YOUTUBE !== "undefined") ? YOUTUBE : {};
        if (!String(_ym[ep.id] || "").trim()) {
          h = h.replace(/<a class="btn btn-yt"[^>]*>[^<]*<\/a>/, "");
          h = h.replace(/<span class="btn btn-yt"[^>]*>[^<]*<\/span>/, "");
        }
      }
      return h;
    };
  } catch (e) {}
  try {
    var _rsv = renderSeriesView;
    renderSeriesView = function (el) {
      _rsv(el);
      try {
        var sid = (typeof seriesView !== "undefined") ? seriesView : null;
        var eps = [];
        if (sid && typeof SERIES !== "undefined") {
          for (var i = 0; i < SERIES.length; i++) {
            if (SERIES[i].id !== sid) continue;
            for (var k = 0; k < SERIES[i].episodes.length; k++) {
              if (LESSON_VIDEO[SERIES[i].episodes[k].id]) eps.push(SERIES[i].episodes[k].id);
            }
          }
        }
        if (!eps.length) return;
        var cards = el.querySelectorAll(".card");
        var lastCard = cards.length ? cards[cards.length - 1] : null;
        var html = "";
        for (var n = 0; n < eps.length; n++) html += vidCard(eps[n]);
        /* الفيديو بيتحط تحت قايمة الحلقات: أول حاجة المستخدم يشوفها هي القايمة */
        if (lastCard) lastCard.insertAdjacentHTML("afterend", html);
        else el.insertAdjacentHTML("beforeend", html);
        /* الدرس اللي بقى ليه فيديو جوه التطبيق مش محتاج زرار «شاهد هنا» بتاع يوتيوب */
        for (var q = 0; q < eps.length; q++) {
          var _ym2 = (typeof YOUTUBE !== "undefined") ? YOUTUBE : {};
          if (String(_ym2[eps[q]] || "").trim()) continue; /* ليه لينك يوتيوب: سيب زرار المشاهدة */
          var yb = el.querySelector('[data-prplay="' + eps[q] + '"]');
          if (yb) yb.parentNode.removeChild(yb);
        }
        wireVideoCards(el);
      } catch (e) {}
    };
  } catch (e) {}

  var _showTab = showTab;
  showTab = function (name) {
    if (name !== "practice") { _showTab(name); return; }
    try { if (typeof setViewMeta === "function") setViewMeta("practice"); } catch (e) {}
    var vs = document.querySelectorAll(".view");
    for (var i = 0; i < vs.length; i++) vs[i].classList.add("hidden");
    view.classList.remove("hidden");
    var ts = document.querySelectorAll(".tab");
    for (var j = 0; j < ts.length; j++) ts[j].classList.toggle("active", ts[j].getAttribute("data-tab") === "practice");
    renderHub();
    try { refreshHeader(); } catch (e) {}
    window.scrollTo(0, 0);
  };
  tabBtn.addEventListener("click", function () { showTab("practice"); });

  function mix(txt) {
    if (!txt) return "";
    var s2 = String(txt), out = "", last = 0, m;
    var re = /[A-Za-z][A-Za-z0-9'’.,!?…:;\-\u2013\u2014 ]*[A-Za-z0-9.!?…]|[A-Za-z]/g;
    while ((m = re.exec(s2))) {
      out += esc(s2.slice(last, m.index));
      out += '<span dir="ltr" style="unicode-bidi:isolate">' + esc(m[0]) + '</span>';
      last = m.index + m[0].length;
    }
    out += esc(s2.slice(last));
    return out;
  }
  function card(icon, name, sub, meta, action) {
    return '<div class="pr-card" data-pr="' + action + '"><div class="pr-row"><div class="pr-ic">' + icon + '</div>' +
      '<div style="flex:1;min-width:0"><div class="pr-name">' + esc(name) + '</div><div class="pr-sub">' + esc(sub) + '</div>' +
      (meta ? '<div class="pr-sub">' + esc(meta) + '</div>' : "") + '</div><div class="pr-go">‹</div></div></div>';
  }
  function top(title) {
    return '<div class="pr-top"><button class="pr-back" type="button" data-pr="hub">‹ ' + L("رجوع", "Back") + '</button>' +
      '<div class="pr-h">' + esc(title) + '</div></div>';
  }
  function renderHub() {
    var dq = qstate(), qdone = 0;
    for (var qi = 0; qi < QUESTS.length; qi++) if (qDone(QUESTS[qi].id)) qdone++;
    var tr = trackNow(), fz = freeze();
    var cards = {
      rp: card("💬", U("c_rp", "مواقف محادثة"), U("s_rp", "تسمع الطرف التاني وتختار ردك الصح"), L("خلصت ", "Done ") + frac(doneCount("rp"), RP.length), "rp"),
      surv: card("🆘", U("c_surv", "جمل النجاة"), U("s_surv", "جمل قصيرة تنقذك في أي موقف"), SURV.length + L(" مجموعات", " groups"), "surv"),
      sb: card("🧩", U("c_sb", "رتب الجملة"), U("s_sb", "كلمات مبعثرة… رتبها جملة صح"), L("خلصت ", "Done ") + frac(doneCount("sb"), SB.length), "sb"),
      mist: card("🎯", U("c_mist", "أخطاء شائعة"), U("s_mist", "أخطاء بيقع فيها المتكلم العربي وإزاي تتجنبها"), MIST.length + L(" خطأ", " mistakes"), "mist")
    };
    var order = tr ? tr.order : ["rp", "surv", "sb", "mist", "cards"];
    view.innerHTML =
      '<h2 class="section-title">' + U("hubTitle", "تحدي المحادثة") + '</h2>' +
      '<div class="pr-sub" style="margin-bottom:12px">' + U("hubSub", "مواقف حقيقية، جمل تنفعك في وقتها، وإصلاح أخطاء شائعة.") + '</div>' +
      '<div class="pr-card pr-quest" data-pr="quests"><div class="pr-row"><div class="pr-ic">🎯</div>' +
        '<div style="flex:1;min-width:0"><div class="pr-name">' + U("questsTitle", "مهام النهاردة") + ' · ' + frac(qdone, QUESTS.length) + '</div>' +
        '<div class="pr-sub">' + (qdone === QUESTS.length ? U("questsDone", "خلصت مهام النهاردة، والستريك محفوظ.") : U("questsSub", "٣ مهام صغيرة في دقيقتين.")) + '</div>' +
        '<div class="pr-sub">🧊 ' + U("freeze", "تجميد الستريك") + ": " + fz.n + " " + U("freezeShort", "متاح") + '</div></div>' +
        '<div class="pr-go">‹</div></div></div>' +
      '<div class="qgroup">' + L("الكلام والنطق", "Speaking & pronunciation") + "</div>" +
      card("🎧", L("اسمع وكرر", "Listen and repeat"), L("مقاطع صوت حقيقية: اسمع، كرر، سجّل وقارن", "Real audio: listen, repeat, record and compare"), (SHADOW ? frac(shadowDone() + ((SIT || []).filter(function (x) { return sDone(x.id); }).length), SHADOW.length + (SIT || []).length) : "…"), "shadow") +
      card("🗣️", L("اللهجات", "Accents"), L("نفس الجملة بأصوات من أمريكا وبريطانيا وأستراليا", "The same sentence in American, British and Australian voices"), (ACC ? L("سمعت ", "Heard ") + frac(accHeardCount(), ACC.clips.length) : "…"), "accents") +
      '<div class="qgroup">' + L("ألعاب وتدريب", "Games & practice") + "</div>" +
      card("🃏", L("كروت الكلمات", "Word flashcards"), L("كارت بكارت: شوف الكلمة، اقلبها، وقول عرفتها ولا لسه", "Card by card: see it, flip it, say whether you knew it"), L("كلمات مستحقة للمراجعة النهاردة ", "Words due for review today ") + dueCount() + ' · ' + L("خلصت ", "Done ") + frac(knownCards(), deckSize()), "cards") +
      card("📖", L("قصص بمستويات", "Stories by level"), L("قصة على مستواك، كلمات مشروحة، وأسئلة فهم", "A story at your level, glossed words, comprehension questions"), (STORY ? frac(storyDone(), STORY.stories.length) : "…"), "stories") +
      '<div class="qgroup">' + L("اجتماعي", "Social") + "</div>" +
      '<div class="pr-track" data-pr="board">🏆 ' + L("المتصدرين", "Leaderboard") + ': <b>' + (nickGet() ? esc(nickGet()) : L("اختار اسمك", "Pick your name")) + '</b> · ' + L("شوف ترتيبك", "See your rank") + '</div>' +
      '<div class="pr-track" data-pr="track">' + U("track", "مسارك") + ": " + '<b>' + (tr ? tr.icon + " " + esc(tr.ar) : U("pickTrack", "اختار مسارك")) + '</b> · ' + U("change", "غيّره") + '</div>' +
      order.map(function (k) { return cards[k]; }).join("");
  }

  function renderSurv() {
    view.innerHTML = top("جمل النجاة") +
      SURV.map(function (g) {
        return '<div class="pr-card"><div class="pr-name">' + g.icon + " " + esc(g.name) + '</div>' +
          g.items.map(function (it) {
            return '<div class="pr-line" style="margin:10px 0 0"><div class="pr-en" dir="ltr">' + esc(it[0]) + '</div>' +
              '<div class="pr-ar">' + mix(it[1]) + '</div>' +
              '<div class="pr-btns" style="margin-top:8px">' +
              '<button class="pr-back" type="button" data-pr="say:' + esc(it[0]) + '">🔊 ' + L("اسمع", "Listen") + '</button>' +
              '<button class="pr-back" type="button" data-pr="say0:' + esc(it[0]) + '">🐢 ' + L("بالراحة", "Slowly") + '</button>' +
              '</div></div>';
          }).join("") + '</div>';
      }).join("");
  }

  function renderMist() {
    view.innerHTML = top("أخطاء شائعة") +
      '<div class="pr-sub" style="margin-bottom:12px">' + L("الشمال غلط، واليمين الصح — والسبب تحت كل واحدة.", "Left is wrong, right is correct, with the reason.") + '</div>' +
      MIST.map(function (m) {
        return '<div class="pr-mist"><div class="pr-wrong" dir="ltr">' + esc(m[0]) + '</div>' +
          '<div class="pr-right" dir="ltr">' + esc(m[1]) + '</div>' +
          '<div class="pr-why2">' + mix(m[2]) + '</div>' +
          '<div class="pr-btns" style="margin-top:8px"><button class="pr-back" type="button" data-pr="say:' + esc(m[1]) + '">🔊 ' + L("اسمع الصح", "Hear the correct one") + '</button></div></div>';
      }).join("");
  }

  var rpCur = null;
  function openRP(id) {
    var sc = RP.filter(function (x) { return x.id === id; })[0];
    if (!sc) return;
    rpCur = { sc: sc, i: 0, right: 0, picked: -1, order: sc.turns.map(function (t) { return rndShuffle(t.opts.map(function (o, k) { return k; })); }) };
    renderRP();
    window.scrollTo(0, 0);
  }
  function rndShuffle(arr) { var b = arr.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
  function rpOpt(ti, pos) { return rpCur.sc.turns[ti].opts[rpCur.order[ti][pos]]; }
  function renderRP() {
    var sc = rpCur.sc, i = rpCur.i;
    if (i >= sc.turns.length) { renderRPEnd(); return; }
    var t = sc.turns[i];
    var ord = rpCur.order[i];
    var opts = ord.map(function (oi, k) {
      var o = t.opts[oi];
      var cls = "pr-opt";
      if (rpCur.picked >= 0) { if (o.ok) cls += " ok"; else if (k === rpCur.picked) cls += " no"; }
      return '<button type="button" class="' + cls + '" data-pr="opt:' + k + '">' +
        '<span class="t" dir="auto">' + esc(o.t) + '</span>' +
        (rpCur.picked >= 0 && o.ar ? '<span class="a">' + esc(o.ar) + '</span>' : '') + '</button>';
    }).join("");
    var after = "";
    if (rpCur.picked >= 0) {
      var o = rpOpt(i, rpCur.picked);
      after = '<div class="pr-why">' + (o.ok ? "✅ " : "❌ ") + mix(o.why) + '</div>' +
        '<button class="btn btn-gold btn-block" type="button" data-pr="next">' + L("كمّل", "Continue") + '</button>';
    }
    view.innerHTML = top(sc.name) +
      '<div class="pr-card">' +
        '<div class="pr-sub" style="margin-bottom:8px">' + frac(i + 1, sc.turns.length) + '</div>' +
        '<div class="pr-line"><div class="pr-en" dir="ltr">' + esc(t.a) + '</div><div class="pr-ar">' + mix(t.aa) + '</div>' +
          '<div class="pr-btns" style="margin-top:8px">' +
          '<button class="pr-back" type="button" data-pr="say:' + esc(t.a) + '">🔊 ' + L("اسمع", "Listen") + '</button>' +
          '<button class="pr-back" type="button" data-pr="say0:' + esc(t.a) + '">🐢 ' + L("بالراحة", "Slowly") + '</button></div></div>' +
        '<div class="pr-big">' + L("ترد إزاي؟", "What do you say?") + '</div>' + opts + after +
      '</div>';
  }
  function renderRPEnd() {
    var sc = rpCur.sc, n = sc.turns.length, r = rpCur.right;
    st.rp = st.rp || {};
    var prev = st.rp[sc.id] || 0;
    st.rp[sc.id] = Math.max(prev, r);
    save();
    var pct = Math.round(r / n * 100);
    view.innerHTML = top(sc.name) +
      '<div class="pr-card" style="text-align:center">' +
        '<div style="font-size:34px;font-weight:700;color:var(--navy3)">' + frac(r, n) + '</div>' +
        '<div class="pr-sub" style="margin:6px 0 12px">' + pct + L("% ردود مظبوطة", "% correct replies") + '</div>' +
        '<div class="pr-why">' + esc(pct >= 75 ? L("تمام، تقدر تدخل الموقف ده بثقة.", "Good — you can handle this scene.") : L("راجع المواقف تاني، الجمل هتثبت مع التكرار.", "Run it again — the lines stick with repetition.")) + '</div>' +
        '<div class="pr-btns" style="flex-direction:column"><button class="btn btn-gold btn-block" type="button" data-pr="rp:' + sc.id + '">' + L("جرّب تاني", "Try again") + '</button>' +
        '<button class="btn btn-quiz btn-block" type="button" data-pr="rp">' + L("باقي المواقف", "All scenes") + '</button></div>' +
      '</div>';
  }
  function renderRPList() {
    view.innerHTML = top("مواقف محادثة") +
      RP.map(function (s) {
        var best = (st.rp && st.rp[s.id]) ? L("أفضل نتيجة ", "Best ") + frac(st.rp[s.id], s.turns.length) : L("لسه ما جربتهاش", "Not tried yet");
        return card(s.icon, s.name, s.sub, best, "rp:" + s.id);
      }).join("");
  }

  var sbCur = null;
  function seedShuffle(arr, seed) {
    var a = arr.slice(), s = seed * 7919 + 104729;
    for (var i = a.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      var j = s % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    var same = a.length > 1;
    for (var q = 0; q < a.length; q++) { if (a[q] !== arr[q]) { same = false; break; } }
    if (same) { a.push(a.shift()); }
    return a;
  }
  function sbWords(i) { return SB[i].en.replace(/[.,!?']/g, "").split(" "); }
  function openSB() {
    var idx = 0;
    for (var i = 0; i < SB.length; i++) { if (!(st.sb && st.sb[i])) { idx = i; break; } }
    sbCur = { i: idx, pick: [], ok: false };
    renderSB();
    window.scrollTo(0, 0);
  }
  function renderSB() {
    var it = SB[sbCur.i];
    var words = sbWords(sbCur.i);
    var bank = seedShuffle(words.map(function (w, k) { return { w: w, k: k }; }), sbCur.i + 3);
    var pool = bank.filter(function (b) { return sbCur.pick.indexOf(b.k) < 0; });
    var picked = sbCur.pick.map(function (k) { return '<button class="pr-chip" dir="auto" type="button" data-pr="unpick:' + k + '">' + esc(words[k]) + '</button>'; }).join("");
    var rest = pool.map(function (b) { return '<button class="pr-chip" dir="auto" type="button" data-pr="pick:' + b.k + '">' + esc(b.w) + '</button>'; }).join("");
    var target = words.join(" ");
    var built = sbCur.pick.map(function (k) { return words[k]; }).join(" ");
    var fb = "";
    if (sbCur.ok) {
      st.sb = st.sb || {}; st.sb[sbCur.i] = 1; save();
      fb = '<div class="pr-why">✅ ' + mix(it.en) + '</div>' +
        '<div class="pr-btns"><button class="btn btn-gold btn-block" type="button" data-pr="sbnext">' + L("الجملة اللي بعدها", "Next sentence") + '</button></div>';
    }
    view.innerHTML = top("رتب الجملة") +
      '<div class="pr-card">' +
        '<div class="pr-sub" style="margin-bottom:8px">' + frac(sbCur.i + 1, SB.length) + '</div>' +
        '<div class="pr-big">' + esc(it.ar) + '</div>' +
        '<div class="pr-slot">' + (picked || '<span class="pr-sub">' + L("دوس على الكلمات بالترتيب", "Tap the words in order") + '</span>') + '</div>' +
        '<div class="pr-btns" style="margin-bottom:12px">' + rest + '</div>' +
        (sbCur.ok ? fb : '<div class="pr-btns"><button class="btn btn-gold btn-block" type="button" data-pr="sbcheck">' + L("تحقق", "Check") + '</button>' +
          '<button class="pr-back" type="button" data-pr="sbclear">' + L("امسح", "Clear") + '</button></div>') +
        (sbCur.msg ? '<div class="pr-why" style="margin-top:10px">' + mix(sbCur.msg) + '</div>' : "") +
      '</div>';
  }
  function sbCheck() {
    var words = sbWords(sbCur.i);
    var built = sbCur.pick.map(function (k) { return words[k]; }).join(" ");
    if (built === words.join(" ")) { sbCur.ok = true; sbCur.msg = ""; qAdd("q2", 1); qReward(); }
    else { sbCur.msg = L("لسه مش مظبوطة — بص على أول كلمة وترتيب الفعل.", "Not yet — check the first word and the verb order."); }
    renderSB();
  }

  /* ---------- التفاعل ---------- */
  /* ---------- قصص بمستويات ---------- */
  function storyState() { if (!st.story || typeof st.story !== "object") st.story = {}; return st.story; }
  function storyDone() {
    var s = storyState(), n = 0, list = (STORY && STORY.stories) || [];
    for (var i = 0; i < list.length; i++) if (s[list[i].id]) n++;
    return n;
  }
  function storyMark(id) { var s = storyState(); s[id] = 1; save(); }
  function storyById(id) {
    var list = (STORY && STORY.stories) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function markGl(txt, gloss) {
    var terms = gloss.map(function (g, i) { return { t: g.en, i: i, ar: g.ar, ex: g.ex || "" }; });
    terms.sort(function (a, b) { return b.t.length - a.t.length; });
    var parts = terms.map(function (x) { return x.t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
    var re = new RegExp("(" + parts.join("|") + ")", "gi");
    return esc(txt).replace(re, function (m) {
      for (var k = 0; k < terms.length; k++) {
        if (terms[k].t.toLowerCase() === m.toLowerCase()) {
          var out = '<span data-st="gl:' + terms[k].i + '" style="border-bottom:1px dashed currentColor;cursor:pointer">' + m + '</span>';
          if (STCUR.open[terms[k].i]) out += (EX_LANG === "en"
            ? ' <span dir="ltr" style="color:#8fb3d9;font-size:13px">(' + esc(terms[k].ex || "") + ')</span>'
            : ' <span dir="rtl" style="color:#8fb3d9;font-size:13px">(' + esc(terms[k].ar) + ')</span>');
          return out;
        }
      }
      return m;
    });
  }
  function renderStoryLevels() {
    var s = storyState(), list = (STORY && STORY.stories) || [], i;
    var html = top(L("قصص بمستويات", "Stories")) +
      '<div class="pr-sub" style="margin-bottom:12px">' + L("اختار مستواك، اقرا القصة، دوس على أي كلمة مسطّرة تشوف معناها، وبعدين جاوب الأسئلة.", "Pick your level, read, tap an underlined word for its meaning, then answer the questions.") + '</div>' +
      '<div class="pr-sub" style="margin-bottom:12px">' + L("خلصت ", "Done ") + frac(storyDone(), list.length) + '</div>';
    var lvls = (STORY && STORY.levels) || [];
    for (i = 0; i < lvls.length; i++) {
      var lv = lvls[i], mine = list.filter(function (x) { return x.level === lv.id; }), d = 0;
      for (var j = 0; j < mine.length; j++) if (s[mine[j].id]) d++;
      html += '<div class="pr-card" data-pr="stl:' + lv.id + '"><div class="pr-row"><div class="pr-ic">📖</div>' +
        '<div style="flex:1;min-width:0"><div class="pr-name">' + esc(lv.name_ar) + ' · ' + esc(lv.name_en) + '</div>' +
        '<div class="pr-sub">' + esc(EX_LANG === "en" ? lv.desc_en : (lv.desc_ar || lv.desc_en)) + '</div>' +
        '<div class="pr-sub">' + frac(d, mine.length) + '</div></div><div class="pr-go">‹</div></div></div>';
    }
    view.innerHTML = html;
  }
  function renderStoryList(level) {
    var s = storyState(), list = ((STORY && STORY.stories) || []).filter(function (x) { return x.level === +level; });
    var html = top(L("المستوى ", "Level ") + level);
    for (var i = 0; i < list.length; i++) {
      html += '<div class="pr-card" data-pr="story:' + list[i].id + '"><div class="pr-row"><div class="pr-ic">' + (s[list[i].id] ? "✅" : "📖") + '</div>' +
        '<div style="flex:1;min-width:0"><div class="pr-name">' + esc(list[i].title_ar) + '</div>' +
        '<div class="pr-sub" dir="ltr" style="text-align:left">' + esc(list[i].title_en) + '</div>' +
        '<div class="pr-sub">' + list[i].minutes + L(" دقيقة قراية", " min read") + ' · ' + list[i].questions.length + L(" أسئلة", " questions") + '</div></div><div class="pr-go">‹</div></div></div>';
    }
    view.innerHTML = html;
  }
  function renderStory(id) {
    var story = storyById(id);
    if (!story) return;
    STCUR.id = id;
    var html = top(story.title_ar) +
      '<div class="pr-sub" style="margin-bottom:10px">' + esc(story.title_en) + ' · ' + story.minutes + L(" دقيقة", " min") + '</div>';
    for (var i = 0; i < story.body.length; i++) {
      html += '<div class="pr-card"><div class="pr-en" dir="ltr" style="font-weight:400;line-height:1.65">' + markGl(story.body[i], story.glossary) + '</div></div>';
    }
    html += '<div class="pr-name" style="margin:18px 0 6px">' + L("كلمات مشروحة", "Glossary") + '</div><div class="pr-card">' +
      story.glossary.map(function (g) {
        return '<div class="pr-sub" style="margin:5px 0"><b dir="ltr">' + esc(g.en) + '</b> — ' + (EX_LANG === "en" ? esc(g.ex || "") : esc(g.ar)) + '</div>';
      }).join("") + '</div>';
    var qs = story.questions;
    if (STCUR.qi < qs.length) {
      var q = qs[STCUR.qi];
      html += '<div class="pr-name" style="margin:20px 0 6px">' + L("سؤال ", "Question ") + frac(STCUR.qi + 1, qs.length) + '</div>' +
        '<div class="pr-card"><div class="pr-en" dir="ltr" style="font-size:16px;font-weight:500">' + esc(q.q_en) + '</div>' +
        '<div class="pr-btns" style="flex-direction:column;margin-top:10px">' +
        q.options.map(function (o, k) {
          var style = "";
          if (STCUR.picked >= 0) {
            if (k === q.answer) style = ' style="border-color:#3ecf8e;color:#3ecf8e"';
            else if (k === STCUR.picked) style = ' style="border-color:#e06c6c;color:#e06c6c"';
          }
          return '<button class="pr-back" type="button" data-st="opt:' + k + '"' + style + '>' + esc(o) + '</button>';
        }).join("") + '</div>' +
        (STCUR.picked >= 0
          ? '<div class="pr-sub" style="margin-top:10px">' + (STCUR.picked === q.answer ? L("صح، تمام.", "Correct.") : L("الصح: ", "The answer is ") + esc(q.options[q.answer])) + '</div>' +
            '<button class="btn btn-gold btn-block" type="button" data-st="next" style="margin-top:8px">' + L("كمّل", "Continue") + '</button>'
          : "") +
        '</div>';
    } else {
      storyMark(id);
      html += '<div class="pr-card"><div class="pr-done">' + L("خلصت القصة والأسئلة، تمام.", "Story and questions done.") + '</div>' +
        (EX_LANG === "en" ? '' : '<div class="pr-sub" style="margin-top:8px">' + esc(story.moral_ar) + '</div>') +
        '<div class="pr-btns" style="margin-top:12px"><button class="pr-back" type="button" data-st="again">' + L("جاوب تاني", "Try the questions again") + '</button>' +
        '<button class="btn btn-quiz btn-block" type="button" data-pr="stories">' + L("قصص تانية", "More stories") + '</button></div></div>';
    }
    view.innerHTML = html;
  }

  view.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-pr]") : null;
    if (!el) return;
    var a = el.getAttribute("data-pr");
    if (a.indexOf("say:") === 0) { speak(a.slice(4), 0.95); qAdd("q3", 1); qReward(); return; }
    if (a.indexOf("say0:") === 0) { speak(a.slice(5), 0.6); return; }
    if (a === "hub") { renderHub(); window.scrollTo(0, 0); return; }
    if (a === "rp") { renderRPList(); window.scrollTo(0, 0); return; }
    if (a.indexOf("rp:") === 0) { openRP(a.slice(3)); return; }
    if (a === "surv") { renderSurv(); window.scrollTo(0, 0); return; }
    if (a === "mist") { renderMist(); window.scrollTo(0, 0); return; }
    if (a === "sb") { openSB(); return; }
    if (a === "next") {
      if (rpCur.picked >= 0 && rpOpt(rpCur.i, rpCur.picked).ok) rpCur.right++;
      rpCur.i++; rpCur.picked = -1; renderRP(); window.scrollTo(0, 0); return;
    }
    if (a.indexOf("opt:") === 0) {
      if (rpCur.picked >= 0) return;
      rpCur.picked = parseInt(a.slice(4), 10);
      qAdd("q1", 1); qReward();
      try { window.__qulhaSfx && window.__qulhaSfx(rpOpt(rpCur.i, rpCur.picked).ok ? "ok" : "bad"); } catch (err) {}
      renderRP(); return;
    }
    if (a === "sbcheck") { sbCheck(); return; }
    if (a === "sbclear") { sbCur.pick = []; sbCur.msg = ""; renderSB(); return; }
    if (a === "sbnext") {
      var nxt = sbCur.i + 1;
      if (nxt >= SB.length) { view.innerHTML = top("رتب الجملة") + '<div class="pr-card"><div class="pr-done">' + L("خلصت كل الجمل، تمام.", "All sentences done.") + '</div><div class="pr-btns" style="margin-top:12px"><button class="btn btn-gold btn-block" type="button" data-pr="sb">' + L("ابدأ من الأول", "Start again") + '</button></div></div>'; return; }
      sbCur = { i: nxt, pick: [], ok: false }; renderSB(); window.scrollTo(0, 0); return;
    }
    if (a.indexOf("pick:") === 0) { sbCur.pick.push(parseInt(a.slice(5), 10)); sbCur.msg = ""; renderSB(); return; }
    if (a.indexOf("unpick:") === 0) {
      var k = parseInt(a.slice(7), 10), at = sbCur.pick.indexOf(k);
      if (at >= 0) sbCur.pick.splice(at, 1);
      sbCur.msg = ""; renderSB(); return;
    }
  });
  /* ---------- مشغل يوتيوب جوه التطبيق (فيديوهات القناة بس) ---------- */
  function ytId(url) {
    var m = String(url || "").match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{6,})/);
    return m ? m[1] : "";
  }
  var pl = document.createElement("div");
  pl.id = "prPlayer";
  pl.className = "hidden";
  pl.style.cssText = "position:fixed;inset:0;z-index:80;background:rgba(6,14,24,.94);display:flex;align-items:center;justify-content:center;padding:12px";
  document.body.appendChild(pl);
  function closePlayer() { pl.classList.add("hidden"); pl.innerHTML = ""; }
  function openPlayer(url, title) {
    var id = ytId(url);
    if (!id) return;
    pl.classList.remove("hidden");
    pl.innerHTML = '<div style="width:100%;max-width:720px">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;color:#fff">' +
      '<div style="font-size:13.5px;font-weight:700;line-height:1.4">' + esc(title || "") + '</div>' +
      '<button type="button" class="pr-back" data-prpl="x" style="flex:0 0 auto">✕</button></div>' +
      '<div style="position:relative;padding-top:56.25%;background:#000;border-radius:14px;overflow:hidden">' +
      '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?playsinline=1&rel=0&modestbranding=1" ' +
      'style="position:absolute;inset:0;width:100%;height:100%;border:0" ' +
      'allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>' +
      '<div style="margin-top:10px;text-align:center"><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" ' +
      'style="color:#f6d98a;font-size:13px">' + L("افتح على يوتيوب", "Open on YouTube") + '</a></div></div>';
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-prpl]") : null;
    if (t) { closePlayer(); return; }
    var b = e.target.closest ? e.target.closest("[data-prplay]") : null;
    if (!b) return;
    var id = b.getAttribute("data-prplay");
    var YM = (typeof YOUTUBE !== "undefined") ? YOUTUBE : {};
    var url = (YM[id] || "").trim();
    var ep = (typeof epById === "function") ? epById(id) : null;
    openPlayer(url, ep ? ep.title : "");
  });
  if (typeof epRow === "function") {
    var _epRowPlay = epRow;
    epRow = function (ep) {
      var html = _epRowPlay(ep);
      var YM2 = (typeof YOUTUBE !== "undefined") ? YOUTUBE : {};
      var url = (YM2[ep.id] || "").trim();
      if (!url) return html;
      return html.replace('<div class="ep-actions">',
        '<div class="ep-actions"><button class="btn btn-yt" type="button" data-prplay="' + ep.id + '">' + L("شاهد هنا", "Play here") + '</button>');
    };
  }


  /* ============================================================
     مهام النهاردة + تجميد الستريك + المسار حسب الهدف
     ============================================================ */
  var TKEY = "qulha.track", FKEY = "qulha.freeze";
  var TRACKS = [
    { id: "travel", icon: "✈️", ar: "مسافر قريب", en: "Travelling soon", sub: "جمل المطار والمطعم والفندق الأول", ensub: "Airport, restaurant and hotel phrases first", goal: { type: "minutes", value: 10 }, order: ["surv", "rp", "sb", "mist"] },
    { id: "work", icon: "💼", ar: "شغل ومقابلات", en: "Work & interviews", sub: "مواقف المقابلة والأخطاء اللي بتضيّع الفرصة", ensub: "Interview scenes and costly mistakes", goal: { type: "minutes", value: 15 }, order: ["rp", "mist", "sb", "surv"] },
    { id: "daily", icon: "💬", ar: "محادثة يومية", en: "Everyday conversation", sub: "مواقف يومية وجمل تستخدمها على طول", ensub: "Daily scenes and ready-to-use phrases", goal: { type: "minutes", value: 10 }, order: ["rp", "surv", "sb", "mist"] },
    { id: "start", icon: "🧸", ar: "تأسيس من الصفر", en: "Starting from zero", sub: "ترتيب الجمل والأخطاء الشائعة قبل المواقف", ensub: "Sentence order and common mistakes first", goal: { type: "episodes", value: 1 }, order: ["sb", "mist", "surv", "rp"] }
  ];
  var QUESTS = [
    { id: "q1", icon: "💬", ar: "جاوب ٣ أسئلة في أي موقف", en: "Answer 3 questions in a scene", need: 3 },
    { id: "q2", icon: "🧩", ar: "رتّب جملتين", en: "Build 2 sentences", need: 2 },
    { id: "q3", icon: "🔊", ar: "اسمع ٥ جمل", en: "Listen to 5 phrases", need: 5 }
  ];

  function readJSON(k, dflt) {
    try { var v = JSON.parse(localStorage.getItem(k) || "null"); return (v && typeof v === "object") ? v : dflt; }
    catch (e) { return dflt; }
  }
  function writeJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function trackNow() {
    var t = readJSON(TKEY, null);
    if (!t || !t.id) return null;
    for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].id === t.id) return TRACKS[i];
    return null;
  }
  function setTrack(id) {
    var t = null;
    for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].id === id) t = TRACKS[i];
    if (!t) return;
    writeJSON(TKEY, { id: t.id, at: todayKey() });
    try {
      if (typeof store !== "undefined" && store) {
        store.goal = { type: t.goal.type, value: t.goal.value };
        writeStore();
        refreshHeader();
      }
    } catch (e) {}
    renderHub();
  }

  function freeze() {
    var f = readJSON(FKEY, { n: 0, used: [], earned: 0 });
    if (!Array.isArray(f.used)) f.used = [];
    f.n = Math.max(0, +f.n || 0);
    f.earned = +f.earned || 0;
    return f;
  }
  function freezeTick() {
    var f = freeze(), changed = false;
    try {
      if (typeof store !== "undefined" && store && store.streak) {
        var s = store.streak;
        if (s.last) {
          var gap = dayOrdinal() - keyOrdinal(s.last);
          if (gap === 2 && f.n > 0) {
            var y = new Date();
            y.setDate(y.getDate() - 1);
            s.last = dayKeyOf(y);
            f.n = f.n - 1;
            f.used.push(todayKey());
            changed = true;
            writeStore();
          }
        }
        var cur = +s.cur || 0, earn = Math.floor(cur / 7);
        if (earn > f.earned) { f.n = Math.min(2, f.n + (earn - f.earned)); f.earned = earn; changed = true; }
      }
    } catch (e) {}
    if (changed) writeJSON(FKEY, f);
  }

  function qstate() {
    var d = (st.quests && typeof st.quests === "object") ? st.quests : {};
    var k = todayKey();
    if (d.date !== k) { d = { date: k, c: {} }; st.quests = d; save(); }
    if (!d.c || typeof d.c !== "object") d.c = {};
    return d;
  }
  function qAdd(id, n) {
    var d = qstate();
    d.c[id] = Math.min(99, (+d.c[id] || 0) + n);
    save();
    return d;
  }
  function qDone(id) {
    var d = qstate(), q = null;
    for (var i = 0; i < QUESTS.length; i++) if (QUESTS[i].id === id) q = QUESTS[i];
    return q ? (+d.c[id] || 0) >= q.need : false;
  }
  function qAll() {
    for (var i = 0; i < QUESTS.length; i++) if (!qDone(QUESTS[i].id)) return false;
    return true;
  }
  function shadowDone() { var s = shadowState(), n = 0, k; for (k in s) if (s[k]) n++; return n; }
  function qReward() {
    if (!qAll()) return;
    var d = qstate();
    if (d.rewarded === d.date) return;
    d.rewarded = d.date;
    save();
    try { markActive(); } catch (e) {}
  }

  function renderQuests() {
    var d = qstate(), f = freeze();
    view.innerHTML = top("مهام النهاردة") +
      '<div class="pr-sub" style="margin-bottom:12px">' + L("خلّص التلاتة، وستريك النهاردة يتحفظ لوحده.", "Finish all three and today counts for your streak.") + '</div>' +
      QUESTS.map(function (q) {
        var n = Math.min(+d.c[q.id] || 0, q.need), ok = n >= q.need;
        return '<div class="pr-card"><div class="pr-row"><div class="pr-ic">' + q.icon + '</div>' +
          '<div style="flex:1;min-width:0"><div class="pr-name">' + esc(q.ar) + '</div>' +
          '<div class="pr-sub">' + frac(n, q.need) + '</div>' +
          '<div class="pr-bar"><i style="width:' + Math.round(100 * n / q.need) + '%"></i></div></div>' +
          (ok ? '<div class="pr-ok">✅</div>' : '') + '</div></div>';
      }).join("") +
      '<div class="pr-card"><div class="pr-name">🧊 ' + L("تجميد الستريك", "Streak freeze") + '</div>' +
      '<div class="pr-sub">' + L("عندك ", "You have ") + f.n + L(" تجميد. لو فوّت يوم، واحد منهم بيغطيه والستريك بيكمل. بتكسب واحد كل ٧ أيام متصلة، وبحد أقصى ٢.", " freeze(s). If you miss a day, one covers it and the streak keeps going. You earn one every 7 straight days, up to 2.") + '</div>' +
      '<button class="btn btn-gold btn-block" type="button" data-pr="hub" style="margin-top:10px">' + L("تمام", "Got it") + '</button></div>';
  }

  var trackOvl = null;
  function closeTrackPicker() {
    if (trackOvl && trackOvl.parentNode) trackOvl.parentNode.removeChild(trackOvl);
    trackOvl = null;
  }
  function showTrackPicker() {
    closeTrackPicker();
    trackOvl = document.createElement("div");
    trackOvl.className = "pr-ovl";
    trackOvl.innerHTML = '<div class="pr-ovl-card">' +
      '<div class="pr-ovl-h">' + L("هدفك من الإنجليزي إيه؟", "What do you want English for?") + '</div>' +
      '<div class="pr-sub" style="margin-bottom:10px">' + L("هنرتب المسار على حسب هدفك، وتقدر تغيّره في أي وقت.", "Your track follows your goal, and you can change it anytime.") + '</div>' +
      TRACKS.map(function (t) {
        return '<button class="pr-ovl-opt" type="button" data-prtrack="' + t.id + '"><span class="pr-ovl-ic">' + t.icon + '</span>' +
          '<span><b>' + esc(L(t.ar, t.en || t.ar)) + '</b><small>' + esc(L(t.sub, t.ensub || t.sub)) + '</small></span></button>';
      }).join("") +
      '<button class="qguest" type="button" data-prtrack-skip="1">' + L("هختار بعدين — كمّل من غير هدف", "Choose later — continue without a goal") + '</button>' +
      '</div>';
    document.body.appendChild(trackOvl);
    trackOvl.addEventListener("click", function (e) {
      var skip = e.target.closest ? e.target.closest("[data-prtrack-skip]") : null;
      if (skip || e.target === trackOvl) {
        try { localStorage.setItem("qulha.track.skip", "1"); } catch (err) {}
        if (window.qTrack) window.qTrack("goal_skip", {});
        closeTrackPicker(); return;
      }
      var b = e.target.closest ? e.target.closest("[data-prtrack]") : null;
      if (!b) return;
      setTrack(b.getAttribute("data-prtrack"));
      closeTrackPicker();
    });
  }

  var css2 = document.createElement("style");
  css2.textContent =
    ".pr-quest{margin-bottom:10px}" +
    ".pr-track{font-size:13px;color:#44586b;margin:0 0 12px;padding:10px 14px;background:rgba(15,40,70,.05);border-radius:12px;cursor:pointer}" +
    ".pr-track b{color:#12263a}" +
    ".pr-bar{height:6px;background:rgba(15,40,70,.1);border-radius:99px;margin-top:6px;overflow:hidden}" +
    ".pr-bar i{display:block;height:100%;background:#d4a12a;border-radius:99px}" +
    ".pr-ok{font-size:18px;padding:0 4px}" +
    ".pr-ovl{position:fixed;inset:0;background:rgba(8,24,40,.72);z-index:9999;display:flex;align-items:center;justify-content:center;padding:18px}" +
    ".pr-ovl-card{background:#fff;color:#152539;border-radius:18px;padding:18px;width:100%;max-width:420px;max-height:88vh;overflow:auto}" +
    ".pr-ovl-h{font-weight:700;font-size:17px;margin-bottom:6px;color:#12263a}" +
    ".pr-ovl-opt{display:flex;gap:10px;align-items:center;width:100%;text-align:right;border:1px solid rgba(15,40,70,.12);background:#fff;color:#152539;border-radius:14px;padding:12px;margin-top:8px;font:inherit;cursor:pointer}" +
    ".pr-ovl-opt small{display:block;color:#66788a;font-size:12px;margin-top:2px}" +
    ".pr-ovl-ic{font-size:22px}" +
    ".pr-nar{border:0;background:rgba(15,40,70,.08);border-radius:999px;font-size:13px;padding:2px 8px;margin-inline-start:6px;cursor:pointer;line-height:1.4}" +
    /* safe-area: الهيدر والتاب بار على أندرويد */
    ".appbar{padding-top:calc(env(safe-area-inset-top) + 18px) !important}" +
    ".tabbar{padding-bottom:calc(env(safe-area-inset-bottom) + 6px) !important}" +
    /* تباين الوضع الليلي */
    "[data-theme=\"dark\"] .pr-track{color:#d3e0ee;background:rgba(255,255,255,.10)}" +
    "[data-theme=\"dark\"] .pr-track b{color:#ffffff}" +
    "[data-theme=\"dark\"] .pr-sub{color:#b8c9da}" +
    "[data-theme=\"dark\"] .pr-bar{background:rgba(255,255,255,.18)}" +
    "[data-theme=\"dark\"] .pr-nar{background:rgba(255,255,255,.14);color:#eaf2fa}" +
    "[data-theme=\"dark\"] .tab{color:#a9bdce}" +
    "[data-theme=\"dark\"] .tab.active{color:#ffffff}" +
    "[data-theme=\"dark\"] .pr-why{color:#e6eef6}" +
    "#view-practice.ex-ltr .pr-ar,#view-practice.ex-ltr .pr-why{direction:ltr;text-align:left}" +
    "#view-practice.ex-ltr .pr-sub{direction:inherit}";
  document.head.appendChild(css2);

  view.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-pr]") : null;
    if (!el) return;
    var a = el.getAttribute("data-pr");
    if (a === "quests") { renderQuests(); window.scrollTo(0, 0); return; }
    if (a === "track") { showTrackPicker(); return; }
    if (a === "shadow") { renderShadow(); window.scrollTo(0, 0); return; }
    if (a === "account") { renderAccount(); return; }
    if (a === "board") { renderBoard(); window.scrollTo(0, 0); return; }
    if (a === "accents") { renderAccents(); window.scrollTo(0, 0); return; }
    if (a === "cards") { renderCardsHome(); return; }
    if (a === "stories") { renderStoryLevels(); window.scrollTo(0, 0); return; }
    if (a.indexOf("stl:") === 0) { renderStoryList(a.slice(4)); window.scrollTo(0, 0); return; }
    if (a.indexOf("story:") === 0) { STCUR.qi = 0; STCUR.picked = -1; STCUR.open = {}; renderStory(a.slice(6)); window.scrollTo(0, 0); return; }
    if (a === "explang") {
      try { localStorage.setItem(EXKEY, EX_LANG === "ar" ? "en" : "ar"); } catch (e) {}
      location.reload();
      return;
    }
  });

  /* ---------- محتوى متعدد اللغات (content.json) ---------- */
  var CONTENT = null;
  function U(key, fallback) {
    try {
      var v = CONTENT && CONTENT[LANG] && CONTENT[LANG].ui;
      if (v && v[key] !== undefined) return v[key];
    } catch (e) {}
    return fallback;
  }
  function applyContent(C) {
    if (!C) return;
    CONTENT = C;
    var d = C[EX_LANG] || C[LANG] || C.ar;
    if (!d) return;
    var i, t, o, g, k, s2, m;
    for (i = 0; i < RP.length; i++) {
      var sc = RP[i], es = d.scenes && d.scenes[sc.id];
      if (!es) continue;
      if (es.name) sc.name = es.name;
      if (es.sub) sc.sub = es.sub;
      for (t = 0; t < sc.turns.length && t < (es.turns || []).length; t++) {
        var turn = sc.turns[t], et = es.turns[t];
        if (et.aa) turn.aa = et.aa;
        for (o = 0; o < turn.opts.length && o < (et.why || []).length; o++) {
          if (et.why[o]) turn.opts[o].why = et.why[o];
          if (EX_LANG !== "ar") turn.opts[o].ar = "";
        }
      }
    }
    if (d.surv && d.surv.groups) {
      for (g = 0; g < SURV.length && g < d.surv.groups.length; g++) {
        var eg = d.surv.groups[g];
        if (eg.name) SURV[g].name = eg.name;
        for (k = 0; k < SURV[g].items.length && k < (eg.meanings || []).length; k++) SURV[g].items[k][1] = eg.meanings[k];
      }
    }
    if (d.sb && d.sb.cues) for (s2 = 0; s2 < SB.length && s2 < d.sb.cues.length; s2++) SB[s2].ar = d.sb.cues[s2];
    if (d.mist && d.mist.whys) for (m = 0; m < MIST.length && m < d.mist.whys.length; m++) MIST[m][2] = d.mist.whys[m];
    for (var tr2 = 0; tr2 < TRACKS.length; tr2++) {
      var u2 = (CONTENT[LANG] && CONTENT[LANG].ui) || {};
      var tt = TRACKS[tr2];
      if (u2["t_" + tt.id]) tt.ar = u2["t_" + tt.id];
      if (u2["st_" + tt.id]) tt.sub = u2["st_" + tt.id];
    }
    try { renderHub(); } catch (e) {}
  }
  try {
    fetch("content.json").then(function (r) { return r.json(); }).then(applyContent).catch(function () {});
  } catch (e) {}

  /* تغيير اللغة يعيد تحميل الشاشة بالكامل */
  try {
    var _setLang = setLang;
    setLang = function (l) { _setLang(l); setTimeout(function () { location.reload(); }, 80); };
  } catch (e) {}


  /* ---------- دبلجة الشرح بصوت لغة الشرح ---------- */
  function speakLang(text, lang) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      try { toast(L("المتصفح ده مش بيدعم النطق", "This browser has no speech")); } catch (e) {}
      return;
    }
    var synth = window.speechSynthesis;
    try { synth.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(text);
    u.lang = (lang === "ar") ? "ar-SA" : "en-US";
    u.rate = 0.95;
    var pick = null;
    try {
      var vs = synth.getVoices() || [];
      for (var i = 0; i < vs.length; i++) {
        var vl = (vs[i].lang || "").toLowerCase();
        if (lang === "ar" ? vl.indexOf("ar") === 0 : vl.indexOf("en") === 0) { pick = vs[i]; break; }
      }
    } catch (e) {}
    if (!pick) {
      try {
        toast(lang === "ar"
          ? "مفيش صوت عربي متثبت على الجهاز ده. نزّل صوت عربي من إعدادات النظام أو Google TTS."
          : "No English voice is installed on this device.");
      } catch (e) {}
      return;
    }
    u.voice = pick;
    synth.speak(u);
  }
  function decorateNar() {
    var els = view.querySelectorAll(".pr-ar,.pr-why");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.getAttribute("data-nard") === "1") continue;
      var txt = (el.textContent || "").trim();
      if (!txt) continue;
      el.setAttribute("data-nard", "1");
      var b = document.createElement("button");
      b.className = "pr-nar";
      b.type = "button";
      b.setAttribute("data-t", txt);
      b.textContent = "🔈";
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        speakLang(this.getAttribute("data-t"), EX_LANG);
      });
      el.appendChild(document.createTextNode(" "));
      el.appendChild(b);
    }
  }
  try {
    var mo = new MutationObserver(function () { decorateNar(); });
    mo.observe(view, { childList: true, subtree: true });
  } catch (e) {}


  /* ---------- الظل (shadowing) بمقاطع صوت حقيقية ---------- */
  var SHADOW = null, SIT = null, STORY = null, ACC = null, ACC_URLS = {}, STCUR = { id: null, qi: 0, picked: -1, open: {} }, SHADOW_URLS = {}, recFor = null, recUrl = null, recStream = null, recObj = null;
  function shadowState() { if (!st.shadow || typeof st.shadow !== "object") st.shadow = {}; return st.shadow; }
  function sDone(id) { return !!shadowState()[id]; }
  function sMark(id) { var s = shadowState(); s[id] = 1; save(); }

  function b64ToUrl(b64) {
    var bin = atob(b64), n = bin.length, u8 = new Uint8Array(n);
    for (var i = 0; i < n; i++) u8[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([u8], { type: "audio/mpeg" }));
  }
  function clipUrl(id, cb) {
    if (SHADOW_URLS[id]) { cb(SHADOW_URLS[id]); return; }
    var e = null, pool = (SIT || []).concat(SHADOW || []);
    for (var i = 0; i < pool.length; i++) if (pool[i].id === id) e = pool[i];
    if (!e) { cb(null); return; }
    fetch(e.g).then(function (r) { return r.text(); }).then(function (txt) {
      var lines = txt.split("\n"), hit = null;
      for (var j = 0; j < lines.length; j++) {
        var k = lines[j].indexOf(":");
        if (k > 0 && lines[j].slice(0, k) === id) { hit = lines[j].slice(k + 1); break; }
      }
      if (!hit) { cb(null); return; }
      var url = b64ToUrl(hit);
      SHADOW_URLS[id] = url;
      cb(url);
    }).catch(function () { cb(null); });
  }
  function playClip(id, rate, cb) {
    clipUrl(id, function (url) {
      if (!url) { try { toast(L("الصوت مش متاح دلوقتي", "Audio is not available")); } catch (e) {} return; }
      var a = new Audio(url);
      a.playbackRate = rate || 1;
      var p = a.play();
      if (p && p.catch) p.catch(function () { try { toast(L("دوس تاني عشان يشتغل الصوت", "Tap again to start the audio")); } catch (e) {} });
      if (cb) cb(a);
    });
  }
  function gapRepeat(id) {
    playClip(id, 1, function (a) {
      var ms = (a.duration || 6) * 1000;
      setTimeout(function () { try { toast(L("دورك: كرر الجملة بصوت عالي", "Your turn: say it out loud")); } catch (e) {} }, ms + 200);
      setTimeout(function () { playClip(id, 1); }, ms + 3800);
    });
  }
  function recordClip(id) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      try { toast(L("المتصفح ده مش بيسجل صوت", "This browser cannot record")); } catch (e) {}
      return;
    }
    try { toast(L("هنطلب إذن الميكروفون عشان تسجل صوتك، والتسجيل على جهازك بس", "We will ask for microphone permission; recording stays on your device only.")); } catch (e) {}
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
      recStream = s;
      try { recObj = new MediaRecorder(s); } catch (e) { try { toast(L("التسجيل مش مدعوم", "Recording is not supported")); } catch (e2) {} return; }
      var chunks = [];
      recObj.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
      recObj.onstop = function () {
        try { recStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
        var blob = new Blob(chunks, { type: chunks[0] ? chunks[0].type : "audio/webm" });
        recUrl = URL.createObjectURL(blob);
        recFor = id;
        sMark(id);
        renderShadow();
      };
      recObj.start();
      try { toast(L("بيسجل… اتكلم دلوقتي", "Recording… speak now")); } catch (e) {}
      setTimeout(function () { try { recObj.stop(); } catch (e) {} }, 12000);
    }).catch(function () {
      try { toast(L("محتاج إذن الميكروفون. لو رفضت الإذن أو ما ظهرش: دوس علامة القفل جنب لينك الموقع، اختار الأذونات، فعّل الميكروفون «سماح»، وبعدين حدّث الصفحة وجرّب تاني.", "Microphone permission needed. Allow it in site settings, reload, and try again.")); } catch (e) {}
    });
  }

  function exText(item) {
    if (!item) return "";
    if (EX_LANG === "en") return item.ex || "";
    return item.ar || "";
  }
  function srcTag(c) {
    return c.src === "tts" ? L("صوت مُولّد", "Generated voice") : L("صوت بشري", "Human voice");
  }
  function shCard(c) {
    return '<div class="pr-card"><div class="pr-en" dir="ltr">' + esc(c.text) + '</div>' +
      (exText(c) ? (EX_LANG === "en"
        ? '<div class="pr-sub" dir="ltr" style="margin-top:2px;text-align:left">' + esc(exText(c)) + '</div>'
        : '<div class="pr-sub" dir="rtl" style="margin-top:2px">' + esc(exText(c)) + '</div>') : '') +
      '<div class="pr-sub">' + esc(c.accent === "american-slow" ? L("أمريكي — سرعة مدرّسة", "American, slowed") : c.accent) + ' · ' + c.dur + L(" ثانية", " s") + ' · ' + srcTag(c) + (sDone(c.id) ? ' · ✅' : '') + '</div>' +
      '<div class="pr-btns" style="margin-top:8px;flex-wrap:wrap">' +
        '<button class="pr-back" type="button" data-sh="play:' + c.id + '">▶ ' + L("عادي", "Normal") + '</button>' +
        '<button class="pr-back" type="button" data-sh="slow:' + c.id + '">🐢 0.75</button>' +
        '<button class="pr-back" type="button" data-sh="gap:' + c.id + '">🔁 ' + L("فاصل وكرر", "Gap") + '</button>' +
        '<button class="pr-back" type="button" data-sh="rec:' + c.id + '">🎤 ' + L("سجّل", "Record") + '</button>' +
      '</div>' +
      (recFor === c.id && recUrl ? '<audio controls src="' + recUrl + '" style="width:100%;margin-top:8px"></audio>' : '') +
      '</div>';
  }
  function renderShadow() {
    var sit = SIT || [], list = SHADOW || [], done = 0, i;
    var all = sit.concat(list);
    for (i = 0; i < all.length; i++) if (sDone(all[i].id)) done++;
    var html = top(L("اسمع وكرر", "Listen and repeat")) +
      '<div class="pr-sub" style="margin-bottom:10px">' + L("اسمع الجملة، كررها بصوت عالي، وسجّل نفسك وقارن.", "Listen, repeat out loud, then record yourself and compare.") + '</div>' +
      '<div class="pr-sub" style="margin-bottom:12px">' + L("خلصت ", "Done ") + frac(done, all.length) + '</div>';
    if (sit.length) {
      html += '<div class="pr-name" style="margin:6px 0 4px">' + L("مواقف يومية", "Everyday situations") + '</div>' +
        '<div class="pr-sub" style="margin-bottom:10px">' + L("جمل هتقولها بنفسك في المطار والفندق والشغل. الصوت مُولّد، فاستخدمه للجملة والإيقاع، مش للهجة.", "Sentences you will say yourself. The voice is generated: use it for the sentence and the rhythm, not for the accent.") + '</div>';
      var lastCat = null;
      for (i = 0; i < sit.length; i++) {
        if (sit[i].cat !== lastCat) {
          lastCat = sit[i].cat;
          html += '<div class="pr-sub" style="margin:14px 0 6px;font-weight:600">' + esc(sit[i].catAr || sit[i].cat) + '</div>';
        }
        html += shCard(sit[i]);
      }
    }
    if (list.length) {
      html += '<div class="pr-name" style="margin:22px 0 4px">' + L("مقاطع حقيقية", "Real recordings") + '</div>' +
        '<div class="pr-sub" style="margin-bottom:10px">' + L("صوت بشري من VOA Learning English — ده اللي يتقلد.", "Human recordings from VOA Learning English. This is the one to imitate.") + '</div>';
      for (i = 0; i < list.length; i++) html += shCard(list[i]);
    }
    html += '<div class="pr-card"><div class="pr-name">' + L("المصدر", "Credits") + '</div>' +
      '<div class="pr-sub">الصوت البشري: VOA Learning English (learningenglish.voanews.com) — ملك عام</div>' +
      '<div class="pr-sub">الصوت المُولّد: مش ناطق أصلي، اتعمل للتطبيق.</div></div>';
    view.innerHTML = html;
  }

  view.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-sh]") : null;
    if (!el) return;
    var a = el.getAttribute("data-sh"), id = a.split(":")[1];
    if (a.indexOf("play:") === 0) { playClip(id, 1); return; }
    if (a.indexOf("slow:") === 0) { playClip(id, 0.75); return; }
    if (a.indexOf("gap:") === 0) { gapRepeat(id); return; }
    if (a.indexOf("rec:") === 0) { recordClip(id); return; }
  });

  /* ---------- الحسابات والنقط (بتشتغل بس لما المفاتيح تتحط في auth-config.js) ---------- */
  /* المفتاح ده عام (publishable) ومخصص يبقى ظاهر في المتصفح، والحماية بتحصل في قاعدة
     البيانات بالـ RLS. مفتاح service_role أو أي سر عمره ما يتحط هنا. */
  window.QULHA_AUTH = window.QULHA_AUTH || { url: "https://sgyslnskuletdnvzjoiu.supabase.co", anon: "sb_publishable_14CeBBNkZd6p9l-vsw_OTw_F_8T-8gh" };
  var AUTHCFG = window.QULHA_AUTH;
  var SESSION = null;
  function authReady() { return !!(AUTHCFG && AUTHCFG.url && AUTHCFG.anon); }
  function loadSession() {
    try { SESSION = JSON.parse(localStorage.getItem("qulha.session") || "null"); } catch (e) { SESSION = null; }
    return SESSION;
  }
  function saveSession(s) {
    SESSION = s;
    try { if (s) localStorage.setItem("qulha.session", JSON.stringify(s)); else localStorage.removeItem("qulha.session"); } catch (e) {}
  }
  var RECOVER = false;
  function readHashSession() {
    try {
      var h = location.hash || "";
      if (h.indexOf("access_token=") < 0) return false;
      var q = {}, parts = h.replace(/^#/, "").split("&");
      for (var i = 0; i < parts.length; i++) { var kv = parts[i].split("="); q[kv[0]] = decodeURIComponent(kv[1] || ""); }
      if (!q.access_token) return false;
      if (q.type === "recovery") RECOVER = true;
      saveSession({ at: q.access_token, rt: q.refresh_token || "", exp: Date.now() + ((+q.expires_in || 3600) * 1000) });
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
      return true;
    } catch (e) { return false; }
  }
  /* بنسأل سوبابيز الأول إذا المزوّد متفعل ولا لأ، عشان ما نرميش المستخدم على صفحة خطأ */
  function providerOn(provider) {
    return fetch(AUTHCFG.url + "/auth/v1/settings", { headers: { apikey: AUTHCFG.anon } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { return !!(j && j.external && j.external[provider]); })
      .catch(function () { return null; });
  }
  function authStart(provider) {
    if (!authReady()) {
      try { toast(L("الحسابات لسه مش متظبطة. محتاجة مفاتيح Supabase الأول.", "Accounts are not set up yet.")); } catch (e) {}
      return;
    }
    var name = provider === "google" ? L("جوجل", "Google") : L("فيسبوك", "Facebook");
    providerOn(provider).then(function (on) {
      if (on === false) {
        try { toast(L("الدخول ب" + name + " لسه مش متفعّل. استخدم الإيميل والباسورد دلوقتي.", "Signing in with " + name + " is not switched on yet. Use email and password for now.")); } catch (e) {}
        return;
      }
      var redirect = location.origin + location.pathname;
      location.href = AUTHCFG.url + "/auth/v1/authorize?provider=" + encodeURIComponent(provider) +
        "&redirect_to=" + encodeURIComponent(redirect);
    });
  }
  function authUser() {
    if (!SESSION || !SESSION.at) return null;
    try {
      var p = SESSION.at.split(".")[1];
      var b = p.replace(/-/g, "+").replace(/_/g, "/");
      var j = JSON.parse(decodeURIComponent(escape(atob(b))));
      var md = j.user_metadata || {};
      return { id: j.sub, email: j.email || "", name: (md.full_name || md.name) || "", avatar: (md.avatar_url || md.picture) || "" };
    } catch (e) { return null; }
  }
  function authSignOut() {
    try {
      if (SESSION && SESSION.at && authReady()) {
        fetch(AUTHCFG.url + "/auth/v1/logout", { method: "POST", headers: { "apikey": AUTHCFG.anon, "Authorization": "Bearer " + SESSION.at } }).catch(function () {});
      }
    } catch (e) {}
    saveSession(null);
    try { toast(L("خرجت من الحساب. النقط اللي على الجهاز لسه موجودة.", "Signed out. Local points are kept.")); } catch (e) {}
    renderHub();
    try { refreshAcctBtn(); } catch (e) {}
  }
  /* النقط: بتتحسب على الجهاز دايمًا، وبتتزامن لو فيه حساب */
  function weekKey() {
    var d = new Date(), t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var day = (t.getUTCDay() + 6) % 7;
    t.setUTCDate(t.getUTCDate() - day + 3);
    var first = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
    var wk = 1 + Math.round(((t - first) / 86400000 - 3 + ((first.getUTCDay() + 6) % 7)) / 7);
    return t.getUTCFullYear() + "-W" + (wk < 10 ? "0" + wk : wk);
  }
  function pointsState() {
    if (!st.points || typeof st.points !== "object") st.points = { total: 0, wk: weekKey(), week: 0, pending: 0 };
    if (typeof st.points.pending !== "number") st.points.pending = 0;
    if (st.points.wk !== weekKey()) { st.points.wk = weekKey(); st.points.week = 0; }
    return st.points;
  }
  function ptsUidGet() { try { return localStorage.getItem("qulha.points.uid") || ""; } catch (e) { return ""; } }
  function ptsUidSet(v) { try { if (v) localStorage.setItem("qulha.points.uid", v); else localStorage.removeItem("qulha.points.uid"); } catch (e) {} }
  function hdr(json) {
    var h = { "apikey": AUTHCFG.anon, "Authorization": "Bearer " + SESSION.at };
    if (json) h["Content-Type"] = "application/json";
    return h;
  }
  /* النقط اللي بتتحسب هنا بتتسجل كـ pending لحد ما السيرفر يأكدها */
  function award(n) {
    var p = pointsState();
    p.total = (p.total || 0) + n;
    p.week = (p.week || 0) + n;
    p.pending = (p.pending || 0) + n;
    save();
    syncPoints();
  }
  /* المستويات في index.html بتستخدم دي عشان نقطها تدخل نفس نظام النقط */
  window.qulhaAward = award;
  function authRefresh() {
    if (!authReady() || !SESSION || !SESSION.at) return Promise.resolve(false);
    if (SESSION.exp && SESSION.exp - Date.now() > 120000) return Promise.resolve(true);
    if (!SESSION.rt) return Promise.resolve(false);
    return fetch(AUTHCFG.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { "apikey": AUTHCFG.anon, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: SESSION.rt })
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.access_token) return false;
      saveSession({ at: j.access_token, rt: j.refresh_token || SESSION.rt, exp: Date.now() + ((j.expires_in || 3600) * 1000) });
      return true;
    }).catch(function () { return false; });
  }
  /* بترجع undefined لو القراءة فشلت (شبكة/صلاحيات)، وnull لو مفيش صف */
  function ptsFetch() {
    var u = authUser();
    if (!u || !SESSION || !SESSION.at) return Promise.resolve(undefined);
    return fetch(AUTHCFG.url + "/rest/v1/points?user_id=eq." + encodeURIComponent(u.id) + "&select=total,week_key,week_total",
      { headers: hdr(false) })
      .then(function (r) { return r.ok ? r.json() : undefined; })
      .then(function (rows) { if (rows === undefined) return undefined; return (rows && rows.length) ? rows[0] : null; })
      .catch(function () { return undefined; });
  }
  /* السيرفر هو المصدر: بنضيف الـ pending فوق رقم السيرفر، وبعد ما يتأكد بنصفّرها.
     الكتابة مشروطة بالرقم القديم، فلو حد تاني عدّل في نفس اللحظة بنعيد المحاولة. */
  function syncPoints(tries) {
    var u = authUser();
    if (!authReady() || !u || !SESSION || !SESSION.at) return Promise.resolve(false);
    tries = tries || 0;
    var refresh = (SESSION.exp && SESSION.exp - Date.now() < 120000) ? authRefresh() : Promise.resolve(true);
    return refresh.then(function () {
      if (!SESSION || !SESSION.at) return false;
      var p = pointsState();
      return ptsFetch().then(function (row) {
        if (row === undefined) return false;
        if (!p.pending) {
          if (row) {
            p.total = row.total || 0;
            p.week = (row.week_key === p.wk) ? (row.week_total || 0) : 0;
            save();
          }
          ptsUidSet(u.id);
          try { if (document.querySelector('[data-pr=account]')) renderHub(); } catch (e) {}
          return true;
        }
        var add = p.pending, wk = p.wk;
        var base = row ? (row.total || 0) : 0;
        var baseWeek = (row && row.week_key === wk) ? (row.week_total || 0) : 0;
        var total = base + add, weekTotal = baseWeek + add;
        var req;
        if (!row) {
          req = fetch(AUTHCFG.url + "/rest/v1/points?on_conflict=user_id", {
            method: "POST",
            headers: (function () { var h = hdr(true); h["Prefer"] = "resolution=merge-duplicates"; return h; })(),
            body: JSON.stringify([{ user_id: u.id, total: total, week_key: wk, week_total: weekTotal, updated_at: new Date().toISOString() }])
          });
        } else {
          req = fetch(AUTHCFG.url + "/rest/v1/points?user_id=eq." + encodeURIComponent(u.id) + "&total=eq." + base, {
            method: "PATCH",
            headers: (function () { var h = hdr(true); h["Prefer"] = "return=representation"; return h; })(),
            body: JSON.stringify({ total: total, week_key: wk, week_total: weekTotal, updated_at: new Date().toISOString() })
          });
        }
        return req.then(function (r) {
          if (!r.ok) return (tries < 3) ? syncPoints(tries + 1) : false;
          return r.json().catch(function () { return []; }).then(function (rows) {
            if (row && (!rows || !rows.length)) return (tries < 3) ? syncPoints(tries + 1) : false;
            p.pending = 0;
            p.total = total;
            p.week = weekTotal;
            p.wk = wk;
            save();
            ptsUidSet(u.id);
            try { boardPush(); } catch (e) {}
            try { if (document.querySelector('[data-pr=account]')) renderHub(); } catch (e) {}
            return true;
          });
        });
      });
    }).catch(function () { return false; });
  }
  /* دخول/تسجيل بالإيميل والباسورد */
  function authPassword(email, password, mode) {
    var url = mode === "up" ? AUTHCFG.url + "/auth/v1/signup" : AUTHCFG.url + "/auth/v1/token?grant_type=password";
    try {
      return fetch(url, {
        method: "POST",
        headers: { "apikey": AUTHCFG.anon, "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: password })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          j = j || {};
          if (r.ok && j.access_token) {
            saveSession({ at: j.access_token, rt: j.refresh_token || "", exp: Date.now() + ((j.expires_in || 3600) * 1000) });
            return { ok: true, session: true };
          }
          if (r.ok && mode === "up") return { ok: true, session: false };
          var code = ((j.error_code || "") + " " + (j.msg || j.message || j.error_description || j.error || "")).toLowerCase();
          return { ok: false, code: code, status: r.status };
        });
      }).catch(function () { return { ok: false, code: "network", status: 0 }; });
    } catch (e) { return Promise.resolve({ ok: false, code: "network", status: 0 }); }
  }
  function authMsg(code, status) {
    var c = code || "";
    if (c.indexOf("invalid_credentials") > -1 || c.indexOf("invalid login") > -1) return L("الإيميل أو الباسورد غلط", "Wrong email or password");
    if (c.indexOf("weak_password") > -1 || c.indexOf("at least 6") > -1 || c.indexOf("password should") > -1) return L("الباسورد لازم ٦ حروف على الأقل", "Password must be at least 6 characters");
    if (c.indexOf("already registered") > -1 || c.indexOf("user_already_exists") > -1 || c.indexOf("email_exists") > -1) return L("الإيميل ده معمول بيه حساب قبل كده. دوس «دخول».", "That email already has an account. Try signing in.");
    if (c.indexOf("email not confirmed") > -1 || c.indexOf("email_not_confirmed") > -1) return L("لازم تأكد إيميلك الأول. بص على الرسالة اللي بعتناها واضغط اللينك، وبعدها سجّل دخول.", "Confirm your email first, then sign in.");
    if (c.indexOf("unable to validate email") > -1 || c.indexOf("invalid format") > -1 || c.indexOf("email_address_invalid") > -1) return L("شكل الإيميل مش صح", "That email does not look right");
    if (c.indexOf("network") > -1) return L("النت فصل أو السيرفر مش راضي يرد. جرّب تاني.", "Network problem. Try again.");
    if (status === 429 || c.indexOf("rate limit") > -1 || c.indexOf("too many") > -1) return L("محاولات كتير. استنى دقيقة وجرّب تاني.", "Too many attempts. Wait a minute.");
    return L("حصلت مشكلة. جرّب تاني.", "Something went wrong. Try again.");
  }
  /* سحب النقط من الحساب عند الدخول، ودمجها مع نقط الجهاز من غير ما حد يخسر حاجة */
  /* أول ما يدخل: نربط النقط بالحساب. نقط الضيف بتتحول لـ pending وتتضاف،
     ونقط حساب تاني على نفس الجهاز بتترمي ونقرا اللي على السيرفر. */
  function pullPoints() {
    var u = authUser();
    if (!authReady() || !u) return Promise.resolve(false);
    var cached = ptsUidGet(), p = pointsState();
    /* نقط حساب تاني على نفس الجهاز ما بتنتقلش */
    if (cached && cached !== u.id) p.pending = 0;
    /* نقط الضيف محفوظة أصلاً في pending من award()، فمفيش داعي نضيفها تاني */
    return syncPoints().then(function (ok) { try { backfillPoints(); } catch (e) {} return ok; });
  }
  /* التوحيد: XP من الإجابات ونقط الحساب بقوا نفس المقياس (10 لكل إجابة).
     لو الحساب لسه أقل من XP (نقط اتحسبت قبل التوحيد)، بنرفع الفرق مرة واحدة. */
  function backfillPoints() {
    try {
      var u = authUser();
      if (!authReady() || !u || !SESSION || !SESSION.at) return;
      if (typeof window.qulhaQuizXP !== "function") return;
      var p = pointsState();
      if (p.pending) return;
      var xp = window.qulhaQuizXP() || 0;
      var total = p.total || 0;
      if (xp <= total) return;
      award(xp - total);
    } catch (e) {}
  }
  window.qulhaBackfillPoints = backfillPoints;
  /* ---------- التقدم كله معاك على أي جهاز ---------- */
  /* النقط ليها جدولها لوحده. ده بيزامن باقي التقدم: الحلقات وأفضل النتايج والكلمات
     والسلسلة والتحدي. الدمج بياخد أحسن اللي على الجهاز وأحسن اللي على الحساب،
     فمفيش حاجة بتضيع لما تدخل من جهاز تاني. */
  var SV1 = "qulha.v1", SPR = "qulha.practice";
  var pushT = null, pushBusy = false, pushAgain = false;
  function rd(k) {
    try { var v = JSON.parse(localStorage.getItem(k) || "null"); return (v && typeof v === "object") ? v : null; }
    catch (e) { return null; }
  }
  function isArr(v) { return Object.prototype.toString.call(v) === "[object Array]"; }
  function isObj(v) { return Object.prototype.toString.call(v) === "[object Object]"; }
  function arrKey(x) { return (x && typeof x === "object") ? (x.w || x.v || JSON.stringify(x)) : String(x); }
  function mwords(srv, loc) {
    var map = {}, order = [], i, k;
    for (i = 0; i < srv.length; i++) { k = arrKey(srv[i]); if (!map.hasOwnProperty(k)) { map[k] = srv[i]; order.push(k); } }
    for (i = 0; i < loc.length; i++) {
      k = arrKey(loc[i]);
      if (!map.hasOwnProperty(k)) { map[k] = loc[i]; order.push(k); continue; }
      var m = mval(map[k], loc[i]);
      if (isObj(m)) {
        if (!m.note && map[k] && map[k].note) m.note = map[k].note;
        if (!m.at && map[k] && map[k].at) m.at = map[k].at;
        if (!m.p && map[k] && map[k].p) m.p = map[k].p;
        if (!m.t && map[k] && map[k].t) m.t = map[k].t;
      }
      map[k] = m;
    }
    var out = [];
    for (i = 0; i < order.length; i++) out.push(map[order[i]]);
    return out;
  }
  /* أرقام = الأكبر، صح/غلط = أو، كلمات = أحدث خطوة، كائنات = حقل حقل. والجهاز بيكسب في النصوص */
  function mval(srv, loc) {
    if (srv === undefined || srv === null) return loc;
    if (loc === undefined || loc === null) return srv;
    if (isArr(srv) && isArr(loc)) return mwords(srv, loc);
    if (isObj(srv) && isObj(loc)) {
      var out = {}, k;
      for (k in srv) if (srv.hasOwnProperty(k)) out[k] = loc.hasOwnProperty(k) ? mval(srv[k], loc[k]) : srv[k];
      for (k in loc) if (loc.hasOwnProperty(k) && !out.hasOwnProperty(k)) out[k] = loc[k];
      return out;
    }
    if (typeof srv === "number" && typeof loc === "number") return Math.max(srv, loc);
    if (typeof srv === "boolean" || typeof loc === "boolean") return !!(srv || loc);
    return loc;
  }
  function mergeV1(srv, loc) {
    srv = srv || {}; loc = loc || {};
    var out = {}, k;
    for (k in loc) if (loc.hasOwnProperty(k)) out[k] = loc[k];
    out.best = mval(srv.best || {}, loc.best || {});
    out.words = mwords(srv.words || [], loc.words || []);
    out.quick = mval(srv.quick || {}, loc.quick || {});
    /* كروت «تحدي» بقت جزء من XP، فلازم تتجمع بالأكبر مش تتكتب من الأول */
    out.cardCorrect = Math.max(+srv.cardCorrect || 0, +loc.cardCorrect || 0);
    var ss = srv.streak || {}, ls = loc.streak || {};
    out.streak = {
      cur: Math.max(+ss.cur || 0, +ls.cur || 0),
      best: Math.max(+ss.best || 0, +ls.best || 0),
      last: ((ls.last || "") >= (ss.last || "")) ? (ls.last || ss.last || "") : (ss.last || "")
    };
    var s0 = srv.today || {}, l0 = loc.today || {};
    if (s0.date && l0.date && s0.date === l0.date) {
      out.today = { date: l0.date, minutes: Math.max(+s0.minutes || 0, +l0.minutes || 0), eps: Math.max(+s0.eps || 0, +l0.eps || 0), words: Math.max(+s0.words || 0, +l0.words || 0) };
    } else out.today = l0.date ? l0 : s0;
    var sy = srv.yt || {}, ly = loc.yt || {};
    out.yt = { at: Math.max(+sy.at || 0, +ly.at || 0), items: mwords(sy.items || [], ly.items || []) };
    if (!out.certName && srv.certName) out.certName = srv.certName;
    if (!out.name && srv.name) out.name = srv.name;
    if (!out.goal || !out.goal.type) out.goal = srv.goal || out.goal;
    return out;
  }
  /* النقط مستثناها: ليها جدولها وطريقتها في الجمع */
  function mergePr(srv, loc) {
    srv = srv || {}; loc = loc || {};
    var out = {}, k;
    for (k in srv) if (srv.hasOwnProperty(k) && k !== "points") out[k] = srv[k];
    for (k in loc) if (loc.hasOwnProperty(k)) {
      if (k === "points") out[k] = loc[k];
      else out[k] = out.hasOwnProperty(k) ? mval(out[k], loc[k]) : loc[k];
    }
    return out;
  }
  function applyMerged(v1, pr) {
    try { localStorage.setItem(SV1, JSON.stringify(v1)); } catch (e) {}
    try { localStorage.setItem(SPR, JSON.stringify(pr)); } catch (e) {}
    /* نفس الحاجات في الذاكرة كمان، عشان الشاشات تتحدّث من غير ريفريش */
    try { if (typeof store === "object" && store) { for (var a in v1) if (v1.hasOwnProperty(a)) store[a] = v1[a]; } } catch (e) {}
    try { for (var b in pr) if (pr.hasOwnProperty(b)) st[b] = pr[b]; } catch (e) {}
  }
  function stateFetch() {
    var u = authUser();
    if (!authReady() || !u || !SESSION || !SESSION.at) return Promise.resolve(undefined);
    return fetch(AUTHCFG.url + "/rest/v1/state?user_id=eq." + encodeURIComponent(u.id) + "&select=data", { headers: hdr(false) })
      .then(function (r) { return r.ok ? r.json() : undefined; })
      .then(function (rows) { if (rows === undefined) return undefined; return (rows && rows.length && rows[0].data) ? rows[0].data : null; })
      .catch(function () { return undefined; });
  }
  function statePush() {
    var u = authUser();
    if (!authReady() || !u || !SESSION || !SESSION.at) return Promise.resolve(false);
    if (pushBusy) { pushAgain = true; return Promise.resolve(false); }
    pushBusy = true;
    var v1 = rd(SV1) || {}, pr = rd(SPR) || {};
    try { delete pr.points; } catch (e) {}
    var now = new Date().toISOString();
    return fetch(AUTHCFG.url + "/rest/v1/state?on_conflict=user_id", {
      method: "POST",
      headers: (function () { var h = hdr(true); h["Prefer"] = "resolution=merge-duplicates"; return h; })(),
      body: JSON.stringify([{ user_id: u.id, data: { v1: v1, pr: pr }, updated_at: now, last_seen: now }])
    }).then(function (r) {
      pushBusy = false;
      if (r.ok) stateUidSet(u.id);
      if (pushAgain) { pushAgain = false; return statePush(); }
      return r.ok;
    }).catch(function () { pushBusy = false; return false; });
  }
  function schedulePush() {
    if (!authReady() || !authUser()) return;
    if (pushT) clearTimeout(pushT);
    pushT = setTimeout(function () { pushT = null; statePush(); }, 2500);
  }
  var SUID = "qulha.state.uid";
  function stateUidGet() { try { return localStorage.getItem(SUID) || ""; } catch (e) { return ""; } }
  function stateUidSet(v) { try { if (v) localStorage.setItem(SUID, v); else localStorage.removeItem(SUID); } catch (e) {} }
  function pullState() {
    var u = authUser();
    if (!authReady() || !u) return Promise.resolve(false);
    var prev = stateUidGet();
    /* لو الجهاز ده كان عليه حساب تاني، تقدمه ما بينفعش يتحسب لحسابك */
    var otherPerson = !!(prev && prev !== u.id);
    return stateFetch().then(function (srv) {
      if (srv === undefined) return false;   /* الشبكة فصلت: ما نلمسش حاجة على الجهاز */
      var v1l = otherPerson ? {} : (rd(SV1) || {}), prl = otherPerson ? {} : (rd(SPR) || {});
      var v1m = mergeV1(srv ? srv.v1 : null, v1l), prm = mergePr(srv ? srv.pr : null, prl);
      /* نقط الشخص اللي كان على الجهاز ما بتنتقلش لحسابك؛ سيرفر النقط هو اللي بيحددها */
      if (otherPerson) prm.points = { total: 0, wk: weekKey(), week: 0, pending: 0 };
      var before = JSON.stringify(rd(SV1) || {}) + JSON.stringify(rd(SPR) || {});
      var changed = otherPerson || before !== (JSON.stringify(v1m) + JSON.stringify(prm));
      if (changed) applyMerged(v1m, prm);
      stateUidSet(u.id);
      if (changed) {
        try { if (typeof refreshHeader === "function") refreshHeader(); } catch (e) {}
        try { if (typeof renderProgress === "function") renderProgress(); } catch (e) {}
      }
      return statePush().then(function () { return changed; });
    }).catch(function () { return false; });
  }

  /* ---------- لوحة المتصدرين (أسماء مستعارة ونقط بس) ---------- */
  /* الرتبة والشعلة */
  var RANKS = [[900, "Pro"], [400, "Strong"], [150, "Confident"], [50, "Learner"], [0, "Beginner"]];
  function rankOf(n) {
    n = n || 0;
    for (var i = 0; i < RANKS.length; i++) if (n >= RANKS[i][0]) return RANKS[i][1];
    return "Beginner";
  }
  function arDigits(v) {
    var m = { "0": "٠", "1": "١", "2": "٢", "3": "٣", "4": "٤", "5": "٥", "6": "٦", "7": "٧", "8": "٨", "9": "٩" };
    return String(v).replace(/[0-9]/g, function (d) { return m[d]; });
  }
  function rankBadge(n) {
    return '<span style="font-size:10.5px;font-weight:700;padding:1px 7px;border-radius:999px;background:rgba(227,182,75,.16);color:#e3b64b;margin-inline-start:6px">' + rankOf(n) + '</span>';
  }
  function flameTag(n) {
    return n ? '<span style="font-size:11.5px;margin-inline-start:6px">🔥 ' + arDigits(n) + '</span>' : "";
  }
  function streakKey() { var u = authUser(); return "qulha.streak." + (u ? u.id : "guest"); }
  function dayStamp(d) { d = d || new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function streakGet() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(streakKey()) || "null"); } catch (e) { raw = null; }
    var today = dayStamp(), yst = dayStamp(new Date(Date.now() - 86400000));
    if (!raw || !raw.last) raw = { last: today, n: 1 };
    else if (raw.last === today) { /* نفس اليوم */ }
    else if (raw.last === yst) raw = { last: today, n: (raw.n || 1) + 1 };
    else raw = { last: today, n: 1 };
    try { localStorage.setItem(streakKey(), JSON.stringify(raw)); } catch (e) {}
    return raw.n || 1;
  }
  /* الاسم والمخفي مربوطين بالحساب نفسه، مش بالجهاز */
  function bKey(kind) { var u = authUser(); return "qulha.board." + kind + "." + (u ? u.id : "anon"); }
  function nickGet() { try { return localStorage.getItem(bKey("nick")) || ""; } catch (e) { return ""; } }
  function nickSet(v) { try { if (v) localStorage.setItem(bKey("nick"), v); else localStorage.removeItem(bKey("nick")); } catch (e) {} }
  function hideGet() { try { return localStorage.getItem(bKey("hidden")) === "1"; } catch (e) { return false; } }
  function hideSet(v) { try { if (v) localStorage.setItem(bKey("hidden"), "1"); else localStorage.removeItem(bKey("hidden")); } catch (e) {} }
  function boardHeaders() { return { "apikey": AUTHCFG.anon, "Authorization": "Bearer " + SESSION.at }; }
  function boardPost(row) {
    return fetch(AUTHCFG.url + "/rest/v1/board?on_conflict=user_id", {
      method: "POST",
      headers: { "apikey": AUTHCFG.anon, "Authorization": "Bearer " + SESSION.at, "Content-Type": "application/json", "Prefer": "resolution=merge-duplicates" },
      body: JSON.stringify([row])
    });
  }
  function boardPush() {
    var u = authUser(), nick = nickGet();
    if (!authReady() || !u || !SESSION || !SESSION.at || !nick) return Promise.resolve(false);
    var p = pointsState();
    var row = { user_id: u.id, nick: nick, total: p.total, hidden: hideGet(), streak: streakGet(), updated_at: new Date().toISOString() };
    return boardPost(row).then(function (r) {
      if (r.ok) return true;
      /* لو عمود الشعلة لسه ما اتضافش في قاعدة البيانات */
      var row2 = { user_id: u.id, nick: nick, total: p.total, hidden: hideGet(), updated_at: new Date().toISOString() };
      return boardPost(row2).then(function (r2) { return r2.ok; }).catch(function () { return false; });
    }).catch(function () { return false; });
  }
  function boardFetch() {
    var u = authUser();
    if (!authReady() || !u || !SESSION || !SESSION.at) return Promise.resolve(null);
    return fetch(AUTHCFG.url + "/rest/v1/board?select=user_id,nick,total,hidden,streak&order=total.desc&limit=50", { headers: boardHeaders() })
      .then(function (r) {
        if (r.ok) return r.json();
        return fetch(AUTHCFG.url + "/rest/v1/board?select=user_id,nick,total,hidden&order=total.desc&limit=50", { headers: boardHeaders() })
          .then(function (r2) { return r2.ok ? r2.json() : null; }).catch(function () { return null; });
      }).catch(function () { return null; });
  }
  function renderBoard() {
    var u = authUser(), p = pointsState();
    var html = top(L("المتصدرين", "Leaderboard"));
    if (!authReady() || !u) {
      html += '<div class="pr-card"><div class="pr-name">' + L("محتاج حساب الأول", "You need an account first") + '</div>' +
        '<div class="pr-sub" style="margin-top:6px">' + L("اللوحة للأسماء المستعارة والنقط. سجّل دخولك وبعدها اختار اسم مستعار.", "The board shows nicknames and points. Sign in, then pick a nickname.") + '</div>' +
        '<div class="pr-btns" style="margin-top:10px"><button class="pr-back" type="button" data-au="backprog">' + L("روح لتبويب تقدمي وسجّل دخولك", "Go to the Progress tab to sign in") + '</button></div></div>';
      view.innerHTML = html; window.scrollTo(0, 0); return;
    }
    var nick = nickGet();
    if (!nick) {
      html += '<div class="pr-card"><div class="pr-name">' + L("اختار اسم مستعار", "Pick a nickname") + '</div>' +
        '<div class="pr-sub" style="margin-top:6px">' + L("ده اللي هيظهر للناس في اللوحة. إيميلك مش بيظهر لحد.", "This is what others see on the board. Your email is never shown.") + '</div>' +
        '<input id="nickIn" type="text" maxlength="20" placeholder="' + L("مثال: عمر", "e.g. Omar") + '" style="width:100%;box-sizing:border-box;margin-top:10px;padding:11px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font:inherit" />' +
        '<div id="nickErr" class="pr-sub" style="margin-top:8px;min-height:20px;color:#ff9d9d"></div>' +
        '<div class="pr-btns"><button class="pr-back" type="button" data-au="nksave">' + L("احفظ الاسم", "Save") + '</button></div></div>';
      view.innerHTML = html; window.scrollTo(0, 0); return;
    }
    html += '<div class="pr-card"><div class="pr-name">' + L("اسمك في اللوحة: ", "Your board name: ") + esc(nick) + '</div>' +
      '<div class="pr-sub" style="margin-top:6px">' + L("نقطك: ", "Your points: ") + p.total + '</div>' +
      '<div class="pr-btns" style="margin-top:10px;flex-wrap:wrap">' +
        '<button class="pr-back" type="button" data-au="nkchange">' + L("غيّر الاسم", "Change name") + '</button>' +
        '<button class="pr-back" type="button" data-au="nkhide">' + (hideGet() ? L("مخفي · خليني أظهر", "Hidden · show me") : L("ظاهر · خليني أختفي", "Visible · hide me")) + '</button>' +
      '</div></div>' +
      '<div id="boardList"><div class="pr-card"><div class="pr-sub">' + L("بيحمّل…", "Loading…") + '</div></div></div>';
    view.innerHTML = html; window.scrollTo(0, 0);
    boardFetch().then(function (rows) {
      var box = document.getElementById("boardList");
      if (!box) return;
      if (!rows) { box.innerHTML = '<div class="pr-card"><div class="pr-sub">' + L("اللوحة مش متاحة دلوقتي. جرّب تاني.", "The board is not available right now.") + '</div></div>'; return; }
      if (!rows.length) { box.innerHTML = '<div class="pr-card"><div class="pr-sub">' + L("لسه محدش على اللوحة. كمّل نقطك وابقى الأول.", "Nobody is on the board yet. Keep scoring and be first.") + '</div></div>'; return; }
      var mine = 0, rank = 0, list = "";
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i], isMe = (r.user_id === u.id);
        if (isMe) { rank = i + 1; mine = 1; }
        list += '<div class="pr-row" style="padding:9px 0;border-bottom:1px solid rgba(255,255,255,.07)">' +
          '<div class="pr-ic" style="width:28px;text-align:center;font-weight:700">' + arDigits(i + 1) + '</div>' +
          '<div style="flex:1;min-width:0"><div class="pr-name"' + (isMe ? ' style="color:#e3b64b"' : '') + '>' + esc(r.nick) + rankBadge(r.total) + flameTag(isMe && (r.streak === undefined || r.streak === null) ? streakGet() : r.streak) + (isMe ? " · " + L("إنت", "you") : "") + '</div></div>' +
          '<div class="pr-sub" style="font-weight:700">' + arDigits(r.total || 0) + '</div></div>';
      }
      box.innerHTML = '<div class="pr-card">' + list + '</div>' +
        (mine ? '<div class="pr-sub" style="margin-top:8px">' + L("ترتيبك: ", "Your rank: ") + rank + '</div>' : '');
    });
  }

  /* شاشة الباسورد الجديد: بتيجي من لينك الاستعادة اللي في الإيميل */
  var PASS_IN = 'style="width:100%;box-sizing:border-box;margin-top:8px;padding:11px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font:inherit"';
  function renderReset() {
    var html = '<div class="pr-top"><div class="pr-h">' + L("\u0628\u0627\u0633\u0648\u0631\u062f \u062c\u062f\u064a\u062f", "New password") + '</div></div>' +
      '<div class="pr-card"><div class="pr-sub">' + L("\u0627\u062e\u062a\u0627\u0631 \u0628\u0627\u0633\u0648\u0631\u062f \u062c\u062f\u064a\u062f \u0644\u062d\u0633\u0627\u0628\u0643\u060c \u0666 \u062d\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.", "Pick a new password for your account, at least 6 characters.") + '</div>' +
      '<input id="np1" type="password" autocomplete="new-password" placeholder="' + L("\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062f \u0627\u0644\u062c\u062f\u064a\u062f", "New password") + '" ' + PASS_IN + ' />' +
      '<input id="np2" type="password" autocomplete="new-password" placeholder="' + L("\u062a\u0627\u0646\u064a \u0645\u0631\u0629", "Repeat it") + '" ' + PASS_IN + ' />' +
      '<div id="npErr" class="pr-sub" style="margin-top:8px;min-height:20px;color:#ff9d9d"></div>' +
      '<div class="pr-btns"><button class="pr-back" type="button" data-au="setpass">' + L("\u0627\u062d\u0641\u0638 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062f", "Save password") + '</button></div></div>';
    accView.innerHTML = html;
    try { showAccView(); } catch (e) {}
    window.scrollTo(0, 0);
  }
  function renderAccount() {
    var u = authUser(), p = pointsState();
    /* شاشة الحساب بتظهر تحت تبويب «تقدمي»، والرجوع بيرجّع له */
    try {
      var tabs = document.querySelectorAll(".tab");
      for (var ti = 0; ti < tabs.length; ti++) tabs[ti].classList.toggle("active", tabs[ti].getAttribute("data-tab") === "progress");
    } catch (e) {}
    var html = '<div class="pr-top"><button class="pr-back" type="button" data-au="backprog">‹ ' + L("رجوع", "Back") + '</button>' +
      '<div class="pr-h">' + L("حسابك", "Your account") + '</div></div>';
    if (authReady() && authUser()) {
      html += '<div class="pr-card" style="display:flex;align-items:center;gap:12px">' + avatarHtml(52) +
        '<div style="flex:1;min-width:0"><div class="pr-name" style="font-size:15px">' + esc(authUser().name || authUser().email || "") + '</div>' +
        '<div class="pr-sub" style="margin-top:3px">' + rankBadge(pointsState().total) + flameTag(streakGet()) + '</div></div></div>';
    }
    if (!authReady()) {
      html += '<div class="pr-card"><div class="pr-name">' + L("الحسابات لسه مش متظبطة", "Accounts are not set up yet") + '</div>' +
        '<div class="pr-sub" style="margin-top:6px">' + L("التطبيق شغال عادي من غير حساب، ونقطك بتتحسب على جهازك. لما الحسابات تتظبط هتقدر تدخل بجوجل أو فيسبوك وتجمع نقطك.", "The app works without an account; points are kept on this device.") + '</div>' +
        '<div class="pr-sub" style="margin-top:8px">' + L("نقطك دلوقتي: ", "Your points now: ") + p.total + ' · ' + L("الأسبوع: ", "This week: ") + p.week + '</div></div>';
    } else if (!u) {
      html += '<div class="pr-card"><div class="pr-name">' + L("سجّل دخولك", "Sign in") + '</div>' +
        '<div class="pr-sub" style="margin-top:6px">' + L("من غير حساب التطبيق شغال عادي وتقدمك بيتحفظ على الجهاز. الحساب بيخلي تقدمك يمشي معاك على أي جهاز، ولو غيّرت تليفونك تلقاه زي ما هو.", "Without an account the app works and your progress stays on this device. An account keeps your progress with you on any device.") + '</div>' +
        '<div class="pr-sub" style="margin-top:8px">' + L("تقدمك اللي على الجهاز هيتضاف لحسابك أول ما تدخل، مش هيضيع.", "The progress already on this device is added to your account when you sign in. Nothing is lost.") + '</div>' +
        '<div class="pr-sub" style="margin-top:8px">' + L("نقطك على الجهاز: ", "Points on this device: ") + p.total + '</div>' +
        '<div style="margin-top:14px;border-top:1px solid rgba(255,255,255,.12);padding-top:12px">' +
          '<div class="pr-sub">' + L("بالإيميل والباسورد", "With email and password") + '</div>' +
          '<input id="auEmail" type="email" inputmode="email" autocomplete="email" placeholder="' + L("الإيميل", "Email") + '" style="width:100%;box-sizing:border-box;margin-top:8px;padding:11px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font:inherit" />' +
          '<input id="auPass" type="password" autocomplete="current-password" placeholder="' + L("الباسورد", "Password") + '" style="width:100%;box-sizing:border-box;margin-top:8px;padding:11px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font:inherit" />' +
          '<div id="auErr" class="pr-sub" style="margin-top:8px;min-height:20px;color:#ff9d9d"></div>' +
          '<div class="pr-btns" style="flex-wrap:wrap">' +
            '<button class="pr-back" type="button" data-au="in">' + L("دخول", "Sign in") + '</button>' +
            '<button class="pr-back" type="button" data-au="up">' + L("حساب جديد", "Create account") + '</button>' +
          '</div>' +
          '<div class="pr-btns" style="margin-top:8px"><button class="pr-back" type="button" data-au="forgot">' + L("نسيت كلمة السر؟", "Forgot password?") + '</button></div>' +
          '<div id="auGoogleWrap" style="margin-top:12px;display:none">' +
            '<button class="pr-back" type="button" data-au="google" style="width:100%">' + L("الدخول بجوجل", "Continue with Google") + '</button>' +
          '</div>' +
          '<div class="pr-sub" style="margin-top:8px">' + L("الحساب بيحفظ تقدمك على أي جهاز.", "An account keeps your progress on any device.") + '</div>' +
        '</div></div>';
    } else {
      html += '<div class="pr-card">' +
        '<div class="pr-sub" style="margin-top:0">' + L("نقطك: ", "Points: ") + arDigits(p.total) + ' · ' + L("هذا الأسبوع: ", "This week: ") + arDigits(p.week) + '</div>' +
        '<div class="pr-sub" style="margin-top:6px">' + L("تقدمك كله محفوظ على حسابك: الحلقات، أفضل النتايج، الكلمات، والسلسلة. بيفتح معاك على أي جهاز.", "All your progress is saved on your account: episodes, best scores, words and streak. It follows you to any device.") + '</div>' +
        '<div class="pr-btns" style="margin-top:10px"><button class="pr-back" type="button" data-au="sync">' + L("زامن تقدمك", "Sync progress") + '</button>' +
        '<button class="pr-back" type="button" data-au="out">' + L("خروج", "Sign out") + '</button></div>' +
        '<div id="auStats" class="pr-sub" style="margin-top:8px"></div></div>';
    }
    html += '<div class="pr-card"><div class="pr-name">' + L("صوت الترحيب", "Greeting sound") + '</div>' +
      '<div class="pr-sub" style="margin-top:6px">' + L("جملة قصيرة بتطلع أول ما تفتح التطبيق، وبتبدّل كل مرة.", "A short clip when you open the app, and it changes each time.") + '</div>' +
      '<div class="pr-btns" style="margin-top:10px"><button class="pr-back" type="button" data-au="greet">' +
        (greetOff() ? L("مقفول · شغّله", "Off · turn on") : L("مفتوح · اقفله", "On · turn off")) + '</button></div></div>';
    accView.innerHTML = html;
    /* زر جوجل بيظهر بس لو المزوّد متفعّل فعلًا على السيرفر */
    try {
      var gw = document.getElementById("auGoogleWrap");
      if (gw && typeof providerOn === "function") {
        providerOn("google").then(function (on) { if (on) gw.style.display = "block"; }).catch(function () {});
      }
    } catch (e) {}
    try { loadAdminStats(); } catch (e) {}
    try { showAccView(); } catch (e) {}
    try { wireAvatars(accView); } catch (e) {}
    try { refreshAcctBtn(); } catch (e) {}
    window.scrollTo(0, 0);
  }
  /* أرقامك انت بس: عدد الحسابات واللي بيدخلوا فعلًا. السيرفر بيرفض يرجّعها لأي حد تاني */
  function loadAdminStats() {
    var box = document.getElementById("auStats");
    if (!box || !authReady() || !SESSION || !SESSION.at) return;
    fetch(AUTHCFG.url + "/rest/v1/rpc/qulha_stats", { method: "POST", headers: hdr(true), body: "{}" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || typeof j !== "object" || typeof j.accounts !== "number") { box.textContent = ""; return; }
        box.textContent = L(
          "الحسابات: " + arDigits(j.accounts) + " · دخلوا آخر أسبوع: " + arDigits(j.active7) + " · استخدموا التطبيق: " + arDigits(j.used7),
          "Accounts: " + j.accounts + " · active last week: " + j.active7 + " · used the app: " + j.used7);
      }).catch(function () {});
  }
  var auClick = function (e) {
    var el = e.target.closest ? e.target.closest("[data-au]") : null;
    if (!el) return;
    var a = el.getAttribute("data-au");
    if (a === "google" || a === "facebook") { authStart(a); return; }
    if (a === "goacct") { renderAccount(); return; }
    if (a === "backprog") { try { showTab("progress"); window.scrollTo(0, 0); } catch (e) {} return; }
    if (a === "backacct") { try { showTab("progress"); window.scrollTo(0, 0); } catch (e) {} return; }
    if (a === "nksave" || a === "nkchange") {
      if (a === "nkchange") { nickSet(""); renderBoard(); return; }
      var inp = document.getElementById("nickIn"), er2 = document.getElementById("nickErr");
      var nv = ((inp && inp.value) || "").replace(/^\s+|\s+$/g, "");
      if (nv.length < 2) { if (er2) er2.textContent = L("الاسم لازم حرفين على الأقل", "At least two characters"); return; }
      if (nv.indexOf("@") > -1) { if (er2) er2.textContent = L("متحطش إيميل أو @ في الاسم", "No @ or email in the name"); return; }
      nickSet(nv);
      boardPush().then(function (ok) {
        if (!ok) {
          nickSet("");
          var er3 = document.getElementById("nickErr");
          if (er3) er3.textContent = L("الاسم ده محجوز أو اللوحة مش متاحة. جرّب اسم تاني.", "That name is taken or the board is unavailable. Try another.");
          return;
        }
        renderBoard();
      });
      return;
    }
    if (a === "nkhide") { hideSet(!hideGet()); boardPush(); renderBoard(); return; }
    if (a === "greet") {
      greetSetOff(!greetOff());
      renderAccount();
      if (!greetOff()) { greetSessionHide = false; mountGreetChip(); }
      else greetRemoveChip();
      return;
    }
    if (a === "forgot") {
      var em2 = document.getElementById("auEmail"), er5 = document.getElementById("auErr");
      var email2 = ((em2 && em2.value) || "").replace(/^\s+|\s+$/g, "");
      if (!email2 || email2.indexOf("@") < 1) { if (er5) er5.textContent = L("\u0627\u0643\u062a\u0628 \u0625\u064a\u0645\u064a\u0644\u0643 \u0641\u0648\u0642 \u0627\u0644\u0623\u0648\u0644", "Type your email above first"); return; }
      if (er5) er5.textContent = L("\u0628\u0646\u0628\u0639\u062a\u2026", "Sending\u2026");
      fetch(AUTHCFG.url + "/auth/v1/recover", { method: "POST", headers: { "apikey": AUTHCFG.anon, "Content-Type": "application/json" }, body: JSON.stringify({ email: email2 }) })
        .then(function (r) { return r.ok; })
        .then(function (ok) {
          if (!er5) return;
          er5.textContent = ok
            ? L("\u0628\u0639\u062a\u0646\u0627 \u0631\u0633\u0627\u0644\u0629 \u0639\u0644\u0649 " + email2 + ". \u0627\u0641\u062a\u062d \u0627\u0644\u0644\u064a\u0646\u0643 \u0627\u0644\u0644\u064a \u0641\u064a\u0647\u0627 \u0648\u0627\u062e\u062a\u0627\u0631 \u0628\u0627\u0633\u0648\u0631\u062f \u062c\u062f\u064a\u062f. \u0644\u0648 \u0645\u0634 \u0644\u0627\u0642\u064a\u0647\u0627 \u0628\u0635 \u0641\u064a \u0627\u0644\u0633\u0628\u0627\u0645.", "We sent a message to " + email2 + ". Open the link in it and pick a new password. Check spam too.")
            : L("\u0645\u0634 \u0642\u0627\u062f\u0631\u064a\u0646 \u0646\u0628\u0639\u062a \u062f\u0644\u0648\u0642\u062a\u064a. \u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a \u0628\u0639\u062f \u0634\u0648\u064a\u0629.", "Could not send right now. Try again in a bit.");
        }).catch(function () { if (er5) er5.textContent = L("\u0627\u0644\u0646\u062a \u0641\u0635\u0644. \u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a.", "Network problem. Try again."); });
      return;
    }
    if (a === "setpass") {
      var p1 = document.getElementById("np1"), p2 = document.getElementById("np2"), er4 = document.getElementById("npErr");
      var v1 = (p1 && p1.value) || "", v2 = (p2 && p2.value) || "";
      if (v1.length < 6) { if (er4) er4.textContent = L("\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062f \u0644\u0627\u0632\u0645 \u0666 \u062d\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644", "At least 6 characters"); return; }
      if (v1 !== v2) { if (er4) er4.textContent = L("\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062f\u064a\u0646 \u0645\u0634 \u0632\u064a \u0628\u0639\u0636", "The passwords do not match"); return; }
      if (er4) er4.textContent = L("\u062b\u0627\u0646\u064a\u0629 \u0648\u0627\u062d\u062f\u0629\u2026", "One sec\u2026");
      fetch(AUTHCFG.url + "/auth/v1/user", { method: "PUT", headers: hdr(true), body: JSON.stringify({ password: v1 }) })
        .then(function (r) { return r.ok; })
        .then(function (ok) {
          if (!ok) { if (er4) er4.textContent = L("\u0627\u0644\u0644\u064a\u0646\u0643 \u062f\u0647 \u0627\u0646\u062a\u0647\u062a \u0635\u0644\u0627\u062d\u064a\u062a\u0647. \u0627\u0637\u0644\u0628 \u0644\u064a\u0646\u0643 \u062c\u062f\u064a\u062f \u0645\u0646 \u0634\u0627\u0634\u0629 \u0627\u0644\u062f\u062e\u0648\u0644.", "This link has expired. Request a new one from the sign-in screen."); return; }
          saveSession(null);
          try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
          try { toast(L("\u0627\u062a\u063a\u064a\u0631\u062a \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631. \u0627\u062f\u062e\u0644 \u0628\u064a\u0647\u0627 \u062f\u0644\u0648\u0642\u062a\u064a.", "Password changed. Sign in with it now.")); } catch (e) {}
          renderAccount();
        }).catch(function () { if (er4) er4.textContent = L("\u0627\u0644\u0646\u062a \u0641\u0635\u0644. \u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a.", "Network problem. Try again."); });
      return;
    }
    if (a === "in" || a === "up") {
      var em = document.getElementById("auEmail"), pw = document.getElementById("auPass"), er = document.getElementById("auErr");
      var email = ((em && em.value) || "").replace(/^\s+|\s+$/g, ""), pass = (pw && pw.value) || "";
      if (!email || email.indexOf("@") < 1 || email.indexOf(".") < 0) { if (er) er.textContent = L("اكتب إيميل صح الأول", "Enter a valid email first"); return; }
      if (pass.length < 6) { if (er) er.textContent = L("الباسورد لازم ٦ حروف على الأقل", "Password must be at least 6 characters"); return; }
      if (er) er.textContent = L("ثانية واحدة…", "One sec…");
      authPassword(email, pass, a).then(function (res) {
        if (!res.ok) { if (er) er.textContent = authMsg(res.code, res.status); return; }
        if (!res.session) {
          if (er) er.textContent = L("اتعمل الحساب. بص على إيميلك واضغط اللينك اللي فيه، وبعدها ارجع سجّل دخول.", "Account created. Confirm your email, then come back and sign in.");
          return;
        }
        try { toast(L("أهلاً بيك", "Welcome")); } catch (e2) {}
        pullPoints();
        /* تقدم الجهاز بينضم لتقدم الحساب، واللي على الحساب بيرجع للجهاز */
        pullState().then(function (changed) {
          try { backfillPoints(); } catch (e3) {}
          try { if (changed) toast(L("تقدمك رجع من حسابك", "Your progress came back from your account")); } catch (e3) {}
          try { renderAccount(); renderHub(); } catch (e3) {}
        });
        try { renderAccount(); renderHub(); } catch (e2) {}
      });
      return;
    }
    if (a === "sync") {
      syncPoints().then(function () { return pullState(); }).then(function () {
        try { toast(L("اتزامن", "Synced")); } catch (er) {}
        try { renderAccount(); renderHub(); } catch (er) {}
      });
      return;
    }
    if (a === "out") { authSignOut(); return; }
  };
  view.addEventListener("click", auClick);
  accView.addEventListener("click", auClick);

  /* ---------- الكروت ---------- */
  var DECK = null, CARD = { queue: [], i: 0, flipped: false, known: 0, again: 0 };
  function cardState() { if (!st.cards || typeof st.cards !== "object") st.cards = {}; return st.cards; }
  var DAY_MS = 86400000;
  function dayKey(t) { var d = new Date(t || Date.now()); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function cardDueAt(id) {
    var r = cardState()[id];
    if (!r) return 0;                       /* كارت جديد: مستحق على طول */
    if (typeof r.due === "number") return r.due;
    return typeof r.t === "number" ? r.t : 0;  /* سجلات قديمة: مستحق دلوقتي */
  }
  function dueList() {
    var d = buildDeck(), now = Date.now(), out = [];
    for (var i = 0; i < d.length; i++) if (cardDueAt(d[i].id) <= now) out.push(d[i]);
    return out;
  }
  function dueCount() { return dueList().length; }
  function cardsToday() {
    var c = st.cardsDay;
    if (!c || c.d !== dayKey()) return 0;
    return c.n || 0;
  }
  function bumpToday() {
    var k = dayKey(), c = st.cardsDay;
    if (!c || c.d !== k) c = st.cardsDay = { d: k, n: 0 };
    c.n = (c.n || 0) + 1;
    var s3 = st.cardsStreak;
    if (!s3 || s3.d !== k) {
      var y = dayKey(Date.now() - DAY_MS);
      st.cardsStreak = { d: k, n: (s3 && s3.d === y ? (s3.n || 0) + 1 : 1) };
    }
  }
  function schedule(id, known) {
    var cs = cardState(), r = cs[id] || {};
    var e = typeof r.e === "number" ? r.e : 2.5;
    var reps = typeof r.n === "number" ? r.n : 0;
    var now = Date.now();
    if (known) {
      reps += 1;
      var iv = reps === 1 ? 1 : (reps === 2 ? 3 : Math.max(1, Math.round((r.i || 1) * e)));
      e = Math.min(2.8, e + 0.1);
      cs[id] = { k: 1, n: reps, e: e, i: iv, due: now + iv * DAY_MS, t: now };
    } else {
      e = Math.max(1.3, e - 0.2);
      cs[id] = { k: 0, n: 0, e: e, i: 0, due: now + 10 * 60000, t: now };
    }
  }
  function buildDeck() {
    var ready = !!(STORY && SIT);
    if (DECK && ready) return DECK;
    var out = [], i, j, g, stl;
    for (i = 0; i < SURV.length; i++) {
      for (j = 0; j < SURV[i].items.length; j++) {
        out.push({ id: "s" + i + "-" + j, en: SURV[i].items[j][0], ar: SURV[i].items[j][1], ex: SURV[i].items[j][1], tts: SURV[i].items[j][0] });
      }
    }
    stl = (STORY && STORY.stories) || [];
    for (i = 0; i < stl.length; i++) {
      for (j = 0; j < stl[i].glossary.length; j++) {
        g = stl[i].glossary[j];
        out.push({ id: "g-" + stl[i].id + "-" + j, en: g.en, ar: g.ar, ex: g.ex || "", tts: g.en });
      }
    }
    var sit = SIT || [];
    for (i = 0; i < sit.length; i++) out.push({ id: "p-" + sit[i].id, en: sit[i].text, ar: sit[i].ar, ex: sit[i].ex || "", clip: sit[i].id, tts: sit[i].text });
    if (ready) DECK = out;
    return out;
  }
  function deckSize() { return (DECK ? DECK.length : ((SURV.length * 4) + 20 + 24)); }
  function knownCards() {
    var cs = cardState(), n = 0, d = buildDeck();
    for (var i = 0; i < d.length; i++) if (cs[d[i].id] && cs[d[i].id].k) n++;
    return n;
  }
  function shufArr(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function startCards(free) {
    var q;
    if (free) {
      q = shufArr(buildDeck().slice()).slice(0, 12);
    } else {
      q = shufArr(dueList()).slice(0, 12);
    }
    if (!q.length) { renderCardsHome(); return; }
    CARD = { queue: q, i: 0, flipped: false, known: 0, again: 0, free: !!free };
    renderCard();
    window.scrollTo(0, 0);
  }
  function renderCardsHome() {
    var due = dueCount(), today = cardsToday(), st3 = st.cardsStreak || {}, streak = (st3.d === dayKey() ? (st3.n || 0) : 0);
    var html = top(L("الكروت", "Flashcards")) +
      '<div class="pr-card" style="text-align:center;padding:22px 16px">' +
        '<div class="pr-name" style="font-size:17px">' + L("مستحق النهاردة", "Due today") + '</div>' +
        '<div style="font-size:34px;font-weight:700;margin:6px 0">' + due + '</div>' +
        '<div class="pr-sub">' + L("كارت جاهز للمراجعة", "cards ready for review") + '</div>' +
        '<div class="pr-sub" style="margin-top:10px">' + L("راجعت النهاردة ", "Reviewed today ") + today + L(" كارت", " cards") +
          (streak > 1 ? ' · 🔥 ' + streak + L(" يوم ورا بعض", " days in a row") : '') + '</div>' +
      '</div>';
    if (due > 0) {
      html += '<button class="btn btn-gold btn-block" type="button" data-cd="start" style="margin-top:14px">' +
        L("ابدأ الجلسة", "Start the session") + ' · ' + Math.min(due, 12) + '</button>';
    } else {
      html += '<div class="pr-card" style="text-align:center;padding:18px 14px">' +
        '<div class="pr-done">' + L("مفيش كروت مستحقة النهاردة", "Nothing due today") + '</div>' +
        '<div class="pr-sub" style="margin-top:8px">' + L("كل حاجة متظبطة. الكروت اللي عرفتها رجعت في ميعادها، واللي لسه هتيجي تاني بكرة. تعال بكرة تكمل.", "Everything is scheduled. Come back tomorrow.") + '</div>' +
      '</div>' +
      '<button class="pr-back" type="button" data-cd="free" style="width:100%;margin-top:14px">' + L("راجع ١٢ كارت على أي حال", "Review 12 cards anyway") + '</button>';
    }
    view.innerHTML = html;
    window.scrollTo(0, 0);
  }
  function renderCard() {
    if (CARD.i >= CARD.queue.length) { renderCardsEnd(); return; }
    var c = CARD.queue[CARD.i];
    var html = top(L("الكروت", "Flashcards")) +
      '<div class="pr-sub" style="margin-bottom:12px">' + L("خلصت ", "Done ") + frac(CARD.i, CARD.queue.length) + '</div>' +
      '<div class="pr-card" style="text-align:center;padding:26px 16px">' +
        '<div class="pr-en" dir="ltr" style="font-size:21px;font-weight:600;line-height:1.45">' + esc(c.en) + '</div>' +
        '<div class="pr-btns" style="justify-content:center;margin-top:12px">' +
          '<button class="pr-back" type="button" data-cd="say">🔊 ' + L("اسمع", "Listen") + '</button>' +
        '</div>' +
        (CARD.flipped
          ? '<div dir="' + (EX_LANG === "en" ? "ltr" : "rtl") + '" style="margin-top:18px;font-size:18px;line-height:1.6;text-align:' + (EX_LANG === "en" ? "left" : "right") + '">' + (EX_LANG === "en" ? esc(c.ex || c.ar) : mix(c.ar)) + '</div>'
          : '<div class="pr-sub" style="margin-top:18px">' + L("افتكر المعنى الأول، وبعدين اقلب.", "Think of the meaning first, then flip.") + '</div>') +
      '</div>' +
      (CARD.flipped
        ? '<div class="pr-btns" style="margin-top:14px">' +
            '<button class="btn btn-gold btn-block" type="button" data-cd="k">' + L("عرفتها", "I knew it") + '</button>' +
            '<button class="pr-back" type="button" data-cd="n" style="width:100%;margin-top:8px">' + L("لسه", "Not yet") + '</button>' +
          '</div>'
        : '<button class="btn btn-quiz btn-block" type="button" data-cd="flip" style="margin-top:14px">' + L("اقلب الكارت", "Flip the card") + '</button>');
    view.innerHTML = html;
  }
  function renderCardsEnd() {
    var n = CARD.queue.length;
    view.innerHTML = top(L("الكروت", "Flashcards")) +
      '<div class="pr-card" style="text-align:center;padding:24px 16px">' +
        '<div class="pr-done">' + L("خلصت الجلسة", "Session done") + '</div>' +
        '<div style="margin-top:10px;font-size:16px">' + L("خلصت ", "Done ") + frac(n, n) + '</div>' +
        '<div class="pr-sub" style="margin-top:8px">' + L("عرفت ", "Knew ") + CARD.known + ' · ' + L("لسه ", "Not yet ") + CARD.again + '</div>' +
        '<div class="pr-sub" style="margin-top:6px">' + L("راجعت النهاردة ", "Reviewed today ") + cardsToday() + L(" كارت", " cards") + ' · ' + L("مستحق باقي النهاردة ", "Still due today ") + dueCount() + '</div>' +
      '</div>' +
      '<div class="pr-btns" style="margin-top:14px">' +
        '<button class="btn btn-gold btn-block" type="button" data-cd="again">' + L("جلسة تانية", "Another session") + '</button>' +
        '<button class="pr-back" type="button" data-cd="hub" style="width:100%;margin-top:8px">' + L("رجوع", "Back") + '</button>' +
      '</div>';
  }
  view.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-cd]") : null;
    if (!el) return;
    var a = el.getAttribute("data-cd");
    var c = CARD.queue[CARD.i];
    if (a === "say") {
      if (!c) return;
      if (c.clip) playClip(c.clip, 1); else speakLang(c.tts || c.en, "en");
      return;
    }
    if (a === "flip") { CARD.flipped = true; renderCard(); return; }
    if (a === "k" || a === "n") {
      if (!c) return;
      schedule(c.id, a === "k");
      bumpToday();
      /* نفس مقياس الإجابة الصح: 10 للكارت اللي عرفته، وصفر للي لسه، ونفس الـ10 XP كمان */
      if (a === "k") {
        award(10);
        try { if (window.qulhaAddCardXP) window.qulhaAddCardXP(1); } catch (e) {}
      }
      save();
      if (a === "k") CARD.known++; else CARD.again++;
      CARD.i++; CARD.flipped = false;
      renderCard();
      return;
    }
    if (a === "start") { startCards(false); return; }
    if (a === "free") { startCards(true); return; }
    if (a === "again") { renderCardsHome(); return; }
    if (a === "hub") { renderHub(); window.scrollTo(0, 0); return; }
  });

  /* ---------- اللهجات ---------- */
  function accState() { if (!st.accents || typeof st.accents !== "object") st.accents = {}; return st.accents; }
  function accHeardCount() {
    var a = accState(), n = 0, list = (ACC && ACC.clips) || [];
    for (var i = 0; i < list.length; i++) if (a[list[i].id]) n++;
    return n;
  }
  function accPlay(id, rate) {
    var list = (ACC && ACC.clips) || [], e = null, i;
    for (i = 0; i < list.length; i++) if (list[i].id === id) e = list[i];
    if (!e) return;
    var a = accState(); a[id] = 1; save();
    var go = function (url) {
      if (!url) { try { toast(L("الصوت مش متاح دلوقتي", "Audio is not available")); } catch (er) {} return; }
      var au = new Audio(url);
      au.playbackRate = rate || 1;
      var p = au.play();
      if (p && p.catch) p.catch(function () { try { toast(L("دوس تاني عشان يشتغل الصوت", "Tap again to start the audio")); } catch (er) {} });
      renderAccents();
    };
    if (ACC_URLS[id]) { go(ACC_URLS[id]); return; }
    fetch(e.g).then(function (r) { return r.text(); }).then(function (txt) {
      var lines = txt.split("\n"), hit = null;
      for (var j = 0; j < lines.length; j++) {
        var k = lines[j].indexOf(":");
        if (k > 0 && lines[j].slice(0, k) === id) { hit = lines[j].slice(k + 1); break; }
      }
      if (!hit) { go(null); return; }
      ACC_URLS[id] = b64ToUrl(hit);
      go(ACC_URLS[id]);
    }).catch(function () { go(null); });
  }
  function renderAccents() {
    if (!ACC) { view.innerHTML = top(L("اللهجات", "Accents")) + '<div class="pr-sub">' + L("بيحمّل…", "Loading…") + '</div>'; return; }
    var clips = ACC.clips || [], heard = accHeardCount();
    var html = top(L("اللهجات", "Accents")) +
      '<div class="pr-sub" style="margin-bottom:10px">' + L("نفس الجملة، أصوات من بلاد مختلفة. اسمع الفرق في نفس الكلمات.", "The same sentence in different accents. Listen for what changes.") + '</div>' +
      '<div class="pr-sub" style="margin-bottom:12px">' + L("سمعت ", "Heard ") + frac(heard, clips.length) + '</div>' +
      '<div class="pr-card"><div class="pr-en" dir="ltr" style="font-size:17px;font-weight:600;line-height:1.5">' + esc(ACC.sentence) + '</div></div>';
    for (var i = 0; i < clips.length; i++) {
      var c = clips[i];
      html += '<div class="pr-card"><div class="pr-row" style="align-items:flex-start"><div style="flex:1;min-width:0">' +
        '<div class="pr-name">' + esc(c.name) + ' · ' + esc(c.country) + (accState()[c.id] ? ' ✅' : '') + '</div>' +
        '<div class="pr-sub">' + c.dur + L(" ثانية", " s") + ' · ' + L("صوت بشري", "Human voice") + '</div>' +
        '<div class="pr-sub" style="margin-top:6px">' + esc(c.note) + '</div>' +
        '</div></div>' +
        '<div class="pr-btns" style="margin-top:8px">' +
          '<button class="pr-back" type="button" data-ac="play:' + c.id + '">▶ ' + L("اسمع", "Play") + '</button>' +
          '<button class="pr-back" type="button" data-ac="slow:' + c.id + '">🐢 0.75</button>' +
        '</div></div>';
    }
    html += '<div class="pr-card"><div class="pr-name">' + L("المصدر", "Credits") + '</div>' +
      '<div class="pr-sub">' + esc(ACC.credit) + '</div></div>';
    view.innerHTML = html;
  }
  view.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-ac]") : null;
    if (!el) return;
    var a = el.getAttribute("data-ac"), id = a.split(":")[1];
    if (a.indexOf("play:") === 0) { accPlay(id); return; }
    if (a.indexOf("slow:") === 0) { accPlay(id, 0.75); return; }
  });

  view.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-st]") : null;
    if (!el) return;
    var a = el.getAttribute("data-st");
    if (a.indexOf("gl:") === 0) { var k = +a.slice(3); STCUR.open[k] = STCUR.open[k] ? 0 : 1; renderStory(STCUR.id); return; }
    if (a.indexOf("opt:") === 0) { STCUR.picked = +a.slice(4); renderStory(STCUR.id); return; }
    if (a === "next") { STCUR.qi++; STCUR.picked = -1; renderStory(STCUR.id); return; }
    if (a === "again") { STCUR.qi = 0; STCUR.picked = -1; renderStory(STCUR.id); return; }
  });

  try {
    fetch("shadow.json").then(function (r) { return r.json(); }).then(function (j) {
      SHADOW = j;
      try { if (!view.classList.contains("hidden") && !view.querySelector(".pr-card")) renderHub(); } catch (e) {}
    }).catch(function () {});
  } catch (e) {}
  try {
    fetch("situations.json").then(function (r) { return r.json(); }).then(function (j) {
      SIT = j; DECK = null;
      try { if (!view.classList.contains("hidden") && !view.querySelector(".pr-card")) renderHub(); } catch (e) {}
    }).catch(function () {});
  } catch (e) {}
  try {
    fetch("accents.json").then(function (r) { return r.json(); }).then(function (j) {
      ACC = j;
      try { if (!view.classList.contains("hidden") && !view.querySelector(".pr-card")) renderHub(); } catch (e) {}
    }).catch(function () {});
  } catch (e) {}
  try {
    fetch("stories.json").then(function (r) { return r.json(); }).then(function (j) {
      STORY = j; DECK = null;
      try { if (!view.classList.contains("hidden") && !view.querySelector(".pr-card")) renderHub(); } catch (e) {}
    }).catch(function () {});
  } catch (e) {}

  loadSession();
  readHashSession();
  if (RECOVER) { try { renderReset(); } catch (e) {} }
  if (authUser()) {
    pullPoints();
    /* التقدم اللي على الحساب بينزل هنا أول ما التطبيق يفتح */
    pullState().then(function (changed) {
      try { backfillPoints(); } catch (e) {}
      if (!changed) return;
      try { renderHub(); } catch (e) {}
      try { if (document.querySelector('[data-pr=account]')) renderHub(); } catch (e) {}
    });
    /* الشعلة بتتحدّث على السيرفر مرة كل فتحة، حتى لو مكسبش نقط */
    try { if (nickGet()) boardPush(); } catch (e) {}
  }
  /* أي حفظ على الجهاز وهو داخل بحساب بيترفع لوحده بعد ثانيتين */
  try {
    if (typeof window.writeStore === "function" && !window.__qulhaWS) {
      window.__qulhaWS = 1;
      var _ws0 = window.writeStore;
      window.writeStore = function () { var r = _ws0.apply(this, arguments); try { schedulePush(); } catch (e) {} return r; };
    }
  } catch (e) {}
  try { streakGet(); } catch (e) {}
  try { mountAcctBtn(); } catch (e) {}
  try { mountGreetChip(); } catch (e) {}
  freezeTick();
  /* أول فتح: شاشة الهدف تظهر بعد ما يخلص ترحيب الاسم، مش فوقه */
  function firstRunTrack() {
    /* رابط عميق (?go=shadow-a1-1 مثلًا من يوتيوب): ما نغطيش الحلقة بنافذة الهدف */
    try { if (new URLSearchParams(location.search).get("go")) return; } catch (e) {}
    if (trackNow()) return;
    try { if (localStorage.getItem("qulha.track.skip") === "1") return; } catch (e) {}
    if (document.getElementById("onName")) { setTimeout(firstRunTrack, 700); return; }
    showTrackPicker();
  }
  firstRunTrack();


  /* ---------- إزالة أي اسم شخص من الجُمل اللي بتتحكي على لسانه ---------- */
  (function cleanSampleNames() {
    try {
      if (typeof QUESTIONS === "object" && QUESTIONS) {
        for (var k in QUESTIONS) {
          var arr = QUESTIONS[k];
          if (!arr || !arr.length) continue;
          for (var i = 0; i < arr.length; i++) {
            var it = arr[i];
            if (!it || !it[1]) continue;
            for (var j = 0; j < it[1].length; j++) {
              if (it[1][j] === "My name is Ahmed.") it[1][j] = "Let me introduce myself.";
            }
            if (typeof it[3] === "string" && it[3].indexOf("My name is…") > -1) {
              it[3] = "بنبدأ بتعريف نفسك: Let me introduce myself.";
            }
          }
        }
      }
    } catch (e) {}
    try {
      if (typeof VOCAB !== "undefined" && VOCAB) {
        for (var v = 0; v < VOCAB.length; v++) {
          if (VOCAB[v] && VOCAB[v][2] === "Hello, my name is Ali.") {
            VOCAB[v][2] = "Hello, nice to meet you.";
            VOCAB[v][3] = "أهلاً، تشرفنا.";
          }
        }
      }
    } catch (e) {}
  })();
})();
