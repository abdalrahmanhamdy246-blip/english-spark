/* Qulha phonics section: every English sound on its own.
   Data: phonics.json (lazy, cached by the service worker). */
(function () {
  var DATA = null, LOADING = null, SRC = "phonics.json";
  var Q = "";
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function load() {
    if (DATA) return Promise.resolve(DATA);
    if (LOADING) return LOADING;
    LOADING = fetch(SRC, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function (j) { DATA = j; return j; }).catch(function (e) { LOADING = null; throw e; });
    return LOADING;
  }
  function say(text) {
    try {
      if (typeof speak === "function") { speak(text, 0.85); return; }
    } catch (e) {}
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.85;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function itemHtml(it) {
    var words = (it.words || []).map(function (w) {
      return '<button class="ph-word" type="button" data-ph-say="' + esc(w[0]) + '">' +
        '<bdi dir="ltr">' + esc(w[0]) + "</bdi> <span>" + esc(w[1]) + "</span></button>";
    }).join("");
    return '<div class="card ph-item">' +
      '<div class="ph-head"><span class="ph-ipa" dir="ltr">' + esc(it.ipa) + "</span>" +
        '<button class="btn btn-gold btn-sm" type="button" data-ph-say="' + esc(it.say || (it.words && it.words[0] && it.words[0][0]) || "") + '">اسمع</button></div>' +
      '<div class="ph-ar">' + esc(it.ar) + "</div>" +
      '<div class="ph-hint">أقرب حرف عربي: ' + esc(it.hint) + "</div>" +
      '<div class="ph-words">' + words + "</div>" +
    "</div>";
  }
  function matches(it, q) {
    if (!q) return true;
    var hay = (it.ipa + " " + it.ar + " " + it.hint + " " + (it.words || []).map(function (w) { return w[0] + " " + w[1]; }).join(" ")).toLowerCase();
    return hay.indexOf(q.toLowerCase()) > -1;
  }
  function render(el) {
    return load().then(function (D) {
      var q = Q.trim();
      var html = '<div class="pr-top"><button class="pr-back" type="button" data-ph-back="1">‹ رجوع</button>' +
        '<div class="pr-h">الصوتيات</div></div>' +
        '<div class="card">' +
          '<div class="search-row"><input id="phInput" type="text" dir="auto" placeholder="دوّر على صوت أو كلمة…" value="' + esc(q) + '" autocomplete="off">' +
          '<button class="btn btn-quiz" type="button" id="phBtn">دوّر</button></div>' +
          '<div class="hintline">كل صوت لوحده: إزاي تنطقه، وأقرب حرف عربي، وكلمات عليها. الصوت من صوت الموبايل.</div>' +
        "</div>";
      D.groups.forEach(function (g) {
        var items = g.items.filter(function (it) { return matches(it, q); });
        if (!items.length) return;
        html += '<h2 class="section-title">' + esc(g.title) + '</h2>' +
          '<div class="pr-sub" style="margin-bottom:10px">' + esc(g.sub) + "</div>" +
          items.map(itemHtml).join("");
      });
      if (!q) {
        html += '<h2 class="section-title">اسمع وقارن</h2>' +
          '<div class="pr-sub" style="margin-bottom:10px">أصوات بيتلخبط فيها المبتدئين</div>' +
          D.compare.map(function (c) {
            return '<div class="card ph-item"><div class="ph-head"><span class="ph-ipa">' + esc(c.title) + "</span></div>" +
              '<div class="ph-words">' +
                '<button class="ph-word" type="button" data-ph-say="' + esc(c.a.word) + '"><bdi dir="ltr">' + esc(c.a.ipa) + " " + esc(c.a.word) + "</bdi> <span>" + esc(c.a.ar) + "</span></button>" +
                '<button class="ph-word" type="button" data-ph-say="' + esc(c.b.word) + '"><bdi dir="ltr">' + esc(c.b.ipa) + " " + esc(c.b.word) + "</bdi> <span>" + esc(c.b.ar) + "</span></button>" +
              "</div><div class=\"ph-hint\">" + esc(c.tip) + "</div></div>";
          }).join("");
      }
      var none = !html.length;
      el.innerHTML = html;
      var inp = document.getElementById("phInput");
      if (inp) {
        inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); Q = inp.value; render(el); } });
        inp.addEventListener("input", function () { Q = inp.value; render(el); setTimeout(function () { var i2 = document.getElementById("phInput"); if (i2 && document.activeElement !== i2) i2.focus(); }, 0); });
      }
      var btn = document.getElementById("phBtn");
      if (btn) btn.addEventListener("click", function () { Q = inp ? inp.value : ""; render(el); });
      el.querySelectorAll("[data-ph-say]").forEach(function (b) {
        b.addEventListener("click", function () { say(b.getAttribute("data-ph-say")); });
      });
      var back = el.querySelector("[data-ph-back]");
      if (back) back.addEventListener("click", function () { try { showTab("lessons"); } catch (e) {} });
    });
  }
  function open() {
    var el = document.getElementById("view-phonics");
    if (!el) {
      el = document.createElement("section");
      el.id = "view-phonics";
      el.className = "view hidden";
      document.querySelector("main").appendChild(el);
    }
    var vs = document.querySelectorAll(".view");
    for (var i = 0; i < vs.length; i++) vs[i].classList.add("hidden");
    el.classList.remove("hidden");
    var ts = document.querySelectorAll("nav .tab");
    for (var j = 0; j < ts.length; j++) ts[j].classList.toggle("active", ts[j].getAttribute("data-tab") === "lessons");
    window.scrollTo(0, 0);
    render(el).catch(function () {
      el.innerHTML = '<div class="pr-top"><button class="pr-back" type="button" data-ph-back="1">‹ رجوع</button><div class="pr-h">الصوتيات</div></div>' +
        '<div class="empty-state"><h4>الصوتيات مش متاحة دلوقتي</h4><p>محتاجة نت أول مرة عشان تنزّل، وبعدها بتشتغل من غير نت.</p></div>';
      var b = el.querySelector("[data-ph-back]");
      if (b) b.addEventListener("click", function () { try { showTab("lessons"); } catch (e) {} });
    });
  }
  window.QulhaPhonics = { open: open, load: load };
})();
