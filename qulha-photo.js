/* قولها v269: صورة شخصية اختيارية.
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
    if (!/^image\//.test(file.type || "")) { note("اختار ملف صورة."); return; }
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      try {
        var size = 256, c = document.createElement("canvas");
        c.width = size; c.height = size;
        var side = Math.min(img.naturalWidth, img.naturalHeight);
        var sx = (img.naturalWidth - side) / 2, sy = (img.naturalHeight - side) / 2;
        c.getContext("2d").drawImage(img, sx, sy, side, side, 0, 0, size, size);
        save(c.toDataURL("image/jpeg", 0.85));
      } catch (e) { note("ما قدرناش نقرا الصورة دي، جرّب غيرها."); }
      URL.revokeObjectURL(url);
    };
    img.onerror = function () { URL.revokeObjectURL(url); note("ما قدرناش نقرا الصورة دي، جرّب غيرها."); };
    img.src = url;
  }
  var input = document.createElement("input");
  input.type = "file"; input.accept = "image/*"; input.id = "qPhotoInput";
  input.style.display = "none";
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
        '<button class="btn btn-gold" type="button" id="qPhotoAdd">حط صورتك</button>' +
        '<button class="btn btn-ghost" type="button" id="qPhotoRemove" style="display:none">شيل الصورة</button>' +
      '</div><div class="series-sub" id="qPhotoNote" style="margin-top:8px"></div>';
    view.insertBefore(d, view.firstChild);
    d.querySelector("#qPhotoAdd").addEventListener("click", function () { input.click(); });
    d.querySelector("#qPhotoRemove").addEventListener("click", function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      apply(); note("اتشالت الصورة.");
    });
    apply();
  }
  function init() {
    document.body.appendChild(input);
    var av = document.getElementById("hdAvatar");
    if (av) {
      av.setAttribute("role", "button");
      av.setAttribute("aria-label", "حط صورتك أو غيّرها");
      av.addEventListener("click", function () { input.click(); });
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
