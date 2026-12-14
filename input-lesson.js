// Each worked example uses a sample order. In Your turn the same ticket rules
// apply to the customer's own replies, including on the second and later runs.
function inputTicketLines(replies, price) {
  const [drink, count] = replies;
  if (!drink.trim()) return [];
  if (count === undefined) return [drink];
  const quantity = count.trim();
  if (!/^\+?\d+$/.test(quantity) || Number(quantity) < 1) return [];
  if (price === undefined) return [drink + " x " + count];
  const cups = Number(quantity);
  return [drink + " x " + cups, "Total: Rs " + cups * price];
}

function chaiInputPart({title, detail, task, hint, sample, price, starter, firstReplies = sample}) {
  const [drink, count] = sample;
  const rows = [['drink = input("Drink? ")', {drink}]];
  if (count === undefined) {
    rows.push(["print(drink)"]);
  } else {
    if (price === undefined) {
      rows.push(['cups = input("Cups? ")', {cups:count}]);
    } else {
      rows.push(['cups = int(input("Cups? "))', {cups:Number(count)}]);
      rows.push(["total = cups * " + price, {total:Number(count) * price}]);
    }
    rows.push(['print(f"{drink} x {cups}")']);
    if (price !== undefined) rows.push(['print(f"Total: Rs {total}")']);
  }
  const example = linearExample(rows);
  const counter = price === undefined ? "Takeaway counter · Drink order" : "Rate card · Rs " + price + " per cup";
  const exercise = part(title, detail, task, hint, counter, "Waiting for the customer’s order",
    inputTicketLines(sample, price), example, starter ?? example.code);
  exercise.orderInput = {sample, firstReplies, price};
  return exercise;
}

const chaiInputOrder = counterLesson("chai-input", "Take a chai order with input()",
  "Read a customer’s replies, count the cups and print the amount to pay.", "Chai order ticket", [
    chaiInputPart({
      title:"Ask for the drink",
      detail:"The slip always says Plain chai, even when Meera asks for ginger chai. input() reads the customer’s reply as text. The name drink stores that text.",
      task:'Replace "Plain chai" in the code with input("Drink? "). Type the drink you want in Customer replies and choose Run my code. Try another name and run the same code again.',
      hint:'The first line should read drink = input("Drink? "). The second line prints the reply.',
      sample:["Ginger chai"], starter:'drink = "Plain chai"\nprint(drink)'
    }),
    chaiInputPart({
      title:"Ask how many cups",
      detail:"The first input() reads the drink. The second reads the cup count. Even when the customer types 2, this reply is still text. That is enough to print it on the slip.",
      task:'Replace "1" with a second input() that asks "Cups? ". Enter your drink and number of cups in the two reply boxes. Run your code and read the slip.',
      hint:'Use cups = input("Cups? "). The f-string already puts the two replies on one line.',
      sample:["Masala chai","2"],
      starter:'drink = input("Drink? ")\ncups = "1"\nprint(f"{drink} x {cups}")'
    }),
    chaiInputPart({
      title:"Calculate the bill",
      detail:"One cup costs Rs 15. int() turns the reply into a whole number so Python can multiply. Two cups cost Rs 30. A different count changes the bill.",
      task:"The first two lines read the order and convert the count. Replace the zero in total = 0 with cups * 15. Run it with two cups, then change the reply to three and run again.",
      hint:"Write total = cups * 15. To check the calculation, three cups should cost Rs 45.",
      sample:["Masala chai","2"], price:15,
      starter:'drink = input("Drink? ")\ncups = int(input("Cups? "))\ntotal = 0\nprint(f"{drink} x {cups}")\nprint(f"Total: Rs {total}")'
    }),
    chaiInputPart({
      title:"Fix a reply Python cannot count",
      detail:'A customer says "two". int() can read the digits in "2", but cannot turn the word "two" into a number. The cashier can correct the reply and run the same program again.',
      task:'Leave the reply as "two" for your first run. Find the ValueError on line 2. Change the cup reply to 2 and run again. Check that the ticket now says Rs 30.',
      hint:'The code already converts the reply. Change the customer’s answer in Number of cups. Type 2 without quote marks.',
      sample:["Elaichi chai","2"], firstReplies:["Elaichi chai","two"], price:15
    }),
    chaiInputPart({
      title:"Write a fresh takeaway ticket",
      detail:"At the evening counter a cup costs Rs 20. Read both replies, work out the bill and print a two-line ticket. The next customer can use the same program.",
      task:'Write the program yourself. Read the drink, read the cups as a whole number, and multiply by 20. Print the order as “Lemon chai x 3” and the amount as “Total: Rs 60” for the sample replies. Then try your own order.',
      hint:'Start with drink = input("Drink? ") and cups = int(input("Cups? ")). Calculate total = cups * 20. Use print(f"{drink} x {cups}") and print(f"Total: Rs {total}").',
      sample:["Lemon chai","3"], price:20, starter:""
    })
  ]);
