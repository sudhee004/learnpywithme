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
function showPracticeLibrary() {
  const query=$("practice-search").value.trim().toLowerCase();
  let count=0;
  const topics=[];
  for (const [index,lesson] of lessons.entries()) {
    const number=lessonNumber(index);
    const items=practiceProblems.filter(p=>p.lesson===lesson.id &&
      [number,lesson.title,p.title,p.task,practiceKinds[p.kind]].join(" ").toLowerCase().includes(query));
    if (!items.length) continue;
    count+=items.length;
    const symbol=({"hello-python":"cup","first-ticket":"file","variables":"replay"})[lesson.id] || "code";
    topics.push(`<section class="practice-topic">
      <header><i>${icon(symbol)}</i><div><p class="eyebrow">Lesson ${number}</p><h2>${esc(lesson.title)}</h2></div></header>
      ${items.map(p=>`<a class="practice-row" href="#practice/${p.id}">
        <span><small>${practiceKinds[p.kind]}</small>${esc(p.title)}</span>
        ${solvedQuestion(p)?`<i class="practice-check">${icon("check")}<span class="sr-only">Solved</span></i>`:icon("right")}
      </a>`).join("")}
    </section>`);
  }
  $("practice-topics").innerHTML=topics.join("") || '<p>No questions found. Try “chai” or a lesson number.</p>';
  $("practice-matches").textContent=count+" question"+(count===1?"":"s")+(query?" found":" · "+topics.length+" lessons");
  const solved=practiceProblems.filter(solvedQuestion).length;
  $("practice-count").textContent=solved+" of "+practiceProblems.length+" solved";
  $("practice-meter").innerHTML=practiceProblems.map((_,i)=>`<i class="${i<solved?"done":""}"></i>`).join("");
}
function openPractice(id) {
  const problem=practiceProblems.find(p=>p.id===id);
  $("practice-library").hidden=Boolean(problem);
  $("practice-question").hidden=!problem;
  window.scrollTo(0,0);
  if (!problem) {
    document.title="Practice · Python Learner";
    $("practice-search").oninput=showPracticeLibrary;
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
      <span>Question ${index+1} of ${practiceProblems.length}</span>
      ${previous?`<a href="#practice/${previous.id}">${icon("left")}Previous</a>`:""}
      ${next?`<a href="#practice/${next.id}">Next${icon("right")}</a>`:""}
    </nav>
    <div class="practice-columns">
      <section class="practice-prompt">
        <p class="eyebrow">${practiceKinds[problem.kind]}</p>
        <h1 id="question-title" tabindex="-1">${esc(problem.title)}</h1>
        <p id="question-task">${esc(problem.task)}</p>
        <a class="practice-related" href="#${problem.lesson}">${icon("book")}Review ${esc(level)}</a>
        <details><summary>Hint</summary><p>${esc(problem.hint)}</p></details>
        <details><summary>Show solution</summary><pre>${problem.solution.split("\n").map(highlight).join("\n")}</pre></details>
      </section>
      <section class="practice-work" aria-label="Python editor and results">
        <div class="practice-bar">
          <label for="practice-editor">${icon("code")}Your Python code</label>
          <button id="practice-reset">${icon("replay")}${problem.starter?"Reset code":"Clear code"}</button>
        </div>
        <div class="practice-pad">
          <pre id="practice-lines" aria-hidden="true"></pre>
          <textarea id="practice-editor" wrap="off" rows="7" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off"
            aria-describedby="question-task" placeholder="Type your Python code here"></textarea>
        </div>
        <div class="practice-actions">
          <button id="practice-run" aria-keyshortcuts="Control+Enter Meta+Enter">${icon("play")}Run my code</button>
          <button id="practice-stop" hidden>Stop</button><small>Ctrl / ⌘ + Enter</small>
        </div>
        <div class="practice-results">
          <div><h2>Expected output</h2><pre>${esc(problem.expected.join("\n"))}</pre></div>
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
function practiceHint(problem,result) {
  const lines=result.output;
  if (!lines.length) return "Your code ran without printing. Try using print().";
  const wrong=problem.expected.findIndex((text,i)=>text!==lines[i]);
  if (wrong>=0) {
    if (wrong>=lines.length) return `Output line ${wrong+1} is missing. Check your print lines.`;
    if (problem.id==="change-snack" && lines[0]==="Idli") return "The slip still says Idli. Check how you give snack its new value on line 2.";
    if (problem.id==="ticket-price" && lines[1]==="Rs price") return "The ticket shows the word price. Use the amount stored in the variable.";
    return `Check output line ${wrong+1}. Compare the spelling, capital letters and spaces with the expected output.`;
  }
  if (lines.length>problem.expected.length) return "There is an extra line in your output. Check how many times you print.";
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
    status(solvedQuestion(problem)?"Solved before. You can try another answer.":"Run your code to check your answer.");
  }
  function resultReady(result) {
    output.textContent=result.output.join("\n") || "No output";
    if (result.error) {
      const {name,line,message}=result.error;
      status(`${name}${line?" on line "+line:""}: ${message}\n${errorHelp(result.error)}`,"error");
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
      const hint=practiceHint(problem,result);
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
    runPython({source},message=>status(message),resultReady);
  }
  editor.oninput=()=>{cancelRun();savePractice(key,editor.value);ready()};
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
