/* Qulha offline dictionary: English <-> Arabic.
   Data: Wiktionary via kaikki.org (Wiktextract), CC BY-SA 3.0.
   Loaded lazily: nothing is fetched until the first search. */
(function () {
  var DATA = null, LOADING = null, SRC = "dict.json";
  var AR_RE = /[\u0621-\u064A]/;

  function normAr(s) {
    s = String(s || "").trim();
    s = s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "");   /* harakat */
    s = s.replace(/\u0640/g, "");                                /* tatweel */
    s = s.replace(/[أإآٱ]/g, "ا");
    s = s.replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي");
    return s.replace(/\s+/g, " ").trim();
  }
  function normEn(s) {
    return String(s || "").toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
  }
  function load() {
    if (DATA) return Promise.resolve(DATA);
    if (LOADING) return LOADING;
    LOADING = fetch(SRC, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function (j) {
      DATA = j;
      return j;
    }).catch(function (e) {
      LOADING = null;
      throw e;
    });
    return LOADING;
  }
  function lowerBound(arr, key, col) {
    var lo = 0, hi = arr.length;
    while (lo < hi) {
      var mid = (lo + hi) >> 1;
      if (arr[mid][col] < key) lo = mid + 1; else hi = mid;
    }
    return lo;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function lookup(q) {
    return load().then(function (D) {
      var isAr = AR_RE.test(q);
      var out = { mode: isAr ? "ar" : "en", exact: [], near: [], total: isAr ? (D.meta.ar || 0) : (D.meta.en || 0) };
      if (isAr) {
        var key = normAr(q);
        var i = lowerBound(D.ar, key, 0);
        var guard = 0;
        for (var k = i; k < D.ar.length && D.ar[k][0] === key && guard < 12; k++, guard++) out.exact.push(D.ar[k]);
        if (!out.exact.length) {
          var j = lowerBound(D.ar, key, 0);
          for (var m = j; m < D.ar.length && D.ar[m][0].indexOf(key) === 0 && out.near.length < 8; m++) out.near.push(D.ar[m]);
        }
      } else {
        var k2 = normEn(q);
        var p = lowerBound(D.en, k2, 0);
        if (D.en[p] && D.en[p][0] === k2) out.exact.push(D.en[p]);
        if (!out.exact.length) {
          for (var n = p; n < D.en.length && D.en[n][0].indexOf(k2) === 0 && out.near.length < 8; n++) out.near.push(D.en[n]);
        }
      }
      return out;
    });
  }
  function posChip(p) { return p ? '<span class="badge">' + esc(p) + "</span>" : ""; }

  function render(q) {
    return lookup(q).then(function (res) {
      var html = "";
      if (res.mode === "en") {
        if (res.exact.length) {
          var e = res.exact[0];
          html += '<div class="word-card"><div class="word-head"><span class="word-latin" dir="ltr">' + esc(e[0]) + "</span>" +
            posChip(e[2]) + '<span class="badge">قاموس</span></div>' +
            '<div class="word-ar">' + esc(e[1]) + "</div>" +
            '<div class="speak-row">' +
              '<button class="btn btn-gold btn-sm" type="button" data-say="' + esc(e[0]) + '">اسمع النطق</button>' +
              '<button class="btn btn-ghost btn-sm" type="button" data-say-slow="' + esc(e[0]) + '">بالراحة</button>' +
              '<button class="btn btn-ghost btn-sm" type="button" data-save="' + esc(e[0]) + '" data-mean="' + esc(e[1]) + '">احفظ الكلمة</button>' +
            "</div></div>";
        } else if (res.near.length) {
          html += '<div class="word-card"><div class="word-head"><span class="word-latin">' + esc(q) + "</span>" +
            '<span class="badge">قريب من</span></div><div class="word-ar">' +
            res.near.map(function (r) {
              return '<div style="margin:6px 0"><bdi dir="ltr" style="font-weight:700">' + esc(r[0]) + "</bdi> · " + esc(r[1]) + " " + posChip(r[2]) + "</div>";
            }).join("") + "</div></div>";
        } else {
          html += emptyCard(q, res.total);
        }
      } else {
        if (res.exact.length) {
          html += '<div class="word-card"><div class="word-head"><span class="word-latin" dir="rtl">' + esc(res.exact[0][1]) + "</span>" +
            posChip(res.exact[0][3]) + '<span class="badge">قاموس</span></div>' +
            '<div class="word-ar" dir="ltr" style="text-align:left">' + esc(res.exact[0][2]) + "</div>" +
            '<div class="speak-row"><button class="btn btn-ghost btn-sm" type="button" data-save="' + esc(res.exact[0][2].split(/[;؛,،]/)[0].trim()) + '" data-mean="' + esc(q) + '">احفظ أول كلمة إنجليزي</button></div></div>';
          if (res.exact.length > 1) {
            html += '<div class="word-card"><div class="word-sub" style="margin-bottom:6px">معاني تانية</div>' +
              res.exact.slice(1).map(function (r) {
                return '<div style="margin:6px 0"><bdi dir="ltr">' + esc(r[2]) + "</bdi> " + posChip(r[3]) + "</div>";
              }).join("") + "</div>";
          }
        } else if (res.near.length) {
          html += '<div class="word-card"><div class="word-head"><span class="word-latin" dir="rtl">' + esc(q) + "</span>" +
            '<span class="badge">قريب من</span></div><div class="word-ar">' +
            res.near.map(function (r) {
              return '<div style="margin:6px 0">' + esc(r[1]) + " · <bdi dir=\"ltr\">" + esc(r[2]) + "</bdi></div>";
            }).join("") + "</div></div>";
        } else {
          html += emptyCard(q, res.total);
        }
      }
      html += '<div class="hintline" style="margin-top:10px">القاموس شغال من غير نت · البيانات من Wiktionary بترخيص CC BY-SA 3.0</div>';
      return html;
    });
  }
  function emptyCard(q, total) {
    var link = "https://www.google.com/search?q=" + encodeURIComponent(q + " meaning arabic");
    return '<div class="empty-state"><h4>«<bdi dir="auto">' + esc(q) + "</bdi>» مش موجود في القاموس اللي في التطبيق</h4>" +
      "<p>القاموس فيه " + (total || 0) + " كلمة. الكلمة دي مش منهم، ومش هخترعلك معنى.</p>" +
      '<div class="speak-row"><a class="btn btn-gold btn-sm" href="' + link + '" target="_blank" rel="noopener noreferrer">دوّر عليها أونلاين</a></div></div>';
  }
  window.QulhaDict = { load: load, lookup: lookup, render: render, normAr: normAr, normEn: normEn };
})();
