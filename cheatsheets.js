"use strict";

const sheetLevels = {
  beginner:{name:"Beginner", prefix:"1", home:"#cheatsheets", topics:beginnerSheets, hint:"Try range, input or dictionaries"},
  intermediate:{name:"Intermediate", prefix:"2", home:"#cheatsheets/intermediate", topics:intermediateSheets, hint:"Try pytest, pathlib or docstrings"},
  advanced:{name:"Advanced", prefix:"3", home:"#cheatsheets/advanced", topics:advancedSheets, hint:"Try closures, asyncio or packaging"}
};
let sheetLevel = sheetLevels.beginner;
const sheetQueries = new Map();

function sheetPager(topic) {
  const sequence = Object.values(sheetLevels).flatMap(level =>
    level.topics.map(sheet => ({sheet, href:level.home+"/"+sheet.id})));
  const index = sequence.findIndex(item => item.sheet === topic);
  function neighbour(item, direction) {
    const label = direction === "prev" ? "Previous" : "Next";
    const arrow = icon(direction === "prev" ? "left" : "right");
    if (!item) return '<span class="sheet-edge" aria-disabled="true">'+label+'</span>';
    return '<a rel="'+direction+'" href="'+item.href+'"><span>'+arrow+label+'</span><strong>'+esc(item.sheet.title)+'</strong></a>';
  }
  return '<nav class="sheet-paging" aria-label="Browse sheets">'+neighbour(sequence[index-1],"prev")+
    '<a class="sheet-index" href="'+sheetLevel.home+'">All '+sheetLevel.name.toLowerCase()+' sheets</a>'+
    neighbour(sequence[index+1],"next")+'</nav>';
}

function renderSheetLibrary(query = "") {
  sheetQueries.set(sheetLevel,query);
  const normal = query.trim().toLowerCase();
  const numberQuery = /^\d+(?:\.\d+)*\.?$/.test(normal) ? normal.replace(/\.$/,"") : "";
  const results = $("sheet-results");
  let count = 0;
  results.innerHTML = sheetLevel.topics.map((topic, i) => {
    const topicNumber = sheetLevel.prefix + "." + (i + 1);
    const base = sheetLevel.home + "/" + topic.id;
    const all = !normal || (topic.title + " " + topic.keyword).toLowerCase().includes(normal);
    const matches = topic.entries.map((entry, n) => ({entry, number:topicNumber + "." + (n + 1), n}))
      .filter(({entry, number}) => numberQuery ? number === numberQuery || number.startsWith(numberQuery + ".") :
        all || [entry.title, entry.description, entry.code, entry.mistake, entry.command, entry.note, ...(entry.files || []).flat(), ...(entry.guide || []).flat()].join(" ").toLowerCase().includes(normal));
    if (!matches.length) return "";
    count += matches.length;
    return '<article class="sheet-tile"><a class="sheet-tile-head" href="'+base+'"><span class="sheet-symbol">'+icon(topic.symbol)+'</span>'+
      '<span><small>Sheet '+topicNumber+'</small><strong>'+esc(topic.title)+'</strong></span>'+icon("right")+'</a>'+
      (normal ? '<ul class="sheet-matches">'+matches.map(({entry,n})=>'<li><a href="'+base+'/'+(n+1)+'">'+esc(entry.title)+'</a></li>').join("")+'</ul>' :
      '<p>'+esc(topic.summary)+'</p><div class="sheet-tile-foot"><code>'+esc(topic.keyword)+'</code><span>'+topic.entries.length+' entries</span></div>')+'</article>';
  }).join("");
  $("sheet-search-status").textContent = normal ? count + (count === 1 ? " matching entry" : " matching entries") : "";
  if (!count) results.innerHTML = '<p class="sheet-no-match">No entries match this search. Try a Python word such as <code>print</code> or <code>range</code>.</p>';
}

function sheetLearnLink(id) {
  const index = lessons.findIndex(lesson => lesson.id === id);
  if (index < 0) return "";
  return '<a class="sheet-learn-link" href="#'+id+'">'+icon("book")+'Related Learn lesson · '+lessonNumber(index)+' '+esc(lessons[index].title)+'</a>';
}

function sheetExample(entry) {
  const code = entry.code.split("\n").map(highlight).join("\n");
  const files = (entry.files || []).map(([name,source])=>'<div class="sheet-example"><div class="sample-heading">'+esc(name)+'</div><pre tabindex="0"><code>'+esc(source)+'</code></pre></div>').join("");
  const guide = entry.guide ? '<dl class="sheet-error-guide">'+entry.guide.map(([name,fix])=>'<div><dt><code>'+esc(name)+'</code></dt><dd>'+esc(fix)+'</dd></div>').join("")+'</dl>' : "";
  const links = (entry.links || []).map(([label,url])=>'<a href="'+esc(url)+'">'+esc(label)+'</a>').join(" · ");
  return '<p>'+rich(entry.description)+'</p>'+files+'<div class="sheet-example"><div class="sample-heading">'+esc(entry.kind || "Python")+'</div>'+
    '<pre tabindex="0"><code>'+code+'</code></pre>'+
    (entry.input ? '<div class="sheet-input"><b>Type when asked</b><pre>'+entry.input.map(esc).join("\n")+'</pre></div>' : "")+
    (entry.command ? '<div class="sheet-input"><b>Run in the terminal</b><pre>'+esc(entry.command)+'</pre></div>' : "")+
    '<div class="sheet-output"><b>'+esc(entry.outputLabel || (entry.error ? "Python error" : "Output"))+'</b><pre>'+esc(entry.output)+'</pre></div></div>'+
    (entry.note ? '<p>'+esc(entry.note)+'</p>' : '')+'<p class="sheet-mistake"><strong>Common mistake</strong> '+rich(entry.mistake)+'</p>'+guide+
    (links ? '<p class="sheet-external">'+links+'</p>' : '')+sheetLearnLink(entry.lesson);
}

function openCheatsheetRoute(parts) {
  sheetLevel = Object.hasOwn(sheetLevels,parts[1]) ? sheetLevels[parts[1]] : sheetLevels.beginner;
  const offset = sheetLevel === sheetLevels.beginner ? 1 : 2;
  const {name, prefix, home, topics} = sheetLevel;
  const topicIndex = topics.findIndex(topic => topic.id === parts[offset]);
  const topic = topics[topicIndex];
  $("nav-sheets").href = home;
  const reader = $("sheet-reader"), library = $("sheet-library");
  reader.hidden = !topic;
  library.hidden = Boolean(topic);
  if (!topic) {
    document.title = name+" cheatsheets · Python Learner";
    $("sheet-heading").textContent = name+" cheatsheets";
    $("sheet-count").textContent = topics.length+" topics · "+topics.reduce((sum,t)=>sum+t.entries.length,0)+" entries";
    $("sheet-search").value = sheetQueries.get(sheetLevel) || "";
    $("sheet-search").placeholder = sheetLevel.hint;
    for (const link of $("sheet-levels").querySelectorAll("a")) {
      if (link.hash === home) link.setAttribute("aria-current","page"); else link.removeAttribute("aria-current");
    }
    renderSheetLibrary($("sheet-search").value);
    $("sheet-heading").focus({preventScroll:true});
    window.scrollTo(0,0);
    return;
  }
  const number = prefix+"."+(topicIndex + 1);
  const base = home+"/" + topic.id;
  const selected = Number(parts[offset+1]);
  const entryNumber = Number.isInteger(selected) && selected > 0 && selected <= topic.entries.length ? selected : 0;
  const entryLinks = topic.entries.map((entry,i) => '<a href="'+base+'/'+(i+1)+'" '+(entryNumber===i+1?'aria-current="location"':'')+'><small>'+number+'.'+(i+1)+'</small> '+esc(entry.title)+'</a>').join("");
  document.title = topic.title + " · "+name+" cheatsheets · Python Learner";
  reader.innerHTML = '<a class="sheet-back" href="'+home+'">'+icon("left")+'All '+name.toLowerCase()+' sheets</a>'+
    '<header class="sheet-heading"><p class="eyebrow">'+name+' cheatsheet '+number+'</p><h1 id="sheet-topic-title" tabindex="-1">'+esc(topic.title)+'</h1><p>'+esc(topic.summary)+'</p></header>'+
    '<div class="sheet-columns"><nav class="sheet-contents" aria-label="On this sheet"><h2>On this sheet</h2>'+entryLinks+'</nav>'+
    '<div class="sheet-entries">'+topic.entries.map((entry,i)=>'<article class="sheet-entry"><p class="eyebrow">'+number+'.'+(i+1)+'</p>'+
      '<h2 id="'+base.slice(1)+'/'+(i+1)+'" tabindex="-1">'+esc(entry.title)+'</h2>'+sheetExample(entry)+'</article>').join("")+
    sheetPager(topic)+'</div></div>';
  const target = entryNumber ? $(base.slice(1)+"/"+entryNumber) : $("sheet-topic-title");
  target.focus({preventScroll:true});
  if (entryNumber) target.scrollIntoView({block:"start"});
  else window.scrollTo(0,0);
}
