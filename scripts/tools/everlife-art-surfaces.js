/* Artwork is applied to the existing nodes. CSS selectors also cover nodes created after an era change. */
(() => {
  "use strict";
  const parts = {};
  function part(id, name, selector, type = "region", icon = "", label = "", position = "") {
    parts[id] = { name, selector, type, icon, label, position };
  }
  part("environment", "Game environment", "&");
  part("header", "Header", "> .topbar");
  part("logo", "EverLife wordmark", ".logo", "region");
  part("news", "News ribbon", "#flTicker");
  part("newsLabel", "News badge", "#flTicker .tk-tag");
  part("profile", "Character profile", "> .profile");
  part("avatar", "Avatar surround", ".profile .avatar");
  part("finance", "Financial information", ".profile .money");
  part("journal", "Life Events journal", "> .evl-journal-panel", "journal");
  part("controls", "Main Controls Background", "> .dock");
  part("promos", "Community controls strip", ".dock > .strip");
  part("time", "Aging controls background", ".evl-time-controls");
  part("nav", "Navigation background", ".dock > .nav");
  part("stats", "Statistics panel", ".dock > #stats");
  part("track", "Stat bar track", "#stats .bi");
  part("fill", "Stat bar fill", "#stats .fill");
  part("fameFill", "Fame fill", "#stats .fill.fame");
  for(const key of ["happiness","health","smarts","looks","fame","mental-health","insanity","respect"]){
    const name=key[0].toUpperCase()+key.slice(1).replace("-"," ");
    for(const [role,selector] of [["Track",".bi"],["Fill",".fill"]]){
      part("stat-"+key+"-"+role,name+" "+role.toLowerCase(),'#stats .bar[data-stat-surface="'+key+'"] '+selector);
    }
  }
  part("statLabel", "Statistic labels", "#stats .stat-l", "region", "> .e");
  part("statValue", "Stat percentages", "#stats :is(.pct,.fin)");
  part("details", "Age and body strip", ".evl-life-strip");
  part("footer", "Footer", "> .home");
  part("menu", "Menu surface", "#screen");
  part("menuHeading", "Menu title bar", "#screen .s-head");
  part("popup", "Popup surface", ":is(.jm,.notice,.notice-box)");
  part("age", "Age", "#ageBtn", "button", "> svg", "> span");
  part("week", "One week", "#weekBtn", "button", "> img", "> small");
  part("reverse", "Reverse age", ".evl-time-controls .minus", "button", "> i", "> small");
  part("navigation", "All four navigation buttons", ".nav .tab[data-tab]", "button", "> .ic", "> span");
  for (const name of ["Occupation","Assets","Relationships","Activities"]) {
    part(name.toLowerCase(), name, '.nav .tab[data-tab="'+name+'"]', "button", "> .ic", "> span");
  }
  part("heirloom", "New heirloom", "#heirBtn", "button", "> img", "> span");
  part("discord", "Discord", "#discordLink", "button", "> svg", "> span");
  part("pray", "Pray", "#pray", "button", "> span:first-child", "> span:last-child");
  part("mainMenu", "Main menu", ".topbar .menu-btn", "button", "> i");
  part("fullscreen", "Full screen", "#fsBtn", "button", "", "> b");
  part("row", "Menu and submenu cards", "#sList .row", "button", "> :is(img,.ic)", "> .t");
  part("decision", "Popup choices", ":is(.jm,.notice-box) button", "button");
  part("back", "Back and close", ":is(#sBack,#jmX,.jm-x,.gl-x)", "button", "> svg");
  part("tools", "Tools shortcut", "#modMenuFab", "button");
  part("moneyShortcut", "Money shortcut", "#cheatFab", "button");
  const modes = ["original","skin","full","transparent","nine"];
  const fits = ["contain","cover","stretch","tile"];
  // Match the same data-mode values updateDockTab uses for the live labels and icons.
  const occupationArtwork = {
    infantArt: { label:"Infant", modes:["locked"], icon:"school/tab-infant" },
    schoolArt: { label:"School", modes:["school"], icon:"school/tab-school" },
    occupationArt: { label:"Occupation / Job", modes:["work","job"], icon:"occ/tab-job", previewLabel:"Job" },
    prisonArt: { label:"Prison / Juvie", modes:["prison"], icon:"prison/tab", previewLabel:"Prison" }
  };
  const states = {
    hover:":hover", pressed:":active", selected:":is(.on,.selected,[aria-pressed=true])",
    focus:":focus-visible",
    disabled:":is(.off,.locked,:disabled,[aria-disabled=true],:where(.phone.jailed .nav) .tab[data-tab]:not([data-tab=Occupation]))"
  };
  const artworkPaths = ["fontAsset","asset","texture","frame",...Object.keys(occupationArtwork),...Object.keys(states)];
  const ranges = {
    stretchX:[10,500],stretchY:[10,500],outset:[0,200],textWidth:[80,2048],textHeight:[80,1200],x:[-150,150], y:[-150,150], scale:[10,500], opacity:[0,100], rotate:[-180,180],
    iconX:[-100,100],iconY:[-100,100],labelX:[-100,100],labelY:[-100,100],iconSize:[6,120],fontSize:[8,80],
    width:[24,2048],height:[12,1200],top:[0,360],right:[0,360],bottom:[0,360],left:[0,360],
    textX:[-250,250],textY:[-250,250],overlayClearance:[0,360],
    barX:[-150,150],barY:[-150,150],barWidth:[12,2048],barHeight:[1,120],
    textBoxTop:[0,90],textBoxRight:[0,90],textBoxBottom:[0,90],textBoxLeft:[0,90],
    textBoxPadding:[0,60],textBoxRadius:[0,100],
    thickness:[1,100],lineHeight:[1,3],spacing:[0,80], headingSize:[9,80], gap:[0,80]
  };
  const colors = ["ink","headingInk","backColor","iconColor"];
  const flags = ["hideIcon","hideLabel","emptyCenter","keepBorder","keepShadow","keepRadius","keepDecor","keepColor","keepGradient"];
  const enums = {mode:modes, fit:fits, repeat:["stretch","repeat","round"], align:["left","center","right"],font:["inherit","serif","sans-serif","monospace"], weight:["normal","bold","600","800"],
    textLayer:["front","behind"], textBoxMode:["legacy","inset"]};
  function validateSettings(s, validPath) {
    if (!s || typeof s !== "object" || Array.isArray(s)) throw Error("Invalid component settings.");
    for (const [k,v] of Object.entries(s)) {
      if (k === "mobile" || k === "desktop") continue;
      if (artworkPaths.includes(k)) { if (v && !validPath(v)) throw Error("Invalid artwork path for " + k); }
      else if (k in ranges) { const [min,max] = ranges[k]; if (!Number.isFinite(v) || v<min || v>max) throw Error("Invalid "+k+" value."); }
      else if (k in enums) { if (!enums[k].includes(v)) throw Error("Invalid "+k+" option."); }
      else if (flags.includes(k)) { if (typeof v !== "boolean") throw Error("Invalid "+k+" switch."); }
      else if (colors.includes(k)) { if (!/^#[a-f0-9]{6}$/i.test(v)) throw Error("Invalid component color."); }
      else if (k === "slices") { if (!/^\d{1,3}( \d{1,3}){3}$/.test(v)) throw Error("Enter four slice margins in pixels."); }
      else if (k === "title") { if(typeof v !== "string" || v.length>70) throw Error("Journal titles can have 70 characters."); }
      else throw Error("Unknown surface setting: "+k);
    }
  }
  function validate(theme,validPath) {
    for (const [id,value] of Object.entries(theme.surfaces || {})) {
      if (!Object.hasOwn(parts,id)) throw Error("Unknown component: "+id);
      validateSettings(value,validPath);
      for(const device of ["mobile","desktop"]) if(value[device]) validateSettings(value[device],validPath);
    }
  }
  function paths(theme) {
    const result = [theme.age,theme.timeline,theme.frame,theme.header,...(theme.layers || []).map(l=>l.asset)];
    for(const surface of Object.values(theme.surfaces || {})) {
      for(const config of [surface,surface.mobile,surface.desktop]) if(config) {
        for(const key of artworkPaths) if(config[key]) result.push(config[key]);
      }
    }
    result.push(...Object.values(theme.birthIntro || {}));
    result.push(...Object.values(theme.assetsHome || {}));
    return result.filter(Boolean);
  }
  const image = url => 'url('+JSON.stringify(url)+')';
  const px = n => n+'px';
  const rule = (selector,props) => {
    const body=Object.entries(props).filter(([,v])=>v!==undefined).map(([k,v])=>k+':'+v+'!important').join(';');
    return body ? selector+'{'+body+'}' : "";
  };
  const navIds=["occupation","assets","relationships","activities"];
  function settings(theme,id,device) {
    const shared=navIds.includes(id)?theme.surfaces?.navigation:null;
    const legacy=id==="age"?theme.age:id==="journal"?theme.timeline:null;
    const own=theme.surfaces?.[id];
    return Object.assign({},legacy?{mode:"skin",asset:legacy}:null,shared,shared?.[device],own,own?.[device]);
  }
  function compile(part,s,sel,urls,interactive=true) {
    if(!s.mode || s.mode==="original") return "";
    const art=urls.get(s.asset);
    const isButton=part.type==="button",journal=part.type==="journal";
    const interactions=isButton && interactive ? Object.entries(states).filter(([state])=>urls.has(s[state])) : [];
    const hideIcon=s.hideIcon ?? s.mode==="full";
    const hideLabel=s.hideLabel ?? s.mode==="full";
    if(s.mode!=="transparent" && !art && !urls.has(s.frame) && !urls.has(s.texture)) {
      // An interaction image can also be the only artwork configured for a button.
      return interactions.map(([state,pseudo])=>compile(part,{...s,asset:s[state]},sel+pseudo,urls,false)).join("\n");
    }
    const hasImage=Boolean(art && s.mode!=="transparent");
    const frameImage=urls.get(s.frame);
    const isFill=part.selector.endsWith(".fill") || part.id==="fameFill";
    const visual= isButton ? sel+"::before":sel;
    const fit=s.fit|| (isButton?"contain":"cover");
    const manual=s.stretchX!=null || s.stretchY!=null || (!isButton && s.scale!=null);
    const factor=(s.scale??100)/100;
    const size=manual?((s.stretchX??100)*(isButton?1:factor))+"% "+((s.stretchY??100)*(isButton?1:factor))+"%":{stretch:"100% 100%",tile:"auto"}[fit]||fit;
    const nine=s.mode==="nine" && hasImage;
    const safeInsets={};
    for(const k of ["top","right","bottom","left"]) if(s[k]!=null) safeInsets["padding-"+k]="min("+px(s[k])+", "+(k==="top"||k==="bottom"?"20vh":"20%")+")";
    const css=[];
    css.push(rule(sel,{
      "background-color":s.backColor || (!s.keepColor?"transparent":undefined),
      "background-image":!s.keepGradient?"none":undefined,
      "border":!s.keepBorder?"0":undefined,"border-radius":!s.keepRadius?"0":undefined,
      "box-shadow":!s.keepShadow?"none":undefined,"backdrop-filter":"none",
      "padding":isButton?"0":undefined,...safeInsets, "max-width":s.width?"100%":undefined,
      width:s.width&&!isFill?px(s.width):undefined,height:s.height?px(s.height):undefined,
      color:s.ink,"font-size":s.fontSize?px(s.fontSize):undefined,"font-family":s.font,"font-weight":s.weight,"text-align":s.align,
      "gap":s.gap!=null?px(s.gap):undefined,
      "position":isButton && !["back","tools","moneyShortcut","mainMenu"].includes(part.id)?"relative":undefined,
      "isolation":isButton?"isolate":undefined
    }));
    if(!s.keepDecor) css.push(rule(sel+"::after",{content:"none"}),rule(sel+"::before",{content:"none"}));
    const tex=urls.get(s.texture);
    const imgs=[tex?image(tex):null,hasImage&&!nine?image(art):null].filter(Boolean).join(",");
    css.push(rule(visual,{
      ...(isButton?{content:'""',position:"absolute",inset:"0",display:"block","pointer-events":"none","z-index":"-1","box-sizing":"border-box","border-radius":"0",background:"transparent",opacity:(s.opacity??100)/100,transform:"translate("+px(s.x||0)+","+px(s.y||0)+") rotate("+(s.rotate||0)+"deg) scale("+(s.scale||100)/100+")"}:{}),
      "background-image":imgs || (s.keepGradient?undefined:"none"),
      "background-size":size,"background-position":"calc(50% + "+px(isButton?0:s.x||0)+") calc(50% + "+px(isButton?0:s.y||0)+")",
      "background-repeat":fit==="tile"?"repeat":"no-repeat","background-attachment":journal?"scroll":undefined,
      ...(nine?{border:px(s.thickness||12)+" solid transparent","border-image":image(art)+" "+(s.slices||"24 24 24 24")+(s.emptyCenter?"":" fill")+" / "+px(s.thickness||12)+" / 0 "+(s.repeat||"stretch")}:{})
    }));
    if(frameImage)css.push(rule(visual,{border:px(s.thickness||12)+" solid transparent","border-image":image(frameImage)+" "+(s.slices||"24 24 24 24")+" / "+px(s.thickness||12)+" / 0 "+(s.repeat||"stretch")}));
    if(s.outset) {
      if(isButton)css.push(rule(sel,{overflow:"visible"}),rule(visual,{inset:px(-s.outset)}));
      else if(hasImage || frameImage) {
        // Border-image outset paints outside the region without enlarging its layout or scrollport.
        const surface=frameImage||art;
        css.push(rule(sel,{"border-image":image(surface)+" "+(nine||frameImage?(s.slices||"24 24 24 24"):"0")+(s.emptyCenter?"":" fill")+" / "+px(nine||frameImage?s.thickness||12:0)+" / "+px(s.outset)+" "+(s.repeat||"stretch")}));
      }
    }
    if(isFill && hasImage && fit!=="tile" && !manual) {
      // Size the artwork to the entire track. The original dynamic fill clips it at the current value.
      const track=sel.slice(0,sel.lastIndexOf(" "))+" .bi";
      css.push(rule(track,{"container-type":"inline-size"}),rule(sel,{"background-size":"100cqw 100%","background-position":"left center"}));
    }
    if(isButton) {
      for(const [state,pseudo] of interactions) css.push(rule(sel+pseudo+"::before",{
        [nine?"border-image-source":"background-image"]:image(urls.get(s[state]))
      }));
      css.push(rule(sel+":focus-visible",{outline:"2px solid var(--theme-edge,currentColor)","outline-offset":"2px"}));
      if(hideLabel&&!part.label) css.push(rule(sel,{color:"transparent","text-shadow":"none"}));
    }
    if(part.icon) css.push(rule(sel+" "+part.icon,{opacity:hideIcon?"0":undefined,translate:px(s.iconX||0)+" "+px(s.iconY||0),color:s.iconColor,width:s.iconSize?px(s.iconSize):undefined,height:s.iconSize?px(s.iconSize):undefined}));
    if(part.label) css.push(rule(sel+" "+part.label,{opacity:hideLabel?"0":undefined,translate:px(s.labelX||0)+" "+px(s.labelY||0),color:s.ink,"font-size":s.fontSize?px(s.fontSize):undefined,"font-family":s.font,"font-weight":s.weight}));
    if(part.id==="logo" && hasImage) css.push(rule(sel,{visibility:"visible"}),rule(sel+" > :is(img,span)",{opacity:"0"}));
    if(journal && s.textBoxMode!=="inset") css.push(compileJournalText(s,sel,urls));
    return css.join("\n");
  }

  function compileJournalText(settings,selector,urls) {
    const s=settings;
    const inset=s.textBoxMode==="inset";
    const fontURL=urls.get(s.fontAsset);
    const css=[];
    if(fontURL)css.push("@font-face{font-family:EverlifeJournal;src:"+image(fontURL)+";font-display:swap}");
    if(!inset) {
      css.push(rule(selector,{
        flex:s.textHeight?"0 1 "+px(s.textHeight):undefined,
        height:s.textHeight?px(s.textHeight):undefined,
        "max-height":s.textHeight?"min("+px(s.textHeight)+",50dvh)":undefined,
        "padding-bottom":"calc("+px(s.bottom??14)+" + var(--era-art-clearance,var(--era-art-safe,0px)))"
      }),rule(selector+" .year",{
        width:s.textWidth?"min(100%,"+px(s.textWidth)+")":undefined,
        "max-width":s.textWidth?px(s.textWidth):undefined,"margin-inline":"auto"
      }));
    }
    css.push(rule(selector+" .year :is(p,h3)",{"font-family":fontURL?"EverlifeJournal":s.font}),
      rule(selector+" :is(.year,.year h3,.year p)",{
        background:"transparent",border:"0","border-radius":"0","box-shadow":"none","text-shadow":"none",color:s.ink
      }),
      rule(selector+" .year",{
        padding:"0","margin-block":"0 "+px(s.spacing??12), "max-width":inset?"none":undefined
      }),
      rule(selector+" .year h3",{color:s.headingInk||s.ink,"font-size":s.headingSize?px(s.headingSize):undefined}),
      rule(selector+" .year p",{"line-height":s.lineHeight,"font-size":s.fontSize?px(s.fontSize):undefined}));
    if(s.title) css.push(rule(selector+"::before",{
      content:JSON.stringify(s.title),display:"block",position:"static","font-size":px(s.headingSize||22),
      background:"transparent",color:s.headingInk||s.ink
    }));
    return css.join("\n");
  }

  function compileJournalViewport(s,panel,scroller) {
    const top=s.textBoxTop??8;
    const left=s.textBoxLeft??4;
    // Leave a usable viewport even if inherited device insets overlap.
    const right=Math.min(s.textBoxRight??4,95-left);
    const bottom=Math.min(s.textBoxBottom??4,95-top);
    return rule(panel,{
      display:"block",position:"relative",flex:s.height?"0 1 "+px(s.height):"1 1 0",
      "min-height":"0", "box-sizing":"border-box", "padding":"0"
    })+rule(scroller,{
      position:"absolute", inset:[top,right,bottom,left].map(value=>value+"%").join(" "),
      width:"auto",height:"auto","max-width":"none","max-height":"none",margin:"0",
      padding:px(s.textBoxPadding??4),"scroll-padding":"0","box-sizing":"border-box",
      background:"transparent",border:"0","border-radius":px(s.textBoxRadius??0),"box-shadow":"none",
      "overflow-x":"hidden","overflow-y":"auto","overscroll-behavior-y":"contain",
      "overflow-wrap":"anywhere","z-index":s.textLayer==="front"?"2":undefined
    })+rule(scroller+" :is(.fl-logsnow)",{display:"none"})+
      rule(scroller+"::after",{content:"none"})+
      (s.title?"":rule(scroller+"::before",{content:"none"}));
  }

  function statControl(id) {
    if(id==="statLabel" || id==="statValue") return id;
    if(id==="track" || /^stat-.+-Track$/.test(id)) return "statTrack";
    if(id==="fill" || id==="fameFill" || /^stat-.+-Fill$/.test(id)) return "statFill";
  }

  // Position and typography controls work with the game's original artwork as well as uploaded skins.
  function compileStatControls(control,selector,s,panelInk) {
    const offset=(x,y)=>x==null&&y==null?undefined:px(x??0)+" "+px(y??0);
    if(control==="statLabel" || control==="statValue"){
      const ink=s.ink||panelInk;
      const type=rule(control==="statLabel"?selector+" > .evl-stat-caption":selector,{
        color:ink,"font-family":s.font,"font-size":s.fontSize==null?undefined:px(s.fontSize),
        "font-weight":s.weight,translate:offset(s.labelX,s.labelY)
      });
      if(control==="statValue") return type;
      const size=s.iconSize==null?undefined:px(s.iconSize);
      return rule(selector,{color:ink})+type+rule(selector+" > .e",{
        translate:offset(s.iconX,s.iconY),opacity:s.hideIcon==null?undefined:s.hideIcon?"0":"1",
        width:size,height:size,"font-size":size
      })+rule(selector+" > .e :is(img,svg)",{width:size,height:size});
    }
    return rule(selector,{
      "background-color":s.backColor,
      "background-image":s.backColor&&!s.asset&&!s.texture?"none":undefined,
      translate:control==="statTrack"?offset(s.barX,s.barY):undefined,
      width:control==="statTrack"&&s.barWidth!=null?px(s.barWidth):undefined,
      "max-width":control==="statTrack"&&s.barWidth!=null?"100%":undefined,
      right:control==="statTrack"&&s.barWidth!=null?"auto":undefined,
      height:s.barHeight==null?undefined:px(s.barHeight),
      bottom:control==="statTrack"&&s.barHeight!=null?"auto":undefined
    });
  }
  // Several original HUD controls are divs with a click handler. Preserve that handler for keyboard activation.
  const keyboardTargets=new Map();
  document.addEventListener("keydown",e=>{
    if(!keyboardTargets.has(e.target) || e.defaultPrevented || e.repeat || !["Enter"," "].includes(e.key))return;
    if(e.target.matches(".off,.locked,[aria-disabled=true]"))return;
    e.preventDefault();e.target.click();
  });
  function updateKeyboard(theme){
    const device=document.documentElement.classList.contains("pc")?"desktop":"mobile";
    const next=new Set();
    if(theme)for(const id of ["age","week","reverse","occupation","assets","relationships","activities","heirloom"]){
      const mode=settings(theme,id,device).mode;
      const n=document.querySelector(parts[id].selector);
      if(!n || !mode || mode==="original" || n.matches("button,a,input") || n.hasAttribute("tabindex")&&!keyboardTargets.has(n))continue;
      if(!keyboardTargets.has(n)){
        keyboardTargets.set(n,n.getAttribute("role"));n.tabIndex=0;n.setAttribute("role","button");
      }
      next.add(n);
    }
    for(const [n,role] of keyboardTargets)if(!next.has(n)){
      n.removeAttribute("tabindex");if(role)n.setAttribute("role",role);else n.removeAttribute("role");keyboardTargets.delete(n);
    }
  }
  let generation=0;
  async function render(theme,resolveAsset,confirmImage) {
    const stamp=++generation;
    let sheet=document.getElementById("evl-surface-rules");
    if(!sheet) { sheet=document.createElement("style");sheet.id="evl-surface-rules";document.head.append(sheet); }
    if(!theme){sheet.textContent="";updateKeyboard(null);return;}
    const urls=new Map();
    await Promise.all([...new Set(paths(theme))].map(async p=>{
      const url=resolveAsset(p); if(url && (/\.(woff2?|ttf|otf)$/i.test(p) || await confirmImage(url))) urls.set(p,url);
    }));
    if(stamp!==generation)return;
    updateKeyboard(theme);
    const css=[];
    for(const device of ["mobile","desktop"]) {
      const base='html'+(device==="desktop"?".pc":":not(.pc)")+'[data-era-skin="'+theme.id+'"] .phone.flui:not(.picking,.bl-locked,.gold,.rainbow,.y2018,.halloween,.christmas,.famous-theme)';
      for(const [id,part] of Object.entries(parts)) {
        if(id==="navigation")continue;
        const external=id==="tools" || id==="moneyShortcut";
        const sel=external?base.replace(" .phone",":has(.phone")+") "+part.selector:part.selector==="&"?base:base+" "+part.selector;
        const options=settings(theme,id,device);
        if(id==="journal") {
          const scroller=sel+" > #log";
          if(options.textBoxMode==="inset"){
            css.push(compile({...part,id},options,sel,urls),
              compileJournalViewport(options,sel,scroller),
              compileJournalText(options,scroller,urls));
            continue;
          }
          css.push(compile({...part,id},options,scroller,urls),rule(scroller,{
            "--era-art-clearance":options.overlayClearance==null?undefined:px(options.overlayClearance),
            "overflow-x":options.textX?"hidden":undefined,
            "z-index":options.textLayer==="front"?"auto":undefined
          }));
          css.push(rule(scroller+" .year",{
            translate:options.textX || options.textY ? px(options.textX||0)+" "+px(options.textY||0):undefined,
            position:options.textLayer==="front"?"relative":undefined,
            "z-index":options.textLayer==="front"?"2":options.textLayer==="behind"?"auto":undefined
          }));
        } else {
          css.push(compile({...part,id},options,sel,urls));
          if(id==="occupation") {
            for(const [key,{modes}] of Object.entries(occupationArtwork)) {
              if(!urls.has(options[key])) continue;
              const variant=sel+":is("+modes.map(mode=>'[data-mode="'+mode+'"]').join(",")+")";
              css.push(compile({...part,id},{...options,asset:options[key]},variant,urls));
            }
          }
          const control=statControl(id);
          if(control) css.push(compileStatControls(control,sel,options,settings(theme,"stats",device).ink));
        }
      }
    }
    sheet.textContent="@layer everlifeArtwork {"+css.join("\n")+"}";
  }
  window.EverlifeArtSurfaces={parts,ranges,modes,fits,states,occupationArtwork,validate,paths,render,settings,statControl};
})();

