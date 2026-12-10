const listOrders = collectionLesson(
  "lists", "Lists",
  "A list keeps items in order. You can add or replace items, and the same item can appear more than once.",
  "Counter slips",
  [
    ["Token 11", "Masala chai"],
    ["Token 12", "Filter coffee"],
    ["Token 13", "Masala chai"],
    ["Token 12 amendment", "Lime soda"],
    ["End of shift", "No orders waiting"]
  ],
  "Pickup queue",
  [
    collectionStep("Keep orders together",
      "Meera orders masala chai before Arun orders filter coffee. The square brackets put both drinks in one list called queue. The first drink stays first.",
      'queue = ["Masala chai", "Filter coffee"]\nprint(queue[0])\nprint(queue[1])',
      [
        [1, {queue:["Masala chai", "Filter coffee"]}, [], 0],
        [2, {queue:["Masala chai", "Filter coffee"]}, ["Masala chai"], 0],
        [3, {queue:["Masala chai", "Filter coffee"]}, ["Masala chai", "Filter coffee"], 1]
      ]),
    collectionStep("Read a place in the queue",
      "A position in a list is called an index. Python counts from zero, so queue[1] gives the second drink. Reading it leaves both orders in the queue.",
      'queue = ["Masala chai", "Filter coffee"]\nsecond = queue[1]\nprint(second)',
      [
        [1, {queue:["Masala chai", "Filter coffee"]}, [], 0],
        [2, {queue:["Masala chai", "Filter coffee"], second:"Filter coffee"}, [], 1],
        [3, {queue:["Masala chai", "Filter coffee"], second:"Filter coffee"}, ["Filter coffee"], 1]
      ]),
    collectionStep("Add another chai",
      "The next customer also wants masala chai. append adds that cup at the end of the list. len counts all three cups, including both orders for chai.",
      'queue = ["Masala chai", "Filter coffee"]\nqueue.append("Masala chai")\ncups = len(queue)\nprint(f"Cups to make: {cups}")',
      [
        [1, {queue:["Masala chai", "Filter coffee"]}, [], 1],
        [2, {queue:["Masala chai", "Filter coffee", "Masala chai"]}, [], 2],
        [3, {queue:["Masala chai", "Filter coffee", "Masala chai"], cups:3}, [], 2],
        [4, {queue:["Masala chai", "Filter coffee", "Masala chai"], cups:3}, ["Cups to make: 3"], 2]
      ]),
    collectionStep("Change one drink",
      "Arun changes his order to lime soda. Assigning a new drink to queue[1] replaces only the second item. Meera keeps her place at the front.",
      'queue = ["Masala chai", "Filter coffee"]\nqueue[1] = "Lime soda"\nprint(queue[0])\nprint(queue[1])',
      [
        [1, {queue:["Masala chai", "Filter coffee"]}, [], 1],
        [2, {queue:["Masala chai", "Lime soda"]}, [], 3],
        [3, {queue:["Masala chai", "Lime soda"]}, ["Masala chai"], 0],
        [4, {queue:["Masala chai", "Lime soda"]}, ["Masala chai", "Lime soda"], 3]
      ]),
    collectionStep("An empty queue",
      "At closing time, [] is an empty list. Reading queue[0] would raise IndexError because there is no first drink. The if checks for an order before reading, so the empty queue takes the else branch.",
      'queue = []\nif queue:\n    print(queue[0])\nelse:\n    print("No orders waiting")',
      [
        [1, {queue:[]}, [], 4],
        [2, {queue:[]}, [], 4],
        [5, {queue:[]}, ["No orders waiting"], 4]
      ])
  ]
);
