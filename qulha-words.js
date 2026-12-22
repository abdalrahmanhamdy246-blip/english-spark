/* قولها v273: كلماتي كروت مضغوطة + بحث وفلتر + تفاصيل عند الضغط.
   إصلاح v272: minmax(0,1fr) عشان المعاني الطويلة (nowrap) ما توسّعش
   عمود الشبكة وتزق العمود التاني بره الشاشة على الموبايل.
   بيشتغل فوق renderWords الأصلية من غير ما يغير البيانات أو المراجعة. */
(function () {
  "use strict";
  var css = document.createElement("style");
  css.textContent =
    ".qw-tools{display:flex;flex-direction:column;gap:8px;margin:10px 0}" +
    ".qw-search{width:100%;box-sizing:border-box;border:1px solid var(--line);background:var(--surface3);color:var(--ink);border-radius:12px;padding:10px 12px;font-family:inherit;font-size:13.5px}" +
    ".qw-chips{display:flex;gap:6px;flex-wrap:wrap}" +
    ".qw-chip{border:1px solid var(--line);background:var(--card);color:var(--muted);border-radius:999px;padding:6px 12px;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer}" +
    ".qw-chip.on{background:linear-gradient(180deg,var(--gold),var(--gold2));color:#2a1e00;border-color:transparent}" +
    ".qw-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:4px;width:100%;max-width:100%}" +
    "@media(min-width:700px){.qw-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}" +
    ".qw-card{border:1px solid var(--line);background:var(--surface3);border-radius:14px;padding:9px 10px;cursor:pointer;text-align:start;font-family:inherit;color:var(--ink);width:100%;min-width:0;max-width:100%;overflow:hidden}" +
    ".qw-card b{display:block;font-size:14.5px;line-height:1.35;direction:ltr;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}" +
    ".qw-card .qw-mean{display:block;font-size:12px;line-height:1.45;color:var(--muted);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}" +
    ".qw-due{display:inline-block;margin-top:6px;font-size:10.5px;font-weight:800;color:var(--gold);background:rgba(227,182,75,.16);border-radius:999px;padding:2px 8px}" +
    ".qw-detail{grid-column:1/-1;min-width:0;max-width:100%;border:1.5px solid var(--gold);background:var(--card);border-radius:14px;padding:12px}" +
    ".qw-empty{grid-column:1/-1;color:var(--muted);font-size:13px;text-align:center;padding:14px 0}";
  document.head.appendChild(css);

  var query = "", filter = "all", openWord = "";

  function meaning(w) {
    try { return meaningOf(w.w) || w.meaning || ""; } catch (e) { return w.meaning || ""; }
  }
  function isDue(w) { try { return !w.due || w.due <= todayKey(); } catch (e) { return true; } }

  function build() {
    var view = document.getElementById("view-words");
    if (!view || typeof store === "undefined" || !store.words || !store.words.length) return;
    var items = view.querySelectorAll(".saved-item");
    if (!items.length || view.querySelector(".qw-grid")) return;
    var card = items[0].parentNode;
    items.forEach(function (i) { i.style.display = "none"; });

    var tools = document.createElement("div");
    tools.className = "qw-tools";
    tools.innerHTML =
      '<input class="qw-search" id="qwSearch" type="text" dir="auto" placeholder="دوّر في كلماتي…" autocomplete="off" value="' + esc(query) + '">' +
      '<div class="qw-chips">' +
      [["all", "الكل"], ["due", "مستحقة النهاردة"], ["later", "لسه معادها"], ["note", "فيها ملاحظة"]].map(function (f) {
        return '<button type="button" class="qw-chip' + (filter === f[0] ? " on" : "") + '" data-qw-filter="' + f[0] + '">' + f[1] + "</button>";
      }).join("") + "</div>";
    card.insertBefore(tools, items[0]);

    var grid = document.createElement("div");
    grid.className = "qw-grid"; grid.id = "qwGrid";
    card.insertBefore(grid, items[0]);

    function render() {
      var q = query.trim().toLowerCase();
      var rows = store.words.filter(function (w) {
        if (filter === "due" && !isDue(w)) return false;
        if (filter === "later" && isDue(w)) return false;
        if (filter === "note" && !(w.note || "").trim()) return false;
        if (q && w.w.toLowerCase().indexOf(q) < 0 && meaning(w).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      if (!rows.length) { grid.innerHTML = '<div class="qw-empty">مفيش كلمات مطابقة.</div>'; return; }
      grid.innerHTML = rows.map(function (w) {
        var m = meaning(w);
        var html = '<button type="button" class="qw-card" data-qw-open="' + esc(w.w) + '"><b>' + esc(w.w) + "</b>" +
          (m ? '<span class="qw-mean">' + esc(m) + "</span>" : "") +
          (isDue(w) ? '<span class="qw-due">مستحقة</span>' : "") + "</button>";
        if (openWord === w.w) {
          html += '<div class="qw-detail saved-item">' +
            '<div class="wrow"><b>' + esc(w.w) + "</b>" + (m ? '<span class="wtype">' + esc(m) + "</span>" : "") + "</div>" +
            '<input class="note-input" type="text" data-note="' + esc(w.w) + '" placeholder="أضف ملاحظة أو جملة على الكلمة…" value="' + esc(w.note || "") + '">' +
            '<div class="wacts">' +
            '<button class="wlisten" type="button" data-say="' + esc(w.w) + '">اسمع</button>' +
            '<button class="wlisten" type="button" data-say-slow="' + esc(w.w) + '">🐢 بالراحة</button>' +
            '<button class="wlisten" type="button" data-sayit="' + esc(w.w) + '">🎙 قولها</button>' +
            '<button class="wdel" type="button" data-del="' + esc(w.w) + '">حذف من القائمة</button>' +
            "</div></div>";
        }
        return html;
      }).join("");
    }
    render();

    tools.querySelector("#qwSearch").addEventListener("input", function (e) { query = e.target.value; render(); });
    tools.querySelectorAll("[data-qw-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        filter = b.getAttribute("data-qw-filter");
        tools.querySelectorAll(".qw-chip").forEach(function (c) { c.classList.toggle("on", c === b); });
        render();
      });
    });
    grid.addEventListener("click", function (e) {
      var t = e.target.closest("[data-qw-open]");
      if (!t) return;
      var w = t.getAttribute("data-qw-open");
      openWord = openWord === w ? "" : w;
      render();
    });
    window.qulhaWordsState = function () {
      return { cards: grid.querySelectorAll(".qw-card").length, filter: filter, query: query, open: openWord };
    };
  }

  function hook() {
    if (typeof renderWords !== "function" || renderWords.__qw) return;
    var orig = renderWords;
    renderWords = function () { var r = orig.apply(this, arguments); try { build(); } catch (e) {} return r; };
    renderWords.__qw = true;
    try { build(); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(hook, 350); });
  else setTimeout(hook, 350);
})();
