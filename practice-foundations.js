"use strict";

// Continue the first three topics without changing existing question IDs or drafts.
practiceProblems.push(
  {
    id:"three-chais", lesson:"arithmetic", kind:"fix", title:"Charge for three cups",
    task:"One chai costs Rs 15. The bill adds the cup count to the price. Use multiplication to charge for three cups.",
    starter:'price = 15\ncups = 3\ntotal = price + cups\nprint(total)',
    expected:["45"], hint:"A star means multiply. Use it between price and cups.",
    solution:'price = 15\ncups = 3\ntotal = price * cups\nprint(total)', tools:["multiply"]
  },
  {
    id:"parcel-discount", lesson:"arithmetic", kind:"write", title:"Apply the coupon once",
    task:"Buy four lunch parcels at Rs 50 each. Multiply to find the bill, subtract one Rs 20 coupon and print the amount to pay as a number.",
    starter:"", expected:["180"], hint:"Save the cost of all four parcels first. Take Rs 20 off the whole bill.",
    solution:'price = 50\nparcels = 4\ntotal = price * parcels\ntotal = total - 20\nprint(total)', tools:["multiply","subtract"]
  },
  {
    id:"capitalise-label", lesson:"strings", kind:"fix", title:"Fix Meera’s cup label",
    task:"The cup still says meera. The title() method gives you new text. Save that text before you print the label.",
    starter:'name = "meera"\nname.title()\nprint(f"For {name}")',
    expected:["For Meera"], hint:"Put name = before name.title() to keep the new spelling.",
    solution:'name = "meera"\nname = name.title()\nprint(f"For {name}")', tools:["title"]
  },
  {
    id:"library-card", lesson:"strings", kind:"write", title:"Make a library card",
    task:"Start with the name “asha rao” in small letters. Use title() to give each word a capital letter. Put that name in an f-string to print the card.",
    starter:"", expected:["Member: Asha Rao"], hint:"Save name.title() in a variable. Put its name inside curly brackets in the f-string.",
    solution:'name = "asha rao"\nname = name.title()\ncard = f"Member: {name}"\nprint(card)', tools:["title","format"]
  },
  {
    id:"second-drink", lesson:"lists", kind:"fix", title:"Find the second drink",
    task:"Two drinks are waiting. Fix the list position so the board calls the second drink without an IndexError.",
    starter:'queue = ["Chai", "Lassi"]\nsecond = queue[2]\nprint(second)',
    expected:["Lassi"], hint:"The first drink is at position 0. The second is at position 1.",
    solution:'queue = ["Chai", "Lassi"]\nsecond = queue[1]\nprint(second)', tools:["list","index"]
  },
  {
    id:"snack-queue", lesson:"lists", kind:"write", title:"Add a late order",
    task:"Make a list with Idli and Dosa, in that order. Use append() to add Vada. Print the number of orders, then the new third order on a separate line.",
    starter:"", expected:["3","Vada"], hint:"Use len() for the count. The third item is at position 2.",
    solution:'orders = ["Idli", "Dosa"]\norders.append("Vada")\nprint(len(orders))\nprint(orders[2])', tools:["list","append","len","index"]
  },
  {
    id:"one-parcel", lesson:"tuples", kind:"fix", title:"Count one parcel",
    task:"The counter counts the letters in Dosa. Change the first line to a tuple with one item so len() counts one parcel.",
    starter:'parcel = ("Dosa")\ncount = len(parcel)\nprint(count)',
    expected:["1"], hint:"A one-item tuple needs a comma after the item, inside the brackets.",
    solution:'parcel = ("Dosa",)\ncount = len(parcel)\nprint(count)', tools:["tuple","len"]
  },
  {
    id:"unpack-combo", lesson:"tuples", kind:"write", title:"Split a breakfast combo",
    task:"Put Poha and Chai in a tuple. Unpack the pair into two names in one line. Print the snack for the kitchen and the drink for the tea counter.",
    starter:"", expected:["Kitchen: Poha","Tea counter: Chai"], hint:"If the pair is called combo, write snack, drink = combo. Print each label with its value.",
    solution:'combo = ("Poha", "Chai")\nsnack, drink = combo\nprint(f"Kitchen: {snack}")\nprint(f"Tea counter: {drink}")', tools:["tuple","unpack"]
  },
  {
    id:"missing-milk", lesson:"dictionaries", kind:"fix", title:"Look up a missing milk",
    task:"The fridge list has no almond milk entry. Use get() to show “Ask the kitchen” for a missing key and keep the other counts as they are.",
    starter:'stock = {"oat": 3, "soy": 2}\nanswer = stock["almond"]\nprint(answer)',
    expected:["Ask the kitchen"], hint:'Give get() two things, the key "almond" and the text to use if the key is missing.',
    solution:'stock = {"oat": 3, "soy": 2}\nanswer = stock.get("almond", "Ask the kitchen")\nprint(answer)', tools:["dict","get"]
  },
  {
    id:"bakery-stock", lesson:"dictionaries", kind:"write", title:"Update the bakery stock",
    task:"Make a dictionary with 5 buns and 3 rolls. Add 4 to the bun count using its key. Print the new bun count and the unchanged roll count on separate lines.",
    starter:"", expected:["9","3"], hint:'Use stock["buns"] += 4 to add to the old count. Read the other count with its own key.',
    solution:'stock = {"buns": 5, "rolls": 3}\nstock["buns"] += 4\nprint(stock["buns"])\nprint(stock["rolls"])', tools:["dict","index","add-value"]
  },
  {
    id:"guest-count", lesson:"sets", kind:"fix", title:"Count each guest once",
    task:"Card 21 was used twice. Make a set from the visits before counting, so each guest counts only once.",
    starter:'visits = [21, 22, 21, 23]\nguests = visits\nprint(len(guests))',
    expected:["3"], hint:"set(visits) keeps one copy of each card number.",
    solution:'visits = [21, 22, 21, 23]\nguests = set(visits)\nprint(len(guests))', tools:["set","len"]
  },
  {
    id:"sports-club", lesson:"sets", kind:"write", title:"Combine two teams",
    task:"Badminton has player numbers 2, 3 and 5. Cricket has 3, 5 and 8. Make two sets. Use union() to combine them and print the total number of different players.",
    starter:"", expected:["4"], hint:"Use a set for each team. Call union() on the first set with the second, then use len().",
    solution:'badminton = {2, 3, 5}\ncricket = {3, 5, 8}\nplayers = badminton.union(cricket)\nprint(len(players))', tools:["set","union","len"]
  },
  {
    id:"lassi-count", lesson:"chai-input", kind:"fix", title:"Read a number of cups",
    task:"Each cup costs Rs 25. The code repeats the cup count as text. Convert the second reply to a whole number before multiplying. Try a different order too.",
    starter:'drink = input("Drink? ")\ncups = input("Cups? ")\ntotal = cups * 25\nprint(f"{drink} x {cups}")\nprint(f"Total: Rs {total}")',
    expected:["Lassi x 2","Total: Rs 50"], hint:"Wrap the second input() in int(). The first input() should stay as text.",
    solution:'drink = input("Drink? ")\ncups = int(input("Cups? "))\ntotal = cups * 25\nprint(f"{drink} x {cups}")\nprint(f"Total: Rs {total}")',
    order:{sample:["Lassi","2"],price:25},tools:["input","int","multiply"]
  },
  {
    id:"fresh-juice", lesson:"chai-input", kind:"write", title:"Take a juice order",
    task:"A cup of juice costs Rs 40. Use input() twice to read the drink and the number of cups. Convert the count with int(), multiply by 40 and print a two-line bill. Change the replies to check your program.",
    starter:"", expected:["Lime juice x 3","Total: Rs 120"], hint:"Read the drink first, then the count. Use an f-string for each line. Follow the spaces in the sample bill.",
    solution:'drink = input("Drink? ")\ncups = int(input("Cups? "))\ntotal = cups * 40\nprint(f"{drink} x {cups}")\nprint(f"Total: Rs {total}")',
    order:{sample:["Lime juice","3"],price:40},tools:["input","int","multiply"]
  }
);
