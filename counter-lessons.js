// Each part has a typing task and a separate, reversible worked example.
const printLine = message => "print(" + JSON.stringify(message) + ")";
function signExample(messages) {
  return {
    code: messages.map(printLine).join("\n"),
    events: messages.map((_, i) => [i + 1, i + 1])
  };
}
function callExample(name, message) {
  return {
    code: ["def " + name + "():", "    " + printLine(message), name + "()", name + "()"].join("\n"),
    events: [[1, 0], [3, 0], [2, 1], [4, 1], [2, 2]],
    functionName: name
  };
}
function part(title, detail, task, hint, counter, before, expected, example, starter = "") {
  return {title, detail, task, hint, counter, before, expected, example, starter};
}
function counterLesson(id, title, description, app, parts) {
  return {id, title, description, app, practice:true, source:"At the counter",
    code:parts.map(p => p.example.code).join("\n").split("\n"), frames:parts};
}
const openingSign = counterLesson("hello-python", "Hello, Python!", "Write the welcome board for a neighbourhood café. Start with one line.", "Welcome board", [
  part("Open the counter",
    "A program is a set of instructions for a computer. The café has opened, but the board still says it is closed. Give Python one instruction to welcome customers.",
    'A program is a set of instructions. Type print("Good morning!") in the box. Choose Run my code to put your words on the board.',
    "Keep the words between the two quotation marks. Put the closing bracket after the second quotation mark.",
    "8 am · Shreya opens the shutters", "Counter closed", ["Good morning!"], signExample(["Good morning!"])),
  part("Add the morning special",
    "A customer can see the welcome message. What can they order? Python reads the top line first and then the next line.",
    'Keep the welcome line. On the next line, use print() to add “Today: filter coffee”.',
    'Your new line can be print("Today: filter coffee"). Each print starts a fresh line on the board.',
    "Breakfast · Filter coffee is ready", "Good morning!", ["Good morning!", "Today: filter coffee"],
    signExample(["Good morning!", "Today: filter coffee"]), printLine("Good morning!")),
  part("Put up the price",
    "Ravi asks how much a cup costs. Text inside quotation marks can contain spaces, digits and the rupee symbol.",
    "The old board says ₹20. Change it to ₹25 and run the code. Leave the drink name as it is.",
    "Find 20 between the quotation marks. Replace only those two digits.",
    "Price list · Filter coffee ₹25", "Filter coffee ₹20", ["Filter coffee ₹25"], signExample(["Filter coffee ₹25"]), printLine("Filter coffee ₹20")),
  part("Fix the missing quote",
    "The new sign stops halfway through a message. Python needs a quotation mark at each end to know where the words finish.",
    "Run the starter once to see the error. Add the missing quotation mark and run it again.",
    'Place a double quote just before the last bracket: print("Masala chai ready").',
    "Tea break · Masala chai is ready", "Customers are waiting for the tea sign", ["Masala chai ready"],
    signExample(["Masala chai ready"]), 'print("Masala chai ready)'),
  part("Write the evening board",
    "It is 4 pm. The evening team needs a fresh board. Use what you learnt to write it yourself.",
    "Write one print line for each of the four messages below. Keep them in this order.",
    "Start with the opening message. Run one line, check the board, then add the next line.",
    "4 pm · Evening snacks start", "Morning menu still on display",
    ["Good evening!", "Masala chai ₹15", "Samosa ₹20", "Order at the counter"],
    signExample(["Good evening!", "Masala chai ₹15", "Samosa ₹20", "Order at the counter"]))
]);

const chaiReady = "Chai ready";
const coffeeReady = "Filter coffee ready";
const callChai = callExample("announce", chaiReady);
const callCoffee = callExample("announce", coffeeReady);
const missingCall = part("Fix the silent board",
  "The chai is ready. Python knows the name announce, but the board stays silent. A function runs when you call it with brackets.",
  "Run the starter. It finishes quietly. Add () to each of the last two lines and try again.",
  "A line containing only announce refers to the function. Write announce() to call it.",
  "Tokens 24 and 25 · Two cups of chai", "No tokens have been called", [chaiReady, chaiReady], callChai,
  'def announce():\n    print("Chai ready")\nannounce\nannounce');
missingCall.alternative = {...missingCall,
  task:"Run this version to see the indentation error. Add four spaces before print and run it again.",
  hint:"The indented line belongs inside the function. The two calls start at the left edge.",
  starter:'def announce():\nprint("Chai ready")\nannounce()\nannounce()'};
const pickupFunctions = counterLesson("functions", "Defining a function", "Write a pickup announcement once and use it for two cups of chai.", "Pickup board", [
  part("Repeat the announcement",
    "Three cups are ready. You can type the same announcement three times. If the drink name changes, how many lines must you edit?",
    "Write three lines that print “Chai ready”. Change only the last one to “Masala chai ready”, then run them.",
    'Start with print("Chai ready"). Make two more copies on separate lines. Edit the drink in the third line.',
    "Tokens 21, 22 and 23 · Three cups of chai", "Three cups waiting to be called",
    [chaiReady, chaiReady, "Masala chai ready"], signExample([chaiReady, chaiReady, "Masala chai ready"])),
  part("Call the function",
    "A function gives a name to a few instructions. The def line saves them. Each call runs the indented line below it.",
    "Type the indented print line inside announce. Below it, type announce() twice, starting at the left edge.",
    'Use four spaces before print("Chai ready"). The calls need brackets too.',
    "Tokens 24 and 25 · Chai at the counter", "Two tokens waiting", [chaiReady, chaiReady], callChai, "def announce():\n    "),
  part("Change the drink once",
    "The next two customers have ordered filter coffee. Both calls use the same function. Where would you change the drink?",
    "Change the words inside print to “Filter coffee ready”. Predict what both calls will show, then run.",
    "Edit the indented line once. You can leave both calls as they are.",
    "Tokens 26 and 27 · Filter coffee", "Two filter coffees waiting", [coffeeReady, coffeeReady], callCoffee, callChai.code),
  missingCall,
  part("Call two fresh orders",
    "Two lemon teas are ready. Write the announcement yourself. You can choose your own function name.",
    "Define a function that prints “Lemon tea ready”. Call your function twice to put two messages on the board.",
    "Start with def, your chosen name, (), and a colon. Give the function one indented print line. Add two calls below it.",
    "Tokens 28 and 29 · Lemon tea", "Two lemon teas waiting", ["Lemon tea ready", "Lemon tea ready"],
    callExample("call_tea", "Lemon tea ready"))
]);
