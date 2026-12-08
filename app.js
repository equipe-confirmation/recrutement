const WIL="أدرار,الشلف,الأغواط,أم البواقي,باتنة,بجاية,بسكرة,بشار,البليدة,البويرة,تمنراست,تبسة,تلمسان,تيارت,تيزي وزو,الجزائر,الجلفة,جيجل,سطيف,سعيدة,سكيكدة,سيدي بلعباس,عنابة,قالمة,قسنطينة,المدية,مستغانم,المسيلة,معسكر,ورقلة,وهران,البيض,إليزي,برج بوعريريج,بومرداس,الطارف,تندوف,تيسمسيلت,الوادي,خنشلة,سوق أهراس,تيبازة,ميلة,عين الدفلى,النعامة,عين تموشنت,غرداية,غليزان,تيميمون,برج باجي مختار,أولاد جلال,بني عباس,عين صالح,عين قزام,تقرت,جانت,المغير,المنيعة".split(",").map((w,i)=>String(i+1).padStart(2,"0")+" - "+w);
const YN=["نعم","لا"], wageLbl=a=>({"Confirmé":"كم تطلبين مقابل كل طلبية Confirmée + Livrée؟ (DA)","Suivi":"كم تطلبين مقابل كل طلبية Suivie + Livrée؟ (DA)","Confirmé + Suivi":"كم تطلبين مقابل كل طلبية Confirmée + Suivie + Livrée؟ (DA)"}[a.jobType]||"");
const S=[
["المعلومات الشخصية",[
{k:"name",l:"الاسم واللقب (Nom et prénom)",t:"text"},
{k:"phone",l:"رقم الهاتف (Numéro de téléphone)",t:"tel",ph:"05 XX XX XX XX"},
{k:"wilaya",l:"الولاية (Wilaya)",t:"select",o:WIL},
{k:"age",l:"العمر (Âge)",t:"number"},
{k:"sex",l:"الجنس (Sexe)",t:"radio",o:["امرأة|امرأة (Femme)","رجل|رجل (Homme)"]},
{k:"marital",l:"الحالة الاجتماعية (Situation familiale)",t:"radio",o:["عزباء","متزوجة","مطلقة","أرملة"]},
{k:"studying",l:"هل تدرسين حالياً؟",t:"radio",o:YN},
{k:"level",l:"ما هو مستواك الدراسي (Niveau d'études)؟ اكتبي آخر مستوى وصلتِ إليه، وإذا توقفتِ عن الدراسة اكتبي المستوى الذي توقفتِ عنده",t:"text"},
{k:"working",l:"هل تعملين حالياً؟",t:"radio",o:YN}]],
["الإمكانيات والخبرة",[
{k:"computer",l:"هل يتوفر لديك حاسوب (Ordinateur) للعمل؟",t:"radio",o:YN},
{k:"sheets",l:"هل تعرفين العمل على Google Sheets؟",t:"radio",o:["نعم، جيداً","مستوى متوسط","مستوى بسيط","لا أعرف العمل به"]},
{k:"exp",l:"هل لديك خبرة سابقة في تأكيد الطلبيات أو متابعة الطلبيات؟",t:"radio",o:YN},
{k:"formation",l:"هل سبق لك القيام بتكوين (Formation) في تأكيد الطلبيات؟",t:"radio",o:YN},
{k:"companies",l:"ما هي شركات التوصيل التي عملت معها؟ (يمكن كتابة أكثر من شركة)",t:"area",r:a=>a.exp==="نعم"},
{k:"duration",l:"ما مدة عملك في هذا المجال؟",t:"text",r:a=>a.exp==="نعم"}]],
["نوع العمل والأجر",[
{k:"jobType",l:"ما نوع العمل الذي تفضلين؟",t:"radio",o:["Confirmé|Confirmé (تأكيد الطلبيات)","Suivi|Suivi (متابعة الطلبيات)","Confirmé + Suivi|الاثنين معاً (Confirmé + Suivi)"]},
{k:"wage",l:wageLbl,t:"number",show:a=>!!a.jobType}]],
["القدرة على العمل والتوقيت",[
{k:"daily",l:"كم طلبية تستطيعين معالجتها يومياً؟",t:"radio",other:"اكتبي العدد",o:["أقل من 30","من 30 إلى 50","من 50 إلى 80","من 80 إلى 100","أكثر من 100"]},
{k:"start",l:"على أي ساعة تستطيعين البدء في العمل؟",t:"radio",other:"اكتبي التوقيت",o:["08:00","09:00","10:00","11:00","12:00"]},
{k:"end",l:"إلى أي ساعة تستطيعين مواصلة العمل؟",t:"radio",other:"اكتبي التوقيت",o:["14:00","16:00","17:30","18:00","20:00"]}]],
["التعامل مع المشاكل والزبائن",[
{k:"swap",l:"إذا كانت الطلبية لم تخرج بعد مع شركة التوصيل وكانت هناك فرصة لإجراء Swap (تبديل الطلبية أو الموديل مع الزبونة بدل تحويلها إلى Retour)، هل تستطيعين التكفل بها ومتابعتها في وقت آخر؟",t:"radio",o:YN},
{k:"resell",l:"إذا تحولت الطلبية إلى Retour أو رفض الزبون استلامها وكانت السلعة متوفرة، هل تستطيعين البحث عن زبون آخر مهتم بنفس المنتج وإعادة بيعها له؟",t:"radio",o:YN},
{k:"alt",l:"إذا كان الموديل الذي طلبته الزبونة غير متوفر (Indisponible)، هل تستطيعين اقتراح موديل آخر أو منتج بديل عليها؟",t:"radio",o:YN},
{k:"persuade",l:"كيفاش تتصرفين مع الزبونة وتقنعينها بقبول موديل آخر؟",t:"area",show:a=>a.alt==="نعم"},
{k:"rappel",l:"في حالة عدم رد الزبون على الهاتف، كم مرة تعاودين الاتصال به (Rappel)؟ اكتبي العدد أو اشرحي طريقتك",t:"area"}]]];
const $=s=>document.querySelector(s), form=$("#f"), A={}, wraps={}, fields=[], secs=[];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dig=s=>String(s||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
const opt=o=>{const[v,l]=o.split("|");return[v,l||v]};
S.forEach(([title,fs],si)=>{
  const sec=document.createElement("section");sec.className="step";sec.hidden=true;sec.dataset.title=title;
  sec.innerHTML="<h2>"+title+"</h2>";
  fs.forEach(f=>{f.si=si;fields.push(f);const w=document.createElement("div");w.className="fld";wraps[f.k]=w;
    const id="f_"+f.k,nm=`name="${f.k}" id="${id}"`;let h=`<label class="lb" for="${id}" id="lb_${f.k}"></label>`;
    if(f.t==="select")h+=`<select class="in" ${nm}><option value="">— اختاري —</option>${f.o.map(o=>`<option>${esc(o)}</option>`).join("")}</select>`;
    else if(f.t==="area")h+=`<textarea class="in" rows="3" maxlength="600" ${nm}></textarea>`;
    else if(f.t==="radio"){h+=`<div class="opts" role="radiogroup">`+f.o.map(o=>{const[v,l]=opt(o);return`<label class="pill"><input type="radio" name="${f.k}" value="${esc(v)}"><span>${esc(l)}</span></label>`}).join("");
      if(f.other)h+=`<label class="pill"><input type="radio" name="${f.k}" value="__other"><span>آخر</span></label>`;
      h+=`</div>`+(f.other?`<input class="in oth" name="${f.k}_o" maxlength="60" placeholder="${f.other}" hidden>`:"");}
    else h+=`<input class="in" ${nm} type="${f.t==="number"?"text":f.t}" ${f.t==="number"||f.t==="tel"?'inputmode="numeric"':""} maxlength="${f.t==="text"?120:20}" ${f.ph?`placeholder="${f.ph}"`:""}>`;
    w.innerHTML=h+`<small class="m"></small>`;sec.appendChild(w)});
  $("#steps").insertBefore(sec,$("#voiceStep"));secs.push(sec)});
secs.push($("#voiceStep"));
let step=0;
const val=f=>{let v=A[f.k]==="__other"?A[f.k+"_o"]:A[f.k];return String(v||"").trim()};
const vis=f=>!f.show||f.show(A), req=f=>f.r===undefined?true:(typeof f.r==="function"?f.r(A):f.r);
function refresh(){fields.forEach(f=>{wraps[f.k].hidden=!vis(f);wraps[f.k].querySelector("label").textContent=typeof f.l==="function"?f.l(A):f.l;
  if(f.other)wraps[f.k].querySelector(".oth").hidden=A[f.k]!=="__other"});}
form.addEventListener("input",e=>{const t=e.target;if(!t.name||t.name==="website")return;A[t.name]=t.value;refresh()});
form.addEventListener("change",e=>{const t=e.target;if(t.name&&t.name!=="website"){A[t.name]=t.value;refresh()}});
function normPhone(v){return dig(v).replace(/[\s\-.]/g,"").replace(/^(\+213|00213)/,"0")}
function check(f){const v=val(f);if(!vis(f))return"";
  if(!v)return req(f)?"هذا الحقل إجباري":"";
  if(f.k==="phone"&&!/^0[567]\d{8}$/.test(normPhone(v)))return"رقم هاتف جزائري غير صحيح (مثال: 0550123456)";
  if(f.k==="age"){const n=+dig(v);if(!(n>=16&&n<=65))return"العمر لازم يكون بين 16 و65"}
  if(f.k==="wage"){const n=+dig(v);if(!(n>0&&n<=1000000))return"اكتبي مبلغاً صحيحاً بالدينار"}
  return""}
function validate(si){let first=null;fields.filter(f=>f.si===si).forEach(f=>{const m=check(f),w=wraps[f.k];w.classList.toggle("bad",!!m);w.querySelector(".m").textContent=m;if(m&&!first)first=w});
  if(first){first.scrollIntoView({behavior:"smooth",block:"center"});return false}return true}
function show(n){step=n;secs.forEach((s,i)=>s.hidden=i!==n);const p=Math.round((n+1)/secs.length*100);
  $("#fill").style.width=p+"%";$("#pct").textContent=p+"%";$("#stepName").textContent=`القسم ${n+1}/${secs.length} · ${secs[n].dataset.title}`;
  $("#prev").hidden=n===0;$("#next").textContent=n===secs.length-1?"Envoyer ma candidature":"التالي";$("#err").textContent="";window.scrollTo({top:0,behavior:"smooth"})}
$("#prev").onclick=()=>show(step-1);
// ---- Recording ----
let rec,chunks=[],blob=null,stream,tick,sec=0;const MIN=20,MAX=150;
const rm=t=>$("#recMsg").textContent=t;
async function startRec(){rm("");
  if(!navigator.mediaDevices||!window.MediaRecorder){rm("متصفحك لا يدعم التسجيل. استعملي Chrome أو Safari محدّث.");return}
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){rm("لازم تسمحي باستعمال الميكروفون من إعدادات المتصفح ثم أعيدي المحاولة.");return}
  const mt=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg"].find(m=>MediaRecorder.isTypeSupported(m))||"";
  chunks=[];rec=new MediaRecorder(stream,mt?{mimeType:mt,audioBitsPerSecond:32000}:{});
  rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
  rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());clearInterval(tick);
    if(sec<MIN){blob=null;$("#player").hidden=true;rm(`التسجيل قصير جداً (${sec} ثا). المطلوب على الأقل ${MIN} ثانية.`);$("#recStart").hidden=false;$("#recAgain").hidden=true;return}
    blob=new Blob(chunks,{type:rec.mimeType||mt||"audio/webm"});$("#player").src=URL.createObjectURL(blob);$("#player").hidden=false;$("#recAgain").hidden=false;rm("")};
  rec.start();sec=0;$("#timer").textContent="● 0s";$("#recStart").hidden=true;$("#recAgain").hidden=true;$("#recStop").hidden=false;$("#player").hidden=true;
  tick=setInterval(()=>{sec++;$("#timer").textContent="● "+sec+"s";if(sec>=MAX)stopRec()},1000)}
function stopRec(){if(rec&&rec.state==="recording"){rec.stop();$("#recStop").hidden=true;$("#timer").textContent=""}}
$("#recStart").onclick=startRec;$("#recAgain").onclick=startRec;$("#recStop").onclick=stopRec;
// ---- Submit ----
const sid=()=>{let s=localStorage.getItem("sid");if(!s){s=(crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2));localStorage.setItem("sid",s)}return s};
let sending=false;
async function submit(){
  if(sending)return;$("#err").textContent="";
  if(!blob){rm("التسجيل الصوتي إجباري.");return}
  if(!$("#consent").checked){$("#consentMsg").textContent="الموافقة إجبارية قبل الإرسال.";return}$("#consentMsg").textContent="";
  for(let i=0;i<S.length;i++)if(!validate(i)){show(i);validate(i);return}
  if(!CONFIG.URL||CONFIG.URL.startsWith("PUT_")){$("#err").textContent="الموقع غير مربوط بعد (config.js).";return}
  sending=true;const b=$("#next");b.disabled=true;b.textContent="جاري الإرسال... لا تغلقي الصفحة";
  try{
    const b64=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result.split(",")[1]);r.onerror=rej;r.readAsDataURL(blob)});
    const d={token:CONFIG.TOKEN,id:sid(),website:form.website.value,consent:true,audio:b64,mime:blob.type||"audio/webm"};
    fields.forEach(f=>d[f.k]=vis(f)?val(f):"");d.phone=normPhone(d.phone);d.age=dig(d.age);d.wage=dig(d.wage);
    const c=new AbortController(),to=setTimeout(()=>c.abort(),120000);
    const r=await fetch(CONFIG.URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d),signal:c.signal});clearTimeout(to);
    const j=await r.json();if(!j.ok)throw new Error(j.error||"server");
    localStorage.removeItem("sid");$("#app").hidden=true;$("#done").hidden=false;window.scrollTo(0,0);
  }catch(e){$("#err").textContent="ما وصلتش الاستمارة. تأكدي من الإنترنت وأعيدي الضغط على الإرسال (لن تُسجَّل مرتين).";sending=false;b.disabled=false;b.textContent="Envoyer ma candidature"}}
$("#next").onclick=()=>{if(step===secs.length-1)submit();else if(validate(step))show(step+1)};
refresh();show(0);
