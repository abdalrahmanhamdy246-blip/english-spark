/* قولها v272 (إصلاح فتح المعرض في غلاف التطبيق): صورة شخصية اختيارية.
   الصورة بتتصغّر وتتخزن على جهاز المستخدم بس (localStorage)،
   ما بتترفعش لأي سيرفر، وتظهر جنب الاسم فوق وفي قسم تقدمي. */
(function () {
  "use strict";
  var KEY = "qulha.photo.v1";
  function get() { try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; } }
  function apply() {
    var av = document.getElementById("hdAvatar");
    var url = get();
    if (av) {
      av.style.backgroundImage = url ? 'url("' + url + '")' : "";
      av.style.backgroundSize = "cover";
      av.style.backgroundPosition = "center";
      av.style.color = url ? "transparent" : "";
      av.title = url ? "غيّر صورتك" : "حط صورتك";
      av.style.cursor = "pointer";
    }
    var img = document.getElementById("qPhotoImg");
    if (img) {
      if (url) { img.src = url; img.style.display = "block"; }
      else img.style.display = "none";
    }
    var rm = document.getElementById("qPhotoRemove");
    if (rm) rm.style.display = url ? "" : "none";
    var add = document.getElementById("qPhotoAdd");
    if (add) add.textContent = url ? "غيّر الصورة" : "حط صورتك";
  }
  function save(dataUrl) {
    try { localStorage.setItem(KEY, dataUrl); }
    catch (e) { note("الصورة كبيرة على مساحة الجهاز، جرّب صورة أصغر."); return false; }
    apply(); note("اتحفظت صورتك على جهازك ✓");
    return true;
  }
  function note(msg) {
    var n = document.getElementById("qPhotoNote");
    if (n) n.textContent = msg;
    try { if (typeof toast === "function") toast(msg); } catch (e) {}
  }
  function process(file) {
    if (!file) return;
    if (file.type && !/^image\//.test(file.type)) { note("اختار ملف صورة."); return; }
    function draw(src, w, h) {
      try {
        var size = 256, c = document.createElement("canvas");
        c.width = size; c.height = size;
        var ctx = c.getContext("2d");
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, size, size);
        var side = Math.min(w, h);
        ctx.drawImage(src, (w - side) / 2, (h - side) / 2, side, side, 0, 0, size, size);
        save(c.toDataURL("image/jpeg", 0.85));
      } catch (e) { note("ما قدرناش نقرا الصورة دي، جرّب غيرها."); }
    }
    function viaUrl() {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () { draw(img, img.naturalWidth, img.naturalHeight); URL.revokeObjectURL(url); };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        var r = new FileReader();
        r.onload = function () { var i2 = new Image(); i2.onload = function(){ draw(i2,i2.naturalWidth,i2.naturalHeight); }; i2.onerror=function(){ note("ما قدرناش نقرا الصورة دي، جرّب غيرها."); }; i2.src = r.result; };
        r.onerror = function () { note("ما قدرناش نقرا الصورة دي، جرّب غيرها."); };
        r.readAsDataURL(file);
      };
      img.src = url;
    }
    if (window.createImageBitmap) {
      createImageBitmap(file, { imageOrientation: "from-image" }).then(function (bm) { draw(bm, bm.width, bm.height); if (bm.close) bm.close(); }).catch(viaUrl);
    } else viaUrl();
  }
  var input = document.createElement("input");
  input.type = "file"; input.accept = "image/*"; input.id = "qPhotoInput";
  input.style.cssText = "position:absolute;width:1px;height:1px;opacity:0;overflow:hidden";
  input.addEventListener("change", function () { process(input.files && input.files[0]); input.value = ""; });

  function card() {
    var view = document.getElementById("view-progress");
    if (!view || document.getElementById("qPhotoCard")) return;
    var d = document.createElement("div");
    d.className = "card"; d.id = "qPhotoCard";
    d.innerHTML =
      '<div class="series-title">صورتي</div>' +
      '<div class="series-sub">حط صورتك وهتظهر جنب اسمك فوق. الصورة بتتخزن على جهازك بس، ما بتترفعش لأي مكان.</div>' +
      '<div style="display:flex;align-items:center;gap:14px;margin-top:12px">' +
        '<img id="qPhotoImg" alt="صورتي" style="width:64px;height:64px;border-radius:50%;object-fit:cover;display:none;border:2px solid #f2c14e">' +
        '<label class="btn btn-gold" for="qPhotoInput" id="qPhotoAdd" style="cursor:pointer;display:inline-flex;align-items:center">حط صورتك</label>' +
        '<button class="btn btn-ghost" type="button" id="qPhotoRemove" style="display:none">شيل الصورة</button>' +
      '</div><div class="series-sub" style="margin-top:8px">لو المعرض ما فتحش من التطبيق، افتح قولها من المتصفح وحط صورتك من هناك.</div><div class="series-sub" id="qPhotoNote" style="margin-top:4px"></div>';
    view.insertBefore(d, view.firstChild);
    d.querySelector("#qPhotoRemove").addEventListener("click", function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      apply(); note("اتشالت الصورة.");
    });
    apply();
  }
  function init() {
    document.body.appendChild(input);
    var av = document.getElementById("hdAvatar");
    if (av && av.tagName !== "LABEL") {
      var lab = document.createElement("label");
      lab.className = av.className; lab.id = "hdAvatar"; lab.htmlFor = "qPhotoInput";
      lab.textContent = av.textContent;
      lab.setAttribute("aria-label", "حط صورتك أو غيّرها");
      av.parentNode.replaceChild(lab, av);
    }
    card(); apply();
    var view = document.getElementById("view-progress");
    if (view) new MutationObserver(function () { card(); apply(); }).observe(view, { childList: true });
    window.qulhaPhotoState = function () {
      var a = document.getElementById("hdAvatar");
      return { stored: !!get(), bytes: get().length, avatarHasPhoto: !!(a && a.style.backgroundImage) };
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 300); });
  else setTimeout(init, 300);
})();
