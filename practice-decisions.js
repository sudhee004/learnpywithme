"use strict";

practiceProblems.push(
  {
    id: "bus-seats",
    lesson: "comparisons",
    kind: "fix",
    title: "Check the last four seats",
    task: "Four friends want to travel together. The bus has exactly four seats left. Fix the comparison so it gives True when there are as many seats as friends, or more.",
    starter: `seats = 4
friends = 4
enough = seats > friends
print(enough)`,
    expected: ["True"],
    hint: "The > sign leaves out equal numbers. Which sign means at least?",
    solution: `seats = 4
friends = 4
enough = seats >= friends
print(enough)`,
    tools: ["compare"]
  },
  {
    id: "cricket-target",
    lesson: "comparisons",
    kind: "write",
    title: "Has the team reached the target?",
    task: "The target is 50 runs. The team has scored 47. Store both numbers, then use a comparison to print whether the team has reached the target.",
    starter: "",
    expected: ["False"],
    hint: "Put the score on the left of >= and the target on the right. Print the result of the comparison.",
    solution: `score = 47
target = 50
print(score >= target)`,
    tools: ["compare"]
  },
  {
    id: "idli-stock",
    lesson: "branches",
    kind: "fix",
    title: "Open the idli counter",
    task: "The canteen serves three idlis per plate. The code stops before it can tell us whether a plate is ready. Fix the if line and run it again.",
    starter: `idlis = 5
if idlis >= 3
    print("Plate ready")
else:
    print("Please wait")`,
    expected: ["Plate ready"],
    hint: "Look at the last character on the else line. The if line needs the same punctuation.",
    solution: `idlis = 5
if idlis >= 3:
    print("Plate ready")
else:
    print("Please wait")`,
    tools: ["if"]
  },
  {
    id: "grocery-delivery",
    lesson: "branches",
    kind: "write",
    title: "Choose the delivery charge",
    task: "A grocery shop delivers for free on bills of Rs 500 or more. Set the bill to Rs 450. Use if and else to print “Free delivery” if it qualifies or “Pay Rs 30” otherwise.",
    starter: "",
    expected: ["Pay Rs 30"],
    hint: "Check bill >= 500. Put each print line four spaces inside its own branch.",
    solution: `bill = 450
if bill >= 500:
    print("Free delivery")
else:
    print("Pay Rs 30")`,
    tools: ["if"]
  },
  {
    id: "flower-bill",
    lesson: "basket-loop",
    kind: "fix",
    title: "Print the flower bill once",
    task: "Three bunches of flowers cost Rs 20, Rs 35 and Rs 15. The florist sees three amounts. Keep the for loop but change the spacing so only the final bill appears.",
    starter: `prices = [20, 35, 15]
total = 0
for price in prices:
    total += price
    print(f"Rs {total}")`,
    expected: ["Rs 70"],
    hint: "The addition belongs inside the loop. Move print to the left so it lines up with for.",
    solution: `prices = [20, 35, 15]
total = 0
for price in prices:
    total += price
print(f"Rs {total}")`,
    tools: ["for"]
  },
  {
    id: "library-returns",
    lesson: "basket-loop",
    kind: "write",
    title: "Count returned books",
    task: "Three classes return 4, 7 and 2 books. Store these counts in a list. Use a for loop to add them and print the running total after each class.",
    starter: "",
    expected: ["4", "11", "13"],
    hint: "Start total at 0. Inside the loop, add the next count with += and then print total.",
    solution: `returns = [4, 7, 2]
total = 0
for count in returns:
    total += count
    print(total)`,
    tools: ["for"]
  },
  {
    id: "ladoo-box",
    lesson: "while-loops",
    kind: "fix",
    title: "Pack exactly six ladoos",
    task: "A sweet box holds six ladoos. The while loop adds one extra. Fix the condition so the shopkeeper stops as soon as the box is full.",
    starter: `ladoos = 0
while ladoos <= 6:
    ladoos += 1
print(ladoos)`,
    expected: ["6"],
    hint: "At six, there is no space left. Repeat only while the count is less than six.",
    solution: `ladoos = 0
while ladoos < 6:
    ladoos += 1
print(ladoos)`,
    tools: ["while"]
  },
  {
    id: "water-can",
    lesson: "while-loops",
    kind: "write",
    title: "Fill the water can",
    task: "Start with an empty 8-litre can. Use a while loop to pour in 2 litres at a time. Print the amount in the can after each pour, including the last one.",
    starter: "",
    expected: ["2 litres", "4 litres", "6 litres", "8 litres"],
    hint: "Start litres at 0. While litres is below 8, add 2 and print the new amount inside the loop.",
    solution: `litres = 0
while litres < 8:
    litres += 2
    print(f"{litres} litres")`,
    tools: ["while"]
  },
  {
    id: "tailor-tokens",
    lesson: "token-queue",
    kind: "fix",
    title: "Skip one cancelled order",
    task: "A tailor has orders 21 to 25. Order 23 is cancelled. The loop stops there and misses two customers. Keep the range and use continue to skip only 23.",
    starter: `for token in range(21, 26):
    if token == 23:
        break
    print(f"Call {token}")`,
    expected: ["Call 21", "Call 22", "Call 24", "Call 25"],
    hint: "break ends the whole loop. Replace it with the instruction that moves to the next token.",
    solution: `for token in range(21, 26):
    if token == 23:
        continue
    print(f"Call {token}")`,
    tools: ["for", "range", "continue"]
  },
  {
    id: "fest-passes",
    lesson: "token-queue",
    kind: "write",
    title: "Issue college fest passes",
    task: "Use range(31, 37) in a for loop. Skip cancelled token 32 with continue. At 35, print “House full” and use break to stop. Print a pass for each token you serve.",
    starter: "",
    expected: ["Pass 31", "Pass 33", "Pass 34", "House full"],
    hint: "Check 32 and 35 in separate if blocks. Print the pass inside the loop after both checks.",
    solution: `for token in range(31, 37):
    if token == 32:
        continue
    if token == 35:
        print("House full")
        break
    print(f"Pass {token}")`,
    tools: ["for", "range", "continue", "break"]
  }
);
