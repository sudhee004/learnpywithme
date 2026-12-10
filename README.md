# Python Learner

Learn Python at a neighbourhood café. Follow a line of code and see what changes on the counter or pickup board. The free course has 25 lessons across six chapters. Three lessons have a live editor with five hands-on parts each. The other 22 use guided examples. Use the chapter and lesson numbers to find your place in the course outline or search for a number such as `1.2`.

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

In [4.1 Defining a function](http://127.0.0.1:4177/#functions), write a chai announcement once and call it twice. Try leaving off the brackets, repair an indentation error, then write your own lemon tea announcement. Each part saves your draft in this browser. A part counts as solved when your run meets its exercise goal.

## Lesson controls

Choose **Worked example** for a guided version. **Start** plays it from the beginning. After running your own code, use the execution arrows to see which line ran and what the board showed at that moment.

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

`course.js` lists the chapters and lessons. `counter-lessons.js` contains the hands-on lessons. Each run starts a fresh browser worker using the bundled [Pyodide 0.27.7 runtime](https://github.com/pyodide/pyodide/releases/tag/0.27.7). See the [runtime licence](vendor/pyodide/LICENSE) and [Inter font licence](Inter-LICENSE.txt).
