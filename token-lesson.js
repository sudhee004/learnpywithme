// Each moment records the finished Python line, number of printed lines and current token.
function tokenPart({title, detail, task, hint, counter, code, starter, expected, moments, tools}) {
  const example = {code, events:moments.map(([line, count, token]) => [line, count, {token}])};
  const exercise = part(title, detail, task, hint, counter, "Waiting for the first token", expected, example, starter);
  exercise.queueTools = tools;
  return exercise;
}

const cafeTokenQueue = counterLesson("token-queue", "Run a café token queue",
  "Number the chai orders, skip a cancelled token and close the counter on time.", "Pickup board", [
    tokenPart({
      title: "Call the first three tokens",
      detail: "A for loop repeats a step for each number. Here range(1, 4) gives us 1, 2 and 3. It stops before 4. Each time, print shows one token.",
      task: "Right now the board only shows token 1. Change the second number in range so it shows tokens 1, 2 and 3. Run it again.",
      hint: "Use range(1, 4). Each time the loop runs, token holds the next number.",
      counter: "Opening orders · Tokens 1 to 3",
      code: `for token in range(1, 4):
    print(f"Token {token}")`,
      starter: `for token in range(1, 2):
    print(f"Token {token}")`,
      expected: ["Token 1","Token 2","Token 3"],
      moments: [
        [1,0,1], [2,1,1],
        [1,1,2], [2,2,2],
        [1,2,3], [2,3,3],
        [1,3,3]
      ],
      tools: ["range"]
    }),
    tokenPart({
      title: "Find the missing token",
      detail: "A customer has token 14. The board stops at 13 because range leaves out the second number we give it.",
      task: "Run the code. Change the end of the range so the board shows every token from 11 to 14.",
      hint: "Start at 11. To include 14, stop at 15. Try range(11, 15).",
      counter: "Afternoon orders · Tokens 11 to 14",
      code: `for token in range(11, 15):
    print(f"Token {token}")`,
      starter: `for token in range(11, 14):
    print(f"Token {token}")`,
      expected: ["Token 11","Token 12","Token 13","Token 14"],
      moments: [
        [1,0,11], [2,1,11],
        [1,1,12], [2,2,12],
        [1,2,13], [2,3,13],
        [1,3,14], [2,4,14],
        [1,4,14]
      ],
      tools: ["range"]
    }),
    tokenPart({
      title: "Skip a cancelled order",
      detail: "Token 2 is cancelled. We still want to serve tokens 3 and 4. Use continue to skip the rest of the steps for token 2 and move to token 3.",
      task: "Run the code. It cancels token 2 but still serves it. Add continue just below the cancellation message. Start both lines at the same place.",
      hint: "Line up continue with the print line for Cancelled. Leave the Serve line where it is.",
      counter: "Four orders · Token 2 cancelled",
      code: `for token in range(1, 5):
    if token == 2:
        print(f"Cancelled {token}")
        continue
    print(f"Serve {token}")`,
      starter: `for token in range(1, 5):
    if token == 2:
        print(f"Cancelled {token}")
    print(f"Serve {token}")`,
      expected: ["Serve 1","Cancelled 2","Serve 3","Serve 4"],
      moments: [
        [1,0,1], [2,0,1], [5,1,1],
        [1,1,2], [2,1,2], [3,2,2], [4,2,2],
        [1,2,3], [2,2,3], [5,3,3],
        [1,3,4], [2,3,4], [5,4,4],
        [1,4,4]
      ],
      tools: ["range","continue"]
    }),
    tokenPart({
      title: "Close the counter",
      detail: "The counter closes before we serve token 4. A break ends the whole loop. We stop at 4 and never reach 5.",
      task: "Run the code. Does the board show another order after closing? Change continue to break and check the board again.",
      hint: "Use continue to skip one order. Use break to stop taking orders for the day.",
      counter: "Tokens 1 to 5 · Close before serving token 4",
      code: `for token in range(1, 6):
    if token == 4:
        print("Counter closed")
        break
    print(f"Serve {token}")`,
      starter: `for token in range(1, 6):
    if token == 4:
        print("Counter closed")
        continue
    print(f"Serve {token}")`,
      expected: ["Serve 1","Serve 2","Serve 3","Counter closed"],
      moments: [
        [1,0,1], [2,0,1], [5,1,1],
        [1,1,2], [2,1,2], [5,2,2],
        [1,2,3], [2,2,3], [5,3,3],
        [1,3,4], [2,3,4], [3,4,4], [4,4,4]
      ],
      tools: ["range","break"]
    }),
    tokenPart({
      title: "Run the evening queue",
      detail: "Six customers have tokens 11 to 16. Token 12 is cancelled. The counter closes at 15. Who gets served after token 11?",
      task: "Print Serve and the token number for each order. At 12, print Cancelled 12 and skip that order. At 15, print Counter closed and stop the loop.",
      hint: "Start with for token in range(11, 17):. Use continue for 12 and break for 15. Put the Serve line inside the loop, after both checks.",
      counter: "Tokens 11 to 16 · Cancel 12 · Close at 15",
      code: `for token in range(11, 17):
    if token == 12:
        print(f"Cancelled {token}")
        continue
    if token == 15:
        print("Counter closed")
        break
    print(f"Serve {token}")`,
      starter: ``,
      expected: ["Serve 11","Cancelled 12","Serve 13","Serve 14","Counter closed"],
      moments: [
        [1,0,11], [2,0,11], [5,0,11], [8,1,11],
        [1,1,12], [2,1,12], [3,2,12], [4,2,12],
        [1,2,13], [2,2,13], [5,2,13], [8,3,13],
        [1,3,14], [2,3,14], [5,3,14], [8,4,14],
        [1,4,15], [2,4,15], [5,4,15], [6,5,15], [7,5,15]
      ],
      tools: ["range","continue","break"]
    })
  ]);
