(()=>{
"use strict";
const TUITION=14000,EXAM=350,ADVEXAM=650,STARTUP=25000;
const T={
 electrician:{name:"Electrical Technology",trade:"Electrician",cert:"Electrical Technology Certificate",years:4,median:63190,journey:"Journeyman Electrician",credential:"Journeyman Electrician License",kind:"License",advanced:"Master Electrician",advancedCredential:"Master Electrician License",contractor:"Licensed Electrical Contractor"},
 plumbing:{name:"Plumbing & Pipefitting",trade:"Plumber / Pipefitter",cert:"Plumbing Technology Certificate",years:4,median:63800,journey:"Journeyman Plumber",credential:"Journeyman Plumber License",kind:"License",advanced:"Master Plumber",advancedCredential:"Master Plumber License",contractor:"Licensed Plumbing Contractor"},
 hvac:{name:"HVAC & Refrigeration",trade:"HVAC Technician",cert:"HVAC/R Trade Certificate",years:3,median:61010,journey:"HVAC/R Service Technician",credential:"EPA Section 608 Technician Certification",kind:"Certification",advanced:"Senior HVAC/R Technician",advancedCredential:"Advanced HVAC/R Service Certificate",contractor:"HVAC/R Service Contractor"},
 welding:{name:"Welding & Fabrication",trade:"Welder",cert:"Welding & Fabrication Certificate",years:2,median:53750,journey:"Certified Welder",credential:"AWS Certified Welder Credential",kind:"Certification",advanced:"Certified Welding Inspector",advancedCredential:"Welding Inspection Certification",contractor:"Independent Fabrication Contractor"},
 automotive:{name:"Automotive Technology",trade:"Automotive Technician",cert:"Automotive Technology Certificate",years:2,median:50620,journey:"Automotive Service Technician",credential:"ASE Professional Technician Certification",kind:"Certification",advanced:"ASE Master Technician",advancedCredential:"ASE Master Technician Certification",contractor:"Automotive Shop Contractor"},
 carpentry:{name:"Carpentry & Construction",trade:"Carpenter",cert:"Carpentry & Construction Certificate",years:3,median:60580,journey:"Journeyman Carpenter",credential:"Journeyman Carpenter Certificate",kind:"Certificate",advanced:"Construction Foreman",advancedCredential:"Construction Supervision Certificate",contractor:"Licensed General Contractor"}
};
const TRADE_ICONS={electrician:"emoji/26a1.png",plumbing:"emoji/1f527.png",hvac:"emoji/1f9ca.png",welding:"emoji/1f525.png",automotive:"emoji/1f697.png",carpentry:"emoji/1f528.png"};
const tradeIconPath=k=>TRADE_ICONS[k]||"emoji/1f527.png";
const assetIcon=(src,alt,size=18)=>"<img src='"+src+"' alt='"+alt+"' style='width:"+size+"px;height:"+size+"px;object-fit:contain;vertical-align:middle;margin-right:7px'>";
const tradeIcon=(k,size=20)=>assetIcon(tradeIconPath(k),T[k]?T[k].trade:"Skilled trade",size);
const KEYS=Object.keys(T),modern=()=>Number(state.birthYear||0)+Number(state.age||0)>=1980&&!(typeof isOldEra==="function"&&isOldEra());
const tradeCountry = () => escAttr(COUNTRIES[state.country]?.[0] || state.country || "");
const creds=()=>Array.isArray(state.tradeCredentials)?state.tradeCredentials:(state.tradeCredentials=[]),careers=()=>state.tradeCareers||(state.tradeCareers={}),skills=()=>state.tradeSkills||(state.tradeSkills={});
const has=id=>creds().some(x=>(typeof x==="string"?x:x&&x.id)===id),skill=k=>Math.max(0,Math.min(100,Number(skills()[k])||0)),save=()=>window.blSaveLife&&window.blSaveLife();
const money=n=>typeof usd==="function"?usd(n):"$"+Math.round(n).toLocaleString("en-US"),sayNotice=(a,b)=>notice(a,b,null,true),enqueue=fn=>{
  const lifeId=state.lifeId, age=state.age;
  queuePopup(()=>{if(state.lifeId===lifeId&&state.age===age&&!state.dead)fn();});
};
const grant=(id,name,trade,kind)=>{if(!has(id))creds().push({id,name,trade,kind,earnedYear:Number(state.birthYear||0)+Number(state.age||0)});};
const rec=k=>careers()[k]||(careers()[k]={trade:k,route:null,stage:"apprentice",apprenticeYears:0,stageYears:0,totalYears:0,lastAge:Number(state.age)||0,lastExamAge:-1,lastTrainingAge:-1,lastEventAge:-1,examReady:false});
const qualified=k=>has(k+"-school"),whyLocked=k=>qualified(k)?"":"Requires "+T[k].cert+". Complete Trade School first.",employed=k=>!!(state.job&&state.job.tradeCode===k);
const baseSalary=(k,stage,step,route)=>{const d=T[k],factor={apprentice:Math.min(.84,.45+.12*Math.max(0,(step||1)-1)),journeyman:1,foreman:1.22,manager:1.45,advanced:1.38,contractor:1.55}[stage]||.45,n=Math.round(d.median*factor*(route==="union"?1.07:1));return n;};
const salary=(...args)=>wage(baseSalary(...args));
const eduBase=window.openEducation;
if(typeof eduBase==="function")window.openEducation=function(){const out=eduBase.apply(this,arguments);if(!modern()||sTitle.textContent!=="EDUCATION"||sList.querySelector("[data-trade-school]"))return out;const active=state.tradeSchool&&state.tradeSchool.status==="enrolled"?state.tradeSchool:null,count=creds().filter(x=>x&&x.kind==="Trade School Certificate").length,sec=document.createElement("div"),row=document.createElement("div");sec.className="sec";sec.textContent="Technical Training";row.className="row";row.dataset.tradeSchool="1";row.innerHTML=assetIcon("edu/grad-cap.png","Trade School",32)+"<div class='t'><b>Trade School</b><span>"+(active?T[active.trade].name+" · Two-year program":count?count+" trade certificate"+(count===1?"":"s")+" earned":"Choose a trade · 2 years")+"</span></div><div class='chev'>›</div>";sList.append(sec,row);row.onclick=openTradeSchool;return out;};
const occBase=window.openOccupation;
if(typeof occBase==="function")window.openOccupation=function(){const out=occBase.apply(this,arguments);if(!modern()||sTitle.textContent!=="OCCUPATION")return out;const p=sList.querySelector('[data-go="parttime"]'),r=sList.querySelector('[data-go="restaurants"]');if(!p||!r||sList.querySelector('[data-go="tradejobs"]'))return out;const row=document.createElement("div");row.className="row";row.dataset.go="tradejobs";row.innerHTML=assetIcon("emoji/1f6a7.png","Skilled trades",32)+"<div class='t'><b>Trade Jobs</b><span>Union and independent skilled-trade careers</span></div><div class='chev'>›</div>";p.insertAdjacentElement("afterend",row);row.onclick=openTradeJobs;return out;};
function enrollmentLock(){if(state.dead||state.prison)return "You cannot enroll right now.";if(!modern())return "Available in the modern era (1980 onward).";if(Number(state.age)<18)return "You must be 18 and finish high school first.";if(!state.graduated&&!state.ged&&!state.goldenDiploma)return "A high-school diploma or equivalent is required.";if(state.school)return "Finish your current school program before enrolling.";if(state.tradeSchool&&state.tradeSchool.status==="enrolled")return "You are already enrolled in a trade program.";return "";}
function openTradeSchool(){
 if(!modern())return sayNotice("Trade School","Programs are available in the modern era (1980 onward).");sTitle.textContent="TRADE SCHOOL";sSub.style.display="none";sBack.innerHTML=BACK_ICON;sBack.onclick=openEducation;
 const s=state.tradeSchool&&state.tradeSchool.status==="enrolled"?state.tradeSchool:null;
 let h="<style>#screen .tx{padding:12px;color:#f1f2f4}#screen .txh{padding:16px;border:1px solid #3b344a;border-radius:15px;background:linear-gradient(145deg,#282333,#17191e);margin-bottom:12px}#screen .txh small{color:#c6a7ff;letter-spacing:1.4px;text-transform:uppercase;font-weight:800}#screen .txh h2{margin:6px 0;color:#fff;font-size:21px}#screen .txh p{margin:0;color:#b9b7c2;font-size:12px;line-height:1.45}#screen .txc{border:1px solid #343941;background:#20242a;border-radius:12px;margin:8px 0;padding:11px;cursor:pointer}#screen .txc b{display:block;color:#f5f5f5;font-size:13px}#screen .txc span{display:block;color:#aeb4bd;font-size:11px;margin-top:4px;line-height:1.4}#screen .txbar{height:6px;background:#30343b;border-radius:9px;overflow:hidden;margin-top:8px}#screen .txbar i{display:block;height:100%;background:#43bd71}</style><div class='tx'><div class='txh'><small>Technical education · "+tradeCountry()+"</small><h2>"+assetIcon("edu/grad-cap.png","Trade School",24)+"Choose a trade. Build a career.</h2><p>Complete a two-year program, earn a trade certificate, then gain paid experience toward professional credentials and leadership.</p></div>";
 if(s){const d=T[s.trade],year=Math.min(2,Number(state.age)-s.startAge),sk=Math.max(0,Math.min(100,Number(s.skill)||0)),gr=Math.max(0,Math.min(100,Number(s.grades)||0));h+="<div class='txc'><b>"+tradeIcon(s.trade)+d.name+" · Year "+Math.max(1,year+1)+" of 2</b><span>"+s.name+" · tuition paid by "+(s.method==="loan"?"student loans":"bank balance")+"</span></div><div class='txc'><b>Practical Skill · "+Math.round(sk)+"%</b><div class='txbar'><i style='width:"+Math.max(2,sk)+"%'></i></div></div><div class='txc'><b>Grades · "+Math.round(gr)+"%</b><div class='txbar'><i style='width:"+Math.max(2,gr)+"%'></i></div></div><div class='sec'>"+assetIcon("emoji/1f4da.png","School year",18)+"This School Year</div><div class='row' data-school-action='study'>"+assetIcon("emoji/1f4da.png","Study",32)+"<div class='t'><b>Study Trade Theory</b><span>"+(s.studyAge===state.age?"Completed this year":"Improve grades and exam preparation")+"</span></div><div class='chev'>›</div></div><div class='row' data-school-action='lab'>"+tradeIcon(s.trade,32)+"<div class='t'><b>Shop Lab Practice</b><span>"+(s.labAge===state.age?"Completed this year":"Improve practical skill")+"</span></div><div class='chev'>›</div></div><div class='sec'>"+assetIcon("edu/grad-cap.png","Program details",18)+"Program Details</div><div class='txc'><b>"+tradeIcon(s.trade)+d.cert+"</b><span>2 years · "+money(TUITION/2)+" per year · "+money(TUITION)+" total</span></div>";sList.innerHTML=h+"</div>";sList.querySelectorAll("[data-school-action]").forEach(r=>r.onclick=()=>schoolAction(r.dataset.schoolAction));}
 else{const lock=enrollmentLock();if(lock)h+="<div class='txc'><b>Enrollment requirements</b><span>"+lock+"</span></div>";h+="<div class='sec'>Available Programs · 2 years each</div>";KEYS.forEach(k=>{const d=T[k],done=qualified(k);h+="<div class='row' data-program='"+k+"'>"+tradeIcon(k,32)+"<div class='t'><b>"+d.name+(done?" · Completed":"")+"</b><span>"+(done?d.cert+" earned":lock||"2-year program · "+money(TUITION)+" total · unlocks paid apprentice jobs")+"</span></div><div class='chev'>&rsaquo;</div></div>";});const list=creds().filter(x=>x&&x.trade&&x.kind);if(list.length){h+="<div class='sec'>"+assetIcon("edu/grad-cap.png","Credentials",18)+"Trade Credentials</div>";list.forEach(x=>h+="<div class='row'>"+tradeIcon(x.trade,32)+"<div class='t'><b>"+x.name+"</b><span>"+(T[x.trade]?T[x.trade].name:x.trade)+" · "+(x.earnedYear||"Earned")+"</span></div></div>");}sList.innerHTML=h+"</div>";sList.querySelectorAll("[data-program]").forEach(r=>r.onclick=()=>{const k=r.dataset.program;if(qualified(k))return sayNotice("Program completed","You already earned "+T[k].cert+".");const lock=enrollmentLock();if(lock)return sayNotice("Cannot enroll",lock);enrollCard(k);});}
 sList.scrollTop=0;screen.classList.add("open");
}
function enrollCard(k){const d=T[k];jCard({tag:"Trade School",iconSrc:tradeIconPath(k),title:d.name,close:true,lead:"Complete this two-year program to earn "+d.cert+" and unlock paid apprentice jobs.",rows:[["Length","2 years"],["Tuition",money(TUITION)+" total"],["Credential",d.cert],["Career Path","Certificate → apprenticeship → "+d.journey]],choices:[["Pay from bank · "+money(TUITION),()=>startSchool(k,"cash")],["Finance with student loans",()=>startSchool(k,"loan")],["Decide later",()=>{}]]});}
function startSchool(k,method){if(qualified(k))return sayNotice("Program completed","You already earned this certificate.");const lock=enrollmentLock();if(lock)return sayNotice("Cannot enroll",lock);if(method==="cash"&&Number(state.money||0)<TUITION)return sayNotice("Not enough money","You need "+money(TUITION)+" in your bank balance.");if(method==="cash")state.money=Math.max(0,Number(state.money||0)-TUITION);else state.studentLoans=Math.max(0,Number(state.studentLoans||0))+TUITION;const ns=["Metro Technical College","National Trade Institute","Great Lakes Technical School","American Skills College","United States Trade Academy"],name=ns[Math.floor(Math.random()*ns.length)];state.tradeSchool={trade:k,name,status:"enrolled",startAge:Number(state.age)||0,years:2,tuition:TUITION,method,grades:rint(48,68),skill:rint(28,42),studyAge:-1,labAge:-1,lastAge:Number(state.age)||0};renderStats();say("I enrolled at "+name+" to study "+T[k].name+".");save();openTradeSchool();notice("Trade School enrollment","You are enrolled in the two-year "+T[k].name+" program at "+name+".");}
function schoolAction(type){const s=state.tradeSchool;if(!s||s.status!=="enrolled")return;if(type==="study"){if(s.studyAge===state.age)return sayNotice("Already studied","You can study once per school year.");s.studyAge=state.age;s.grades=clamp(Number(s.grades||50)+rint(7,13));s.stress=clamp(Number(s.stress||15)+rint(3,7));state.stats.Smarts=clamp(state.stats.Smarts+1);say("I studied the theory and safety codes for "+T[s.trade].name+".");save();notice("Study session","Your grades improved to "+s.grades+"%. Coursework added some stress.",openTradeSchool,true);}else{if(s.labAge===state.age)return sayNotice("Already practiced","You can attend one shop lab per school year.");s.labAge=state.age;s.skill=clamp(Number(s.skill||0)+rint(8,16));say("I practiced "+T[s.trade].name+" skills in the workshop.");save();notice("Shop practice","Your practical skill improved to "+s.skill+"%.",openTradeSchool,true);}}
function openTradeJobs(){if(!modern())return sayNotice("Trade Jobs","Trade pathways are available in the modern era (1980 onward).");sTitle.textContent="TRADE JOBS";sSub.style.display="none";sBack.innerHTML=BACK_ICON;sBack.onclick=openOccupation;let h="<style>#screen .tj{padding:12px;color:#f1f2f4}#screen .tjh{padding:16px;border:1px solid #3b344a;border-radius:15px;background:linear-gradient(145deg,#282333,#17191e);margin-bottom:12px}#screen .tjh small{color:#c6a7ff;letter-spacing:1.4px;text-transform:uppercase;font-weight:800}#screen .tjh h2{margin:6px 0;color:#fff;font-size:21px}#screen .tjh p{margin:0;color:#b9b7c2;font-size:12px;line-height:1.45}#screen .tjc{border:1px solid #343941;background:#20242a;border-radius:12px;margin:8px 0;padding:11px;cursor:pointer}#screen .tjc b{display:block;color:#f5f5f5;font-size:13px}#screen .tjc span{display:block;color:#aeb4bd;font-size:11px;margin-top:4px}</style><div class='tj'><div class='tjh'><small>Skilled trades · "+tradeCountry()+"</small><h2>"+assetIcon("emoji/1f6a7.png","Trade jobs",24)+"Trade Jobs</h2><p>Earn a field certificate, then choose a union apprenticeship or independent employer. Apprentices earn wages while gaining experience.</p></div>";if(state.tradeSchool&&state.tradeSchool.status==="enrolled")h+="<div class='tjc'><b>Currently in Trade School</b><span>Finish "+T[state.tradeSchool.trade].name+" before applying.</span></div>";h+="<div class='sec'>"+assetIcon("emoji/1f6a7.png","Career pathways",18)+"Career Pathways</div>";KEYS.forEach(k=>{const d=T[k],c=careers()[k],lock=whyLocked(k),p=c?(c.stage==="apprentice"?"Apprentice · "+c.apprenticeYears+"/"+d.years+" years":c.stage==="journeyman"?d.journey:c.stage==="foreman"?d.trade+" Foreman":c.stage==="manager"?d.trade+" Project Manager":c.stage==="advanced"?d.advanced:d.contractor):"";h+="<div class='row' data-trade='"+k+"'>"+tradeIcon(k,32)+"<div class='t'><b>"+d.name+"</b><span>"+(lock||p||d.cert+" · "+d.years+"-year paid apprenticeship")+"</span></div><div class='chev'>&rsaquo;</div></div>";});sList.innerHTML=h+"</div>";sList.scrollTop=0;sList.querySelectorAll("[data-trade]").forEach(r=>r.onclick=()=>openTrack(r.dataset.trade));screen.classList.add("open");}
function roleTitle(k,c){const d=T[k],n=Math.max(1,Math.min(d.years,(Number(c.apprenticeYears)||0)+1));if(c.stage==="apprentice")return d.trade+" Apprentice "+["I","II","III","IV","V"][n-1];if(c.stage==="journeyman")return d.journey;if(c.stage==="foreman")return d.trade+" Foreman";if(c.stage==="manager")return d.trade+" Project Manager";if(c.stage==="advanced")return d.advanced;return d.contractor;}
function updateJob(k,c){if(!employed(k))return;const step=Math.min(T[k].years,Math.max(1,(Number(c.apprenticeYears)||0)+1));state.job.t=roleTitle(k,c);state.job.tradeStage=c.stage;state.job.tradePath=c.route;state.job.pay=salary(k,c.stage,step,c.route);state.job.ladder=[{t:state.job.t,pay:state.job.pay}];state.job.rank=0;state.job.icon=tradeIconPath(k);renderAvatar();renderStats();}
function tradeRow(title, detail, icon, action = "") {
  return `<div class="row" ${action}>${assetIcon(icon, "", 32)}<div class="t"><b>${title}</b><span>${detail}</span></div>${action ? CHEV : ""}</div>`;
}

function ladder(key, career) {
  const trade = T[key], stage = career?.stage;
  const rows = [
    ["Apprentice I–" + ["", "I", "II", "III", "IV", "V"][trade.years], `Paid training · ${trade.years} years`],
    [trade.journey, has(key + "-journey") ? "Credential earned" : "Requires apprenticeship and exam"],
    [`${trade.trade} Foreman`, ["foreman", "manager", "advanced", "contractor"].includes(stage) ? "Unlocked" : "Requires 2 journey-level years"],
    [`${trade.trade} Project Manager`, stage === "manager" ? "Unlocked" : "Requires foreman experience"],
    [trade.advanced, ["advanced", "contractor"].includes(stage) ? "Credential earned" : "Requires 3 journey-level years and exam"],
    [trade.contractor, stage === "contractor" ? "Unlocked" : "Requires advanced credential and startup funds"],
  ];
  return `<div class="sec">${assetIcon("emoji/1f4c8.png", "", 18)}Career Ladder</div>` +
    rows.map(([title, detail]) => tradeRow(title, detail, tradeIconPath(key))).join("");
}

function tradeProgressBar(label, value) {
  const percent = Math.round(clamp(value));
  return `<div class="rel" role="meter" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}">${label} ${percent}% <i><u style="width:${percent}%;background:#2fa03b"></u></i></div>`;
}

function openTrack(key) {
  const trade = T[key], career = careers()[key], icon = tradeIconPath(key);
  const school = state.tradeSchool?.status === "enrolled" && state.tradeSchool.trade === key;
  const lock = school ? "" : whyLocked(key);
  sTitle.textContent = trade.trade.toUpperCase();
  sSub.style.display = "none";
  sBack.innerHTML = BACK_ICON;
  sBack.onclick = openTradeJobs;

  let html = `<style>#screen .trade-track-heading{margin:12px;padding:16px;border:1px solid #3b344a;border-radius:15px;background:linear-gradient(145deg,#282333,#17191e)}#screen .trade-track-heading small{color:#c6a7ff;letter-spacing:1.4px;text-transform:uppercase;font-weight:800}#screen .trade-track-heading h2{margin:6px 0;color:#fff;font-size:21px}#screen .trade-track-heading p{margin:0;color:#b9b7c2;font-size:12px;line-height:1.45}</style><div class="trade-track-heading"><small>Skilled Trade Career · ${tradeCountry()}</small><h2>${tradeIcon(key, 24)}${trade.name}</h2><p>School certificates unlock entry. Paid experience, exams, performance and practical skill unlock advanced roles.</p></div>`;
  if (lock || school) {
    html += lock
      ? tradeRow("Locked · Trade certificate required", `${trade.cert} unlocks this path.`, icon)
      : tradeRow("In Trade School", "Complete the two-year program before applying.", icon);
    html += tradeRow(school ? "Open School Dashboard" : "Open Trade School", school ? "Grades and shop practice" : "Choose a two-year program", "edu/grad-cap.png", "data-school-open");
  } else if (employed(key) && career) {
    const job = state.job;
    const route = career.route === "union" ? "Union route" : "Independent route";
    const perf = Number(job.perf ?? 50);
    const progress = career.stage === "apprentice"
      ? `Apprenticeship · ${career.apprenticeYears} of ${trade.years} years`
      : `${roleTitle(key, career)} · ${career.stageYears} years`;
    html += `<div class="sec">${tradeIcon(key, 17)}Your Career</div>`;
    html += tradeRow(roleTitle(key, career), `${escAttr(job.emp)} · ${route} · ${money(job.pay)}/year`, icon);
    html += `<div class="row">${assetIcon(icon, "", 32)}<div class="t"><b>Progress</b><span>${progress}</span>${tradeProgressBar("Trade Skill", skill(key))}${tradeProgressBar("Performance", perf)}</div></div>`;
    if (career.examReady) html += tradeRow(`Take ${trade.credential}`, `${money(EXAM)} · Apprenticeship complete`, icon, 'data-exam="journey"');
    if (key === "hvac" && career.apprenticeYears >= 1 && !has("hvac-epa")) html += tradeRow("Take EPA Section 608 Exam", `Required for unsupervised refrigerant service · ${money(EXAM)}`, icon, 'data-exam="epa"');
    if (career.stage === "journeyman" && career.stageYears >= 2 && perf >= 50) html += tradeRow("Apply for Foreman", "Two journey-level years and strong performance", icon, 'data-promo="foreman"');
    if (career.stage === "foreman" && career.stageYears >= 2 && (Number(state.stats.Smarts) || 0) >= 50) html += tradeRow("Apply for Project Manager", "Two years as foreman and planning skills", icon, 'data-promo="manager"');
    if (career.stage === "journeyman" && career.stageYears >= 3 && skill(key) >= 55) html += tradeRow(`Pursue ${trade.advanced}`, `${trade.advancedCredential} · ${money(ADVEXAM)} exam`, icon, 'data-exam="advanced"');
    if (career.stage === "advanced" && career.stageYears >= 1) html += tradeRow(`Become ${trade.contractor}`, `${money(STARTUP)} startup and licensing costs`, icon, 'data-promo="contractor"');
    if (career.lastTrainingAge !== state.age) html += tradeRow("Attend a Trade Workshop", "Improve skill · Once per year", icon, "data-workshop");
    html += ladder(key, career);
  } else {
    html += `<div class="sec">${assetIcon("edu/grad-cap.png", "", 18)}Entry Requirement</div>`;
    html += tradeRow(trade.cert, `Certificate earned · ${trade.years} years of paid apprenticeship toward ${trade.journey}.`, icon);
    if (career) html += tradeRow("Saved progress", `${career.apprenticeYears} apprenticeship years · ${career.route === "union" ? "Union" : "Independent"} route`, icon);
    html += tradeRow("Apply to a Union Apprenticeship", "Mentorship · progressive wages · competitive entry", icon, 'data-apply="union"');
    html += tradeRow("Apply to an Independent Employer", "More openings · employer-specific pay", icon, 'data-apply="independent"');
    html += ladder(key, career);
  }

  sList.innerHTML = html;
  sList.scrollTop = 0;
  sList.querySelector("[data-school-open]")?.addEventListener("click", openTradeSchool);
  sList.querySelectorAll("[data-apply]").forEach(row => row.onclick = () => apply(key, row.dataset.apply));
  sList.querySelectorAll("[data-exam]").forEach(row => row.onclick = () => takeExam(key, row.dataset.exam));
  sList.querySelectorAll("[data-promo]").forEach(row => row.onclick = () => promote(key, row.dataset.promo));
  sList.querySelector("[data-workshop]")?.addEventListener("click", () => workshop(key));
  screen.classList.add("open");
}
function takeExam(k,type){const c=careers()[k],d=T[k];if(!c||!employed(k))return sayNotice("Exam unavailable","You need to be working in this trade.");if(type==="journey"&&!c.examReady)return sayNotice("Experience required","Complete the paid apprenticeship first.");if(type==="journey"&&c.lastExamAge>=state.age)return sayNotice("Retake next year","You can retake this exam next year.");if(type==="epa"&&has("hvac-epa"))return sayNotice("Already certified","You already hold EPA Section 608 Technician Certification.");if(type==="advanced"&&(c.stage!=="journeyman"||c.stageYears<3||skill(k)<55))return sayNotice("Advanced credential","Requires three journey-level years and 55% practical skill.");const fee=type==="advanced"?ADVEXAM:EXAM;if(Number(state.money||0)<fee)return sayNotice("Exam fee","You need "+money(fee)+" in your bank balance.");state.money=Math.max(0,Number(state.money||0)-fee);if(type!=="epa")c.lastExamAge=state.age;const grade=(state.tradeSchoolHistory||[]).filter(x=>x&&x.trade===k).reduce((m,x)=>Math.max(m,Number(x.grades)||0),0),score=type==="advanced"?skill(k)*.7+(Number(state.job.perf)||50)*.3:skill(k)*.55+grade*.25+(Number(state.stats.Smarts)||0)*.2,odds=Math.max(.35,Math.min(.92,.28+score*.006+(c.route==="union"?.06:0)));if(Math.random()<odds){if(type==="epa")grant("hvac-epa","EPA Section 608 Technician Certification",k,"Certification");else if(type==="advanced"){grant(k+"-advanced",d.advancedCredential,k,"Certification");c.stage="advanced";c.stageYears=0;updateJob(k,c);}else{grant(k+"-journey",d.credential,k,d.kind);c.stage="journeyman";c.examReady=false;c.stageYears=0;c.lastAge=state.age;updateJob(k,c);}renderStats();save();say("I passed the credential exam.");notice("Credential earned","You earned <b>"+(type==="epa"?"EPA Section 608 Technician Certification":type==="advanced"?d.advancedCredential:d.credential)+"</b>.",()=>openTrack(k),true);}else{renderStats();save();say("I did not pass the credential exam on my first attempt.");notice("Exam not passed","Your experience still counts. Improve practical skill and try next year.",()=>openTrack(k),true);}}
function workshop(k){const c=careers()[k];if(!c||!employed(k))return;if(c.lastTrainingAge===state.age)return sayNotice("Already trained","One workshop is available per year.");c.lastTrainingAge=state.age;skills()[k]=clamp(skill(k)+rint(6,12));state.job.perf=clamp((Number(state.job.perf)||50)+rint(2,5));state.stats.Happiness=clamp(state.stats.Happiness+1);say("I attended a skills workshop for "+T[k].trade+".");renderStats();save();notice("Workshop complete","Practical skill and job performance improved.",()=>openTrack(k),true);}
function promote(k,target){const c=careers()[k],d=T[k],job=state.job;if(!c||!employed(k))return;let title="",ok=false;if(target==="foreman"&&c.stage==="journeyman"&&c.stageYears>=2&&(Number(job.perf)||0)>=50)title=d.trade+" Foreman",ok=true;if(target==="manager"&&c.stage==="foreman"&&c.stageYears>=2&&(Number(state.stats.Smarts)||0)>=50)title=d.trade+" Project Manager",ok=true;if(target==="contractor"&&c.stage==="advanced"&&c.stageYears>=1){title=d.contractor;ok=true;if(Number(state.money||0)<STARTUP)return sayNotice("Startup cost","You need "+money(STARTUP)+" for licensing, tools and insurance.");}if(!ok)return sayNotice("Requirements not met","Keep building experience, skill and performance.");const perf=Number(job.perf)||50,odds=Math.max(.2,Math.min(.9,.25+perf*.004+skill(k)*.003+(Number(state.stats.Smarts)||0)*.001+(c.route==="union"?.05:0)));jCard({tag:"Trade Career",iconSrc:tradeIconPath(k),title:"Apply for "+title,close:true,lead:"Experience, skill, performance and references influence the decision.",rows:[["Current Role",job.t],["Years at this level",c.stageYears],["Performance",perf+"%"],["Estimated Chance",Math.round(odds*100)+"%"]],choices:[["Submit application",()=>{if(target==="contractor")state.money=Math.max(0,Number(state.money||0)-STARTUP);if(Math.random()<odds){c.stage=target;c.stageYears=0;c.lastAge=state.age;updateJob(k,c);if(target==="contractor")grant(k+"-contractor",d.contractor+" License",k,"License");say("I advanced to "+title+".");save();notice("Promotion approved","Your new role is <b>"+title+"</b> at "+money(state.job.pay)+"/year.",()=>openTrack(k),true);}else{job.perf=clamp(perf-4);state.stats.Happiness=clamp(state.stats.Happiness-2);renderStats();save();say("I was not selected for "+title+" this year.");notice("Not selected","The employer chose another candidate. Improve performance and try again next year.",()=>openTrack(k),true);}}],["Not now",()=>{}]]});}
function apply(k, route) {
  if (state.dead || state.prison || !modern() || state.age < 18) return;
  const lock = whyLocked(k);
  if (lock) return sayNotice("Trade certificate required", lock);
  if (state.tradeSchool?.status === "enrolled") return sayNotice("Finish Trade School", "Complete the program first.");
  if (state.school) return sayNotice("Finish your studies", "Finish your current school program before starting a paid apprenticeship.");
  const record = rec(k);
  const applications = record.applicationAgeByRoute ??= {};
  const otherRoute = route === "union" ? "independent" : "union";
  const otherOption = route === "union" ? "an independent employer" : "a union";
  const nextStep = applications[otherRoute] === state.age
    ? "You can apply again next year."
    : "You can still apply to " + otherOption + " this year.";
  if (applications[route] === state.age) return sayNotice("Already applied", "You already applied through this route. " + nextStep);
  applications[route] = state.age;
  const grades = (state.tradeSchoolHistory || []).filter(entry => entry?.trade === k)
    .reduce((best, entry) => Math.max(best, Number(entry.grades) || 0), 0);
  const odds = Math.max(.25, Math.min(.9, (route === "union" ? .43 : .72) + skill(k) * .002 + grades * .001 + Math.max(0, (Number(state.stats.Smarts) || 0) - 50) * .001));
  if (Math.random() > odds) {
    say("My apprenticeship application was not accepted.");
    save();
    return jCard({tag:"Trade Jobs",iconSrc:tradeIconPath(k),title:"Application not accepted",close:true,
      lead:"Another applicant was selected. " + nextStep,
      rows:[["Estimated chance",Math.round(odds*100)+"%"],["Practical skill",skill(k)+"%"]],choices:[["Back",()=>openTrack(k)]]});
  }
  const trade = T[k];
  const step = Math.min(trade.years, record.apprenticeYears + 1);
  const city = String(state.city || "Metro").trim();
  const employer = route === "union" ? "Local " + rint(100, 899) + " " + trade.trade + " Workers" : "Independent " + city + " " + trade.trade + " Services";
  const role = { t: roleTitle(k, record), c: "Trade", pay: baseSalary(k, record.stage, step, route), edu: trade.cert, img: tradeIconPath(k), group: "trade" };
  const previousJob = state.job;
  hireJob(role, "fulltime", employer);
  if (state.job !== previousJob && state.job?.t === role.t) {
    record.route = route;
    record.lastAge = state.age;
    Object.assign(state.job, { tradeCode: k, tradePath: route, tradeStage: record.stage, ladder: [{t: role.t, pay: state.job.pay}], rank: 0 });
  }
  save();
}
function tradeWorkEvent(k){const d=T[k],c=careers()[k],job=state.job;if(!c||!employed(k))return;if(Math.random()<.34)jCard({tag:d.trade+" · Worksite",iconSrc:tradeIconPath(k),title:"A Job-Site Inspection",lead:"An inspector flags a concern with your work. Your supervisor asks how to respond.",choices:[["Review the work carefully",()=>{skills()[k]=clamp(skill(k)+rint(3,7));job.perf=clamp((Number(job.perf)||50)+4);state.stats.Happiness=clamp(state.stats.Happiness-1);say("I corrected the work and earned my supervisor's trust.");renderStats();save();}],["Ask a senior worker to check it",()=>{job.perf=clamp((Number(job.perf)||50)+2);c.mentor=clamp((Number(c.mentor)||50)+5);say("A senior worker coached me through the inspection.");renderStats();save();}]]});else if(Math.random()<.5)jCard({tag:d.trade+" · Training",iconSrc:tradeIconPath(k),title:"A Mentor Offers Advice",lead:"An experienced coworker offers to teach a new technique.",choices:[["Take time to learn",()=>{skills()[k]=clamp(skill(k)+rint(5,9));if(job.boss&&Number.isFinite(Number(job.boss.rel)))job.boss.rel=clamp(Number(job.boss.rel)+3);say("I learned from an experienced "+d.trade.toLowerCase()+".");renderStats();save();}],["Finish my assignment",()=>{job.perf=clamp((Number(job.perf)||50)+2);say("I focused on finishing my assignment.");renderStats();save();}]]});else jCard({tag:d.trade+" · Work Offer",iconSrc:tradeIconPath(k),title:"Overtime Offer",lead:"Your employer offers paid overtime. Taking it can improve your standing, but you will be tired.",choices:[["Take the overtime",()=>{const bonus=Math.max(100,Math.round(Number(job.pay||0)*.025));state.money=Math.max(0,Number(state.money||0)+bonus);job.perf=clamp((Number(job.perf)||50)+3);state.stats.Health=clamp(state.stats.Health-2);state.stats.Happiness=clamp(state.stats.Happiness-1);say("I took overtime as a "+d.trade.toLowerCase()+" and earned "+money(bonus)+".");renderStats();save();}],["Keep my regular schedule",()=>{state.stats.Health=clamp(state.stats.Health+1);say("I kept my regular schedule and rested.");renderStats();save();}]]});}
function schoolYear(){const s=state.tradeSchool;if(!s||s.status!=="enrolled"||state.dead||!modern()||Number(state.age)<=Number(s.lastAge))return;s.lastAge=Number(state.age);const elapsed=Math.max(1,Number(state.age)-Number(s.startAge));s.grades=clamp(Math.round((Number(s.grades)||50)+.15*((Number(state.stats.Smarts)||40)-(Number(s.grades)||50))+rint(-4,5)));s.stress=clamp((Number(s.stress)||15)+rint(-3,6));if(elapsed<2){say("I completed year "+elapsed+" of "+T[s.trade].name+" at "+s.name+".");save();return;}s.status="graduated";s.graduatedAge=state.age;grant(s.trade+"-school",T[s.trade].cert,s.trade,"Trade School Certificate");skills()[s.trade]=clamp(skill(s.trade)+Math.round((Number(s.skill)||0)/2));state.tradeSchoolHistory||(state.tradeSchoolHistory=[]);state.tradeSchoolHistory.push({trade:s.trade,name:s.name,startAge:s.startAge,graduatedAge:state.age,grades:s.grades,skill:s.skill,tuition:s.tuition,method:s.method});const d=T[s.trade];state.tradeSchool=null;state.stats.Smarts=clamp(state.stats.Smarts+rint(2,6));renderStats();renderAvatar();save();say("I graduated from "+d.name+" with a "+d.cert+".");enqueue(()=>jCard({tag:"Trade School",iconSrc:"edu/grad-cap.png",title:"Trade School Graduation",lead:"You completed "+d.name+" and earned the <b>"+d.cert+"</b>. Your certificate unlocks paid apprentice jobs in "+d.trade+".",rows:[["School",s.name],["Program Length","2 years"],["Final Grades",s.grades+"%"],["Practical Skill",Math.round(s.skill)+"%"],["Next Step","Apply to a union or independent apprenticeship"]],choices:[["Open Trade Jobs",openTradeJobs],["Close",()=>{}]]}));}
function careerYear() {
  const job = state.job;
  if (state.dead || !job?.tradeCode) return;
  const k = job.tradeCode, c = careers()[k], d = T[k];
  if (!c || c.lastAge === state.age || Number(state.age) <= 0) return;
  c.lastAge = Number(state.age);
  c.totalYears++;
  c.stageYears++;
  if (c.stage === "apprentice") {
    c.apprenticeYears = Math.min(d.years, c.apprenticeYears + 1);
    updateJob(k, c);
    if (c.apprenticeYears >= d.years) {
      c.examReady = true;
      say("I completed my " + d.years + "-year " + d.trade + " apprenticeship and can take the required exam.");
    } else {
      say("I advanced to year " + (c.apprenticeYears + 1) + " of my " + d.trade + " apprenticeship.");
    }
  } else {
    state.job.perf = clamp((Number(state.job.perf) || 50) + rint(-2, 4));
  }
  if (c.route === "union" && Number(state.money || 0) > 0) {
    const dues = Math.min(Number(state.money), Math.max(100, Math.round(Number(state.job.pay || 0) * .01)));
    state.money = Math.max(0, Number(state.money) - dues);
  }
  if (!state.prison && c.lastEventAge !== state.age && Math.random() < .32) {
    c.lastEventAge = state.age;
    enqueue(() => {
      if (state.job !== job || state.prison) return;
      // Use the existing trade roll for either a trade storyline or a workplace event.
      const workplace = Math.random() < .5
        ? careerEvents(job).filter(event => evSeen()[event.key] == null)
        : [];
      if (workplace.length) openEvent(workEvent(any(workplace)));
      else tradeWorkEvent(k);
    });
  }
  save();
}
const jobScreenBase=window.openJobScreen;if(typeof jobScreenBase==="function")window.openJobScreen=function(){const out=jobScreenBase.apply(this,arguments);if(!state.job||!state.job.tradeCode||sTitle.textContent!=="JOB")return out;const section=[...sList.querySelectorAll(".sec")].find(x=>x.textContent.trim()==="Activities");if(!section||sList.querySelector("[data-trade-career]"))return out;const row=document.createElement("div");row.className="row";row.dataset.tradeCareer="1";row.innerHTML=tradeIcon(state.job.tradeCode,32)+"<div class='t'><b>Trade Progression</b><span>"+T[state.job.tradeCode].trade+" · credentials, exams and promotions</span></div><div class='chev'>›</div>";section.insertAdjacentElement("afterend",row);row.onclick=()=>openTrack(state.job.tradeCode);return out;};
ageBtnEl.addEventListener("click", () => {
  const lifeId = state.lifeId, age = state.age;
  setTimeout(() => {
    if (state.lifeId !== lifeId || state.dead || state.age !== age + 1) return;
    schoolYear();
    careerYear();
  }, 0);
}, true);
window.TRADE_CAREERS={openTradeSchool,openTradeJobs,openTradeTrack:openTrack,hasCredential:has,TRADES:T};
})();
