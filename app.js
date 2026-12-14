"use strict";

const $ = id => document.getElementById(id);
const esc = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
const rich = value => esc(value).replace(/~(.*?)~/g, "<code>$1</code>");
const paths = {
  book:'<path d="M3 4c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2zM12 6v14"/>',
  code:'<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
  file:'<path d="M6 2h8l5 5v15H6zM14 2v6h5M9 12h7m-7 4h6"/>',
  trophy:'<path d="M7 3h10v5c0 8-10 8-10 0zM7 5H3v3c0 3 2 5 5 5m9-8h4v3c0 3-2 5-5 5m-4 1v5m-4 2h8"/>',
  chart:'<path d="M4 20V10m6 10V4m6 16v-8m4 8H2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.5 2"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
  moon:'<path d="M20 15A8.5 8.5 0 0 1 9 4 8.8 8.8 0 1 0 20 15z"/>',
  list:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16m3-11h6m-6 5h4"/>',
  down:'<path d="m6 9 6 6 6-6"/>', left:'<path d="m14 7-5 5 5 5"/>', right:'<path d="m10 7 5 5-5 5"/>',
  table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/>',
  memory:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3m6-3v3m-6 12v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/>',
  cup:'<path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zm13 1h2a3 3 0 0 1 0 6h-2M4 21h15M8 3v2m5-2v2"/>',
  leaf:'<path d="M4 20c0-8 4-14 16-16 0 11-5 16-12 15m-4 1L15 9"/>',
  star:'<path d="m12 3 2.5 5.5 6 1-4.3 4.3 1 6-5.2-2.9-5.2 2.9 1-6-4.3-4.3 6-1z"/>',
  message:'<path d="M4 4h16v12H9l-5 4zM8 8h8m-8 4h5"/>',
  heart:'<path d="M12 20 4.5 13C-1 7 7 1 12 7c5-6 13 0 7.5 6z"/>',
  tag:'<path d="m3 4 8 0 10 10-7 7L3 10z"/><circle cx="7.5" cy="7.5" r=".8"/>',
  replay:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
  play:'<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
  outlinePlay:'<path d="M6 4.7c0-1 1.1-1.6 2-1.1l12 7.3a1.3 1.3 0 0 1 0 2.2L8 20.4c-.9.5-2-.1-2-1.1z"/>',
  minus:'<path d="M5 12h14"/>', plus:'<path d="M5 12h14m-7-7v14"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  collapse:'<path d="M9 4v5H4m11-5v5h5m0 6h-5v5M9 20v-5H4"/>',
  pause:'<path d="M6 5h4v14H6zm8 0h4v14h-4z" fill="currentColor" stroke="none"/>',
  terminal:'<path d="m4 6 5 5-5 5m8 1h7"/>',
  check:'<path d="m4 12 5 5L20 6"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
  signal:'<circle cx="12" cy="12" r="3"/><path d="M6 6a8 8 0 0 0 0 12m12-12a8 8 0 0 1 0 12"/>'
};
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'}
function read(key){try{return localStorage.getItem("pythonlearner:"+key)}catch{return null}}
function save(key,value){try{localStorage.setItem("pythonlearner:"+key,value)}catch{/* The lesson also works without storage. */}}
const chapterStarts = chapters.map(chapter => lessons.findIndex(lesson => lesson.id === chapter.first));
function chapterIndex(index){return chapterStarts.findLastIndex(start => start <= index)}
function lessonNumber(index){
  const chapter = chapterIndex(index);
  return (chapter + 1) + "." + (index - chapterStarts[chapter] + 1);
}
function level(index){return ["Beginner","Beginner","Beginner","Intermediate","Intermediate","Advanced"][chapterIndex(index)]}
let completed = new Set();
try{const saved=JSON.parse(read("complete") || "[]");if(Array.isArray(saved)) completed=new Set(saved.filter(id=>lessons.some(item=>item.id===id)))}catch{/* Ignore damaged local preferences. */}
let lessonIndex = 0, step = 0;
const current = () => lessons[lessonIndex];
const number = n => String(n).padStart(2,"0");
function python(value){
  if (value && value.$type) return value.value;
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "boolean") return value ? "True" : "False";
  if (Array.isArray(value)) return "["+value.map(python).join(", ")+"]";
  if (value && typeof value === "object") return "{"+Object.entries(value).map(([k,v])=>python(k)+": "+python(v)).join(", ")+"}";
  return String(value);
}
function type(value){return value?.$type || (Array.isArray(value)?"list":({number:"int",string:"str",boolean:"bool",object:"dict"})[typeof value])}
function friendly(value,format){
  if(value === undefined) return "—";
  if(format === "money") return "$"+value;
  if(value?.$type) return value.value;
  if(Array.isArray(value)) return value.join(" · ");
  if(typeof value === "object") return Object.entries(value).map(([k,v])=>k+" × "+v).join(" · ");
  if(typeof value === "boolean") return value ? "Yes" : "No";
  return String(value);
}
function highlight(line){
  const tokens=line.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:print|for|in|if|else|while|continue|break|def|class|return|yield|try|except|async|await|from|import|True|False|int|len|set|next|range|[0-9]+)\b)/g);
  return tokens.map((t,i)=>i%2 ? '<span class="'+(/^["']/.test(t)?"token-string":"token-key")+'">'+esc(t)+'</span>' : esc(t)).join("");
}
function theme(name){
  document.documentElement.dataset.theme=name;
  const target=name==="dark"?"light":"dark";
  $("theme").innerHTML=icon(target==="light"?"sun":"moon");
  $("theme").setAttribute("aria-label","Switch to "+target+" theme");$("theme").title="Switch to "+target+" theme";
}
theme(read("theme")==="light"?"light":"dark");
$("language-icon").innerHTML=icon("globe");
const languageSelect=$("language");
const savedLanguage=read("language");
if([...languageSelect.options].some(option=>option.value===savedLanguage))languageSelect.value=savedLanguage;
languageSelect.onchange=()=>{
  save("language",languageSelect.value);
  $("announce").textContent=languageSelect.selectedOptions[0].text+" preference selected. Course text is currently in English.";
};
$("theme").onclick=()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";theme(next);save("theme",next)};
function initSectionPreviews() {
  const sections = $("sections");
  const planned = [
    ["code", "Practice"],
    ["file", "Cheatsheets"],
    ["trophy", "Challenges", "Challenges are coming soon", "Put a few lessons together to solve a café problem."],
    ["chart", "Progress", "Progress is coming soon", "See the lessons you have finished, chapter by chapter."]
  ];
  sections.innerHTML = '<a id="nav-learn" class="section-tab current" aria-current="page" href="#hello-python">'+icon("book")+'Learn</a>' +
    planned.map(([symbol, label, title, description]) => {
      if (!title) return '<a id="nav-'+(label==="Practice"?"practice":"sheets")+'" class="section-tab" href="#'+label.toLowerCase()+'">'+icon(symbol)+label+'</a>';
      const id = "preview-" + label.toLowerCase();
      return '<span class="section-preview"><button type="button" class="section-tab" aria-describedby="'+id+'" aria-expanded="false">'+icon(symbol)+label+'</button>'+
        '<span class="preview-layer" role="tooltip" id="'+id+'" hidden><span class="preview-card"><span class="preview-clock">'+icon("clock")+'</span>'+
        '<span><strong>'+title+'</strong><span>'+description+'</span></span></span></span></span>';
    }).join("");
  let active, pinned = false;
  function close() {
    if (!active) return;
    active.lastElementChild.hidden = true;
    active.firstElementChild.setAttribute("aria-expanded","false");
    active = null;
    pinned = false;
  }
  function open(preview) {
    if (preview === active) return;
    close();
    active = preview;
    preview.lastElementChild.hidden = false;
    preview.firstElementChild.setAttribute("aria-expanded","true");
  }
  for (const preview of sections.querySelectorAll(".section-preview")) {
    const button = preview.firstElementChild;
    preview.onpointerenter = e => { if (e.pointerType === "mouse") open(preview); };
    preview.onpointerleave = () => { if (active === preview && !pinned && !button.matches(":focus-visible")) close(); };
    button.onfocus = () => open(preview);
    button.onblur = () => { if (active === preview) close(); };
    button.onclick = () => {
      if (active === preview && pinned) close();
      else { open(preview); pinned = true; }
    };
  }
  document.addEventListener("pointerdown", e => { if (active && !active.contains(e.target)) close(); });
  document.addEventListener("keydown", e => {
    if (active && e.key === "Escape") { close(); e.stopImmediatePropagation(); }
  });
}
initSectionPreviews();
$("find").innerHTML=icon("search")+"Find lesson <kbd>/</kbd>";$("close").innerHTML=icon("close");
$("data-icon").innerHTML=icon("table");$("state-icon").innerHTML=icon("memory");$("code-icon").innerHTML=icon("code");$("console-icon").innerHTML=icon("terminal");
$("back").innerHTML=icon("left")+"Back";
$("restart").innerHTML=icon("replay")+"Restart";$("playback").innerHTML=icon("outlinePlay")+"Start";
$("zoom-out").innerHTML=icon("minus");$("zoom-in").innerHTML=icon("plus");
const diagramViewport = $("scene-viewport");
const diagram = $("scene");
const zoomLevels = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const fitIndex = zoomLevels.indexOf(1);
let zoomIndex = fitIndex;
function sizeDiagram(){
  // Use unscaled layout dimensions so enlarging the diagram keeps the controls in place.
  diagram.style.width = diagramViewport.offsetWidth + "px";
  diagramViewport.style.maxHeight = Math.ceil(diagram.offsetHeight) + 1 + "px";
}
const diagramObserver = new ResizeObserver(sizeDiagram);
diagramObserver.observe(diagramViewport);
diagramObserver.observe(diagram);
function zoomDiagram(index){
  const oldScale = zoomLevels[zoomIndex];
  const centerX = (diagramViewport.scrollLeft + diagramViewport.clientWidth / 2 - diagram.offsetLeft) / oldScale;
  const centerY = (diagramViewport.scrollTop + diagramViewport.clientHeight / 2) / oldScale;
  zoomIndex = index;
  const scale = zoomLevels[index];
  diagram.style.zoom = scale;
  sizeDiagram();
  diagramViewport.scrollLeft = index === fitIndex ? 0 : centerX * scale + diagram.offsetLeft - diagramViewport.clientWidth / 2;
  diagramViewport.scrollTop = index === fitIndex ? 0 : centerY * scale - diagramViewport.clientHeight / 2;
  $("zoom-out").disabled = index === 0;
  $("zoom-in").disabled = index === zoomLevels.length - 1;
  $("announce").textContent = "Diagram zoom " + scale * 100 + " percent.";
}
$("zoom-out").onclick = () => zoomDiagram(zoomIndex - 1);
$("zoom-in").onclick = () => zoomDiagram(zoomIndex + 1);
const fullScreen = $("full-screen");
const root = document.documentElement;
function showFullScreen(active){
  root.classList.toggle("workspace-full", active);
  fullScreen.innerHTML = icon(active ? "collapse" : "expand");
  const label = active ? "Exit full screen" : "Enter full screen";
  fullScreen.setAttribute("aria-label", label);
  fullScreen.title = label;
}
showFullScreen(false);
document.addEventListener("fullscreenchange", () => showFullScreen(Boolean(document.fullscreenElement)));
fullScreen.onclick = async () => {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
  } else if (root.classList.contains("workspace-full")) {
    showFullScreen(false);
  } else {
    try {
      await root.requestFullscreen();
    } catch {
      // Embedded browsers can limit native fullscreen. Expand inside the viewport there.
      showFullScreen(true);
    }
  }
};
const motionPreference=window.matchMedia("(prefers-reduced-motion: reduce)");
let sectionExit, sectionArrival;
let manualReduction=read("reduceMotion")==="true";
function syncMotion(){
  const reduced=manualReduction||motionPreference.matches;
  if(reduced){sectionExit?.finish();sectionArrival?.finish();}
  document.documentElement.classList.toggle("still",reduced);
  $("motion").setAttribute("aria-pressed",String(reduced));$("motion").disabled=motionPreference.matches;
  $("motion").textContent=reduced?"Motion off":"Motion on";
  $("motion").title=motionPreference.matches?"Reduced motion is enabled in your system settings":"Toggle scene animations";
}
$("motion").onclick=()=>{manualReduction=!manualReduction;save("reduceMotion",String(manualReduction));syncMotion()};
motionPreference.addEventListener("change",syncMotion);syncMotion();

function drawCup(){
  const ctx=$("cup").getContext("2d"); if(!ctx)return;
  const ellipse=(x,y,rx,ry,rotation,fill)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()};
  ctx.clearRect(0,0,220,160);ctx.save();ctx.translate(7,0);
  ellipse(106,131,71,11,-.05,"#68856b65");
  ctx.fillStyle="#eee4bb";ctx.strokeStyle="#49624a";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(21,107);ctx.lineTo(106,81);ctx.lineTo(174,111);ctx.lineTo(89,143);ctx.closePath();ctx.fill();ctx.stroke();
  ellipse(101,108,63,23,-.08,"#4d6d53");ellipse(99,104,61,23,-.08,"#e8edcb");ellipse(99,103,45,16,-.08,"#b6c69b");
  ctx.strokeStyle="#455f4b";ctx.lineWidth=13;ctx.beginPath();ctx.ellipse(145,75,16,14,-.5,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle="#f3eccc";ctx.lineWidth=7;ctx.stroke();
  ctx.beginPath();ctx.moveTo(53,63);ctx.bezierCurveTo(55,91,62,111,96,112);ctx.bezierCurveTo(127,111,139,92,139,63);ctx.closePath();ctx.fillStyle="#e7e6bc";ctx.fill();ctx.strokeStyle="#4c644d";ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.moveTo(57,72);ctx.quadraticCurveTo(64,110,98,110);ctx.quadraticCurveTo(73,102,75,76);ctx.fillStyle="#c5cba2";ctx.fill();
  ellipse(96,63,44,20,-.02,"#49624b");ellipse(96,62,42,18,-.02,"#fcf2cf");ellipse(96,64,36,14,-.02,"#ad713f");ellipse(98,63,31,10,-.02,"#c68d56");
  ctx.beginPath();ctx.moveTo(94,70);ctx.bezierCurveTo(60,61,88,52,96,63);ctx.bezierCurveTo(109,47,134,59,94,70);ctx.fillStyle="#f8e5bd";ctx.fill();
  ctx.lineWidth=2.2;ctx.lineCap="round";ctx.strokeStyle="#647f63";for(const [x,y] of [[78,31],[100,24],[117,34]]){ctx.beginPath();ctx.moveTo(x,y+14);ctx.bezierCurveTo(x-8,y+7,x+6,y+5,x,y-3);ctx.stroke()}
  ctx.strokeStyle="#48644c";ctx.beginPath();ctx.moveTo(35,123);ctx.quadraticCurveTo(24,115,18,94);ctx.stroke();
  for(const [x,y,r] of [[22,106,-.6],[27,114,.7],[17,98,-.5]])ellipse(x,y,4,9,r,"#628360");
  ctx.restore();
}
drawCup();

function isObjectLesson(id) {
  return ["classes","methods","inheritance","encapsulation","polymorphism","abstraction","interfaces"].includes(id);
}
function refreshLibrary(){
  const query=$("search").value.toLowerCase().trim();
  let count=0;
  $("chapters").innerHTML=chapters.map(({title:name},ci)=>{
    const matches=lessons.map((item,i)=>({item,i})).filter(({item,i})=>{
      if (chapterIndex(i)!==ci) return false;
      if (query==="oop" || query==="oops") return isObjectLesson(item.id);
      if (/^\d+\.\d+$/.test(query)) return lessonNumber(i)===query;
      const topic=isObjectLesson(item.id) ? "object oriented programming object-oriented programming" : "";
      return [lessonNumber(i),name,item.title,item.id,item.description,topic,...item.code].join(" ").toLowerCase().includes(query);
    });
    count+=matches.length;if(!matches.length)return "";
    const links=matches.map(({item,i})=>'<a href="#'+item.id+'" '+(i===lessonIndex?'aria-current="page"':'')+'><span>'+lessonNumber(i)+' '+esc(item.title)+'</span>'+(completed.has(item.id)?'<small>Completed</small>':"")+'</a>').join("");
    return '<details '+(query||ci===chapterIndex(lessonIndex)?"open":"")+'><summary>'+(ci+1)+'. '+esc(name)+'</summary>'+links+'</details>';
  }).join("");
  $("size").textContent=query ? count+" matching lesson"+(count===1?"":"s") : chapters.length+" chapters · "+lessons.length+" free lessons · "+completed.size+" completed";
}
function openLibrary(focusSearch){
  if (playbackState === "playing") setPlayback("paused");
  $("search").value="";refreshLibrary();if(!$("library").open)$("library").showModal();
  (focusSearch?$("search"):$("close")).focus();
}
let focusSheetSearch = false;
function findInSection(){
  if (!$("practice").hidden) {findPracticeQuestion();return;}
  if ($("cheatsheets").hidden) {openLibrary(true);return;}
  if (location.hash === sheetLevel.home) $("sheet-search").focus();
  else {focusSheetSearch=true;location.hash=sheetLevel.home;}
}
$("find").onclick=findInSection;$("outline").onclick=()=>openLibrary(false);
$("close").onclick=()=>$("library").close();$("search").oninput=refreshLibrary;
$("library").onclick=e=>{if(e.target===$("library")){const r=$("library").getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$("library").close()}};
$("chapters").onclick=e=>{
  const link=e.target.closest("a");
  if(link){$("library").close();if(link.hash===location.hash){move(0)}$("lesson-title").focus({preventScroll:true})}
};

function shownOutput(item){return item.frames.slice(0,step+1).filter(s=>s.print!==undefined).map(s=>s.print)}
function lessonFrame(){
  const item=current(), chapter=chapterIndex(lessonIndex);
  $("practise-lesson").href="#practice/"+practiceProblems.find(p=>p.lesson===item.id).id;
  $("practise-lesson").innerHTML=icon("code")+"Practise this lesson"+icon("right");
  document.body.classList.toggle("desk-lesson",Boolean(item.practice || item.examples));
  $("workbench").hidden=!item.practice;
  $("collection-bench").hidden=!item.examples;
  document.title=item.title+" · Python Learner";$("lesson-title").textContent=item.title;$("description").textContent=item.description;
  $("lesson-number").textContent="Lesson "+lessonNumber(lessonIndex)+"  ·  "+chapters[chapter].title;
  $("outline").innerHTML=icon("list")+'Course outline '+icon("down");$("level").textContent=item.practice?"Beginner":level(lessonIndex);
  $("source-title").textContent=item.source;$("app-title").textContent=item.app;$("address").textContent="fern.cafe / "+item.app.toLowerCase().replaceAll(" ","-");
  $("filename").textContent=item.id.replaceAll("-","_")+".py";
  $("steps").innerHTML=item.frames.map((f,i)=>'<button data-step="'+i+'"><b>'+number(i+1)+'</b>'+esc(f.title)+'</button>').join("");
}
function sourceScene(item,frame){
  $("source-data").innerHTML=item.rows.map(([name,val],i)=>{
    const mark=item.id==="hello-python"?["message","star","heart"][i]:item.rows===menu?["cup","cup","leaf"][i]:"tag";
    return '<div class="source-item '+(i===frame.row?"active changed":"")+'" '+(i===frame.row?'aria-label="Active input: '+esc(name)+'"':'')+'><span class="source-icon">'+icon(mark)+'</span><span class="source-main"><span class="source-name">'+esc(name)+'</span><span class="source-value">'+esc(val)+'</span></span></div>';
  }).join("");
}
function memoryScene(frame,previous){
  $("state").innerHTML=Object.entries(frame.memory).map(([key,val])=>'<div class="state-record '+(JSON.stringify(previous?.memory[key])!==JSON.stringify(val)?"changed":"")+'"><div class="state-key"><span>'+esc(key)+'</span><small>'+esc(type(val))+'</small></div><code class="state-value">'+esc(python(val))+'</code></div>').join("");
  $("state-foot").innerHTML='<i></i> '+(current().id==="hello-python"&&step===0?"Reading":"Tracing")+" line "+number(frame.line);
}
function appScene(item,frame,output){
  let content="";
  if(item.id==="hello-python"){
    content='<div class="menu-board"><div class="board-top">At the counter</div>'+output.map(v=>'<p class="message">'+esc(v)+'</p>').join("")+(output.length===0?'<div class="blank-line"></div><div class="blank-line short"></div>':'')+'</div>';
  }else if(item.id==="basket-loop"){
    let subtotal=0;
    for(const [drink,price] of item.rows){subtotal+=Number(price.slice(1));if(subtotal<=(frame.memory.total??0))content+=row(drink,price)}
    if(!content) content=row("Items","No items added");
    content+='<div class="receipt-total"><span>Total</span><span>'+esc(friendly(frame.memory.total,"money"))+'</span></div>';
  }else if(item.id==="comprehensions"){
    const kept=frame.memory.deals||frame.memory.building||[];
    content=kept.length?kept.map(n=>row(item.rows.find(([,p])=>p==="$"+n)[0],"$"+n)).join(""):row("Selection","Awaiting filter");
  }else{
    content=item.fields.map(([label,key,format])=>{const val=key==="@output"?(output.length?output.join(" · "):undefined):frame.memory[key];return row(label,friendly(val,format))}).join("");
  }
  const status=item.id==="hello-python"?(output.length?output.length+" of 3 messages displayed":"Waiting for the first message"):item.id==="basket-loop"?(frame.print!==undefined?"Receipt printed":"Counting basket items"):output.length?"Output received":"Live preview";
  $("app-body").innerHTML='<div class="app-body-inner changed">'+content+'<div class="app-status">'+icon(output.length?"check":"signal")+esc(status)+'</div></div>';
}
function row(label,value){return '<div class="app-row"><span>'+esc(label)+'</span><span class="field-value">'+esc(value)+'</span></div>'}
function render(animated,previous){
  const item=current(),frame=item.frames[step],last=step===item.frames.length-1;
  if(item.practice){
    renderDesk();
  }else if(item.examples){
    $("collection-reading-title").textContent=frame.title;
    $("collection-reading-detail").textContent=frame.detail;
    renderCollection(item,frame);
  }else{
    const output=shownOutput(item);
    sourceScene(item,frame);memoryScene(frame,previous);appScene(item,frame,output);
    $("code").innerHTML=item.code.map((line,i)=>'<div class="code-line '+(i+1===frame.line?"current":"")+'" '+(i+1===frame.line?'aria-label="Active line '+frame.line+'"':'')+'><em>'+String(i+1)+'</em><code>'+highlight(line)+'</code></div>').join("");
    $("output").textContent=output.length?output.join("\n"):"Waiting for print()";$("output").classList.toggle("empty",!output.length);
    $("mobile-line-number").textContent="Line "+frame.line;$("mobile-code").innerHTML=highlight(item.code[frame.line-1].trimStart());
    $("scene-context").innerHTML=icon("signal")+"Line "+frame.line+" of "+item.code.length+" · "+(output.length===0?"No output yet":output.length+" printed line"+(output.length===1?"":"s"));
  }
  $("step-num").textContent="Step "+number(step+1)+" / "+number(item.frames.length);$("step-title").textContent=frame.title;$("detail").innerHTML=rich(frame.detail);
  $("meter").innerHTML=item.frames.map((_,i)=>'<i class="'+(i<=step?"passed":"")+'"></i>').join("");
  $("back").disabled=step===0;$("next").innerHTML=(last?(lessonIndex===lessons.length-1?"Finish lesson":"Next lesson"):(item.practice || item.examples)?"Next: "+esc(item.frames[step+1].title):"Next step")+icon(last&&lessonIndex===lessons.length-1?"check":"right");
  [...$("steps").children].forEach((el,i)=>{if(i===step)el.setAttribute("aria-current","step");else el.removeAttribute("aria-current")});
  const active=$("steps").children[step],strip=$("steps");if(active.offsetLeft-strip.offsetLeft<strip.scrollLeft||active.offsetLeft-strip.offsetLeft+active.offsetWidth>strip.scrollLeft+strip.clientWidth)strip.scrollLeft=active.offsetLeft-strip.offsetLeft-6;
  if(animated){$("scene").classList.remove("moving");void $("scene").offsetWidth;$("scene").classList.add("moving")}
  $("announce").textContent=item.title+". Step "+(step+1)+". "+frame.title+"."+(frame.line?" Line "+frame.line+".":"")+(frame.print===undefined?"":" Output: "+frame.print);
  updateMobile();
}
function showStep(n){
  const previous = current().frames[step];
  if(current().practice) enterDeskPart();
  if(current().examples) collectionMomentIndex=0;
  $("scene").dataset.direction = n < step ? "back" : "forward";
  step = n;
  render(true, previous);
}
const STEP_INTERVAL_MS = 1600;
let playbackState = "ready";
let playbackTimer = null;
let playbackSpeed = 1;
let remainingStepMs = STEP_INTERVAL_MS;
let startedAt = 0;
const playback = $("playback");
function stopClock(){
  if (playbackTimer === null) return;
  window.clearTimeout(playbackTimer);
  playbackTimer = null;
  remainingStepMs = Math.max(0, remainingStepMs - (performance.now() - startedAt) * playbackSpeed);
}
function scheduleStep(){
  startedAt = performance.now();
  playbackTimer = window.setTimeout(() => {
    playbackTimer = null;
    remainingStepMs = STEP_INTERVAL_MS;
    if (current().practice && deskView==="example" && momentIndex < activeMoments().length-1) {
      momentIndex++;
      renderDesk();
      scheduleStep();
      return;
    }
    if (current().examples) {
      const frame = current().frames[step];
      if (collectionMomentIndex < frame.moments.length - 1) {
        const previous = frame.moments[collectionMomentIndex];
        collectionMomentIndex++;
        renderCollection(current(), frame, previous);
        scheduleStep();
        return;
      }
    }
    if (step < current().frames.length - 1) {
      showStep(step + 1);
      scheduleStep();
    } else {
      completeCurrentLesson();
      setPlayback("finished");
      $("announce").textContent = current().title + ". Lesson completed.";
    }
  }, remainingStepMs / playbackSpeed);
}
function setPlayback(state){
  stopClock();
  if (state === "ready" || state === "finished") remainingStepMs = STEP_INTERVAL_MS;
  playbackState = state;
  const pause = $("pause-resume");
  const active = state === "playing" || state === "paused";
  const focused = document.activeElement;
  playback.disabled = active;
  pause.disabled = !active;
  pause.innerHTML = state === "paused" ? icon("play")+"Resume" : icon("pause")+"Pause";
  pause.title = state === "paused" ? "Continue from the paused moment" : "Pause on this step";
  if (active && focused === playback) pause.focus({preventScroll:true});
  if (!active && focused === pause) playback.focus({preventScroll:true});
  if (state === "playing") scheduleStep();
}
$("speed").onchange = () => {
  stopClock();
  playbackSpeed = Number($("speed").value);
  if (playbackState === "playing") scheduleStep();
};
function startFromBeginning(){
  stopClock();
  if(current().practice) deskView="example";
  remainingStepMs = STEP_INTERVAL_MS;
  showStep(0);
  setPlayback("playing");
}
playback.onclick = startFromBeginning;
$("restart").onclick = startFromBeginning;
$("pause-resume").onclick = () => setPlayback(playbackState === "playing" ? "paused" : "playing");
function move(n){
  if (n < 0 || n >= current().frames.length) return;
  showStep(n);
  setPlayback("ready");
}
function completeCurrentLesson(){
  completed.add(current().id);
  save("complete", JSON.stringify([...completed]));
}
function next(){
  if(step<current().frames.length-1){move(step+1);return}
  completeCurrentLesson();
  if(lessonIndex+1<lessons.length)location.hash=lessons[lessonIndex+1].id;else openLibrary(false);
}
$("back").onclick=()=>move(step-1);$("next").onclick=next;
$("steps").onclick=e=>{const el=e.target.closest("button[data-step]");if(el)move(Number(el.dataset.step))};
const dock=document.createElement("div");dock.className="mobile-dock";dock.setAttribute("aria-label","Mobile lesson controls");
dock.innerHTML='<div class="dock-explanation" id="mobile-explanation" hidden></div><button class="mobile-back" aria-label="Previous step">'+icon("left")+'</button><button class="dock-step" aria-expanded="false" aria-controls="mobile-explanation"></button><button class="mobile-next"></button>';document.body.append(dock);
dock.querySelector(".mobile-back").onclick=()=>move(step-1);dock.lastElementChild.onclick=next;
const dockStep=dock.querySelector(".dock-step");
const playbackTools = $("canvas-controls");
const desktopPlayerSlot = playbackTools.parentElement;
const compactPlayer = window.matchMedia("(max-width: 920px)");
function placePlayback(){
  if (compactPlayer.matches) dock.insertBefore(playbackTools, dockStep);
  else desktopPlayerSlot.append(playbackTools);
}
compactPlayer.addEventListener("change", placePlayback);
placePlayback();
dockStep.onclick=()=>{const panel=$("mobile-explanation");panel.hidden=!panel.hidden;dockStep.setAttribute("aria-expanded",String(!panel.hidden))};
function updateMobile(){
  dock.querySelector(".mobile-back").disabled=$("back").disabled;
  dockStep.innerHTML="Step "+(step+1)+" of "+current().frames.length+" "+icon("down");dockStep.setAttribute("aria-label","Step "+(step+1)+" explanation");
  dock.lastElementChild.innerHTML=$("next").innerHTML;$("mobile-explanation").innerHTML="<strong>"+esc(current().frames[step].title)+"</strong><p>"+rich(current().frames[step].detail)+"</p>";
}
let loadedLessonId;
function renderRoute(){
  const parts = location.hash.slice(1).split("/");
  const reading = parts[0] === "cheatsheets";
  const practising = parts[0] === "practice";
  const learning = !reading && !practising;
  const wasAway = $("learn-workspace").hidden;
  if (!$("practice").hidden) cancelRun();
  $("cheatsheets").hidden=!reading;
  $("practice").hidden=!practising;
  $("learn-workspace").hidden=!learning;
  dock.hidden=!learning;
  document.body.classList.toggle("reading-sheets",reading);
  document.body.classList.toggle("practising",practising);
  for(const [id,active] of [["nav-learn",learning],["nav-practice",practising],["nav-sheets",reading]]){
    const link=$(id);
    link.classList.toggle("current",active);
    if(active)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
  }
  $("find").innerHTML=icon("search")+(practising?"Find question":reading?"Find sheet":"Find lesson")+" <kbd>/</kbd>";
  $("find").setAttribute("aria-label",practising?"Find a practice question":reading?"Find a cheatsheet":"Find a lesson");
  const skip=document.querySelector(".skip");
  skip.textContent=practising?"Skip to practice":reading?"Skip to cheatsheet":"Skip to lesson";
  if(!learning){
    if(playbackState==="playing")setPlayback("paused");
    cancelRun();
    if(practising){
      openPractice(parts[1]);
      skip.href=$("practice-library").hidden?"#question-title":"#practice-title";
      return;
    }
    openCheatsheetRoute(parts);
    skip.href=$("sheet-library").hidden?"#sheet-topic-title":"#sheet-heading";
    if(focusSheetSearch){$("sheet-search").focus();focusSheetSearch=false;}
    return;
  }
  skip.href="#lesson-title";
  const index=lessons.findIndex(l=>"#"+l.id===location.hash);
  const nextIndex=Math.max(0,index);
  $("nav-learn").href="#"+lessons[nextIndex].id;
  if(wasAway && loadedLessonId===lessons[nextIndex].id){
    document.title=current().title+" · Python Learner";
    render(false);$("lesson-title").focus({preventScroll:true});window.scrollTo(0,0);return;
  }
  enterDeskPart();deskView="write";
  collectionMomentIndex=0;
  lessonIndex=nextIndex;loadedLessonId=current().id;step=0;lessonFrame();render(false);window.scrollTo(0,0);
  if(wasAway)$("lesson-title").focus({preventScroll:true});
  setPlayback("ready");
}
// Keep the navigation bar still while workspaces trade places.
function route(){
  const interruptedExit=Boolean(sectionExit);
  sectionExit?.cancel();
  sectionArrival?.cancel();
  sectionExit=null;
  sectionArrival=null;
  const section=location.hash.slice(1).split("/")[0];
  const incoming=section==="practice" || section==="cheatsheets" ? $(section) : $("learn-workspace");
  const outgoing=document.querySelector("main:not([hidden])");
  if(interruptedExit && incoming===outgoing && location.hash==="#"+loadedLessonId)return;
  if(incoming===outgoing || root.classList.contains("still") || !outgoing.animate){
    renderRoute();
    return;
  }
  if(playbackState==="playing")setPlayback("paused");
  const fade=outgoing.animate([{opacity:1},{opacity:0}],{duration:115,easing:"ease-in",fill:"forwards"});
  sectionExit=fade;
  fade.finished.then(()=>{
    if(sectionExit!==fade)return;
    sectionExit=null;
    fade.cancel();
    renderRoute();
    if(!root.classList.contains("still")){
      sectionArrival=incoming.animate([{opacity:0},{opacity:1}],{duration:240,easing:"ease-out"});
    }
  },()=>{ /* A newer destination superseded the fade. */ });
}
window.addEventListener("hashchange",route);
document.querySelector(".skip").onclick=e=>{e.preventDefault();$(e.currentTarget.hash.slice(1)).focus()};
$("sheet-search").oninput=e=>renderSheetLibrary(e.target.value);
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && !document.fullscreenElement && !$("library").open) showFullScreen(false);
  if(e.ctrlKey||e.metaKey||e.altKey||$("library").open||e.target.closest("#scene-viewport,select,input,textarea,[contenteditable=true]"))return;
  if(e.key==="/"){e.preventDefault();findInSection();return}
  if($("learn-workspace").hidden)return;
  if(e.key==="ArrowLeft"){e.preventDefault();move(step-1)}
  if(e.key==="ArrowRight"){e.preventDefault();move(step+1)}
  if(e.key.toLowerCase()==="r" && !e.repeat){e.preventDefault();startFromBeginning()}
});
initDesk();
initCollectionPlayer();
renderRoute();
