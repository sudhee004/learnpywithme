"use strict";

let deskView = "write";
let deskVariant = 0;
let momentIndex = 0;
let deskKey = "";
let worker = null;
let workerTimeout;
let runningMessage = "";
const deskResults = new Map();

function exercise() {
  const main = current().frames[step];
  return deskVariant && main.alternative ? main.alternative : main;
}
function exerciseKey() {
  return current().id + "/" + step + "/" + deskVariant;
}
function cancelRun() {
  if (worker) worker.terminate();
  worker = null;
  clearTimeout(workerTimeout);
  runningMessage = "";
}
function enterDeskPart() {
  cancelRun();
  deskVariant = 0;
  momentIndex = 0;
  deskKey = "";
}
function exampleMoments(p) {
  const fn = p.example.functionName;
  return p.example.events.map(([line, count, values]) => ({
    line, output:p.expected.slice(0, count),
    memory:values ?? (fn ? {[fn]:{$type:"function",value:fn+"()"}} : {})
  }));
}
function resultMoments(result) {
  if (!result) return [];
  if (result.error || !result.trace.length) {
    return [...result.trace, {line:result.error?.line || 1, output:result.output, memory:result.trace.at(-1)?.memory || {}}];
  }
  return result.trace;
}
function activeMoments() {
  return deskView === "example" ? exampleMoments(exercise()) : resultMoments(deskResults.get(exerciseKey()));
}
function codeLines(code, active) {
  return code.split("\n").map((line, i) => '<div class="code-line '+(active === i+1 ? 'current' : '')+'"><em>'+ (i+1) +'</em><code>'+highlight(line)+'</code></div>').join("");
}
function errorHelp(error, orderInput = false) {
  if (orderInput && error.name === "EOFError") return "Each input() reads one reply. Check how many times your code asks for an answer.";
  if (orderInput && error.name === "ValueError" && error.message.includes("invalid literal for int")) return "Check Number of cups. Type a whole number such as 2 and run the code again.";
  if (error.name === "TabError") return "This block mixes tabs and spaces. Use spaces at the start of each line and line up instructions in the same block.";
  if (error.name === "IndentationError") {
    if (error.message.includes("unexpected indent")) return "This line starts too far to the right. Move it left to line up with the other instructions at this level.";
    if (error.message.includes("expected an indented block")) return "The line ending in a colon needs a body. Start the first instruction inside it four spaces further to the right.";
    return "Line up this instruction with the start of a line in the block it belongs to. Check for a mix of tabs and spaces.";
  }
  if (error.name === "SyntaxError" && /U\+00A0|U\+202F/.test(error.message)) return "There is a special space on this line. Delete it and type an ordinary space with the space bar.";
  if (error.name === "SyntaxError" && /U\+201[89CD]/i.test(error.message)) return "Use straight quotation marks around the words. Your keyboard has entered a curved quotation mark.";
  if (error.name === "SyntaxError" && /string/.test(error.message)) return "Check the quotation marks. The words need an opening quote and a matching closing quote.";
  if (error.name === "SyntaxError") return "Check the brackets, quotation marks and colon on this line and the line just before it.";
  if (error.name === "NameError") return "Check the spelling. Python must know a name before you use it.";
  if (error.name === "TypeError") return "Look at the value on this line. Check what the instruction expects.";
  return "Read the message, change the line in your code and run it again.";
}
function customerReplies(p) {
  if (!p.orderInput) return null;
  const replies = [$("reply-drink").value];
  if (p.orderInput.sample.length === 2) replies.push($("reply-cups").value);
  return replies;
}
function wantedTicket(p) {
  return p.orderInput ? inputTicketLines(customerReplies(p),p.orderInput.price) : p.expected;
}
function matchesOrder(result,p) {
  const wanted = wantedTicket(p);
  return wanted.length > 0 && JSON.stringify(result.output)===JSON.stringify(wanted);
}
function methodHint(result,p) {
  if (p.queueTools) {
    const missing = p.queueTools.find(tool => !result.queueTools?.includes(tool));
    if (missing === "range") return "The board matches. Now let a for loop get the token numbers from range().";
    if (missing === "continue") return "The board matches. Use continue on the cancelled order so Python moves to the next token.";
    if (missing === "break") return "The board matches. Use break when the counter closes so Python leaves the loop.";
  }
  if (p.orderInput && result.inputs.length !== p.orderInput.sample.length) {
    return "Use one input() for each customer reply so the same code works for the next order.";
  }
  if (p.example.functionName && !Object.values(result.calls).some(count=>count>=2)) {
    return "The board looks right. Now put the print line inside a function and call the same function twice.";
  }
  if (current().id === "variables") {
    const events = p.example.events;
    const original = events[0][2].drink, wanted = events.at(-1)[2].drink;
    const drinks = result.trace.map(moment => moment.memory.drink?.text);
    if (!drinks.includes(original) || drinks.at(-1) !== wanted) {
      return original === wanted
        ? "Your printed slip matches. Store the drink in a variable called drink and print that name."
        : "Your printed slip matches. Use the same variable, drink, for the first choice and the revised choice.";
    }
  }
  return "";
}
function feedback(result, p) {
  if (!result) return "";
  if (result.error) {
    const e = result.error;
    return e.name + (e.line ? " on line "+e.line : "") + ": " + e.message + "\n" + errorHelp(e,p.orderInput);
  }
  if (!result.output.length) return p.example.functionName ? "Your code ran without printing. Did you call the function with ()?" : "Your code ran without printing. Try a print() line.";
  if (p.orderInput && !wantedTicket(p).length) return "The program ran. For this order, enter a drink name and a positive whole number of cups using digits.";
  if (!matchesOrder(result,p)) return "Your code ran. Compare your printed output with the order slip. Check the words, their order and the number of lines.";
  return methodHint(result,p) || "That matches the order slip. You can change your code and run it again.";
}
function renderDesk() {
  const p = exercise(), key = exerciseKey(), demo = deskView === "example";
  const isChaiOrder = current().id === "variables";
  const isTicket = isChaiOrder || current().id === "first-ticket" || Boolean(p.orderInput);
  const result = deskResults.get(key);
  const moments = activeMoments();
  if (deskKey !== key) {
    $("editor").value = read("draft/"+key) ?? p.starter;
    if (p.orderInput) {
      $("reply-drink").value = read("reply/drink/"+key) ?? p.orderInput.firstReplies[0];
      $("reply-cups").value = read("reply/cups/"+key) ?? p.orderInput.firstReplies[1] ?? "";
      $("reply-cups-label").hidden = p.orderInput.sample.length === 1;
    }
    deskKey = key;
    $("coding-hint").hidden = true;
    $("show-hint").setAttribute("aria-expanded","false");
    if (!demo && result) momentIndex = moments.length-1;
  }
  momentIndex = Math.min(Math.max(momentIndex,0),Math.max(moments.length-1,0));
  const moment = moments[momentIndex];
  const printed = moment?.output || [];
  const finished = !demo && result && momentIndex===moments.length-1;
  const error = finished && result.error;
  $("write-view").setAttribute("aria-pressed",String(!demo));
  $("example-view").setAttribute("aria-pressed",String(demo));
  $("write-area").hidden=demo;
  $("customer-replies").hidden=!p.orderInput;
  $("demo-code").hidden=!demo;
  $("fault-label").hidden=demo || !current().frames[step].alternative;
  $("fault").selectedIndex=deskVariant;
  const solved=current().frames.filter((_,i)=>read("solved/"+current().id+"/"+i)==="yes").length;
  $("part-count").textContent="Part "+(step+1)+" of "+current().frames.length+" · "+solved+" solved";
  $("task-title").textContent=p.title;
  $("task-copy").textContent=demo ? p.detail : p.task;
  $("coding-hint").textContent=p.hint;
  $("editor").placeholder = "Type your Python here";
  $("run-code").disabled=Boolean(worker);
  $("stop-code").hidden=!worker;
  const spacingNote=result?.marginAdjusted ? "\nThe editor ignored extra spaces at the start of simple lines for this run." : "";
  $("run-feedback").textContent=demo ? "" : runningMessage || feedback(result,p)+spacingNote;
  $("run-feedback").classList.toggle("has-error",Boolean(!demo && result?.error));
  $("error-line").hidden=demo || !result?.error?.line;
  $("view-board").hidden=demo || !result;
  $("view-board").textContent=isTicket ? "View my ticket ↓" : "View my board ↓";
  $("demo-code").innerHTML=demo ? codeLines(p.example.code,moment?.line) : "";
  $("trace-controls").hidden=moments.length<2;
  $("trace-position").textContent=moment?.afterLimit ? "Final state after the remaining lines ran" : "Moment "+(momentIndex+1)+" of "+moments.length+" · line "+(moment?.line || 1);
  $("typed-line").hidden=demo || !moment;
  $("typed-line").textContent=moment ? "Line "+moment.line+"  "+($("editor").value.split("\n")[moment.line-1]||"") : "";
  $("line-back").disabled=momentIndex===0;
  $("line-next").disabled=momentIndex>=moments.length-1;
  $("source-title").textContent="Order slip";
  const wanted = demo ? p.expected : wantedTicket(p);
  const replyLog = p.orderInput ? (demo ? p.orderInput.sample.map((answer,i)=>({prompt:i===0?"Drink?":"Cups?",answer})) : result?.inputs ?? []) : [];
  const answers = replyLog.map(({prompt,answer})=>'<div class="slip-line">'+esc(prompt)+' <strong>'+esc(answer)+'</strong></div>').join("");
  $("source-data").innerHTML='<p class="counter-note">'+esc(p.counter)+'</p>'+answers+'<small class="slip-label">'+(isTicket?"Wanted on the ticket":"Wanted on the board")+'</small>'+(wanted.length ? wanted.map((v,i)=>'<div class="slip-line"><b>'+number(i+1)+'</b>'+esc(v)+'</div>').join("") : '<p class="counter-note">Waiting for a drink name and a valid cup count.</p>');
  const memory = moment?.memory || {};
  $("state").innerHTML=Object.entries(memory).map(([name,value])=>'<div class="state-record"><div class="state-key"><span>'+esc(name)+'</span><small>'+esc(type(value))+'</small></div><code class="state-value">'+esc(python(value))+'</code></div>').join("")+'<div class="state-record"><div class="state-key">Lines printed</div><code class="state-value">'+printed.length+'</code></div>';
  $("state-foot").textContent=error ? "Stopped on line "+(error.line||"—") : moment ? "Python line "+moment.line : "Ready to run";
  const status=error ? "Run stopped" : demo ? "Worked example" : result ? "Your run" : "Before your run";
  const board=printed.length ? printed : [isChaiOrder && moment ? "Nothing printed yet" : p.before];
  const paper = isTicket ? '<div class="ticket-paper"><div class="ticket-head">Fern Café · Takeaway</div>' : '<div class="menu-board"><div class="board-top">At the counter</div>';
  const drink = demo ? memory.drink : memory.drink?.text ?? memory.drink?.value;
  let selection = isChaiOrder ? row("Current drink", drink ?? "Waiting for order") : "";
  let display = paper+board.map(v=>'<p class="message">'+esc(v)+'</p>').join("")+'</div>';
  if (p.queueTools) {
    const token = demo ? memory.token : memory.token?.value;
    selection = token === undefined ? "" : row("Current token", token);
    display = '<div class="pickup-log" aria-label="Pickup board messages">'+board.map(message=>{
      const symbol = message.startsWith("Cancelled ") ? "minus" : message === "Counter closed" ? "close" : "right";
      return '<p class="message">'+icon(symbol)+'<span>'+esc(message)+'</span></p>';
    }).join("")+'</div>';
  }
  $("app-body").innerHTML='<div class="app-body-inner changed">'+selection+display+'<div class="app-status">'+icon(error?"signal":"cup")+esc(status)+'</div></div>';
  $("output").textContent=[...printed,...(error?[error.name+": "+error.message]:[])].join("\n") || (moment?"No text printed":"Ready for your code");
  $("output").classList.toggle("empty",!printed.length && !error);
  $("scene-context").innerHTML=icon("signal")+esc(moment ? "Line "+moment.line+" · "+printed.length+" printed" : "Counter open · ready for your code");
}
// Learn and Practice share a single cancellable Python run. Each run starts
// with a clean interpreter, and its time limit starts after Python has loaded.
function runPython(request, onStatus, onResult) {
  cancelRun();
  const fail=message=>{cancelRun();onStatus(message)};
  if (location.protocol==="file:") {fail("Open this course on localhost to run Python. The worked examples also open from a file.");return;}
  try {worker=new Worker("counter-worker.mjs?v=practice-all1",{type:"module"})}
  catch {fail("Python could not start in this browser. Try opening the local preview in a recent browser.");return;}
  const thisRun=worker;
  worker.onmessage=({data})=>{
    if(worker!==thisRun)return;
    if(data.kind==="ready"){
      clearTimeout(workerTimeout);
      onStatus("Running your code…");
      workerTimeout=setTimeout(()=>fail("Run stopped after five seconds. Check for a loop that keeps going, then try again."),5000);
    } else if(data.kind==="result"){
      cancelRun();
      onResult(data.result);
    } else fail("Python could not load. Check the local server and run again.");
  };
  worker.onerror=()=>{if(worker===thisRun)fail("Python could not start. Check the local server and run again.")};
  workerTimeout=setTimeout(()=>fail("Python took too long to load. Run again to retry."),45000);
  worker.postMessage(request);
  onStatus("Opening Python…");
}
function runMyCode() {
  cancelRun();
  setPlayback("ready");
  const p=exercise(), key=exerciseKey(), source=$("editor").value;
  deskResults.delete(key);
  if (!source.trim()) { runningMessage="Type your first Python line, then run it.";renderDesk();$("editor").focus();return; }
  runPython({source,replies:customerReplies(p),inspectQueue:Boolean(p.queueTools)}, message=>{
    runningMessage=message;renderDesk();
  }, result=>{
    if(key!==exerciseKey())return;
    deskResults.set(key,result);
    if (!result.error && matchesOrder(result,p) && !methodHint(result,p)) {
      save("solved/"+current().id+"/"+step,"yes");
    }
    momentIndex=resultMoments(result).length-1;
    renderDesk();
  });
}
function pickDeskView(view) {
  cancelRun();setPlayback("ready");deskView=view;
  momentIndex=view==="write" ? Math.max(activeMoments().length-1,0) : 0;
  renderDesk();
}
function initDesk() {
  $("view-board").onclick=()=>{const board=$("app-title");board.tabIndex=-1;board.focus();board.scrollIntoView({block:"center"})};
  $("error-line").onclick=()=>{
    const editor=$("editor"), line=deskResults.get(exerciseKey())?.error?.line;
    if(!line)return;
    const lines=editor.value.split("\n");
    const start=lines.slice(0,line-1).reduce((count,text)=>count+text.length+1,0);
    editor.focus();editor.setSelectionRange(start,start+(lines[line-1]?.length||0));
  };
  $("write-view").onclick=()=>pickDeskView("write");
  $("example-view").onclick=()=>pickDeskView("example");
  $("fault").onchange=()=>{cancelRun();deskVariant=$("fault").selectedIndex;momentIndex=0;renderDesk()};
  $("customer-replies").oninput=e=>{
    const key=exerciseKey();
    const name=e.target.id==="reply-drink"?"drink":"cups";
    save("reply/"+name+"/"+key,e.target.value);
    cancelRun();
    deskResults.delete(key);
    momentIndex=0;
    renderDesk();
  };
  $("editor").oninput=()=>{
    cancelRun();
    const key=exerciseKey();
    save("draft/"+key,$("editor").value);
    const hadResult=deskResults.delete(key);
    momentIndex=0;
    if (hadResult || $("run-feedback").textContent) renderDesk();
  };
  $("run-code").onclick=runMyCode;
  $("stop-code").onclick=()=>{cancelRun();runningMessage="Run stopped. You can edit and try again.";renderDesk()};
  $("show-hint").onclick=()=>{const hint=$("coding-hint");hint.hidden=!hint.hidden;$("show-hint").setAttribute("aria-expanded",String(!hint.hidden))};
  function scrub(delta) { if(playbackState==="playing")setPlayback("paused");momentIndex+=delta;renderDesk() }
  $("line-back").onclick=()=>scrub(-1);
  $("line-next").onclick=()=>scrub(1);
}
