# Python Learner

Learn Python at a neighbourhood café. Follow a line of code and see what changes on the counter or pickup board. The free course has 33 lessons across six chapters. Six lessons have a live editor with five hands-on parts each. The other 27 use guided examples. Use the chapter and lesson numbers to find your place in the course outline or search for a number such as `1.2`.

## Run locally

For the live Python editor, serve the project on localhost. The course bundles its scripts, font and Python runtime, so it can run offline. With Python 3 installed, run the following from the project directory.

```sh
python -m http.server 4177 --bind 127.0.0.1
```

Open [the local course](http://127.0.0.1:4177/) in your browser and keep the server running while you learn. The HTTP address enables the editor to run Python. Opening `index.html` directly lets you read the worked examples. On Windows, you can use `py` in place of `python`.

## Try your first program

1. Open [Hello, Python!](http://127.0.0.1:4177/#hello-python) and select **Your turn**.
2. Type `print("Good morning!")` in **Your Python code**. Try adding your own name between the quotes.
3. Choose **Run my code**. Your exact words appear on the **Welcome board** and in **Console output**. On a phone, **View my board** jumps to your result. The **Order slip** shows the target for the exercise.
4. Try leaving out the closing quote and run it again. Read the Python error, choose **Go to error line**, fix the line, and rerun it. **Hint** offers help for the current exercise.

Python accepts a space between `print` and its opening bracket. If a phone adds spaces at the start of simple print or assignment lines, the editor can ignore them for that run and shows a note. Functions and loops keep Python’s usual block indentation.

In [1.2 Your first chai ticket](http://127.0.0.1:4177/#first-ticket), put a drink and its price on a takeaway ticket, change a chai order to filter coffee, fix a misspelt name, and write a fresh ticket for lemon tea. **View my ticket** takes you to the receipt printed by your own code.

In [1.3 Changing a variable](http://127.0.0.1:4177/#variables), update Meera’s chai order and see which drink the counter should serve. Print before and after the change, fix a line that compares instead of assigning, then write Ravi’s order yourself.

In [1.10 Take a chai order with input()](http://127.0.0.1:4177/#chai-input), write the Python code and fill in **Customer replies** before choosing **Run my code**. Each `input()` reads the next reply as text. Convert the cup count with `int()`, print the bill, correct a reply such as `two`, then write an evening ticket yourself. Change either reply and rerun the same program to see the new ticket.

In [2.5 Run a café token queue](http://127.0.0.1:4177/#token-queue), number the orders with `range()`, skip a cancelled token with `continue` and close the counter with `break`. Run your own evening queue and follow each printed message on the pickup board.

In [4.1 Defining a function](http://127.0.0.1:4177/#functions), write a chai announcement once and call it twice. Try leaving off the brackets, repair an indentation error, then write your own lemon tea announcement. Each part saves your draft in this browser. A part counts as solved when your run meets its exercise goal.

## Collections in Python foundations

Each collection lesson starts with a definition and uses five read-only worked examples. Choose an example on the timeline to inspect it. Use **Next line** and **Previous line** to follow one instruction at a time. Press **Start** to play the whole lesson and see the highlighted code, stored values, and café display change together.

| Lesson | What the examples show |
| --- | --- |
| [1.6 Lists](http://127.0.0.1:4177/#lists) | Keep drinks in order, add a second chai, and change an item in the queue. |
| [1.7 Tuples](http://127.0.0.1:4177/#tuples) | Keep a snack and drink together, unpack the pair, and make a new combo when an order changes. |
| [1.8 Dictionaries](http://127.0.0.1:4177/#dictionaries) | Find the count under a milk name, record a delivery, and handle a missing key. |
| [1.9 Sets](http://127.0.0.1:4177/#sets) | Record each guest once, check whether a card number is present, and combine the guests from two shifts. |

### Classes and objects

In [5.3 Creating an object](http://127.0.0.1:4177/#classes), make a badge for Mina. In [5.4 Updating an object](http://127.0.0.1:4177/#methods), add a stamp to a loyalty card. In [5.5 Inheritance in a takeaway order](http://127.0.0.1:4177/#inheritance), reuse the regular chai price and add ₹5 for packing. Select **Start** to watch the example or **Next step** to read at your own pace.

Search **OOP** in the course outline to see the object lessons together. The remaining examples in Chapter 5 cover the following topics.

| Learn lesson | What to watch |
| --- | --- |
| [5.6 Encapsulation](http://127.0.0.1:4177/#encapsulation) | A wallet pays ₹20 for chai and declines a ₹15 snack when only ₹10 is left. |
| [5.7 Polymorphism](http://127.0.0.1:4177/#polymorphism) | The same method call prints different receipts for cash and UPI. |
| [5.8 Abstraction](http://127.0.0.1:4177/#abstraction) | An abstract class sets a brewing rule. The chai class supplies the method. |
| [5.9 Interfaces](http://127.0.0.1:4177/#interfaces) | A token board has the method a display needs. Python’s `Protocol` describes that method for a type checker. |

## Practice

Open [Practice](http://127.0.0.1:4177/#practice) for 66 questions across all 33 lessons. Each lesson has a **Fix the code** question followed by **Write it yourself**. Choose a chapter, search for a topic or lesson number, or use **Practise this lesson** in Learn. The chapter counts show how many questions you have solved.

Type Python and choose **Run my code** or press Ctrl+Enter (Cmd+Enter on Mac). Compare **Your output** with **Expected output**. If Python reports an error, go to the line and try again. **Hint** and **Show solution** open only when you choose them. For multi-line code, use **Indent** or **Outdent** to adjust the current line. Questions check the printed answer and, where relevant, look for the Python feature being taught. These checks are learning aids and do not prove that a solution handles every possible input.

In [Read a number of cups](http://127.0.0.1:4177/#practice/lassi-count), change the customer replies and run the same code again. File exercises use a temporary browser file system that starts fresh on every run. For the async exercises, the editor runs a top-level `asyncio.run(job())` on the browser's existing event loop using `await`.

Drafts and solved questions stay in this browser when local storage is available. You can revisit a question and try another answer. Practice uses the same bundled Python runner as Learn.

## Lesson controls

Open [Beginner cheatsheets](http://127.0.0.1:4177/#cheatsheets) for 12 topics and 45 entries, or [Intermediate cheatsheets](http://127.0.0.1:4177/#cheatsheets/intermediate) for eight topics and 35 entries. Select a level and search by topic, Python word or sheet number. Each entry includes an example, its result and a common mistake. Related Learn links use the existing course numbers. Intermediate sheets include the extra files or terminal commands needed for examples such as importing your own module and testing a bill.

[Advanced cheatsheets](http://127.0.0.1:4177/#cheatsheets/advanced) add eight topics and 36 entries, ending with a tested café order API. At the bottom of each sheet, **Previous** and **Next** open adjacent topics across all three levels. The centre link opens the current level’s index.

The header saves an English, Kannada or Hindi language preference in this browser. Course text is currently in English.

Learn, Practice and Cheatsheets fade between workspaces. Switching back restores the current lesson step and draft. The motion control and your system’s reduced-motion setting can both turn off the fade.

Hover over, focus or tap **Challenges** or **Progress** for a preview of those sections.

**Start** plays the prepared walkthrough from the beginning. In an editable lesson, choose **Worked example** to explore that walkthrough or **Your turn** to write Python. **Run my code** executes the text in the editor. After a run, use the execution arrows to see which line ran and what the board showed at that moment.

| Control | What it does |
| --- | --- |
| Start | Plays the selected lesson from its first step. Completion is saved in this browser and the final frame stays visible. |
| Restart | Immediately plays the lesson from the beginning, including when paused. |
| Pause / Resume | Holds the current frame, then continues with its remaining time. |
| Speed | Sets the playback rate to 0.25×, 0.5×, 0.75×, or 1×. At 1× each frame lasts 1.6 seconds. |
| − / + | Zooms the lesson diagram out or in. Scroll inside the diagram to inspect an enlarged view. |
| Full screen | Expands the workspace. Use the same button to exit. |
| Back, Next step, or timeline | Selects a step manually. The course outline lets you jump to another lesson. |

Use the left and right arrow keys to step through a lesson, `R` to restart playback, and `/` to find a lesson. On smaller screens, the controls are pinned to the bottom. Light and dark themes and a reduced-motion setting are available.

## Project files

The Practice questions are in `practice-problems.js`, `practice-foundations.js`, `practice-decisions.js`, `practice-functions.js`, `practice-objects.js` and `practice-advanced.js`. The editor and feedback are in `practice.js`. With Python and Node.js installed, run `python -m unittest discover -s tests` to check lesson examples, Practice answers and runner behaviour.

`course.js` lists the chapters and lessons. `counter-lessons.js`, `input-lesson.js` and `token-lesson.js` contain the editable lessons. `collection-lessons.js` defines the shared walkthrough format and the tuple examples. The list, dictionary and set examples each have their own lesson file. Choosing **Run my code** starts a fresh browser worker using the bundled [Pyodide 0.27.7 runtime](https://github.com/pyodide/pyodide/releases/tag/0.27.7). See the [runtime licence](vendor/pyodide/LICENSE) and [Inter font licence](Inter-LICENSE.txt).
