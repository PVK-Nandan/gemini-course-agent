const COURSES=[
{id:1,name:"AutoCAD 2D/3D + Drafting Pro",domain:"CAD",weeks:6,price:18000,level:"Beginner",mode:"Online/Offline",jobs:"CAD Draftsman, Design Assistant",goals:["job","design","upskill"],desc:"2D drafting, 3D modelling, GD&T basics, industry drawings & portfolio."},
{id:2,name:"SolidWorks Design Engineer",domain:"CAD",weeks:10,price:32000,level:"Beginner–Intermediate",mode:"Hybrid",jobs:"Design Engineer, Product Designer",goals:["job","design"],desc:"Part/assembly/sheet-metal, surfacing, drawings, CSWP-style projects."},
{id:3,name:"CATIA V5 Automotive Design",domain:"CAD",weeks:12,price:38000,level:"Intermediate",mode:"Offline/Hybrid",jobs:"Automotive Design Engineer",goals:["design","upskill"],desc:"Part design, GSD surfacing, assembly, automotive BIW/plastic basics."},
{id:4,name:"Creo Parametric + Product Design",domain:"Product Design",weeks:10,price:34000,level:"Intermediate",mode:"Hybrid",jobs:"Product Design Engineer",goals:["design","job"],desc:"Parametric modelling, mechanism, DFM/DFA, real product case studies."},
{id:5,name:"Mastercam CNC Programming",domain:"CAM",weeks:8,price:30000,level:"Beginner–Intermediate",mode:"Offline",jobs:"CNC Programmer, CAM Engineer",goals:["manufacturing","job"],desc:"2D/3D toolpaths, milling & turning, post-processing, shop-floor practice."},
{id:6,name:"CNC Machine Operation & Setting",domain:"CNC Programming",weeks:6,price:22000,level:"Beginner",mode:"Offline",jobs:"CNC Operator/Setter",goals:["manufacturing","job"],desc:"G-code/M-code, offsets, tooling, VMC/turning centre hands-on."},
{id:7,name:"ANSYS FEA / CAE Simulation",domain:"CAE",weeks:10,price:36000,level:"Intermediate",mode:"Online/Hybrid",jobs:"CAE Analyst, Simulation Engineer",goals:["simulation","upskill"],desc:"Static, modal, thermal & CFD basics, meshing, report writing."},
{id:8,name:"HyperMesh + Radioss Crash/ NVH",domain:"CAE",weeks:12,price:45000,level:"Advanced",mode:"Hybrid",jobs:"CAE Engineer (Automotive)",goals:["simulation"],desc:"Pre-processing, crash & NVH workflows used in automotive CAE."},
{id:9,name:"Industrial Robotics (Fanuc/KUKA)",domain:"Robotics",weeks:8,price:40000,level:"Intermediate",mode:"Offline",jobs:"Robotics Engineer, Automation Engineer",goals:["automation","job"],desc:"Robot programming, teach pendant, pick-&-place, welding cells, safety."},
{id:10,name:"PLC, SCADA & Industrial Automation",domain:"Industrial Automation",weeks:10,price:35000,level:"Beginner–Intermediate",mode:"Hybrid",jobs:"Automation Engineer, Maintenance Engineer",goals:["automation","job","upskill"],desc:"Siemens/Allen-Bradley PLC, HMI, SCADA, drives, panel wiring basics."},
{id:11,name:"Mechanical Design Job-Ready Combo",domain:"Product Design",weeks:16,price:55000,level:"Beginner",mode:"Hybrid",jobs:"Design Engineer (placement track)",goals:["job","design"],desc:"AutoCAD + SolidWorks + GD&T + interview prep + placement assistance."},
{id:12,name:"Manufacturing & CNC Job-Ready Combo",domain:"CAM",weeks:14,price:48000,level:"Beginner",mode:"Offline",jobs:"CNC Programmer (placement track)",goals:["job","manufacturing"],desc:"CNC operation + Mastercam + quality basics + placement assistance."}];
const CAREERS=[
{t:"Design Engineer Path",s:"AutoCAD → SolidWorks/CATIA → GD&T → portfolio → design interviews",c:"₹3–6 LPA entry"},
{t:"CNC / Manufacturing Path",s:"CNC Operation → Mastercam → quality & inspection → shop-floor lead",c:"₹2.5–5 LPA entry"},
{t:"CAE Analyst Path",s:"FEA fundamentals → ANSYS → HyperMesh → automotive simulation projects",c:"₹4–8 LPA entry"},
{t:"Automation Path",s:"PLC/SCADA → Robotics → plant automation projects → Industry 4.0 roles",c:"₹3.5–7 LPA entry"}];
let leads=JSON.parse(localStorage.getItem("geminiLeads")||"[]");
const $=id=>document.getElementById(id), inr=n=>"₹"+n.toLocaleString("en-IN");
function save(){localStorage.setItem("geminiLeads",JSON.stringify(leads));$("statLeads").textContent=leads.length;renderAdmin()}
// Catalogue
const domains=["All",...new Set(COURSES.map(c=>c.domain))];
$("filters").innerHTML=domains.map((d,i)=>`<button class="${i?'':'on'}" data-d="${d}">${d}</button>`).join("");
$("filters").onclick=e=>{if(e.target.tagName!=="BUTTON")return;document.querySelectorAll("#filters button").forEach(b=>b.classList.remove("on"));e.target.classList.add("on");renderCourses(e.target.dataset.d)};
function renderCourses(d="All"){$("courseCards").innerHTML=COURSES.filter(c=>d==="All"||c.domain===d).map(c=>`
<div class="course"><span class="tag">${c.domain}</span><h3>${c.name}</h3><p class="muted">${c.desc}</p>
<p>⏱ ${c.weeks} weeks · ${c.level} · ${c.mode}</p><p class="muted">🎯 Jobs: ${c.jobs}</p>
<p class="price">${inr(c.price)}</p><button onclick="enrolCourse(${c.id})">Enrol / Enquire →</button></div>`).join("")}
window.enrolCourse=id=>{$("lCourse").value=id;document.querySelector("#enrol").scrollIntoView({behavior:"smooth"});bot(`Great choice! Fill the enrolment form below for ${COURSES.find(c=>c.id==id).name} and our counsellor will call you.`)};
$("lCourse").innerHTML=COURSES.map(c=>`<option value="${c.id}">${c.name} — ${inr(c.price)}</option>`).join("");
$("careerCards").innerHTML=CAREERS.map(c=>`<div class="course"><h3>${c.t}</h3><p>${c.s}</p><p class="price">${c.c}</p></div>`).join("");
// Recommendation engine (scoring: goal 50, budget 30, level fit 20)
function recommend(goal,exp,budget){return COURSES.map(c=>{let s=0;
 if(c.goals.includes(goal))s+=50; if(c.price<=budget)s+=30; else if(c.price<=budget*1.3)s+=12;
 if(exp==="student"&&c.level.includes("Beginner"))s+=20; if(exp==="fresher"&&!c.level.includes("Advanced"))s+=18;
 if(exp==="experienced"&&(c.level.includes("Intermediate")||c.level.includes("Advanced")))s+=20;
 return{...c,score:s}}).sort((a,b)=>b.score-a.score).slice(0,3)}
$("recommendBtn").onclick=()=>{const r=recommend($("goal").value,$("exp").value,+$("budget").value);
 $("recResult").innerHTML=r.map((c,i)=>`<div class="rec"><b>${i?"Alternative":"⭐ Best match"}: ${c.name}</b> (${c.score}% fit)<br>${c.desc}<br>⏱ ${c.weeks} weeks · ${inr(c.price)} · Jobs: ${c.jobs}<br><button onclick="enrolCourse(${c.id})">Enquire now →</button></div>`).join("");
 bot(`Based on your goal, experience and budget, my top recommendation is ${r[0].name} (${r[0].score}% fit, ${inr(r[0].price)}, ${r[0].weeks} weeks). Want me to book a free counselling call? Fill the enrolment form below 👇`)};
// Chat agent (rule-based NLU + optional LLM hook: window.LLM_ENDPOINT)
function bot(t){const d=document.createElement("div");d.className="msg bot";d.textContent=t;$("chatLog").appendChild(d);$("chatLog").scrollTop=1e6}
function user(t){const d=document.createElement("div");d.className="msg user";d.textContent=t;$("chatLog").appendChild(d);$("chatLog").scrollTop=1e6}
function agentReply(q){q=q.toLowerCase();
 const course=COURSES.find(c=>q.includes(c.domain.toLowerCase())||q.includes(c.name.split(" ")[0].toLowerCase()));
 if(/fee|price|cost/.test(q)&&course)return `${course.name} costs ${inr(course.price)} for ${course.weeks} weeks (${course.mode}). EMI/counselling options available — shall I book a free call?`;
 if(/job|placement|career/.test(q))return "We provide career guidance + placement assistance: resume building, mock interviews and employer referrals. Job-ready combos (Design / CNC) have the strongest placement track. What's your qualification and target role?";
 if(/fresher|student|beginner|start/.test(q))return "For freshers I recommend starting with AutoCAD + SolidWorks (Design) or CNC Operation + Mastercam (Manufacturing). Use the recommendation panel → or tell me: design, manufacturing, simulation or automation?";
 if(/robot|plc|automation/.test(q))return "For automation: PLC/SCADA (10 wks, ₹35,000) then Industrial Robotics Fanuc/KUKA (8 wks, ₹40,000). Entry roles ₹3.5–7 LPA. Want details or a counselling call?";
 if(/cnc|cam|mastercam|manufactur/.test(q))return "Manufacturing path: CNC Operation (6 wks, ₹22,000) → Mastercam Programming (8 wks, ₹30,000), or the 14-week job-ready combo (₹48,000) with placement assistance.";
 if(/cae|ansys|simulation|fea/.test(q))return "CAE path: ANSYS FEA (10 wks, ₹36,000) for entry, HyperMesh/Radioss (12 wks, ₹45,000) for automotive crash/NVH roles (₹4–8 LPA).";
 if(/cad|design|solidworks|catia|autocad/.test(q))return "Design path: AutoCAD (₹18,000) → SolidWorks (₹32,000) / CATIA (₹38,000). The 16-week Mechanical Design Combo (₹55,000) is our placement track.";
 if(/enrol|join|admission|book|call|counsell/.test(q))return "Perfect — fill the enrolment form below (name, WhatsApp number, course) and our counsellor will call you. It takes 30 seconds 👇";
 if(/online|offline|mode|location/.test(q))return "Most courses are Online/Hybrid; CNC, Robotics and Mastercam include offline hands-on practice. Tell me your city in the form and we'll confirm the nearest batch.";
 if(/duration|how long|weeks/.test(q))return "Courses run 6–16 weeks depending on track. Job-ready combos are 14–16 weeks including placement prep.";
 if(course)return `${course.name}: ${course.desc} ${course.weeks} weeks, ${inr(course.price)}, jobs: ${course.jobs}. Want to enrol?`;
 return "I can help with course selection, fees, duration, career paths and enrolment. Try: “I'm a fresher, want a design job, budget 30k” — or use the recommendation panel."}
$("chatForm").onsubmit=e=>{e.preventDefault();const v=$("chatInput").value.trim();if(!v)return;user(v);$("chatInput").value="";setTimeout(()=>bot(agentReply(v)),350)};
const QUICK=["I'm a fresher, want a design job","CNC course fees?","Robotics career path","Book a counselling call","Placement support?"];
$("quick").innerHTML=QUICK.map(q=>`<button>${q}</button>`).join("");
$("quick").onclick=e=>{if(e.target.tagName==="BUTTON"){user(e.target.textContent);setTimeout(()=>bot(agentReply(e.target.textContent)),350)}};
bot("Hi! I'm Gemini Education's AI Course Advisor 🤖 Tell me your goal — design, CNC/manufacturing, CAE simulation, or robotics/automation — and I'll recommend the right course with fees and career outcomes.");
// Lead capture + qualification scoring
function scoreLead(l){let s=0;s+=l.when==="now"?35:l.when==="month"?22:8;
 s+=l.budget==="high"?25:l.budget==="mid"?18:10; s+=l.status==="Working professional"?15:l.status==="Fresher"?14:10;
 if(l.phone.replace(/\D/g,"").length>=10)s+=15; if(l.email.includes("@"))s+=5; if(l.msg.length>15)s+=5; return Math.min(100,s)}
$("leadForm").onsubmit=e=>{e.preventDefault();const course=COURSES.find(c=>c.id==$("lCourse").value);
 const l={name:$("lName").value,phone:$("lPhone").value,email:$("lEmail").value,city:$("lCity").value,course:course.name,when:$("lWhen").value,status:$("lStatus").value,budget:$("lBudget").value,msg:$("lMsg").value,at:new Date().toISOString()};
 l.score=scoreLead(l);l.priority=l.score>=70?"Hot":l.score>=40?"Warm":"Cold";leads.unshift(l);save();
 $("leadResult").innerHTML=`<div class="success">✅ Thank you, ${l.name}! Your enquiry for <b>${course.name}</b> is received. Lead priority: <b>${l.priority}</b> (${l.score}/100). Our counsellor will contact you on ${l.phone} ${l.priority==="Hot"?"within 1 hour":l.priority==="Warm"?"within 24 hours":"soon"}.</div>`;
 bot(`Thanks ${l.name}! Enquiry received for ${course.name}. Our counsellor will reach out on WhatsApp shortly. All the best for your career! 🚀`)};
// Admin
function renderAdmin(){const q=($("adminSearch").value||"").toLowerCase(),f=$("adminFilter").value;
 const rows=leads.filter(l=>(!f||l.priority===f)&&(l.name+l.phone+l.course).toLowerCase().includes(q));
 $("adminStats").innerHTML=`<p>Total <b>${leads.length}</b> · 🔴 Hot <b>${leads.filter(l=>l.priority==="Hot").length}</b> · 🟠 Warm <b>${leads.filter(l=>l.priority==="Warm").length}</b> · 🔵 Cold <b>${leads.filter(l=>l.priority==="Cold").length}</b></p>`;
 $("leadRows").innerHTML=rows.map(l=>`<tr><td>${l.name}</td><td>${l.phone}</td><td>${l.course}</td><td>${l.score}</td><td class="${l.priority.toLowerCase()}">${l.priority}</td><td>${l.status}</td><td>${l.when}</td></tr>`).join("")||`<tr><td colspan="7" class="muted">No leads yet — submit the enrolment form or load sample leads.</td></tr>`}
$("adminSearch").oninput=renderAdmin;$("adminFilter").onchange=renderAdmin;
$("seedBtn").onclick=()=>{[["Arjun Reddy","+91 9876543210","arjun@mail.com","Hyderabad",2,"now","Fresher","mid","Mechanical fresher, design job"],
["Priya Sharma","+91 9123456780","priya@mail.com","Pune",7,"month","Working professional","high","Want CAE upskill"],
["Rahul Verma","+91 9988776655","rahul@mail.com","Lucknow",6,"later","Student","low",""]].forEach(a=>{
 const l={name:a[0],phone:a[1],email:a[2],city:a[3],course:COURSES.find(c=>c.id===a[4]).name,when:a[5],status:a[6],budget:a[7],msg:a[8],at:new Date().toISOString()};
 l.score=scoreLead(l);l.priority=l.score>=70?"Hot":l.score>=40?"Warm":"Cold";leads.unshift(l)});save()};
$("exportCsv").onclick=()=>{const csv="Name,Phone,Email,City,Course,Score,Priority,Status,When\n"+leads.map(l=>[l.name,l.phone,l.email,l.city,`"${l.course}"`,l.score,l.priority,l.status,l.when].join(",")).join("\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="gemini-leads.csv";a.click()};
renderCourses();save();
