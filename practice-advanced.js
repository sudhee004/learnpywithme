"use strict";

practiceProblems.push(
  {
    id:"budget-thali", lesson:"comprehensions", kind:"fix", title:"Include the Rs 80 meal",
    task:"The notice says “Meals at Rs 80 or less”. Fix the list comprehension so the Rs 80 meal appears. Keep the prices in their original order.",
    starter:`prices = [65, 95, 80, 75]
offers = [p for p in prices if p < 80]
print(offers)`,
    expected:["[65, 80, 75]"], hint:"The sign < leaves out the limit. Use <= to include it.",
    solution:`prices = [65, 95, 80, 75]
offers = [p for p in prices if p <= 80]
print(offers)`, tools:["comprehension"]
  },
  {
    id:"short-routes", lesson:"comprehensions", kind:"write", title:"Find the short routes",
    task:"The bus routes are 6, 12, 4 and 15 km long. Make a list of these distances. Use a list comprehension to keep just the distances below 10 km. Print the new list.",
    starter:"", expected:["[6, 4]"], hint:"Use one pair of square brackets. Pick each distance with for and keep it with if.",
    solution:`routes = [6, 12, 4, 15]
short = [km for km in routes if km < 10]
print(short)`, tools:["comprehension"]
  },
  {
    id:"repeated-token", lesson:"generators", kind:"fix", title:"Move to the next token",
    task:"Two customers keep getting token 31. Use next() twice on the same generator so the second customer gets 32.",
    starter:`def tokens():
    yield 31
    yield 32

queue = tokens()
print(next(queue))
print(next(tokens()))`,
    expected:["31","32"], hint:"Calling tokens() again starts from the first token. Reuse queue on the last line.",
    solution:`def tokens():
    yield 31
    yield 32

queue = tokens()
print(next(queue))
print(next(queue))`, tools:["yield","next"]
  },
  {
    id:"platform-updates", lesson:"generators", kind:"write", title:"Show one train update at a time",
    task:"Write a generator that gives “Arriving” first and “At platform” next. Make one generator object. Call next() twice and print each update on its own line.",
    starter:"", expected:["Arriving","At platform"], hint:"Use yield twice in a function. Call the function once, save that result and pass it to next().",
    solution:`def updates():
    yield "Arriving"
    yield "At platform"

train = updates()
print(next(train))
print(next(train))`, tools:["yield","next"]
  },
  {
    id:"missing-announcement", lesson:"decorators", kind:"fix", title:"Play the announcement after the bell",
    task:"The decorator prints the bell but the order number is missing. Fix the line inside wrapped so it runs the original function after the bell.",
    starter:`def ring(fn):
    def wrapped():
        print("Ding!")
        fn
    return wrapped

@ring
def announce():
    print("Order 8")

announce()`,
    expected:["Ding!","Order 8"], hint:"The name fn points to the original function. Add round brackets to call it.",
    solution:`def ring(fn):
    def wrapped():
        print("Ding!")
        fn()
    return wrapped

@ring
def announce():
    print("Order 8")

announce()`, tools:["decorator"]
  },
  {
    id:"parcel-ready", lesson:"decorators", kind:"write", title:"Add a collection reminder",
    task:"Write a function that prints “Parcel 12”. Use a decorator to add “Bring your ID” after the original message. Call the decorated function once.",
    starter:"", expected:["Parcel 12","Bring your ID"], hint:"Inside the wrapper, call the original function first and print the reminder next. Return the wrapper itself. Use @ above the parcel function.",
    solution:`def remind(fn):
    def wrapped():
        fn()
        print("Bring your ID")
    return wrapped

@remind
def parcel():
    print("Parcel 12")

parcel()`, tools:["decorator"]
  },
  {
    id:"brewing-order", lesson:"async-await", kind:"fix", title:"Show the brewing steps in order",
    task:"The board says Ready before the tea is brewed. Use await to finish the brewing step before printing Ready. Keep the pause inside brew().",
    starter:`import asyncio

async def brew():
    await asyncio.sleep(0)
    print("Brewing")

async def order():
    print("Ready")
    await brew()

asyncio.run(order())`,
    expected:["Brewing","Ready"], hint:"Move await brew() above the Ready line. Keep both lines inside order().",
    solution:`import asyncio

async def brew():
    await asyncio.sleep(0)
    print("Brewing")

async def order():
    await brew()
    print("Ready")

asyncio.run(order())`, tools:["async","await"]
  },
  {
    id:"bus-status", lesson:"async-await", kind:"write", title:"Update the bus display",
    task:"Write an async function that prints “Boarding”, pauses with await asyncio.sleep(0), then prints “Departed”. Start it with asyncio.run().",
    starter:"", expected:["Boarding","Departed"], hint:"Import asyncio. Start your function with async def. Inside the function put the await line between the two print lines.",
    solution:`import asyncio

async def bus():
    print("Boarding")
    await asyncio.sleep(0)
    print("Departed")

asyncio.run(bus())`, tools:["async","await"]
  }
);
