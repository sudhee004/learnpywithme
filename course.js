// Every frame is a reversible snapshot. The preview reads the named Python values.
const chapters = ["Python foundations", "Decisions and loops", "Working with data", "Functions and modules", "Files and objects", "Advanced Python"];
const f = (line, title, detail, row, memory, print) => ({line, title, detail, row, memory, print});
const l = (id,title,description,code,source,rows,app,fields,frames) => ({id,title,description,code,source,rows,app,fields,frames});
const menu = [["Flat white","$4"],["Iced latte","$5"],["Matcha","$6"]];
const lessons = [
l("hello-python","Hello, Python!","Give Python its first instruction and watch a greeting appear on a café sign.",
['print("Hello, café!")','print("Today: flat white")','print("Enjoy your visit!")'],"Sign messages",[["Greeting","Hello, café!"],["Special","Today: flat white"],["Sign-off","Enjoy your visit!"]],"Welcome sign",[["Sign lettering","@output"]],[
f(1,"Meet your first program","A program is a list of instructions for a computer. This one writes a café sign. The first line asks Python to show the words inside the quotes. Choose Start to watch the whole program, or Next step to run one step.",0,{"text to show":"Hello, café!"}),
f(1,"Show the greeting","The instruction ~print()~ shows text. Python sends the greeting to the console. Our café sign displays that same output so a visitor can read it.",0,{"printed text":"Hello, café!"},"Hello, café!"),
f(2,"Add the special","Python moves down to the second line. It prints another message underneath the first. The quotation marks tell Python where the text starts and ends.",1,{"printed text":"Today: flat white"},"Today: flat white"),
f(3,"Finish the sign","The last instruction adds the sign-off. Python has reached the end of this program. Step back to see which message each line added.",2,{"printed text":"Enjoy your visit!"},"Enjoy your visit!")]),
l("first-ticket","Your first café ticket","Follow a drink from the café menu to a printed order ticket, one line of Python at a time.",
['drink = "Flat white"','price = 4','ticket = f"{drink} · \u0024{price}"','print(ticket)'],
"Drink menu",menu,"Order ticket",[["Drink","drink"],["Price","price","money"],["Ticket line","ticket"]],[
f(1,"Choose a drink","A program is a set of instructions. This first line gives the name ~drink~ to the text ~\"Flat white\"~. Find it in memory, then look at the drink on the ticket.",0,{drink:"Flat white"}),
f(2,"Set the price","The equals sign stores a value under a name. Python now remembers the whole number ~4~ as ~price~. The ticket preview formats it as dollars.",0,{drink:"Flat white",price:4}),
f(3,"Build the ticket","The ~f~ before the quotes lets Python insert values between braces. The drink and price become one piece of text called ~ticket~.",0,{drink:"Flat white",price:4,ticket:"Flat white · $4"}),
f(4,"Print the order","Python runs instructions from top to bottom. ~print(ticket)~ sends the finished text to the console. The café preview shows the printed order.",0,{drink:"Flat white",price:4,ticket:"Flat white · $4"},"Flat white · $4")]),
l("variables","Changing a variable","Switch a customer’s drink and watch the same name point to a new choice.",
['drink = "Matcha"','drink = "Iced latte"','print(drink)'],"Drink menu",menu,"Drink selection",[["Selected drink","drink"]],[
f(1,"Pick matcha","Quotes mark the beginning and end of text. A variable gives that text a name that your program can use.",2,{drink:"Matcha"}),
f(2,"Change the order","Assign a new value to the same variable. The menu highlight moves and the order shows the new choice.",1,{drink:"Iced latte"}),
f(3,"Read the name","Without quotes around ~drink~, Python looks up its current value. It prints the most recent choice.",1,{drink:"Iced latte"},"Iced latte")]),
l("arithmetic","Calculating a total","Price a pair of drinks and apply a café discount.",
['price = 4','total = price * 2','total = total - 1','print(total)'],"Price details",[["Flat white","$4"],["Quantity","2 cups"],["Discount","$1"]],"Bill estimate",[["Unit price","price","money"],["Payable","total","money"]],[
f(1,"Read the unit price","A number can take part in arithmetic. Store the price of one cup without quotation marks.",0,{price:4}),
f(2,"Price two cups","A star means multiplication. Python calculates four times two before it stores the result in ~total~.",1,{price:4,total:8}),
f(3,"Apply the discount","Python reads the old total, subtracts one, and replaces the stored total with seven.",2,{price:4,total:7}),
f(4,"Print the amount","The console prints the number. The bill preview adds currency formatting for the customer.",2,{price:4,total:7},"7")]),
l("strings","Personalizing a label","Clean up a customer’s name and build a cup label with formatted text.",
['name = "mina"','name = name.title()','label = f"For {name}"','print(label)'],"Order form",[["Customer","mina"],["Label prefix","For"]],"Cup label",[["Customer","name"],["Label text","label"]],[
f(1,"Read the name","A string is a piece of text. The order form supplies a lowercase name.",0,{name:"mina"}),
f(2,"Capitalize the name","The dot selects a string operation. ~title()~ returns a new string with an initial capital, and the assignment saves it.",0,{name:"Mina"}),
f(3,"Fill in the label","In a formatted string the braces insert the value of ~name~ into the surrounding text.",1,{name:"Mina",label:"For Mina"}),
f(4,"Print the label","The complete label is one string, including the space between its words.",1,{name:"Mina",label:"For Mina"},"For Mina")]),
l("comparisons","Checking availability","Compare a request with the cups available at the counter.",
['cups = 3','fits = cups >= 2','print(fits)'],"Counter stock",[["Cups available","3"],["Party size","2"]],"Booking check",[["Available cups","cups"],["Party fits","fits"]],[
f(1,"Count the cups","Store the number of cups that are ready for customers.",0,{cups:3}),
f(2,"Compare the counts","The sign ~>=~ asks whether three is at least two. Its answer is a Boolean, one of the values True and False.",1,{cups:3,fits:true}),
f(3,"Report the answer","The booking check can display the Boolean as Yes. Python prints the same value as True.",1,{cups:3,fits:true},"True")]),
l("branches","Choosing with if","Choose a cup size by testing the amount of a drink.",
['ml = 350','if ml > 300:','    size = "Large"','else:','    size = "Small"','print(size)'],"Size guide",[["Order","350 ml"],["Cutoff","300 ml"]],"Cup selector",[["Volume (ml)","ml"],["Cup size","size"]],[
f(1,"Read the volume","The order asks for 350 millilitres.",0,{ml:350}),
f(2,"Test the cutoff","~if~ checks whether its condition is true. The colon begins a block. Here 350 is greater than 300.",1,{ml:350}),
f(3,"Choose the large cup","Spaces at the start of this line group it under the if. Python takes this branch and skips the else block.",1,{ml:350,size:"Large"}),
f(6,"Show the cup size","The print line is back at the left edge, so it runs after the choice.",1,{ml:350,size:"Large"},"Large")]),
l("basket-loop","Adding up a basket","Trace each price through a for loop and watch the café receipt grow.",
['prices = [4, 5, 6]','total = 0','for price in prices:','    total += price','print(total)'],"Basket items",menu,"Basket receipt",[["Current item","price","money"],["Running total","total","money"]],[
f(1,"Read the basket","Square brackets hold an ordered list. Its three numbers are the prices of the three drinks.",-1,{prices:[4,5,6]}),
f(2,"Start at zero","Before adding any items, store zero as the running total.",-1,{prices:[4,5,6],total:0}),
f(4,"Add the flat white","The for loop takes the first price, 4. The indented ~+=~ instruction adds it to the total.",0,{prices:[4,5,6],price:4,total:4}),
f(4,"Add the iced latte","The loop returns to its header, picks 5, and runs the same addition again. The receipt now contains two drinks.",1,{prices:[4,5,6],price:5,total:9}),
f(4,"Add the matcha","The last price is 6. Adding it to 9 brings the total to 15.",2,{prices:[4,5,6],price:6,total:15}),
f(5,"Print the receipt","The list is exhausted. The first instruction outside the loop prints the final total.",-1,{prices:[4,5,6],price:6,total:15},"15")]),
l("while-loops","Refilling with while","Refill a tray until it reaches the required count.",
['cups = 0','while cups < 2:','    cups += 1','print(cups)'],"Tray settings",[["Starting cups","0"],["Target cups","2"]],"Refill tray",[["Cups ready","cups"]],[
f(1,"Start an empty tray","A zero count represents an empty tray.",0,{cups:0}),
f(2,"Check the target","A while loop tests its condition before each pass. Zero is less than two, so the body runs.",1,{cups:0}),
f(3,"Add one cup","The indented instruction increases the count by one.",1,{cups:1}),
f(3,"Fill the second spot","The next check also passes. Adding one again brings the count to two.",1,{cups:2}),
f(4,"Stop refilling","Two is no longer less than two. Python exits the loop and reports the tray count.",1,{cups:2},"2")]),
l("lists","Managing a queue","Add a drink to an ordered list, then call the first one.",
['queue = ["Mocha"]','queue.append("Chai")','first = queue[0]','print(first)'],"Incoming orders",[["Order A","Mocha"],["Order B","Chai"]],"Pickup queue",[["In line","queue"],["Call next","first"]],[
f(1,"Open the queue","A list keeps items in order. This one starts with a single drink.",0,{queue:["Mocha"]}),
f(2,"Append a drink","The append method adds Chai to the end of the same list.",1,{queue:["Mocha","Chai"]}),
f(3,"Find the first drink","Positions in a Python list start at zero. Index zero reads the first drink without removing it.",0,{queue:["Mocha","Chai"],first:"Mocha"}),
f(4,"Call the order","The console prints the drink selected from the front of the queue.",0,{queue:["Mocha","Chai"],first:"Mocha"},"Mocha")]),
l("dictionaries","Looking up stock","Store ingredient counts under names and update a single entry.",
['stock = {"oat": 2, "soy": 4}','stock["oat"] += 3','oat = stock["oat"]','print(oat)'],"Milk delivery",[["Oat milk","2 cartons"],["Soy milk","4 cartons"],["Oat delivery","+3"]],"Stock shelf",[["Cartons","stock"],["Oat available","oat"]],[
f(1,"Label each count","A dictionary connects keys to values. Here the text keys oat and soy identify two counts.",-1,{stock:{oat:2,soy:4}}),
f(2,"Add the delivery","Square brackets select the entry for oat. Only that count increases.",2,{stock:{oat:5,soy:4}}),
f(3,"Read the oat stock","Using the key retrieves the value directly. The new name oat now holds an integer.",0,{stock:{oat:5,soy:4},oat:5}),
f(4,"Report the count","The report prints the count for the requested ingredient.",0,{stock:{oat:5,soy:4},oat:5},"5")]),
l("slices","Slicing a list","Choose the next two tickets from an ordered list of orders.",
['orders = ["A", "B", "C"]','batch = orders[:2]','last = orders[-1]','print(batch)'],"Order queue",[["Position 0","A"],["Position 1","B"],["Position 2","C"]],"Prep batch",[["Queue","orders"],["Prepare now","batch"],["Last order","last"]],[
f(1,"Read the queue","The three positions are numbered 0, 1, and 2.",-1,{orders:["A","B","C"]}),
f(2,"Take two items","A slice with no start begins at zero. It stops just before position 2 and creates a new list.",1,{orders:["A","B","C"],batch:["A","B"]}),
f(3,"Look from the end","A negative index counts backward. Minus one selects the final order.",2,{orders:["A","B","C"],batch:["A","B"],last:"C"}),
f(4,"Print the batch","Printing a list displays brackets and a representation of each item.",1,{orders:["A","B","C"],batch:["A","B"],last:"C"},"['A', 'B']")]),
l("sets","Counting distinct guests","Use a set to avoid counting the same name twice.",
['visits = ("Bo", "Li", "Bo")','guests = set(visits)','count = len(guests)','print(count)'],"Visit log",[["Visit 1","Bo"],["Visit 2","Li"],["Visit 3","Bo"]],"Visitor tally",[["Visitors","guests"],["Distinct guests","count"]],[
f(1,"Read the visits","A tuple holds a fixed sequence of items. The same guest can appear more than once.",-1,{visits:{$type:"tuple",value:'("Bo", "Li", "Bo")'}}),
f(2,"Keep distinct names","A set stores each distinct value once. It has no positional order, so the names can display in either order.",2,{guests:{$type:"set",value:'{"Bo", "Li"}'}}),
f(3,"Count the set","The len function returns the number of items. Three visits came from two distinct guests.",2,{guests:{$type:"set",value:'{"Bo", "Li"}'},count:2}),
f(4,"Report the tally","The counter reads the distinct-guest total.",2,{guests:{$type:"set",value:'{"Bo", "Li"}'},count:2},"2")]),
l("functions","Defining a function","Package a pickup announcement into a reusable function.",
['def call_order():','    print("Order ready")','','call_order()'],"Pickup desk",[["Message","Order ready"],["Action","Call order"]],"Pickup board",[["Announcement","@output"]],[
f(1,"Define the action","The def keyword creates a function, a named group of instructions. Its indented body waits until the function is called.",0,{call_order:{$type:"function",value:"call_order()"}}),
f(4,"Call the function","The parentheses ask Python to enter the saved instructions. The board is waiting for the message.",1,{call_order:{$type:"function",value:"call_order()"}}),
f(2,"Announce the order","Execution moves into the indented line. It prints the pickup message, which the board displays.",0,{call_order:{$type:"function",value:"call_order()"}},"Order ready")]),
l("returns","Parameters and returns","Give a calculator the number of cups and collect the price it returns.",
['def cost(cups):','    return cups * 4','','bill = cost(3)','print(bill)'],"Order details",[["Cups","3"],["Price per cup","$4"]],"Group bill",[["Cups in call","cups"],["Bill total","bill","money"]],[
f(1,"Name the input","The parameter cups is a placeholder for the value supplied when the function is called.",0,{cost:{$type:"function",value:"cost(cups)"}}),
f(4,"Pass the cup count","Python starts the call before it can assign the result to bill. The local name cups receives 3.",0,{cups:3}),
f(2,"Calculate the return","Return sends 3 times 4 back to the caller and ends this function call.",1,{cups:3}),
f(4,"Store the bill","The call has finished. The assignment stores its result in bill. The local parameter is out of scope.",1,{bill:12}),
f(5,"Print the group price","The caller can use the returned value like any other number.",1,{bill:12},"12")]),
l("defaults","Using default arguments","Give regular customers a default greeting and override it for a guest.",
['def greet(name="friend"):','    return f"Hello, {name}!"','','welcome = greet()','welcome = greet("Mina")','print(welcome)'],"Welcome desk",[["Default name","friend"],["Guest name","Mina"]],"Welcome board",[["Greeting","welcome"]],[
f(1,"Set a default","A default supplies a parameter’s value whenever the caller leaves out that argument.",0,{greet:{$type:"function",value:"greet(name)"}}),
f(4,"Use the default","Calling greet with empty parentheses runs its return line with friend and stores the greeting.",0,{welcome:"Hello, friend!"}),
f(5,"Use a supplied name","A second call passes Mina. That value takes the place of the default for this call.",1,{welcome:"Hello, Mina!"}),
f(6,"Print the greeting","The most recent greeting is the one sent to the console.",1,{welcome:"Hello, Mina!"},"Hello, Mina!")]),
l("modules","Importing a module","Work out how many full boxes to prepare for a pastry order.",
['import math','pastries = 7','boxes = math.ceil(pastries / 3)','print(boxes)'],"Packing order",[["Pastries","7"],["Box capacity","3"]],"Packing slip",[["Pastries","pastries"],["Boxes needed","boxes"]],[
f(1,"Import math","A module groups related tools. Import makes Python’s built-in math library available under its name.",-1,{math:{$type:"module",value:"math"}}),
f(2,"Count the pastries","Seven pastries need packing.",0,{pastries:7}),
f(3,"Round up the boxes","Dividing seven by three gives a little over two. The ceil function rounds up so every pastry has a place.",1,{pastries:7,boxes:3}),
f(4,"Print the box count","The kitchen needs three boxes even though the last one is only partly full.",1,{pastries:7,boxes:3},"3")]),
l("files","Saving a shift note","Write a note to a text file, then read it back for the next shift.",
['from pathlib import Path','path = Path("shift.txt")','path.write_text("Buy oats", encoding="utf-8")','note = path.read_text(encoding="utf-8")','print(note)'],"Handover form",[["File","shift.txt"],["Message","Buy oats"]],"Shift handover",[["File name","path"],["Saved note","note"]],[
f(2,"Choose the file","The import brings in Path, a standard tool for file locations. The path names a file in the script’s working folder.",0,{path:{$type:"Path",value:"shift.txt"}}),
f(3,"Write the message","The example writes text to its simulated file, replacing any previous contents. UTF-8 specifies how the letters become bytes.",1,{path:{$type:"Path",value:"shift.txt"},"file contents":{$type:"file",value:"Buy oats"}}),
f(4,"Read the saved text","The same encoding turns the file’s bytes back into text. Python stores it under note.",1,{path:{$type:"Path",value:"shift.txt"},note:"Buy oats"}),
f(5,"Post the handover","The console shows the text that the next shift will read.",1,{path:{$type:"Path",value:"shift.txt"},note:"Buy oats"},"Buy oats")]),
l("exceptions","Recovering from errors","Handle an order quantity entered as a word.",
['entry = "two"','try:','    qty = int(entry)','except ValueError:','    qty = 1','print(qty)'],"Order form",[["Typed quantity","two"],["Fallback","1"]],"Quantity check",[["Entered text","entry"],["Accepted quantity","qty"]],[
f(1,"Read the entry","Form inputs often arrive as strings, even when the form asks for a quantity.",0,{entry:"two"}),
f(3,"Try the conversion","The try block attempts to turn the word two into an integer. This raises ValueError because int expects digits.",0,{entry:"two"}),
f(5,"Recover with a fallback","The except block matches ValueError and stores the fallback of one. The name qty now has a valid value.",1,{entry:"two",qty:1}),
f(6,"Continue the order","After the handler runs, Python continues with the next line outside it.",1,{entry:"two",qty:1},"1")]),
l("classes","Creating an object","Define a café badge and give an individual badge its own name.",
['class Badge:','    def __init__(self, name):','        self.name = name','','badge = Badge("Mina")','print(badge.name)'],"Staff record",[["Name","Mina"],["Type","Badge"]],"Staff badge",[["Badge name","badge.name"]],[
f(1,"Define a badge type","A class describes a type of object. This class includes an initializer for each new badge.",1,{Badge:{$type:"class",value:"Badge"}}),
f(5,"Create a badge","Calling Badge makes an instance and passes Mina to the initializer.",0,{name:"Mina"}),
f(3,"Attach its name","The parameter self refers to this particular instance. The dot stores a name attribute on it.",0,{"self.name":"Mina"}),
f(5,"Keep the new object","Initialization finishes and the new instance receives the name badge in the main script.",0,{"badge.name":"Mina"}),
f(6,"Read the badge","The dot reads the name belonging to this instance.",0,{"badge.name":"Mina"},"Mina")]),
l("methods","Updating an object","Give a loyalty card a method that adds a stamp.",
['class Card:','    def __init__(self):','        self.stamps = 0','    def stamp(self):','        self.stamps += 1','','card = Card()','card.stamp()','print(card.stamps)'],"Loyalty desk",[["New card","0 stamps"],["Purchase","+1 stamp"]],"Loyalty card",[["Stamps","card.stamps"]],[
f(7,"Issue a card","The class defines an initializer and a method. Creating the instance runs the initializer, setting its stamps to zero.",0,{"card.stamps":0}),
f(8,"Call the stamp method","A method is a function on a class. Calling it on card supplies that instance as self.",1,{"card.stamps":0}),
f(5,"Add the stamp","The method changes an attribute on the same object. The new count survives after the method returns.",1,{"card.stamps":1}),
f(9,"Read the card","The caller sees the updated attribute and prints it.",1,{"card.stamps":1},"1")]),
l("comprehensions","Filtering with a comprehension","Build a small menu containing only drinks priced below six dollars.",
['prices = [4, 5, 6]','deals = [p for p in prices if p < 6]','print(deals)'],"Drink menu",menu,"Value menu",[["Qualifying prices","deals","prices"]],[
f(1,"Read the menu prices","The source list contains the prices of all three drinks in menu order.",-1,{prices:[4,5,6]}),
f(2,"Keep four","A comprehension builds a list. Its for clause visits the prices. Four passes the if test, so the result under construction gains its first item.",0,{p:4,"building":[4]}),
f(2,"Keep five","Five is also less than six. It joins four in the new list.",1,{p:5,"building":[4,5]}),
f(2,"Skip six","Six fails the strict less-than test. Python finishes the comprehension and assigns the two qualifying prices to deals.",2,{prices:[4,5,6],deals:[4,5]}),
f(3,"Publish the short menu","The console prints the result. The café preview uses the prices to display the matching drinks.",-1,{prices:[4,5,6],deals:[4,5]},"[4, 5]")]),
l("generators","Pausing with yield","Release one pickup number at a time from a generator.",
['def tickets():','    yield 41','    yield 42','','stream = tickets()','current = next(stream)','current = next(stream)','print(current)'],"Pickup numbers",[["First ticket","41"],["Second ticket","42"]],"Pickup display",[["Now serving","current"]],[
f(5,"Prepare the generator","A function containing yield creates a generator when called. Its instructions wait until someone requests a value.",-1,{stream:{$type:"generator",value:"ready"}}),
f(2,"Yield the first ticket","The next call on line 6 enters the body. Yield hands 41 to the caller and suspends execution here.",0,{stream:{$type:"generator",value:"paused at line 2"}}),
f(6,"Display forty-one","The call completes and the returned ticket number is stored in current.",0,{current:41}),
f(3,"Resume the generator","The next call on line 7 resumes after the first yield. The generator reaches 42 and pauses again.",1,{current:41,stream:{$type:"generator",value:"paused at line 3"}}),
f(7,"Advance the display","The caller now stores 42. A later next call would reach the end and raise StopIteration.",1,{current:42}),
f(8,"Print the current ticket","The main script reads the latest pickup number.",1,{current:42},"42")]),
l("decorators","Decorating a function","Wrap a pickup announcement so a chime comes before the order number.",
['def chime(fn):','    def wrapped():','        print("Ding!")','        fn()','    return wrapped','','@chime','def call():','    print("Order 12")','','call()'],"Pickup cues",[["Chime","Ding!"],["Announcement","Order 12"]],"Announcement log",[["Messages","@output"]],[
f(1,"Define a decorator","A decorator takes a function and returns a replacement. Here the replacement will run an extra instruction.",-1,{chime:{$type:"function",value:"chime(fn)"}}),
f(7,"Wrap the call","The @ line applies chime to the original call function. The wrapper remembers that original function under the name fn.",-1,{fn:{$type:"function",value:"original call"}}),
f(5,"Return the wrapper","Python binds the name call to the returned wrapper. The invocation on line 11 will enter wrapped.",-1,{call:{$type:"function",value:"wrapped"}}),
f(3,"Ring first","Line 11 starts the wrapper. Its first instruction prints a chime before it calls fn.",0,{call:{$type:"function",value:"wrapped"}},"Ding!"),
f(9,"Announce the order","The wrapper’s fn() call runs the original function. The order number follows the chime in the log.",1,{fn:{$type:"function",value:"original call"}},"Order 12")]),
l("async-await","Waiting with async and await","Follow an asynchronous order from the prep queue to the pickup board.",
['import asyncio','','async def brew():','    print("Brewing")','    await asyncio.sleep(0)','    print("Ready")','','asyncio.run(brew())'],"Brew queue",[["Start","Brewing"],["Yield point","Sleep 0"],["Finish","Ready"]],"Brew monitor",[["Order updates","@output"]],[
f(3,"Define the coroutine","An async function can pause at an await. Calling brew creates a coroutine object that the event loop can drive.",-1,{brew:{$type:"function",value:"async brew()"}}),
f(8,"Start the event loop","The standard asyncio module coordinates asynchronous work. Its run function drives this coroutine to completion.",-1,{"brew task":{$type:"task state",value:"running"}}),
f(4,"Start brewing","The coroutine reaches the first print. The monitor shows the first update.",0,{"brew task":{$type:"task state",value:"running"}},"Brewing"),
f(5,"Yield control","Awaiting sleep(0) deliberately gives control back to the event loop. Other ready tasks could run before this one resumes.",1,{"brew task":{$type:"task state",value:"suspended"}}),
f(6,"Resume and finish","The event loop resumes brew, which prints Ready and reaches its end. The pickup board keeps both updates in order.",2,{"brew task":{$type:"task state",value:"finishing"}},"Ready")])
];
