"use strict";

practiceProblems.push(
  {
    id: "tiffin-batch",
    lesson: "slices",
    kind: "fix",
    title: "Pack the first three tiffins",
    task: "Four tiffin orders are waiting. The first delivery can take three, but the list shows only two. Fix the slice so it includes tokens 21, 22 and 23.",
    starter: `tokens = [21, 22, 23, 24]
batch = tokens[:2]
print(batch)`,
    expected: ["[21, 22, 23]"],
    hint: "Python leaves out the stop position. To keep positions 0, 1 and 2, stop at 3.",
    solution: `tokens = [21, 22, 23, 24]
batch = tokens[:3]
print(batch)`,
    tools: ["slice"]
  },
  {
    id: "auto-queue",
    lesson: "slices",
    kind: "write",
    title: "Call the next two autos",
    task: "Make a list of auto tokens 31, 32, 33 and 34 in that order. Use a slice to print the first two as a list. On the next line, print the last token using a negative position.",
    starter: "",
    expected: ["[31, 32]", "34"],
    hint: "Save the full list in tokens. Use tokens[:2] for the next two autos and tokens[-1] for the last one.",
    solution: `tokens = [31, 32, 33, 34]
next_two = tokens[:2]
print(next_two)
print(tokens[-1])`,
    tools: ["slice"]
  },
  {
    id: "dosa-bell",
    lesson: "functions",
    kind: "fix",
    title: "Call both dosa orders",
    task: "Two masala dosas are ready. Python stops on the first line. Fix the function definition so both calls print “Dosa ready”.",
    starter: `def call_dosa()
    print("Dosa ready")
call_dosa()
call_dosa()`,
    expected: ["Dosa ready", "Dosa ready"],
    hint: "Put a colon after the brackets on the def line. Keep the four spaces before print.",
    solution: `def call_dosa():
    print("Dosa ready")
call_dosa()
call_dosa()`,
    tools: ["def"],
    minCalls: 2
  },
  {
    id: "bus-announcement",
    lesson: "functions",
    kind: "write",
    title: "Repeat a bus announcement",
    task: "The Mysuru bus is about to leave. Define one function that prints “Mysuru bus at platform 4”. Call it twice so passengers hear the message twice.",
    starter: "",
    expected: ["Mysuru bus at platform 4", "Mysuru bus at platform 4"],
    hint: "Start with def announce(): and put one print line inside it. Write announce() twice at the left edge.",
    solution: `def announce():
    print("Mysuru bus at platform 4")
announce()
announce()`,
    tools: ["def"],
    minCalls: 2
  },
  {
    id: "lassi-bill",
    lesson: "returns",
    kind: "fix",
    title: "Send back the lassi bill",
    task: "Three glasses of lassi cost Rs 25 each. The function prints 75, then the bill shows None. Change the function so it returns the amount. Keep the final print line.",
    starter: `def cost(glasses):
    print(glasses * 25)
bill = cost(3)
print(bill)`,
    expected: ["75"],
    hint: "Printing inside cost shows the amount but leaves bill with None. Use return to send the amount back to bill.",
    solution: `def cost(glasses):
    return glasses * 25
bill = cost(3)
print(bill)`,
    tools: ["def", "return"]
  },
  {
    id: "metro-fares",
    lesson: "returns",
    kind: "write",
    title: "Price two groups of metro tickets",
    task: "One metro ticket costs Rs 12. Write a function that takes the number of tickets and returns the total fare. Call it for 2 tickets and then for 5 tickets. Print each amount on its own line.",
    starter: "",
    expected: ["24", "60"],
    hint: "Inside fare(tickets), multiply tickets by 12 and return the answer. Use print(fare(2)) for the first group.",
    solution: `def fare(tickets):
    return tickets * 12
print(fare(2))
print(fare(5))`,
    tools: ["def", "return"],
    minCalls: 2
  },
  {
    id: "lemon-soda",
    lesson: "defaults",
    kind: "fix",
    title: "Set the usual soda flavour",
    task: "The stall serves lemon soda unless a customer asks for a different flavour. Give flavour the default value “Lemon” so both orders work. Leave the two calls as they are.",
    starter: `def soda(flavour):
    return f"{flavour} soda"
print(soda())
print(soda("Masala"))`,
    expected: ["Lemon soda", "Masala soda"],
    hint: "Give flavour a value in the def line. Python will use it only when the customer leaves the brackets empty.",
    solution: `def soda(flavour="Lemon"):
    return f"{flavour} soda"
print(soda())
print(soda("Masala"))`,
    tools: ["default"],
    minCalls: 2
  },
  {
    id: "parcel-labels",
    lesson: "defaults",
    kind: "write",
    title: "Label two lunch parcels",
    task: "Write a function that returns “Lunch for ” followed by a name. Use “Guest” as the default name. Print the label once without giving a name, then again with the name Asha.",
    starter: "",
    expected: ["Lunch for Guest", "Lunch for Asha"],
    hint: "Start with def label(name=\"Guest\"):. Put {name} at the end of an f-string. Try label() and label(\"Asha\").",
    solution: `def label(name="Guest"):
    return f"Lunch for {name}"
print(label())
print(label("Asha"))`,
    tools: ["default"],
    minCalls: 2
  },
  {
    id: "laddu-boxes",
    lesson: "modules",
    kind: "fix",
    title: "Find the missing laddu box",
    task: "Each box holds 4 laddus. We need to pack 9. The code rounds down to 2 boxes, leaving one laddu out. Use math.ceil to round up and print the number of boxes needed.",
    starter: `import math
laddus = 9
boxes = math.floor(laddus / 4)
print(boxes)`,
    expected: ["3"],
    hint: "Keep the division. Change floor to ceil so a partly filled box also counts.",
    solution: `import math
laddus = 9
boxes = math.ceil(laddus / 4)
print(boxes)`,
    tools: ["import", "ceil"]
  },
  {
    id: "kabaddi-teams",
    lesson: "modules",
    kind: "write",
    title: "Book autos for the team",
    task: "A kabaddi team has 11 people travelling to a match. Each auto can take 3 passengers. Import math and use math.ceil to work out how many autos to book. Print the number.",
    starter: "",
    expected: ["4"],
    hint: "Divide the number of people by 3. Put that calculation inside math.ceil() so the last two people also get a seat.",
    solution: `import math
people = 11
autos = math.ceil(people / 3)
print(autos)`,
    tools: ["import", "ceil"]
  }
);
