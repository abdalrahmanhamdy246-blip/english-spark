/* Qulha Content Plus — preview v282, items 2-4 only.
   Original content. Egyptian-light Arabic explanations.
   NOT a claim of full CEFR qualification; levels are a learning guide only.
   Merge-ready data: no UI, no publishing side effects. */
(function (global) {
  "use strict";

  var META = {
    id: "qulha-content-plus-v282-preview",
    version: "0.1.0-preview",
    items: [2, 3, 4],
    noteAr: "محتوى إضافي للمعاينة: تقوية B2 وC1، اختبارات نهائية أشمل A1-C1، وقصص قراءة واستماع إضافية. المستويات دليل تعلم تقريبي، ومش ادعاء تأهيل CEFR كامل ولا شهادة رسمية.",
    existingAvoidedAr: "اتجنبنا تكرار عناوين موجودة في v281 زي قصص الفيديو الخمسة The Lost Key وThe Surprise Trip وThe Job Interview وThe Decision وThe Last Train، وقصة The Blue Notebook.",
    counts: { b2c1Units: 8, finalExams: 5, stories: 10 }
  };

  function q(question, opts, ans, explAr) {
    return { q: question, opts: opts, ans: ans, explAr: explAr };
  }
  function v(word, ar, example) { return { w: word, ar: ar, example: example }; }

  /* ============ Item 2: B2 / C1 deeper units (4 + 4) ============ */
  var B2C1_UNITS = [
    {
      id: "plus-b2-1", level: "B2", skill: ["reading", "listening", "writing", "discussion"],
      titleEn: "Working From Anywhere: Freedom or Distraction?",
      titleAr: "الشغل عن بُعد: حرية ولا تشتيت؟",
      goalAr: "هتقرأ وتسمع رأيين مختلفين، وتتعلم تعرض مزايا وعيوب من غير ما تبالغ، وتكتب فقرة رأي متوازنة.",
      grammarFocusAr: "روابط التباين: however / although / whereas، والمقارنة: more flexible than, less stressful than.",
      vocab: [
        v("remote work", "الشغل عن بُعد", "Remote work saves commuting time."),
        v("distraction", "تشتيت / مصدر إلهاء", "Noise is a serious distraction."),
        v("flexible", "مرن", "A flexible schedule helps parents."),
        v("productivity", "إنتاجية", "Productivity rose after the change."),
        v("commute", "مشوار الشغل اليومي", "Her commute takes an hour."),
        v("boundary", "حد فاصل", "Set a boundary between work and home."),
        v("in person", "وجهًا لوجه", "Some meetings work better in person."),
        v("on the other hand", "على الجانب التاني", "On the other hand, offices build friendships.")
      ],
      reading: {
        text: "When Salma started working from home, she gained two hours a day. She no longer travelled across the city, and she could start work with a clear head. However, after three months she noticed a problem: her home had become her office, and her office had become her home. Messages arrived at midnight, and she found it hard to stop.\n\nHer manager, Karim, saw the issue differently. For him, remote work was not the problem; unclear rules were. He introduced fixed working hours, one weekly meeting in person, and a simple rule: no work messages after seven in the evening. Within a month, Salma felt the balance return. The lesson was not that remote work is good or bad. The lesson was that freedom needs boundaries.",
        qs: [
          q("What did Salma gain at first?", ["Two hours a day", "A bigger office", "A higher salary", "A new manager"], 0, "كسبت ساعتين في اليوم لأنها بطلت تسافر عبر المدينة."),
          q("What problem appeared after three months?", ["Her computer broke", "Work and home had no boundary", "She lost her job", "Meetings were cancelled"], 1, "المشكلة إن البيت بقى مكتب والمكتب بقى بيت، من غير حد فاصل."),
          q("According to Karim, what was the real problem?", ["Remote work itself", "Salma's attitude", "Unclear rules", "The city traffic"], 2, "كريم شاف إن المشكلة في القواعد غير الواضحة، مش الشغل عن بُعد نفسه."),
          q("What is the main lesson of the text?", ["Offices are always better", "Freedom needs boundaries", "Never answer messages", "Managers should work at home"], 1, "الخلاصة في آخر جملة: الحرية محتاجة حدود.")
        ]
      },
      listening: {
        script: "Interviewer: Do you prefer working from home or from the office? Guest: Honestly, a mix of both. At home I can focus on writing, because it is quiet. But when we plan a new project, I need people around a table. Ideas grow faster when we talk in person. Interviewer: So the place depends on the task? Guest: Exactly. The question is not where you work. The question is what the work needs.",
        qs: [
          q("What does the guest prefer?", ["Only home", "Only the office", "A mix of both", "Working at night"], 2, "قال صراحة: a mix of both."),
          q("Why is home good for writing?", ["It is quiet", "It is cheaper", "Friends visit", "The internet is faster"], 0, "البيت هادي فبيساعد على التركيز في الكتابة."),
          q("When does he need people around a table?", ["When he writes", "When planning a new project", "At lunch", "On Fridays"], 1, "تخطيط مشروع جديد محتاج نقاش وجهًا لوجه.")
        ]
      },
      writing: {
        promptEn: "Write 140-180 words: Is remote work better than working in an office? Give two advantages, one disadvantage, and your opinion.",
        promptAr: "اكتب 140-180 كلمة: هل الشغل عن بُعد أفضل من المكتب؟ اذكر ميزتين وعيب واحد ورأيك.",
        minWords: 140, maxWords: 180,
        rubricAr: ["رأي واضح من أول فقرة", "ميزتان وعيب واحد بأمثلة", "روابط تباين صحيحة (however / although)", "خاتمة بتلخص موقفك من غير تكرار حرفي"],
        outlineAr: ["مقدمة: رأيك في جملة واحدة", "جسم 1: ميزتان + مثال", "جسم 2: عيب + إزاي يتحل", "خاتمة: توصية عملية"]
      },
      discussionAr: ["لو مديرك خيّرك، تختار إيه وليه؟", "إزاي تحط حد بين الشغل وحياتك في البيت؟", "أنهي مهام بتتعمل أحسن وجهًا لوجه؟"]
    },
    {
      id: "plus-b2-2", level: "B2", skill: ["reading", "listening", "writing", "discussion"],
      titleEn: "The Price of Convenience",
      titleAr: "تمن الراحة السريعة",
      goalAr: "هتفهم نص عن تطبيقات التوصيل والاشتراكات، وتتعلم كلمات المال والاختيارات، وتكتب إيميل شكوى مهذب وحازم.",
      grammarFocusAr: "المبني للمجهول في سياق رسمي: was charged / is included، وصيغ مهذبة: I would appreciate it if…",
      vocab: [
        v("convenience", "راحة وسهولة", "We pay extra for convenience."),
        v("subscription", "اشتراك", "The subscription renews monthly."),
        v("fee", "رسوم", "There is a delivery fee."),
        v("refund", "استرداد فلوس", "She asked for a refund."),
        v("charge", "يخصم / يحمّل مبلغ", "They charged my card twice."),
        v("worth it", "يستاهل", "The time saved made it worth it."),
        v("cancel", "يلغي", "You can cancel at any time."),
        v("hidden cost", "تكلفة خفية", "Small fees are a hidden cost.")
      ],
      reading: {
        text: "Ordering food now takes less than a minute. You choose, you pay, and a rider is at your door before you have finished your tea. But convenience has a price, and the price is not always clear. A meal that costs 150 pounds in a restaurant may cost 210 after delivery and service fees.\n\nSubscriptions work the same way. A music app, a video app, a cloud app: each one is cheap alone, but together they quietly take a real part of a monthly salary. The problem is not that these services are bad. Many of them save time and effort. The problem is that we stop noticing. A simple monthly review — what did I use, what did I forget — can save more money than any discount.",
        qs: [
          q("Why can a delivered meal cost more?", ["The food is bigger", "Delivery and service fees are added", "Restaurants charge more at night", "Tea is expensive"], 1, "رسوم التوصيل والخدمة بتزود السعر."),
          q("What is the problem with subscriptions?", ["They are all useless", "Each is cheap but together they add up unnoticed", "They cannot be cancelled", "They need cash"], 1, "كل اشتراك رخيص لوحده، بس مع بعض بياخدوا جزء حقيقي من المرتب من غير ما نلاحظ."),
          q("What does the writer suggest?", ["Never order food", "Delete all apps", "Review subscriptions monthly", "Ask for discounts daily"], 2, "مراجعة شهرية بسيطة: استخدمت إيه ونسيت إيه."),
          q("What is the writer's attitude?", ["Services are evil", "Services can help, but we must notice the cost", "Convenience is free", "Salaries should rise"], 1, "الموقف متوازن: الخدمات مفيدة، بس لازم ننتبه للتكلفة.")
        ]
      },
      listening: {
        script: "Customer service: Good morning, how can I help you? Customer: Hello. I was charged twice for the same order yesterday, and I would like a refund for the second charge. Agent: I am sorry about that. Could you give me the order number? Customer: Yes, it is 4821. Agent: Thank you. I can see the double charge. The refund will reach your card within three working days. Customer: That is fine. Could you also send me a confirmation by email? Agent: Of course. You will receive it today.",
        qs: [
          q("Why did the customer call?", ["To order food", "She was charged twice", "To cancel her card", "To change her address"], 1, "اتخصم منها مرتين لنفس الطلب."),
          q("When will the refund arrive?", ["Today", "Within three working days", "Next month", "Never"], 1, "الاسترداد هيوصل خلال 3 أيام عمل."),
          q("What else did she ask for?", ["A discount", "A free meal", "An email confirmation", "A new card"], 2, "طلبت تأكيد بالإيميل.")
        ]
      },
      writing: {
        promptEn: "Write a polite complaint email (120-160 words) about a double charge. Include the order number, what happened, what you want, and a polite closing.",
        promptAr: "اكتب إيميل شكوى مهذب 120-160 كلمة عن خصم مكرر: رقم الطلب، اللي حصل، طلبك، وخاتمة مهذبة.",
        minWords: 120, maxWords: 160,
        rubricAr: ["موضوع واضح وترحيب مهذب", "حقائق محددة: رقم طلب وتاريخ ومبلغ", "طلب واضح واحد (refund)", "نبرة حازمة من غير إهانة"],
        outlineAr: ["Subject: Refund request — order …", "اللي حصل باختصار", "طلبك والمهلة المتوقعة", "شكر وخاتمة"]
      },
      discussionAr: ["أنهي اشتراك عندك يستاهل فعلًا؟", "إمتى الراحة تستاهل تمنها؟", "راجعت مصاريفك الشهرية قبل كده؟ اكتشفت إيه؟"]
    },
    {
      id: "plus-b2-3", level: "B2", skill: ["reading", "listening", "writing", "discussion"],
      titleEn: "Learning a Skill as an Adult",
      titleAr: "تعلّم مهارة جديدة وانت كبير",
      goalAr: "هتقرأ عن التعلم بعد سن المدرسة، وتفرّق بين الحماس والعادات، وتكتب خطة تعلم واقعية.",
      grammarFocusAr: "used to / be used to / get used to، وشرط واقعي: If you practise daily, you will…",
      vocab: [
        v("skill", "مهارة", "Cooking is a useful skill."),
        v("habit", "عادة", "Small habits beat big plans."),
        v("motivation", "دافع / حماس", "Motivation comes and goes."),
        v("consistent", "ثابت ومستمر", "Be consistent, not perfect."),
        v("progress", "تقدم", "Progress is often slow at first."),
        v("give up", "يستسلم", "Do not give up in week two."),
        v("feedback", "ملاحظات تصحيحية", "Honest feedback helps you improve."),
        v("realistic", "واقعي", "Set a realistic goal.")
      ],
      reading: {
        text: "Many adults believe learning belongs to school, and that after thirty the brain simply stops. Research tells a kinder story. Adults learn differently, not worse. They have experience, clear reasons, and less free time. That last point matters most.\n\nA student can study for three hours. A working father may have twenty minutes after dinner. Twenty minutes, repeated daily, beats three hours once a month, because memory grows through return, not through pressure. The adults who succeed are rarely the most motivated. They are the most consistent. They attach the new skill to an old habit: English with morning tea, drawing after the evening news. Motivation starts the journey; routine finishes it.",
        qs: [
          q("What do many adults wrongly believe?", ["School is fun", "Learning stops after thirty", "Brains need tea", "Skills are cheap"], 1, "بيفتكروا إن التعلم بيقف بعد التلاتين، وده مش صحيح."),
          q("Why can twenty minutes daily beat three hours monthly?", ["Memory grows through return", "Teachers prefer it", "It costs less", "Dinner helps memory"], 0, "الذاكرة بتقوى بالرجوع المتكرر مش بالضغط."),
          q("Who usually succeeds, according to the text?", ["The most motivated", "The youngest", "The most consistent", "The richest"], 2, "الثابتين مش الأكثر حماسًا."),
          q("What strategy is suggested?", ["Study all night", "Attach the skill to an old habit", "Buy expensive courses", "Wait for motivation"], 1, "اربط المهارة الجديدة بعادة قديمة ثابتة.")
        ]
      },
      listening: {
        script: "Host: You learned photography at forty-five. Was it hard to start? Guest: Starting was easy. Continuing was hard. In the first month I took photos every day. In the second month, work got busy and I almost gave up. Host: What saved you? Guest: A friend. Every Friday we sent each other one photo and honest feedback. I did not want to be the one who stopped. Host: So people, not apps? Guest: People. An app cannot be disappointed in you.",
        qs: [
          q("What was hard for the guest?", ["Starting", "Continuing", "Buying a camera", "Finding photos"], 1, "البداية سهلة، الاستمرار هو الصعب."),
          q("What did the friends do every Friday?", ["Met in a cafe", "Sent one photo and feedback", "Bought equipment", "Travelled"], 1, "كل جمعة صورة واحدة وملاحظات صادقة."),
          q("What is the guest's main point?", ["Apps are useless", "People keep you going", "Photography is expensive", "Start young"], 1, "الناس هي اللي بتخليك تكمل.")
        ]
      },
      writing: {
        promptEn: "Write 150-190 words: a realistic 30-day plan to learn a skill you choose. Include daily time, a habit to attach it to, and how you will measure progress.",
        promptAr: "اكتب 150-190 كلمة: خطة 30 يوم واقعية لمهارة تختارها: وقت يومي، عادة تربطها بيها، وإزاي هتقيس تقدمك.",
        minWords: 150, maxWords: 190,
        rubricAr: ["هدف محدد قابل للقياس", "وقت يومي واقعي", "ربط بعادة موجودة", "طريقة قياس تقدم واضحة"],
        outlineAr: ["المهارة وليه اخترتها", "الخطة اليومية", "إزاي هتتعامل مع أيام الكسل", "علامة النجاح بعد 30 يوم"]
      },
      discussionAr: ["أنهي مهارة نفسك تتعلمها؟", "إيه عادة ثابتة في يومك ممكن تربط بيها التعلم؟", "مين ممكن يكون شريك استمرار ليك؟"]
    },
    {
      id: "plus-b2-4", level: "B2", skill: ["reading", "listening", "writing", "discussion"],
      titleEn: "Cities, Heat and Green Streets",
      titleAr: "المدن والحر والشوارع الخضرا",
      goalAr: "هتقرأ نص بيئي عملي، وتتعلم لغة السبب والنتيجة، وتكتب اقتراح تحسين لحيك.",
      grammarFocusAr: "سبب ونتيجة: because of / as a result / leads to، ومقترحات: should / ought to / it would help if…",
      vocab: [
        v("shade", "ضل", "Trees provide shade."),
        v("surface", "سطح", "Dark surfaces absorb heat."),
        v("absorb", "يمتص", "Asphalt absorbs the sun's heat."),
        v("neighbourhood", "حي سكني", "Our neighbourhood needs trees."),
        v("volunteer", "متطوع", "Volunteers planted fifty trees."),
        v("maintain", "يصون / يحافظ على", "Someone must maintain the park."),
        v("as a result", "نتيجة لكده", "As a result, streets feel cooler."),
        v("proposal", "اقتراح رسمي", "They sent a proposal to the council.")
      ],
      reading: {
        text: "On a summer afternoon, two streets in the same city can feel like two different countries. A wide street of black asphalt absorbs the sun all day and gives the heat back at night. A narrow street with old trees stays several degrees cooler, and people walk, shop and talk there.\n\nPlanting trees sounds simple, but cities often plant and forget. A young tree needs water for its first two years, protection from cars, and space for its roots. Where neighbours organise watering in turns, most trees survive. Where nobody is responsible, most die quietly. Green streets are not only a gift from the city. They are a shared job between the city and the people who live there.",
        qs: [
          q("Why is an asphalt street hotter at night?", ["Cars heat it", "It absorbs heat all day and releases it", "Shops open late", "Trees block wind"], 1, "الأسفلت بيمتص حرارة الشمس ويرجع يطلعها بالليل."),
          q("What does a young tree need?", ["Music and light", "Water, protection and root space", "A fence of gold", "Nothing"], 1, "مية أول سنتين وحماية ومساحة للجذور."),
          q("When do most trees survive?", ["When neighbours share watering", "When it rains daily", "When streets are wide", "When cars park near"], 0, "لما الجيران ينظموا الري بالتناوب."),
          q("What is the writer's conclusion?", ["Cities alone must act", "Green streets are a shared job", "Trees are useless", "Move to villages"], 1, "الشوارع الخضرا شغل مشترك بين المدينة والناس.")
        ]
      },
      listening: {
        script: "Reporter: Your street looks different this year. Resident: We planted thirty trees last spring. The council gave us the trees, and each family waters two of them. Reporter: Was it difficult? Resident: The first summer was the test. Two trees died, but twenty-eight survived. Now children play outside in the afternoon, which never happened before. Reporter: What advice would you give other streets? Resident: Start small, share the work, and do not plant more than you can water.",
        qs: [
          q("Who gave the trees?", ["A shop", "The council", "A school", "The reporter"], 1, "المجلس المحلي اداهم الشجر."),
          q("How many trees survived?", ["Thirty", "Two", "Twenty-eight", "None"], 2, "عاش 28 من 30."),
          q("What changed for children?", ["They go to school earlier", "They play outside in the afternoon", "They water trees daily", "They moved away"], 1, "بقوا يلعبوا بره العصر، وده ماكانش بيحصل.")
        ]
      },
      writing: {
        promptEn: "Write a proposal (150-190 words) to improve your street or neighbourhood. State the problem, your idea, who does what, and the expected result.",
        promptAr: "اكتب اقتراح 150-190 كلمة لتحسين شارعك أو حيك: المشكلة، الفكرة، مين يعمل إيه، والنتيجة المتوقعة.",
        minWords: 150, maxWords: 190,
        rubricAr: ["مشكلة محددة بمثال", "فكرة قابلة للتنفيذ", "توزيع مسؤوليات واضح", "نتيجة متوقعة واقعية"],
        outlineAr: ["المشكلة دلوقتي", "الاقتراح", "الأدوار والتكلفة التقريبية", "النتيجة وازاي هنقيسها"]
      },
      discussionAr: ["شارعك محتاج إيه أكتر: ضل، نضافة، ولا أمان؟", "مين مسؤول عن صيانة الأماكن المشتركة؟", "فكرة صغيرة ممكن تبدأ بيها الأسبوع ده؟"]
    },
    {
      id: "plus-c1-1", level: "C1", skill: ["reading", "listening", "writing", "discussion"],
      titleEn: "Attention Is the New Currency",
      titleAr: "الانتباه بقى عملة العصر",
      goalAr: "هتقرأ تحليل عن اقتصاد الانتباه، وتميّز الحجة من المثال، وتكتب مقال رأي بحجة مضادة والرد عليها.",
      grammarFocusAr: "التنازل والرد: Admittedly… / Even so…، وتخفيف الادعاء: tends to / is likely to / arguably.",
      vocab: [
        v("attention", "انتباه", "Attention is limited."),
        v("currency", "عملة", "Data is a kind of currency."),
        v("distract", "يشتت", "Notifications distract us."),
        v("deliberately", "عن قصد", "The app is deliberately addictive."),
        v("outrage", "غضب شديد", "Outrage spreads faster than facts."),
        v("nuance", "فروق دقيقة في المعنى", "Nuance rarely goes viral."),
        v("admittedly", "صحيح إن / للإنصاف", "Admittedly, phones also help us learn."),
        v("even so", "ومع ذلك", "Even so, the cost is real.")
      ],
      reading: {
        text: "Every free app is selling something, and the product is rarely the app itself. What platforms sell is attention: the minutes in which your eyes, and therefore your choices, can be guided. This is why so much online content is engineered to provoke a reaction. Outrage travels further than nuance, and a shocking claim is shared long before a careful correction is read.\n\nAdmittedly, the same tools have given ordinary people a voice that newspapers once controlled. A teacher in a small town can reach students across the world. Even so, the system rewards speed and emotion over accuracy and patience. The question for users is not whether to leave the internet, which for most people is unrealistic. The question is whether we consume deliberately, choosing where our attention goes, or whether we donate it to whoever shouts loudest.",
        qs: [
          q("What do free platforms mainly sell?", ["Apps", "Attention", "Phones", "Newspapers"], 1, "بيبيعوا انتباهك: الدقائق اللي عينك واختياراتك فيها بتتوجه."),
          q("Why does outrage spread?", ["It is always true", "It travels further than nuance", "Teachers share it", "It is slow"], 1, "الغضب بينتشر أبعد من الفروق الدقيقة."),
          q("What benefit does the writer admit?", ["Free phones", "Ordinary people gained a voice", "Faster corrections", "Less emotion"], 1, "الناس العادية بقى ليها صوت كان محتكره الصحف."),
          q("What choice does the writer offer at the end?", ["Leave the internet or suffer", "Consume deliberately or donate attention to the loudest", "Buy newspapers", "Stop teaching"], 1, "تستهلك بوعي أو تتبرع بانتباهك للي بيصرخ أعلى.")
        ]
      },
      listening: {
        script: "Lecturer: We often say we have no time, but the deeper shortage is attention. A person can have a free hour and still feel exhausted, because that hour was broken into forty fragments by messages. Research on task-switching suggests that every switch carries a cost: we return to the original task slower and with more errors. The practical conclusion is modest. You do not need a digital detox holiday. You need protected blocks: one hour, one task, phone in another room. Attention, like money, is easier to save in large notes than in coins.",
        qs: [
          q("What is the deeper shortage, according to the lecturer?", ["Time", "Attention", "Money", "Sleep"], 1, "النقص الأعمق هو الانتباه مش الوقت."),
          q("What does task-switching cause?", ["Faster work", "Slower return and more errors", "Better memory", "Free hours"], 1, "كل تبديل بيكلفك سرعة ودقة."),
          q("What practical step is suggested?", ["A detox holiday", "Protected one-hour blocks", "More messages", "Working at night"], 1, "ساعة محمية لمهمة واحدة والموبايل في أوضة تانية.")
        ]
      },
      writing: {
        promptEn: "Write an opinion essay (220-280 words): 'Social media does more harm than good.' Present your view, a counter-argument, and your response to it.",
        promptAr: "اكتب مقال رأي 220-280 كلمة: «السوشيال ميديا ضررها أكتر من نفعها» — رأيك، حجة مضادة، وردك عليها.",
        minWords: 220, maxWords: 280,
        rubricAr: ["أطروحة دقيقة مش مطلقة", "حجة مضادة معروضة بإنصاف", "رد منطقي مش هجومي", "روابط تنازل وتباين متنوعة"],
        outlineAr: ["مقدمة + أطروحة", "حجتان مؤيدتان بأمثلة", "حجة مضادة + رد", "خاتمة متوازنة"]
      },
      discussionAr: ["انتباهك بيروح فين أكتر حاجة؟", "هل الغضب أسرع من الحقيقة فعلًا؟ مثال؟", "إيه قاعدة واحدة تحمي بيها تركيزك؟"]
    },
    {
      id: "plus-c1-2", level: "C1", skill: ["reading", "listening", "writing", "discussion"],
      titleEn: "What Makes a Translation Faithful?",
      titleAr: "إيه اللي بيخلي الترجمة أمينة؟",
      goalAr: "هتقرأ عن أمانة الترجمة بين الحرف والمعنى، وتتعلم مصطلحات دقيقة، وتترجم فقرة مع تبرير اختياراتك.",
      grammarFocusAr: "أسماء مجردة وتراكيب أكاديمية: the extent to which… / in terms of…، والمبني للمجهول الأكاديمي.",
      vocab: [
        v("faithful", "أمين / وفيّ للأصل", "A faithful translation keeps the meaning."),
        v("literal", "حرفي", "A literal translation can sound strange."),
        v("tone", "نبرة النص", "Keep the tone, not only the words."),
        v("context", "سياق", "Context decides the meaning."),
        v("render", "يترجم / يصيغ بمعنى معين", "How would you render this idiom?"),
        v("idiom", "تعبير اصطلاحي", "Idioms rarely translate word for word."),
        v("audience", "الجمهور المستهدف", "Write for your audience."),
        v("nuance", "ظل معنى دقيق", "Every nuance matters in poetry.")
      ],
      reading: {
        text: "A beginner translator often asks: should I translate the words or the meaning? The honest answer is that the question is badly formed. Words carry meaning, but they also carry tone, rhythm and social signals that a dictionary cannot list. When an English speaker says 'break a leg' before a performance, the faithful Arabic translation is not about legs at all; it is a wish of good luck.\n\nFaithfulness, then, is loyalty to the effect of the original on its first audience, rebuilt for a new audience in a new language. Sometimes that requires staying close to the original structure, as in legal or scientific texts. Sometimes it requires freedom, as in advertising or humour. The skilled translator is not the one who always chooses freedom or always chooses literalness. It is the one who can explain, for each choice, what would have been lost otherwise.",
        qs: [
          q("Why is 'words or meaning' a badly formed question?", ["Dictionaries are short", "Words also carry tone and social signals", "Meaning does not exist", "Audiences dislike questions"], 1, "الكلمات شايلة نبرة وإشارات اجتماعية مش بس معنى قاموسي."),
          q("What is a faithful translation of 'break a leg'?", ["A broken leg", "A wish of good luck", "A medical report", "A dance step"], 1, "هي أمنية بالتوفيق، مش كلام عن رجلين."),
          q("When should a translator stay close to structure?", ["In humour", "In advertising", "In legal or scientific texts", "Never"], 2, "النصوص القانونية والعلمية محتاجة قرب من البنية."),
          q("What defines a skilled translator here?", ["Always literal", "Always free", "Can explain what each choice would lose", "Fastest typing"], 2, "يقدر يبرر كل اختيار وإيه اللي كان هيضيع غير كده.")
        ]
      },
      listening: {
        script: "Translator: The hardest sentences are rarely the long ones. They are the short ones full of culture. A proverb, a joke, a polite refusal — these carry a whole society inside five words. My method is simple. First, I ask what the sentence does, not what it says. Does it warn, comfort, tease, or apologise? Then I look for a sentence in the target language that does the same job, even if its image is completely different. Only at the end do I check the words. Function first, image second, words last.",
        qs: [
          q("Which sentences are hardest for the translator?", ["Long ones", "Short ones full of culture", "Scientific ones", "Questions"], 1, "الجمل القصيرة المليانة ثقافة هي الأصعب."),
          q("What does she ask first?", ["What the sentence says", "What the sentence does", "How long it is", "Who wrote it"], 1, "بتسأل الجملة بتعمل إيه: تحذر، تواسي، تهزر، تعتذر."),
          q("What is her order of priorities?", ["Words, image, function", "Function, image, words", "Image, words, function", "Length first"], 1, "الوظيفة أولًا، الصورة ثانيًا، الكلمات أخيرًا.")
        ]
      },
      writing: {
        promptEn: "Translate this sentence into Arabic in two ways (literal and natural), then write 150-200 words in English explaining what each version gains and loses: 'He opened the door to a new chapter in his life, and never looked back.'",
        promptAr: "ترجم الجملة للعربي بطريقتين (حرفية وطبيعية)، وبعدين اكتب 150-200 كلمة بالإنجليزي تشرح كل نسخة كسبت إيه وخسرت إيه.",
        minWords: 150, maxWords: 200,
        rubricAr: ["ترجمتان مختلفتان فعلًا", "تحليل مكسب وخسارة لكل نسخة", "مصطلحات دقيقة (tone, image, audience)", "توصية مبررة لسياق محدد"],
        outlineAr: ["النسختان", "مقارنة الصورة والنبرة", "أنهي أنسب لأنهي جمهور", "خلاصة"]
      },
      discussionAr: ["مثل عربي صعب يترجم؟ ليه؟", "إمتى الحرفية تبقى خيانة للمعنى؟", "ترجمة الشعر: أمانة لمين؟"]
    },
    {
      id: "plus-c1-3", level: "C1", skill: ["reading", "listening", "writing", "discussion"],
      titleEn: "Habits of Thought: How Experts Decide",
      titleAr: "عادات التفكير: الخبراء بيقرروا إزاي؟",
      goalAr: "هتقرأ عن اتخاذ القرار تحت عدم اليقين، وتتعلم لغة الاحتمالات والحذر العلمي، وتكتب تحليل قرار.",
      grammarFocusAr: "لغة الاحتمال: is likely/unlikely to, may well, tends to، وشرط افتراضي: Had we known…",
      vocab: [
        v("uncertainty", "عدم يقين", "Decisions involve uncertainty."),
        v("evidence", "دليل", "Weigh the evidence carefully."),
        v("bias", "تحيز", "Confirmation bias is common."),
        v("assumption", "افتراض", "Question your assumptions."),
        v("outcome", "نتيجة", "A good decision can have a bad outcome."),
        v("in hindsight", "بعد ما عرفنا النتيجة", "In hindsight, it looks obvious."),
        v("weigh up", "يوازن بين", "Weigh up the risks."),
        v("overconfident", "واثق زيادة عن اللزوم", "Experts can be overconfident.")
      ],
      reading: {
        text: "We judge decisions by their outcomes, which is unfair and misleading. A careful driver can still be hit by another car; a reckless investor can still get lucky. If we only praise good outcomes, we learn to copy luck and call it skill.\n\nExperts in fields like medicine and weather forecasting decide differently. They state probabilities instead of certainties, they record their reasoning before knowing the result, and they review their mistakes without shame. Most importantly, they separate the quality of a decision from the quality of its outcome. A decision is good if, given the evidence available at the time, it was the reasonable choice — even if the world then refused to cooperate. This habit is slow and unglamorous, but it is the only reliable way to actually get better at deciding.",
        qs: [
          q("Why is judging by outcomes misleading?", ["Outcomes are secret", "Luck can reward bad decisions", "Experts hide results", "Drivers are careless"], 1, "الحظ ممكن يكافئ قرار وحش ويعاقب قرار حكيم."),
          q("What do forecasting experts state?", ["Certainties", "Probabilities", "Excuses", "Prices"], 1, "بيقولوا احتمالات مش يقين."),
          q("When is a decision 'good' in this view?", ["When it profits", "When it was reasonable given the evidence at the time", "When everyone agrees", "When it is fast"], 1, "لما يكون الاختيار المعقول حسب الدليل المتاح وقتها."),
          q("What habit is 'slow and unglamorous'?", ["Copying luck", "Separating decision quality from outcome", "Driving carefully", "Investing"], 1, "فصل جودة القرار عن جودة النتيجة.")
        ]
      },
      listening: {
        script: "Doctor: Patients often ask me, 'Are you sure?' The honest answer is that medicine rarely offers certainty. What I can offer is a process. I examine, I test, I consider what else this could be, and I tell you the probabilities as I understand them. If the evidence changes, my advice changes, and that is not weakness. That is the job. A doctor who never changes his mind is not confident. He is simply not listening to new information.",
        qs: [
          q("What can the doctor offer instead of certainty?", ["A process", "A guarantee", "A discount", "Silence"], 0, "بيقدم منهج: فحص واختبار واحتمالات."),
          q("What happens if evidence changes?", ["Advice stays", "Advice changes", "The patient leaves", "Tests stop"], 1, "النصيحة بتتغير مع الدليل، وده مش ضعف."),
          q("How does she describe a doctor who never changes his mind?", ["Confident", "Not listening to new information", "Experienced", "Kind"], 1, "مش واثق، هو بس مش بيسمع للمعلومات الجديدة.")
        ]
      },
      writing: {
        promptEn: "Write 220-280 words analysing a decision you made: what evidence you had, what you assumed, the outcome, and whether the decision itself was good. Use probability language.",
        promptAr: "اكتب 220-280 كلمة تحلل قرار خدته: الدليل اللي كان عندك، افتراضاتك، النتيجة، وهل القرار نفسه كان كويس. استخدم لغة الاحتمالات.",
        minWords: 220, maxWords: 280,
        rubricAr: ["فصل واضح بين القرار والنتيجة", "افتراضات مصرح بيها", "لغة احتمال دقيقة", "درس عملي للمستقبل"],
        outlineAr: ["القرار وسياقه", "الدليل والافتراضات وقتها", "النتيجة", "الحكم على القرار نفسه"]
      },
      discussionAr: ["قرار نتيجته وحشة بس كان صح؟", "إزاي تحمي نفسك من تحيز التأكيد؟", "إمتى تغيير رأيك قوة مش ضعف؟"]
    },
    {
      id: "plus-c1-4", level: "C1", skill: ["reading", "listening", "writing", "discussion"],
      titleEn: "The Future of Small Businesses",
      titleAr: "مستقبل المشاريع الصغيرة",
      goalAr: "هتقرأ عن تحديات المشاريع الصغيرة قدام المنصات الكبيرة، وتتعلم لغة الأعمال، وتكتب خطة تسويق مختصرة.",
      grammarFocusAr: "مقارنة متقدمة: the more…, the more…، وروابط نتيجة: consequently / hence في سياق رسمي.",
      vocab: [
        v("platform", "منصة", "Big platforms control visibility."),
        v("margin", "هامش ربح", "Margins are thin for small shops."),
        v("loyalty", "ولاء العملاء", "Loyalty is built slowly."),
        v("niche", "شريحة متخصصة", "Find a niche you serve well."),
        v("overhead", "مصاريف ثابتة", "Rent is a heavy overhead."),
        v("visibility", "ظهور وانتشار", "Visibility costs money online."),
        v("adapt", "يتكيف", "Small firms adapt faster."),
        v("consequently", "وبالتالي", "Consequently, prices rose.")
      ],
      reading: {
        text: "A small grocery once competed with the shop on the next street. Now it competes with a platform that delivers in twenty minutes, knows every customer's habits, and can afford to lose money for years. The small shop cannot win that game, and pretending otherwise is expensive.\n\nWhat it can win is a different game: trust. The owner who knows that Mrs. Fatma likes her bread warm, who lets a trusted neighbour pay at the end of the month, who stocks the local cheese no platform bothers with — that owner is selling something an algorithm cannot copy. The future of small business is unlikely to be bigger. It is likely to be more personal, more specialised, and more honest about what it cannot do.",
        qs: [
          q("Who does a small grocery compete with now?", ["The next street", "A delivery platform", "Farmers", "Nobody"], 1, "بينافس منصة توصيل سريعة وعارفة عادات العملاء."),
          q("What game can the small shop win?", ["Lowest price", "Trust", "Fastest delivery", "Biggest stock"], 1, "لعبة الثقة والعلاقة الشخصية."),
          q("What can an algorithm not copy, in the text?", ["Warm bread knowledge and personal trust", "Prices", "Delivery", "Cheese"], 0, "معرفة الزبون شخصيًا والثقة المتبادلة."),
          q("What is the predicted future?", ["Bigger shops", "More personal and specialised", "No shops", "Cheaper rent"], 1, "أكتر شخصية وتخصصًا وصدقًا في حدوده.")
        ]
      },
      listening: {
        script: "Owner: People ask why I do not sell everything online. I tried. The platform took a percentage, the packaging cost more than I expected, and customers I had known for years became order numbers. So I changed strategy. Now the shop has a simple page where regulars reserve bread and cheese, and everything else happens face to face. Sales did not explode. They stabilised. For a small business, stable and trusted beats viral and exhausted.",
        qs: [
          q("What problems did online selling bring?", ["Percentages, packaging costs, impersonal customers", "Too many friends", "Cheap rent", "Faster bread"], 0, "نسبة المنصة وتكلفة التغليف وفقدان العلاقة الشخصية."),
          q("What is the new strategy?", ["Sell everything online", "Reserve online, serve face to face", "Close the shop", "Hire influencers"], 1, "حجز بسيط أونلاين والباقي وجهًا لوجه."),
          q("What does she value over going viral?", ["Stable and trusted sales", "Exhaustion", "Order numbers", "Packaging"], 0, "مبيعات ثابتة وموثوقة أحسن من انتشار مرهق.")
        ]
      },
      writing: {
        promptEn: "Write a short marketing plan (220-280 words) for a small local business: its niche, its loyal customers, one online action, one in-person action, and how success will be measured.",
        promptAr: "اكتب خطة تسويق مختصرة 220-280 كلمة لمشروع محلي صغير: شريحته، عملاؤه الأوفياء، خطوة أونلاين، خطوة وجهًا لوجه، وقياس النجاح.",
        minWords: 220, maxWords: 280,
        rubricAr: ["شريحة متخصصة واضحة", "خطوات واقعية بميزانية صغيرة", "توازن أونلاين ووجهًا لوجه", "مؤشر نجاح قابل للقياس"],
        outlineAr: ["المشروع وشريحته", "ليه العملاء يرجعوا", "خطوتان تسويقيتان", "قياس النجاح بعد 3 شهور"]
      },
      discussionAr: ["محل صغير في منطقتك بيكسب ليه؟", "إيه اللي المنصات متقدرش تنسخه؟", "الثقة بتتبني إزاي في البيع؟"]
    }
  ];

  /* ============ Item 3: Final exams A1-C1 (listening/reading/speaking/writing) ============ */
  var FINAL_EXAMS = [
    {
      id: "plus-final-a1", level: "A1", titleAr: "الاختبار النهائي الشامل A1",
      passAr: "النجاح المقترح: 70% على الأقل في الاستماع والقراءة معًا، وإكمال مهمتي الكلام والكتابة بمعاييرهما. ده اختبار تدريبي داخل التطبيق، مش شهادة CEFR رسمية.",
      listening: {
        script: "Hello, my name is Mona. I am twenty-four years old. I live in Assiut with my family. I am a teacher. Every day I get up at six, drink tea, and go to school by bus. In the evening I read a book or watch TV with my sister.",
        qs: [
          q("How old is Mona?", ["Twenty", "Twenty-four", "Forty", "Sixteen"], 1, "قالت: I am twenty-four years old."),
          q("Where does she live?", ["Cairo", "Assiut", "Alexandria", "Luxor"], 1, "ساكنة في أسيوط مع عيلتها."),
          q("What is her job?", ["Doctor", "Student", "Teacher", "Driver"], 2, "هي مدرّسة."),
          q("How does she go to school?", ["By car", "On foot", "By bus", "By train"], 2, "بتروح بالأوتوبيس."),
          q("What does she do in the evening?", ["Works in a shop", "Reads or watches TV", "Plays football", "Cooks for a restaurant"], 1, "بتقرأ أو تتفرج على التلفزيون مع أختها.")
        ]
      },
      reading: {
        text: "Ahmed has a small shop near his house. He opens the shop at nine in the morning and closes it at ten at night. He sells bread, milk, eggs and cheese. His son helps him on Friday. Ahmed likes his work because he knows all his customers.",
        qs: [
          q("Where is Ahmed's shop?", ["Far from his house", "Near his house", "In a school", "Next to a hospital"], 1, "المحل قريب من بيته."),
          q("When does he open?", ["At seven", "At nine in the morning", "At ten at night", "At noon"], 1, "بيفتح تسعة الصبح."),
          q("What does he NOT sell?", ["Bread", "Milk", "Eggs", "Books"], 3, "بيبيع عيش ولبن وبيض وجبنة، مش كتب."),
          q("Who helps him on Friday?", ["His wife", "His son", "His friend", "Nobody"], 1, "ابنه بيساعده يوم الجمعة."),
          q("Why does he like his work?", ["It is easy", "He knows his customers", "He travels a lot", "The shop is big"], 1, "بيحب شغله لأنه يعرف زباينه كلهم.")
        ]
      },
      speaking: [
        { taskEn: "Introduce yourself: name, age, city, job or study, and one hobby. Speak for 45-60 seconds.", taskAr: "عرّف نفسك: الاسم والسن والمدينة والشغل أو الدراسة وهواية واحدة. اتكلم 45-60 ثانية.", rubricAr: ["جمل قصيرة صحيحة بـ am/is/are", "نطق واضح للكلمات الأساسية", "5 معلومات على الأقل"] },
        { taskEn: "Describe your day: when you get up, what you eat, and what you do in the evening.", taskAr: "اوصف يومك: بتصحى إمتى، بتاكل إيه، وبتعمل إيه بالليل.", rubricAr: ["مضارع بسيط مع I", "ترتيب زمني واضح (first, then, in the evening)", "أوقات صحيحة"] },
        { taskEn: "Ask and answer: imagine a friend asks 'Where is the station?' Give simple directions.", taskAr: "تخيل صاحبك بيسأل عن المحطة، واديله وصف طريق بسيط.", rubricAr: ["go straight / turn left/right", "جمل أمر بسيطة", "نقطة علامة واحدة على الأقل"] }
      ],
      writing: [
        { promptEn: "Write 60-80 words about your family: who they are, their jobs, and one thing you do together.", promptAr: "اكتب 60-80 كلمة عن عيلتك: مين هم، شغلهم، وحاجة بتعملوها مع بعض.", minWords: 60, maxWords: 80, rubricAr: ["has/have صح", "حروف كبيرة في أول الجملة وأسماء الأشخاص", "6 جمل على الأقل"] }
      ]
    },
    {
      id: "plus-final-a2", level: "A2", titleAr: "الاختبار النهائي الشامل A2",
      passAr: "النجاح المقترح: 70% في الاستماع والقراءة، وكلام وكتابة بمعاييرهما. اختبار تدريبي، مش شهادة رسمية.",
      listening: {
        script: "Last weekend, Hany travelled to Cairo to visit his cousin. The train was late, so he arrived at eleven instead of nine. On Saturday they visited the museum and ate lunch near the river. Hany bought a gift for his mother, but he forgot his phone charger at his cousin's house. He is going back next month to get it — and to see his cousin again.",
        qs: [
          q("Why did Hany travel to Cairo?", ["For work", "To visit his cousin", "To buy a phone", "For a wedding"], 1, "سافر يزور ابن عمه."),
          q("When did he arrive?", ["At nine", "At eleven", "At noon", "At seven"], 1, "وصل 11 بدل 9 عشان القطر اتأخر."),
          q("What did they do on Saturday?", ["Visited the museum", "Went swimming", "Worked", "Stayed home"], 0, "زاروا المتحف واتغدوا جنب النيل."),
          q("What did Hany forget?", ["His gift", "His wallet", "His phone charger", "His ticket"], 2, "نسي شاحن الموبايل."),
          q("Why is he going back next month?", ["To work", "To get the charger and see his cousin", "To visit the museum again only", "To move to Cairo"], 1, "يرجع ياخد الشاحن ويشوف ابن عمه تاني.")
        ]
      },
      reading: {
        text: "Nour wanted to learn cooking, so she joined a small class near her home. At first, everything was difficult: she cut her finger, burned the rice, and added salt twice. Her teacher laughed and said, 'Every cook has a story like this.' After two months, Nour could make five dishes well. Last Friday she cooked dinner for her whole family, and her father said it was better than restaurant food. Nour smiled. She knew he was being kind — but she also knew she was improving.",
        qs: [
          q("Why did Nour join the class?", ["To teach cooking", "To learn cooking", "To meet friends only", "To work in a restaurant"], 1, "عشان تتعلم الطبخ."),
          q("What went wrong at first?", ["She was late", "She cut her finger and burned rice", "The class closed", "She lost money"], 1, "جرحت صباعها وحرقت الرز وحطت ملح مرتين."),
          q("How many dishes could she make after two months?", ["Two", "Five", "Ten", "One"], 1, "خمس أطباق كويس."),
          q("What did her father say?", ["The food was bad", "It was better than restaurant food", "Cook again tomorrow", "He was not hungry"], 1, "قال أحسن من أكل المطاعم."),
          q("How did Nour feel at the end?", ["Angry", "She knew she was improving", "She wanted to quit", "Embarrassed only"], 1, "عارفة إنها بتتحسن فعلًا.")
        ]
      },
      speaking: [
        { taskEn: "Tell a short story about a trip or a special day last year. Use past simple. Speak 1-2 minutes.", taskAr: "احكي قصة قصيرة عن رحلة أو يوم مميز السنة اللي فاتت بالماضي البسيط، 1-2 دقيقة.", rubricAr: ["أفعال ماضية صحيحة أغلب الوقت", "تسلسل أحداث واضح", "تفاصيل: فين وإمتى ومع مين"] },
        { taskEn: "Compare your city with another city: size, weather, and things to do.", taskAr: "قارن مدينتك بمدينة تانية: الحجم والجو والحاجات اللي تتعمل.", rubricAr: ["comparatives صحيحة (bigger, hotter)", "than في مكانها", "3 مقارنات على الأقل"] },
        { taskEn: "Make plans: what are you going to do next weekend? Give three plans with reasons.", taskAr: "خطط لآخر الأسبوع الجاي: 3 خطط مع أسباب.", rubricAr: ["going to صحيحة", "أسباب بـ because", "أوقات محددة"] }
      ],
      writing: [
        { promptEn: "Write 90-120 words: an email to a friend about your last holiday or a day you enjoyed.", promptAr: "اكتب 90-120 كلمة: إيميل لصاحبك عن آخر إجازة أو يوم استمتعت بيه.", minWords: 90, maxWords: 120, rubricAr: ["ماضي بسيط ثابت", "فقرات منفصلة", "خاتمة ودعوة أو سؤال للصاحب"] }
      ]
    },
    {
      id: "plus-final-b1", level: "B1", titleAr: "الاختبار النهائي الشامل B1",
      passAr: "النجاح المقترح: 70% في الاستماع والقراءة، وكلام وكتابة بمعاييرهما. اختبار تدريبي، مش شهادة رسمية.",
      listening: {
        script: "Presenter: Our guest today started a small bakery with almost no money. How did you do it, Rana? Rana: I began from my home kitchen, selling to neighbours through a messaging group. For six months I saved every pound. Then I rented a tiny shop. Presenter: What was the hardest part? Rana: Saying no. People asked for cakes I could not make well. I learned that a small menu done perfectly is better than a big menu done badly. Presenter: And your advice? Rana: Start smaller than you think, and let happy customers do your advertising.",
        qs: [
          q("Where did Rana start her bakery?", ["A big shop", "Her home kitchen", "A market", "A hotel"], 1, "بدأت من مطبخ بيتها."),
          q("How long did she save before renting?", ["Six weeks", "Six months", "Two years", "One month"], 1, "حوشت ست شهور."),
          q("What was the hardest part?", ["Baking bread", "Saying no to requests", "Renting", "Advertising"], 1, "أصعب حاجة تقول لا لطلبات متقدرش تعملها كويس."),
          q("What does she believe about menus?", ["Big menus are better", "A small menu done perfectly is better", "Menus are useless", "Copy other bakeries"], 1, "قائمة صغيرة متقنة أحسن من كبيرة ضعيفة."),
          q("What is her advice?", ["Borrow a lot", "Start smaller and let customers advertise", "Hire many workers", "Sell everything"], 1, "ابدأ أصغر مما تتخيل وخلي الزباين السعداء يعلنوا لك.")
        ]
      },
      reading: {
        text: "Cities are often blamed for making people lonely, yet loneliness is not simply a matter of numbers. A village can be lonely for a young person whose friends have left, while a city street with a familiar grocer, a busy cafe and neighbours who greet each other can feel like a community.\n\nResearchers who study happiness keep finding the same pattern: what protects people is not the size of the place but the number of weak, friendly connections — the baker who knows your order, the guard you joke with, the neighbour you nod to. These small contacts tell the brain, several times a day, that you belong somewhere. Building them costs little: learn names, greet first, and become a regular somewhere. Belonging, it turns out, is often a habit before it is a feeling.",
        qs: [
          q("What is the writer's main point?", ["Cities are lonely", "Belonging depends on friendly connections, not place size", "Villages are always happy", "Cafes cure loneliness"], 1, "الانتماء معتمد على علاقات ودودة صغيرة مش حجم المكان."),
          q("What are 'weak, friendly connections'?", ["Family only", "Small daily contacts like a grocer or guard", "Online followers", "Work meetings"], 1, "اتصالات يومية صغيرة: بقال يعرف طلبك، حارس بتهزر معاه."),
          q("What do these contacts tell the brain?", ["To work harder", "That you belong somewhere", "To move city", "To spend money"], 1, "بيقولوا للمخ إنك منتمي لمكان ما."),
          q("Which action is suggested?", ["Move to a village", "Learn names and greet first", "Avoid neighbours", "Change cafes daily"], 1, "احفظ الأسامي وسلّم الأول وبقى زبون دائم في مكان."),
          q("What does the last sentence mean?", ["Feelings come first", "Belonging often starts as a repeated habit", "Habits are feelings", "Community is impossible"], 1, "الانتماء غالبًا عادة متكررة قبل ما يبقى إحساس.")
        ]
      },
      speaking: [
        { taskEn: "Give your opinion: Is it better to live in a big city or a small town? Give reasons and an example. Speak 2 minutes.", taskAr: "قول رأيك: مدينة كبيرة ولا بلد صغيرة؟ أسباب ومثال، دقيقتين.", rubricAr: ["رأي واضح + سببين", "مثال شخصي أو واقعي", "روابط: because / however / for example"] },
        { taskEn: "Describe a problem you solved recently and what you learned from it.", taskAr: "اوصف مشكلة حليتها قريب واتعلمت منها إيه.", rubricAr: ["ماضي ومضارع تام في أماكنهم", "خطوات الحل مرتبة", "درس مستفاد واضح"] },
        { taskEn: "Role-play: you received a damaged product. Call the shop, explain, and agree on a solution.", taskAr: "تمثيل: وصلك منتج تالف، كلم المحل واشرح واتفق على حل.", rubricAr: ["أدب وحزم معًا", "وصف المشكلة بدقة", "اقتراح حل وقبول/رفض مهذب"] }
      ],
      writing: [
        { promptEn: "Write 150-190 words: 'Learning English as an adult: difficulties and solutions.' Give two difficulties and practical solutions.", promptAr: "اكتب 150-190 كلمة: تعلم الإنجليزي وانت كبير — صعوبتان وحلول عملية.", minWords: 150, maxWords: 190, rubricAr: ["مقدمة وخاتمة", "صعوبة + حل لكل فقرة", "أمثلة عملية مش شعارات"] }
      ]
    },
    {
      id: "plus-final-b2", level: "B2", titleAr: "الاختبار النهائي الشامل B2",
      passAr: "النجاح المقترح: 70% في الاستماع والقراءة، وكلام وكتابة بمعاييرهما. اختبار تدريبي داخل التطبيق، مش تأهيل CEFR رسمي.",
      listening: {
        script: "Host: Companies keep announcing four-day weeks. Does the evidence support them? Researcher: With caution. In trials, most firms reported stable or higher productivity, mainly because meetings shrank and people protected their focus. But there is a catch: the trials attracted companies already well managed. Host: So it may not work everywhere? Researcher: Exactly. A four-day week does not fix chaos; it exposes it. If your processes are clear, the extra day is a gift. If they are not, it is simply one less day to be confused in.",
        qs: [
          q("What did most trial firms report?", ["Lower productivity", "Stable or higher productivity", "More meetings", "Staff resignations"], 1, "إنتاجية ثابتة أو أعلى."),
          q("Why did productivity hold up?", ["Longer hours", "Shorter meetings and protected focus", "New computers", "Fewer customers"], 1, "اجتماعات أقصر وتركيز محمي."),
          q("What is the 'catch' about trials?", ["They were secret", "Well-managed firms volunteered", "Workers refused", "No data existed"], 1, "الشركات المنظمة أصلًا هي اللي تطوعت."),
          q("What does a four-day week do to chaos?", ["Fixes it", "Exposes it", "Hides it", "Pays for it"], 1, "بيكشف الفوضى مش بيصلحها."),
          q("What is the researcher's overall stance?", ["Strongly against", "Cautiously conditional", "Uninterested", "Certain it always works"], 1, "موقف حذر ومشروط بجودة الإدارة.")
        ]
      },
      reading: {
        text: "The debate about homework usually produces more heat than light, partly because both sides use the same word for different things. For a seven-year-old, homework may mean twenty minutes of reading with a parent — an activity with clear benefits. For a sixteen-year-old, it may mean three hours of repetitive exercises after a full school day, with far less certain value.\n\nA more useful question than 'homework: yes or no?' is 'which homework, for whom, and at what cost?' Practice that is short, targeted and quickly checked tends to help. Work that is long, vague and returned a week later mainly teaches endurance — and sometimes resentment. Schools that redesigned homework around feedback rather than volume reported something interesting: students complained less, parents argued less, and results did not fall. The lesson is not that effort does not matter. It is that effort, like medicine, has a dose.",
        qs: [
          q("Why is the homework debate confusing?", ["No research exists", "One word covers very different activities", "Parents refuse to talk", "Schools hide results"], 1, "كلمة واحدة بتغطي أنشطة مختلفة تمامًا حسب السن."),
          q("Which homework tends to help?", ["Long and vague", "Short, targeted, quickly checked", "Returned after a week", "Repetitive for hours"], 1, "قصير ومحدد وبيتصحح بسرعة."),
          q("What can bad homework teach?", ["Endurance and resentment", "Reading", "Teamwork", "Creativity"], 0, "بيعلّم التحمل وأحيانًا النفور."),
          q("What happened when schools redesigned homework?", ["Results fell", "Complaints fell and results held", "Parents argued more", "Students quit"], 1, "الشكاوى قلت والنتائج ما وقعتش."),
          q("What does 'effort has a dose' mean?", ["Effort is medicine you buy", "Amount matters; more is not always better", "Never make effort", "Doses are for doctors"], 1, "المقدار مهم، والأكتر مش دايمًا أحسن.")
        ]
      },
      speaking: [
        { taskEn: "Discuss: Should schools give less homework? Present both sides, then your view. Speak 2-3 minutes.", taskAr: "ناقش: هل المدارس تقلل الواجب؟ اعرض الجانبين وبعدين رأيك، 2-3 دقائق.", rubricAr: ["جانبان معروضان بإنصاف", "موقف شخصي مبرر", "روابط تباين وتنازل متنوعة"] },
        { taskEn: "Present a proposal to improve your workplace or study routine, with costs and benefits.", taskAr: "اعرض اقتراح لتحسين شغلك أو مذاكرتك مع التكلفة والفايدة.", rubricAr: ["بنية عرض واضحة", "أرقام أو أمثلة محددة", "رد على اعتراض متوقع"] },
        { taskEn: "Summarise a film, book or article you know, and explain why it matters.", taskAr: "لخص فيلم أو كتاب أو مقال تعرفه واشرح أهميته.", rubricAr: ["تلخيص من غير حرق زائد", "تمييز رأيك عن المحتوى", "مفردات دقيقة متنوعة"] }
      ],
      writing: [
        { promptEn: "Write 200-250 words: 'A four-day working week would benefit society.' Discuss both sides and give your opinion.", promptAr: "اكتب 200-250 كلمة: أسبوع شغل 4 أيام هيفيد المجتمع — ناقش الجانبين وقول رأيك.", minWords: 200, maxWords: 250, rubricAr: ["أطروحة واضحة", "حجج للجانبين بأمثلة", "خاتمة بموقف مبرر", "تنوع تراكيب ومفردات"] }
      ]
    },
    {
      id: "plus-final-c1", level: "C1", titleAr: "الاختبار النهائي الشامل C1",
      passAr: "النجاح المقترح: 70% في الاستماع والقراءة، وكلام وكتابة بمعاييرهما. اختبار تدريبي متقدم داخل التطبيق، مش شهادة CEFR رسمية ولا تأهيل كامل.",
      listening: {
        script: "Historian: We tend to imagine that people in the past were simply less informed than us. In some ways the opposite is true. A nineteenth-century merchant read long letters, memorised prices across three ports, and followed politics in two languages. What he lacked was not intelligence or even information; it was speed. Our advantage is velocity, and velocity has a price: we react before we understand. Perhaps the skill our century most needs to relearn is not access to knowledge, which we have in abundance, but the patience to sit with a question before demanding an answer.",
        qs: [
          q("What assumption does the historian challenge?", ["Merchants were rich", "Past people were simply less informed", "Letters were short", "Politics is new"], 1, "بيتحدى افتراض إن ناس زمان كانوا أقل معرفة ببساطة."),
          q("What did the merchant lack?", ["Intelligence", "Speed", "Languages", "Memory"], 1, "اللي ناقصه السرعة مش الذكاء."),
          q("What is our advantage and its price?", ["Access; boredom", "Velocity; reacting before understanding", "Memory; forgetting", "Letters; cost"], 1, "ميزتنا السرعة وتمنها رد الفعل قبل الفهم."),
          q("What skill should we relearn?", ["Memorising prices", "Patience with questions", "Writing letters", "Speaking two languages"], 1, "الصبر على السؤال قبل طلب الإجابة."),
          q("What is the speaker's tone?", ["Mocking the past", "Reflective and balanced", "Angry at technology", "Purely factual"], 1, "نبرة تأملية متوازنة.")
        ]
      },
      reading: {
        text: "There is a particular kind of failure that successful organisations are prone to: they keep refining what once worked, long after the world that rewarded it has changed. The video rental chain that perfected its late-fee system while customers migrated online is the textbook case, but the pattern is older and wider. Competence itself becomes a trap, because every improvement to the old model raises the cost of abandoning it.\n\nEscaping the trap rarely begins with a grand strategy. It begins with a protected experiment: a small team, a modest budget, and permission to cannibalise the very product that pays everyone's salary. Most such experiments fail, which is precisely their value; they purchase information about the future at a price the organisation can afford. The alternative — waiting until the evidence is undeniable — usually means waiting until it is too late to act on it. In changing environments, the question is not whether to experiment, but whether your experiments are cheap enough to survive being wrong.",
        qs: [
          q("What failure are successful organisations prone to?", ["Hiring too fast", "Refining what once worked after the world changed", "Spending on research", "Listening to customers"], 1, "يفضلوا يطوّروا اللي نجح زمان بعد ما الدنيا اتغيرت."),
          q("Why does competence become a trap?", ["Skills decay", "Improving the old model raises the cost of abandoning it", "Workers resist", "Customers leave silently"], 1, "كل تحسين للنموذج القديم بيزود تكلفة تركه."),
          q("How does escape usually begin?", ["A grand strategy", "A protected small experiment", "Firing managers", "Waiting for proof"], 1, "تجربة صغيرة محمية بفريق وميزانية محدودة."),
          q("Why are failed experiments valuable?", ["They punish staff", "They buy information about the future cheaply", "They impress investors", "They save salaries"], 1, "بيشتروا معلومة عن المستقبل بسعر محتمل."),
          q("What is the closing question?", ["Whether to experiment", "Whether experiments are cheap enough to survive being wrong", "Whether to hire", "Whether evidence matters"], 1, "السؤال مش نجرب ولا لا، السؤال تجاربنا رخيصة كفاية تتحمل الغلط؟")
        ]
      },
      speaking: [
        { taskEn: "Argue for or against: 'Speed of information has made public debate worse.' Address a counter-argument. Speak 3 minutes.", taskAr: "ناظر مع أو ضد: سرعة المعلومات سوّأت النقاش العام، ورد على حجة مضادة، 3 دقائق.", rubricAr: ["أطروحة دقيقة مؤهلة", "حجة مضادة قوية ورد عليها", "لغة تخفيف واحتمال مناسبة", "أمثلة محددة مش شعارات"] },
        { taskEn: "Explain a complex idea from your field to a non-specialist, then answer an imagined difficult question.", taskAr: "اشرح فكرة معقدة من مجالك لغير متخصص، وبعدين جاوب سؤال صعب متخيل.", rubricAr: ["تبسيط من غير تشويه", "تشبيه أو مثال موضح", "اعتراف بحدود الشرح"] },
        { taskEn: "Negotiate: you want a deadline extension from a manager who is under pressure. Reach a workable agreement.", taskAr: "تفاوض: عايز تمديد مهلة من مدير مضغوط، واوصل لاتفاق عملي.", rubricAr: ["فهم مصلحة الطرف التاني", "عروض مشروطة (If…, then…)", "اتفاق محدد بمواعيد"] }
      ],
      writing: [
        { promptEn: "Write 260-320 words: 'Organisations fail not from ignorance but from refining yesterday's success.' Discuss with examples.", promptAr: "اكتب 260-320 كلمة: المؤسسات بتفشل مش من الجهل لكن من تطوير نجاح امبارح — ناقش بأمثلة.", minWords: 260, maxWords: 320, rubricAr: ["تحليل مش سرد فقط", "أمثلة موظفة في الحجة", "تراكيب أكاديمية متنوعة", "خاتمة بتعميم حذر"] },
        { promptEn: "Write a formal email (150-190 words) proposing a small protected experiment at work or university, with budget, timeline and success criteria.", promptAr: "اكتب إيميل رسمي 150-190 كلمة تقترح فيه تجربة صغيرة محمية في شغل أو جامعة: ميزانية وجدول ومعايير نجاح.", minWords: 150, maxWords: 190, rubricAr: ["نبرة رسمية ثابتة", "أرقام ومواعيد محددة", "مخاطر وبدائل مذكورة"] }
      ]
    }
  ];

  /* ============ Item 4: Extra stories per level (2 x A1-C1 = 10) ============ */
  var STORIES = [
    {
      id: "plus-story-a1-1", level: "A1", titleEn: "The Morning Market", titleAr: "سوق الصبح",
      text: "Sara goes to the market every Friday morning. She buys tomatoes, bread and cheese. The old man at the bread shop smiles and says, 'Good morning, Sara!' She buys an extra loaf for her neighbour, Um Ahmed, because Um Ahmed is sick today. On the way home, Sara meets her friend Laila. They drink tea together and talk about their week. Sara likes Fridays. The market is busy, the bread is warm, and her heart is happy.",
      listeningScript: "Sara goes to the market every Friday morning. She buys tomatoes, bread and cheese. She buys an extra loaf for her sick neighbour. Then she drinks tea with her friend Laila.",
      vocab: [v("market", "سوق", "The market is busy."), v("loaf", "رغيف", "A loaf of bread."), v("neighbour", "جار / جارة", "My neighbour is kind."), v("extra", "إضافي / زيادة", "An extra loaf."), v("sick", "تعبان / مريض", "She is sick today."), v("warm", "دافئ", "The bread is warm.")],
      qs: [
        q("When does Sara go to the market?", ["Every Monday", "Every Friday morning", "At night", "On Sunday"], 1, "كل جمعة الصبح."),
        q("What does she buy?", ["Rice and fish", "Tomatoes, bread and cheese", "Books", "Clothes"], 1, "طماطم وعيش وجبنة."),
        q("Why does she buy an extra loaf?", ["For her neighbour who is sick", "For Laila", "She is very hungry", "It is free"], 0, "لجارتها التعبانة."),
        q("Who does she drink tea with?", ["Um Ahmed", "The old man", "Laila", "Her sister"], 2, "مع صاحبتها ليلى.")
      ],
      shadowing: ["Sara goes to the market every Friday morning.", "She buys tomatoes, bread and cheese.", "The bread is warm, and her heart is happy."]
    },
    {
      id: "plus-story-a1-2", level: "A1", titleEn: "A Busy Day at the Clinic", titleAr: "يوم زحمة في العيادة",
      text: "Dr. Karim works in a small clinic. Today many people come. A boy has a fever. An old woman has a pain in her back. A young man has a bad cough. Dr. Karim listens to everyone and gives them medicine. At two o'clock he is tired and hungry, but a little girl gives him a drawing of a sun. He puts it on the wall and smiles. 'Thank you,' he says. 'Now I have energy again.'",
      listeningScript: "Dr. Karim works in a small clinic. A boy has a fever, an old woman has back pain, and a young man has a cough. A little girl gives him a drawing of a sun.",
      vocab: [v("clinic", "عيادة", "A small clinic."), v("fever", "سخونية / حمى", "The boy has a fever."), v("pain", "ألم", "A pain in her back."), v("cough", "كحة", "A bad cough."), v("medicine", "دواء", "Take this medicine."), v("drawing", "رسمة", "A drawing of a sun.")],
      qs: [
        q("Where does Dr. Karim work?", ["A school", "A small clinic", "A market", "A hospital in Cairo"], 1, "في عيادة صغيرة."),
        q("What does the boy have?", ["A cough", "A fever", "Back pain", "A drawing"], 1, "الولد عنده سخونية."),
        q("How does Dr. Karim feel at two o'clock?", ["Happy and full", "Tired and hungry", "Angry", "Sleepy only"], 1, "تعبان وجعان."),
        q("What does the little girl give him?", ["Medicine", "Tea", "A drawing of a sun", "Money"], 2, "رسمة شمس.")
      ],
      shadowing: ["Dr. Karim works in a small clinic.", "He listens to everyone.", "Now I have energy again."]
    },
    {
      id: "plus-story-a2-1", level: "A2", titleEn: "The Bicycle Repair Shop", titleAr: "ورشة تصليح العجل",
      text: "When Mahmoud was sixteen, he worked in his uncle's bicycle shop every summer. His uncle could fix anything, but he never explained how. 'Watch,' he always said. So Mahmoud watched: how to listen to a wheel, how to feel a loose chain, how to be patient with a rusty screw. Years later, Mahmoud opened his own shop. On the first day, a nervous boy brought a broken bicycle and asked, 'Can you teach me?' Mahmoud smiled and remembered his uncle. 'Watch first,' he said. 'Then you try.'",
      listeningScript: "Mahmoud worked in his uncle's bicycle shop every summer. His uncle never explained; he only said, 'Watch.' Years later Mahmoud opened his own shop and taught a boy the same way.",
      vocab: [v("repair", "يصلح", "Repair the bicycle."), v("loose", "سايب / مش مربوط كويس", "A loose chain."), v("chain", "جنزير / سلسلة", "The bicycle chain."), v("rusty", "مصدي", "A rusty screw."), v("patient", "صبور", "Be patient."), v("nervous", "متوتر", "A nervous boy.")],
      qs: [
        q("Where did Mahmoud work in summer?", ["A bakery", "His uncle's bicycle shop", "A school", "A farm"], 1, "في ورشة عجل عمه."),
        q("How did his uncle teach?", ["With books", "He said 'Watch'", "With videos", "He never let him touch anything"], 1, "كان بيقول: اتفرج."),
        q("What did Mahmoud learn to feel?", ["A loose chain", "Hot bread", "Rain", "Music"], 0, "يحس بالجنزير السايب."),
        q("What did Mahmoud say to the boy?", ["Go away", "Watch first, then you try", "Pay first", "Come tomorrow"], 1, "اتفرج الأول وبعدين جرب.")
      ],
      shadowing: ["His uncle could fix anything.", "Watch first, then you try.", "He learned to be patient."]
    },
    {
      id: "plus-story-a2-2", level: "A2", titleEn: "Rain Over the Village", titleAr: "مطر على القرية",
      text: "The village waited for rain for three months. The fields were dry, and the farmers looked at the sky every evening. One Thursday, dark clouds came from the west. Children ran outside and opened their arms. The rain fell all night, softly at first, then strongly. In the morning, the air smelled clean, and small green plants were already pushing through the wet earth. Old Hajja Zainab laughed and said, 'The earth was only sleeping. Now it is awake.'",
      listeningScript: "The village waited for rain for three months. One Thursday dark clouds came, and rain fell all night. In the morning, small green plants pushed through the wet earth.",
      vocab: [v("field", "حقل / غيط", "The fields were dry."), v("cloud", "سحابة", "Dark clouds."), v("softly", "بهدوء / بخفة", "Rain fell softly."), v("earth", "الأرض / التربة", "Wet earth."), v("awake", "صاحي", "Now it is awake."), v("smell", "ريحة / يشم", "The air smelled clean.")],
      qs: [
        q("How long did the village wait for rain?", ["Three weeks", "Three months", "One year", "Three days"], 1, "تلات شهور."),
        q("When did the clouds come?", ["Monday", "Thursday", "Friday night", "Sunday"], 1, "يوم الخميس."),
        q("What did children do?", ["Stayed inside", "Ran outside and opened their arms", "Cried", "Slept"], 1, "جريوا بره وفتحوا دراعاتهم."),
        q("What did Hajja Zainab say?", ["The earth is dead", "The earth was sleeping, now it is awake", "Rain is bad", "Plant tomorrow"], 1, "الأرض كانت نايمة ودلوقتي صحيت.")
      ],
      shadowing: ["The fields were dry.", "The rain fell all night.", "Now the earth is awake."]
    },
    {
      id: "plus-story-b1-1", level: "B1", titleEn: "The Night Shift Librarian", titleAr: "أمين مكتبة الوردية الليلية",
      text: "Youssef worked the night shift at the university library, from ten in the evening until six in the morning. Most people thought the job was lonely, but Youssef knew its secret population: medical students before exams, a poet who wrote only after midnight, and an elderly professor who read history to fall asleep. He learned their habits and quietly helped: a chair near the heater for the professor, silence in the corner for the poet, extra time for the students. When he retired after twenty years, the library gave him a small party. The poet read a poem about a man who guarded other people's dreams. Youssef cried, then laughed. 'I only shelved books,' he said. Nobody believed him.",
      listeningScript: "Youssef worked nights at the university library for twenty years. He quietly helped students, a poet, and an old professor. At his retirement party, the poet read a poem about him.",
      vocab: [v("shift", "وردية", "The night shift."), v("lonely", "وحيد / بيحس بالوحدة", "A lonely job."), v("habit", "عادة", "Their habits."), v("heater", "دفاية", "Near the heater."), v("retire", "يطلع معاش", "He retired after twenty years."), v("shelve", "يرص الكتب على الرف", "I only shelved books.")],
      qs: [
        q("When did Youssef work?", ["Mornings", "Ten at night to six in the morning", "Weekends only", "Afternoons"], 1, "من عشرة بالليل لستة الصبح."),
        q("Who used the library at night?", ["Children", "Students, a poet and a professor", "Tourists", "Nobody"], 1, "طلبة وشاعر وأستاذ كبير."),
        q("How did he help the professor?", ["Gave him books", "A chair near the heater", "Wrote his lectures", "Drove him home"], 1, "كرسي جنب الدفاية."),
        q("What was the poem about?", ["Books", "A man who guarded other people's dreams", "The university", "Retirement money"], 1, "راجل بيحرس أحلام الناس.")
      ],
      shadowing: ["Most people thought the job was lonely.", "He learned their habits and quietly helped.", "I only shelved books, he said."]
    },
    {
      id: "plus-story-b1-2", level: "B1", titleEn: "A Garden on the Roof", titleAr: "جنينة على السطح",
      text: "When the price of vegetables rose again, Hala looked at her empty roof and had an idea. She bought old boxes, soil from a nursery, and seeds for tomatoes, mint and peppers. Her neighbours laughed: 'A farm in the sky?' But Hala watered every morning before work, and in six weeks green lines covered the roof. Soon neighbours were asking for mint, then for advice, then for boxes of their own. By summer, five roofs on the street had gardens. Hala still buys vegetables from the market, but now she smiles at the prices. 'Some of my food,' she says, 'grows above my head.'",
      listeningScript: "Hala planted tomatoes, mint and peppers in boxes on her roof. Neighbours laughed at first, then asked for advice. By summer, five roofs on the street had gardens.",
      vocab: [v("roof", "سطح", "A garden on the roof."), v("soil", "تربة", "Soil from a nursery."), v("seed", "بذرة", "Tomato seeds."), v("mint", "نعناع", "Fresh mint."), v("nursery", "مشتل", "A plant nursery."), v("advice", "نصيحة", "Ask for advice.")],
      qs: [
        q("Why did Hala start the garden?", ["Vegetable prices rose", "She was bored", "A school project", "Her neighbours asked"], 0, "أسعار الخضار غليت."),
        q("What did she plant?", ["Rice and wheat", "Tomatoes, mint and peppers", "Trees", "Flowers only"], 1, "طماطم ونعناع وفلفل."),
        q("How did neighbours react at first?", ["They helped", "They laughed", "They were angry", "They called the police"], 1, "ضحكوا وقالوا مزرعة في السما."),
        q("What happened by summer?", ["Hala stopped", "Five roofs had gardens", "Prices fell", "The roof broke"], 1, "خمس أسطح بقى عليها جناين.")
      ],
      shadowing: ["She watered every morning before work.", "Some of my food grows above my head.", "Green lines covered the roof."]
    },
    {
      id: "plus-story-b2-1", level: "B2", titleEn: "The Translator's Notebook", titleAr: "دفتر المترجم",
      text: "For thirty years, Ustaz Adel translated contracts, certificates and court papers in a small office above a bookshop. Clients trusted him because he was precise, but his real treasure was a worn notebook nobody was allowed to touch. In it he recorded the phrases that dictionaries got wrong: how officials actually spoke, which polite formula softened a refusal, where a literal translation would accidentally insult a judge. When his daughter, also a translator, finally inherited the notebook, she found a note on the last page: 'Language is not what people say. It is what they mean to do to each other with words. Translate that.' She still opens the notebook before difficult jobs, not for answers, but for the reminder.",
      listeningScript: "Ustaz Adel translated legal papers for thirty years. His treasure was a notebook of phrases dictionaries got wrong. His daughter inherited it, with a note about translating what people mean to do with words.",
      vocab: [v("precise", "دقيق", "A precise translation."), v("worn", "مهترئ من الاستعمال", "A worn notebook."), v("formula", "صيغة جاهزة", "A polite formula."), v("soften", "يخفف حدة", "Soften a refusal."), v("inherit", "يرث", "She inherited the notebook."), v("reminder", "تذكرة / تنبيه", "A useful reminder.")],
      qs: [
        q("What did Ustaz Adel translate?", ["Novels", "Contracts, certificates and court papers", "Songs", "Advertisements"], 1, "عقود وشهادات وأوراق محكمة."),
        q("What was in the notebook?", ["Clients' phone numbers", "Phrases dictionaries got wrong", "His salary records", "Poems"], 1, "عبارات القواميس بتغلط فيها."),
        q("What was the note's message?", ["Translate words exactly", "Translate what people mean to do with words", "Never trust clients", "Buy better dictionaries"], 1, "ترجم قصد الناس من كلامهم."),
        q("Why does his daughter open the notebook?", ["For exact answers", "For the reminder", "To sell it", "To copy it"], 1, "عشان التذكرة مش الإجابات الجاهزة.")
      ],
      shadowing: ["Clients trusted him because he was precise.", "Translate what they mean to do with words.", "She opens the notebook before difficult jobs."]
    },
    {
      id: "plus-story-b2-2", level: "B2", titleEn: "Two Cafes, One Street", titleAr: "قهوتين في شارع واحد",
      text: "For decades, Cafe El Nil and Cafe El Salam faced each other across the same narrow street, serving the same tea to the same neighbourhood. When a modern coffee chain opened at the corner with bright lights and fast Wi-Fi, both owners feared the end. Instead, something unexpected happened. Students came for the Wi-Fi, discovered the old cafes' cheaper tea and slower afternoons, and began to divide their loyalty: laptops at the chain in the morning, dominoes and conversation at the old cafes in the evening. The two old rivals, united by a common threat, even started sharing a delivery boy. The street did not choose between old and new. It learned to hold both.",
      listeningScript: "Two old cafes feared a new coffee chain. Instead, students used the chain in the morning and the old cafes in the evening. The street learned to hold both old and new.",
      vocab: [v("decade", "عقد / عشر سنين", "For decades."), v("rival", "منافس", "Old rivals."), v("loyalty", "ولاء", "Divide their loyalty."), v("threat", "تهديد", "A common threat."), v("unexpected", "غير متوقع", "Something unexpected happened."), v("divide", "يقسم / يوزع", "Divide their time.")],
      qs: [
        q("What did the two cafe owners fear?", ["Rain", "The new coffee chain would end them", "Each other", "Higher rent only"], 1, "خافوا السلسلة الجديدة تنهيهم."),
        q("What did students do?", ["Abandoned old cafes", "Used the chain mornings, old cafes evenings", "Stopped drinking tea", "Opened a cafe"], 1, "قسموا ولاءهم بين الجديد والقديم."),
        q("What did the old rivals start sharing?", ["A kitchen", "A delivery boy", "Customers' bills", "A sign"], 1, "بقوا يتشاركوا صبي توصيل."),
        q("What is the story's conclusion?", ["New always wins", "The street learned to hold both", "Old cafes closed", "Wi-Fi is bad"], 1, "الشارع اتعلم يحتوي القديم والجديد معًا.")
      ],
      shadowing: ["Both owners feared the end.", "The street learned to hold both.", "United by a common threat."]
    },
    {
      id: "plus-story-c1-1", level: "C1", titleEn: "The Archivist of Small Hours", titleAr: "أرشيفي الساعات الصغيرة",
      text: "Nadia catalogued the letters of a famous novelist, thousands of them, in a basement archive that smelled of paper and dust. Scholars wanted the letters about politics and fame. Nadia found herself lingering over the others: apologies for missed dinners, instructions for watering plants, a shopping list with 'courage' written at the bottom and then crossed out. She began to suspect that a life is not archived in its declarations but in its errands. When the exhibition opened, she placed one small letter at the entrance, in which the novelist, at the height of his fame, wrote to his sister: 'I have been praised by strangers all week. Tell me honestly — is the soup at home still better than mine?' Visitors photographed that letter more than any other. Nadia was not surprised. Grandeur impresses; recognisable longing is what people carry home.",
      listeningScript: "Nadia catalogued a novelist's letters. Scholars wanted politics and fame; she loved the small errands and apologies. Visitors photographed a humble letter about soup more than any other.",
      vocab: [v("catalogue", "يفهرس", "Catalogue the letters."), v("archive", "أرشيف", "A basement archive."), v("linger", "يطيل الوقوف عند", "Linger over small letters."), v("errand", "مشوار / مهمة صغيرة", "Daily errands."), v("grandeur", "عظمة وفخامة", "Grandeur impresses."), v("longing", "شوق / حنين", "Recognisable longing.")],
      qs: [
        q("What did scholars want from the letters?", ["Shopping lists", "Politics and fame", "Soup recipes", "Plant instructions"], 1, "العلماء عايزين السياسة والشهرة."),
        q("What did Nadia suspect about a life?", ["It is archived in declarations", "It is archived in its errands", "It cannot be archived", "Fame is everything"], 1, "الحياة بتتأرشف في مشاويرها الصغيرة مش تصريحاتها."),
        q("Which letter did visitors photograph most?", ["A political letter", "The letter asking about soup at home", "A shopping list", "An apology"], 1, "جواب الشوربة في البيت."),
        q("What does the last sentence claim?", ["Grandeur is what people carry home", "Recognisable longing is what people carry home", "Visitors dislike letters", "Fame impresses everyone"], 1, "الشوق المألوف هو اللي الناس بتاخده معاها.")
      ],
      shadowing: ["A life is archived in its errands.", "Grandeur impresses; longing is carried home.", "She lingered over the small letters."]
    },
    {
      id: "plus-story-c1-2", level: "C1", titleEn: "The Cartographer of Vanished Rivers", titleAr: "راسمة خرائط الأنهار المختفية",
      text: "Layla drew maps of rivers that no longer existed. Using old tax records, travellers' diaries and the memories of farmers, she traced watercourses that had dried up a century ago, their beds now roads, orchards or the foundations of houses. Colleagues teased her: 'Geography of ghosts.' But her maps began to matter. Where a vanished river had once run, the soil stayed richer and floodwater still secretly gathered in heavy rain. Town planners who ignored her lines built on land that remembered being a river, and were reminded every few winters. Layla's defence of her strange science was simple: 'A landscape does not forget. It only waits for us to read it properly.'",
      listeningScript: "Layla mapped rivers that dried up a century ago, using records and farmers' memories. Her maps predicted rich soil and hidden floodwater. A landscape does not forget, she said.",
      vocab: [v("cartographer", "راسم خرائط", "A cartographer."), v("vanish", "يختفي", "Vanished rivers."), v("trace", "يتتبع أثر", "Trace old watercourses."), v("orchard", "بستان فاكهة", "An orchard."), v("foundation", "أساس مبنى", "House foundations."), v("landscape", "الطبيعة / المشهد الأرضي", "A landscape remembers.")],
      qs: [
        q("What did Layla map?", ["New highways", "Rivers that no longer existed", "Sea routes", "City centres"], 1, "أنهار اختفت من قرن."),
        q("What sources did she use?", ["Satellites only", "Tax records, diaries and farmers' memories", "Dreams", "Newspapers only"], 1, "سجلات ضرائب ويوميات وذكريات فلاحين."),
        q("Why did her maps matter practically?", ["Tourism", "Rich soil and hidden floodwater followed old rivers", "They were beautiful", "They raised land prices"], 1, "التربة الغنية ومية الفيضان بتتبع مجاري الأنهار القديمة."),
        q("What is her defence of her science?", ["Ghosts are real", "A landscape does not forget", "Maps are art", "Planners are foolish"], 1, "الأرض ما بتنساش، بتستنى نقراها صح.")
      ],
      shadowing: ["She traced rivers that had dried up.", "A landscape does not forget.", "It waits for us to read it properly."]
    }
  ];

  var DATA = {
    meta: META,
    b2c1Units: B2C1_UNITS,
    finalExams: FINAL_EXAMS,
    stories: STORIES
  };

  global.QULHA_CONTENT_PLUS = DATA;
  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
})(typeof window !== "undefined" ? window : globalThis);
