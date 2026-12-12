// غيّر الرقم ده برقم واتساب المكتب (بالصيغة الدولية بدون + )
var WHATSAPP="201000000000";
var CARS=[
{id:"sedan",n:"سيدان",d:"حتى 4 ركاب",i:'<path d="M3 15l2-5a3 3 0 012.8-2h8.4A3 3 0 0119 10l2 5v3h-2M3 15v3h2m0-3h14"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>'},
{id:"family",n:"سيارة عائلية",d:"حتى 7 ركاب",i:'<path d="M2 16V11l3-4h10l4 4h3v5h-2M2 16h2m14 0H7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/><path d="M9 7v4M2 11h20"/>'},
{id:"micro",n:"ميكروباص",d:"حتى 14 راكب",i:'<rect x="2" y="6" width="19" height="10" rx="2"/><path d="M2 11h19M8 6v5M14 6v5"/><circle cx="7" cy="18" r="1.8"/><circle cx="16" cy="18" r="1.8"/>'},
{id:"mini",n:"ميني باص",d:"للمجموعات والرحلات",i:'<rect x="1.5" y="5" width="21" height="12" rx="2"/><path d="M1.5 10h21M7 5v5M12 5v5M17 5v5"/><circle cx="6.5" cy="19" r="1.8"/><circle cx="17.5" cy="19" r="1.8"/>'},
{id:"truck",n:"سيارة نقل",d:"نقل بضائع وعفش",i:'<path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'}
];
var $=function(s){return document.querySelector(s)};
$("#carList").innerHTML=CARS.map(function(c){return '<div class="car"><a href="#book" data-id="'+c.id+'" class="pick" style="text-decoration:none"><label style="display:block;height:100%;padding:18px;border:1px solid var(--line);border-radius:14px;background:var(--panel);cursor:pointer"><svg viewBox="0 0 24 24" aria-hidden="true">'+c.i+'</svg><b>'+c.n+'</b><span>'+c.d+'</span></label></a></div>'}).join("");
$("#carPick").innerHTML=CARS.map(function(c){return '<div class="car"><input type="radio" name="car" id="c_'+c.id+'" value="'+c.id+'"><label for="c_'+c.id+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+c.i+'</svg><b>'+c.n+'</b><span>'+c.d+'</span></label></div>'}).join("");
document.querySelectorAll(".pick").forEach(function(a){a.addEventListener("click",function(){$("#c_"+a.dataset.id).checked=true})});
var today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
$("#date").min=today.toISOString().slice(0,10);
$("#ph").textContent=WHATSAPP.indexOf("1000000000")>-1?"":"+"+WHATSAPP;
function fmtDate(v){var p=v.split("-");return p[2]+" / "+p[1]+" / "+p[0]}
function fmtTime(v){var h=+v.slice(0,2),m=v.slice(3);var s=h>=12?"م":"ص";h=h%12||12;return h+":"+m+" "+s}
$("#f").addEventListener("submit",function(e){
e.preventDefault();
var car=document.querySelector("input[name=car]:checked");
var v={from:$("#from").value.trim(),to:$("#to").value.trim(),date:$("#date").value,time:$("#time").value,name:$("#name").value.trim(),phone:$("#phone").value.trim(),note:$("#note").value.trim()};
var msg="";
if(!car)msg="اختار نوع العربية الأول.";
else if(!v.from)msg="اكتب مكان الانطلاق.";
else if(!v.to)msg="اكتب الوجهة.";
else if(!v.date)msg="اختار تاريخ المشوار.";
else if(!v.time)msg="اختار الساعة.";
else if(!v.name)msg="اكتب اسمك.";
else if(!/^[0-9+\s-]{8,16}$/.test(v.phone))msg="اكتب رقم موبايل صحيح.";
$("#err").textContent=msg;
if(msg)return;
var c=CARS.filter(function(x){return x.id===car.value})[0];
var rows=[["نوع العربية",c.n],["من",v.from],["إلى",v.to],["التاريخ",fmtDate(v.date)],["الساعة",fmtTime(v.time)],["الاسم",v.name],["الموبايل",v.phone]];
if(v.note)rows.push(["ملاحظات",v.note]);
var box=$("#sum");box.innerHTML="";
rows.forEach(function(r){var d=document.createElement("div"),a=document.createElement("span"),b=document.createElement("b");a.textContent=r[0];b.textContent=r[1];d.appendChild(a);d.appendChild(b);box.appendChild(d)});
var text="طلب حجز جديد - الحوت للنقل\n"+rows.map(function(r){return r[0]+": "+r[1]}).join("\n");
$("#wa").href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(text);
$("#formBox").style.display="none";$("#done").classList.add("show");
$("#book").scrollIntoView();
});
$("#edit").addEventListener("click",function(e){e.preventDefault();$("#done").classList.remove("show");$("#formBox").style.display="block"});
