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

// Each row is one Python instruction and the values it stores on that line.
function linearExample(rows) {
  const memory = {};
  let printed = 0;
  const events = rows.map(([instruction, stored], i) => {
    Object.assign(memory, stored);
    if (instruction.startsWith("print(")) printed++;
    return [i + 1, printed, {...memory}];
  });
  return {code:rows.map(([instruction]) => instruction).join("\n"), events};
}
function pricedTicket(drink, price) {
  const ticket = drink + " - Rs " + price;
  return linearExample([
    ["drink = " + JSON.stringify(drink), {drink}],
    ["price = " + price, {price}],
    ['ticket = f"{drink} - Rs {price}"', {ticket}],
    ["print(ticket)"]
  ]);
}
const chaiTicket = pricedTicket("Masala chai", 15);
const firstTicket = counterLesson("first-ticket", "Your first chai ticket",
  "Make a takeaway ticket the person at the tea counter can actually use.", "Order ticket", [
  part("Name the drink",
    "Meera has ordered masala chai. Her ticket just says ‘One drink’. Give the drink a name in Python so the kitchen knows what to make.",
    'Add drink = "Masala chai" above the first line. Replace print("One drink") with print(drink). Run it and read Meera’s ticket.',
    'The name drink stores the words in quotes. With print(drink), Python looks up those words. Keep both the token and Takeaway lines.',
    "Token 12 · Meera · Masala chai to take away", "Token 12 · One drink",
    ["Token 12", "Masala chai", "Takeaway"],
    linearExample([['drink = "Masala chai"', {drink:"Masala chai"}], ['print("Token 12")'], ["print(drink)"], ['print("Takeaway")']]),
    'print("Token 12")\nprint("One drink")\nprint("Takeaway")'),
  part("Add the price",
    "Meera can see her drink, but she also needs the price. Store 15 as a number. An f before a quoted message lets Python put a value inside its braces.",
    'Under the drink line, type price = 15. After print(drink), add print(f"Rs {price}"). What appears in place of {price}?',
    'Rs means rupees. Keep 15 outside quotation marks when you store it. In the print line, put the letter f just before the opening quote.',
    "Rate card · Masala chai Rs 15", "Masala chai · Price missing",
    ["Masala chai", "Rs 15"],
    linearExample([['drink = "Masala chai"', {drink:"Masala chai"}], ["price = 15", {price:15}], ["print(drink)"], ['print(f"Rs {price}")']]),
    'drink = "Masala chai"\nprint(drink)'),
  part("Change the order",
    "The next customer wants filter coffee for Rs 25. A single ticket line can use both the drink and its price.",
    "Run the chai ticket first. Then change the drink to Filter coffee and the price to 25. Run it again. Watch the ticket line pick up both changes.",
    'Only the first two lines need an edit. The braces in ticket = f"{drink} - Rs {price}" already look up both names.',
    "Token 13 · Filter coffee · Rs 25", "Masala chai - Rs 15",
    ["Filter coffee - Rs 25"], pricedTicket("Filter coffee", 25), chaiTicket.code),
  part("Fix a name error",
    "A ginger tea is ready, but the ticket has stopped printing. Python looks up each name exactly as you spell it.",
    "Run the starter. Read the error on line 3. Compare the name inside the second pair of braces with the name on line 2. Fix it and run again.",
    "Line 2 stores price. Line 3 asks for prize. Change the z to a c so the two names match.",
    "Token 14 · Ginger tea · Rs 20", "Token 14 waiting for its ticket",
    ["Ginger tea - Rs 20"], pricedTicket("Ginger tea", 20),
    'drink = "Ginger tea"\nprice = 20\nticket = f"{drink} - Rs {prize}"\nprint(ticket)'),
  part("Write a fresh ticket",
    "It is your turn at the counter. Token 18 is for lemon tea. The customer wants the token and drink together, with the amount on the next line.",
    "Write five lines. Store 18 as token, Lemon tea as drink, and 20 as price. Print two lines to match the order slip. Run it and check the ticket.",
    'Begin with three assignments. Then use print(f"Token {token}: {drink}") and a second print line for the amount.',
    "Token 18 · Lemon tea · Rs 20", "New ticket · Waiting for token 18",
    ["Token 18: Lemon tea", "Pay Rs 20"],
    linearExample([["token = 18", {token:18}], ['drink = "Lemon tea"', {drink:"Lemon tea"}], ["price = 20", {price:20}],
      ['print(f"Token {token}: {drink}")'], ['print(f"Pay Rs {price}")']]))
]);

const masalaOrder = ['drink = "Masala chai"', {drink:"Masala chai"}];
const gingerOrder = ['drink = "Ginger chai"', {drink:"Ginger chai"}];
const printDrink = ["print(drink)"];
const changingVariable = counterLesson("variables", "Changing a variable",
  "Meera changes her mind at the chai counter. Follow the name drink from the first order to the cup she takes away.", "Chai order", [
  part("Name Meera’s chai",
    "Meera asks for masala chai, but her slip just says Chai. A variable is a name for a value. Here the name is drink. Python stores the words after = under that name.",
    'Run the starter and read the slip. Change "Chai" to "Masala chai" and choose Run my code again. What does the same print(drink) line show now?',
    'Keep the name drink on both lines. Change only the words inside the quotes on line 1.',
    "Meera · One masala chai", "Chai",
    ["Masala chai"], linearExample([masalaOrder, printDrink]), 'drink = "Chai"\nprint(drink)'),
  part("Change the same order",
    "Before the chai is made, Meera asks for ginger chai instead. Giving drink a new value is called reassignment. The next line that reads drink gets the new choice.",
    'Keep the first line. Above print(drink), add drink = "Ginger chai". Run it. Use the execution arrows to see when the current drink changes.',
    'Use the same name, drink, for both choices. Put the ginger chai line after the masala chai line.',
    "Meera · Switch from masala chai to ginger chai", "Masala chai",
    ["Ginger chai"], linearExample([masalaOrder, gingerOrder, printDrink]), 'drink = "Masala chai"\nprint(drink)'),
  part("Print before and after",
    "The tea maker wants a record of the change. A printed line keeps the words it had when it was printed. Changing drink later affects the next print.",
    'Add print(drink) between the two order lines. Keep the final print. Predict which chai will appear first on the slip, then run it.',
    "Follow the lines from the top. Print once while drink holds Masala chai and once after it changes to Ginger chai.",
    "Meera · Show the original and revised choices", "Only the latest choice is on the slip",
    ["Masala chai", "Ginger chai"], linearExample([masalaOrder, printDrink, gingerOrder, printDrink]),
    'drink = "Masala chai"\ndrink = "Ginger chai"\nprint(drink)'),
  part("Fix the unchanged drink",
    "Meera now asks for elaichi chai. Two equals signs (==) ask whether two values are equal. One equals sign (=) stores the new value.",
    "Run the starter. It finishes, but the slip still says Ginger chai. Fix the line that should change the order and run it again.",
    'On line 2, change == to = so Python stores "Elaichi chai" under drink.',
    "Meera · Change ginger chai to elaichi chai", "Ginger chai",
    ["Elaichi chai"], linearExample([gingerOrder, ['drink = "Elaichi chai"', {drink:"Elaichi chai"}], printDrink]),
    'drink = "Ginger chai"\ndrink == "Elaichi chai"\nprint(drink)'),
  part("Take Ravi’s order",
    "Ravi orders plain chai and then asks for tulsi chai. The tea maker needs both choices on the slip, in order.",
    'Write four lines using drink. Store "Plain chai", print it, change drink to "Tulsi chai", then print it again. Run your code and check the slip.',
    "Start with a drink assignment. Print the name without quotes. Repeat those two steps with Ravi’s new choice.",
    "Ravi · Plain chai first, tulsi chai to serve", "Waiting for Ravi’s order",
    ["Plain chai", "Tulsi chai"], linearExample([['drink = "Plain chai"', {drink:"Plain chai"}], printDrink,
      ['drink = "Tulsi chai"', {drink:"Tulsi chai"}], printDrink]))
]);

const chaiReady = "Chai ready";
const coffeeReady = "Filter coffee ready";
const callChai = callExample("announce", chaiReady);
const callCoffee = callExample("announce", coffeeReady);
const missingCall = part("Fix the silent board",
  "The chai is ready, but the board is blank. Writing announce gives Python a name. Adding () tells Python to run it.",
  "Run the code. It prints nothing. Add () to the last two lines and try again.",
  "Write announce() twice. Each call should add one message to the board.",
  "Tokens 24 and 25 · Two cups of chai", "No tokens have been called", [chaiReady, chaiReady], callChai,
  'def announce():\n    print("Chai ready")\nannounce\nannounce');
missingCall.alternative = {...missingCall,
  task:"Run this version to see the indentation error. Add four spaces before print and run it again.",
  hint:"Use four spaces before print to put it inside the function. Start both calls at the left edge.",
  starter:'def announce():\nprint("Chai ready")\nannounce()\nannounce()'};
const pickupFunctions = counterLesson("functions", "Defining a function", "Write a pickup announcement once and use it for two cups of chai.", "Pickup board", [
  part("Repeat the announcement",
    "Three cups are ready. You can type the same announcement three times. If the drink name changes, how many lines must you edit?",
    "Write three lines that print “Chai ready”. Change only the last one to “Masala chai ready”, then run them.",
    'Start with print("Chai ready"). Make two more copies on separate lines. Edit the drink in the third line.',
    "Tokens 21, 22 and 23 · Three cups of chai", "Three cups waiting to be called",
    [chaiReady, chaiReady, "Masala chai ready"], signExample([chaiReady, chaiReady, "Masala chai ready"])),
  part("Call the function",
    "A function is a set of steps we can run by name. Here def gives it the name announce. Each time we write announce(), Python prints the message.",
    "Write the print line inside announce. Start it with four spaces. Then write announce() on two separate lines at the left edge.",
    'The editor has added the four spaces for you. Type print("Chai ready") there. Remember the brackets in announce().',
    "Tokens 24 and 25 · Chai at the counter", "Two tokens waiting", [chaiReady, chaiReady], callChai, "def announce():\n    "),
  part("Change the drink once",
    "Two customers order filter coffee. We can change both announcements by editing just one line in the function.",
    "Change the message to “Filter coffee ready”. Run the code. Did both messages change?",
    "Edit the indented line once. You can leave both calls as they are.",
    "Tokens 26 and 27 · Filter coffee", "Two filter coffees waiting", [coffeeReady, coffeeReady], callCoffee, callChai.code),
  missingCall,
  part("Call two fresh orders",
    "Two lemon teas are ready. Write the announcement yourself. You can choose your own function name.",
    "Write a function that prints “Lemon tea ready”. Call it twice so both customers see a message.",
    "Start with def call_tea(): and put four spaces before print on the next line. Write call_tea() twice at the left edge, once on each line.",
    "Tokens 28 and 29 · Lemon tea", "Two lemon teas waiting", ["Lemon tea ready", "Lemon tea ready"],
    callExample("call_tea", "Lemon tea ready"))
]);
