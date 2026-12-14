"use strict";

const practiceProblems = [
  {
    id: "shop-sign",
    lesson: "hello-python",
    kind: "fix",
    title: "Repair the shop sign",
    task: "The tea stall has opened. Run the code to find the missing quotation mark, then fix the sign.",
    starter: 'print("Chai is ready!)',
    expected: ["Chai is ready!"],
    hint: "The words start with a double quote. Add its partner after the exclamation mark.",
    solution: 'print("Chai is ready!")'
  },
  {
    id: "stall-intro",
    lesson: "hello-python",
    kind: "write",
    title: "Introduce the tea stall",
    task: "Write a welcome board for Chai Corner. Print the stall name, today’s special and the opening time on separate lines, in the order shown.",
    starter: "",
    expected: ["Chai Corner", "Ginger chai", "Open at 8 am"],
    hint: "Use one print() for each line. Put the words inside quotation marks.",
    solution: `print("Chai Corner")
print("Ginger chai")
print("Open at 8 am")`
  },
  {
    id: "ticket-price",
    lesson: "first-ticket",
    kind: "fix",
    title: "Show the price on the ticket",
    task: "The bill shows the word price where the customer expects an amount. Fix the last line so it uses the value stored in price.",
    starter: `drink = "Badam milk"
price = 30
print(drink)
print("Rs price")`,
    expected: ["Badam milk", "Rs 30"],
    hint: "Put f before the opening quote. Inside the text, put the variable name in curly brackets.",
    solution: `drink = "Badam milk"
price = 30
print(drink)
print(f"Rs {price}")`
  },
  {
    id: "snack-ticket",
    lesson: "first-ticket",
    kind: "write",
    title: "Print a samosa ticket",
    task: "Token 24 is for a samosa costing Rs 20. Store the token number, snack name and price in variables. Print the token and snack together, then the amount on the next line.",
    starter: "",
    expected: ["Token 24: Samosa", "Pay Rs 20"],
    hint: "Use token, snack and price as names. The first f-string needs both {token} and {snack}.",
    solution: `token = 24
snack = "Samosa"
price = 20
print(f"Token {token}: {snack}")
print(f"Pay Rs {price}")`
  },
  {
    id: "change-snack",
    lesson: "variables",
    kind: "fix",
    title: "Change the snack order",
    task: "A customer changes the order from Idli to Vada. The slip still shows Idli. Fix the second line so the variable snack holds the new choice.",
    starter: `snack = "Idli"
snack == "Vada"
print(snack)`,
    expected: ["Vada"],
    hint: "Two equals signs compare values. Use one equals sign to give snack a new value.",
    solution: `snack = "Idli"
snack = "Vada"
print(snack)`,
    reassign: {name: "snack", from: "Idli", to: "Vada"}
  },
  {
    id: "delivery-gate",
    lesson: "variables",
    kind: "write",
    title: "Update the delivery gate",
    task: "A college changes its delivery point from Gate 1 to Gate 3. Store Gate 1 in a variable called gate and print it. Change the same variable to Gate 3 and print it again.",
    starter: "",
    expected: ["Gate 1", "Gate 3"],
    hint: "Write four lines. Give gate a value, print it, then repeat with the new value.",
    solution: `gate = "Gate 1"
print(gate)
gate = "Gate 3"
print(gate)`,
    reassign: {name: "gate", from: "Gate 1", to: "Gate 3"}
  }
];
