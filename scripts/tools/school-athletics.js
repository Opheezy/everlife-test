/* Shared school roster, recruiting decisions and historical leagues.
 * Player skills live on the existing NBA/NFL record. The pathway field is saved with it. */
(() => {
  "use strict";
  const sports = {
    nba: { club: "basketball", name: "Basketball", first: 1891, league: 1946, draft: 1947, modern: 2017 },
    nfl: { club: "football", name: "American Football", first: 1869, league: 1920, draft: 1936, modern: 2022 },
    track: { club: "track", name: "Track & Field", first: 1860, international: true, maxAge: 30 },
    futbol: { club: "soccer", name: "Soccer", first: 1863, international: true, maxAge: 34 }
  };
  const keys = Object.keys(sports);
  const leagueSports = ["nba", "nfl"];
  const engine = k => ({ nba:window.FL_NBA, nfl:window.FL_NFL, track:window.FL_TRACK, futbol:window.FL_FUTBOL })[k];
  const year = () => Number(state.birthYear) + Number(state.age);
  const active = k => !!state[k]?.active && !state[k].retired;
  const keyFor = id => id === "xc" ? "track" : keys.find(k => sports[k].club === id);
  const member = id => { const k = keyFor(id); return !!k && active(k); };
  const replaces = id => !!keyFor(id) && !!engine(keyFor(id));
  const icon = k => "xc/" + sports[k].club + ".png";
  const limit = v => Math.max(0, Math.min(100, Math.round(v)));
  const roll = (a,b) => a + Math.floor(Math.random() * (b-a+1));
  const escape = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const message = (t,s) => notice(t,s,null,true);
  const pick = arr => arr[roll(0,arr.length-1)];
  const leagueLabel = k => !leagueSports.includes(k) ? sports[k].name : year() < sports[k].league ? sports[k].name :
    k === "nba" ? (year()<1949 ? "BAA Basketball" : "NBA Basketball") : (year()<1922 ? "APFA Football" : "NFL Football");
  const available = () => keys.filter(k=> engine(k) && (active(k) || ((sports[k].international || state.country==="us") && state.age>=6 && year()>=sports[k].first)));
  const ranks = ["Member","Veteran","Team Leader","Team Co-Captain","Vice Captain","Captain"];
  const path = n => n.pathway ||= { rank:0, games:0, wins:0, history:[], seasonAge:state.age, used:0, played:0 };

  const artByTitle = {
    "Play a key moment":"bball/ball.png","Quick-sim a match":"bball/schedule.png","Talk to coach":"emoji/1f91d.png",
    "Playing contract":"emoji/1f4cb.png","Career history":"bball/stats.png","School and playing history":"bball/stats.png","League standings":"bball/league.png",
    "Leave team":"bball/retire.png","College recruiting":"edu/college.png","Shooting":"bball/practice.png","Finishing":"bball/ball.png",
    "Playmaking":"emoji/1f9e0.png","Defense":"emoji/1f6e1-fe0f.png","Rebounding":"emoji/1f4aa.png","Athleticism":"emoji/1f3c3.png",
    "Speed":"emoji/1f45f.png","Accuracy":"bball/practice.png","Football IQ":"emoji/1f9e0.png","Power":"emoji/1f4aa.png","Leadership":"emoji/1f91d.png"
  };
  function teamLogo(k,name){
    const roster=k==="nba"?window.FL_NBA_DATA?.teams:window.FL_NFL_DATA?.teams;
    const logo=roster?.find(t=>t.name===name)?.logo || window.EVL_SportLogoAliases?.[name];
    if(logo)return logo;
    if(k==="nba"){
      const code=name.includes("Knicks")?"NY":name.includes("Celtics")?"BOS":name.includes("Warriors")?"GS":null;
      if(code)return "nba/logos/"+code+".png";
    }else{
      if(/Bears|Staleys/.test(name))return "sports/nfl/teams/nfc/north/chi.png";
      if(name.includes("Cardinals"))return "sports/nfl/teams/nfc/west/ari.png";
      if(name.includes("Packers"))return "sports/nfl/teams/nfc/north/gb.png";
    }
    return null;
  }
  function badge(k,name){
    return teamLogo(k,name) || (state[k]?.stage==="historic"?icon(k):state[k]?.stage==="college"?"edu/college.png":"school/"+(state.school?.ico || "hs")+".png");
  }
  function jobLogo(job=state.job){
    if(!job)return null;
    if(job.football && active("futbol"))return state.futbol.club?.logo || null;
    if(job.bballAfter)return null;
    for(const k of leagueSports){
      if(!job[k] || !active(k))continue;
      const n=state[k];
      if(n.stage==="historic")return teamLogo(k,team(k,n)) || icon(k);
      if(n.stage==="pro"){
        const roster=k==="nba"?window.FL_NBA_DATA?.teams:window.FL_NFL_DATA?.teams;
        const t=roster?.find(t=>t.abbr===n.team);
        return t?.logo || teamLogo(k,job.emp || "");
      }
    }
    if(job.athlete && !job.track && !job.nba && !job.nfl && state.bball?.team!=null && !state.bball.retired){
      const t=state.bbLeague?.teams?.[state.bball.team];
      return teamLogo("nba",t?.name || job.emp || "") || (Number.isInteger(state.bball.team)? "bball/j"+state.bball.team+".png":null);
    }
    return null;
  }
  function refreshJobIcon(){const logo=jobLogo();if(logo && state.job.icon!==logo){state.job.icon=logo;return true;}return false;}
  function table(k){
    const n=state[k],p=path(n),home=team(k,n),key=[year(),n.stage,home].join("|");
    if(p.table?.key===key && p.table.fullRoster)return p.table;
    const old=p.table?.key===key?p.table:null;
    const seasons=window.EVL_SportRosters[k];
    const latest=Object.keys(seasons).filter(y=>Number(y)<=year()).pop();
    const rivals=n.stage==="historic"?(seasons[latest]?.split("|") || eraTeams(k)):n.stage==="college"?engine(k).programs():["Northside","Central","Westview","Eastside","Riverside"].map(x=>x+" School");
    return p.table={key,fullRoster:true,round:old?.round || 0,teams:[...new Set([home,...rivals])].map(name=>old?.teams.find(t=>t.name===name) || {name,w:0,l:0})};
  }
  function result(k,won){
    const t=table(k),indices=t.teams.map((_,i)=>i).slice(1);
    indices.push(...indices.splice(0,t.round%indices.length));t.round++;
    function score(i,j,win){t.teams[i][win?"w":"l"]++;t.teams[j][win?"l":"w"]++;}
    score(0,indices.shift(),won);
    while(indices.length>=2)score(indices.shift(),indices.shift(),Math.random()<0.5);
  }
  function standings(k){
    const t=table(k),home=t.teams[0],sorted=t.teams.slice().sort((a,b)=>b.w/Math.max(1,b.w+b.l)-a.w/Math.max(1,a.w+a.l)||b.w-a.w||a.name.localeCompare(b.name));
    sTitle.textContent="LEAGUE STANDINGS";sBack.onclick=()=>open(k);
    sList.innerHTML='<div class="sec">'+year()+' · '+sorted.length+' teams · Featured fixture standings</div>'+sorted.map((v,i)=>'<div class="row"><img src="'+escape(badge(k,v.name))+'"><div class="t"><b>'+ (i+1)+'. '+escape(v.name)+(v===home?' · You':'')+'</b><span>'+v.w+' wins · '+v.l+' losses</span></div></div>').join("");
    sList.scrollTop=0;
  }
  function contract(k){
    const n=state[k],p=path(n),pay=state.job?.pay||0;
    jCard({tag:leagueLabel(k),iconSrc:badge(k,team(k,n)),title:"Playing contract",lead:escape(team(k,n)),rows:[["Position",position(k,n)],["Annual salary",usd(pay)],["Seasons remaining",String(p.term)],["Remaining base pay",usd(pay*p.term)]],ok:()=>open(k)});
  }
  function entry(k,title,detail,attr,art) {
    return '<div class="row" '+attr+' role="button" tabindex="0"><img src="'+escape(art || (title==='Play a key moment'?icon(k):artByTitle[title]) || icon(k))+'"><div class="t"><b>'+escape(title)+'</b><span>'+escape(detail)+'</span></div>'+CHEV+'</div>';
  }
  function bind(selector, action) {
    sList.querySelectorAll(selector).forEach(el=>{
      el.onclick=()=>action(el);
      el.onkeydown=e=>{ if(e.key==="Enter" || e.key===" "){e.preventDefault();el.click();} };
    });
  }
  function schoolRows() {
    const ks=available();
    return ks.length ? '<div class="sec">School Athletics</div>'+ks.map(k=>entry(k,sports[k].name,summary(k)||"Explore the school team", 'data-school-sport="'+k+'"')).join("") : "";
  }
  function enterClub(id) { const k=keyFor(id); if(k && engine(k)) engine(k).open(); }
  function canStart(k) {
    let reason="";
    const club=state.school?.club;
    if(active(k)) return true;
    if(!sports[k].international && state.country!=="us") reason="These school and league pathways currently recruit in the United States.";
    else if(year()<sports[k].first) reason=sports[k].name+" is not available in "+year()+".";
    else if(state.age<6 || state.age>(sports[k].maxAge || 28)) reason="New playing careers start between ages 6 and "+(sports[k].maxAge || 28)+".";
    else if(state.age<18 && !state.school) reason="Enroll in school first to join its athletics program.";
    else if(club && keyFor(club.id)!==k) reason="Leave your current school activity before joining this team.";
    else if(keys.some(other=>other!==k && active(other))) reason="You already play a competitive sport.";
    if(reason) message(sports[k].name,reason);
    return !reason;
  }
  function attach(k,n) {
    const school=state.school;
    if(!school || !["hs","college"].includes(n.stage) || school.club && keyFor(school.club.id)!==k) return;
    if(school.club) school.club.id=sports[k].club;
    const p=path(n);
    school.club ||= {id:sports[k].club, years:0, hours:6};
    Object.assign(school.club,{perf:engine(k).ovr(),captain:p.rank===5,scouted:n.hype>=35});
    if(!school.college) p.lastSchool=school.name;
  }
  function begin(k,n) {
    const old=state.school?.club;
    const p=path(n);
    if(old?.id===sports[k].club){
      p.rank=old.captain?5:Math.min(2,old.years||0);
      n.hype=old.scouted?45:Math.min(35,old.perf||0);
      for(const skill of Object.keys(n.sk)) n.sk[skill]=Math.max(n.sk[skill],Math.round((old.perf||0)*0.85));
    }
    n.stage=state.school?.college?"college":state.age>=18&&!state.school?"prospect":"hs";
    if(n.stage==="college"){n.school=state.school.name;n.collegeYr=Math.max(1,state.age-state.school.start+1);}
    n.trainLeft=5;n.last=state.age;
    attach(k,n);
    say("I joined "+team(k,n)+" as a "+position(k,n)+".");
    open(k);
  }
  function position(k,n){const api=engine(k).api;return (k==="nba"?api.POS[n.pos]?.n:api.POSN[n.pos]) || n.pos;}
  function eraTeams(k){
    const y=year();
    if(k==="nba") return ["Boston Celtics","New York Knicks",y<1962?"Philadelphia Warriors":y<1971?"San Francisco Warriors":"Golden State Warriors"];
    return [y===1920?"Decatur Staleys":y===1921?"Chicago Staleys":"Chicago Bears",y<1960?"Chicago Cardinals":y<1988?"St. Louis Cardinals":y<1994?"Phoenix Cardinals":"Arizona Cardinals",...(y>=1921?["Green Bay Packers"]:[])];
  }
  function team(k,n){
    if(n.stage==="historic")return eraTeams(k)[path(n).franchise] || leagueLabel(k);
    if(n.stage==="pro")return state.job?.emp || leagueLabel(k);
    if(n.stage==="prospect")return sports[k].name+" recruiting pool";
    return n.school && n.stage==="college"?n.school:(state.school?.name || path(n).lastSchool || state.city || "Local")+" "+sports[k].name;
  }
  function summary(k){
    if(k==="track" && active(k))return (state.track.stage==="hs"?state.school?.name || "School team":state.track.stage==="college"?state.track.school:state.track.contract?.club || "Independent athlete")+" · "+(engine(k)?.status() || "Track & Field");
    if(k==="futbol" && active(k))return state.futbol.club?.name || "School soccer";
    if(!sports[k] || !active(k))return "";
    const n=state[k]; if(!["hs","college","historic","prospect"].includes(n.stage))return "";
    return team(k,n)+" · "+ranks[path(n).rank];
  }
  const skills=(k,n)=>engine(k).api.SK.filter(([id])=>k==="nba" || (engine(k).api.W[n.pos]?.[id]||0)>=0.5);
  const gamesNeeded = n => n.stage==="prospect"?0:state.age<14?1:2;
  const eligible = (k,n)=>state.age>=18 && year()>=sports[k].league && ["hs","college","prospect"].includes(n.stage);
  function open(k){
    const n=state[k],p=path(n);
    attach(k,n);
    const school=state.school;
    const stage=n.stage==="historic"?leagueLabel(k):n.stage==="prospect"?"Unsigned prospect":n.stage==="college"?"College":state.age<11?(year()>=1980&&k==="nfl"?"Youth flag football":"Youth program"):state.age<14?"School team":"Varsity";
    const actions=[];
    const row=(name,detail,fn)=>{const i=actions.push(fn)-1;return entry(k,name,detail,'data-ath-action="'+i+'"',name.includes(' · '+ranks[p.rank])?badge(k,team(k,n)):skills(k,n).some(x=>x[1]===name)?artByTitle[name]||'bball/train.png':undefined);};
    sTitle.textContent=sports[k].name.toUpperCase();sSub.style.display="none";sBack.innerHTML=BACK_ICON;
    sBack.onclick=()=>school?openSchool():openOccupation();
    let html='<div class="sec">'+escape(stage+" · "+team(k,n))+'</div>';
    html+=row(position(k,n)+" · "+ranks[p.rank],"Scout visibility "+Math.round(n.hype)+"% · Coach trust "+Math.round(n.trust)+"% · Overall "+engine(k).ovr(),()=>history(k));
    html+='<div class="sec">Season</div>';
    html+=row("Play a key moment",p.played+" / "+gamesNeeded(n)+" fixtures completed",()=>match(k,false));
    html+=row("Quick-sim a match","Resolve the next fixture using your skills",()=>match(k,true));
    html+=row("League standings","Team records and league placement",()=>standings(k));
    html+=row("Talk to coach","Ask for a bigger role",()=>coach(k));
    if(n.stage==="hs" && state.age>=18 && !state.school || n.stage==="prospect" && state.age<=22 && !state.degree)
      html+=row("College recruiting","Review available programs",()=>offers(k));
    if(eligible(k,n)) html+=row(year()<sports[k].draft?"Seek a club contract":p.missed?"Attend a tryout":"Declare for the draft",leagueLabel(k)+" · scout visibility "+Math.round(n.hype)+"%",()=>declare(k));
    if(n.stage==="historic") html+=row("Playing contract",usd(state.job?.pay||0)+" per season · "+p.term+" season(s) left",()=>contract(k));
    html+='<div class="sec">Train · '+Math.max(0,5-p.used)+' sessions left</div>';
    for(const [id,label] of skills(k,n))html+=row(label,Math.round(n.sk[id])+" / 100",()=>train(k,id));
    html+='<div class="sec">Team</div>'+row("Career history","Schools, results and milestones",()=>history(k))+row("Leave team","End this playing stint",()=>jCard({title:"Leave "+team(k,n)+"?",choices:[["Leave team",()=>leave(k)],["Stay",()=>open(k)]]}));
    sList.innerHTML=html;bind("[data-ath-action]",el=>actions[+el.dataset.athAction]());sList.scrollTop=0;screen.classList.add("open");
  }
  function record(n,text){path(n).history.push({year:year(),text});say(text);}
  function history(k){const n=state[k],p=path(n);jCard({title:"Athlete record",iconSrc:icon(k),lead:escape(position(k,n)),rows:[["Featured games",p.wins+" wins in "+p.games],...p.history.slice(-12).map(x=>[String(x.year),escape(x.text)])],ok:()=>engine(k).open()});}
  function train(k,id){const n=state[k],p=path(n);if(p.used>=5)return message("Training complete","You have used all five sessions this season.");
    p.used++;n.trainLeft=5-p.used;const old=n.sk[id];n.sk[id]=limit(old+roll(8,16));n.trust=limit(n.trust+1);attach(k,n);open(k);
    message("Practice complete",skills(k,n).find(x=>x[0]===id)[1]+" improved from "+old+" to "+n.sk[id]+".");
  }
  function coach(k){const n=state[k],p=path(n);if(p.rank===5 || p.talk===state.age)return message("Coach feedback",p.rank===5?"You already wear the captain’s armband.":"Your next role review is next season.");
    p.talk=state.age;if(n.trust>=45+p.rank*6 && p.games>=p.rank+1){p.rank++;n.hype=limit(n.hype+4);record(n,"My coach named me "+ranks[p.rank]+" of "+team(k,n)+".");attach(k,n);open(k);message("A bigger role",ranks[p.rank]+" · Scout visibility "+n.hype+"%.");}
    else message("Coach feedback","Play more fixtures and build coach trust to earn the next role.");
  }
  function match(k,sim){
    const n=state[k],p=path(n);if(p.played>=gamesNeeded(n))return message("Season schedule","Your featured fixtures are complete.");
    const nba=k==="nba",availableSkills=skills(k,n),main=availableSkills.slice().sort((a,b)=>n.sk[b[0]]-n.sk[a[0]])[0];
    const choices=nba?[["Take the open shot","shoot"],["Find the cutter","play"]]:[["Trust your "+main[1].toLowerCase(),main[0]],["Read the formation","iq"]];
    const age=state.age,fixture=p.played;
    function finish(label,id){if(!active(k)||state.age!==age||p.played!==fixture)return;
      const success=roll(1,100)<=Math.min(88,28+n.sk[id]*0.55+n.trust*0.15);
      if(n.stage!=="pro")result(k,success);
      p.played++;p.games++;if(success)p.wins++;n.trust=limit(n.trust+(success?4:1));n.hype=limit(n.hype+(success?(state.age>=14?7:3):1));
      record(n,team(k,n)+(success?" won":" lost")+" a close game. "+label+" was my key decision.");attach(k,n);engine(k).open();
      message(success?"Final whistle · Win":"Final whistle · Loss","Coach trust "+Math.round(n.trust)+"% · Scout visibility "+Math.round(n.hype)+"%.");
    }
    if(sim)return finish(...pick(choices));
    jCard({title:nba?"One possession left":"Fourth-quarter decision",iconSrc:icon(k),lead:nba?"The defense doubles the ball. Your teammate cuts toward the basket.":"The opposition shifts just before the snap. Your unit looks to you.",choices:choices.map(([l,id])=>[l,()=>finish(l,id)])});
  }
  function detach(k){if(keyFor(state.school?.club?.id)===k)state.school.club=null;}
  function leave(k){const n=state[k];record(n,"I left "+team(k,n)+".");detach(k);n.active=false;n.retired=true;if(state.job?.[k])state.job=null;renderJobLine();updateDockTab();openOccupation();}
  function offers(k){
    const n=state[k],p=path(n);if(state.school?.college){n.stage="college";n.school=state.school.name;n.collegeYr||=1;attach(k,n);return open(k);}
    if(state.tradeSchool?.status==="enrolled" || state.school && !state.school.college || !state.graduated && !state.goldenDiploma) return message("College recruiting","Finish high school before committing to a university team.");
    const grade=state.hsGrades??state.school?.grades??55;
    const strength=engine(k).ovr()+n.hype*.4+(grade-55)*.4;
    const pool=year()>=1980 ? engine(k).programs() : ["Harvard","Princeton","Rutgers"];
    const count=strength>=78?3:strength>=50?2:1;
    const programs=Array.from({length:count},(_,i)=>pool[Math.round((pool.length-1)*(1-i/2))]);
    const current=state.age;
    jCard({title:"College recruiting",iconSrc:icon(k),lead:"Choose playing time or compete for a place at a more selective program.",rows:[["Grades",String(grade)],["Scout visibility",String(n.hype)]],choices:[...programs.map((name,i)=>[name+" · "+["starting role","rotation","compete for minutes"][i],()=>{
      if(!active(k)||state.age!==current||n.stage==="college")return;
      n.stage="college";n.school=name;n.pres=45+i*20;n.collegeYr=1;n.trust=68-i*10;p.rank=0;p.missed=false;
      const major=typeof UNI_MAJORS!=="undefined"?pick(UNI_MAJORS):"History";
      enrollCollege("uni",major,"You accepted a place on the "+sports[k].name+" team.",name);
      state.school.name=name;p.enrolled=true;
      state.school.scholarship=year()>=1950 && strength>=65;state.school.payer=state.school.scholarship?"free":state.school.payer;
      attach(k,n);record(n,"I committed to play for "+name+".");
    }]),["Take time off",()=>{n.stage="prospect";open(k);}]]});
  }
  function declare(k){
    const n=state[k],p=path(n);if(!eligible(k,n))return; if(p.attempt===state.age)return message("Recruiting","Your next chance is next season.");
    jCard({title:year()<sports[k].draft?"Seek a club offer?":p.missed?"Attend a tryout?":"Enter the draft?",lead:"Declaring ends your school playing eligibility. Your academic enrollment can continue.",choices:[["Proceed",()=>{
      if(!eligible(k,n)||p.attempt===state.age)return;p.attempt=state.age;detach(k);
      if(year()>=sports[k].modern){
        n.stage="draft";p.entered=true;
        engine(k).schoolDraft(n);return;
      }
      const score=engine(k).ovr()+n.hype*.35+roll(-10,12);
      if(score<47){n.stage="prospect";p.missed=true;record(n,"I finished recruiting without a contract.");open(k);return message("Unsigned","A club tryout opens next season.");}
      n.stage="historic";p.franchise=roll(0,eraTeams(k).length-1);p.term=2;p.rank=0;p.played=0;
      const salary=Math.round((year()<1950?900:year()<1980?8000:year()<2000?90000:650000)*(0.6+score/80));
      state.job={t:leagueLabel(k)+" Player",c:sports[k].name,emp:team(k,n),pay:salary,icon:badge(k,team(k,n)),athlete:true,[k]:true,yrs:2,perf:limit(score)};
      record(n,"I signed with the "+team(k,n)+" for "+usd(salary)+" per season.");renderJobLine();updateDockTab();open(k);
      const drafted=year()>=sports[k].draft && !p.missed;
      const title=drafted?"Draft night · You were selected!":"You signed a pro contract!";
      const art=badge(k,team(k,n));
      jCard({tag:leagueLabel(k),title,iconSrc:art,lead:"The "+escape(team(k,n))+" welcome you to the roster.",award:{entries:[{group:"Sports",title,year:year(),work:team(k,n),major:true,art}],reveal:true,sound:true},rows:[["Position",position(k,n)],["Annual salary",usd(salary)],["Contract","2 seasons"]],ok:()=>open(k)});
    }],["Keep playing",()=>open(k)]]});
  }
  function season(k,n){
    if(!["hs","college","historic","prospect","pro"].includes(n.stage))return false;
    const p=path(n);if(p.seasonAge!==state.age){p.played=0;p.used=0;p.seasonAge=state.age;}
    if(n.stage==="pro")return false;
    n.trainLeft=5;
    if(year()>=sports[k].modern && state.age>=14 && (n.stage==="hs" && state.age<18 || n.stage==="college" && state.school?.college)){
      attach(k,n);return false;
    }
    for(const [id] of skills(k,n))n.sk[id]=Math.max(10,n.sk[id]-roll(1,3));
    if(n.stage==="historic"){if(state.job?.[k]){state.job.t=leagueLabel(k)+" Player";state.job.emp=team(k,n);state.job.icon=badge(k,team(k,n));renderJobLine();}
      if(--p.term<=0){p.term=2;if(state.job?.[k])state.job.pay=Math.round(state.job.pay*1.05);record(n,"The "+team(k,n)+" renewed my playing contract.");}return true;}
    if(n.stage==="college"){n.collegeYr=(n.collegeYr||1)+1;if(!state.school?.college && (n.collegeYr>4 || p.enrolled)){n.stage="prospect";record(n,"I finished my college playing stint at "+n.school+".");} }
    if(n.stage==="hs" && state.age>=18 && !state.school?.college && (!state.school || state.graduated)){n.stage="prospect";p.graduationAge=state.age;queuePopup(()=>{if(active(k) && n.stage==="prospect" && !state.school?.college)offers(k);});}
    else if(n.stage==="hs" && state.school?.college){n.stage="college";n.school=state.school.name;n.collegeYr=1;}
    if(state.school?.college)p.enrolled=true;
    attach(k,n);return true;
  }
  function graduating(){return leagueSports.some(k=>active(k) && (state[k].stage==="college" || ["hs","prospect"].includes(state[k].stage) && (state.age===18 || path(state[k]).graduationAge===state.age))) || (active("track") && state.track.stage==="hs" && state.age>=18 && !state.school && state.graduated); }
  function showPath(k){if(!active(k)||!["hs","college","prospect","historic"].includes(state[k].stage))return false;open(k);return true;}
  function proRows(k){
    const n=state[k];if(n.stage!=="pro")return;const p=path(n);
    sList.insertAdjacentHTML("afterbegin",'<div class="sec">Season fixtures</div>'+entry(k,"Play a key moment",p.played+" / 2 featured fixtures","data-ath-pro=play")+entry(k,"Quick-sim a match","Simulate the next fixture","data-ath-pro=sim")+entry(k,"School and playing history","Your pathway to the league","data-ath-pro=history"));
    bind("[data-ath-pro]",el=>el.dataset.athPro==="history"?history(k):match(k,el.dataset.athPro==="sim"));
  }
   // The school club points to the active career, so it has no independent progression.
  function importSchool(k,n){
    const old=state.school?.club;
    if(!old || keyFor(old.id)!==k)return;
    const p=path(n);p.rank=old.captain?5:Math.min(2,old.years||0);
    n.hype=Math.max(n.hype||0,old.scouted?45:Math.min(35,old.perf||0));
    if(k==="futbol") n.skill=Math.max(n.skill,Math.round((old.perf||0)*0.85));
    else for(const id of Object.keys(n.sk||{})) n.sk[id]=Math.max(n.sk[id],Math.round((old.perf||0)*0.85));
  }
  function schoolSync(){
    for(const k of keys){
      if(!active(k)||!engine(k))continue;
      const n=state[k];
      if(k==="futbol"){
        if(n.pro){detach(k);continue;}
        if(n.pos<0 || n.schoolJoined===false)continue;
        if(!state.school){if(!n.academy && n.club?.id==="school" && state.age>=18)n.club.name=(state.city || "Local")+" Amateur FC";continue;}
        const school=state.school;
        if(!school.club || keyFor(school.club.id)===k){
          school.club ||= {id:"soccer",years:0,hours:6};
          Object.assign(school.club,{id:"soccer",perf:n.skill,captain:path(n).rank===5,scouted:!!n.scouted});
          if(!n.academy && n.club?.id==="school"){n.club.name=school.name;n.club.logo="xc/soccer.png";}
        }
      }else{
        if(n.stage==="pro"||n.stage==="historic"){detach(k);continue;}
        if(k==="track" && n.stage==="college" && n.schoolLinked && state.school?.college && n.school)state.school.name=n.school;
        attach(k,n);
      }
    }
  }
  function trackCollege(n,name,scholarship){
    if(state.school?.college){n.school=state.school.name;n.collegeYr=Math.max(1,state.age-state.school.start+1);}
    else{
      if(state.school || !state.graduated && !state.goldenDiploma || state.tradeSchool?.status==="enrolled")return false;
      const major=pick(UNI_MAJORS);
      state.school=newCollege("uni",major,name);state.school.name=name;
      state.school.scholarship=scholarship;state.school.payer=scholarship?"free":"self";
      n.school=name;n.collegeYr=1;
      say("I enrolled at "+name+" to study "+major+" and compete in track and field.");
      renderJobLine();state.school.name=name;
    }
    n.stage="college";n.schoolLinked=true;path(n).rank=0;schoolSync();return true;
  }
  function coachRole(k){
    const n=state[k],p=path(n),trust=k==="futbol"?n.coachRel:n.trust;
    const seasons=k==="futbol"?n.history?.length||0:n.seasons?.length||0;
    if(p.rank===5 || p.talk===state.age)return message("Coach feedback",p.rank===5?"You are already captain.":"Your next role review is next season.");
    p.talk=state.age;
    if(trust>=45+p.rank*6 && seasons>=p.rank+1){
      p.rank++;n.hype=limit((n.hype||0)+5);say("My coach named me "+ranks[p.rank]+".");schoolSync();engine(k).open();message("A bigger role",ranks[p.rank]+" · Scout visibility "+n.hype+"%.");
    }else message("Coach feedback","Complete more seasons and build coach trust to earn the next role.");
  }
  function localSoccerTable(f,played){
    const p=path(f),home=f.club?.name || "School Soccer",y=year();
    if(p.table?.year!==y || p.table?.home!==home){
      const names=[home,"Northside","Central","Westview","Eastside","Riverside","Brookside","Hillcrest"].map((v,i)=>i?v+" School":v);
      p.table={year:y,home,teams:names.map(name=>({name,w:0,l:0,d:0})),done:false};
    }
    const t=p.table;
    if(played && !t.done){
      for(let i=0;i<t.teams.length;i++)for(let j=i+1;j<t.teams.length;j++)for(let leg=0;leg<2;leg++){
        const r=Math.random(),chance=i===0?Math.max(.15,Math.min(.8,(f.lastYouth?.score || f.skill)/100-.15)):.4;
        if(r<chance){t.teams[i].w++;t.teams[j].l++;}
        else if(r<chance+.2){t.teams[i].d++;t.teams[j].d++;}
        else {t.teams[j].w++;t.teams[i].l++;}
      }
      t.done=true;
    }
    return t.teams.slice().sort((a,b)=>(b.w*3+b.d)-(a.w*3+a.d)||a.name.localeCompare(b.name));
  }


  window.EVL_Athletics={roleName:k=>ranks[path(state[k]).rank],jobLogo,refreshJobIcon,attach,detach,schoolSync,importSchool,trackCollege,coachRole,localSoccerTable,begin,canStart,showPath,enterClub,member,replaces,available,schoolRows,bindSchool:()=>bind("[data-school-sport]",el=>engine(el.dataset.schoolSport).open()),summary,leagueLabel,graduating,season,proRows};
  if(state.job && refreshJobIcon()) renderJobLine();
  window.addEventListener("click",e=>{
    if(!e.target.closest?.("#ageBtn") || state.dead || state.prison)return;
    if(active("track") && engine("track") && state.track.featuredAge!==state.age){
      e.preventDefault();e.stopImmediatePropagation();jCard({title:"Track meet",iconSrc:icon("track"),lead:"Complete a featured meet before your next birthday.",choices:[["Compete",()=>engine("track").playMeet(false)],["Quick-sim meet",()=>engine("track").playMeet(true)],["Later",()=>{}]]});return;
    }
    for(const k of leagueSports){if(!active(k)||!engine(k))continue;const n=state[k];if(!["hs","college","historic","pro"].includes(n.stage))continue;
      if(path(n).played>=gamesNeeded(n))continue;
      e.preventDefault();e.stopImmediatePropagation();jCard({title:"Season in progress",iconSrc:icon(k),lead:"Finish your featured fixtures before your next birthday.",choices:[["Play a match",()=>match(k,false)],["Quick-sim a match",()=>match(k,true)],["Later",()=>{}]]});return;
    }
  },true);
})();

