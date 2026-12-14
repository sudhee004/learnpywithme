# Python Programming: 30-Day Study Notes

**From Absolute Beginner to Intermediate / Introductory Advanced**
*A textbook-style guide for CSE students preparing for Python developer interviews*

---

## How to Use These Notes

- **Time plan (3 hours/day):** 45 min reading notes → 60 min typing every example yourself → 45 min practice questions → 30 min coding exercises.
- **Type the code. Do not copy-paste.** Typing builds muscle memory.
- **Try before you peek.** Attempt each practice question and exercise before reading the answer.
- **Revise.** Read the "Revision Summary" of earlier days every morning before starting a new day.
- **All code is Python 3** (tested with Python 3.10 or newer).

### Delivery Plan

| Part | Days | Content |
|------|------|---------|
| **Part 1 (this file)** | 1–7 | Fundamentals + Week 1 mini project |
| Part 2 | 8–14 | Strings, lists, tuples, sets, dicts, functions + Contact Manager |
| Part 3 | 15–21 | Comprehensions, exceptions, files, JSON/CSV, modules, OOP + Bank project |
| Part 4 | 22–28 | Generators, decorators, SQLite, APIs, testing, venv/Git, DSA |
| Part 5 | 29–30 + reference | Final project, assessment, cheat sheets, 50 + 30 problems, next steps |

> The full **Table of Contents** below lists all 30 days so you can see the whole roadmap. Days 8–30 will be delivered in the next parts.

---

## Table of Contents

### Front Matter
- How to Use These Notes
- Glossary of Important Python Terms (Part 1 edition; extended in Part 5)

### Week 1: Python Fundamentals
- **Day 1:** Introduction to Python
- **Day 2:** Variables and Data Types
- **Day 3:** Operators
- **Day 4:** User Input and Type Conversion
- **Day 5:** Conditional Statements
- **Day 6:** Loops
- **Day 7:** Week 1 Revision and Mini Project (Student Marks Calculator)

### Week 2: Data Structures and Functions
- **Day 8:** Strings
- **Day 9:** Lists
- **Day 10:** Tuples and Sets
- **Day 11:** Dictionaries
- **Day 12:** Functions
- **Day 13:** Advanced Function Basics
- **Day 14:** Week 2 Revision and Mini Project (Contact Management System)

### Week 3: Intermediate Python
- **Day 15:** Comprehensions
- **Day 16:** Exception Handling
- **Day 17:** File Handling
- **Day 18:** JSON and CSV
- **Day 19:** Modules and Packages
- **Day 20:** OOP Fundamentals
- **Day 21:** OOP Advanced Concepts and Project (Bank Management System)

### Week 4: Advanced Fundamentals and Real-World Python
- **Day 22:** Iterators and Generators
- **Day 23:** Decorators and Advanced Functions
- **Day 24:** Database Programming with SQLite
- **Day 25:** APIs and HTTP
- **Day 26:** Debugging and Testing
- **Day 27:** Virtual Environments and Git
- **Day 28:** Data Structures and Algorithms
- **Day 29:** Final Python Project
- **Day 30:** Final Assessment

### Final Reference Chapters (Part 5)
- Complete Python Cheat Sheet
- Built-in Functions Reference
- String / List / Dictionary / Set Methods
- Common Python Errors and Solutions
- Python Interview Questions and Answers
- 50 Beginner Coding Problems with Solutions
- 30 Intermediate Coding Problems with Solutions
- Project Ideas for a Beginner Python Developer
- Recommended Next Steps (FastAPI, Django, NumPy, Pandas, Scikit-learn, PyTorch, Generative AI)
- Full Glossary
- Syllabus Coverage Verification

---

## Glossary of Important Terms (Part 1 Edition)

| Term | Simple Meaning |
|------|----------------|
| **Program** | A set of instructions that tells the computer what to do. |
| **Source code** | The text you write in a `.py` file. |
| **Interpreter** | A tool that reads your Python code and runs it line by line. |
| **Syntax** | The grammar rules of a language. Breaking them causes a `SyntaxError`. |
| **Variable** | A name that points to a value stored in memory. |
| **Data type** | The kind of value: number, text, True/False, etc. |
| **Literal** | A value written directly in code, like `10` or `"hello"`. |
| **Expression** | Code that produces a value, like `2 + 3`. |
| **Statement** | A complete instruction, like `x = 5`. |
| **Operator** | A symbol that performs an action on values, like `+` or `==`. |
| **Operand** | A value that an operator works on. In `2 + 3`, both 2 and 3 are operands. |
| **Boolean** | A value that is either `True` or `False`. |
| **Type casting / conversion** | Changing a value from one type to another, like `int("5")`. |
| **Indentation** | Spaces at the start of a line. Python uses them to group code. |
| **Block** | A group of indented lines that belong together. |
| **Condition** | An expression that gives `True` or `False`. |
| **Loop** | Code that repeats. |
| **Iteration** | One round of a loop. |
| **Iterable** | Something you can loop over (a string, a range, a list). |
| **Traceback** | The error report Python prints when something goes wrong. |
| **Escape sequence** | A special character inside a string, like `\n` for a new line. |
| **Truthy / Falsy** | Values that act like `True` or `False` inside conditions. |
| **Mutable / Immutable** | Can / cannot be changed after creation. |
| **Object** | Everything in Python is an object: a value with a type. |

---

# WEEK 1: PYTHON FUNDAMENTALS

---

# DAY 1: INTRODUCTION TO PYTHON

## 1.1 Learning Objectives

By the end of today you will be able to:

1. Explain what Python is and why it is popular.
2. Describe Python's history and key features.
3. List major areas where Python is used.
4. Install Python and VS Code.
5. Run Python programs from the terminal, the interactive shell, and VS Code.
6. Use `print()`, comments, and indentation correctly.
7. Understand the basic syntax rules.

---

## 1.2 What is Python?

**Simple definition:** Python is a **high-level, general-purpose programming language**. You use it to give instructions to a computer.

Let us break that sentence into plain English:

- **Programming language:** A way to write instructions that a computer can follow.
- **High-level:** It looks close to human English. You do not worry about memory addresses or hardware details.
- **General-purpose:** It is not limited to one job. You can build websites, analyse data, automate boring work, create AI models, and more.
- **Interpreted:** Python code is run line by line by a program called the **interpreter**. You do not have to "compile" it into a separate file first.

**Why do we use it?** Python is easy to read and write. A task that takes 20 lines in another language may take 5 lines in Python. This lets you focus on solving problems instead of fighting syntax.

**Real-world example:** Instagram's backend, parts of YouTube, Dropbox, Netflix's recommendation tooling, and most AI/ML research code are written in Python.

### A quick taste

```python
print("Hello, World!")
```

**Output:**
```
Hello, World!
```

Compare with Java, where the same task needs a class, a `main` method, and more. That is one reason beginners love Python.

---

## 1.3 History of Python

| Year | Event |
|------|-------|
| Late 1980s | **Guido van Rossum**, a Dutch programmer, starts designing Python during Christmas 1989. |
| 1991 | Python 0.9.0 is released publicly. |
| 1994 | Python 1.0 is released. |
| 2000 | Python 2.0 is released (list comprehensions, garbage collection). |
| 2008 | Python 3.0 is released. It is **not backward compatible** with Python 2. |
| 2020 | Python 2 officially reaches end of life. Everyone should use Python 3. |
| Today | Python 3.x is one of the most used languages in the world. |

**Fun fact:** The name does **not** come from the snake. Guido was a fan of the British comedy show *Monty Python's Flying Circus*.

---

## 1.4 Features of Python

| Feature | What it means (simple) |
|---------|------------------------|
| **Easy to learn** | Simple, English-like syntax. |
| **Interpreted** | Runs line by line; easy to test small pieces. |
| **Dynamically typed** | You do not declare variable types; Python figures them out. |
| **Object-oriented** | Supports classes and objects (also supports other styles). |
| **Multi-paradigm** | You can write procedural, object-oriented, or functional style code. |
| **Large standard library** | "Batteries included": many tools come built in. |
| **Huge third-party ecosystem** | Thousands of packages via `pip` (NumPy, Django, etc.). |
| **Cross-platform** | Same code runs on Windows, macOS, and Linux. |
| **Open source and free** | Anyone can use and improve it. |
| **Garbage collected** | Python frees unused memory automatically. |

### Python vs Some Other Languages

| Point | Python | Java | C |
|-------|--------|------|---|
| Typing | Dynamic | Static | Static |
| Execution | Interpreted (bytecode) | Compiled to bytecode, runs on JVM | Compiled to machine code |
| Code length | Short | Medium | Long |
| Speed | Slower | Faster | Fastest |
| Learning curve | Easy | Medium | Harder |
| Typical use | AI, data, scripting, web | Enterprise, Android | Systems, embedded |

> **Note:** Python is slower than C, but for most tasks the speed difference does not matter. Developer time is usually more expensive than computer time.

---

## 1.5 Applications of Python

| Area | Examples | Popular tools |
|------|----------|---------------|
| Web development | Websites, REST APIs | Django, Flask, FastAPI |
| Data science | Cleaning and analysing data | Pandas, NumPy |
| Machine learning / AI | Predictions, image recognition, chatbots | Scikit-learn, PyTorch, TensorFlow |
| Automation / scripting | Renaming files, sending emails, web scraping | `os`, `requests`, Selenium |
| Cybersecurity | Network tools, scanners | Scapy |
| Game development | Simple 2D games | Pygame |
| Desktop apps | GUI tools | Tkinter, PyQt |
| Scientific computing | Research, simulations | SciPy, Matplotlib |
| DevOps / cloud | Deployment scripts | Ansible, boto3 |

---

## 1.6 Installing Python

### On Windows

1. Open **https://www.python.org/downloads/** in your browser.
2. Click **Download Python 3.x.x** (latest stable version).
3. Run the installer.
4. **VERY IMPORTANT:** Tick the box **"Add python.exe to PATH"** at the bottom of the first screen.
5. Click **Install Now**.
6. Open **Command Prompt** and type:

```
python --version
```

**Expected output (version number may differ):**
```
Python 3.12.4
```

### On macOS

- Download the installer from python.org, **or** use Homebrew:

```
brew install python
```

- Check with:

```
python3 --version
```

### On Linux (Ubuntu/Debian)

```
sudo apt update
sudo apt install python3 python3-pip
python3 --version
```

> **Why "Add to PATH"?** PATH is a list of folders your computer searches when you type a command. If Python is not on PATH, the terminal says *"python is not recognized"*.

---

## 1.7 VS Code Setup

**VS Code (Visual Studio Code)** is a free code editor from Microsoft. It highlights code, suggests completions, and has a built-in terminal.

### Steps

1. Download from **https://code.visualstudio.com/** and install it.
2. Open VS Code.
3. Click the **Extensions** icon (four squares on the left bar) or press `Ctrl+Shift+X`.
4. Search **"Python"** and install the extension published by **Microsoft**.
5. Create a folder on your computer called `python_30_days`.
6. In VS Code: **File → Open Folder →** choose that folder.
7. Click the **New File** icon, name it `hello.py`.
8. Type: `print("Hello, World!")`
9. Click the **Run** (▶) button at the top right, or open the terminal (`Ctrl + ~`) and type `python hello.py`.

### Choosing the interpreter in VS Code

Press `Ctrl+Shift+P`, type **"Python: Select Interpreter"**, and pick the Python version you installed.

### Useful VS Code shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + S` | Save file |
| `Ctrl + ~` | Open/close terminal |
| `Ctrl + /` | Comment/uncomment selected lines |
| `Alt + Up/Down` | Move line up/down |
| `Ctrl + D` | Select next matching word |
| `Ctrl + Shift + P` | Command palette |

---

## 1.8 The Python Interpreter

**Simple definition:** The interpreter is the program that reads your Python code and executes it.

### How it works (step by step)

1. You write source code in a `.py` file.
2. The interpreter **compiles** your code into a lower-level form called **bytecode** (stored in `__pycache__` as `.pyc` files).
3. The **Python Virtual Machine (PVM)** runs that bytecode, line by line.
4. Output (or an error) appears.

```
Source code (.py)  →  Bytecode (.pyc)  →  Python Virtual Machine  →  Output
```

### Interactive mode (REPL)

REPL means **Read-Eval-Print Loop**. Python reads what you type, evaluates it, prints the result, and waits for more.

Open a terminal and type `python` (or `python3`):

```
>>> 2 + 3
5
>>> print("Hi")
Hi
>>> name = "Asha"
>>> name
'Asha'
>>> exit()
```

The `>>>` is the **prompt**. Use REPL to test tiny ideas quickly.

### Script mode

You save code in a `.py` file and run the whole file.

### Interactive vs Script Mode

| Point | Interactive (REPL) | Script mode |
|-------|--------------------|-------------|
| How to start | Type `python` | Type `python file.py` |
| Code saved? | No | Yes |
| Best for | Quick tests, learning | Real programs |
| Shows value automatically? | Yes (`2+3` prints `5`) | No, you must use `print()` |

---

## 1.9 Running Python Programs

| Method | How |
|--------|-----|
| Terminal | `python hello.py` (Windows) or `python3 hello.py` (macOS/Linux) |
| VS Code Run button | Click ▶ at top right |
| REPL | Type code after `>>>` |
| Jupyter Notebook / Google Colab | Browser-based, great for data work |

**Example program `hello.py`:**

```python
print("Welcome to Python!")
print("I am learning programming.")
```

**Run:** `python hello.py`

**Output:**
```
Welcome to Python!
I am learning programming.
```

**Step-by-step explanation:**
- Line 1: `print()` is a function that shows text on the screen. The text is inside quotes.
- Line 2: Same thing. Python runs the lines **from top to bottom**, one after another.

---

## 1.10 The `print()` Function

**Simple definition:** `print()` displays information on the screen.

**Why we use it:** To show results, messages, and to debug (check what your program is doing).

**Syntax:**

```python
print(value1, value2, ..., sep=" ", end="\n")
```

| Parameter | Meaning | Default |
|-----------|---------|---------|
| `sep` | What to put **between** values | a single space |
| `end` | What to put **after** the last value | a new line (`\n`) |

### Example 1: Basic printing

```python
print("Hello")
print(42)
print(3.14)
print(True)
```

**Output:**
```
Hello
42
3.14
True
```

### Example 2: Printing multiple values

```python
print("Name:", "Asha", "Age:", 20)
```

**Output:**
```
Name: Asha Age: 20
```

**Explanation:** Values separated by commas are printed with a space between them (the default `sep`).

### Example 3: Using `sep` and `end`

```python
print("2025", "01", "15", sep="-")
print("Loading", end="...")
print("Done")
```

**Output:**
```
2025-01-15
Loading...Done
```

**Explanation:**
- `sep="-"` puts a dash between the values.
- `end="..."` replaces the new line after "Loading", so "Done" continues on the same line.

### Example 4: Escape sequences

| Sequence | Meaning |
|----------|---------|
| `\n` | New line |
| `\t` | Tab (a wide space) |
| `\\` | A backslash |
| `\"` | A double quote |
| `\'` | A single quote |

```python
print("Line 1\nLine 2")
print("Name\tAge")
print("She said \"Hi\"")
print("C:\\Users\\Asha")
```

**Output:**
```
Line 1
Line 2
Name	Age
She said "Hi"
C:\Users\Asha
```

### Example 5: Quotes

You can use single `' '`, double `" "`, or triple `""" """` quotes.

```python
print('Single quotes')
print("Double quotes")
print("It's easy")          # double quotes let you use an apostrophe inside
print("""This text
spans many
lines""")
```

**Output:**
```
Single quotes
Double quotes
It's easy
This text
spans many
lines
```

### Example 6: Printing an empty line and repeating text

```python
print()
print("-" * 20)
print("=" * 20)
```

**Output:**
```

--------------------
====================
```

(The first line of output is empty.) `"-" * 20` repeats the dash 20 times.

**Real-world use:** Displaying a bill, a menu, error messages, or a progress message like "Download complete".

**Common mistakes:**

| Mistake | Wrong | Correct |
|---------|-------|---------|
| Forgetting brackets (Python 2 style) | `print "Hi"` | `print("Hi")` |
| Missing quotes | `print(Hello)` | `print("Hello")` |
| Mismatched quotes | `print("Hello')` | `print("Hello")` |
| Wrong case | `Print("Hi")` | `print("Hi")` |
| Text and number with `+` | `print("Age: " + 20)` | `print("Age:", 20)` |

**Interview questions:**

- **Q: What are `sep` and `end` in `print()`?** A: `sep` is the separator between multiple values (default space). `end` is what is printed at the end (default newline).
- **Q: What is the difference between `print("a", "b")` and `print("a" + "b")`?** A: The first prints `a b` (with a space); the second joins the strings first and prints `ab`.

---

## 1.11 Comments

**Simple definition:** A comment is a note in your code that Python **ignores**. It is for humans.

**Why we use it:** To explain what code does, leave reminders, or temporarily disable code.

### Single-line comments

Start with `#`.

```python
# This is a full-line comment
print("Hello")   # This is an inline comment
```

**Output:**
```
Hello
```

### Multi-line comments

Python has no special multi-line comment symbol. You can use several `#` lines or a triple-quoted string:

```python
# Line one of the comment
# Line two of the comment

"""
This is a triple-quoted string.
It is often used as a multi-line comment
or as documentation (docstring).
"""
print("Done")
```

**Output:**
```
Done
```

> **Technical note:** A triple-quoted string that is not assigned to anything is simply ignored at runtime, so people use it like a comment. When it is the first statement inside a function, class, or module, it becomes a **docstring** (official documentation). You will learn this on Day 12.

### Commenting out code (to test)

```python
print("Line A")
# print("Line B")   # this line is disabled
print("Line C")
```

**Output:**
```
Line A
Line C
```

**Good commenting tips:**
- Explain **why**, not what. `# add 1` next to `x = x + 1` is useless. `# skip header row` is useful.
- Keep comments updated when you change the code.

**Common mistakes:** Writing a comment without `#`, which causes a `SyntaxError`.

**Interview question:** *Does Python have multi-line comments?* — Not officially. Use multiple `#` lines. Triple-quoted strings are commonly used but they are technically string literals.

---

## 1.12 Indentation

**Simple definition:** Indentation means the spaces at the beginning of a line. In Python, indentation **is part of the syntax**. It tells Python which lines belong together in a block.

Other languages (C, Java) use `{ }` braces. Python uses indentation.

**Rule:** Use **4 spaces** for each level (this is the official style guide, PEP 8). VS Code inserts 4 spaces when you press Tab.

### Example: Correct indentation

```python
age = 20
if age >= 18:
    print("You are an adult")
    print("You can vote")
print("This runs always")
```

**Output:**
```
You are an adult
You can vote
This runs always
```

**Explanation:**
- `if age >= 18:` ends with a colon `:`. This starts a block.
- The two indented lines belong to the `if` block. They only run when the condition is true.
- The last line is not indented, so it is outside the block and always runs.

### Example: Wrong indentation

```python
print("Hello")
    print("World")
```

**Output (error):**
```
  File "demo.py", line 2
    print("World")
IndentationError: unexpected indent
```

### Example: Missing indentation

```python
if True:
print("Hi")
```

**Output (error):**
```
IndentationError: expected an indented block after 'if' statement on line 1
```

**Common mistakes:**

| Mistake | Fix |
|---------|-----|
| Mixing tabs and spaces | Use only spaces (4 per level). Configure your editor. |
| Random extra spaces at line start | Align same-level lines exactly. |
| Forgetting the colon `:` before a block | Add `:` after `if`, `for`, `while`, `def`, etc. |

**Interview question:** *Why is indentation important in Python?* — It defines code blocks. Wrong indentation changes the meaning of the program or causes `IndentationError`.

---

## 1.13 Basic Syntax Rules

| Rule | Explanation | Example |
|------|-------------|---------|
| Case-sensitive | `name` and `Name` are different | `name = "a"`, `Name = "b"` |
| One statement per line (usually) | New line ends a statement | `x = 5` |
| `;` is allowed but not recommended | Separates statements on one line | `x = 1; y = 2` |
| Line continuation | Use `\` or put code inside `( )`, `[ ]`, `{ }` | see below |
| Keywords are reserved | Cannot be used as names | `if`, `for`, `class` |
| Blocks use `:` and indentation | | `if x:` |

### Line continuation example

```python
total = 10 + 20 + \
        30 + 40
print(total)

message = ("This is a long message "
           "split across lines.")
print(message)
```

**Output:**
```
100
This is a long message split across lines.
```

### See Python's keywords

```python
import keyword
print(keyword.kwlist)
```

**Output (shortened):**
```
['False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield']
```

### Types of errors you will see

| Error | Cause |
|-------|-------|
| `SyntaxError` | Grammar mistake (missing bracket, colon, quote) |
| `IndentationError` | Wrong spacing |
| `NameError` | Using a name that is not defined |
| `TypeError` | Wrong type used in an operation |

---

## 1.14 Day 1 Common Mistakes (Summary)

1. Not adding Python to PATH during installation.
2. Saving a file as `hello.py.txt` (hidden extension on Windows).
3. Naming your file `random.py`, `math.py`, or `test.py`, which can clash with built-in modules.
4. Using curly "smart" quotes copied from a website instead of straight quotes.
5. Forgetting that Python is case-sensitive.

---

## 1.15 Day 1 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is Python? | A high-level, interpreted, general-purpose, dynamically typed programming language. |
| 2 | Who created Python? | Guido van Rossum. |
| 3 | Is Python compiled or interpreted? | Both in a way: source is compiled to bytecode, and the PVM interprets the bytecode. It is usually called an interpreted language. |
| 4 | What is PEP 8? | Python's official style guide (4-space indentation, naming rules, etc.). |
| 5 | What is the difference between Python 2 and 3? | Python 3 uses `print()` as a function, has Unicode strings by default, and `/` always returns a float. Python 2 is no longer supported. |
| 6 | What is a REPL? | Read-Eval-Print Loop: interactive mode where you type code and see results immediately. |
| 7 | What is bytecode? | A low-level, platform-independent form of your code that the PVM executes. |

---

## 1.16 Day 1 Practice Questions

1. Who created Python, and in which year was the first public version released?
2. Name three real-world areas where Python is used.
3. What is the difference between interactive mode and script mode?
4. What will `print("A", "B", sep="*")` display?
5. Why does `print("Hello)` give an error?
6. What does `end=""` do in `print()`?
7. How do you write a single-line comment?

### Answers (Day 1 Practice Questions)

1. Guido van Rossum; first public release in 1991 (Python 0.9.0).
2. Any three: web development, data science, AI/ML, automation, cybersecurity, game development.
3. Interactive mode runs one line at a time and shows results at once (not saved). Script mode runs a saved `.py` file from top to bottom.
4. `A*B`. The `sep` argument replaces the default space with `*`.
5. The string has an opening `"` but no closing `"`, so Python raises a `SyntaxError` (unterminated string literal).
6. It stops `print()` from adding a new line, so the next print continues on the same line.
7. Start the line (or the part after code) with `#`.

---

## 1.17 Day 1 Coding Exercises

### Exercise 1: Introduce yourself
Print your name, your college, and your goal on three separate lines.

**Solution:**

```python
print("Name: Asha Verma")
print("College: ABC Institute of Technology")
print("Goal: Become a Python developer")
```

**Output:**
```
Name: Asha Verma
College: ABC Institute of Technology
Goal: Become a Python developer
```

### Exercise 2: Draw a box
Print this shape using only `print()`:

```
*****
*   *
*   *
*****
```

**Solution:**

```python
print("*****")
print("*   *")
print("*   *")
print("*****")
```

### Exercise 3: Formatted receipt
Use `sep`, `end`, `\t`, and `\n` to print:

```
Item	Price
Pen	10
Book	50
Total: 60
```

**Solution:**

```python
print("Item", "Price", sep="\t")
print("Pen", 10, sep="\t")
print("Book", 50, sep="\t")
print("Total:", 60)
```

**Output:**
```
Item	Price
Pen	10
Book	50
Total: 60
```

**Explanation:** `sep="\t"` places a tab between the values, giving aligned columns.

### Exercise 4 (Bonus): Countdown on one line
Print `3 2 1 Go!` using only `end=" "`.

```python
print(3, end=" ")
print(2, end=" ")
print(1, end=" ")
print("Go!")
```

**Output:**
```
3 2 1 Go!
```

---

## 1.18 Day 1 Revision Summary

- Python = high-level, interpreted, dynamically typed, general-purpose language by Guido van Rossum (1991).
- Used in web, data science, AI, automation and more.
- Install from python.org and tick **Add to PATH**. Use VS Code with the Microsoft Python extension.
- Run code with `python file.py` or in the REPL.
- `print()` has `sep` and `end` options.
- Comments use `#`. Indentation (4 spaces) defines blocks.
- Python is case-sensitive.

## 1.19 Day 1 Daily Quiz

1. Python is a ______ level language. (high)
2. The symbol for a comment is ______. (`#`)
3. True or False: Python uses braces `{}` for blocks. (False)
4. `print("Hi", end="!")` prints ______. (`Hi!` with no newline)
5. Which error appears for bad indentation? (`IndentationError`)

## 1.20 Day 1 Checkpoint Test (answer without looking)

1. Write a program that prints your name and your favourite language on two lines. Add a comment above each line.
2. What is the exact output of `print("a", "b", "c", sep="")`? *(Answer: `abc`)*
3. Find the error: `if True:` followed by an unindented `print("x")`. *(Answer: IndentationError, the print must be indented.)*

**Score yourself:** 3/3 → move on. 2/3 → re-read indentation. ≤1/3 → redo today's examples.

## 1.21 Expected Learning Outcome

You can install Python, write and run a simple program in VS Code, use `print()` with `sep`/`end`, write comments, and avoid indentation errors.

---

# DAY 2: VARIABLES AND DATA TYPES

## 2.1 Learning Objectives

1. Create and use variables.
2. Follow variable naming rules and conventions.
3. Work with `int`, `float`, `str`, `bool`, and `None`.
4. Use `type()` to check types.
5. Convert between types.
6. Understand dynamic typing.

---

## 2.2 Variables

**Simple definition:** A variable is a **name** that refers to a value stored in the computer's memory.

Think of a variable as a **labelled box**. The label is the name; the box holds the value. (Technically, Python variables are labels that point to objects, but the box idea is fine to start.)

**Why we use it:** To store data so you can use it again later, change it, and give it a meaningful name.

**Syntax:**

```python
variable_name = value
```

The `=` is the **assignment operator**. It means "store the value on the right in the name on the left". It does **not** mean "equals" as in maths.

### Example 1: Creating variables

```python
name = "Asha"
age = 20
height = 5.4
is_student = True

print(name)
print(age)
print(height)
print(is_student)
```

**Output:**
```
Asha
20
5.4
True
```

### Example 2: Changing a variable

```python
score = 10
print(score)
score = 25
print(score)
score = score + 5
print(score)
```

**Output:**
```
10
25
30
```

**Explanation:**
- `score = 10` stores 10.
- `score = 25` replaces the old value.
- `score = score + 5`: Python first calculates the right side (`25 + 5 = 30`), then stores 30 back in `score`.

### Example 3: Multiple assignment

```python
a, b, c = 1, 2, 3
x = y = z = 0

print(a, b, c)
print(x, y, z)
```

**Output:**
```
1 2 3
0 0 0
```

### Example 4: Swapping two variables

```python
a = 10
b = 20
a, b = b, a
print("a =", a)
print("b =", b)
```

**Output:**
```
a = 20
b = 10
```

**Explanation:** Python allows swapping without a temporary variable. The right side `(b, a)` is built first, then unpacked into `a, b`.

**Real-world use:** Store a user's name, a shopping cart total, a temperature reading, etc.

---

## 2.3 Variable Naming Rules

### Rules (you MUST follow)

1. Must start with a **letter** (a–z, A–Z) or **underscore** `_`.
2. Can contain letters, digits (0–9), and underscores.
3. **Cannot** start with a digit.
4. **Cannot** contain spaces or special symbols (`-`, `@`, `$`, `!`, etc.).
5. **Cannot** be a Python keyword (`if`, `for`, `class`, `True`...).
6. Names are **case-sensitive**.

### Valid vs Invalid

| Name | Valid? | Reason |
|------|--------|--------|
| `age` | Yes | |
| `_count` | Yes | Starts with underscore |
| `student_name` | Yes | |
| `total2` | Yes | Digit not at start |
| `2total` | No | Starts with digit |
| `my-name` | No | Hyphen not allowed |
| `my name` | No | Space not allowed |
| `class` | No | Keyword |
| `Age` vs `age` | Yes (different) | Case-sensitive |

### Conventions (good practice, PEP 8)

| Style | Used for | Example |
|-------|----------|---------|
| `snake_case` | Variables, functions | `total_marks` |
| `PascalCase` | Classes | `StudentRecord` |
| `UPPER_CASE` | Constants (by convention) | `MAX_SPEED = 120` |
| `_name` | "Internal use" hint | `_secret` |

**Tip:** Use meaningful names. `price` is better than `p`. `student_count` is better than `sc`.

**Common mistakes:**
- Using a built-in name like `list`, `str`, `sum`, `max` as a variable name. This hides the built-in function and causes confusing errors later.
- Using a variable before assigning it → `NameError`.

---

## 2.4 Data Types Overview

**Simple definition:** A data type tells Python what **kind** of value something is, and what you can do with it.

| Type | Meaning | Example |
|------|---------|---------|
| `int` | Whole numbers | `10`, `-5`, `0` |
| `float` | Decimal numbers | `3.14`, `-0.5` |
| `str` | Text | `"hello"` |
| `bool` | True or False | `True`, `False` |
| `NoneType` | "No value" | `None` |

(More types, such as list, tuple, set, and dict, come in Week 2.)

---

## 2.5 `int` (Integer)

Whole numbers, positive, negative or zero. Python integers can be **as large as memory allows**.

```python
a = 100
b = -45
c = 0
big = 12345678901234567890123
print(a, b, c)
print(big)
print(type(a))
```

**Output:**
```
100 -45 0
12345678901234567890123
<class 'int'>
```

### Useful int tricks

```python
million = 1_000_000          # underscores improve readability
print(million)

print(0b1010)                # binary literal  -> 10
print(0o17)                  # octal literal   -> 15
print(0xFF)                  # hexadecimal     -> 255
```

**Output:**
```
1000000
10
15
255
```

---

## 2.6 `float` (Floating-point)

Numbers with a decimal point.

```python
price = 99.99
pi = 3.14159
temperature = -4.5
print(price, pi, temperature)
print(type(price))

sci = 1.5e3     # scientific notation: 1.5 x 10^3
print(sci)
```

**Output:**
```
99.99 3.14159 -4.5
<class 'float'>
1500.0
```

### The floating-point surprise

```python
print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
```

**Output:**
```
0.30000000000000004
0.3
```

**Why?** Computers store decimals in binary, and some decimals (like 0.1) cannot be stored exactly. This is true for all languages, not just Python. Use `round()` for display, and for money use the `decimal` module (advanced).

---

## 2.7 `str` (String)

Text, a sequence of characters inside quotes.

```python
first = "Asha"
last = 'Verma'
full = first + " " + last      # joining (concatenation)
print(full)
print(len(full))               # length of the text
print(first * 3)               # repetition
print(type(full))
```

**Output:**
```
Asha Verma
10
AshaAshaAsha
<class 'str'>
```

**Explanation:**
- `+` joins strings.
- `len()` counts characters (including the space).
- `*` repeats a string.

> **Important:** `"5"` (string) is **not** the same as `5` (integer). `"5" + "5"` gives `"55"`, while `5 + 5` gives `10`.

Strings get a full chapter on Day 8.

---

## 2.8 `bool` (Boolean)

Only two values: `True` and `False` (capital first letter!). Used for decisions.

```python
is_raining = True
has_ticket = False
print(is_raining, has_ticket)
print(type(is_raining))
print(5 > 3)
print(5 == 3)
```

**Output:**
```
True False
<class 'bool'>
True
False
```

**Interesting fact:** `bool` is a subclass of `int`. `True` behaves like 1 and `False` like 0.

```python
print(True + True)
print(False + 5)
```

**Output:**
```
2
5
```

**Common mistake:** Writing `true` or `false` in lowercase gives `NameError`.

---

## 2.9 `None`

**Simple definition:** `None` is a special value that means **"nothing" or "no value"**. Its type is `NoneType`.

**Why we use it:** To say a variable exists but has no value yet, or that a function returned nothing.

```python
result = None
print(result)
print(type(result))

if result is None:
    print("No result yet")
```

**Output:**
```
None
<class 'NoneType'>
No result yet
```

### `None` vs `0` vs `""` vs `False`

| Value | Meaning | `bool()` |
|-------|---------|----------|
| `None` | No value at all | `False` |
| `0` | The number zero | `False` |
| `""` | Empty text | `False` |
| `False` | Boolean false | `False` |

They all behave as "falsy", but they are **different** things. Use `is None` (not `== None`) to check for `None`.

---

## 2.10 The `type()` Function

**Syntax:** `type(value)` returns the type of a value. `isinstance(value, type)` checks whether a value is of a type.

```python
print(type(10))
print(type(3.5))
print(type("hi"))
print(type(True))
print(type(None))

x = 42
print(isinstance(x, int))
print(isinstance(x, str))
```

**Output:**
```
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'NoneType'>
True
False
```

---

## 2.11 Dynamic Typing

**Simple definition:** In Python you do **not** declare the type of a variable. Python decides the type from the value, and the same variable can later hold a different type.

```python
x = 10
print(x, type(x))

x = "ten"
print(x, type(x))

x = 10.5
print(x, type(x))
```

**Output:**
```
10 <class 'int'>
ten <class 'str'>
10.5 <class 'float'>
```

**Dynamic vs Static typing:**

| Point | Dynamic (Python) | Static (Java, C) |
|-------|------------------|------------------|
| Declare type? | No | Yes (`int x = 5;`) |
| Type checked | At run time | At compile time |
| Variable can change type? | Yes | No |
| Flexibility | High | Lower |
| Risk | Type errors appear only when code runs | Caught earlier |

Python is also **strongly typed**: it will not silently mix incompatible types.

```python
print("5" + 5)
```

**Output (error):**
```
TypeError: can only concatenate str (not "int") to str
```

**Type hints (optional, modern Python):**

```python
age: int = 20
name: str = "Asha"
print(age, name)
```

**Output:**
```
20 Asha
```

Type hints are for readability and tools. Python does **not** enforce them at run time.

---

## 2.12 Type Conversion (Casting)

**Simple definition:** Changing a value from one type to another.

| Function | Converts to | Example | Result |
|----------|-------------|---------|--------|
| `int()` | integer | `int("25")` | `25` |
| `int()` | integer (cuts decimals) | `int(3.9)` | `3` |
| `float()` | decimal | `float("2.5")` | `2.5` |
| `float()` | decimal | `float(5)` | `5.0` |
| `str()` | text | `str(100)` | `"100"` |
| `bool()` | boolean | `bool(0)` | `False` |

```python
a = "25"
b = int(a)
print(b + 5)

c = 3.99
print(int(c))          # cuts off, does NOT round

d = 7
print(float(d))

e = 100
print("Score: " + str(e))

print(bool(0), bool(1), bool(""), bool("hi"), bool(None))
```

**Output:**
```
30
3
7.0
Score: 100
False True False True False
```

### Conversions that fail

```python
print(int("abc"))
```

**Output (error):**
```
ValueError: invalid literal for int() with base 10: 'abc'
```

```python
print(int("3.5"))
```

**Output (error):**
```
ValueError: invalid literal for int() with base 10: '3.5'
```

**Fix:** `int(float("3.5"))` gives `3`.

### Implicit (automatic) conversion

Python sometimes converts for you. For example, `int + float` gives `float`.

```python
print(5 + 2.5)
print(type(5 + 2.5))
print(True + 1)
```

**Output:**
```
7.5
<class 'float'>
2
```

---

## 2.13 Common Mistakes (Day 2)

| Mistake | Problem | Fix |
|---------|---------|-----|
| `2name = "A"` | Starts with digit | `name2` |
| `my-var = 3` | Hyphen | `my_var` |
| `"Age: " + 20` | str + int | `"Age: " + str(20)` or f-string |
| `list = [1,2]` | Overwrites built-in | `my_list` |
| `x == None` | Works but not preferred | `x is None` |
| `int(3.9)` expected 4 | `int` truncates | `round(3.9)` |
| Using `true` | NameError | `True` |
| Using a variable before it is created | NameError | Assign first |

## 2.14 Day 2 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is dynamic typing? | Types are decided at runtime, and a variable can hold different types at different times. |
| 2 | Is Python strongly or weakly typed? | Strongly typed (no silent mixing like `"5" + 5`) and dynamically typed. |
| 3 | What does `int(3.9)` return? | `3`, it truncates toward zero. |
| 4 | Difference between `None` and `0`? | `None` means no value (`NoneType`); `0` is an integer. |
| 5 | Why is `0.1 + 0.2 != 0.3`? | Binary floating-point cannot represent some decimals exactly. |
| 6 | What is `type(True)`? | `<class 'bool'>`. `bool` is a subclass of `int`. |
| 7 | How do you check if a variable is `None`? | `x is None`. |
| 8 | Are Python integers limited in size? | No, only by available memory. |

## 2.15 Day 2 Practice Questions

1. Which of these are valid names: `_a`, `1a`, `a1`, `a-1`, `for`, `For`?
2. What is the type of `7 / 2`? What is its value?
3. What does `bool("")` return? What about `bool(" ")`?
4. What is the output of `x = 5; x = x * 2; print(x)`?
5. What does `type(3 + 2.0)` show?
6. What is the result of `int("12") + float("1.5")`?
7. Why does `int("12.5")` fail?

### Answers (Day 2 Practice Questions)

1. Valid: `_a`, `a1`, `For`. Invalid: `1a` (starts with digit), `a-1` (hyphen), `for` (keyword).
2. `float`; value is `3.5`. In Python 3 `/` always gives a float.
3. `False` for the empty string. `True` for `" "` because it has one space character (a non-empty string).
4. `10`.
5. `<class 'float'>`, because int + float → float (`5.0`).
6. `13.5` (`12 + 1.5`, a float).
7. `int()` cannot parse a string with a decimal point. Use `int(float("12.5"))` → `12`.

## 2.16 Day 2 Coding Exercises

### Exercise 1: Type explorer
Create variables of types int, float, str, bool, and None. Print each value and its type.

**Solution:**

```python
a = 10
b = 3.14
c = "Python"
d = True
e = None

for value in (a, b, c, d, e):
    print(value, "->", type(value))
```

**Output:**
```
10 -> <class 'int'>
3.14 -> <class 'float'>
Python -> <class 'str'>
True -> <class 'bool'>
None -> <class 'NoneType'>
```

(A `for` loop is covered on Day 6; here it just saves typing.)

### Exercise 2: Rectangle
Store a length of 12 and a width of 5. Print the area and the perimeter.

**Solution:**

```python
length = 12
width = 5
area = length * width
perimeter = 2 * (length + width)
print("Area:", area)
print("Perimeter:", perimeter)
```

**Output:**
```
Area: 60
Perimeter: 34
```

### Exercise 3: Temperature conversion
Convert 37.5 °C to Fahrenheit using `F = C * 9/5 + 32`.

**Solution:**

```python
celsius = 37.5
fahrenheit = celsius * 9 / 5 + 32
print(celsius, "C =", fahrenheit, "F")
```

**Output:**
```
37.5 C = 99.5 F
```

### Exercise 4 (Bonus): Swap without temp
Swap `x = "left"` and `y = "right"` and print both.

```python
x = "left"
y = "right"
x, y = y, x
print(x, y)
```

**Output:**
```
right left
```

## 2.17 Day 2 Revision Summary

- Variable = name pointing to a value. Use `=` to assign.
- Names: letters, digits, `_`; not starting with a digit; no keywords; case-sensitive; use `snake_case`.
- Types: `int`, `float`, `str`, `bool`, `NoneType`.
- `type()` shows the type. `isinstance()` checks it.
- Python is dynamically typed and strongly typed.
- Convert with `int()`, `float()`, `str()`, `bool()`. `int()` truncates.
- Compare with `None` using `is`.

## 2.18 Day 2 Daily Quiz

1. `type(5.0)` → ______ (`float`)
2. `int(7.9)` → ______ (`7`)
3. `"3" * 3` → ______ (`"333"`)
4. Is `my_var` valid? (Yes)
5. `bool(0)` → ______ (`False`)

## 2.19 Day 2 Checkpoint Test

1. Create variables `name`, `age`, `gpa` and print a sentence using all three with `print(..., sep=...)`.
2. Predict: `print(type("10" + "5"))`. *(Answer: `<class 'str'>`, the result is `"105"`.)*
3. Fix: `print("Total: " + 50)`. *(Answer: `print("Total: " + str(50))`.)*

## 2.20 Expected Learning Outcome

You can create well-named variables, identify and convert data types, explain dynamic typing, and handle `None` correctly.

---

# DAY 3: OPERATORS

## 3.1 Learning Objectives

1. Use arithmetic, comparison, logical, assignment, membership, and identity operators.
2. Understand operator precedence.
3. Explain the difference between `==` and `is`.

---

## 3.2 What is an Operator?

**Simple definition:** An operator is a symbol that tells Python to perform an action on one or more values. The values are called **operands**.

In `5 + 3`, `+` is the operator and `5` and `3` are operands.

---

## 3.3 Arithmetic Operators

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `+` | Addition | `7 + 2` | `9` |
| `-` | Subtraction | `7 - 2` | `5` |
| `*` | Multiplication | `7 * 2` | `14` |
| `/` | Division (always float) | `7 / 2` | `3.5` |
| `//` | Floor division | `7 // 2` | `3` |
| `%` | Modulus (remainder) | `7 % 2` | `1` |
| `**` | Exponent (power) | `7 ** 2` | `49` |

```python
a = 17
b = 5
print("Add:", a + b)
print("Sub:", a - b)
print("Mul:", a * b)
print("Div:", a / b)
print("Floor div:", a // b)
print("Modulus:", a % b)
print("Power:", a ** 2)
```

**Output:**
```
Add: 22
Sub: 12
Mul: 85
Div: 3.4
Floor div: 3
Modulus: 2
Power: 289
```

**Explanation:** 17 divided by 5 is 3 with remainder 2. `//` gives the 3 and `%` gives the 2.

### Floor division with negative numbers

Floor division rounds **down** (toward negative infinity), not toward zero.

```python
print(-7 // 2)
print(-7 % 2)
print(7 // -2)
```

**Output:**
```
-4
1
-4
```

**Explanation:** -7 / 2 = -3.5. Rounding down gives -4. Python guarantees `a == (a // b) * b + (a % b)`: `-4 * 2 + 1 = -7`.

### Practical uses

```python
# Even or odd
number = 14
print(number % 2 == 0)

# Convert 135 minutes to hours and minutes
total_minutes = 135
hours = total_minutes // 60
minutes = total_minutes % 60
print(hours, "hours", minutes, "minutes")

# Last digit and remaining digits
n = 4827
print(n % 10)
print(n // 10)
```

**Output:**
```
True
2 hours 15 minutes
7
482
```

**Real-world use:** `%` is used for even/odd checks, clock arithmetic, cycling through items. `//` is used for splitting into groups (pages, hours).

**Common mistakes:**
- Expecting `/` to give an integer. In Python 3 it always returns a float (`6 / 3` → `2.0`).
- Dividing by zero → `ZeroDivisionError`.
- Confusing `^` with power. In Python `^` is bitwise XOR; use `**`.

---

## 3.4 Comparison (Relational) Operators

They compare two values and return `True` or `False`.

| Operator | Meaning | Example | Result |
|----------|---------|---------|--------|
| `==` | Equal to | `5 == 5` | `True` |
| `!=` | Not equal to | `5 != 3` | `True` |
| `>` | Greater than | `5 > 3` | `True` |
| `<` | Less than | `5 < 3` | `False` |
| `>=` | Greater or equal | `5 >= 5` | `True` |
| `<=` | Less or equal | `4 <= 3` | `False` |

```python
x = 10
y = 20
print(x == y)
print(x != y)
print(x > y)
print(x < y)
print(x >= 10)
print(y <= 15)

# Strings are compared alphabetically (by character code)
print("apple" < "banana")
print("Zebra" < "apple")      # uppercase letters come before lowercase

# Chained comparison
age = 25
print(18 <= age <= 60)
```

**Output:**
```
False
True
False
True
True
False
True
True
True
```

**Explanation:** `18 <= age <= 60` is a Python shortcut for `18 <= age and age <= 60`. `"Zebra" < "apple"` is `True` because `Z` (code 90) comes before `a` (code 97).

**Common mistake:** Using `=` (assignment) when you mean `==` (comparison).

---

## 3.5 Logical Operators

| Operator | Meaning | Returns `True` when |
|----------|---------|---------------------|
| `and` | Both conditions | both are true |
| `or` | At least one | one or both are true |
| `not` | Reverse | the condition is false |

### Truth table

| A | B | A and B | A or B | not A |
|---|---|---------|--------|-------|
| True | True | True | True | False |
| True | False | False | True | False |
| False | True | False | True | True |
| False | False | False | False | True |

```python
age = 22
has_id = True

print(age >= 18 and has_id)
print(age < 18 or has_id)
print(not has_id)

marks = 75
print(marks >= 40 and marks <= 100)
```

**Output:**
```
True
True
False
True
```

### Short-circuit evaluation

Python stops as soon as the answer is known.
- `A and B`: if `A` is false, `B` is not checked.
- `A or B`: if `A` is true, `B` is not checked.

```python
x = 0
print(x != 0 and 10 / x > 1)   # 10 / x is never evaluated, so no error
```

**Output:**
```
False
```

### `and` / `or` return actual values, not just True/False

```python
print(0 or "default")
print("hi" or "default")
print("hi" and "bye")
print(0 and "bye")
```

**Output:**
```
default
hi
bye
0
```

**Explanation:** `or` returns the first truthy value (or the last value). `and` returns the first falsy value (or the last value). This is used for default values: `name = user_input or "Guest"`.

---

## 3.6 Assignment Operators

| Operator | Example | Same as |
|----------|---------|---------|
| `=` | `x = 5` | store 5 |
| `+=` | `x += 3` | `x = x + 3` |
| `-=` | `x -= 3` | `x = x - 3` |
| `*=` | `x *= 3` | `x = x * 3` |
| `/=` | `x /= 3` | `x = x / 3` |
| `//=` | `x //= 3` | `x = x // 3` |
| `%=` | `x %= 3` | `x = x % 3` |
| `**=` | `x **= 3` | `x = x ** 3` |

```python
x = 10
x += 5
print(x)
x -= 3
print(x)
x *= 2
print(x)
x /= 4
print(x)
x //= 2
print(x)
x **= 3
print(x)
```

**Output:**
```
15
12
24
6.0
3.0
27.0
```

**Explanation:** Notice that after `x /= 4` the value became a float (`6.0`), and it stays float afterwards.

**Walrus operator `:=` (introduction, Python 3.8+):** assigns and returns a value inside an expression.

```python
data = [1, 2, 3, 4]
if (n := len(data)) > 3:
    print("List is long:", n)
```

**Output:**
```
List is long: 4
```

(Python has no `++` or `--`. Use `x += 1`.)

---

## 3.7 Membership Operators

Check if a value is **inside** a collection (string, list, tuple, set, dict keys).

| Operator | Meaning |
|----------|---------|
| `in` | `True` if found |
| `not in` | `True` if not found |

```python
text = "Python programming"
print("Python" in text)
print("Java" in text)
print("z" not in text)

fruits = ["apple", "banana", "cherry"]
print("banana" in fruits)
print("mango" in fruits)

print(3 in range(1, 5))
print(5 in range(1, 5))
```

**Output:**
```
True
False
True
True
False
True
False
```

**Real-world use:** Check if a username already exists, if a letter is a vowel, if a word is in a banned list.

```python
letter = "e"
print(letter in "aeiou")
```

**Output:**
```
True
```

---

## 3.8 Identity Operators

| Operator | Meaning |
|----------|---------|
| `is` | `True` if both names point to the **same object** in memory |
| `is not` | `True` if they point to **different** objects |

Use `id()` to see an object's identity (memory-based number).

```python
a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)       # same content?
print(a is b)       # same object?
print(a is c)       # c is another name for the same object
print(id(a) == id(c))
```

**Output:**
```
True
False
True
True
```

**Explanation:** `a` and `b` are two separate lists that have equal contents. `c = a` does not copy the list. It gives the **same list** a second name.

### The correct use of `is`

```python
value = None
print(value is None)
print(value is not None)
```

**Output:**
```
True
False
```

---

## 3.9 Difference Between `==` and `is`

| Point | `==` | `is` |
|-------|------|------|
| Checks | **Value** (are contents equal?) | **Identity** (same object in memory?) |
| Typical use | Compare numbers, strings, lists | Compare with `None`, `True`, `False` |
| Can be customised? | Yes (`__eq__`) | No |
| Example | `[1,2] == [1,2]` → `True` | `[1,2] is [1,2]` → `False` |

**Analogy:** Two identical books are **equal** (`==`) in content, but they are two different physical copies (not `is`). Two names for one physical book *are* the same object (`is`).

> **Warning about small numbers and strings:** For performance, CPython may reuse the same object for small integers (usually -5 to 256) and some short strings. So `a = 100; b = 100; a is b` often gives `True`, but `a = 1000; b = 1000` may not. **Never use `is` to compare numbers or strings.** Always use `==`.

**Interview question:** *Why does `a = 256; b = 256; a is b` return `True` but `a = 257; b = 257` may return `False`?* — CPython caches small integers (-5 to 256), so the same object is reused. Larger integers may be separate objects. This is an implementation detail; use `==` for value comparison.

---

## 3.10 Operator Precedence

When an expression has many operators, Python follows an order (highest first):

| Priority | Operators |
|----------|-----------|
| 1 (highest) | `()` parentheses |
| 2 | `**` |
| 3 | `+x`, `-x` (unary) |
| 4 | `*`, `/`, `//`, `%` |
| 5 | `+`, `-` |
| 6 | `<`, `<=`, `>`, `>=`, `==`, `!=`, `is`, `is not`, `in`, `not in` |
| 7 | `not` |
| 8 | `and` |
| 9 (lowest) | `or` |

Rules: operators with the same priority work **left to right**, except `**`, which works **right to left**.

```python
print(2 + 3 * 4)          # * before +
print((2 + 3) * 4)        # brackets first
print(2 ** 3 ** 2)        # right to left: 2 ** 9
print(-2 ** 2)            # ** before unary minus
print(10 - 4 - 3)         # left to right
print(True or False and False)   # and before or
print(not True or True)          # not before or
```

**Output:**
```
14
20
512
-4
3
True
True
```

**Explanation (selected lines):**
- `2 ** 3 ** 2` = `2 ** (3 ** 2)` = `2 ** 9` = 512.
- `-2 ** 2` = `-(2 ** 2)` = -4.
- `True or False and False` = `True or (False and False)` = `True or False` = `True`.

**Best practice:** When unsure, add brackets. They make code clearer for readers.

---

## 3.11 Bitwise Operators (Quick Introduction)

Not in your syllabus list, but they appear in interviews.

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `&` | AND | `5 & 3` | `1` |
| `\|` | OR | `5 \| 3` | `7` |
| `^` | XOR | `5 ^ 3` | `6` |
| `~` | NOT | `~5` | `-6` |
| `<<` | Left shift | `5 << 1` | `10` |
| `>>` | Right shift | `5 >> 1` | `2` |

```python
print(5 & 3, 5 | 3, 5 ^ 3, ~5, 5 << 1, 5 >> 1)
```

**Output:**
```
1 7 6 -6 10 2
```

---

## 3.12 Day 3 Common Mistakes

| Mistake | Fix |
|---------|-----|
| `=` instead of `==` | Use `==` to compare |
| Using `is` to compare numbers/strings | Use `==` |
| `x == 1 or 2` (always truthy) | `x == 1 or x == 2` or `x in (1, 2)` |
| Expecting `5 / 2` to be `2` | Use `5 // 2` |
| `2 ^ 3` for power | `2 ** 3` |
| Forgetting precedence: `a + b * c` | Add brackets |
| Using `&&`, `\|\|`, `!` | Python uses `and`, `or`, `not` |

## 3.13 Day 3 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | Difference between `/` and `//`? | `/` gives a float; `//` gives the floor (rounded-down) result. |
| 2 | What does `%` do? | Gives the remainder. |
| 3 | `==` vs `is`? | `==` compares values; `is` compares object identity. |
| 4 | What is short-circuit evaluation? | `and`/`or` stop evaluating once the result is known. |
| 5 | What does `print(0 or 5)` show? | `5`. |
| 6 | Which has higher precedence: `and` or `or`? | `and`. |
| 7 | What is `2 ** 3 ** 2`? | `512`, because `**` is right-associative. |
| 8 | What does `in` do? | Tests membership in a sequence or collection. |

## 3.14 Day 3 Practice Questions

1. Find `17 // 5`, `17 % 5`, `17 / 5`.
2. What is `not (5 > 3 and 2 > 4)`?
3. What is `10 - 2 * 3 ** 2`?
4. What does `"a" in "banana"` return?
5. If `x = 5`, what is `x` after `x *= 2 + 1`?
6. What is `bool(5 and 0)`?
7. Does `[1] == [1]` equal `[1] is [1]`?

### Answers (Day 3 Practice Questions)

1. `3`, `2`, `3.4`.
2. `5 > 3` is `True`; `2 > 4` is `False`; `True and False` is `False`; `not False` is `True`. Answer: **`True`**.
3. `3 ** 2 = 9`, `2 * 9 = 18`, `10 - 18 = -8`.
4. `True`.
5. `x *= 2 + 1` means `x = x * (2 + 1)` = `5 * 3` = `15`. The right side is evaluated fully first.
6. `5 and 0` returns `0`; `bool(0)` is `False`.
7. No. `[1] == [1]` is `True` (equal contents); `[1] is [1]` is `False` (two separate list objects).

## 3.15 Day 3 Coding Exercises

### Exercise 1: Simple calculator
Given `a = 20` and `b = 6`, print results for all seven arithmetic operators.

**Solution:**

```python
a = 20
b = 6
print(f"{a} + {b} = {a + b}")
print(f"{a} - {b} = {a - b}")
print(f"{a} * {b} = {a * b}")
print(f"{a} / {b} = {a / b}")
print(f"{a} // {b} = {a // b}")
print(f"{a} % {b} = {a % b}")
print(f"{a} ** {b} = {a ** b}")
```

**Output:**
```
20 + 6 = 26
20 - 6 = 14
20 * 6 = 120
20 / 6 = 3.3333333333333335
20 // 6 = 3
20 % 6 = 2
20 ** 6 = 64000000
```

(The `f"..."` strings insert values using `{}`. Full coverage on Day 8.)

### Exercise 2: Leap year check (no `if` needed)
A year is leap if divisible by 4 and not by 100, or divisible by 400.

**Solution:**

```python
year = 2024
is_leap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)
print(year, "is leap year:", is_leap)

year = 1900
is_leap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)
print(year, "is leap year:", is_leap)
```

**Output:**
```
2024 is leap year: True
1900 is leap year: False
```

### Exercise 3: Digit tools
For `n = 7391`, print the last digit, the number without the last digit, and whether the number is even.

**Solution:**

```python
n = 7391
print("Last digit:", n % 10)
print("Without last digit:", n // 10)
print("Is even:", n % 2 == 0)
```

**Output:**
```
Last digit: 1
Without last digit: 739
Is even: False
```

### Exercise 4 (Bonus): Seconds to H:M:S

```python
total = 3725
h = total // 3600
m = (total % 3600) // 60
s = total % 60
print(h, "h", m, "m", s, "s")
```

**Output:**
```
1 h 2 m 5 s
```

## 3.16 Day 3 Revision Summary

- Arithmetic: `+ - * / // % **`. `/` always gives float.
- Comparison returns bool: `== != > < >= <=`; chaining allowed.
- Logical: `and or not`, with short-circuit; they return values.
- Assignment: `=` and compound forms like `+=`.
- Membership: `in`, `not in`. Identity: `is`, `is not`.
- `==` compares value; `is` compares object. Use `is` only for `None`.
- Precedence: `()` → `**` → `* / // %` → `+ -` → comparisons → `not` → `and` → `or`.

## 3.17 Day 3 Daily Quiz

1. `9 // 2` → ? (`4`)
2. `9 % 2` → ? (`1`)
3. `"a" in "cat"` → ? (`True`)
4. `True and not False` → ? (`True`)
5. `2 ** 3` → ? (`8`)

## 3.18 Day 3 Checkpoint Test

1. Write one expression that is `True` when `n` is divisible by both 3 and 5. *(`n % 3 == 0 and n % 5 == 0`)*
2. Predict: `print(1 + 2 * 3 ** 2 // 4)`. *(Answer: `3 ** 2 = 9`; `2 * 9 = 18`; `18 // 4 = 4`; `1 + 4 = 5`.)*
3. Explain `==` vs `is` in one sentence each.

## 3.19 Expected Learning Outcome

You can build expressions with all operator types, predict their results using precedence rules, and explain `==` vs `is`.

---

# DAY 4: USER INPUT AND TYPE CONVERSION

## 4.1 Learning Objectives

1. Read data from the user with `input()`.
2. Convert input text into numbers.
3. Handle simple invalid input.
4. Build small interactive programs.

---

## 4.2 The `input()` Function

**Simple definition:** `input()` pauses the program, shows a message (prompt), waits for the user to type something, and returns what they typed **as a string**.

**Why we use it:** To make programs interactive: ask names, numbers, choices.

**Syntax:**

```python
variable = input("Message to show: ")
```

### Example 1

```python
name = input("What is your name? ")
print("Hello,", name)
```

**Sample run** (the user types `Asha`):
```
What is your name? Asha
Hello, Asha
```

**Explanation:** The prompt text is displayed. When the user presses Enter, the typed text is stored in `name`.

### THE BIG RULE: `input()` always returns a string

```python
age = input("Enter your age: ")
print(type(age))
```

**Sample run** (user types `20`):
```
Enter your age: 20
<class 'str'>
```

Even though `20` looks like a number, Python gives you the **text** `"20"`.

### What goes wrong if you forget

```python
a = input("First number: ")
b = input("Second number: ")
print(a + b)
```

**Sample run** (user types `5` and `3`):
```
First number: 5
Second number: 3
53
```

The output is `53` (text joined), not `8`.

---

## 4.3 Converting Input: `int()`, `float()`, `str()`

| Function | Use when | Input example |
|----------|----------|---------------|
| `int()` | Whole numbers (age, quantity) | `"25"` → `25` |
| `float()` | Decimals (price, weight) | `"72.5"` → `72.5` |
| `str()` | Convert to text for joining | `100` → `"100"` |

### Example: Add two numbers

```python
a = int(input("First number: "))
b = int(input("Second number: "))
print("Sum =", a + b)
```

**Sample run:**
```
First number: 5
Second number: 3
Sum = 8
```

**Step-by-step:** `input(...)` returns `"5"`; `int("5")` converts it to `5`. The same happens for `b`. Then `5 + 3 = 8`.

### Example: Decimal input

```python
price = float(input("Price of one pen: "))
qty = int(input("How many pens: "))
total = price * qty
print("Total cost:", total)
```

**Sample run:**
```
Price of one pen: 12.5
How many pens: 4
Total cost: 50.0
```

### Example: Several values on one line

```python
x, y = input("Enter two numbers separated by space: ").split()
x = int(x)
y = int(y)
print("Product:", x * y)
```

**Sample run:**
```
Enter two numbers separated by space: 6 7
Product: 42
```

**Explanation:** `.split()` breaks the text at spaces into a list of pieces `["6", "7"]`, which are unpacked into `x` and `y`. (Details on Day 8.)

### Shortcut with `map`

```python
a, b = map(int, input("Two numbers: ").split())
print(a + b)
```

**Sample run:**
```
Two numbers: 10 20
30
```

---

## 4.4 User Input Handling

### Cleaning input with `.strip()`

Users often type extra spaces.

```python
name = input("Name: ").strip()
print(f"Hello, {name}!")
```

**Sample run** (user types `   Asha  `):
```
Name:    Asha  
Hello, Asha!
```

### Normalising case

```python
answer = input("Continue? (yes/no): ").strip().lower()
print("You said:", answer)
```

**Sample run** (user types ` YES `):
```
Continue? (yes/no):  YES 
You said: yes
```

---

## 4.5 Basic Input Validation

**Simple definition:** Validation means checking that the user's input is acceptable before using it.

### What happens with bad input?

```python
age = int(input("Age: "))
```

**Sample run** (user types `abc`):
```
Age: abc
Traceback (most recent call last):
  File "demo.py", line 1, in <module>
    age = int(input("Age: "))
ValueError: invalid literal for int() with base 10: 'abc'
```

The program **crashes**. We should handle this.

### Validation method 1: `.isdigit()`

`"123".isdigit()` is `True` when the string has only digits 0–9. It is `False` for empty text, negative numbers (`"-5"`), and decimals (`"2.5"`).

```python
text = input("Enter your age: ").strip()
if text.isdigit():
    age = int(text)
    print("Next year you will be", age + 1)
else:
    print("Invalid input. Please enter digits only.")
```

**Sample run 1:**
```
Enter your age: 20
Next year you will be 21
```

**Sample run 2:**
```
Enter your age: twenty
Invalid input. Please enter digits only.
```

### Validation method 2: `try` / `except` (best method)

`try` attempts the risky code; `except` runs only if there is an error. (Full coverage on Day 16.)

```python
try:
    number = float(input("Enter a number: "))
    print("Double:", number * 2)
except ValueError:
    print("That was not a valid number.")
```

**Sample run 1:**
```
Enter a number: 4.5
Double: 9.0
```

**Sample run 2:**
```
Enter a number: hello
That was not a valid number.
```

### Validation method 3: Range check

```python
try:
    marks = int(input("Enter marks (0-100): "))
    if 0 <= marks <= 100:
        print("Accepted:", marks)
    else:
        print("Marks must be between 0 and 100.")
except ValueError:
    print("Please enter a whole number.")
```

**Sample run:**
```
Enter marks (0-100): 150
Marks must be between 0 and 100.
```

### Asking again until valid (preview of loops)

```python
while True:
    text = input("Enter a positive number: ")
    try:
        value = float(text)
        if value > 0:
            break
        print("Number must be positive.")
    except ValueError:
        print("Not a number. Try again.")

print("You entered:", value)
```

**Sample run:**
```
Enter a positive number: abc
Not a number. Try again.
Enter a positive number: -5
Number must be positive.
Enter a positive number: 7.5
You entered: 7.5
```

**Explanation:** `while True` repeats forever until `break` runs. We break only when the input is valid. (Loops are on Day 6.)

---

## 4.6 Building Interactive Programs

### Program 1: Greeting and age

```python
name = input("Enter your name: ").strip()
birth_year = int(input("Enter your birth year: "))
current_year = 2026
age = current_year - birth_year
print(f"Hello {name}! You are about {age} years old.")
```

**Sample run:**
```
Enter your name: Ravi
Enter your birth year: 2003
Hello Ravi! You are about 23 years old.
```

### Program 2: Simple interest calculator

```python
principal = float(input("Principal amount: "))
rate = float(input("Annual rate (%): "))
years = float(input("Time in years: "))

interest = principal * rate * years / 100
total = principal + interest

print("Simple interest:", interest)
print("Total amount:", total)
```

**Sample run:**
```
Principal amount: 10000
Annual rate (%): 5
Time in years: 2
Simple interest: 1000.0
Total amount: 11000.0
```

### Program 3: Restaurant bill with tip

```python
bill = float(input("Bill amount: "))
tip_percent = float(input("Tip percentage: "))
people = int(input("Number of people: "))

tip = bill * tip_percent / 100
total = bill + tip
per_person = total / people

print(f"Tip: {tip:.2f}")
print(f"Total: {total:.2f}")
print(f"Each person pays: {per_person:.2f}")
```

**Sample run:**
```
Bill amount: 1200
Tip percentage: 10
Number of people: 4
Tip: 120.00
Total: 1320.00
Each person pays: 330.00
```

**Explanation:** `:.2f` inside an f-string shows exactly two digits after the decimal point.

---

## 4.7 Common Mistakes (Day 4)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Forgetting `int()` | `"5" + "3"` = `"53"` | `int(input(...))` |
| `int("2.5")` | ValueError | `int(float("2.5"))` |
| `int(input())` with empty/letter input | Crash | Use `try/except` |
| `isdigit()` on negative numbers | `"-5".isdigit()` is `False` | Use `try/except` |
| Not stripping spaces | `" yes" != "yes"` | `.strip().lower()` |
| Dividing by zero (e.g. people = 0) | ZeroDivisionError | Check value first |
| Forgetting a space at the end of the prompt | `Name:Asha` looks cramped | `"Name: "` |

## 4.8 Day 4 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What does `input()` return? | Always a string. |
| 2 | How do you read an integer from the user? | `int(input("..."))`. |
| 3 | Difference between `int()` and `float()`? | `int()` makes whole numbers; `float()` makes decimals. |
| 4 | How do you read multiple numbers in one line? | `a, b = map(int, input().split())`. |
| 5 | How do you handle invalid numeric input? | Use `try/except ValueError`. |
| 6 | Why can `isdigit()` be a weak validator? | It rejects negatives and decimals, and accepts some special Unicode digits. |
| 7 | What does `int(3.99)` return? | `3`. |

## 4.9 Day 4 Practice Questions

1. What is the type of `input("Age: ")` even if the user types `18`?
2. What does `int("7") + int("3")` give?
3. What does `"7" + "3"` give?
4. What happens with `int("hello")`?
5. What is the output of `print(float("3"))`?
6. How can you make the input `"  Yes "` match `"yes"`?
7. Which exception should you catch for a failed `int()` conversion?

### Answers (Day 4 Practice Questions)

1. `str`.
2. `10`.
3. `"73"` (string joining).
4. `ValueError` is raised.
5. `3.0`.
6. `.strip().lower()`.
7. `ValueError`.

## 4.10 Day 4 Coding Exercises

### Exercise 1: Area of a circle
Ask for a radius and print the area (use `3.14159`).

**Solution:**

```python
radius = float(input("Enter radius: "))
area = 3.14159 * radius ** 2
print("Area =", round(area, 2))
```

**Sample run:**
```
Enter radius: 5
Area = 78.54
```

### Exercise 2: Average of three numbers

**Solution:**

```python
a = float(input("Number 1: "))
b = float(input("Number 2: "))
c = float(input("Number 3: "))
average = (a + b + c) / 3
print("Average =", round(average, 2))
```

**Sample run:**
```
Number 1: 10
Number 2: 20
Number 3: 25
Average = 18.33
```

### Exercise 3: Safe integer reader
Ask for an integer. If the input is not valid, print a friendly message instead of crashing.

**Solution:**

```python
try:
    n = int(input("Enter an integer: "))
    print("Square:", n * n)
except ValueError:
    print("Sorry, that is not an integer.")
```

**Sample run 1:**
```
Enter an integer: 9
Square: 81
```

**Sample run 2:**
```
Enter an integer: 9.5
Sorry, that is not an integer.
```

### Exercise 4 (Bonus): Name card

```python
name = input("Name: ").strip().title()
city = input("City: ").strip().title()
print(f"{name} lives in {city}.")
```

**Sample run:**
```
Name:   asha verma
City: pune
Asha Verma lives in Pune.
```

## 4.11 Day 4 Revision Summary

- `input()` shows a prompt and returns a **string**.
- Convert with `int()` / `float()` when you need numbers.
- `.strip()` removes spaces; `.lower()` normalises case.
- Validate with `try/except ValueError` (best), or `isdigit()` for simple digits-only cases.
- Use f-strings like `{value:.2f}` for neat decimals.

## 4.12 Day 4 Daily Quiz

1. `type(input())` → ? (`str`)
2. How to read a decimal? (`float(input())`)
3. Exception from `int("x")`? (`ValueError`)
4. `"4" * 2` → ? (`"44"`)
5. What does `.split()` return? (a list of pieces)

## 4.13 Day 4 Checkpoint Test

1. Write a program that asks for two numbers and prints sum, difference, and product.
2. What is wrong: `total = input("A: ") + input("B: ")` when the user types 2 and 3 and expects 5? *(Both are strings; result is `"23"`. Wrap each in `int()`.)*
3. Write code that keeps asking for an age until a valid whole number from 1 to 120 is entered. *(Hint: `while True` + `try/except` + range check, as shown in §4.5.)*

## 4.14 Expected Learning Outcome

You can build interactive programs that read, clean, convert, and validate user input without crashing.

---

# DAY 5: CONDITIONAL STATEMENTS

## 5.1 Learning Objectives

1. Make decisions with `if`, `elif`, `else`.
2. Use nested `if` and multiple conditions.
3. Understand truthy and falsy values.
4. Write real-world decision programs.

---

## 5.2 What are Conditional Statements?

**Simple definition:** Conditional statements let your program **choose** what to do depending on whether a condition is `True` or `False`.

**Why:** Real programs must react: "If the password is correct, log in; otherwise show an error."

### Flow

```
        condition?
         /     \
      True     False
       |         |
  run block   run else block
```

---

## 5.3 The `if` Statement

**Syntax:**

```python
if condition:
    # code that runs only when condition is True
```

Remember the **colon** and the **4-space indentation**.

```python
temperature = 35
if temperature > 30:
    print("It is hot today.")
    print("Drink water.")
print("Program finished.")
```

**Output:**
```
It is hot today.
Drink water.
Program finished.
```

If `temperature = 20`, the output is only `Program finished.`

---

## 5.4 `if ... else`

**Syntax:**

```python
if condition:
    # runs if True
else:
    # runs if False
```

```python
age = int(input("Enter your age: "))
if age >= 18:
    print("You can vote.")
else:
    print("You cannot vote yet.")
```

**Sample run 1:**
```
Enter your age: 20
You can vote.
```

**Sample run 2:**
```
Enter your age: 15
You cannot vote yet.
```

### Even or odd

```python
number = int(input("Enter a number: "))
if number % 2 == 0:
    print(number, "is even")
else:
    print(number, "is odd")
```

**Sample run:**
```
Enter a number: 7
7 is odd
```

---

## 5.5 `if ... elif ... else`

Use `elif` ("else if") to test **many** conditions in order. Python runs the **first** block whose condition is true and skips the rest.

**Syntax:**

```python
if condition1:
    ...
elif condition2:
    ...
elif condition3:
    ...
else:
    ...
```

### Grade program

```python
marks = int(input("Enter marks: "))

if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
elif marks >= 50:
    grade = "C"
elif marks >= 35:
    grade = "D"
else:
    grade = "F"

print("Grade:", grade)
```

**Sample run:**
```
Enter marks: 82
Grade: B
```

**Step-by-step:** 82 is not ≥ 90. It is ≥ 75, so `grade = "B"`. Python skips all remaining `elif`/`else` parts.

> **Order matters.** If you wrote `marks >= 35` first, then 82 would get grade D. Always test the most specific or highest conditions first.

### Day of the week

```python
day = 3
if day == 1:
    print("Monday")
elif day == 2:
    print("Tuesday")
elif day == 3:
    print("Wednesday")
else:
    print("Another day")
```

**Output:**
```
Wednesday
```

### `match` statement (Python 3.10+) — optional

```python
day = 3
match day:
    case 1:
        print("Monday")
    case 2:
        print("Tuesday")
    case 3:
        print("Wednesday")
    case _:
        print("Another day")
```

**Output:**
```
Wednesday
```

`case _` works like `else`.

### Ternary (one-line) conditional

```python
age = 20
status = "Adult" if age >= 18 else "Minor"
print(status)
```

**Output:**
```
Adult
```

**Syntax:** `value_if_true if condition else value_if_false`.

---

## 5.6 Nested `if`

An `if` inside another `if`.

```python
username = "admin"
password = "1234"

if username == "admin":
    if password == "1234":
        print("Login successful")
    else:
        print("Wrong password")
else:
    print("Unknown user")
```

**Output:**
```
Login successful
```

**Explanation:** The inner `if` is checked only if the outer condition is true.

**Tip:** Too much nesting is hard to read. Often you can flatten it with `and`:

```python
if username == "admin" and password == "1234":
    print("Login successful")
else:
    print("Login failed")
```

**Output:**
```
Login successful
```

---

## 5.7 Multiple Conditions and Logical Conditions

Combine tests with `and`, `or`, `not`.

```python
age = 25
has_license = True

if age >= 18 and has_license:
    print("You may drive.")
else:
    print("You may not drive.")
```

**Output:**
```
You may drive.
```

```python
day = "Sunday"
if day == "Saturday" or day == "Sunday":
    print("Weekend!")
else:
    print("Weekday.")

# Shorter with 'in'
if day in ("Saturday", "Sunday"):
    print("Weekend (using in)!")
```

**Output:**
```
Weekend!
Weekend (using in)!
```

### Largest of three numbers

```python
a, b, c = 14, 27, 9

if a >= b and a >= c:
    largest = a
elif b >= a and b >= c:
    largest = b
else:
    largest = c

print("Largest:", largest)
```

**Output:**
```
Largest: 27
```

### Triangle type

```python
a, b, c = 5, 5, 8
if a == b == c:
    print("Equilateral")
elif a == b or b == c or a == c:
    print("Isosceles")
else:
    print("Scalene")
```

**Output:**
```
Isosceles
```

---

## 5.8 Truthy and Falsy Values

Python treats every value as true or false inside a condition.

### Falsy values (act as `False`)

| Value | Type |
|-------|------|
| `False` | bool |
| `None` | NoneType |
| `0`, `0.0` | numbers |
| `""` | empty string |
| `[]`, `()`, `{}`, `set()` | empty collections |

**Everything else is truthy** (non-zero numbers, non-empty strings, non-empty collections).

```python
for value in [0, 1, -3, "", "hi", None, [], [0], 0.0]:
    if value:
        print(repr(value), "-> truthy")
    else:
        print(repr(value), "-> falsy")
```

**Output:**
```
0 -> falsy
1 -> truthy
-3 -> truthy
'' -> falsy
'hi' -> truthy
None -> falsy
[] -> falsy
[0] -> truthy
0.0 -> falsy
```

(`[0]` is truthy because the list has an item, even if that item is zero.)

### Practical use

```python
name = input("Enter your name: ")
if name:
    print("Hello,", name)
else:
    print("You did not enter a name.")
```

**Sample run (user just presses Enter):**
```
Enter your name: 
You did not enter a name.
```

---

## 5.9 Real-World Decision Examples

### ATM withdrawal

```python
balance = 5000
amount = 3000

if amount <= 0:
    print("Invalid amount")
elif amount > balance:
    print("Insufficient balance")
elif amount % 100 != 0:
    print("Enter an amount in multiples of 100")
else:
    balance -= amount
    print("Please collect your cash. Balance:", balance)
```

**Output:**
```
Please collect your cash. Balance: 2000
```

### Electricity bill (slab based)

```python
units = 250

if units <= 100:
    bill = units * 1.5
elif units <= 200:
    bill = 100 * 1.5 + (units - 100) * 2.5
else:
    bill = 100 * 1.5 + 100 * 2.5 + (units - 200) * 4

print("Bill amount:", bill)
```

**Output:**
```
Bill amount: 600.0
```

**Explanation:** 100 × 1.5 = 150; 100 × 2.5 = 250; 50 × 4 = 200; total 600.

### Password strength (simple)

```python
password = "Python123"

if len(password) < 8:
    print("Weak: too short")
elif password.isalpha() or password.isdigit():
    print("Medium: mix letters and numbers")
else:
    print("Strong")
```

**Output:**
```
Strong
```

---

## 5.10 Common Mistakes (Day 5)

| Mistake | Fix |
|---------|-----|
| Missing colon after `if` | `if x > 5:` |
| Using `=` instead of `==` in a condition | `if x == 5:` |
| Wrong indentation | Indent the block by 4 spaces |
| Wrong order of `elif` conditions | Put the most restrictive first |
| `if x == 1 or 2:` (always true) | `if x == 1 or x == 2:` or `if x in (1, 2):` |
| Writing `else if` | Python uses `elif` |
| Comparing to `True`: `if flag == True:` | Simply `if flag:` |
| Using `is` for strings/numbers | Use `==` |

## 5.11 Day 5 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is the difference between `if` and `elif`? | `elif` is checked only when earlier conditions were false. Many separate `if`s are all checked. |
| 2 | Does Python have a `switch` statement? | Python 3.10 added `match`/`case`. Before that, people used `if/elif`. |
| 3 | What are falsy values? | `False`, `None`, `0`, `0.0`, `""`, `[]`, `()`, `{}`, `set()`. |
| 4 | What is the ternary expression? | `a if condition else b`. |
| 5 | Why does `if x == 1 or 2` fail logically? | `2` is truthy, so the condition is always true. |
| 6 | What does `if []:` do? | Does not run, because an empty list is falsy. |
| 7 | Is `elif` required to end with `else`? | No, `else` is optional. |

## 5.12 Day 5 Practice Questions

1. Which block runs? `x = 10`, `if x > 5: print("A")`, `elif x > 8: print("B")`.
2. Is `bool("False")` `True` or `False`?
3. What is printed? `print("yes" if 0 else "no")`
4. What is `bool([])`?
5. What is wrong with `if x > 5 print("big")`?
6. What happens when two `elif` conditions are both true?
7. Rewrite `if age >= 18: status = "Adult" else: status = "Minor"` as a one-liner.

### Answers (Day 5 Practice Questions)

1. Only `A`. The first true branch runs; `elif` is skipped.
2. `True`. It is a non-empty string.
3. `no`, because `0` is falsy.
4. `False`.
5. The colon `:` is missing after the condition.
6. Only the first true one runs.
7. `status = "Adult" if age >= 18 else "Minor"`.

## 5.13 Day 5 Coding Exercises

### Exercise 1: Positive, negative, or zero

**Solution:**

```python
n = int(input("Enter a number: "))
if n > 0:
    print("Positive")
elif n < 0:
    print("Negative")
else:
    print("Zero")
```

**Sample run:**
```
Enter a number: -4
Negative
```

### Exercise 2: Simple calculator with operator choice

**Solution:**

```python
a = float(input("First number: "))
op = input("Operator (+, -, *, /): ").strip()
b = float(input("Second number: "))

if op == "+":
    print("Result:", a + b)
elif op == "-":
    print("Result:", a - b)
elif op == "*":
    print("Result:", a * b)
elif op == "/":
    if b == 0:
        print("Error: cannot divide by zero")
    else:
        print("Result:", a / b)
else:
    print("Invalid operator")
```

**Sample run:**
```
First number: 12
Operator (+, -, *, /): /
Second number: 4
Result: 3.0
```

### Exercise 3: Movie ticket price
Age < 5 → free; 5–12 → 100; 13–59 → 200; 60+ → 120.

**Solution:**

```python
age = int(input("Enter age: "))

if age < 0:
    print("Invalid age")
elif age < 5:
    print("Ticket price: 0 (free)")
elif age <= 12:
    print("Ticket price: 100")
elif age <= 59:
    print("Ticket price: 200")
else:
    print("Ticket price: 120")
```

**Sample run:**
```
Enter age: 65
Ticket price: 120
```

### Exercise 4 (Bonus): Vowel or consonant

```python
ch = input("Enter one letter: ").strip().lower()
if len(ch) != 1 or not ch.isalpha():
    print("Please enter exactly one letter.")
elif ch in "aeiou":
    print("Vowel")
else:
    print("Consonant")
```

**Sample run:**
```
Enter one letter: E
Vowel
```

## 5.14 Day 5 Revision Summary

- `if`, `elif`, `else` choose between code paths; only the first true branch runs.
- Always use `:` and indentation.
- Combine conditions with `and`, `or`, `not`; chain comparisons like `a < b < c`.
- Falsy: `False`, `None`, `0`, `0.0`, `""`, `[]`, `()`, `{}`, `set()`. Everything else is truthy.
- Ternary: `x if cond else y`. `match/case` exists in 3.10+.

## 5.15 Day 5 Daily Quiz

1. `bool("")` → ? (`False`)
2. `bool("0")` → ? (`True`)
3. Which keyword means "else if"? (`elif`)
4. Is `else` mandatory? (No)
5. Output of `print("a" if 5 > 3 else "b")`? (`a`)

## 5.16 Day 5 Checkpoint Test

1. Write a program that reads a number and prints whether it is divisible by 7.
2. Write a program that reads a year and prints whether it is a leap year (use `if`/`else`).
3. Explain why `if x == 3 or 5:` is a bug and give the fix.

## 5.17 Expected Learning Outcome

You can write programs that make decisions using `if/elif/else`, nested conditions, logical operators, and truthy/falsy values.

---

# DAY 6: LOOPS

## 6.1 Learning Objectives

1. Repeat code with `for` and `while` loops.
2. Use `range()` correctly.
3. Control loops with `break`, `continue`, and `pass`.
4. Write nested loops.
5. Solve classic problems: patterns, tables, factorial, primes, Fibonacci.

---

## 6.2 What is a Loop?

**Simple definition:** A loop repeats a block of code many times.

**Why:** Without loops, printing numbers 1 to 100 would need 100 `print` lines. With a loop, it takes two lines.

**Two kinds in Python:**

| Loop | Use when |
|------|----------|
| `for` | You know **what to loop over** or **how many times** |
| `while` | You loop **until a condition becomes false** |

---

## 6.3 The `for` Loop

**Syntax:**

```python
for variable in iterable:
    # code to repeat
```

An **iterable** is anything you can go through item by item (a string, a range, a list, and so on).

### Example 1: Loop over a string

```python
for letter in "Python":
    print(letter)
```

**Output:**
```
P
y
t
h
o
n
```

**Explanation:** In each round, `letter` takes the next character. After the last character the loop ends.

### Example 2: Loop over a list

```python
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print("I like", fruit)
```

**Output:**
```
I like apple
I like banana
I like cherry
```

### Example 3: Sum of items

```python
numbers = [4, 8, 15, 16, 23, 42]
total = 0
for n in numbers:
    total += n
print("Total:", total)
```

**Output:**
```
Total: 108
```

**Explanation:** `total` starts at 0 (called an **accumulator**). Each round adds the current number.

---

## 6.4 The `range()` Function

`range()` produces a sequence of numbers.

| Form | Meaning | Example | Values |
|------|---------|---------|--------|
| `range(stop)` | 0 up to stop-1 | `range(5)` | 0, 1, 2, 3, 4 |
| `range(start, stop)` | start up to stop-1 | `range(2, 6)` | 2, 3, 4, 5 |
| `range(start, stop, step)` | jump by step | `range(0, 10, 3)` | 0, 3, 6, 9 |
| negative step | counts down | `range(5, 0, -1)` | 5, 4, 3, 2, 1 |

> The **stop** value is **never included**.

```python
for i in range(5):
    print(i, end=" ")
print()

for i in range(1, 6):
    print(i, end=" ")
print()

for i in range(0, 20, 5):
    print(i, end=" ")
print()

for i in range(10, 0, -2):
    print(i, end=" ")
print()
```

**Output:**
```
0 1 2 3 4 
1 2 3 4 5 
0 5 10 15 
10 8 6 4 2 
```

**See the numbers as a list:**

```python
print(list(range(1, 8)))
```

**Output:**
```
[1, 2, 3, 4, 5, 6, 7]
```

**Real-world use:** Repeat an action N times; process pages 1 to N; count down timers.

### Looping with index and value: `enumerate()`

```python
colors = ["red", "green", "blue"]
for index, color in enumerate(colors, start=1):
    print(index, color)
```

**Output:**
```
1 red
2 green
3 blue
```

---

## 6.5 The `while` Loop

**Syntax:**

```python
while condition:
    # code to repeat
```

The loop checks the condition **before each round**. If it is true, the body runs. When it becomes false, the loop ends.

### Example 1: Counting

```python
count = 1
while count <= 5:
    print("Count:", count)
    count += 1
print("Done")
```

**Output:**
```
Count: 1
Count: 2
Count: 3
Count: 4
Count: 5
Done
```

**Explanation:** You **must** change something inside the loop (`count += 1`). Otherwise the condition stays true forever, which creates an **infinite loop**.

### Example 2: Countdown

```python
n = 5
while n > 0:
    print(n)
    n -= 1
print("Liftoff!")
```

**Output:**
```
5
4
3
2
1
Liftoff!
```

### Example 3: Sum of digits

```python
n = 4827
total = 0
while n > 0:
    digit = n % 10
    total += digit
    n //= 10
print("Sum of digits:", total)
```

**Output:**
```
Sum of digits: 21
```

**Step-by-step:**

| Round | n | digit | total |
|-------|---|-------|-------|
| 1 | 4827 | 7 | 7 |
| 2 | 482 | 2 | 9 |
| 3 | 48 | 8 | 17 |
| 4 | 4 | 4 | 21 |

Then `n` becomes 0 and the loop stops.

### Example 4: Menu loop (real world)

```python
choice = ""
while choice != "q":
    choice = input("Type something (q to quit): ")
    print("You typed:", choice)
print("Goodbye")
```

**Sample run:**
```
Type something (q to quit): hi
You typed: hi
Type something (q to quit): q
You typed: q
Goodbye
```

### `while ... else` and `for ... else`

The `else` block runs when the loop finishes **normally** (not stopped by `break`).

```python
for i in range(3):
    print(i)
else:
    print("Loop finished without break")
```

**Output:**
```
0
1
2
Loop finished without break
```

### `for` vs `while`

| Point | `for` | `while` |
|-------|-------|---------|
| Use when | Number of repeats / items is known | Repeats depend on a condition |
| Loop variable | Automatic | You manage it yourself |
| Risk of infinite loop | Low | Higher |
| Example | Loop over list items | Keep asking until valid input |

---

## 6.6 `break`, `continue`, `pass`

| Statement | What it does |
|-----------|--------------|
| `break` | Stops the loop completely |
| `continue` | Skips the rest of this round and goes to the next round |
| `pass` | Does nothing (a placeholder) |

### `break`

```python
for n in range(1, 10):
    if n == 5:
        break
    print(n)
print("Stopped")
```

**Output:**
```
1
2
3
4
Stopped
```

### `continue`

```python
for n in range(1, 8):
    if n % 2 == 0:
        continue
    print(n)
```

**Output:**
```
1
3
5
7
```

**Explanation:** For even numbers, `continue` jumps back to the top of the loop, so `print` is skipped.

### `pass`

Python needs at least one statement inside a block. `pass` lets you leave a block empty for now.

```python
for n in range(3):
    pass          # TODO: write the real code later

if True:
    pass

print("No error")
```

**Output:**
```
No error
```

### Search with `break` and `else`

```python
numbers = [3, 7, 12, 9]
target = 12
for n in numbers:
    if n == target:
        print("Found", n)
        break
else:
    print("Not found")
```

**Output:**
```
Found 12
```

---

## 6.7 Nested Loops

A loop inside another loop. The inner loop runs **fully** for every round of the outer loop.

```python
for i in range(1, 4):
    for j in range(1, 4):
        print(i, j)
```

**Output:**
```
1 1
1 2
1 3
2 1
2 2
2 3
3 1
3 2
3 3
```

**Explanation:** When `i = 1`, `j` goes 1, 2, 3. Then `i = 2`, and `j` starts over.

---

## 6.8 Number and Star Patterns

### Pattern 1: Right triangle of stars

```python
rows = 5
for i in range(1, rows + 1):
    print("*" * i)
```

**Output:**
```
*
**
***
****
*****
```

### Pattern 2: Number triangle

```python
for i in range(1, 6):
    for j in range(1, i + 1):
        print(j, end=" ")
    print()
```

**Output:**
```
1 
1 2 
1 2 3 
1 2 3 4 
1 2 3 4 5 
```

**Explanation:** The inner loop prints numbers from 1 to `i` on the same line (`end=" "`). `print()` moves to the next line after each row.

### Pattern 3: Same number repeated

```python
for i in range(1, 6):
    print(str(i) * i)
```

**Output:**
```
1
22
333
4444
55555
```

### Pattern 4: Inverted triangle

```python
rows = 5
for i in range(rows, 0, -1):
    print("*" * i)
```

**Output:**
```
*****
****
***
**
*
```

### Pattern 5: Pyramid

```python
rows = 5
for i in range(1, rows + 1):
    spaces = " " * (rows - i)
    stars = "*" * (2 * i - 1)
    print(spaces + stars)
```

**Output:**
```
    *
   ***
  *****
 *******
*********
```

**Explanation:** Row `i` needs `rows - i` spaces and `2i - 1` stars.

---

## 6.9 Multiplication Tables

```python
n = 7
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")
```

**Output:**
```
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70
```

### Full table grid (1 to 5) with nested loops

```python
for i in range(1, 6):
    for j in range(1, 6):
        print(f"{i * j:3}", end="")
    print()
```

**Output:**
```
  1  2  3  4  5
  2  4  6  8 10
  3  6  9 12 15
  4  8 12 16 20
  5 10 15 20 25
```

`{value:3}` right-aligns the number in a width of 3 characters.

---

## 6.10 Factorial

**Definition:** `n!` is the product of all whole numbers from 1 to n. `5! = 5 × 4 × 3 × 2 × 1 = 120`. Also `0! = 1`.

```python
n = 5
result = 1
for i in range(1, n + 1):
    result *= i
print(f"{n}! = {result}")
```

**Output:**
```
5! = 120
```

**Step-by-step:** result goes 1 → 1 → 2 → 6 → 24 → 120.

**While-loop version:**

```python
n = 6
result = 1
i = n
while i > 1:
    result *= i
    i -= 1
print(f"{n}! = {result}")
```

**Output:**
```
6! = 720
```

---

## 6.11 Prime Number Checking

**Definition:** A prime number is greater than 1 and has no divisors other than 1 and itself (2, 3, 5, 7, 11...).

**Idea:** Try dividing by every number from 2 up to √n. If any divides evenly, it is not prime. (We only go up to √n because divisors come in pairs.)

```python
n = 29

if n < 2:
    print(n, "is not prime")
else:
    is_prime = True
    i = 2
    while i * i <= n:
        if n % i == 0:
            is_prime = False
            break
        i += 1
    print(n, "is prime" if is_prime else "is not prime")
```

**Output:**
```
29 is prime
```

### Print all primes up to 30

```python
for num in range(2, 31):
    for d in range(2, int(num ** 0.5) + 1):
        if num % d == 0:
            break
    else:
        print(num, end=" ")
print()
```

**Output:**
```
2 3 5 7 11 13 17 19 23 29 
```

**Explanation:** The `else` of the inner `for` runs only if `break` did **not** happen, meaning no divisor was found.

---

## 6.12 Fibonacci Series

**Definition:** Each number is the sum of the previous two: `0, 1, 1, 2, 3, 5, 8, 13, ...`

```python
n = 10
a, b = 0, 1
for _ in range(n):
    print(a, end=" ")
    a, b = b, a + b
print()
```

**Output:**
```
0 1 1 2 3 5 8 13 21 34 
```

**Step-by-step:**

| Round | a (printed) | b | after `a, b = b, a+b` |
|-------|-------------|---|------------------------|
| 1 | 0 | 1 | a=1, b=1 |
| 2 | 1 | 1 | a=1, b=2 |
| 3 | 1 | 2 | a=2, b=3 |
| 4 | 2 | 3 | a=3, b=5 |

`_` is a common name for a variable you do not use.

---

## 6.13 Infinite Loops

```python
# DANGER: never stops. Press Ctrl+C to stop it.
# while True:
#     print("Running...")
```

Sometimes infinite loops are useful (menus, servers) when you leave them with `break`. A mistake is forgetting to update the loop variable:

```python
# i = 1
# while i <= 5:
#     print(i)       # forgot i += 1 -> infinite loop
```

---

## 6.14 Common Mistakes (Day 6)

| Mistake | Fix |
|---------|-----|
| `range(5)` expecting 1 to 5 | `range(1, 6)` |
| Forgetting to update the `while` variable | Add `i += 1` |
| Off-by-one errors (`<` vs `<=`) | Test with small values by hand |
| Modifying a list while looping over it | Loop over a copy or build a new list |
| Wrong indentation of `print()` in nested loops | Align with the correct loop level |
| Using `break` when `continue` was meant | `break` ends the loop; `continue` skips one round |
| Empty block without `pass` | Add `pass` |
| Using `i` for both outer and inner loops | Use different names (`i`, `j`) |

## 6.15 Day 6 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | Difference between `for` and `while`? | `for` iterates over a sequence; `while` repeats while a condition is true. |
| 2 | Does `range(1, 5)` include 5? | No. It gives 1, 2, 3, 4. |
| 3 | `break` vs `continue` vs `pass`? | Stop the loop / skip to next round / do nothing. |
| 4 | What is `for...else`? | The `else` runs if the loop finished without `break`. |
| 5 | Is `range()` a list? | No. It is a lazy sequence object that creates numbers when needed (memory efficient). |
| 6 | How do you loop with index and value? | `enumerate(sequence)`. |
| 7 | Why check primes only up to √n? | If `n = a × b`, one of a or b must be ≤ √n. |
| 8 | How to get out of an infinite loop in the terminal? | `Ctrl + C`. |

## 6.16 Day 6 Practice Questions

1. How many times does `for i in range(2, 10, 2)` run? What values does `i` take?
2. What does `list(range(5, 0, -1))` give?
3. What is printed? `for i in range(3): print(i * i, end=" ")`
4. What is the final value of `total`? `total = 0; for i in range(1, 5): total += i`
5. What does `continue` do?
6. How can `while` run at least once even if the condition is false at the start?
7. Name the issue: `i = 0; while i < 3: print(i)`

### Answers (Day 6 Practice Questions)

1. 4 times; `i` = 2, 4, 6, 8.
2. `[5, 4, 3, 2, 1]`.
3. `0 1 4 `.
4. `10` (1 + 2 + 3 + 4).
5. Skips the remaining code in the current round and starts the next round.
6. Use `while True:` with a `break` at the end of the body, which simulates a do-while loop.
7. Infinite loop. `i` is never increased.

## 6.17 Day 6 Coding Exercises

### Exercise 1: Sum of the first N natural numbers and even numbers

**Solution:**

```python
n = 10
total = 0
even_total = 0
for i in range(1, n + 1):
    total += i
    if i % 2 == 0:
        even_total += i
print("Sum 1 to", n, "=", total)
print("Sum of evens =", even_total)
```

**Output:**
```
Sum 1 to 10 = 55
Sum of evens = 30
```

### Exercise 2: Reverse a number and check palindrome number

**Solution:**

```python
n = 12321
original = n
reversed_num = 0
while n > 0:
    digit = n % 10
    reversed_num = reversed_num * 10 + digit
    n //= 10

print("Reversed:", reversed_num)
print("Palindrome" if original == reversed_num else "Not palindrome")
```

**Output:**
```
Reversed: 12321
Palindrome
```

### Exercise 3: FizzBuzz (a very common interview problem)
For 1 to 15: print `Fizz` for multiples of 3, `Buzz` for multiples of 5, `FizzBuzz` for both, otherwise the number.

**Solution:**

```python
for i in range(1, 16):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)
```

**Output:**
```
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

**Explanation:** Check the "both" case (multiple of 15) **first**; otherwise it would be caught by the 3 or 5 test.

### Exercise 4: Number guessing game

**Solution:**

```python
secret = 7
attempts = 0

while True:
    guess = int(input("Guess the number (1-10): "))
    attempts += 1
    if guess == secret:
        print(f"Correct! You took {attempts} attempt(s).")
        break
    elif guess < secret:
        print("Too low")
    else:
        print("Too high")
```

**Sample run:**
```
Guess the number (1-10): 4
Too low
Guess the number (1-10): 9
Too high
Guess the number (1-10): 7
Correct! You took 3 attempt(s).
```

### Exercise 5 (Bonus): Armstrong number
153 is an Armstrong number because 1³ + 5³ + 3³ = 153.

```python
n = 153
digits = str(n)
power = len(digits)
total = sum(int(d) ** power for d in digits)
print("Armstrong" if total == n else "Not Armstrong")
```

**Output:**
```
Armstrong
```

## 6.18 Day 6 Revision Summary

- `for` loops iterate over sequences; `while` loops run while a condition is true.
- `range(start, stop, step)`: stop is excluded.
- `break` exits, `continue` skips a round, `pass` is a placeholder.
- Nested loops: inner loop runs fully for each outer round; used for patterns and grids.
- Classic problems: factorial (multiply), prime (test divisors up to √n), Fibonacci (`a, b = b, a + b`), tables.
- `for/while ... else` runs when no `break` happened.

## 6.19 Day 6 Daily Quiz

1. `list(range(3))` → ? (`[0, 1, 2]`)
2. Which keyword skips one iteration? (`continue`)
3. How many stars does `"*" * 4` make? (4)
4. `range(1, 10, 3)` values? (1, 4, 7)
5. What stops an infinite loop in the terminal? (`Ctrl + C`)

## 6.20 Day 6 Checkpoint Test

1. Print this pattern for 4 rows:
   ```
   1
   1 2
   1 2 3
   1 2 3 4
   ```
2. Write a loop to print all multiples of 4 up to 40.
3. Write a program to count the vowels in `"programming language"`. *(Hint: loop + `in "aeiou"`.)* Answer: 7 (o, a, i, a, u, a, e).

## 6.21 Expected Learning Outcome

You can choose the right loop, control it with `break`/`continue`/`pass`, and solve standard loop problems such as patterns, factorial, prime checking, and Fibonacci.

---

# DAY 7: WEEK 1 REVISION AND MINI PROJECT

## 7.1 Learning Objectives

1. Revise everything from Days 1–6 in one place.
2. Combine input, type conversion, conditions, and loops in one program.
3. Build the **Student Marks Calculator** from scratch.
4. Test a program with good and bad input.

---

## 7.2 Revision of Days 1–6

### Day 1: Introduction

| Topic | Key point |
|-------|-----------|
| Python | High-level, interpreted, dynamically typed; created by Guido van Rossum (1991) |
| Running code | `python file.py` or the VS Code Run button; REPL for quick tests |
| `print()` | `sep` between values, `end` after the last value |
| Comments | `#` for single line |
| Indentation | 4 spaces; defines blocks; needs `:` before the block |

### Day 2: Variables and data types

| Topic | Key point |
|-------|-----------|
| Variable | A name pointing to a value; `=` assigns |
| Naming | Letters/digits/`_`, not starting with a digit, no keywords, `snake_case` |
| Types | `int`, `float`, `str`, `bool`, `None` |
| Checking | `type()`, `isinstance()` |
| Conversion | `int()`, `float()`, `str()`, `bool()`; `int(3.9)` is `3` |
| Typing | Dynamic and strong |

### Day 3: Operators

| Group | Operators |
|-------|-----------|
| Arithmetic | `+ - * / // % **` |
| Comparison | `== != > < >= <=` |
| Logical | `and or not` |
| Assignment | `= += -= *= /= //= %= **=` |
| Membership | `in`, `not in` |
| Identity | `is`, `is not` |
| Precedence | `()` → `**` → `* / // %` → `+ -` → comparisons → `not` → `and` → `or` |

`==` compares **values**; `is` compares **identity**. Use `is` only with `None`.

### Day 4: Input

- `input()` always returns a **string**. Wrap it: `int(input())`, `float(input())`.
- Clean with `.strip()` and `.lower()`.
- Validate with `try/except ValueError` and range checks.

### Day 5: Conditions

- `if / elif / else`: only the first true branch runs.
- Falsy values: `False`, `None`, `0`, `0.0`, `""`, `[]`, `()`, `{}`, `set()`.
- Ternary: `a if cond else b`.

### Day 6: Loops

- `for` over sequences; `while` for condition-based repeats.
- `range(start, stop, step)` excludes stop.
- `break`, `continue`, `pass`; `for...else`.
- Classic problems: patterns, tables, factorial, prime, Fibonacci.

### Quick Week 1 comparison table

| Concept A | Concept B | Difference |
|-----------|-----------|------------|
| `/` | `//` | Float division vs floor division |
| `==` | `is` | Same value vs same object |
| `for` | `while` | Known items vs condition-based |
| `break` | `continue` | Stop loop vs skip one round |
| `int()` | `float()` | Whole number vs decimal |
| `if` chain | `elif` chain | All are checked vs first true only |
| `input()` | `print()` | Read from user vs show to user |

---

## 7.3 Mini Project: Student Marks Calculator

### Problem statement

Build a console program that:

1. Asks for the student's name.
2. Reads marks for **five subjects** (each out of 100).
3. Rejects invalid input (letters, numbers below 0 or above 100) and asks again.
4. Calculates the **total**, **average**, and **percentage**.
5. Finds the **grade**.
6. Shows **Pass/Fail**. A student fails if the marks in **any one subject are below 35**.

### Grade table

| Percentage | Grade |
|-----------|-------|
| 90 and above | A+ |
| 80 to 89.99 | A |
| 70 to 79.99 | B |
| 60 to 69.99 | C |
| 50 to 59.99 | D |
| Below 50 (but passed every subject) | E |
| Failed in any subject | F |

### Concepts used

| Concept | Where it appears |
|---------|------------------|
| `print()`, f-strings | Header and report |
| Variables and types | `total`, `average`, `percentage` |
| Arithmetic operators | Calculations |
| `input()`, `float()`, `.strip()`, `.title()` | Reading data |
| `try/except` | Catching invalid numbers |
| `while True` + `break` / `continue` | Asking again until valid |
| `for` loop | Going through five subjects |
| `if / elif / else` | Grade and result |
| Comparison and logical operators | Range checks |

### Plan (algorithm in plain steps)

1. Show a title.
2. Read and clean the student name.
3. Make a list of the five subject names.
4. Set `total = 0` and `failed_subjects = 0`.
5. For each subject: keep asking until the user gives a valid number from 0 to 100; add it to `total`; if it is below 35, add 1 to `failed_subjects`.
6. Compute average and percentage.
7. Decide grade and result.
8. Print the report.

### Complete source code

Save this as `student_marks_calculator.py`.

```python
# student_marks_calculator.py
# Week 1 Mini Project: uses input, type conversion, conditions and loops.

print("=" * 44)
print("          STUDENT MARKS CALCULATOR")
print("=" * 44)

student_name = input("Enter student name: ").strip().title()
if student_name == "":
    student_name = "Student"

subjects = ["Maths", "Physics", "Chemistry", "English", "Computer Science"]
max_marks = 100          # maximum marks for one subject
pass_marks = 35          # minimum marks needed in EACH subject

total = 0
failed_subjects = 0

print("\nEnter marks out of 100 for each subject:")
for subject in subjects:
    while True:                                   # keep asking until valid
        text = input(f"  {subject}: ").strip()
        try:
            marks = float(text)
        except ValueError:
            print("    Invalid input. Please enter a number.")
            continue
        if 0 <= marks <= max_marks:
            break
        print("    Marks must be between 0 and 100.")

    total += marks
    if marks < pass_marks:
        failed_subjects += 1

number_of_subjects = len(subjects)
maximum_total = number_of_subjects * max_marks
average = total / number_of_subjects
percentage = total / maximum_total * 100

if failed_subjects > 0:
    grade = "F"
    result = "FAIL"
elif percentage >= 90:
    grade = "A+"
    result = "PASS"
elif percentage >= 80:
    grade = "A"
    result = "PASS"
elif percentage >= 70:
    grade = "B"
    result = "PASS"
elif percentage >= 60:
    grade = "C"
    result = "PASS"
elif percentage >= 50:
    grade = "D"
    result = "PASS"
else:
    grade = "E"
    result = "PASS"

print("\n" + "=" * 44)
print(f"Student Name   : {student_name}")
print(f"Total Marks    : {total:.1f} / {maximum_total}")
print(f"Average        : {average:.2f}")
print(f"Percentage     : {percentage:.2f}%")
print(f"Grade          : {grade}")
print(f"Result         : {result}")
if failed_subjects > 0:
    print(f"Failed in {failed_subjects} subject(s) (minimum {pass_marks} needed in each).")
print("=" * 44)
```

### Sample run 1 (with invalid input, then a passing student)

The text after each prompt is what the user typed.

```
============================================
          STUDENT MARKS CALCULATOR
============================================
Enter student name: asha verma

Enter marks out of 100 for each subject:
  Maths: 88
  Physics: abc
    Invalid input. Please enter a number.
  Physics: 105
    Marks must be between 0 and 100.
  Physics: 92
  Chemistry: 79
  English: 85
  Computer Science: 90

============================================
Student Name   : Asha Verma
Total Marks    : 434.0 / 500
Average        : 86.80
Percentage     : 86.80%
Grade          : A
Result         : PASS
============================================
```

### Sample run 2 (failed in one subject)

```
============================================
          STUDENT MARKS CALCULATOR
============================================
Enter student name: ravi

Enter marks out of 100 for each subject:
  Maths: 30
  Physics: 80
  Chemistry: 70
  English: 60
  Computer Science: 50

============================================
Student Name   : Ravi
Total Marks    : 290.0 / 500
Average        : 58.00
Percentage     : 58.00%
Grade          : F
Result         : FAIL
Failed in 1 subject(s) (minimum 35 needed in each).
============================================
```

Ravi's percentage (58%) would normally be grade D, but he scored 30 in Maths, below the pass mark of 35, so the program gives **F / FAIL**.

### Step-by-step explanation

| Part of code | What it does |
|--------------|--------------|
| `"=" * 44` | Repeats `=` 44 times to draw a line. |
| `.strip().title()` | Removes extra spaces and capitalises each word (`asha verma` → `Asha Verma`). |
| `if student_name == "":` | If the user just pressed Enter, we use the name `Student`. |
| `subjects = [...]` | A list of subject names (Lists are explained fully on Day 9; for now, it is "several values in one variable"). |
| `max_marks`, `pass_marks` | Named values instead of "magic numbers" scattered in the code. Easy to change later. |
| `for subject in subjects:` | Repeats the block once for each of the five subjects. |
| `while True:` | Starts a loop that continues until we `break`. |
| `float(text)` inside `try` | Converts to a number. Bad text raises `ValueError`. |
| `except ValueError: ... continue` | Shows a message and **restarts the `while` loop**, so the user is asked again. |
| `if 0 <= marks <= max_marks: break` | A valid number in range stops the asking loop. |
| `total += marks` | Adds this subject's marks to the running total. |
| `if marks < pass_marks:` | Counts the subjects that are below the pass mark. |
| `average = total / number_of_subjects` | Average marks per subject. |
| `percentage = total / maximum_total * 100` | Share of the maximum possible marks. |
| `if failed_subjects > 0:` first | A failed subject overrides the grade table, so we check this **first**. |
| `elif percentage >= 90` ... | Grades checked from highest to lowest. |
| `{total:.1f}` | Shows one digit after the decimal point. |

> With five subjects out of 100, the average and the percentage are the same number. They differ when subjects have different maximum marks. Both are calculated here so you learn the formulas: `average = total / subjects` and `percentage = total / maximum_total * 100`.

### Testing the project

Always test with different kinds of input.

| Test | Input | Expected result |
|------|-------|-----------------|
| All 100 | 100, 100, 100, 100, 100 | 500 / 500, 100%, A+, PASS |
| All 0 | 0, 0, 0, 0, 0 | 0%, F, FAIL (failed in 5 subjects) |
| Exactly at pass mark | 35 in all subjects | 35%, passes each subject, grade E, PASS |
| One subject fails | 34, 90, 90, 90, 90 | F, FAIL despite 78.8% |
| Letters | `abc` | "Invalid input", asked again |
| Out of range | `-5` or `101` | "Marks must be between 0 and 100", asked again |
| Decimal marks | `87.5` | Accepted |
| Empty name | (press Enter) | Name shown as `Student` |

### Possible improvements (try these after you finish Day 14)

1. Ask for the number of subjects and their names instead of fixing five.
2. Use a list to store marks and print a table of subject-wise marks (Day 9).
3. Use a function `calculate_grade(percentage)` (Day 12).
4. Save the result in a file (Day 17).
5. Handle many students in a loop and show the topper.

### Common mistakes in this project

| Mistake | Effect | Fix |
|---------|--------|-----|
| Forgetting `float()` | `"88" + "92"` joins text | Convert input |
| Checking grades before failed subjects | A student who failed a subject gets a good grade | Check failure first |
| Putting `total = 0` inside the `for` loop | Total resets every subject | Initialise **before** the loop |
| Using `break` instead of `continue` in `except` | Program continues with an undefined `marks` | Use `continue` |
| Dividing by 5 manually everywhere | Breaks if you add a subject | Use `len(subjects)` |

---

## 7.4 Day 7 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | Why do we convert `input()` to a number? | `input()` returns a string; arithmetic needs `int` or `float`. |
| 2 | How do you keep asking until the input is valid? | A `while True` loop with `break` on valid input, and `try/except` for conversion errors. |
| 3 | What does `continue` do inside a `while` loop? | Skips the rest of the body and checks the loop again, so the prompt repeats. |
| 4 | Why initialise an accumulator (`total = 0`) before a loop? | Otherwise it would not exist, or it would reset on every round. |
| 5 | Why check the failing condition before the grade ladder? | `if/elif` stops at the first true branch, so the most important rule must come first. |
| 6 | What is a "magic number" and how do you avoid it? | A number with unexplained meaning in code (like `35`). Store it in a named variable (`pass_marks`). |
| 7 | Difference between average and percentage? | Average = total ÷ count of subjects. Percentage = total ÷ maximum total × 100. |

## 7.5 Day 7 Practice Questions

1. In the project, what happens if the user types `-10` for Maths?
2. What would happen if you moved `total = 0` inside the `for` loop?
3. A student scores 35, 35, 35, 35, 35. What are the percentage, grade, and result?
4. Why is `float(text)` used instead of `int(text)`?
5. What is the difference between `break` and `continue` in this program?
6. What does `{percentage:.2f}` print for `86.8`?
7. A student gets 95, 95, 95, 95, 20. What grade and result do they get?

### Answers (Day 7 Practice Questions)

1. `float("-10")` works, but `0 <= -10` is `False`, so the program prints "Marks must be between 0 and 100." and asks again.
2. `total` would reset to 0 for each subject, so the final total would only contain the last subject's marks.
3. Total 175, percentage 35.00%. No subject is below 35, so grade **E** and result **PASS**.
4. `float` accepts both whole and decimal marks (`87` and `87.5`). `int("87.5")` would raise an error.
5. `break` leaves the `while` loop because the input is valid. `continue` restarts the loop to ask again after invalid input.
6. `86.80`.
7. Total 400, percentage 80%, but the student failed one subject (20 < 35), so grade **F**, result **FAIL**.

## 7.6 Day 7 Coding Exercises

### Exercise 1: Add a "remark" to the project
After the result, print `Excellent` for A+ and A, `Good` for B and C, `Needs improvement` for D and E, and `Please try again` for F.

**Solution (add at the end of the project):**

```python
if grade in ("A+", "A"):
    remark = "Excellent"
elif grade in ("B", "C"):
    remark = "Good"
elif grade in ("D", "E"):
    remark = "Needs improvement"
else:
    remark = "Please try again"
print(f"Remark         : {remark}")
```

**Output (for grade A):**
```
Remark         : Excellent
```

### Exercise 2: Highest and lowest marks
Change the program so it also remembers the highest and lowest marks and prints them.

**Solution (changed parts):**

```python
highest = 0
lowest = 100
# ... inside the for loop, after the marks are validated:
    if marks > highest:
        highest = marks
    if marks < lowest:
        lowest = marks
# ... at the end:
print(f"Highest marks  : {highest:.1f}")
print(f"Lowest marks   : {lowest:.1f}")
```

**Output (for the Asha Verma run):**
```
Highest marks  : 92.0
Lowest marks   : 79.0
```

**Explanation:** Start `highest` at 0 and `lowest` at 100, the smallest and largest possible values. Any valid mark will beat them.

### Exercise 3: Process several students
Wrap the calculator in a loop that asks "Another student? (y/n)".

**Solution (short version):**

```python
while True:
    name = input("Student name: ").strip().title()
    total = 0
    for subject in ["Maths", "Physics", "Chemistry"]:
        while True:
            try:
                marks = float(input(f"  {subject}: "))
                if 0 <= marks <= 100:
                    break
                print("  Enter between 0 and 100.")
            except ValueError:
                print("  Enter a number.")
        total += marks
    print(f"{name}: total {total:.1f}, average {total / 3:.2f}")

    again = input("Another student? (y/n): ").strip().lower()
    if again != "y":
        break
print("Goodbye!")
```

**Sample run:**
```
Student name: asha
  Maths: 80
  Physics: 70
  Chemistry: 90
Asha: total 240.0, average 80.00
Another student? (y/n): n
Goodbye!
```

### Exercise 4 (Bonus): Print a mark-sheet bar chart

```python
marks_list = [88, 92, 79, 85, 90]
names = ["Maths", "Physics", "Chemistry", "English", "Computer Science"]

for name, mark in zip(names, marks_list):
    bar = "#" * (mark // 5)
    print(f"{name:17} {bar} {mark}")
```

**Output:**
```
Maths             ################# 88
Physics           ################## 92
Chemistry         ############### 79
English           ################# 85
Computer Science  ################## 90
```

**Explanation:** `mark // 5` gives the number of `#` characters, and `zip()` pairs two lists item by item. `{name:17}` pads the name to 17 characters so the bars line up. (`zip()` and lists are covered in Week 2.)

---

## 7.7 Week 1 Test (Days 1–6)

Time: 45 minutes. Do not use notes.

**Section A: Predict the output**

1. `print(7 // 2, 7 % 2, 7 / 2)`
2. `print("Hi" * 3)`
3. `x = 5; x += 3; print(x ** 2)`
4. `print(bool(0), bool("0"), bool([]))`
5. `for i in range(1, 10, 4): print(i, end=" ")`
6. `print("a" in "banana" and not False)`

**Section B: Short answers**

7. `input()` can return which type of value? *(Trick question: it is always one single type.)*
8. State two differences between `for` and `while`.
9. Why is `0.1 + 0.2 == 0.3` false?
10. What does `is` check?

**Section C: Coding**

11. Read a number and print whether it is positive, negative, or zero.
12. Print the multiplication table of 12 (up to 10).
13. Print the first 8 Fibonacci numbers.
14. Read a number and print whether it is prime.
15. Print a right-angled number triangle with 4 rows.

### Week 1 Test Answers

1. `3 1 3.5`
2. `HiHiHi`
3. `64` (`x` becomes 8; `8 ** 2 = 64`)
4. `False True False`
5. `1 5 9 `
6. `True`
7. `str` (always a string).
8. `for` iterates over a sequence and manages the loop variable itself; `while` runs while a condition is true and you update the variable yourself. `for` is safer from infinite loops.
9. Decimals like 0.1 cannot be stored exactly in binary, so the sum is `0.30000000000000004`.
10. Whether two names refer to the **same object** in memory.
11. See Day 5, Exercise 1.
12. ```python
    for i in range(1, 11):
        print(f"12 x {i} = {12 * i}")
    ```
13. ```python
    a, b = 0, 1
    for _ in range(8):
        print(a, end=" ")
        a, b = b, a + b
    print()
    ```
    Output: `0 1 1 2 3 5 8 13 `
14. See Day 6, §6.11.
15. ```python
    for i in range(1, 5):
        for j in range(1, i + 1):
            print(j, end=" ")
        print()
    ```

**Scoring:** 13–15 correct → excellent, go to Day 8. 10–12 → revise weak days. Below 10 → repeat Days 3–6 examples.

---

## 7.8 Day 7 Revision Summary

- A real program combines input, conversion, validation, loops, and conditions.
- Initialise accumulators **before** the loop.
- Use `while True` + `try/except` + `break`/`continue` to re-ask until valid.
- Check the most important rule (failing a subject) first in an `if/elif` chain.
- Name your constants (`pass_marks`) rather than repeating bare numbers.
- Test with normal, boundary, and bad inputs.

## 7.9 Day 7 Daily Quiz

1. Which statement repeats the prompt after invalid input? (`continue`)
2. Which statement leaves the `while True:` loop when input is valid? (`break`)
3. `total / 5` with `total = 434` → ? (`86.8`)
4. Where should `total = 0` be placed? (Before the loop)
5. What is a boundary test? (Testing values at the limit, such as 0, 35, and 100)

## 7.10 Day 7 Checkpoint Test

1. Without looking, write the validation loop that reads marks from 0 to 100.
2. Change the pass mark to 40. Which lines do you edit? *(Only `pass_marks = 40`.)*
3. A student scores 100, 100, 100, 100, 100. What is the output? *(500.0 / 500, 100.00%, A+, PASS.)*

## 7.11 Expected Learning Outcome (Week 1)

You can write complete beginner programs that read and validate input, make decisions, repeat actions, and print a clean report, and you can explain the basic building blocks of Python.

---

# END OF PART 1 (DAYS 1–7)

## Coverage Check for Part 1

| Day | Syllabus items | Covered in |
|-----|----------------|------------|
| 1 | What is Python, history, features, applications, installing, VS Code, interpreter, running programs, `print()`, comments, indentation, basic syntax | §1.2–1.13 |
| 2 | Variables, naming rules, int, float, str, bool, `type()`, type conversion, dynamic typing, None | §2.2–2.12 |
| 3 | Arithmetic, comparison, logical, assignment, membership, identity, precedence, `==` vs `is` | §3.3–3.10 |
| 4 | `input()`, `int()`, `float()`, `str()`, input handling, type conversion, validation, interactive programs | §4.2–4.6 |
| 5 | `if`, `elif`, `else`, nested if, multiple conditions, logical conditions, truthy/falsy, real-world examples | §5.3–5.9 |
| 6 | `for`, `while`, `range()`, nested loops, `break`, `continue`, `pass`, patterns, tables, factorial, prime, Fibonacci | §6.3–6.12 |
| 7 | Revision, Student Marks Calculator (five subjects, total, average, percentage, grade, pass/fail, explanation, code) | §7.2–7.3 |

Every syllabus item for Days 1–7 is covered, and each day contains its objectives, notes, examples with outputs, 7 practice questions with answers, 4 coding exercises with solutions, common mistakes, interview Q&A, revision summary, quiz, checkpoint test, and learning outcome.

**Next: Part 2 (Days 8–14): Strings, Lists, Tuples and Sets, Dictionaries, Functions, Advanced Function Basics, and the Contact Management System project.** Reply "continue" to receive it.
