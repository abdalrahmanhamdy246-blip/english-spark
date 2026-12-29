(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function count(a){return Array.isArray(a)?a.length:0;}
function render(){
 var host=document.getElementById("view-lessons"); if(!host||document.getElementById("qulhaPlusPreview"))return;
 var c=window.QULHA_CONTENT_PLUS||{}, a=window.QulhaAssessPlus||{};
 var units=(c.b2c1Units||[]), finals=(c.finalExams||[]), stories=(c.stories||[]);
 var box=document.createElement("section"); box.id="qulhaPlusPreview"; box.className="card"; box.style.margin="14px";
 box.innerHTML='<div class="series-title">معاينة تطوير المحتوى v282</div>'+
 '<p>البنود 1–6 في دفعة أولى، والبند 7 صوتيات 7–22 من سكريبتات عبدالرحمن.</p>'+
 '<h3>1) الصوت المسجل</h3>'+
 '<p>الصوت المعتمد للإنتاج أمريكي رجالي واضح، من دون موسيقى. الإنتاج الكامل 1,046 مقطعًا فريدًا يضاف على دفعات، وصوت الجهاز بديل عند غياب أي مقطع.</p>'+
 '<h3>2–4) محتوى إضافي</h3><ul><li>وحدات B2/C1 أعمق: '+count(units)+'</li><li>اختبارات نهائية شاملة: '+count(finals)+'</li><li>قصص قراءة واستماع: '+count(stories)+'</li></ul>'+
 '<h3>5–6) تقييم وتحديد مستوى</h3><p>تقييم كلام وكتابة بقواعد صريحة، لا AI حقيقي. الميكروفون في Chrome أساسًا وقد لا يعمل في الغلاف، ولا يُحفظ تسجيل.</p>'+
 '<label>جرّب تصحيح الكتابة<input id="plusWriting" type="text" value="He go to school yesterday" style="width:100%;padding:12px;margin:8px 0"></label>'+
 '<button id="plusWritingBtn" class="btn btn-gold" type="button">صحح</button><div id="plusWritingOut" aria-live="polite" style="margin-top:10px"></div>';
 host.prepend(box);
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
