function collectionStep(title, detail, code, events) {
  const moments = events.map(([line, memory, output, row]) => ({line, memory, output, row}));
  return {title, detail, code:code.split("\n"), moments};
}

function collectionLesson(id, title, description, source, rows, app, frames) {
  return {id, title, description, source, rows, app, frames, examples:true,
    code:frames.flatMap(frame => frame.code)};
}

const idliChaiPair = Object.freeze({
  $type:"tuple", value:"('Idli', 'Chai')", items:Object.freeze(["Idli", "Chai"])
});
const singleVada = Object.freeze({
  $type:"tuple", value:"('Vada',)", items:Object.freeze(["Vada"])
});
const idliLimePair = Object.freeze({
  $type:"tuple", value:"('Idli', 'Lime soda')", items:Object.freeze(["Idli", "Lime soda"])
});

const tupleCombos = collectionLesson(
  "tuples", "Tuples",
  "A tuple keeps values together in a fixed order. Each item has a position. Changing which items the tuple holds means making a new tuple.",
  "Breakfast slips",
  [["Breakfast combo", "Idli with chai"], ["Drink counter", "Second item in the combo"],
    ["Kitchen and tea counter", "Send each item to its counter"], ["Takeaway", "One vada"],
    ["Changed drink", "Lime soda with the idli"]],
  "Combo board",
  [
    collectionStep("Keep a snack and drink together",
      "The morning offer pairs idli with chai. The comma joins the two values into a tuple. The name combo now refers to the whole pair, and len counts its two items.",
      'combo = ("Idli", "Chai")\nitems = len(combo)\nprint(combo)\nprint(f"{items} items")',
      [
        [1, {combo:idliChaiPair}, [], 0],
        [2, {combo:idliChaiPair, items:2}, [], 0],
        [3, {combo:idliChaiPair, items:2}, ["('Idli', 'Chai')"], 0],
        [4, {combo:idliChaiPair, items:2}, ["('Idli', 'Chai')", "2 items"], 0]
      ]),
    collectionStep("Read an item by position",
      "The person making tea needs the drink from the breakfast pair. Python counts positions from zero. The snack is at position 0 and combo[1] gives the drink at position 1.",
      'combo = ("Idli", "Chai")\ndrink = combo[1]\nprint(f"Prepare {drink}")',
      [
        [1, {combo:idliChaiPair}, [], 0],
        [2, {combo:idliChaiPair, drink:"Chai"}, [], 1],
        [3, {combo:idliChaiPair, drink:"Chai"}, ["Prepare Chai"], 1]
      ]),
    collectionStep("Give both items names",
      "Unpacking gives each item a name in one line. In snack, drink = combo, snack gets the first value and drink gets the second. Each counter receives its own message.",
      'combo = ("Idli", "Chai")\nsnack, drink = combo\nprint(f"Kitchen: {snack}")\nprint(f"Tea counter: {drink}")',
      [
        [1, {combo:idliChaiPair}, [], 0],
        [2, {combo:idliChaiPair, snack:"Idli", drink:"Chai"}, [], 2],
        [3, {combo:idliChaiPair, snack:"Idli", drink:"Chai"}, ["Kitchen: Idli"], 2],
        [4, {combo:idliChaiPair, snack:"Idli", drink:"Chai"}, ["Kitchen: Idli", "Tea counter: Chai"], 2]
      ]),
    collectionStep("Pack a single item",
      "A takeaway order can contain just one vada. The comma after the quoted word creates a one-item tuple. Leaving out that comma gives the plain text Vada, whose length is four letters.",
      'pack = ("Vada",)\nitems = len(pack)\nprint(pack[0])\nprint(f"Items: {items}")',
      [
        [1, {pack:singleVada}, [], 3],
        [2, {pack:singleVada, items:1}, [], 3],
        [3, {pack:singleVada, items:1}, ["Vada"], 3],
        [4, {pack:singleVada, items:1}, ["Vada", "Items: 1"], 3]
      ]),
    collectionStep("Make a changed order",
      "The customer changes the drink to lime soda. Assigning to booked[1] would raise TypeError because tuple items cannot be replaced in place. A new pair can reuse the idli, and the original booking still shows chai.",
      'booked = ("Idli", "Chai")\nupdated = (booked[0], "Lime soda")\nprint(f"Booked drink: {booked[1]}")\nprint(f"Serve: {updated[0]} with {updated[1]}")',
      [
        [1, {booked:idliChaiPair}, [], 0],
        [2, {booked:idliChaiPair, updated:idliLimePair}, [], 4],
        [3, {booked:idliChaiPair, updated:idliLimePair}, ["Booked drink: Chai"], 0],
        [4, {booked:idliChaiPair, updated:idliLimePair}, ["Booked drink: Chai", "Serve: Idli with Lime soda"], 4]
      ])
  ]
);
