// Each entry pairs a short reference with the result a learner can check.
function sheetEntry(title, description, code, output, mistake, lesson, options = {}) {
  return {title, description, code, output, mistake, lesson, ...options};
}
const beginnerSheets = [
  {
    id:"getting-started", title:"Getting started", summary:"Get from a blank screen to a printed chai order.", symbol:"terminal", keyword:"print()",
    entries:[
      sheetEntry("What Python is and where it is used", "Python is a language for giving a computer instructions. A shop can use it to prepare a bill, count its sales or update a website. The interpreter runs the instructions.", 'cups = 3\nprice = 15\nprint(cups * price)', '45', "Python runs these lines in order. Printing the total before setting the price would raise ~NameError~.", "hello-python"),
      sheetEntry("Install Python and choose an editor", "The Learn editor is ready to use in your browser. On Windows or macOS, download a stable Python 3 release for your system and follow its installer. On Linux, use the software manager for Python 3 and IDLE. In IDLE, choose File → New File to start writing.", "py -3 -c \"print('Python is ready')\"", "Python is ready", "Enter this command in your computer’s terminal. If you see the Python prompt ~>>>~, enter ~exit()~ first.", null, {kind:"Terminal · Windows", note:"On macOS or Linux, use python3 in place of py -3.", links:[["Get Python 3","https://www.python.org/downloads/"],["Using IDLE","https://docs.python.org/3/library/idle.html"]]}),
      sheetEntry("Run your first program", "In Hello, Python! choose Your turn, type the lines below and select Run my code. In IDLE, save the same lines as chai.py and use Run Module.", 'print("Good morning!")\nprint("Chai is ready")', 'Good morning!\nChai is ready', 'Keep the quotes around words. ~print(Chai)~ asks Python to find a variable named Chai.', "hello-python"),
      sheetEntry("Comments and indentation", "A hash starts a comment that Python skips. Spaces at the start of a line show which instructions belong inside a block. Use four spaces for each level.", '# Open the counter\ncups = 2\nif cups > 0:\n    print("Chai available")', 'Chai available', "An empty or unindented body after ~if~ raises ~IndentationError~. A comment alone does not fill the block.", "branches")
    ]
  },
  {
    id:"variables-and-types", title:"Variables and data types", summary:"Give values a name and recognise what kind of data you have.", symbol:"memory", keyword:"type()",
    entries:[
      sheetEntry("Create and name a variable", "Use one equals sign to store a value under a name. Choose a useful name such as drink_name. Names can contain letters, digits and underscores, and cannot begin with a digit or be a Python keyword.", 'drink_name = "Plain chai"\ndrink_name = "Ginger chai"\nprint(drink_name)', 'Ginger chai', "~drink_name~ and ~Drink_name~ are different names. Use the same spelling each time.", "variables"),
      sheetEntry("Whole numbers and decimals", "Use an integer (int) to count whole cups. Use a float for a value with a decimal point, such as litres of milk.", 'cups = 3\nlitres_per_cup = 0.25\nprint(cups * litres_per_cup)', '0.75', 'Quotes make a number into text. Multiplying ~"3"~ by 2 repeats the text and gives ~"33"~.', "arithmetic"),
      sheetEntry("Text with str", "A string (str) is a sequence of characters inside matching quotes. Keep a token number as text when its leading zeros matter.", 'token = "007"\nprint("Token " + token)\nprint(len(token))', 'Token 007\n3', "Keep the opening and closing quote together. A missing closing quote raises ~SyntaxError~.", "first-ticket"),
      sheetEntry("Booleans and None", "True and False answer yes-or-no questions. None means a value has not been supplied. An order can have a known takeaway choice while its table number is still unknown.", 'takeaway = True\ntable = None\nprint(takeaway)\nprint(table is None)', 'True\nTrue', 'Use ~False~ without quotes for a Boolean. The string ~"False"~ is non-empty text and counts as true in a condition.', "comparisons"),
      sheetEntry("Check and convert a type", "Use type() to inspect a value, int() for whole numbers, float() for decimal numbers and str() for text. Converting an order quantity lets you calculate with it.", 'quantity = "3"\nprint(type(quantity).__name__)\nprint(int(quantity) + 1)\nprint(str(15) + " rupees")', 'str\n4\n15 rupees', '~int("three")~ raises ~ValueError~. For a whole-number quantity, ask for digits such as 3.', "exceptions")
    ]
  },
  {
    id:"operators", title:"Operators", summary:"Calculate a bill, compare prices and check what is on the menu.", symbol:"chart", keyword:"in",
    entries:[
      sheetEntry("Arithmetic operators", "Add with +, subtract with -, multiply with * and divide with /. Use // for floor division, % for a remainder and ** for a power.", 'cups = 7\nprint(cups * 15)\nprint(cups // 3, cups % 3)\nprint(2 ** 3)', '105\n2 1\n8', "Use parentheses to group a sum before multiplying. ~(2 + 3) * 15~ totals five cups.", "arithmetic"),
      sheetEntry("Comparison operators", "Compare with ==, !=, <, <=, > or >=. The result is True or False. A budget of 20 rupees covers a chai priced at 20.", 'price = 20\nprint(price <= 20)\nprint(price != 20)', 'True\nFalse', "Use ~<=~ when the exact limit is allowed. ~<~ would turn away someone with exactly 20 rupees.", "comparisons"),
      sheetEntry("Logical operators", "Use and when both conditions matter, or when either is enough, and not to reverse a yes-or-no result.", 'has_milk = True\nhas_ginger = False\nprint(has_milk and has_ginger)\nprint(has_milk or has_ginger)\nprint(not has_ginger)', 'False\nTrue\nTrue', 'Write each comparison in full. ~drink == "Chai" or "Coffee"~ is true for other drinks too, because the second string is non-empty.', null),
      sheetEntry("Assignment operators", "Use = for a new value. With numbers, += adds to the current value and stores the result. -= and *= update it in the same way.", 'cups = 2\ncups += 3\ncups -= 1\nprint(cups)', '4', "~cups == 5~ compares and leaves cups unchanged. Use a single equals sign to replace its value.", "variables"),
      sheetEntry("Membership with in and not in", "Use in to check whether a collection contains something. With a dictionary, in checks its keys. Use not in when you want to know what is missing.", 'menu = {"Chai": 15, "Poha": 25}\nprint("Chai" in menu)\nprint("Idli" not in menu)\nprint(15 in menu.values())', 'True\nTrue\nTrue', 'Checking ~15 in menu~ looks for a key named 15. Use ~menu.values()~ to check the prices.', "sets")
    ]
  },
  {
    id:"strings", title:"Strings", summary:"Read part of a word, tidy a name and format a ticket.", symbol:"tag", keyword:'f"{name}"',
    entries:[
      sheetEntry("Indexing and slicing", "Positions start at zero. Use text[i] for one character and text[start:stop] for a range. The stop position is left out. Position -1 reads the last character.", 'drink = "Masala chai"\nprint(drink[0])\nprint(drink[7:])\nprint(drink[-1])', 'M\nchai\ni', "Reading ~drink[20]~ raises ~IndexError~. A slice can safely stop beyond the end.", null),
      sheetEntry("Common string methods", "Use strip() to trim the ends, lower() or upper() to change case, title() for a label and replace() to change matching text. Each returns a new string.", 'name = "  meera  "\nprint(name.strip().title())\nprint("MASALA CHAI".lower())\nprint("Hot chai".replace("Hot", "Ginger"))', 'Meera\nmasala chai\nGinger chai', "~name.strip()~ alone leaves the original name unchanged. Store the result if you want to reuse it.", "strings"),
      sheetEntry("F-strings and formatting", "Put f before a quoted string and an expression inside braces. Use :.2f inside the braces to show an amount with two decimal places.", 'drink = "Masala chai"\nprice = 15\nprint(f"{drink} costs Rs {price:.2f}")', 'Masala chai costs Rs 15.00', 'Without the f, ~"{price}"~ prints the braces and the word price.', "first-ticket"),
      sheetEntry("Escapes and multiline strings", "Inside a string, a backslash followed by n starts a new line. Triple quotes let you write several lines as one string.", 'print("Token 7\\nChai")\nnotice = """Serve hot\nThank you"""\nprint(notice)', 'Token 7\nChai\nServe hot\nThank you', "A raw string such as ~r\"A\\nB\"~ keeps the backslash and the n. Use a regular string for the line break.", null)
    ]
  },
  {
    id:"input-output", title:"Input and output", summary:"Ask for a quantity, convert the reply and print a bill.", symbol:"terminal", keyword:"input()",
    entries:[
      sheetEntry("Options for print()", "By default, print separates values with a space and ends the line. Set sep to choose the separator and end to keep the next print on the same line.", 'print("Token", 12, sep="-", end=": ")\nprint("Ginger chai")', 'Token-12: Ginger chai', 'Using ~end=""~ removes the usual line break. Add a space yourself if two words run together.', "hello-python"),
      sheetEntry("Read a reply with input()", "In a terminal or IDLE, input() waits for a reply and returns text. Convert the reply before doing arithmetic. Here the customer enters the number of cups.", 'cups = int(input())\nprint(f"{cups} cups")\nprint(f"Rs {cups * 15}")', '3 cups\nRs 45', 'Without ~int()~, multiplying a reply of ~"3"~ by 15 repeats the text fifteen times.', "chai-input", {input:["3"]}),
      sheetEntry("Worked project · Simple calculator", "Calculate a chai bill from two replies. The first reply is the price of one cup and the second is the number of cups.", 'price = int(input())\ncups = int(input())\ntotal = price * cups\nprint(f"Pay Rs {total}")', 'Pay Rs 60', 'Enter numbers such as 15 and 4 on separate lines. Text such as ~"Rs 15"~ will raise ~ValueError~ here.', "arithmetic", {input:["15","4"]})
    ]
  },
  {
    id:"conditions", title:"Conditions", summary:"Choose which instructions run for a particular order.", symbol:"signal", keyword:"if … else",
    entries:[
      sheetEntry("Choose with if, elif and else", "Python takes the first branch whose condition is true. Use elif for another check and else for everything left over.", 'cups = 2\nif cups == 1:\n    print("Single cup")\nelif cups == 2:\n    print("Pair of cups")\nelse:\n    print("Group order")', 'Pair of cups', "Add a colon at the end of each branch header and indent its instructions.", "branches"),
      sheetEntry("Nested conditions", "Place an if inside another branch when the second question only matters after the first answer. Here the cup size matters only for takeaway.", 'takeaway = True\ncups = 3\nif takeaway:\n    if cups > 2:\n        print("Pack a tray")', 'Pack a tray', "The inner print belongs two levels in. Aligning the second if with the first would check the tray even for dine-in orders.", null),
      sheetEntry("Conditional (ternary) expressions", "Choose between two values on one line with value_if_true if condition else value_if_false. Use this when the choice is short enough to read at a glance.", 'cups = 3\npack = "Tray" if cups > 2 else "Bag"\nprint(pack)', 'Tray', "Read the condition in the middle. The value on its left is used when the answer is true.", null)
    ]
  },
  {
    id:"loops", title:"Loops", summary:"Serve each order in turn and decide when to stop.", symbol:"replay", keyword:"for / while",
    entries:[
      sheetEntry("For loops and range()", "A for loop takes one item at a time. range(start, stop) supplies whole numbers up to the stop value, which is left out. Here it makes the first three pickup tokens.", 'for token in range(1, 4):\n    print(f"Token {token}")', 'Token 1\nToken 2\nToken 3', "~range(3)~ gives 0, 1 and 2. Use ~range(1, 4)~ for tokens 1 to 3.", "token-queue"),
      sheetEntry("While loops", "A while loop checks its condition before each turn. Use it when the counter should keep working until a value changes.", 'cups_left = 2\nwhile cups_left > 0:\n    print(f"Pour one of {cups_left}")\n    cups_left -= 1', 'Pour one of 2\nPour one of 1', "Keep the update inside the loop. Otherwise cups_left stays at two and the loop keeps running.", "while-loops"),
      sheetEntry("Break and continue", "continue skips the rest of this turn. break leaves the loop completely. This counter skips a cancelled slip and stops at closing time.", 'for slip in ["Chai", "Cancelled", "Idli", "Closed", "Poha"]:\n    if slip == "Cancelled":\n        continue\n    if slip == "Closed":\n        break\n    print(slip)', 'Chai\nIdli', "Using break for a cancelled slip would also leave the later idli unserved.", "token-queue"),
      sheetEntry("Number and pair items with enumerate() and zip()", "enumerate gives a position and its item together. zip pairs corresponding items from two collections. Use them to number a menu and show its prices.", 'drinks = ["Chai", "Coffee"]\nfor number, drink in enumerate(drinks, start=1):\n    print(number, drink)\nfor drink, price in zip(drinks, [15, 25]):\n    print(drink, price)', '1 Chai\n2 Coffee\nChai 15\nCoffee 25', "With unequal lengths, ordinary zip stops at the shorter collection. Check lengths if every price needs a drink.", null)
    ]
  },
  {
    id:"lists", title:"Lists", summary:"Keep the order queue in sequence as customers arrive.", symbol:"list", keyword:"queue.append()",
    entries:[
      sheetEntry("Create a list and read an item", "A list keeps values in order and allows repeats. Put the values inside square brackets. Index 0 reads the first item and -1 reads the last.", 'queue = ["Chai", "Poha", "Chai"]\nprint(queue[0])\nprint(queue[-1])\nprint(len(queue))', 'Chai\nChai\n3', "~queue[3]~ is outside a list of three items. Their positions are 0, 1 and 2.", "lists"),
      sheetEntry("Add, remove and sort", "append adds at the end. remove takes out the first matching value. sort puts this list in order in place. Use these for a menu you want to change.", 'menu = ["Poha", "Chai"]\nmenu.append("Idli")\nmenu.remove("Poha")\nmenu.sort()\nprint(menu)', "['Chai', 'Idli']", "~menu.sort()~ returns ~None~. Call it on its own line, or use ~sorted(menu)~ to get a new list.", "lists"),
      sheetEntry("Slice and copy a list", "A slice selects part of a list. copy() makes a new outer list. You can add to that copy without adding to the original queue.", 'queue = ["Idli", "Chai", "Poha"]\nbatch = queue[:2]\nbackup = queue.copy()\nbackup.append("Dosa")\nprint(batch, len(queue), len(backup))', "['Idli', 'Chai'] 3 4", "~backup = queue~ gives the same list another name. A shallow copy also shares any lists nested inside it.", "slices"),
      sheetEntry("Nested lists", "A list can hold other lists. Use one index to choose a tray and another to choose an item on that tray.", 'trays = [["Idli", "Chutney"], ["Poha", "Chai"]]\nprint(trays[1][0])\ntrays[1][1] = "Coffee"\nprint(trays[1])', "Poha\n['Poha', 'Coffee']", "~trays[0][1]~ means the second item on the first tray. Read the two indexes from left to right.", null)
    ]
  },
  {
    id:"tuples-and-sets", title:"Tuples and sets", summary:"Keep a breakfast pair together or count each guest once.", symbol:"table", keyword:"tuple / set",
    entries:[
      sheetEntry("Tuples and unpacking", "A tuple keeps its items in a fixed sequence. Unpacking gives each position a name. It works well when a breakfast combo always has a snack and a drink.", 'combo = ("Idli", "Chai")\nsnack, drink = combo\nprint(snack)\nprint(drink)', 'Idli\nChai', 'A one-item tuple needs a comma, as in ~("Chai",)~. Unpacking into the wrong number of names raises ~ValueError~.', "tuples"),
      sheetEntry("Sets and set operations", "A set keeps each distinct value once. Union (|) combines two sets, intersection (&) finds shared items and difference (-) finds items only in the first set. sorted() makes the display order predictable.", 'morning = {"Meera", "Ravi"}\nevening = {"Ravi", "Leela"}\nprint(sorted(morning | evening))\nprint(sorted(morning & evening))\nprint(sorted(morning - evening))', "['Leela', 'Meera', 'Ravi']\n['Ravi']\n['Meera']", "~{}~ makes an empty dictionary. Use ~set()~ for an empty set. A set has no numbered positions.", "sets")
    ]
  },
  {
    id:"dictionaries", title:"Dictionaries", summary:"Look up menu prices by name and change a stock card.", symbol:"table", keyword:"stock.get()",
    entries:[
      sheetEntry("Create a dictionary and look up a key", "A dictionary pairs each key with a value. Use a drink name as the key and its price as the value. Square brackets look up an exact key. The get() method accepts a fallback.", 'prices = {"Chai": 15, "Coffee": 25}\nprint(prices["Chai"])\nprint(prices.get("Lassi", "Ask at counter"))', '15\nAsk at counter', '~prices["chai"]~ raises ~KeyError~ here. The stored spelling is ~"Chai"~.', "dictionaries"),
      sheetEntry("Update and delete entries", "An assignment updates an existing key or adds a new key. del removes a key and its value. pop() also returns the value it removed.", 'stock = {"Chai": 4, "Poha": 2}\nstock["Chai"] += 3\nstock["Idli"] = 5\ndel stock["Poha"]\nprint(stock)', "{'Chai': 7, 'Idli': 5}", "Deleting an absent key raises ~KeyError~. Use ~stock.pop(key, None)~ when an absent entry is fine.", "dictionaries"),
      sheetEntry("Loop through a dictionary", "items() gives each key and its value together. Unpack that pair into two names to print a menu.", 'prices = {"Chai": 15, "Poha": 25}\nfor dish, price in prices.items():\n    print(f"{dish} costs Rs {price}")', 'Chai costs Rs 15\nPoha costs Rs 25', "A loop over ~prices~ alone visits the keys. Use ~prices.items()~ when you need the price as well.", null),
      sheetEntry("Nested dictionaries", "A value can itself be a dictionary. Use the outer key for the order and an inner key for one detail on its ticket.", 'orders = {12: {"drink": "Chai", "cups": 2}}\nprint(orders[12]["drink"])\norders[12]["cups"] = 3\nprint(orders[12]["cups"])', 'Chai\n3', 'The number ~12~ and the text ~"12"~ are different keys. Match the type used when the ticket was stored.', null)
    ]
  },
  {
    id:"functions", title:"Functions", summary:"Name a few instructions and use them for another order.", symbol:"code", keyword:"def / return",
    entries:[
      sheetEntry("Define and call a function", "A function gives a name to instructions you want to use again. def creates it. Its body runs each time you call the name with brackets.", 'def announce():\n    print("Chai ready")\nannounce()\nannounce()', 'Chai ready\nChai ready', "~announce~ on a line by itself refers to the function. Add ~()~ to call it.", "functions"),
      sheetEntry("Parameters and return values", "A parameter is a name in the definition. An argument is the value you pass when you call the function. return sends a result back to the caller.", 'def bill(cups, price):\n    return cups * price\namount = bill(3, 15)\nprint(amount)', '45', "Printing inside bill only shows a message. Use ~return~ when the caller needs to store the amount.", "returns"),
      sheetEntry("Default arguments", "A default supplies a value when the caller leaves out an argument. A customer gets plain chai unless they ask for something else.", 'def label(drink="Plain chai"):\n    return drink\nprint(label())\nprint(label("Ginger chai"))', 'Plain chai\nGinger chai', "A list used as a default can keep changes between calls. For a fresh list each time, use ~None~ as the default and create the list inside.", "defaults"),
      sheetEntry("Local and global scope", "A name created inside a function is normally local to that call. A name at the top level of the file is global to that module. The same spelling can refer to different values.", 'drink = "Plain chai"\ndef serve():\n    drink = "Ginger chai"\n    return drink\nprint(serve(), drink)', 'Ginger chai Plain chai', "Assigning to a local name leaves the outer value alone. Return the revised value and assign it at the counter when the outer order should change.", null)
    ]
  },
  {
    id:"first-errors", title:"First errors", summary:"Find the line that failed and decide what to change.", symbol:"search", keyword:"NameError",
    entries:[
      sheetEntry("Read an error message", "Read the last line of the traceback for the error type and message. Then look just above it for the file and line in your program. This example deliberately stops on line 2.", 'price = 15\nprint(prize)', "NameError: name 'prize' is not defined", "Line 1 stores ~price~. Change ~prize~ to ~price~ on line 2 and run again to print 15.", "first-ticket", {error:"NameError"}),
      sheetEntry("Recognise common beginner errors", "The error name tells you which kind of problem to look for. Here a number and a string meet at a plus sign. Convert the number to text or put it inside an f-string.", 'price = 15\nprint("Rs " + price)', 'TypeError: can only concatenate str (not "int") to str', 'Use ~print(f"Rs {price}")~ to print Rs 15. Pick the matching error below when a different example stops.', "exceptions", {error:"TypeError", guide:[
        ["SyntaxError","An opening quote has no closing quote. Add the missing quote."],
        ["IndentationError","A line after if or def needs an indented body. Line it up inside the block."],
        ["NameError","A variable name is unknown. Check its spelling and where it was assigned."],
        ["IndexError","A numbered position is outside the list. Check the list’s length."],
        ["KeyError","A dictionary has no such key. Check the key or use get() with a fallback."],
        ["TypeError","An operation cannot work with these types. Inspect the values at that line."],
        ["ValueError","A value has the right type but unsuitable content, such as converting the word two to int."]
      ]}),
      sheetEntry("Worked project · Counter to-do list", "A list can hold the jobs for a shift. Add a new job, remove the finished one, then show what is left in order.", 'jobs = ["Boil milk", "Wash cups"]\njobs.append("Brew chai")\njobs.remove("Boil milk")\nfor number, job in enumerate(jobs, start=1):\n    print(number, job)', '1 Wash cups\n2 Brew chai', "Calling remove twice for a job that appears only once raises ~ValueError~. Check ~if job in jobs~ before removing when the list may have changed.", "lists")
    ]
  }
];
