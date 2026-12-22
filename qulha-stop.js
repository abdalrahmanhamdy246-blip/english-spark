/* v271: زر إيقاف الصوت.
   عبدالرحمن طلب يتحكم في إيقاف صوت جملة الشادوينج وهي شغالة.
   الزر العائم بيظهر تلقائيًا طول ما فيه صوت شغال (ملف صوتي أو نطق
   الجهاز) في أي قسم، وبيوقف الكل: الملفات الصوتية، النطق، وأي
   audio/video في الصفحة، وبيبلغ الأقسام (زي التحدي اليومي) عشان
   تلغي أي إعادة تشغيل مجدولة. */
(function () {
  "use strict";
  var playing = new Set();
  var btn = null, poll = null;

  function ttsSpeaking() {
    try { return !!(window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)); }
    catch (e) { return false; }
  }
  function anyPlaying() {
    var n = 0;
    playing.forEach(function (a) { if (!a.paused && !a.ended) n++; });
    return n > 0 || ttsSpeaking();
  }
  function refresh() {
    if (!btn) return;
    var show = anyPlaying();
    btn.style.display = show ? "flex" : "none";
    if (show && !poll) poll = setInterval(refresh, 350);
    if (!show && poll) { clearInterval(poll); poll = null; }
  }
  function stopAll() {
    playing.forEach(function (a) { try { a.pause(); a.currentTime = 0; } catch (e) {} });
    playing.clear();
    try {
      document.querySelectorAll("audio,video").forEach(function (m) {
        try { m.pause(); } catch (e) {}
      });
    } catch (e) {}
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent("qulha-stop-audio")); } catch (e) {}
    refresh();
  }

  /* تتبع كل ملفات الصوت اللي بتتشغل من أي قسم */
  try {
    var proto = window.HTMLMediaElement && HTMLMediaElement.prototype;
    if (proto && !proto.__qulhaStopPatched) {
      var origPlay = proto.play;
      proto.play = function () {
        var el = this;
        if (el.tagName === "AUDIO") {
          playing.add(el);
          el.addEventListener("ended", refresh);
          el.addEventListener("pause", function () { setTimeout(refresh, 60); });
          setTimeout(refresh, 60);
        }
        return origPlay.apply(this, arguments);
      };
      proto.__qulhaStopPatched = true;
    }
  } catch (e) {}

  function mount() {
    if (btn || !document.body) return;
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "qulhaStopAudio";
    btn.textContent = "⏹ إيقاف الصوت";
    btn.setAttribute("aria-label", "إيقاف الصوت");
    btn.style.cssText = "position:fixed;inset-inline-end:14px;bottom:92px;z-index:9999;" +
      "display:none;align-items:center;gap:6px;padding:11px 18px;border:none;border-radius:999px;" +
      "background:#e8b33c;color:#0b1e3a;font-family:inherit;font-size:15px;font-weight:800;" +
      "box-shadow:0 6px 20px rgba(0,0,0,.45);cursor:pointer";
    btn.addEventListener("click", stopAll);
    document.body.appendChild(btn);
    /* النطق بصوت الجهاز مالوش حدث تشغيل، فبنراقبه بفحص دوري خفيف
       بس لما الزر ظاهر أو بعد أي ضغطة ممكن تشغّل صوت */
    document.addEventListener("click", function () { setTimeout(refresh, 120); setTimeout(refresh, 500); }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();

  window.__qulhaStopAll = stopAll;
  window.__qulhaAudioState = function () {
    var n = 0;
    playing.forEach(function (a) { if (!a.paused && !a.ended) n++; });
    return { playing: n, tts: ttsSpeaking(), btnVisible: !!(btn && btn.style.display !== "none") };
  };
})();
