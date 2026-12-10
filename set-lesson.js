// Sets have no positions. Use a consistent display order on the register.
function cardSet(...cards) {
  const items = [...new Set(cards)].sort();
  const value = items.length ? "{" + items.map(card => "'" + card + "'").join(", ") + "}" : "set()";
  return {$type:"set", value, items};
}
const morningGuestCards = cardSet("M12", "R05");
const eveningGuestCards = cardSet("L04", "R05");
const allGuestCards = cardSet("L04", "M12", "R05");
const noCards = cardSet();
const leelaCard = cardSet("L04");
const morningVisits = ["M12", "R05", "M12"];

const guestSets = collectionLesson(
  "sets", "Sets",
  "A set keeps each distinct value once. Its items have no numbered positions. A café can use a set of card numbers to count its different guests.",
  "Guest cards",
  [["Morning visits", "M12 · R05 · M12"], ["Meera returns", "M12"], ["Leela arrives", "L04"], ["Evening visits", "R05 · L04"]],
  "Guest register", [
    collectionStep("One card per guest",
      "Meera visits twice and Ravi visits once. The list records all three visits. Converting it to a set keeps two card numbers. len() counts how many items each collection holds.",
      'visits = ["M12", "R05", "M12"]\nguests = set(visits)\nprint(f"Visits: {len(visits)}")\nprint(f"Guests: {len(guests)}")',
      [
        [1, {visits:morningVisits}, [], 0],
        [2, {visits:morningVisits, guests:morningGuestCards}, [], 0],
        [3, {visits:morningVisits, guests:morningGuestCards}, ["Visits: 3"], 0],
        [4, {visits:morningVisits, guests:morningGuestCards}, ["Visits: 3", "Guests: 2"], 0]
      ]),
    collectionStep("Adding a guest",
      "The add() method puts one card number in the set. Meera’s return leaves the count at two because her card is already there. Leela’s first visit brings it to three.",
      'guests = {"M12", "R05"}\nguests.add("M12")\nprint(f"Guests: {len(guests)}")\nguests.add("L04")\nprint(f"Guests: {len(guests)}")',
      [
        [1, {guests:morningGuestCards}, [], 0],
        [2, {guests:morningGuestCards}, [], 1],
        [3, {guests:morningGuestCards}, ["Guests: 2"], 1],
        [4, {guests:allGuestCards}, ["Guests: 2"], 2],
        [5, {guests:allGuestCards}, ["Guests: 2", "Guests: 3"], 2]
      ]),
    collectionStep("Checking a card",
      "The word in checks whether a value belongs to a set. Ravi’s card is in the evening register, so Python prints True. Meera’s card is missing from that register, so Python prints False.",
      'evening = {"R05", "L04"}\nprint("R05" in evening)\nprint("M12" in evening)',
      [
        [1, {evening:eveningGuestCards}, [], 3],
        [2, {evening:eveningGuestCards}, ["True"], 3],
        [3, {evening:eveningGuestCards}, ["True", "False"], 1]
      ]),
    collectionStep("Opening a fresh register",
      "At the start of a new day, set() makes an empty set for the guest cards. Empty braces, {}, make a dictionary. When Leela signs in, the register holds its first card.",
      'guests = set()\nprint(f"Guests: {len(guests)}")\nguests.add("L04")\nprint(f"Guests: {len(guests)}")',
      [
        [1, {guests:noCards}, [], 2],
        [2, {guests:noCards}, ["Guests: 0"], 2],
        [3, {guests:leelaCard}, ["Guests: 0"], 2],
        [4, {guests:leelaCard}, ["Guests: 0", "Guests: 1"], 2]
      ]),
    collectionStep("Two shifts together",
      "The manager needs a daily guest count. The union() method makes a new set containing the cards from both shifts. Ravi’s card appears in both shifts and counts once in the daily total.",
      'morning = {"M12", "R05"}\nevening = {"R05", "L04"}\ntoday = morning.union(evening)\nprint(f"Guests today: {len(today)}")',
      [
        [1, {morning:morningGuestCards}, [], 0],
        [2, {morning:morningGuestCards, evening:eveningGuestCards}, [], 3],
        [3, {morning:morningGuestCards, evening:eveningGuestCards, today:allGuestCards}, [], 3],
        [4, {morning:morningGuestCards, evening:eveningGuestCards, today:allGuestCards}, ["Guests today: 3"], 3]
      ])
  ]
);
