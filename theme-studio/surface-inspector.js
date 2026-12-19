/* Studio-only editor; a cleared device field inherits the shared value. */
"use strict";
window.createEverlifeInspector = function({current,asset,picker,refresh,paths,upload,report,libraryFiles}) {
  const api=window.EverlifeArtSurfaces;
  const get=id=>document.getElementById(id);
  const select=get("component"),scope=get("scope"),panel=get("surface-inspector");
  for(const [id,p] of Object.entries(api.parts)) select.add(new Option(p.name,id));
  select.value="age";
  const el=(tag,txt)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;return n;};
  const action=(txt,fn)=>{const n=el("button",txt);n.type="button";n.onclick=fn;return n;};
  function source(write=false) {
    const theme=current();
    if(write){theme.surfaces ||= {}; theme.surfaces[select.value] ||= {};}
    const s=theme.surfaces?.[select.value];
    if(!scope.value)return s;
    if(write)s[scope.value] ||= {};
    return s?.[scope.value];
  }
  function effective(){return api.settings(current(),select.value,scope.value||"shared");}
  function set(key,v,redraw=false) {
    if(v==null)delete source(true)[key]; else source(true)[key]=v;
    if(redraw)draw();refresh();
  }
  function assign(path,key="asset") {
    if(path && (!effective().mode || effective().mode==="original" || effective().mode==="transparent"))source(true).mode="skin";
    set(key,path,true); library();
  }
  function group(title,fields,open=false) {
    const d=el("details");d.open=open;d.append(el("summary",title));
    const grid=el("div");grid.className="fields inspector-fields";d.append(grid);panel.append(d);
    for(const field of fields)field(grid);
  }
  function field(key,title,choices) {
    return parent=>{
      const label=el("label",title);
      const local=source()?.[key], inherited=effective()[key];
      let input;
      if(choices) {
        input=el("select");input.add(new Option(local==null&&inherited!=null?"Inherited · "+inherited:"Inherit / default",""));
        for(const [value,name] of choices.map(x=>Array.isArray(x)?x:[x,x]))input.add(new Option(name,value));
        input.value=local==null?"":String(local);
      }else{
        input=el("input");input.type=api.ranges[key]?"number":"text";
        if(api.ranges[key]){[input.min,input.max]=api.ranges[key];input.step=key==="lineHeight"?"0.1":"1";}
        if(key==="slices")input.pattern="[0-9]{1,3}( [0-9]{1,3}){3}";
        if(["ink","headingInk","backColor","iconColor"].includes(key))input.pattern="#[0-9a-fA-F]{6}";
        if(key==="title")input.maxLength=70;
        input.placeholder=inherited??(key==="slices"?"24 24 24 24":key.toLowerCase().includes("ink")?"#30251d":"Default");
        input.value=local??"";
      }
      input.dataset.setting=key;
      input.onchange=()=>{
        if(!input.reportValidity())return;
        let value=input.value;
        if(value==="")value=null;
        else if(api.ranges[key])value=Number(value);
        else if(value==="true"||value==="false")value=value==="true";
        set(key,value,key==="mode" || key==="textBoxMode");
      };
      label.append(input);parent.append(label);
    };
  }
  function statisticTextColor(parent) {
    const defaultInk=api.settings(current(),"stats",scope.value||"shared").ink||current().text;
    const row=el("div");
    row.className="inspector-color";
    const label=el("label","Text color (hex)");
    const hex=el("input");
    hex.type="text";
    hex.dataset.setting="ink";
    hex.value=source()?.ink??"";
    hex.placeholder=effective().ink??defaultInk;
    const swatch=el("input");
    swatch.type="color";
    swatch.setAttribute("aria-label","Pick statistic label text color");
    swatch.value=effective().ink??defaultInk;
    hex.oninput=()=>{
      const value=hex.value.trim().replace(/^#/,"");
      if(!value){
        set("ink",null);
        swatch.value=effective().ink??defaultInk;
      } else if(/^(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)){
        const color="#"+(value.length===3?[...value].map(char=>char+char).join(""):value);
        set("ink",color);
        swatch.value=color;
      }
    };
    hex.onchange=()=>{hex.value=source()?.ink??"";};
    swatch.oninput=()=>{
      hex.value=swatch.value;
      set("ink",swatch.value);
    };
    label.append(hex);
    row.append(label,swatch);
    parent.append(row);
  }
  const bool=[["true","Yes"],["false","No"]];
  function draw() {
    panel.replaceChildren();
    const p=api.parts[select.value],s=effective();
    const journal=p.type==="journal",button=p.type==="button";
    const statControl=api.statControl(select.value);
    const statText=statControl==="statLabel" || statControl==="statValue";
    const statBar=statControl==="statTrack" || statControl==="statFill";
    const modes=[["original","Original"],["skin",journal?"Artwork journal":"PNG skin"],["full",journal?"Layered journal":"Full image"],["transparent","Transparent"],["nine","Nine-slice"]];
    field("mode","Rendering",modes)(panel);
    if(select.value==="occupation") {
      group("Surface artwork",[
        node=>node.append(picker("Default artwork",s.asset,path=>assign(path))),
        ...Object.entries(api.occupationArtwork).map(([key,{label}])=>
          node=>node.append(picker(label+" artwork",s[key],path=>assign(path,key)))
        )
      ],true);
    }else panel.append(picker("Surface artwork",s.asset,path=>assign(path)));
    panel.append(action("Remove original visual styling",()=>{
      const hasArtwork=s.asset || s.texture || s.frame ||
        (button && Object.keys(api.states).some(key=>s[key])) ||
        (select.value==="occupation" && Object.keys(api.occupationArtwork).some(key=>s[key]));
      const x=source(true);x.mode=hasArtwork?(s.mode==="nine"?"nine":"skin"):"transparent";
      for(const key of ["keepColor","keepGradient","keepRadius","keepShadow","keepBorder","keepDecor"])x[key]=false;
      delete x.backColor;draw();refresh();
    }),action("Reset this component"+(scope.value?" on "+scope.value:""),()=>{
      if(scope.value){if(current().surfaces?.[select.value])delete current().surfaces[select.value][scope.value];}
      else if(current().surfaces)delete current().surfaces[select.value];
      draw();refresh();
    }));
    group("Artwork and dimensions",[
      field("fit","Fit",api.fits),field("x","Art X (px)"),field("y","Art Y (px)"),
      field("scale","Art scale (%)"),field("stretchX","Manual artwork width (%)"),field("stretchY","Manual artwork height (%)"),
      field("outset","Extend beyond edges (px)"),
      ...(button?[field("rotate","Rotation (°)"),field("opacity","Art opacity (%)")]:[]),
      field("width","Hit area / region width (px)"),field("height","Height (px)"),
      ...["top","right","bottom","left"].map(k=>field(k,"Inset "+k+" (px)")),field("gap","Spacing (px)")
    ]);
    group("Content and typography",[
      ...(p.icon?[field("hideIcon","Hide icon",bool),field("iconSize","Icon size (px)"),
        ...(statText?[]:[field("iconColor","Icon color (#hex)")]),
        field("iconX","Icon X (px)"),field("iconY","Icon Y (px)")]:[]),
      ...(button?[field("hideLabel","Hide label",bool)]:[]),
      ...(statText?[field("labelX","Text X (px)"),field("labelY","Text Y (px)")]:
        p.label?[field("labelX","Label X (px)"),field("labelY","Label Y (px)")]:[]),
      statControl==="statLabel"?statisticTextColor:field("ink","Text color (#hex)"),
      field("fontSize","Font size (px)"),field("font","Font",["inherit","serif","sans-serif","monospace"]),field("weight","Weight",["normal","bold","600","800"]),field("align","Text alignment",["left","center","right"])
    ],statText);
    if(statBar)group("Bar position and size",[
      ...(statControl==="statTrack"?[field("barX","Bar X (px)"),field("barY","Bar Y (px)"),field("barWidth","Bar width (px)")]:[]),
      field("barHeight",statControl==="statTrack"?"Bar height (px)":"Fill height (px)"),
      field("backColor",statControl==="statTrack"?"Track color (#hex)":"Fill color (#hex)")
    ],true);
    if(journal)group("Scrollable text area",[
      field("textBoxMode","Text layout",[["legacy","Original layout"],["inset","Independent text box"]]),
      ...(s.textBoxMode==="inset"?[
        node=>node.append(el("p","Inset each edge from the artwork panel. Larger values bring that edge inward.")),
        field("textBoxTop","Top inset (%)"),field("textBoxLeft","Left inset (%)"),
        field("textBoxRight","Right inset (%)"),field("textBoxBottom","Bottom inset (%)"),
        field("textBoxPadding","Space inside text box (px)"),
        field("textBoxRadius","Text box corner radius (px)")
      ]:[
        field("textX","Text X (px, positive moves right)"),
        field("textY","Text Y (px, positive moves down)"),
        field("overlayClearance","Overlay clearance (px, blank = automatic)"),
        field("textWidth","Text width (px)"),field("textHeight","Scroll area height (px)")
      ]),
      field("textLayer","Text Z (layer)",[["front","In front of artwork"],["behind","Behind artwork"]]),
      field("fontSize","Text size (px)"),field("ink","Text color (#hex)"),
      field("font","Text font",["inherit","serif","sans-serif","monospace"]),
      node=>node.append(picker("Upload text font (WOFF2, WOFF, TTF, OTF)",s.fontAsset,path=>set("fontAsset",path,true))),

      field("title","Optional title"),field("headingSize","Heading size (px)"),field("headingInk","Heading color (#hex)"),
      field("lineHeight","Line height"),field("spacing","Space between years (px)")
    ],true);
    group("Surface layers and nine-slice",[
      node=>node.append(picker("Texture",s.texture,path=>assign(path,"texture"))),
      node=>node.append(picker("Independent frame",s.frame,path=>assign(path,"frame"))),
      field("slices","Slices · top right bottom left"),field("thickness","Edge thickness (px)"),field("repeat","Edge pattern",["stretch","repeat","round"]),field("emptyCenter","Transparent center",bool),
      ...(statBar?[]:[field("backColor","Base color (#hex)")]),
      ...["Color","Gradient","Border","Radius","Shadow","Decor"].map(k=>field("keep"+k,"Keep original "+k.toLowerCase(),bool))
    ]);
    if(button)group("Interaction artwork",Object.keys(api.states).map(k=>
      node=>node.append(picker(k[0].toUpperCase()+k.slice(1),s[k],path=>assign(path,k)))
    ));
    highlight();
  }
  function library(){
    const q=get("art-search").value.toLowerCase();
    const box=get("art-library");box.replaceChildren();
    for(const path of paths().filter(path=>path.toLowerCase().includes(q))){
      const b=action("",()=>assign(path));b.title="Assign "+path+" to "+api.parts[select.value].name;
      const img=el("img");img.src=asset(path);img.alt="";img.loading="lazy";
      const label=el("span",path.split("/").pop().replace(/-[a-f0-9]{8}(?=\.)/,""));
      const file=libraryFiles.get(path);
      img.onload=()=>b.title+=" · "+img.naturalWidth+" × "+img.naturalHeight+(file?" · "+Math.ceil(file.size/1024)+" KB":"");
      img.onerror=()=>{label.textContent+=" (missing)";};
      b.append(img,label);box.append(b);
    }
  }
  get("asset-pack").onchange=async e=>{
    let count=0;const errors=[];
    for(const f of e.target.files){try{await upload(f);count++;}catch(err){errors.push(f.name+": "+err.message);}}
    e.target.value="";library();draw();report("Added "+count+" artwork files. "+errors.join(" "));
  };
  get("art-search").oninput=library;
  function highlight(){
    const doc=get("preview").contentDocument;if(!doc)return;
    let sheet=doc.getElementById("studio-guides");
    if(!sheet){sheet=doc.createElement("style");sheet.id="studio-guides";doc.head?.append(sheet);}
    const selector=api.parts[select.value].selector;
    sheet.textContent=get("guides").checked?(selector==="&"?".phone":".phone "+selector)+"{outline:2px dashed #42e6cd!important;outline-offset:-2px!important}":"";
    if(get("guides").checked && select.value==="journal") {
      sheet.textContent+=".evl-journal-panel > #log{outline:2px dashed #ffc851!important;outline-offset:-2px!important}";
    }
  }
  function bindPreview(doc) {
    highlight();
    let drag;
    const selectedSelector=()=>api.parts[select.value].selector.replace(/^> /,"").replace(/^&$/,".phone");
    doc.addEventListener("pointerdown",e=>{
      if(!get("drag-art").checked || !e.target.closest(selectedSelector()) || e.button!==0)return;
      const s=effective(); if(!s.mode || s.mode==="original")return;
      e.preventDefault();
      drag={id:e.pointerId,cx:e.clientX,cy:e.clientY,x:s.x||0,y:s.y||0};
      e.target.setPointerCapture(e.pointerId);
    });
    doc.addEventListener("pointermove",e=>{
      if(!drag || e.pointerId!==drag.id)return;
      const target=source(true);
      target.x=Math.max(-150,Math.min(150,Math.round(drag.x+e.clientX-drag.cx)));
      target.y=Math.max(-150,Math.min(150,Math.round(drag.y+e.clientY-drag.cy)));
      for(const k of ["x","y"])panel.querySelector('[data-setting="'+k+'"]').value=target[k];
      refresh();
    });
    doc.addEventListener("pointerup",()=>{drag=null;});doc.addEventListener("pointercancel",()=>{drag=null;});
    doc.addEventListener("click",e=>{
      if(!get("pick-component").checked) {
        const hit=e.target.closest('button,a,[role=button],.tab[data-tab],.row,.minus');
        if(hit)report("Previewed "+(hit.getAttribute("aria-label")||hit.textContent.trim()||"control")+".");
        return;
      }
      let n=e.target;
      while(n && !n.matches(".phone")){
        for(const [id,p] of Object.entries(api.parts).reverse()){
          if(id==="navigation"||p.selector==="&")continue;
          if(n.matches(p.selector.replace(/^> /,""))){select.value=id;draw();return;}
        }
        n=n.parentElement;
      }
    },true);
  }
  scope.onchange=draw;select.onchange=draw;get("guides").onchange=highlight;
  return {draw,library,bindPreview};
};

