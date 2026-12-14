"use strict";

const practiceKinds = {fix:"Fix the code", write:"Write it yourself"};
const savedPractice = new Map();
let focusPracticeSearch = false;

function practiceValue(key) {
  return savedPractice.get(key) ?? read("practice/"+key);
}
function savePractice(key,value) {
  savedPractice.set(key,value);
  save("practice/"+key,value);
}
function solvedQuestion(p) {
  return practiceValue("solved/"+p.id)==="yes";
}
function findPracticeQuestion() {
  if (!$("practice-library").hidden) $("practice-search").focus();
  else {focusPracticeSearch=true; location.hash="#practice";}
}
const practiceIcons = {
  "hello-python":"cup", "first-ticket":"file", variables:"replay", arithmetic:"plus", strings:"tag",
  lists:"list",tuples:"table",dictionaries:"book",sets:"signal","chai-input":"terminal",
  comparisons:"check",branches:"right","basket-loop":"cup","while-loops":"replay","token-queue":"list",
  slices:"table",functions:"code",returns:"left",defaults:"message",modules:"file",files:"file",
  exceptions:"signal",classes:"tag",methods:"star",inheritance:"plus",encapsulation:"memory",
  polymorphism:"table",abstraction:"cup",interfaces:"terminal",comprehensions:"list",
  generators:"signal",decorators:"star","async-await":"clock"
};
function showPracticeLibrary() {
  const query=$("practice-search").value.trim().toLowerCase();
  const selected=$("practice-chapter").value;
  let count=0, topics=0;
  const groups=chapters.map((chapter,ci)=>{
    if (selected && Number(selected)!==ci+1) return "";
    const cards=[];
    for (const [index,lesson] of lessons.entries()) {
      if (chapterIndex(index)!==ci) continue;
      const number=lessonNumber(index);
      const items=practiceProblems.filter(p=>{
        if (p.lesson!==lesson.id) return false;
        if (/^\d+\.\d+$/.test(query)) return query===number;
        if (/^oops?$/.test(query)) return isObjectLesson(lesson.id);
        return [number,chapter.title,lesson.title,lesson.id,p.title,p.task,practiceKinds[p.kind],...(p.tools||[])].join(" ").toLowerCase().includes(query);
      });
      if (!items.length) continue;
      count+=items.length;
      topics++;
      cards.push(`<section class="practice-topic">
        <header><i>${icon(practiceIcons[lesson.id]||"code")}</i><div><p class="eyebrow">Lesson ${number}</p><h3>${esc(lesson.title)}</h3></div></header>
        ${items.map(p=>`<a class="practice-row" href="#practice/${p.id}">
          <span><small>${practiceKinds[p.kind]}</small>${esc(p.title)}</span>
          ${solvedQuestion(p)?`<i class="practice-check">${icon("check")}<span class="sr-only">Solved</span></i>`:icon("right")}
        </a>`).join("")}
      </section>`);
    }
    if (!cards.length) return "";
    const all=practiceProblems.filter(p=>chapterIndex(lessons.findIndex(l=>l.id===p.lesson))===ci);
    return `<section class="practice-group"><header><h2>${ci+1}. ${esc(chapter.title)}</h2>
      <span>${all.filter(solvedQuestion).length} of ${all.length} solved</span></header>
      <div class="practice-cards">${cards.join("")}</div></section>`;
  });
  $("practice-topics").innerHTML=groups.join("") || '<p>No questions found. Try another word or choose All chapters.</p>';
  $("practice-matches").textContent=count+" question"+(count===1?"":"s")+" · "+topics+" lesson"+(topics===1?"":"s");
  const solved=practiceProblems.filter(solvedQuestion).length;
  $("practice-count").textContent=solved+" of "+practiceProblems.length+" solved";
  $("practice-meter").innerHTML=`<i class="done" style="width:${solved*100/practiceProblems.length}%"></i>`;
}
function openPractice(id) {
  const problem=practiceProblems.find(p=>p.id===id);
  $("practice-library").hidden=Boolean(problem);
  $("practice-question").hidden=!problem;
  window.scrollTo(0,0);
  if (!problem) {
    document.title="Practice · Python Learner";
    const filter=$("practice-chapter");
    if (filter.options.length===1) {
      chapters.forEach((chapter,index)=>filter.add(new Option((index+1)+". "+chapter.title,index+1)));
      filter.onchange=showPracticeLibrary;
      $("practice-search").oninput=showPracticeLibrary;
    }
    showPracticeLibrary();
    $(focusPracticeSearch?"practice-search":"practice-title").focus({preventScroll:true});
    focusPracticeSearch=false;
    return;
  }
  document.title=problem.title+" · Practice · Python Learner";
  const index=practiceProblems.indexOf(problem);
  const lesson=lessons.findIndex(l=>l.id===problem.lesson);
  const previous=practiceProblems[index-1], next=practiceProblems[index+1];
  const level=lessonNumber(lesson)+" "+lessons[lesson].title;
  $("practice-question").innerHTML=`
    <nav class="practice-nav" aria-label="Practice questions">
      <a href="#practice">${icon("list")}All questions</a>
      <span>${esc(level)} · ${problem.kind==="fix"?"1":"2"} of 2</span>
      ${previous?`<a href="#practice/${previous.id}">${icon("left")}Previous</a>`:""}
      ${next?`<a href="#practice/${next.id}">Next${icon("right")}</a>`:""}
    </nav>
    <div class="practice-columns">
      <section class="practice-prompt">
        <p class="eyebrow">${practiceKinds[problem.kind]}</p>
        <h1 id="question-title" tabindex="-1">${esc(problem.title)}</h1>
        <p id="question-task">${esc(problem.task)}</p>
        ${practiceOrderFields(problem)}
        ${problem.lesson==="files"?'<p class="practice-note">The file lives in this run only. It disappears when you run the code again.</p>':""}
        <a class="practice-related" href="#${problem.lesson}">${icon("book")}Review ${esc(level)}</a>
        <details><summary>Hint</summary><p>${esc(problem.hint)}</p></details>
        <details><summary>Show solution</summary><pre>${problem.solution.split("\n").map(highlight).join("\n")}</pre></details>
      </section>
      <section class="practice-work" aria-label="Python editor and results">
        <div class="practice-bar">
          <label for="practice-editor">${icon("code")}Your Python code</label>
          <div class="practice-edit-tools">
          ${chapterIndex(lesson)>0?'<button id="practice-indent" title="Add four spaces to this line">Indent</button><button id="practice-outdent" title="Remove up to four spaces">Outdent</button>':""}
          <button id="practice-reset">${icon("replay")}${problem.starter?"Reset code":"Clear code"}</button></div>
        </div>
        <div class="practice-pad${problem.solution.split("\n").length>7?" long-code":""}">
          <pre id="practice-lines" aria-hidden="true"></pre>
          <textarea id="practice-editor" wrap="off" rows="7" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off"
            aria-describedby="question-task" placeholder="Type your Python code here"></textarea>
        </div>
        <div class="practice-actions">
          <button id="practice-run" aria-keyshortcuts="Control+Enter Meta+Enter">${icon("play")}Run my code</button>
          <button id="practice-stop" hidden>Stop</button><small>Ctrl / ⌘ + Enter</small>
        </div>
        <div class="practice-results">
          <div><h2>Expected output</h2><pre id="practice-expected"></pre></div>
          <div><h2>Your output</h2><pre id="practice-output" aria-live="polite"></pre></div>
        </div>
        <div class="practice-response">
          <p id="practice-feedback" role="status"></p>
          <button id="practice-error" hidden></button>
          <a id="practice-continue" hidden href="${next?"#practice/"+next.id:"#practice"}">${next?"Next question":"All questions"}${icon("right")}</a>
        </div>
      </section>
    </div>`;
  setupPracticeEditor(problem);
  $("question-title").focus({preventScroll:true});
}

// Compare what Python printed. For reassignment tasks, also check the values
// in memory so printing two fixed messages alone cannot solve the question.
const practiceRequirements={
  multiply:"multiply with *", subtract:"subtract with -", title:"use title() to save the capital letters",
  format:"make an f-string", list:"make a list", index:"use square brackets to read or update an item",
  append:"add the new item with append()",len:"count with len()",tuple:"make a tuple",unpack:"give both items names in one assignment",
  dict:"make a dictionary",get:"use get() for the missing key","add-value":"add to the existing count",
  set:"make a set",union:"combine the sets with union()",int:"convert the reply using int()",input:"read the replies with input()",
  compare:"use a comparison to decide the answer",if:"make the choice with if",for:"use a for loop",while:"use a while loop",
  range:"make the numbers with range()",continue:"skip an item with continue",break:"end the loop with break",
  slice:"take a slice with square brackets and a colon",def:"define a function with def",return:"send the result back with return",
  default:"give the function a default value",import:"import the module",ceil:"round up with ceil()",
  write_text:"save the note with write_text()",read_text:"read the note with read_text()",try:"try the conversion in a try block",
  except:"handle the error with except",class:"make a class",__init__:"set up the object with __init__",
  method:"give the class a method",inheritance:"give the new class a parent class",super:"use super() to reuse the parent method",
  abstractmethod:"mark the required method with @abstractmethod",Protocol:"use Protocol to describe the interface",
  comprehension:"build the list with a list comprehension",yield:"give one value at a time with yield",next:"request the next value with next()",
  decorator:"apply a decorator using @",async:"create an async function",await:"use await inside the function"
};
function practiceReplies() {
  return [$("practice-drink").value.trim(),$("practice-cups").value.trim()];
}
function expectedPracticeLines(problem) {
  return problem.order ? inputTicketLines(practiceReplies(),problem.order.price) : problem.expected;
}
function practiceOrderFields(problem) {
  if (!problem.order) return "";
  return `<fieldset class="practice-replies"><legend>Customer replies</legend>
    ${["Drink name","Number of cups"].map((label,i)=>`<label>${label}
      <input id="practice-${i===0?"drink":"cups"}" value="${esc(practiceValue("order/"+problem.id+"/"+i)??problem.order.sample[i])}"
      maxlength="${i===0?40:5}" ${i===1?'inputmode="numeric"':""} autocomplete="off"></label>`).join("")}
    </fieldset>`;
}
function practiceErrorHelp(error,problem) {
  if (error.name==="IndexError") return "This position is outside the list or tuple. Count from 0. For two items, use 0 or 1.";
  if (error.name==="KeyError") return "That key is missing from the dictionary. Check its spelling or use get() to give a backup answer.";
  if (error.name==="AttributeError") return "Check the name after the dot. Does this object have that detail or method?";
  if (error.name==="StopIteration") return "There are no more values to give. Check how many times you called next().";
  if (error.name==="FileNotFoundError") return "Save the file before reading it. Check the file name. Each run starts with fresh files.";
  if (error.name==="ValueError" && error.message.includes("invalid literal for int") && !problem.order) {
    return "int() needs digits like 3. Use except ValueError to handle a word such as three.";
  }
  if (error.name==="TypeError" && error.message.includes("abstract")) return "This class still has a missing method. Make an object from the class that supplies the method.";
  return errorHelp(error,problem.order);
}
function practiceHint(problem,result,expected=problem.expected) {
  const lines=result.output;
  if (!lines.length) return "Your code ran without printing. Try using print().";
  if (!expected.length) return "Enter a drink name and a positive whole number of cups, then run again.";
  if (problem.order && result.inputs.length!==2) return "Use input() once for the drink and once for the number of cups.";
  const wrong=expected.findIndex((text,i)=>text!==lines[i]);
  if (wrong>=0) {
    if (wrong>=lines.length) return `Output line ${wrong+1} is missing. Check your print lines.`;
    if (problem.id==="change-snack" && lines[0]==="Idli") return "The slip still says Idli. Check how you give snack its new value on line 2.";
    if (problem.id==="ticket-price" && lines[1]==="Rs price") return "The ticket shows the word price. Use the amount stored in the variable.";
    if (problem.id==="three-chais" && lines[0]==="18") return "18 is what you get by adding 15 and 3. Each of the three cups costs Rs 15. Which sign multiplies the two numbers?";
    if (problem.id==="lassi-count" && lines[1]?.length>25) return "The cup count is still text, so multiplying repeats it. Use int() when reading the count.";
    if (/^-?\d+(\.\d+)?$/.test(expected[wrong])) return `Check the number on output line ${wrong+1}. You need ${expected[wrong]}. Review the calculation or count before you print it.`;
    if (/^(True|False)$/.test(expected[wrong])) return "Check the comparison sign. What should happen if both numbers are equal?";
    if (lines.includes(expected[wrong])) return "The right text is on a different line. Check the order of your print calls.";
    return `Check output line ${wrong+1}. Compare the spelling, capital letters and spaces with the expected output.`;
  }
  if (lines.length>expected.length) return "There is an extra line in your output. Check how many times you print.";
  const missing=problem.tools?.find(tool=>!result.tools.includes(tool));
  if (missing) return "The output matches. Now "+practiceRequirements[missing]+".";
  if (problem.minCalls && !Object.values(result.calls).some(n=>n>=problem.minCalls)) {
    return "The output matches. Call the same function twice so you can reuse it.";
  }
  if (problem.reassign) {
    const {name,from,to}=problem.reassign;
    const values=result.trace.map(frame=>frame.memory[name]?.text);
    if (!values.includes(from) || values.at(-1)!==to) {
      return `The output matches. Now store “${from}” in ${name} and change the same variable to “${to}”.`;
    }
  }
  if (problem.id==="snack-ticket") {
    const values=Object.values(result.trace.at(-1)?.memory || {});
    if (!values.some(v=>v.text==="Samosa") || !["24","20"].every(n=>values.some(v=>v.value===n))) {
      return "The output matches. Store the token, snack and price in three variables before printing your ticket.";
    }
  }
  return "";
}
function setupPracticeEditor(problem) {
  const editor=$("practice-editor"), gutter=$("practice-lines");
  const feedback=$("practice-feedback"), output=$("practice-output"), goToError=$("practice-error");
  const key="draft/"+problem.id;
  editor.value=practiceValue(key) ?? problem.starter;
  function syncLines() {
    gutter.textContent=editor.value.split("\n").map((_,i)=>i+1).join("\n");
    gutter.scrollTop=editor.scrollTop;
    $("practice-reset").disabled=editor.value===problem.starter;
  }
  function status(message,state="idle") {
    $("practice-run").disabled=Boolean(worker);
    $("practice-stop").hidden=!worker;
    $("practice-continue").hidden=state!=="solved";
    goToError.hidden=true;
    feedback.dataset.state=state;
    feedback.textContent=message;
  }
  function ready() {
    syncLines();
    output.textContent="";
    $("practice-expected").textContent=expectedPracticeLines(problem).join("\n") || "Enter a drink and a valid cup count.";
    status(solvedQuestion(problem)?"Solved before. You can try another answer.":"Run your code to check your answer.");
  }
  function resultReady(result) {
    output.textContent=result.output.join("\n") || "No output";
    if (result.error) {
      const {name,line,message}=result.error;
      status(`${name}${line?" on line "+line:""}: ${message}\n${practiceErrorHelp(result.error,problem)}`,"error");
      if (line) {
        goToError.hidden=false;
        goToError.textContent="Go to line "+line;
        goToError.onclick=()=>{
          const lines=editor.value.split("\n");
          const start=lines.slice(0,line-1).join("\n").length+(line>1?1:0);
          editor.focus();
          editor.setSelectionRange(start,start+(lines[line-1]?.length || 0));
          editor.scrollTop=Math.max(0,line-3)*parseFloat(getComputedStyle(editor).lineHeight);
        };
      }
    } else {
      const hint=practiceHint(problem,result,expectedPracticeLines(problem));
      if (!hint) savePractice("solved/"+problem.id,"yes");
      status(hint || "Solved! Your output matches.",hint?"retry":"solved");
    }
    if (result.marginAdjusted) feedback.textContent+="\nExtra spaces at the start of simple lines were ignored.";
    if (feedback.getBoundingClientRect().bottom>window.innerHeight) feedback.parentElement.scrollIntoView({block:"nearest"});
  }
  function run() {
    if (worker) return;
    const source=editor.value;
    output.textContent="";
    if (!source.trim()) {status("Type a line of Python first.");editor.focus();return;}
    runPython({source,practice:true,replies:problem.order?practiceReplies():[]},message=>status(message),resultReady);
  }
  editor.oninput=()=>{cancelRun();savePractice(key,editor.value);ready()};
  if (problem.order) {
    ["practice-drink","practice-cups"].forEach((id,i)=>{
      $(id).oninput=()=>{
        cancelRun();
        savePractice("order/"+problem.id+"/"+i,$(id).value);
        ready();
      };
    });
  }
  function changeIndent(add) {
    const pos=editor.selectionStart;
    const start=editor.value.slice(0,pos).lastIndexOf("\n")+1;
    const spaces=add?0:editor.value.slice(start).match(/^ {0,4}/)[0].length;
    editor.setRangeText(add?"    ":"",start,start+spaces);
    editor.focus();
    const cursor=Math.max(start,pos+(add?4:-spaces));
    editor.setSelectionRange(cursor,cursor);
    editor.oninput();
  }
  if ($("practice-indent")) {
    $("practice-indent").onclick=()=>changeIndent(true);
    $("practice-outdent").onclick=()=>changeIndent(false);
  }
  editor.onscroll=()=>{gutter.scrollTop=editor.scrollTop};
  editor.onkeydown=e=>{
    if ((e.ctrlKey || e.metaKey) && e.key==="Enter") {e.preventDefault();if(!e.repeat)run();}
  };
  $("practice-run").onclick=run;
  $("practice-stop").onclick=()=>{cancelRun();status("Stopped. You can edit your code and try again.")};
  $("practice-reset").onclick=()=>{
    if (!confirm(problem.starter?"Replace your edits with the original code?":"Clear your code for this question?"))return;
    editor.value=problem.starter;
    editor.oninput();
    editor.focus();
  };
  ready();
}
