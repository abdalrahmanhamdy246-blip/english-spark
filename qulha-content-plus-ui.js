(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function count(a){return Array.isArray(a)?a.length:0;}
var SAY=[];
function sayBtn(text,label){
 if(!text)return "";
 var i=SAY.length; SAY.push(String(text));
 return '<button class="btn btn-gold btn-sm" type="button" data-plus-say="'+i+'" style="min-height:44px;margin:4px 0">🔊 '+esc(label||"اسمع")+'</button>';
}
function item(title,text,label){
 if(!text)return "";
 return '<div style="border-top:1px solid rgba(128,128,128,.25);padding:10px 0"><div dir="ltr" style="text-align:left;line-height:1.6">'+esc(title||text)+'</div>'+sayBtn(text,label)+'</div>';
}
function render(){
 var host=document.getElementById("view-lessons"); if(!host||document.getElementById("qulhaPlusPreview"))return;
 SAY=[]; var c=window.QULHA_CONTENT_PLUS||{}, a=window.QulhaAssessPlus||{};
 var units=(c.b2c1Units||[]), finals=(c.finalExams||[]), stories=(c.stories||[]);
 var h='<div class="series-title">المحتوى الإضافي والصوت المسجل v284</div>'+
 '<p>الصوت المسجل الأمريكي الرجالي بقى مغطي مراجعات A1 ووحدات B2/C1 والقصص والاختبارات والتقييمات اللي تحت. دوس «اسمع» على أي بند.</p>';
 h+='<h3>وحدات B2/C1 ('+count(units)+')</h3>';
 units.forEach(function(u){
   h+='<details style="margin:8px 0"><summary style="min-height:44px;cursor:pointer"><b>'+esc(u.level)+' · '+esc(u.titleAr||u.titleEn)+'</b></summary>';
   h+=item(u.titleEn,u.titleEn,"اسمع العنوان");
   (u.vocab||[]).forEach(function(v){ h+=item(v.w+" — "+(v.ar||"")+" · "+v.example, v.example, "اسمع المثال"); h+=sayBtn(v.w,"اسمع الكلمة: "+v.w); });
   if(u.reading)h+=item("نص القراءة",u.reading.text,"اسمع نص القراءة");
   if(u.listening)h+=item("نص الاستماع",u.listening.script,"اسمع نص الاستماع");
   if(u.writing)h+=item(u.writing.promptEn,u.writing.promptEn,"اسمع مهمة الكتابة");
   h+='</details>';
 });
 h+='<h3>قصص القراءة والاستماع ('+count(stories)+')</h3>';
 stories.forEach(function(s){
   h+='<details style="margin:8px 0"><summary style="min-height:44px;cursor:pointer"><b>'+esc(s.level)+' · '+esc(s.titleAr||s.titleEn)+'</b></summary>';
   h+=item(s.titleEn,s.titleEn,"اسمع العنوان");
   h+=item("القصة كاملة",s.text,"اسمع القصة");
   h+=item("نسخة الاستماع",s.listeningScript,"اسمع نسخة الاستماع");
   (s.vocab||[]).forEach(function(v){ h+=item(v.w+" — "+(v.ar||"")+" · "+v.example, v.example, "اسمع المثال"); h+=sayBtn(v.w,"اسمع الكلمة: "+v.w); });
   (s.shadowing||[]).forEach(function(t){ h+=item(t,t,"اسمع وكرر"); });
   h+='</details>';
 });
 h+='<h3>الاختبارات النهائية ('+count(finals)+')</h3>';
 finals.forEach(function(e){
   h+='<details style="margin:8px 0"><summary style="min-height:44px;cursor:pointer"><b>'+esc(e.titleAr||e.level)+'</b></summary>';
   if(e.listening)h+=item("نص استماع الاختبار",e.listening.script,"اسمع نص الاستماع");
   if(e.reading)h+=item("نص قراءة الاختبار",e.reading.text,"اسمع نص القراءة");
   if(e.writing)h+=item(e.writing.promptEn,e.writing.promptEn,"اسمع مهمة الكتابة");
   h+='</details>';
 });
 h+='<h3>التقييم وتحديد المستوى</h3>';
 h+='<details style="margin:8px 0"><summary style="min-height:44px;cursor:pointer"><b>جمل تقييم الكلام</b></summary>';
 (a.SPEECH_TARGETS||[]).forEach(function(t){ h+=item(t.level+" · "+t.text,t.text,"اسمع الجملة"); });
 h+='</details>';
 h+='<details style="margin:8px 0"><summary style="min-height:44px;cursor:pointer"><b>استماع تحديد المستوى</b></summary>';
 (a.PLACEMENT_LISTENING||[]).forEach(function(t){ h+=item(t.level+" · "+t.audioText,t.audioText,"اسمع"); });
 h+='</details>';
 h+='<details style="margin:8px 0"><summary style="min-height:44px;cursor:pointer"><b>قراءة وكلام تحديد المستوى</b></summary>';
 (a.PLACEMENT_READING||[]).forEach(function(t){ h+=item(t.level+" · "+t.title,t.text,"اسمع النص"); });
 (a.PLACEMENT_SPEAKING||[]).forEach(function(t){ if(t.text)h+=item(t.level+" · "+t.text,t.text,"اسمع وكرر"); });
 h+='</details>';
 h+='<details style="margin:8px 0"><summary style="min-height:44px;cursor:pointer"><b>كلمات الإملاء الصحيحة</b></summary><div>';
 Object.keys(a.SPELLING||{}).forEach(function(k){ h+=sayBtn(a.SPELLING[k],a.SPELLING[k]); });
 h+='</div></details>';
 h+='<h3>تقييم الكتابة</h3><p>تقييم بقواعد صريحة، لا AI حقيقي. الميكروفون في Chrome أساسًا وقد لا يعمل في الغلاف، ولا يُحفظ تسجيل.</p>'+
 '<label>جرّب تصحيح الكتابة<input id="plusWriting" type="text" value="He go to school yesterday" style="width:100%;padding:12px;margin:8px 0"></label>'+
 '<button id="plusWritingBtn" class="btn btn-gold" type="button">صحح</button><div id="plusWritingOut" aria-live="polite" style="margin-top:10px"></div>';
 var box=document.createElement("section"); box.id="qulhaPlusPreview"; box.className="card"; box.style.margin="14px";
 box.innerHTML=h;
 host.prepend(box);
 box.addEventListener("click",function(ev){
   var b=ev.target.closest("[data-plus-say]"); if(!b)return;
   var text=SAY[Number(b.getAttribute("data-plus-say"))];
   if(text&&typeof window.speak==="function")window.speak(text,0.95);
 });
 var btn=document.getElementById("plusWritingBtn");
 if(btn)btn.addEventListener("click",function(){
   var text=document.getElementById("plusWriting").value, out=document.getElementById("plusWritingOut"), r=null;
   try{ if(a.checkWritingPlus) r=a.checkWritingPlus(text); else if(window.checkWritingPlus) r=window.checkWritingPlus(text); }catch(e){}
   out.textContent=r?JSON.stringify(r,null,2):"وحدة التصحيح محملة للمعاينة، وربط النتيجة بالواجهة النهائية بعد الاعتماد.";
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",render);else render();
setTimeout(render,800);
})();
