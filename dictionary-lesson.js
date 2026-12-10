const stockDictionary = collectionLesson(
  "dictionaries", "Dictionaries",
  "A dictionary stores key–value pairs. On a stock card, a milk name is the key and its carton count is the value.",
  "Milk stock card",
  [["Oat milk", "2 cartons at opening"], ["Soy milk", "4 cartons at opening"], ["Oat delivery", "3 more cartons"], ["Coconut delivery", "3 cartons"], ["Customer asks for", "Almond milk"]],
  "Stock board",
  [
    collectionStep("Read a labelled count",
      "Two numbers on a fridge note are easy to mix up. A dictionary gives each count a key. Reading stock[\"oat\"] finds the count for oat milk, wherever that key appears in the dictionary.",
      'stock = {"oat": 2, "soy": 4}\ncartons = stock["oat"]\nprint(f"{cartons} oat cartons")',
      [
        [1, {stock:{oat:2, soy:4}}, [], 0],
        [2, {stock:{oat:2, soy:4}, cartons:2}, [], 0],
        [3, {stock:{oat:2, soy:4}, cartons:2}, ["2 oat cartons"], 0]
      ]),
    collectionStep("Look up another key",
      "The same stock card can answer a second question. A list or tuple uses a numbered position. Here the café looks up soy by name and gets four cartons.",
      'stock = {"oat": 2, "soy": 4}\nmilk = "soy"\ncartons = stock[milk]\nprint(f"{milk}: {cartons} cartons")',
      [
        [1, {stock:{oat:2, soy:4}}, [], 0],
        [2, {stock:{oat:2, soy:4}, milk:"soy"}, [], 1],
        [3, {stock:{oat:2, soy:4}, milk:"soy", cartons:4}, [], 1],
        [4, {stock:{oat:2, soy:4}, milk:"soy", cartons:4}, ["soy: 4 cartons"], 1]
      ]),
    collectionStep("Update one count",
      "The milk van brings three more oat cartons. The += instruction adds three to the value under oat. The oat count goes from two to five, while the soy count stays at four.",
      'stock = {"oat": 2, "soy": 4}\nstock["oat"] += 3\ncartons = stock["oat"]\nprint(f"{cartons} oat cartons")',
      [
        [1, {stock:{oat:2, soy:4}}, [], 0],
        [2, {stock:{oat:5, soy:4}}, [], 2],
        [3, {stock:{oat:5, soy:4}, cartons:5}, [], 2],
        [4, {stock:{oat:5, soy:4}, cartons:5}, ["5 oat cartons"], 2]
      ]),
    collectionStep("Add a new milk type",
      "Coconut milk arrives for the first time. Assigning a value to a new key adds an entry. A set could record the milk names. The dictionary also remembers a count beside each name.",
      'stock = {"oat": 5, "soy": 4}\nstock["coconut"] = 3\ntypes = len(stock)\nprint(f"{types} milk types")',
      [
        [1, {stock:{oat:5, soy:4}}, [], 2],
        [2, {stock:{oat:5, soy:4, coconut:3}}, [], 3],
        [3, {stock:{oat:5, soy:4, coconut:3}, types:3}, [], 3],
        [4, {stock:{oat:5, soy:4, coconut:3}, types:3}, ["3 milk types"], 3]
      ]),
    collectionStep("Handle a missing key",
      "A customer asks about almond milk. Reading a missing key with square brackets raises KeyError. The get method can give a fallback message. The stock card still has the same keys afterwards.",
      'stock = {"oat": 5, "soy": 4, "coconut": 3}\nanswer = stock.get("almond", "Ask the kitchen")\nprint("Almond milk")\nprint(answer)',
      [
        [1, {stock:{oat:5, soy:4, coconut:3}}, [], 3],
        [2, {stock:{oat:5, soy:4, coconut:3}, answer:"Ask the kitchen"}, [], 4],
        [3, {stock:{oat:5, soy:4, coconut:3}, answer:"Ask the kitchen"}, ["Almond milk"], 4],
        [4, {stock:{oat:5, soy:4, coconut:3}, answer:"Ask the kitchen"}, ["Almond milk", "Ask the kitchen"], 4]
      ])
  ]
);
