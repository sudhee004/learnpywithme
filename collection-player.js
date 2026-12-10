"use strict";

let collectionMomentIndex = 0;

function collectionAppRows(item, memory) {
  if (item.id === "lists" && Array.isArray(memory.queue)) {
    const orders = memory.queue.map((drink, i) => row("Order " + (i + 1), drink));
    return orders.length ? orders.join("") : row("Orders waiting", "0");
  }
  if (item.id === "dictionaries" && memory.stock) {
    const cartons = Object.entries(memory.stock).map(([milk, count]) => {
      const label = milk.charAt(0).toUpperCase() + milk.slice(1) + " milk";
      return row(label, count + (count === 1 ? " carton" : " cartons"));
    });
    return cartons.length ? cartons.join("") : row("Milk types", "0");
  }

  const labels = {
    combo:"Breakfast combo", pack:"Snack pack", snack:"Snack", drink:"Drink", price:"Price",
    booked:"Original order", updated:"Revised order", items:"Items in the order",
    visits:"Visits", guests:"Guest cards", morning:"Morning cards", evening:"Evening cards", today:"Today’s cards"
  };
  return Object.entries(memory).map(([key, value]) => {
    let display = friendly(value);
    if (Array.isArray(value?.items)) display = value.items.length ? value.items.join(" · ") : "None";
    if (value?.$type === "set") return row(labels[key] + " (" + value.items.length + ")", display);
    if (key === "price" && typeof value === "number") display = "Rs " + value;
    return row(labels[key] || key, display);
  }).join("");
}

function renderCollection(item, stepFrame, previousMoment) {
  const moments = stepFrame.moments;
  collectionMomentIndex = Math.max(0, Math.min(collectionMomentIndex, moments.length - 1));
  const moment = moments[collectionMomentIndex];
  const output = moment.output;

  sourceScene(item, moment);
  memoryScene(moment, previousMoment?.memory ? previousMoment : undefined);
  $("collection-code").innerHTML = codeLines(stepFrame.code.join("\n"), moment.line);
  $("collection-code").querySelector(".current")?.setAttribute("aria-current", "step");
  $("collection-position").textContent = "Moment " + (collectionMomentIndex + 1) + " of " + moments.length + " · line " + moment.line;
  $("collection-back").disabled = collectionMomentIndex === 0;
  $("collection-next").disabled = collectionMomentIndex === moments.length - 1;

  const liveState = collectionAppRows(item, moment.memory);
  const printed = output.length
    ? '<div class="menu-board"><div class="board-top">Printed at the counter</div>' +
      output.map(message => '<p class="message">' + esc(message) + '</p>').join("") + '</div>'
    : "";
  $("app-body").innerHTML = '<div class="app-body-inner changed"><div class="app-status">' +
    icon("signal") + 'From Python state</div>' + liveState + printed + '</div>';
  $("output").textContent = output.length ? output.join("\n") : "No text printed yet";
  $("output").classList.toggle("empty", output.length === 0);
  $("scene-context").innerHTML = icon("signal") + "Line " + moment.line + " · " + output.length +
    (output.length === 1 ? " printed line" : " printed lines");
}

function changeCollectionMoment(delta) {
  const item = current(), frame = item.frames[step];
  if (!frame.moments) return;
  const next = collectionMomentIndex + delta;
  if (next < 0 || next >= frame.moments.length) return;
  const previous = frame.moments[collectionMomentIndex];
  if (playbackState === "playing") setPlayback("paused");
  collectionMomentIndex = next;
  renderCollection(item, frame, previous);
  $("announce").textContent = frame.title + ". " + $("collection-position").textContent + ". " + $("output").textContent;
}

function initCollectionPlayer() {
  $("collection-back").onclick = () => changeCollectionMoment(-1);
  $("collection-next").onclick = () => changeCollectionMoment(1);
}
