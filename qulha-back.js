/* قولها v269: زر رجوع ظاهر فوق كل قسم + زر رجوع الموبايل يرجّع جوه التطبيق
   بدل ما يقفله. بنسجّل كل شاشة في سجل المتصفح (pushState)، وزر الرجوع
   الظاهر وزر الموبايل الاتنين بيستخدموا نفس السجل.
   حدّ صادق: لو المستخدم على الشاشة الرئيسية نفسها وداس رجوع الموبايل،
   المتصفح/التطبيق هيخرج عادي — دي مش حاجة نقدر نمنعها من صفحة ويب. */
(function () {
  "use strict";
  var OVERLAYS = ["quiz", "cert", "story", "review", "convView", "phoneticsView"];
  var TAB_NAMES = { lessons: "الرئيسية", words: "الكلمات", progress: "تقدمي", stories: "قصص", practice: "تحدي" };
  var stack = [];          /* شاشات سابقة جوه التطبيق */
  var current = null;      /* الشاشة الحالية {sig, tab, overlay, sub, label} */
  var restoring = false;   /* بنرجّع شاشة من السجل، ما نسجّلهاش من جديد */
  var ready = false;

  function visible(el) {
    return el && !el.classList.contains("hidden") && el.offsetParent !== null || (el && !el.classList.contains("hidden") && getComputedStyle(el).display !== "none");
  }
  function activeTab() {
    var t = document.querySelector(".tab.active");
    return t ? t.getAttribute("data-tab") : "lessons";
  }
  function openOverlay() {
    for (var i = 0; i < OVERLAYS.length; i++) {
      var el = document.getElementById(OVERLAYS[i]);
      if (el && !el.classList.contains("hidden") && el.innerHTML.trim()) return OVERLAYS[i];
    }
    var extra = document.querySelector(".qovl, .qa-ovl, .qi-ovl, .qd-ovl, .pr-ovl");
    if (extra && getComputedStyle(extra).display !== "none") return "extra";
    return null;
  }
  function subTitle(tab) {
    var view = document.getElementById("view-" + tab);
    if (!view) return "";
    var h = view.querySelector(".pr-top .pr-h, .pr-h");
    return h ? h.textContent.trim() : "";
  }
  function screen() {
    var tab = activeTab(), ov = openOverlay(), sub = ov ? "" : subTitle(tab);
    var label = sub || TAB_NAMES[tab] || "";
    if (ov) {
      var qt = document.querySelector(".qovl .qtitle,.qa-ovl .qtitle,.qi-ovl .qtitle,.qd-ovl .qtitle");
      if (qt) label = qt.textContent.trim();
    }
    return { sig: tab + "|" + (ov || "") + "|" + sub, tab: tab, overlay: ov, sub: sub, label: label };
  }
  function isHome(s) { return s.tab === "lessons" && !s.overlay && !s.sub; }

  /* ---------- زر الرجوع الظاهر ---------- */
  var bar = document.createElement("div");
  bar.id = "qBackBar";
  bar.innerHTML = '<button type="button" id="qBackBtn" aria-label="رجوع">‹ رجوع</button>' +
    '<span id="qBackWhere"></span>';
  var style = document.createElement("style");
  style.textContent =
    "#qBackBar{position:sticky;top:0;z-index:10001;display:none;align-items:center;gap:10px;" +
    "padding:8px 14px;background:rgba(10,25,47,.92);backdrop-filter:blur(6px)}" +
    "#qBackBar.show{display:flex}" +
    "#qBackBtn{font:inherit;font-weight:800;font-size:15px;color:#0a192f;background:#f2c14e;" +
    "border:0;border-radius:999px;padding:8px 18px;cursor:pointer;min-height:40px}" +
    "#qBackBtn:active{transform:scale(.97)}" +
    ".qovl .qback,.qa-ovl .qback,.qi-ovl .qback,.qd-ovl .qback{display:none}" +
    "#qBackWhere{color:#dbe7f5;font-weight:700;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}";
  document.head.appendChild(style);
  function mount() {
    var main = document.querySelector("main");
    if (main && main.parentNode) main.parentNode.insertBefore(bar, main);
    else document.body.insertBefore(bar, document.body.firstChild);
  }
  function paint() {
    if (!current) return;
    var show = !isHome(current);
    if (bar.classList.contains("show") !== show) bar.classList.toggle("show", show);
    bar.style.position = current.overlay ? "fixed" : "sticky";
    document.querySelectorAll(".qovl,.qa-ovl,.qi-ovl,.qd-ovl").forEach(function (el) {
      el.style.paddingTop = current.overlay ? "60px" : "";
    });
    bar.style.left = "0"; bar.style.right = "0";
    var w = document.getElementById("qBackWhere");
    if (w.textContent !== (current.label || "")) w.textContent = current.label || "";
  }

  /* ---------- استرجاع شاشة سابقة ---------- */
  function closeOverlays() {
    OVERLAYS.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var own = el.querySelector("[data-qcv-back], #phvBack");
      if (own && !el.classList.contains("hidden")) own.click();
      el.classList.add("hidden");
    });
    document.querySelectorAll(".qovl,.qa-ovl,.qi-ovl,.qd-ovl,.pr-ovl").forEach(function (el) {
      var b = el.querySelector(".qback, [id$='Back']");
      if (b) b.click(); else el.remove();
    });
    try { if (typeof closeStory === "function") closeStory(); } catch (e) {}
  }
  function restore(prev) {
    restoring = true;
    try {
      if (!prev.overlay) closeOverlays();
      if (prev.tab === "lessons" && !prev.sub && !prev.overlay) {
        try { if (typeof renderLessons === "function") renderLessons(); } catch (e) {}
      }
      if (typeof showTab === "function") showTab(prev.tab);
      /* شاشة فرعية سابقة (زي Idioms) ما نقدرش نعيد رسمها من هنا،
         فبنرجع لتبويبها الأساسي بدل ما نسيب المستخدم تايه */
      current = screen();
      if (current.sig !== prev.sig && !prev.overlay) {
        /* الشاشة الفعلية بعد الاسترجاع هي اللي تتسجل كحالية */
      }
    } finally {
      setTimeout(function () { restoring = false; current = screen(); paint(); }, 350);
    }
    paint();
  }
  function goBack() {
    if (stack.length) { history.back(); return; }
    if (current && !isHome(current)) {
      restore({ tab: "lessons", overlay: null, sub: "", sig: "lessons||" });
    }
  }
  bar.addEventListener("click", function (e) {
    if (e.target.closest("#qBackBtn")) goBack();
  });
  window.addEventListener("popstate", function () {
    if (!ready) return;
    var prev = stack.pop();
    if (prev) restore(prev);
    else if (current && !isHome(current)) restore({ tab: "lessons", overlay: null, sub: "", sig: "lessons||" });
  });

  /* ---------- تسجيل الشاشات ---------- */
  var timer = null;
  function check() {
    if (!ready || restoring) return;
    var s = screen();
    if (!current) { current = s; paint(); return; }
    if (s.sig === current.sig) { paint(); return; }
    stack.push(current);
    if (stack.length > 50) stack.shift();
    current = s;
    try { history.pushState({ qback: s.sig }, ""); } catch (e) {}
    paint();
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(check, 250); }
  new MutationObserver(schedule).observe(document.body, {
    childList: true, subtree: true, attributes: true, attributeFilter: ["class"]
  });
  document.addEventListener("click", schedule, true);

  function init() {
    mount();
    current = screen();
    ready = true;
    try { history.replaceState({ qback: current.sig }, ""); } catch (e) {}
    if (!isHome(current)) {
      /* دخول مباشر على قسم (لينك ?go=...): نحط الرئيسية وراه في السجل
         عشان أول رجوع من الموبايل يودّي للرئيسية مش بره التطبيق */
      var home = { sig: "lessons||", tab: "lessons", overlay: null, sub: "", label: "الرئيسية" };
      stack.push(home);
      try {
        history.replaceState({ qback: home.sig }, "");
        history.pushState({ qback: current.sig }, "");
      } catch (e) {}
    }
    paint();
    window.qulhaBackState = function () {
      return { current: current && current.sig, depth: stack.length, barVisible: bar.classList.contains("show") };
    };
    window.qulhaGoBack = goBack;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 700); });
  else setTimeout(init, 700);
})();
