// 1) Create a free project at https://supabase.com
// 2) Paste your Project URL and anon/public key below.
// 3) Run supabase-setup.sql in Supabase SQL Editor.
const SUPABASE_URL = "  https://cgogfksuxahkijrhyews.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_iPzMMZM8gbgdA0tM5IbapA_9PH7RGFi";
const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PASTE_") && !SUPABASE_ANON_KEY.includes("PASTE_");
const db = configured && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll(".tab,.panel").forEach(x=>x.classList.remove("active"));
 b.classList.add("active"); $(b.dataset.tab).classList.add("active");
}));
function showNotice(){ $("setupNotice").style.display=db?"none":"block"; $("connection").textContent=db?"Connected to Supabase":"Not connected — demo mode only."; }
function formObj(form){return Object.fromEntries(new FormData(form).entries())}
function itemCard(title, sub, status, extra=""){
 return `<div class="item"><div class="itemtop"><div><b>${esc(title)}</b><div class="muted">${esc(sub)}</div>${extra}</div><span class="pill">${esc(status||"New")}</span></div></div>`;
}
async function load(){
 if(!db){["orders","guests","meetings"].forEach(id=>$(id).innerHTML='<div class="empty">Connect Supabase to store and share live records.</div>');$("summary").innerHTML='<div class="empty">No shared data connection yet.</div>';return}
 const [o,g,m]=await Promise.all([
  db.from("kitchen_orders").select("*").order("created_at",{ascending:false}).limit(30),
  db.from("guest_requests").select("*").order("created_at",{ascending:false}).limit(30),
  db.from("meeting_bookings").select("*").order("start_at",{ascending:true}).limit(50)
 ]);
 $("orders").innerHTML=o.error?`<div class="empty">${esc(o.error.message)}</div>`:o.data.map(x=>itemCard(`${x.person} · ${x.meal} × ${x.qty}`,`${x.department||"—"} · ${x.note||"No note"}`,x.status||"New",`<div class="actions"><button class="secondary" onclick="setStatus('kitchen_orders','${x.id}','Completed')">Complete</button></div>`)).join("")||'<div class="empty">No orders yet.</div>';
 $("guests").innerHTML=g.error?`<div class="empty">${esc(g.error.message)}</div>`:g.data.map(x=>itemCard(`${x.service} × ${x.qty}`,`${x.person} · ${x.guest||"Guest"} · ${x.when||"Time not set"}`,x.status||"New",`<div class="actions"><button class="secondary" onclick="setStatus('guest_requests','${x.id}','Completed')">Complete</button></div>`)).join("")||'<div class="empty">No guest requests yet.</div>';
 $("meetings").innerHTML=m.error?`<div class="empty">${esc(m.error.message)}</div>`:m.data.map(x=>itemCard(`${x.title} · ${x.room}`,`${x.person} · ${new Date(x.start_at).toLocaleString()} – ${new Date(x.end_at).toLocaleString()}`,x.status||"Booked",`<div class="actions"><button class="secondary" onclick="setStatus('meeting_bookings','${x.id}','Running')">Start / Running</button><button class="danger" onclick="setStatus('meeting_bookings','${x.id}','Closed')">Close</button></div>`)).join("")||'<div class="empty">No meetings booked.</div>';
 $("summary").innerHTML=`<div class="item">Kitchen orders: <b>${o.data?.length||0}</b></div><div class="item">Guest requests: <b>${g.data?.length||0}</b></div><div class="item">Meeting bookings: <b>${m.data?.length||0}</b></div>`;
}
async function insert(table,data,form){
 if(!db){alert("First connect Supabase. See README.md.");return}
 const {error}=await db.from(table).insert(data);
 if(error){alert("Could not save: "+error.message);return}
 form.reset();alert("Submitted successfully!");load();
}
window.setStatus=async(table,id,status)=>{
 if(!db)return;const {error}=await db.from(table).update({status}).eq("id",id);
 if(error)alert(error.message);else load();
};
$("orderForm").addEventListener("submit",e=>{e.preventDefault();const x=formObj(e.target);insert("kitchen_orders",{person:x.person,department:x.department,meal:x.meal,qty:Number(x.qty),note:x.note,status:"New"},e.target)});
$("guestForm").addEventListener("submit",e=>{e.preventDefault();const x=formObj(e.target);insert("guest_requests",{person:x.person,guest:x.guest,service:x.service,qty:Number(x.qty),when:x.when||null,note:x.note,status:"New"},e.target)});
$("meetingForm").addEventListener("submit",e=>{e.preventDefault();const x=formObj(e.target);if(new Date(x.end_at)<=new Date(x.start_at)){alert("End time must be after start time.");return}insert("meeting_bookings",{person:x.person,department:x.department,title:x.title,room:x.room,start_at:new Date(x.start_at).toISOString(),end_at:new Date(x.end_at).toISOString(),participants:Number(x.participants),status:"Booked"},e.target)});
showNotice();load();
if(db){db.channel("opas-live").on("postgres_changes",{event:"*",schema:"public"},()=>load()).subscribe()}
