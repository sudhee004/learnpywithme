# Python Programming: 30-Day Study Notes (Part 3: Days 15–21)

> **Continuity note:** Part 1 covered Days 1–7 and Part 2 covered Days 8–14. This part covers Days 15–21. Part 4 (Days 22–28) comes next. All code is Python 3.10+.

## Part 3 Contents

- **Day 15:** Comprehensions
- **Day 16:** Exception Handling
- **Day 17:** File Handling
- **Day 18:** JSON and CSV
- **Day 19:** Modules and Packages
- **Day 20:** Object-Oriented Programming Fundamentals
- **Day 21:** OOP Advanced Concepts and Project (Bank Management System)

## New Glossary Terms (Part 3)

| Term | Simple Meaning |
|------|----------------|
| **Comprehension** | A short one-line way to build a list, set, or dictionary from an iterable. |
| **Exception** | An error that happens while the program is running. |
| **Traceback** | The report Python prints when an exception is not handled. |
| **Handler** | The `except` block that deals with an exception. |
| **Raise** | To create an exception on purpose with `raise`. |
| **File object** | The object returned by `open()`; you read or write through it. |
| **Context manager** | An object used with `with` that sets things up and cleans up automatically. |
| **Serialization** | Converting Python data to a text or byte format (like JSON) for storing or sending. |
| **Deserialization** | Converting stored text (like JSON) back into Python data. |
| **Module** | A single `.py` file with reusable code. |
| **Package** | A folder of modules (with an `__init__.py` file). |
| **Class** | A blueprint for creating objects. |
| **Object (instance)** | One thing created from a class. |
| **Attribute** | A variable that belongs to an object or class. |
| **Method** | A function that belongs to a class. |
| **Constructor** | The special method `__init__` that runs when an object is created. |
| **Encapsulation** | Keeping data and the code that uses it together, and protecting the data. |
| **Inheritance** | A class receiving the features of another class. |
| **Polymorphism** | Different classes responding to the same method name in their own way. |
| **Abstraction** | Showing only what is needed and hiding the details. |
| **Composition** | Building a class by putting other objects inside it ("has-a"). |

---

# WEEK 3: INTERMEDIATE PYTHON

---

# DAY 15: COMPREHENSIONS

## 15.1 Learning Objectives

1. Write list, set, and dictionary comprehensions.
2. Add conditions to filter or choose values.
3. Write nested comprehensions and read them correctly.
4. Compare comprehensions with traditional loops and decide which is clearer.

---

## 15.2 What is a Comprehension?

**Simple definition:** A comprehension is a short, readable way to **build a new collection from an existing iterable** in one line.

**Why we use it:** Many loops only exist to build a list: create an empty list, loop, append. A comprehension does the same job in one expression. It is shorter, usually easier to read, and often a little faster.

**General shape:**

```
[ expression  for item in iterable  if condition ]
   ^ what to      ^ where the items     ^ optional filter
     put in         come from
```

---

## 15.3 List Comprehensions

**Syntax:** `[expression for item in iterable]`

### Loop version vs comprehension version

```python
# Traditional loop
squares = []
for n in range(1, 6):
    squares.append(n * n)
print(squares)

# List comprehension
squares = [n * n for n in range(1, 6)]
print(squares)
```

**Output:**
```
[1, 4, 9, 16, 25]
[1, 4, 9, 16, 25]
```

**Step-by-step:** For each `n` in `range(1, 6)`, calculate `n * n` and put it in the new list.

### More examples

```python
names = ["asha", "ravi", "meera"]

print([name.upper() for name in names])
print([len(name) for name in names])
print([name.title() + "!" for name in names])
print([c for c in "hello"])
print([int(x) for x in "12345"])
print([x * 2 for x in range(5)])

words = "the quick brown fox".split()
print([word[0] for word in words])
```

**Output:**
```
['ASHA', 'RAVI', 'MEERA']
[4, 4, 5]
['Asha!', 'Ravi!', 'Meera!']
['h', 'e', 'l', 'l', 'o']
[1, 2, 3, 4, 5]
[0, 2, 4, 6, 8]
['t', 'q', 'b', 'f']
```

### Using a function inside a comprehension

```python
def to_fahrenheit(c):
    return c * 9 / 5 + 32

celsius = [0, 20, 37, 100]
print([to_fahrenheit(c) for c in celsius])
```

**Output:**
```
[32.0, 68.0, 98.6, 212.0]
```

### Working with two lists using `zip`

```python
prices = [100, 250, 80]
quantities = [2, 1, 5]
print([p * q for p, q in zip(prices, quantities)])
```

**Output:**
```
[200, 250, 400]
```

**Real-world use:** Convert text from a file to numbers, clean a list of names, apply a discount to all prices, extract one field from many records.

---

## 15.4 Conditional Comprehensions

There are **two different places** to put a condition. They do different jobs.

| Form | Syntax | Job |
|------|--------|-----|
| **Filter** (`if` at the end) | `[x for x in items if condition]` | **Keep** only some items |
| **Choose a value** (`if-else` at the front) | `[a if condition else b for x in items]` | **Change** the value for each item (no item is dropped) |

### Filtering with `if`

```python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

print([n for n in numbers if n % 2 == 0])
print([n for n in numbers if n > 5])
print([n * n for n in numbers if n % 2 == 1])

words = ["apple", "kiwi", "banana", "fig", "cherry"]
print([w for w in words if len(w) > 4])
print([w for w in words if w.startswith("b") or w.startswith("c")])
```

**Output:**
```
[2, 4, 6, 8, 10]
[6, 7, 8, 9, 10]
[1, 9, 25, 49, 81]
['apple', 'banana', 'cherry']
['banana', 'cherry']
```

### Choosing a value with `if-else`

The `if-else` goes **before** `for`.

```python
numbers = [1, 2, 3, 4, 5, 6]
print(["even" if n % 2 == 0 else "odd" for n in numbers])

marks = [85, 32, 67, 28, 91]
print(["Pass" if m >= 40 else "Fail" for m in marks])

values = [-3, 5, -1, 8]
print([v if v > 0 else 0 for v in values])
```

**Output:**
```
['odd', 'even', 'odd', 'even', 'odd', 'even']
['Pass', 'Fail', 'Pass', 'Fail', 'Pass']
[0, 5, 0, 8]
```

### Both together

```python
numbers = range(1, 11)
print([n * n if n % 2 == 0 else n for n in numbers if n > 3])
```

**Output:**
```
[16, 5, 36, 7, 64, 9, 100]
```

**Read it like this:** take each `n` that is greater than 3 (filter), then if it is even use its square, otherwise keep it.

### A common mistake

```python
# Wrong: SyntaxError (if-else placed at the end)
# [n for n in range(5) if n % 2 == 0 else 0]
```

An `else` is **not allowed** in the filter position. Move the whole `if-else` to the front.

---

## 15.5 Set Comprehensions

**Syntax:** `{expression for item in iterable}`

A set comprehension builds a **set**, so duplicates are removed automatically.

```python
numbers = [1, 2, 2, 3, 3, 3, 4]
print(sorted({n * n for n in numbers}))

words = ["Apple", "apple", "BANANA", "banana", "Cherry"]
unique_lower = {w.lower() for w in words}
print(sorted(unique_lower))

sentence = "hello world"
print(sorted({ch for ch in sentence if ch.isalpha()}))

print({n % 3 for n in range(10)})
```

**Output:**
```
[1, 4, 9, 16]
['apple', 'banana', 'cherry']
['d', 'e', 'h', 'l', 'o', 'r', 'w']
{0, 1, 2}
```

(Use `sorted()` when printing a set, because the order of a set is not fixed. The last line happens to print in order because small integers are stored in order, but do not rely on it.)

**Real-world use:** Unique email domains, unique tags, distinct first letters.

---

## 15.6 Dictionary Comprehensions

**Syntax:** `{key_expression: value_expression for item in iterable}`

```python
print({n: n * n for n in range(1, 6)})

names = ["Asha", "Ravi", "Meera"]
print({name: len(name) for name in names})

students = ["Asha", "Ravi", "Meera"]
marks = [92, 85, 78]
print({s: m for s, m in zip(students, marks)})
```

**Output:**
```
{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}
{'Asha': 4, 'Ravi': 4, 'Meera': 5}
{'Asha': 92, 'Ravi': 85, 'Meera': 78}
```

### Filtering and transforming an existing dictionary

```python
prices = {"pen": 10, "book": 250, "bag": 799, "eraser": 5}

print({item: price for item, price in prices.items() if price > 100})
print({item: price * 0.9 for item, price in prices.items()})
print({item.upper(): price for item, price in prices.items()})
```

**Output:**
```
{'book': 250, 'bag': 799}
{'pen': 9.0, 'book': 225.0, 'bag': 719.1, 'eraser': 4.5}
{'PEN': 10, 'BOOK': 250, 'BAG': 799, 'ERASER': 5}
```

### Swap keys and values

```python
original = {"a": 1, "b": 2, "c": 3}
print({value: key for key, value in original.items()})
```

**Output:**
```
{1: 'a', 2: 'b', 3: 'c'}
```

### Count characters

```python
text = "banana"
print({ch: text.count(ch) for ch in set(text)} == {"b": 1, "a": 3, "n": 2})
print({ch: text.count(ch) for ch in sorted(set(text))})
```

**Output:**
```
True
{'a': 3, 'b': 1, 'n': 2}
```

### Convert a list of pairs

```python
pairs = [("x", 1), ("y", 2)]
print(dict(pairs))
print({k: v for k, v in pairs})
```

**Output:**
```
{'x': 1, 'y': 2}
{'x': 1, 'y': 2}
```

---

## 15.7 Nested Comprehensions

A comprehension can have **more than one `for`**, or can contain another comprehension.

### Two `for` clauses (like nested loops)

```python
pairs = [(x, y) for x in [1, 2, 3] for y in ["a", "b"]]
print(pairs)
```

**Output:**
```
[(1, 'a'), (1, 'b'), (2, 'a'), (2, 'b'), (3, 'a'), (3, 'b')]
```

**Reading order:** the `for` clauses read **left to right in the same order as nested loops**:

```python
pairs = []
for x in [1, 2, 3]:
    for y in ["a", "b"]:
        pairs.append((x, y))
```

### Flatten a matrix

```python
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flat = [num for row in matrix for num in row]
print(flat)
```

**Output:**
```
[1, 2, 3, 4, 5, 6, 7, 8, 9]
```

Equivalent loop: `for row in matrix:` then `for num in row:` then `append(num)`.

### Build a matrix (a comprehension inside a comprehension)

```python
table = [[i * j for j in range(1, 4)] for i in range(1, 4)]
print(table)

grid = [[0 for _ in range(3)] for _ in range(2)]
print(grid)
```

**Output:**
```
[[1, 2, 3], [2, 4, 6], [3, 6, 9]]
[[0, 0, 0], [0, 0, 0]]
```

This is also the **correct** way to make a grid (Day 9 warned that `[[0]*3]*2` shares rows).

### Transpose a matrix

```python
matrix = [[1, 2, 3], [4, 5, 6]]
transposed = [[row[i] for row in matrix] for i in range(len(matrix[0]))]
print(transposed)
```

**Output:**
```
[[1, 4], [2, 5], [3, 6]]
```

### Nested comprehension with a condition

```python
matrix = [[1, -2, 3], [-4, 5, -6]]
print([[x for x in row if x > 0] for row in matrix])
print([x for row in matrix for x in row if x > 0])
```

**Output:**
```
[[1, 3], [5]]
[1, 3, 5]
```

The first keeps the row structure; the second flattens.

### Warning about readability

If you need more than two `for` clauses or complicated conditions, use ordinary loops. Code is read more often than it is written.

---

## 15.8 Generator Expressions (a short preview)

Replace the square brackets with round brackets to get a **generator expression**. It does not build the whole list in memory. It produces items one at a time.

```python
print(sum(n * n for n in range(1, 6)))
print(max(len(w) for w in ["apple", "fig", "banana"]))
print(any(n > 8 for n in [1, 5, 9]))
print(all(n > 0 for n in [1, 5, 9]))

gen = (n * n for n in range(3))
print(gen)
print(list(gen))
```

**Output:**
```
55
6
True
True
<generator object <genexpr> at 0x...>
[0, 1, 4]
```

The exact memory address in the `<generator ...>` line differs on every run. Generators are covered fully on Day 22.

---

## 15.9 Traditional Loops vs Comprehensions

| Point | Traditional loop | Comprehension |
|-------|------------------|---------------|
| Length | Several lines | One line |
| Best for | Complex logic, several steps, side effects (printing, writing files) | Simple "build a collection from another" |
| Readability | Clear for beginners and for long logic | Clear when short; unreadable when too long |
| Speed | Slightly slower (repeated `append`) | Slightly faster |
| Can use `break` / `continue` | Yes | No |
| Creates | Anything | A new list, set, or dict |

### Same task three ways: get the squares of the even numbers

```python
numbers = [1, 2, 3, 4, 5, 6]

result1 = []
for n in numbers:
    if n % 2 == 0:
        result1.append(n * n)

result2 = [n * n for n in numbers if n % 2 == 0]

result3 = list(map(lambda n: n * n, filter(lambda n: n % 2 == 0, numbers)))

print(result1)
print(result2)
print(result3)
print(result1 == result2 == result3)
```

**Output:**
```
[4, 16, 36]
[4, 16, 36]
[4, 16, 36]
True
```

The comprehension is usually the clearest of the three.

### When NOT to use a comprehension

```python
# Using a comprehension only for side effects: bad style
[print(n) for n in range(3)]

# Better: a normal loop
for n in range(3):
    print(n)
```

**Output:**
```
0
1
2
0
1
2
```

A comprehension builds a list that nobody uses here. Use a loop when you only want to **do** something.

---

## 15.10 Practical Examples

### Example 1: Clean user input data

```python
raw = ["  Asha ", "RAVI", " meera", "", "  "]
clean = [name.strip().title() for name in raw if name.strip()]
print(clean)
```

**Output:**
```
['Asha', 'Ravi', 'Meera']
```

### Example 2: Extract only the numbers from a mixed list

```python
data = ["10", "abc", "25", "x7", "3"]
numbers = [int(x) for x in data if x.isdigit()]
print(numbers)
print(sum(numbers))
```

**Output:**
```
[10, 25, 3]
38
```

### Example 3: Convert marks to grades

```python
def grade(m):
    return "A" if m >= 80 else "B" if m >= 60 else "C"

marks = {"Asha": 92, "Ravi": 71, "Meera": 55}
print({name: grade(m) for name, m in marks.items()})
```

**Output:**
```
{'Asha': 'A', 'Ravi': 'B', 'Meera': 'C'}
```

### Example 4: Prime numbers up to 30

```python
def is_prime(n):
    return n > 1 and all(n % d != 0 for d in range(2, int(n ** 0.5) + 1))

print([n for n in range(30) if is_prime(n)])
```

**Output:**
```
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```

### Example 5: Word lengths and longest word

```python
sentence = "Comprehensions make Python code short and clear"
lengths = {word: len(word) for word in sentence.split()}
print(lengths)
longest = max(lengths, key=lengths.get)
print(longest)
```

**Output:**
```
{'Comprehensions': 14, 'make': 4, 'Python': 6, 'code': 4, 'short': 5, 'and': 3, 'clear': 5}
Comprehensions
```

### Example 6: Pythagorean triples with side up to 20

```python
triples = [(a, b, c)
           for a in range(1, 21)
           for b in range(a, 21)
           for c in range(b, 21)
           if a * a + b * b == c * c]
print(triples)
```

**Output:**
```
[(3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 15, 17), (9, 12, 15), (12, 16, 20)]
```

### Example 7: Remove vowels and keep digits

```python
text = "Python3 is fun 2025"
print("".join(ch for ch in text if ch.lower() not in "aeiou"))
print("".join(ch for ch in text if ch.isdigit()))
```

**Output:**
```
Pythn3 s fn 2025
32025
```

### Example 8: Separate even and odd positions

```python
letters = "abcdefgh"
print([ch for i, ch in enumerate(letters) if i % 2 == 0])
print([ch for i, ch in enumerate(letters) if i % 2 == 1])
```

**Output:**
```
['a', 'c', 'e', 'g']
['b', 'd', 'f', 'h']
```

---

## 15.11 Common Mistakes (Day 15)

| Mistake | Problem | Fix |
|---------|---------|-----|
| `[x for x in items if cond else y]` | `SyntaxError` | `[y if not cond else x for x in items]` or put `if-else` at the front |
| `[x if cond for x in items]` | `SyntaxError` (`if` without `else` in front) | Put the plain `if` at the end |
| Too many nested `for`s and conditions | Unreadable | Use normal loops |
| Using a comprehension just to print | Wasteful list of `None` | Use a `for` loop |
| Forgetting that `{}` with `key: value` is a dict but `{x for ...}` is a set | Wrong type | Check for the colon |
| `{}` comprehension for an empty set | `{}` is a dict | `set()` |
| Modifying the original list inside the comprehension | Confusing | Build a new collection |
| Using a very large list comprehension just to sum | Wastes memory | Use a generator: `sum(x for x in ...)` |
| Variables leaking? (they do **not** leak in Python 3) | None | The loop variable exists only inside the comprehension |

## 15.12 Day 15 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is a list comprehension? | A concise way to build a list: `[expr for x in iterable if cond]`. |
| 2 | Where does `if-else` go in a comprehension? | Before the `for`. A plain filter `if` goes after the iterable. |
| 3 | How do you build a dictionary from two lists? | `{k: v for k, v in zip(keys, values)}` or `dict(zip(keys, values))`. |
| 4 | Is a comprehension faster than a loop? | Usually a bit faster, because it avoids repeated method lookups for `append`. Readability matters more. |
| 5 | What is the difference between `[...]` and `(... for ...)`? | The first builds a list in memory; the second is a lazy generator expression. |
| 6 | How do you flatten a nested list? | `[x for row in matrix for x in row]`. |
| 7 | Can a comprehension have `break`? | No. Use a normal loop. |
| 8 | What does `{x % 3 for x in range(10)}` return? | `{0, 1, 2}` (a set). |
| 9 | Do comprehension variables leak into the surrounding scope? | No, not in Python 3. |
| 10 | When should you avoid a comprehension? | When the logic is long, needs several statements, or is only for side effects. |

## 15.13 Day 15 Practice Questions

1. Write a list comprehension for the cubes of 1 to 5.
2. What is `[x for x in range(10) if x % 3 == 0]`?
3. What is `["a" if x > 2 else "b" for x in [1, 2, 3, 4]]`?
4. What does `{c for c in "mississippi"}` give (as a sorted list)?
5. Write a dictionary comprehension that maps each word in `["one", "three"]` to its length.
6. What is `[[0] * 2 for _ in range(2)]`?
7. What is the difference between `[x for x in a if x > 0]` and `[x if x > 0 else 0 for x in a]`?
8. What does `sum(x for x in range(5))` return, and why is it better than `sum([x for x in range(5)])` for big ranges?

### Answers (Day 15 Practice Questions)

1. `[n ** 3 for n in range(1, 6)]` → `[1, 8, 27, 64, 125]`.
2. `[0, 3, 6, 9]`.
3. `['b', 'b', 'a', 'a']`.
4. `['i', 'm', 'p', 's']`.
5. `{w: len(w) for w in ["one", "three"]}` → `{'one': 3, 'three': 5}`.
6. `[[0, 0], [0, 0]]`.
7. The first **drops** non-positive items (the result may be shorter). The second **keeps every item** and replaces negatives with 0 (same length).
8. `10`. The generator version does not build a temporary list, so it uses less memory.

## 15.14 Day 15 Coding Exercises

### Exercise 1: Squares of numbers divisible by 3

```python
print([n * n for n in range(1, 21) if n % 3 == 0])
```

**Output:**
```
[9, 36, 81, 144, 225, 324]
```

### Exercise 2: Capitalise only the long words

```python
words = ["python", "is", "a", "popular", "language"]
print([w.capitalize() if len(w) > 3 else w for w in words])
```

**Output:**
```
['Python', 'is', 'a', 'Popular', 'Language']
```

### Exercise 3: Dictionary of students who passed

```python
marks = {"Asha": 92, "Ravi": 35, "Meera": 78, "Dev": 28}
passed = {name: m for name, m in marks.items() if m >= 40}
print(passed)
print(list(passed))
```

**Output:**
```
{'Asha': 92, 'Meera': 78}
['Asha', 'Meera']
```

### Exercise 4: Count words that start with each letter (set + dict comprehension)

```python
words = ["apple", "avocado", "banana", "blueberry", "cherry"]
letters = sorted({w[0] for w in words})
print({letter: [w for w in words if w[0] == letter] for letter in letters})
```

**Output:**
```
{'a': ['apple', 'avocado'], 'b': ['banana', 'blueberry'], 'c': ['cherry']}
```

### Exercise 5: Multiplication table as a nested list

```python
table = [[i * j for j in range(1, 6)] for i in range(1, 6)]
for row in table:
    print(row)
```

**Output:**
```
[1, 2, 3, 4, 5]
[2, 4, 6, 8, 10]
[3, 6, 9, 12, 15]
[4, 8, 12, 16, 20]
[5, 10, 15, 20, 25]
```

### Exercise 6 (Bonus): Rewrite this loop as a comprehension

```python
result = []
for word in ["Hello", "World", "Python"]:
    if "o" in word.lower():
        result.append(word.upper())
print(result)

print([word.upper() for word in ["Hello", "World", "Python"] if "o" in word.lower()])
```

**Output:**
```
['HELLO', 'WORLD', 'PYTHON']
['HELLO', 'WORLD', 'PYTHON']
```

## 15.15 Day 15 Revision Summary

- List: `[expr for x in it if cond]`. Set: `{expr for x in it}`. Dict: `{k: v for x in it}`.
- Filter `if` goes at the **end**; value-choosing `if-else` goes at the **front**.
- Multiple `for` clauses read in the same order as nested loops.
- Round brackets make a **generator expression** (lazy, memory-friendly).
- Use a comprehension to build a collection; use a loop for side effects or complex logic.

## 15.16 Day 15 Daily Quiz

1. `[x * 2 for x in range(3)]` → ? (`[0, 2, 4]`)
2. `{x for x in [1, 1, 2]}` → ? (`{1, 2}`)
3. Which comes first, `for` or `if-else` value choice? (the `if-else`)
4. `{k: v for k, v in [("a", 1)]}` → ? (`{'a': 1}`)
5. Can you use `break` in a comprehension? (No)

## 15.17 Day 15 Checkpoint Test

1. Write one line that makes a list of the lengths of all words in `"learn python every day"`.
2. Turn `{"a": 1, "b": 2}` into `{"a": 10, "b": 20}` with a comprehension.
3. Flatten `[[1, 2], [3], [4, 5]]` with a nested comprehension.

## 15.18 Expected Learning Outcome

You can build lists, sets, and dictionaries in one readable line, filter and transform with conditions, flatten nested data, and choose between a comprehension and a loop.

---

# DAY 16: EXCEPTION HANDLING

## 16.1 Learning Objectives

1. Explain errors vs exceptions and the three kinds of errors.
2. Read a traceback.
3. Use `try`, `except`, `else`, and `finally` correctly.
4. Handle several exceptions.
5. Raise exceptions with `raise` and write custom exceptions.

---

## 16.2 Errors vs Exceptions

**Simple definition:** An **error** is a problem in your program. An **exception** is an error that happens **while the program is running** and that Python can report and let you handle.

When an exception is not handled, the program **stops** and prints a traceback.

### Three kinds of problems

| Kind | When it appears | Example | Python reports it? |
|------|-----------------|---------|--------------------|
| **Syntax error** | Before the program runs (while Python reads the code) | Missing colon or bracket | Yes (`SyntaxError`) |
| **Runtime error (exception)** | While the program runs | Divide by zero, missing file | Yes (`ZeroDivisionError`, `FileNotFoundError`, ...) |
| **Logical error** | The program runs but gives a wrong answer | Using `+` when you meant `*` | **No**. You find it by testing |

---

## 16.3 Syntax Errors

Python cannot run any part of the file until the syntax is correct.

```python
if 5 > 3
    print("Yes")
```

**Output (error):**
```
  File "demo.py", line 1
    if 5 > 3
            ^
SyntaxError: expected ':'
```

Other common syntax errors: an unclosed bracket or quote, `=` instead of `==` in a condition, wrong indentation (`IndentationError`), using a keyword as a variable name.

A syntax error is **not** caught with `try/except` in the same file, because the file never starts running. Fix the code instead.

### A logical error (no error message at all)

```python
def average(a, b):
    return a + b / 2

print(average(10, 20))
```

**Output:**
```
20.0
```

Python is not complaining, but the answer should be `15.0`. The bug is the missing brackets: `(a + b) / 2`. Only testing finds logical errors.

---

## 16.4 Runtime Errors (Exceptions) and Tracebacks

### Common built-in exceptions

| Exception | Cause | Example |
|-----------|-------|---------|
| `ZeroDivisionError` | Dividing by zero | `10 / 0` |
| `ValueError` | Right type, wrong value | `int("abc")` |
| `TypeError` | Wrong type for an operation | `1 + "2"` |
| `IndexError` | Index out of range | `[1, 2, 3][5]` |
| `KeyError` | Missing dictionary key | `{"a": 1}["b"]` |
| `NameError` | Name not defined | `print(undefined_name)` |
| `AttributeError` | Object has no such attribute | `(5).append(1)` |
| `FileNotFoundError` | File does not exist | `open("missing.txt")` |
| `ModuleNotFoundError` | Module cannot be imported | `import not_a_module` |
| `ImportError` | Import failed (parent of the above) | |
| `StopIteration` | Iterator is finished | `next(iter([]))` |
| `RecursionError` | Recursion too deep | A function that calls itself forever |
| `AssertionError` | An `assert` failed | `assert 1 == 2` |
| `KeyboardInterrupt` | User pressed Ctrl+C | |

### Examples with real messages

```python
tests = [
    ("10 / 0", lambda: 10 / 0),
    ("int('abc')", lambda: int("abc")),
    ("1 + '2'", lambda: 1 + "2"),
    ("[1, 2, 3][5]", lambda: [1, 2, 3][5]),
    ("{'a': 1}['b']", lambda: {"a": 1}["b"]),
    ("(5).append(1)", lambda: (5).append(1)),
    ("open('missing.txt')", lambda: open("missing.txt")),
]

for label, action in tests:
    try:
        action()
    except Exception as error:
        print(f"{label:22} -> {type(error).__name__}: {error}")
```

**Output:**
```
10 / 0                 -> ZeroDivisionError: division by zero
int('abc')             -> ValueError: invalid literal for int() with base 10: 'abc'
1 + '2'                -> TypeError: unsupported operand type(s) for +: 'int' and 'str'
[1, 2, 3][5]           -> IndexError: list index out of range
{'a': 1}['b']          -> KeyError: 'b'
(5).append(1)          -> AttributeError: 'int' object has no attribute 'append'
open('missing.txt')    -> FileNotFoundError: [Errno 2] No such file or directory: 'missing.txt'
```

(This uses `try/except`, which is explained next.)

### Reading a traceback

```python
def divide(a, b):
    return a / b

def calculate():
    return divide(10, 0)

calculate()
```

**Output (error):**
```
Traceback (most recent call last):
  File "demo.py", line 7, in <module>
    calculate()
    ~~~~~~~~~^^
  File "demo.py", line 5, in calculate
    return divide(10, 0)
  File "demo.py", line 2, in divide
    return a / b
           ~~^~~
ZeroDivisionError: division by zero
```

**How to read it:**

1. **Read from the bottom.** The last line gives the **type** and **message** of the error: `ZeroDivisionError: division by zero`.
2. The line above it is where the error happened (`return a / b`, line 2, in `divide`).
3. Reading upwards shows the **chain of calls** that led there: `<module>` → `calculate` → `divide`.
4. The `~~^~~` marker lines (Python 3.11+) point to the exact part of the line.

---

## 16.5 `try` and `except`

**Syntax:**

```python
try:
    # code that might fail
except SomeError:
    # what to do if it fails
```

**How it works:** Python runs the `try` block. If an exception happens, it jumps **immediately** to the matching `except` block. If nothing goes wrong, the `except` block is skipped.

```python
try:
    number = int("42")
    print("Converted:", number)
except ValueError:
    print("That is not a number.")

try:
    number = int("forty-two")
    print("Converted:", number)
except ValueError:
    print("That is not a number.")

print("Program continues")
```

**Output:**
```
Converted: 42
That is not a number.
Program continues
```

### Getting the error message with `as`

```python
try:
    result = 10 / 0
except ZeroDivisionError as error:
    print("Error:", error)
    print("Type:", type(error).__name__)
```

**Output:**
```
Error: division by zero
Type: ZeroDivisionError
```

### Lines after the error are skipped

```python
try:
    print("Step 1")
    x = 1 / 0
    print("Step 2 (never runs)")
except ZeroDivisionError:
    print("Caught the error")
```

**Output:**
```
Step 1
Caught the error
```

---

## 16.6 Handling Multiple Exceptions

### Several `except` blocks

```python
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "Cannot divide by zero"
    except TypeError:
        return "Both values must be numbers"

print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(safe_divide(10, "2"))
```

**Output:**
```
5.0
Cannot divide by zero
Both values must be numbers
```

### One `except` for several exceptions (use a tuple)

```python
def to_number(text):
    try:
        return int(text)
    except (ValueError, TypeError):
        return None

print(to_number("25"))
print(to_number("abc"))
print(to_number(None))
```

**Output:**
```
25
None
None
```

### The exception hierarchy

Exceptions form a family tree. A parent `except` also catches its children.

```
BaseException
 ├── KeyboardInterrupt
 ├── SystemExit
 └── Exception                  <- almost all errors you handle inherit from this
      ├── ArithmeticError
      │    └── ZeroDivisionError
      ├── LookupError
      │    ├── IndexError
      │    └── KeyError
      ├── ValueError
      ├── TypeError
      ├── OSError
      │    └── FileNotFoundError
      └── ...
```

```python
try:
    [1, 2, 3][10]
except LookupError as error:
    print("Caught by the parent class:", type(error).__name__)
```

**Output:**
```
Caught by the parent class: IndexError
```

**Order matters:** put **specific** exceptions **before** general ones. Python uses the **first** matching `except`.

```python
try:
    x = {"a": 1}["z"]
except KeyError:
    print("Specific: key missing")
except Exception:
    print("General: something else")
```

**Output:**
```
Specific: key missing
```

### Catching everything: `except Exception`

```python
try:
    value = int("x")
except Exception as error:
    print("Something went wrong:", error)
```

**Output:**
```
Something went wrong: invalid literal for int() with base 10: 'x'
```

> **Avoid a bare `except:`** (with nothing after it). It also catches `KeyboardInterrupt` (Ctrl+C) and `SystemExit`, so you cannot stop your own program. Use `except Exception` at most, and prefer specific exceptions.

---

## 16.7 `else` and `finally`

| Block | Runs when |
|-------|-----------|
| `try` | Always first |
| `except` | Only if an exception happens in `try` |
| `else` | Only if **no** exception happened |
| `finally` | **Always**, whether or not there was an exception |

```python
def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("  except: cannot divide by zero")
    else:
        print("  else: success, result =", result)
    finally:
        print("  finally: done")

print("divide(10, 2)")
divide(10, 2)
print("divide(10, 0)")
divide(10, 0)
```

**Output:**
```
divide(10, 2)
  else: success, result = 5.0
  finally: done
divide(10, 0)
  except: cannot divide by zero
  finally: done
```

**Why use `else`?** It keeps the risky code in `try` as **short** as possible. Code that should run only on success goes in `else`, so errors in that code are not accidentally caught by the `except`.

**Why use `finally`?** For **clean-up** that must always happen: closing a file, closing a database connection, releasing a lock.

### `finally` runs even with `return`

```python
def test():
    try:
        return "from try"
    finally:
        print("finally still runs")

print(test())
```

**Output:**
```
finally still runs
from try
```

### Clean-up example

```python
def read_first_line(path):
    file = None
    try:
        file = open(path)
        return file.readline()
    except FileNotFoundError:
        return "(file not found)"
    finally:
        if file is not None:
            file.close()
            print("file closed")

print(read_first_line("nothing_here.txt"))
```

**Output:**
```
(file not found)
```

(On Day 17 you will learn the `with` statement, which does this clean-up for you automatically.)

---

## 16.8 Raising Exceptions with `raise`

**Simple definition:** `raise` creates an exception **on purpose**.

**Why:** To stop a function when it receives invalid data, instead of silently producing wrong results.

```python
def set_age(age):
    if not isinstance(age, int):
        raise TypeError("Age must be an integer")
    if age < 0 or age > 150:
        raise ValueError(f"Age {age} is not realistic")
    return age

for value in (25, -5, "ten"):
    try:
        print("Age set to", set_age(value))
    except (TypeError, ValueError) as error:
        print(type(error).__name__ + ":", error)
```

**Output:**
```
Age set to 25
ValueError: Age -5 is not realistic
TypeError: Age must be an integer
```

### Re-raising with a bare `raise`

Use `raise` inside an `except` block to log something and then pass the error up.

```python
def process(value):
    try:
        return 10 / value
    except ZeroDivisionError:
        print("process(): logging the problem")
        raise

try:
    process(0)
except ZeroDivisionError:
    print("main: handled the re-raised error")
```

**Output:**
```
process(): logging the problem
main: handled the re-raised error
```

### Exception chaining with `raise ... from`

```python
def load_age(text):
    try:
        return int(text)
    except ValueError as error:
        raise RuntimeError("Could not load age") from error

try:
    load_age("abc")
except RuntimeError as error:
    print("Outer:", error)
    print("Cause:", error.__cause__)
```

**Output:**
```
Outer: Could not load age
Cause: invalid literal for int() with base 10: 'abc'
```

---

## 16.9 Custom Exceptions

**Simple definition:** A custom exception is your own exception class, created by **inheriting from `Exception`**.

**Why:** Names like `InsufficientFundsError` describe the real problem better than a generic `ValueError`, and callers can catch exactly what they care about.

### The simplest custom exception

```python
class InvalidMarksError(Exception):
    """Raised when marks are outside 0-100."""
    pass

def check_marks(marks):
    if not 0 <= marks <= 100:
        raise InvalidMarksError(f"Marks {marks} must be between 0 and 100")
    return marks

try:
    check_marks(120)
except InvalidMarksError as error:
    print("Caught:", error)
```

**Output:**
```
Caught: Marks 120 must be between 0 and 100
```

(`class` is explained fully on Day 20. For now, "a class that inherits from `Exception`" is enough.)

### A custom exception with extra data

```python
class InsufficientFundsError(Exception):
    def __init__(self, balance, amount):
        self.balance = balance
        self.amount = amount
        super().__init__(f"Cannot withdraw {amount}; balance is only {balance}")

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFundsError(balance, amount)
    return balance - amount

try:
    withdraw(500, 800)
except InsufficientFundsError as error:
    print(error)
    print("Short by:", error.amount - error.balance)
```

**Output:**
```
Cannot withdraw 800; balance is only 500
Short by: 300
```

### A small family of exceptions

```python
class BankError(Exception):
    """Base class for all bank errors."""

class InsufficientFundsError(BankError):
    pass

class AccountNotFoundError(BankError):
    pass

def risky(kind):
    if kind == 1:
        raise InsufficientFundsError("Not enough money")
    if kind == 2:
        raise AccountNotFoundError("No such account")
    return "OK"

for kind in (0, 1, 2):
    try:
        print(risky(kind))
    except BankError as error:
        print(type(error).__name__, "-", error)
```

**Output:**
```
OK
InsufficientFundsError - Not enough money
AccountNotFoundError - No such account
```

Catching the base class `BankError` handles every bank-related error at once. You will use this design in the Day 21 project.

---

## 16.10 Practical Examples

### Example 1: A safe number reader (retry loop)

```python
def read_int(prompt, low, high):
    while True:
        try:
            value = int(input(prompt))
        except ValueError:
            print("  Please type a whole number.")
            continue
        if low <= value <= high:
            return value
        print(f"  Number must be between {low} and {high}.")

age = read_int("Age (1-120): ", 1, 120)
print("Age is", age)
```

**Sample run:**
```
Age (1-120): abc
  Please type a whole number.
Age (1-120): 500
  Number must be between 1 and 120.
Age (1-120): 30
Age is 30
```

### Example 2: Safe dictionary lookup and list index

```python
inventory = {"pen": 10, "book": 4}
items = ["pen", "book", "bag"]

for name in items:
    try:
        print(name, "->", inventory[name])
    except KeyError:
        print(name, "-> not in stock")

numbers = [10, 20, 30]
for position in (1, 5):
    try:
        print("Index", position, "->", numbers[position])
    except IndexError:
        print("Index", position, "-> out of range")
```

**Output:**
```
pen -> 10
book -> 4
bag -> not in stock
Index 1 -> 20
Index 5 -> out of range
```

(For simple cases, `inventory.get(name, "not in stock")` is shorter. Use exceptions when failure is rare or the code is more complex.)

### Example 3: Average of a list of text values, skipping bad data

```python
data = ["10", "20", "abc", "30", "", "40"]
numbers = []
bad = []

for item in data:
    try:
        numbers.append(float(item))
    except ValueError:
        bad.append(item)

print("Valid numbers:", numbers)
print("Skipped:", bad)
print("Average:", sum(numbers) / len(numbers))
```

**Output:**
```
Valid numbers: [10.0, 20.0, 30.0, 40.0]
Skipped: ['abc', '']
Average: 25.0
```

### Example 4: Retry a flaky action

```python
attempts = 0

def flaky():
    global attempts
    attempts += 1
    if attempts < 3:
        raise ConnectionError(f"Network down (attempt {attempts})")
    return "Connected!"

for try_number in range(1, 5):
    try:
        print(flaky())
        break
    except ConnectionError as error:
        print("Failed:", error)
else:
    print("Gave up")
```

**Output:**
```
Failed: Network down (attempt 1)
Failed: Network down (attempt 2)
Connected!
```

### Example 5: Calculator that never crashes

```python
def calculate(a, op, b):
    try:
        a, b = float(a), float(b)
        if op == "+":
            return a + b
        if op == "-":
            return a - b
        if op == "*":
            return a * b
        if op == "/":
            return a / b
        raise ValueError(f"Unknown operator {op!r}")
    except ZeroDivisionError:
        return "Error: division by zero"
    except ValueError as error:
        return f"Error: {error}"

print(calculate(8, "+", 2))
print(calculate(8, "/", 0))
print(calculate("x", "+", 2))
print(calculate(8, "%", 2))
```

**Output:**
```
10.0
Error: division by zero
Error: could not convert string to float: 'x'
Error: Unknown operator '%'
```

### Example 6: Context for `assert` (preview of Day 26)

```python
def average(numbers):
    assert len(numbers) > 0, "numbers must not be empty"
    return sum(numbers) / len(numbers)

try:
    print(average([4, 6]))
    print(average([]))
except AssertionError as error:
    print("AssertionError:", error)
```

**Output:**
```
5.0
AssertionError: numbers must not be empty
```

`assert` checks things that **should never be false** while you develop. Do not use it to validate user input.

---

## 16.11 Best Practices

| Do | Do not |
|----|--------|
| Catch **specific** exceptions (`ValueError`) | Use a bare `except:` |
| Keep the `try` block **small** | Wrap the whole program in one `try` |
| Handle the error where you know how to fix it | Catch an error and ignore it (`except: pass`) |
| Show a clear message or log it | Print nothing and continue silently |
| Use `finally` or `with` for clean-up | Forget to close files and connections |
| Raise exceptions for invalid input in your functions | Return special values like `-1` for errors when an exception is clearer |
| Create custom exceptions for your application | Use `Exception("error")` everywhere |
| Use `raise` (bare) to re-raise | Use `raise e` (it makes the traceback less clear) |

**EAFP vs LBYL:** Python style prefers **"Easier to Ask Forgiveness than Permission"** (try the action and handle the failure) over **"Look Before You Leap"** (check everything first). Both are valid; EAFP avoids race conditions (for example, a file deleted between your check and your use).

---

## 16.12 Common Mistakes (Day 16)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Bare `except:` | Hides every error, even Ctrl+C | `except ValueError:` or `except Exception as e:` |
| `except: pass` | Errors disappear silently | Print, log, or re-raise |
| General exception before specific | The specific block never runs | Put specific ones first |
| Very large `try` block | Hard to know what failed | Wrap only the risky line(s) |
| Forgetting `as error` when you need the message | Cannot print the details | `except ValueError as error:` |
| Using the variable `error` after the `except` block | It is deleted at the end of the block | Copy it if needed |
| Catching an error and returning `None` without telling the caller | Hidden bugs later | Return a clear value or raise |
| Using exceptions for normal flow of simple checks | Slower and unclear | Use `if` for common cases |
| Trying to catch a `SyntaxError` in the same file | The file never runs | Fix the syntax |
| `raise "message"` | `TypeError`: exceptions must derive from `BaseException` | `raise ValueError("message")` |

## 16.13 Day 16 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | Difference between an error and an exception? | A syntax error stops the program before it runs. An exception is raised while the program runs and can be handled. |
| 2 | What are the keywords of exception handling? | `try`, `except`, `else`, `finally`, `raise`. |
| 3 | When does `else` run in `try/except/else`? | Only if the `try` block raised no exception. |
| 4 | Does `finally` always run? | Yes, even after `return`, `break`, or an unhandled exception (except if the process is killed). |
| 5 | Why is a bare `except:` bad? | It catches everything, including `KeyboardInterrupt`, and hides bugs. |
| 6 | How do you create a custom exception? | `class MyError(Exception): pass` (optionally with `__init__`). |
| 7 | What is the difference between `raise` and `raise e`? | A bare `raise` re-raises the current exception with its original traceback. |
| 8 | What is exception chaining? | `raise NewError from old_error` links the new exception to its cause. |
| 9 | What does `except (A, B):` do? | Handles either exception type with one block. |
| 10 | What is EAFP? | "Easier to Ask Forgiveness than Permission": try first, handle failures. |
| 11 | What is the parent class of most exceptions you handle? | `Exception` (which inherits from `BaseException`). |
| 12 | Can you catch a `ZeroDivisionError` with `except ArithmeticError`? | Yes, `ArithmeticError` is its parent. |

## 16.14 Day 16 Practice Questions

1. What type of exception does `int("3.5")` raise?
2. What is printed? `try: print(1 / 0)` / `except ZeroDivisionError: print("A")` / `finally: print("B")`
3. When does an `else` block of a `try` statement run?
4. Which exception is raised by `{"a": 1}["b"]`? By `[1, 2][5]`?
5. What is wrong with `except Exception: ... except ValueError: ...` (in that order)?
6. How do you raise a `ValueError` with the message "negative"?
7. Write the first line of a custom exception called `OutOfStockError`.
8. What is the output? `def f(): try: return 1 finally: print("x")` then `print(f())`

### Answers (Day 16 Practice Questions)

1. `ValueError` (`int()` cannot parse a decimal string).
2. `A` then `B`.
3. Only when no exception occurred in the `try` block.
4. `KeyError`; `IndexError`.
5. `Exception` catches everything first, so the `ValueError` block can never run. Put the specific one first.
6. `raise ValueError("negative")`.
7. `class OutOfStockError(Exception):`
8. It prints `x` first (from `finally`), then `1`.

## 16.15 Day 16 Coding Exercises

### Exercise 1: Safe division function

```python
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
    except TypeError:
        return "invalid types"

print(safe_divide(9, 3))
print(safe_divide(9, 0))
print(safe_divide("9", 3))
```

**Output:**
```
3.0
None
invalid types
```

### Exercise 2: Convert a list of strings, reporting each failure

```python
values = ["5", "x", "7.5", "9"]

for text in values:
    try:
        number = int(text)
    except ValueError as error:
        print(f"{text!r} failed: {error}")
    else:
        print(f"{text!r} -> {number}")
```

**Output:**
```
'5' -> 5
'x' failed: invalid literal for int() with base 10: 'x'
'7.5' failed: invalid literal for int() with base 10: '7.5'
'9' -> 9
```

### Exercise 3: Custom exception for a stack

```python
class EmptyStackError(Exception):
    pass

stack = []

def push(item):
    stack.append(item)

def pop():
    if not stack:
        raise EmptyStackError("Cannot pop from an empty stack")
    return stack.pop()

push(1)
push(2)
print(pop())
print(pop())
try:
    pop()
except EmptyStackError as error:
    print("Error:", error)
```

**Output:**
```
2
1
Error: Cannot pop from an empty stack
```

### Exercise 4: Validate a password with `raise`

```python
def validate_password(password):
    if len(password) < 8:
        raise ValueError("Password must have at least 8 characters")
    if not any(ch.isdigit() for ch in password):
        raise ValueError("Password must contain a digit")
    if password.isalnum():
        raise ValueError("Password must contain a symbol")
    return True

for pwd in ("abc", "abcdefgh", "abcdefg1", "abcdef1!"):
    try:
        validate_password(pwd)
        print(pwd, "-> OK")
    except ValueError as error:
        print(pwd, "->", error)
```

**Output:**
```
abc -> Password must have at least 8 characters
abcdefgh -> Password must contain a digit
abcdefg1 -> Password must contain a symbol
abcdef1! -> OK
```

### Exercise 5 (Bonus): `try/except/else/finally` flow printer

```python
def run(value):
    try:
        print("try: converting", repr(value))
        number = int(value)
    except ValueError:
        print("except: not an integer")
    else:
        print("else: got", number)
    finally:
        print("finally: end of attempt")

run("12")
run("zz")
```

**Output:**
```
try: converting '12'
else: got 12
finally: end of attempt
try: converting 'zz'
except: not an integer
finally: end of attempt
```

## 16.16 Day 16 Revision Summary

- Three problem types: **syntax** (before running), **runtime exceptions** (while running), **logical** (wrong answer, no message).
- Read a traceback **from the bottom**: error type and message first.
- `try` (risky code) → `except` (handle) → `else` (success only) → `finally` (always).
- Catch **specific** exceptions; specific before general; avoid a bare `except:`.
- `raise` creates an exception; bare `raise` re-raises; `raise X from Y` chains.
- Custom exceptions inherit from `Exception`; a base class lets callers catch a whole family.

## 16.17 Day 16 Daily Quiz

1. Which block always runs? (`finally`)
2. `int("x")` raises ______. (`ValueError`)
3. Which keyword creates an exception on purpose? (`raise`)
4. Should a bare `except:` be used? (No)
5. Which class do custom exceptions inherit from? (`Exception`)

## 16.18 Day 16 Checkpoint Test

1. Write code that asks for a number and prints its reciprocal, handling both invalid text and zero.
2. Create a custom exception `NegativeNumberError` and a function `square_root(x)` that raises it for negative input.
3. Explain the difference between `else` and `finally` in a `try` statement.

## 16.19 Expected Learning Outcome

You can read tracebacks, handle runtime errors without crashing, clean up with `finally`, raise your own exceptions, and design custom exceptions for an application.

---


# DAY 17: FILE HANDLING

## 17.1 Learning Objectives

1. Explain why programs need files.
2. Open, read, write, and append text files.
3. Use the `with` statement and understand why it is the best way to work with files.
4. Choose the correct file mode (`r`, `w`, `a`, `rb`, `wb`).
5. Work with file paths, including `pathlib`.
6. Handle file errors and build small file-based programs.

---

## 17.2 What is File Handling?

**Simple definition:** File handling means **reading data from files and writing data to files** from your program.

**Why we use it:** Variables live in memory (RAM), and everything in memory is **lost when the program ends**. Files live on the disk, so data in a file **survives** after the program closes.

| Storage | Where | Lasts after the program ends? |
|---------|-------|-------------------------------|
| Variables, lists, dicts | RAM | No |
| Files | Disk | **Yes** |

**Real-world uses:** saving settings, reading a log file, importing a list of students, writing a report, keeping a to-do list, reading text for analysis.

---

## 17.3 Opening a File with `open()`

**Syntax:**

```python
file = open("filename", "mode", encoding="utf-8")
```

- `filename`: the name or path of the file.
- `mode`: what you want to do (default is `"r"`).
- `encoding`: how characters are stored. Always write `encoding="utf-8"` for text files so special characters work on every computer.

### File modes

| Mode | Meaning | If the file does not exist | Existing content |
|------|---------|----------------------------|------------------|
| `"r"` | **Read** (default) | `FileNotFoundError` | Kept |
| `"w"` | **Write** | Created | **Erased!** |
| `"a"` | **Append** (add at the end) | Created | Kept |
| `"x"` | Create **only if new** | Created | `FileExistsError` if it exists |
| `"r+"` | Read and write | `FileNotFoundError` | Kept |
| `"b"` | Add to any mode for **binary** (`"rb"`, `"wb"`, `"ab"`) | | |
| `"t"` | Text (default; `"r"` means `"rt"`) | | |

### A first example

```python
file = open("hello.txt", "w", encoding="utf-8")
file.write("Hello, file!\n")
file.write("This is the second line.\n")
file.close()

file = open("hello.txt", "r", encoding="utf-8")
content = file.read()
file.close()

print(content)
```

**Output:**
```
Hello, file!
This is the second line.
```

**Step-by-step:**
1. `open(..., "w")` creates `hello.txt` and gives us a **file object**.
2. `write()` puts text in the file. `\n` is a new line.
3. `close()` finishes writing and releases the file. **Always close a file.**
4. We open it again in read mode, read everything, and print it.

---

## 17.4 Reading Files

For these examples, first create a sample file:

```python
with open("poem.txt", "w", encoding="utf-8") as f:
    f.write("Roses are red\nViolets are blue\nPython is fun\nAnd so are you\n")
```

### Four ways to read

| Method | Returns | Use when |
|--------|---------|----------|
| `read()` | The **whole file** as one string | Small files |
| `read(n)` | The next `n` characters | Reading in pieces |
| `readline()` | **One line** (including `\n`) | Reading line by line manually |
| `readlines()` | A **list** of all lines | You need all lines in a list |
| `for line in file:` | One line at a time | **Best for any size** |

```python
with open("poem.txt", "w", encoding="utf-8") as f:
    f.write("Roses are red\nViolets are blue\nPython is fun\nAnd so are you\n")

with open("poem.txt", encoding="utf-8") as f:
    print(repr(f.read()))

with open("poem.txt", encoding="utf-8") as f:
    print(repr(f.read(5)))
    print(repr(f.readline()))
    print(repr(f.readline()))
    print(f.readlines())
    print(repr(f.readline()))
```

**Output:**
```
'Roses are red\nViolets are blue\nPython is fun\nAnd so are you\n'
'Roses'
' are red\n'
'Violets are blue\n'
['Python is fun\n', 'And so are you\n']
''
```

**Explanation:**
- `repr()` shows the hidden `\n` characters.
- The file object remembers its position. Each read continues where the last one stopped.
- After the end of the file, `readline()` returns an **empty string** `''`.

### Looping over lines (the best way)

```python
with open("poem.txt", "w", encoding="utf-8") as f:
    f.write("Roses are red\nViolets are blue\nPython is fun\nAnd so are you\n")

with open("poem.txt", encoding="utf-8") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.strip())
```

**Output:**
```
1 Roses are red
2 Violets are blue
3 Python is fun
4 And so are you
```

This reads **one line at a time**, so even a 10 GB file works. `strip()` removes the `\n` at the end of each line. Without it, `print` would add a blank line after each line.

### Counting lines, words, and characters

```python
with open("poem.txt", "w", encoding="utf-8") as f:
    f.write("Roses are red\nViolets are blue\nPython is fun\nAnd so are you\n")

lines = words = chars = 0
with open("poem.txt", encoding="utf-8") as f:
    for line in f:
        lines += 1
        words += len(line.split())
        chars += len(line)

print("Lines:", lines)
print("Words:", words)
print("Characters:", chars)
```

**Output:**
```
Lines: 4
Words: 13
Characters: 60
```

### Reading a file into a list

```python
with open("poem.txt", "w", encoding="utf-8") as f:
    f.write("Roses are red\nViolets are blue\nPython is fun\nAnd so are you\n")

with open("poem.txt", encoding="utf-8") as f:
    lines = [line.rstrip("\n") for line in f]

print(lines)
print(lines[-1])
```

**Output:**
```
['Roses are red', 'Violets are blue', 'Python is fun', 'And so are you']
And so are you
```

---

## 17.5 Writing Files

### `write()` and `writelines()`

```python
with open("report.txt", "w", encoding="utf-8") as f:
    count = f.write("Title: Monthly Report\n")
    print("Characters written:", count)
    f.write("Sales: 1500\n")
    f.writelines(["Profit: 300\n", "Status: OK\n"])

with open("report.txt", encoding="utf-8") as f:
    print(f.read())
```

**Output:**
```
Characters written: 22
Title: Monthly Report
Sales: 1500
Profit: 300
Status: OK

```

**Notes:**
- `write()` returns the number of characters written.
- `write()` and `writelines()` do **not** add `\n` for you. Add it yourself.
- Only **strings** can be written to a text file. Convert numbers first: `f.write(str(100))`.
- You can also use `print(..., file=f)`, which adds the new line for you.

```python
with open("scores.txt", "w", encoding="utf-8") as f:
    for name, score in [("Asha", 92), ("Ravi", 85)]:
        print(f"{name}: {score}", file=f)

print(open("scores.txt", encoding="utf-8").read())
```

**Output:**
```
Asha: 92
Ravi: 85

```

### Mode `"w"` erases existing content

```python
with open("demo.txt", "w", encoding="utf-8") as f:
    f.write("first version\n")

with open("demo.txt", "w", encoding="utf-8") as f:
    f.write("second version\n")

with open("demo.txt", encoding="utf-8") as f:
    print(f.read())
```

**Output:**
```
second version

```

The first content is **gone**. This is the most common beginner surprise. Use `"a"` to keep old content.

### Safe creation with mode `"x"`

```python
with open("once.txt", "x", encoding="utf-8") as f:
    f.write("created")

try:
    with open("once.txt", "x", encoding="utf-8") as f:
        f.write("again")
except FileExistsError:
    print("File already exists, not overwritten")
```

**Output:**
```
File already exists, not overwritten
```

---

## 17.6 Appending to Files

Mode `"a"` adds new text at the **end** and keeps the old text. If the file does not exist, it is created.

```python
with open("log.txt", "w", encoding="utf-8") as f:
    f.write("Program started\n")

with open("log.txt", "a", encoding="utf-8") as f:
    f.write("User logged in\n")
    f.write("User logged out\n")

with open("log.txt", encoding="utf-8") as f:
    print(f.read())
```

**Output:**
```
Program started
User logged in
User logged out

```

### Write vs Append

| Point | `"w"` | `"a"` |
|-------|-------|-------|
| Existing content | **Deleted** | Kept |
| New text goes | From the beginning | At the end |
| Typical use | Save a fresh copy (settings, reports) | Logs, history, notes |

---

## 17.7 Closing Files and the `with` Statement

If you do not close a file:
- Data may stay in a buffer and **never reach the disk**.
- The operating system keeps the file locked, and you can run out of open files.

### The problem with `close()`

```python
file = open("data.txt", "w", encoding="utf-8")
file.write("important data")
# If an error happens here, close() is never reached!
file.close()
```

You can fix this with `try/finally`, but there is a cleaner way.

### The `with` statement (context manager)

```python
with open("data.txt", "w", encoding="utf-8") as file:
    file.write("important data")

print("Closed after the with block?", file.closed)
```

**Output:**
```
Closed after the with block? True
```

**How it works:** `with` opens the file, runs the indented block, and **always closes the file afterwards**, even if an error occurs inside the block. It is the recommended way to work with files.

### Several files at once

```python
with open("source.txt", "w", encoding="utf-8") as f:
    f.write("line one\nline two\n")

with open("source.txt", encoding="utf-8") as src, open("copy.txt", "w", encoding="utf-8") as dst:
    for line in src:
        dst.write(line.upper())

print(open("copy.txt", encoding="utf-8").read())
```

**Output:**
```
LINE ONE
LINE TWO

```

---

## 17.8 Binary Files: `rb` and `wb`

**Binary** mode reads and writes raw **bytes**, not text. Use it for images, PDFs, audio, ZIP files, or any non-text data. There is no `encoding` argument in binary mode.

```python
with open("data.bin", "wb") as f:
    f.write(bytes([72, 101, 108, 108, 111]))

with open("data.bin", "rb") as f:
    data = f.read()

print(data)
print(list(data))
print(data.decode("utf-8"))
print(type(data))
```

**Output:**
```
b'Hello'
[72, 101, 108, 108, 111]
Hello
<class 'bytes'>
```

### Copying any file in chunks

```python
import os

with open("original.bin", "wb") as f:
    f.write(bytes(range(256)) * 4)

def copy_file(source, target, chunk_size=256):
    with open(source, "rb") as src, open(target, "wb") as dst:
        while True:
            chunk = src.read(chunk_size)
            if not chunk:
                break
            dst.write(chunk)

copy_file("original.bin", "backup.bin")
print(os.path.getsize("original.bin"), os.path.getsize("backup.bin"))

with open("original.bin", "rb") as a, open("backup.bin", "rb") as b:
    print("Identical:", a.read() == b.read())
```

**Output:**
```
1024 1024
Identical: True
```

This works for photos, PDFs, or any file. Reading in chunks keeps memory use low.

---

## 17.9 File Position: `tell()` and `seek()`

```python
with open("poem.txt", "w", encoding="utf-8") as f:
    f.write("Roses are red\nViolets are blue\n")

with open("poem.txt", encoding="utf-8") as f:
    print(f.tell())
    f.read(5)
    print(f.tell())
    f.seek(0)
    print(f.readline().strip())
    f.seek(6)
    print(f.read(3))
```

**Output:**
```
0
5
Roses are red
are
```

`tell()` gives the current position and `seek(n)` moves to position `n` (`seek(0)` goes back to the start).

---

## 17.10 Working with File Paths

A **path** tells the computer where a file is.

| Kind | Example | Meaning |
|------|---------|---------|
| **Relative** | `"data/notes.txt"` | Starts from the **current working directory** (the folder from which you run the program) |
| **Absolute** | `"/home/asha/data/notes.txt"` or `"C:\\Users\\Asha\\notes.txt"` | Starts from the root of the drive |

**Windows tip:** Backslashes in strings are escape characters. Write `r"C:\Users\Asha\notes.txt"` (raw string), or use forward slashes `"C:/Users/Asha/notes.txt"`, which work on Windows too. The best solution is `pathlib` (below).

### The `os` module (older style)

```python
import os

os.makedirs("project/data", exist_ok=True)

with open(os.path.join("project", "data", "notes.txt"), "w", encoding="utf-8") as f:
    f.write("hi")

print(os.path.exists("project/data/notes.txt"))
print(os.listdir("project/data"))
print(os.path.basename("project/data/notes.txt"))
print(os.path.dirname("project/data/notes.txt"))
print(os.path.splitext("notes.txt"))
print(os.path.isfile("project/data"), os.path.isdir("project/data"))

os.remove("project/data/notes.txt")
print(os.listdir("project/data"))
```

**Output:**
```
True
['notes.txt']
notes.txt
project/data
('notes', '.txt')
False True
[]
```

(On Windows, `os.path.dirname` shows `project\data` with a backslash.) `os.getcwd()` returns the current working directory.

---

## 17.11 `pathlib` Basics (the modern way)

**Simple definition:** `pathlib` represents paths as **objects**. You join paths with `/`, and the same code works on Windows, macOS, and Linux.

```python
from pathlib import Path

p = Path("reports") / "2025" / "summary.txt"
print(p)
print(p.name)
print(p.stem)
print(p.suffix)
print(p.parent)
print(p.parts)
print(p.with_suffix(".csv"))
print(p.with_name("details.txt"))
```

**Output:**
```
reports/2025/summary.txt
summary.txt
summary
.txt
reports/2025
('reports', '2025', 'summary.txt')
reports/2025/summary.csv
reports/2025/details.txt
```

(On Windows the slashes print as backslashes.)

### Files and folders

```python
from pathlib import Path

folder = Path("workspace")
folder.mkdir(exist_ok=True)

note = folder / "note.txt"
note.write_text("Remember to revise Day 17.\n", encoding="utf-8")

print(note.exists(), note.is_file(), folder.is_dir())
print(note.read_text(encoding="utf-8"), end="")
print(note.stat().st_size, "bytes")

(folder / "b.txt").write_text("b", encoding="utf-8")
(folder / "a.log").write_text("a", encoding="utf-8")

print(sorted(item.name for item in folder.iterdir()))
print(sorted(item.name for item in folder.glob("*.txt")))

note.rename(folder / "renamed.txt")
print(sorted(item.name for item in folder.iterdir()))

for item in folder.iterdir():
    item.unlink()
folder.rmdir()
print(folder.exists())
```

**Output:**
```
True True True
Remember to revise Day 17.
27 bytes
['a.log', 'b.txt', 'note.txt']
['b.txt', 'note.txt']
['a.log', 'b.txt', 'renamed.txt']
False
```

### Common `pathlib` tools

| Tool | Purpose |
|------|---------|
| `Path.cwd()` / `Path.home()` | Current folder / user's home folder |
| `p.exists()`, `p.is_file()`, `p.is_dir()` | Check what a path is |
| `p.read_text()` / `p.write_text()` | Quick read or write of a whole text file |
| `p.open()` | Same as `open(p)` |
| `p.mkdir(parents=True, exist_ok=True)` | Create folders (including parents) |
| `p.iterdir()` / `p.glob("*.py")` / `p.rglob("*.py")` | List files; pattern search; search in all sub-folders |
| `p.unlink()` / `p.rmdir()` | Delete a file / an empty folder |
| `p.rename(new)` | Rename or move |
| `p.name`, `p.stem`, `p.suffix`, `p.parent` | Parts of the path |
| `p.resolve()` | Full absolute path |

For deleting a folder with content or copying files, use the `shutil` module: `shutil.copy(src, dst)`, `shutil.rmtree(folder)`.

---

## 17.12 Handling File Errors

```python
from pathlib import Path

def read_file_safely(path):
    try:
        with open(path, encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return f"[{path}] does not exist"
    except IsADirectoryError:
        return f"[{path}] is a folder, not a file"
    except PermissionError:
        return f"[{path}] cannot be opened (permission denied)"

Path("existing.txt").write_text("hello\n", encoding="utf-8")
Path("a_folder").mkdir(exist_ok=True)

print(read_file_safely("existing.txt"), end="")
print(read_file_safely("missing.txt"))
print(read_file_safely("a_folder"))
```

**Output:**
```
hello
[missing.txt] does not exist
[a_folder] is a folder, not a file
```

| Exception | Cause |
|-----------|-------|
| `FileNotFoundError` | The file or folder does not exist |
| `PermissionError` | You are not allowed to open it |
| `IsADirectoryError` | You tried to open a folder as a file |
| `FileExistsError` | Mode `"x"` or `mkdir` on something that exists |
| `UnicodeDecodeError` | Wrong `encoding` for the file's bytes |
| `OSError` | Parent of all the above |

---

## 17.13 File Handling Projects

### Project A: Word frequency of a text file

```python
from collections import Counter

text = """Python is easy. Python is powerful.
Learn Python every day, and practise every day."""

with open("article.txt", "w", encoding="utf-8") as f:
    f.write(text)

with open("article.txt", encoding="utf-8") as f:
    words = [w.strip(".,!?").lower() for w in f.read().split()]

counts = Counter(words)
for word, count in counts.most_common(3):
    print(f"{word:8} {count}")
print("Unique words:", len(counts))
```

**Output:**
```
python   3
is       2
every    2
Unique words: 9
```

### Project B: Log file analyser

```python
log = """2025-01-10 10:00:01 INFO Server started
2025-01-10 10:05:12 WARNING Disk almost full
2025-01-10 10:07:45 ERROR Database connection failed
2025-01-10 10:08:00 INFO Retrying connection
2025-01-10 10:08:03 ERROR Database connection failed
2025-01-10 10:09:30 INFO Connected
"""
with open("server.log", "w", encoding="utf-8") as f:
    f.write(log)

levels = {}
errors = []
with open("server.log", encoding="utf-8") as f:
    for line in f:
        parts = line.split(maxsplit=3)
        level = parts[2]
        levels[level] = levels.get(level, 0) + 1
        if level == "ERROR":
            errors.append(parts[1] + " " + parts[3].strip())

print(levels)
print("Errors:")
for e in errors:
    print(" ", e)
```

**Output:**
```
{'INFO': 3, 'WARNING': 1, 'ERROR': 2}
Errors:
  10:07:45 Database connection failed
  10:08:03 Database connection failed
```

### Project C: Search for a word in a file (with line numbers)

```python
with open("story.txt", "w", encoding="utf-8") as f:
    f.write("The cat sat on the mat.\nThe dog barked.\nA cat and a dog played.\n")

keyword = "cat"
with open("story.txt", encoding="utf-8") as f:
    for number, line in enumerate(f, start=1):
        if keyword in line.lower():
            print(f"Line {number}: {line.strip()}")
```

**Output:**
```
Line 1: The cat sat on the mat.
Line 3: A cat and a dog played.
```

### Project D: Merge several text files into one

```python
from pathlib import Path

for name, text in [("part1.txt", "Hello\n"), ("part2.txt", "World\n"), ("part3.txt", "!\n")]:
    Path(name).write_text(text, encoding="utf-8")

with open("merged.txt", "w", encoding="utf-8") as out:
    for part in sorted(Path(".").glob("part*.txt")):
        out.write(part.read_text(encoding="utf-8"))

print(Path("merged.txt").read_text(encoding="utf-8"))
```

**Output:**
```
Hello
World
!

```

### Project E: To-Do list saved in a file (complete program)

The tasks stay saved after you close the program.

```python
# todo_app.py
# Day 17 project: a To-Do list that is saved in a text file.
# Uses: file reading and writing, pathlib, with, functions, loops, error handling.

from pathlib import Path

TODO_FILE = Path("todo.txt")


def load_tasks():
    """Read all tasks from the file. Return an empty list if there is no file yet."""
    if not TODO_FILE.exists():
        return []
    with TODO_FILE.open("r", encoding="utf-8") as file:
        return [line.strip() for line in file if line.strip()]


def save_tasks(tasks):
    """Write all tasks to the file, one per line (this replaces the old content)."""
    with TODO_FILE.open("w", encoding="utf-8") as file:
        for task in tasks:
            file.write(task + "\n")


def show_tasks(tasks):
    if not tasks:
        print("  Your to-do list is empty.")
        return
    for number, task in enumerate(tasks, start=1):
        print(f"  {number}. {task}")


def add_task(tasks):
    text = input("New task: ").strip()
    if not text:
        print("  Nothing added (empty task).")
        return
    tasks.append(text)
    save_tasks(tasks)
    print(f"  Added: {text}")


def complete_task(tasks):
    if not tasks:
        print("  Nothing to complete.")
        return
    show_tasks(tasks)
    try:
        number = int(input("Number of the finished task: "))
        finished = tasks.pop(number - 1) if 1 <= number <= len(tasks) else None
    except ValueError:
        print("  Please type a number.")
        return
    if finished is None:
        print("  No task with that number.")
        return
    save_tasks(tasks)
    print(f"  Completed and removed: {finished}")


def main():
    tasks = load_tasks()
    print(f"Loaded {len(tasks)} task(s) from {TODO_FILE}")

    while True:
        print("\n1. Show tasks  2. Add task  3. Complete task  4. Quit")
        choice = input("Choose: ").strip()
        if choice == "1":
            show_tasks(tasks)
        elif choice == "2":
            add_task(tasks)
        elif choice == "3":
            complete_task(tasks)
        elif choice == "4":
            print("Goodbye! Your tasks are saved.")
            break
        else:
            print("  Invalid choice.")


if __name__ == "__main__":
    main()
```

**Run 1 (first time; there is no `todo.txt` yet):**

```
Loaded 0 task(s) from todo.txt

1. Show tasks  2. Add task  3. Complete task  4. Quit
Choose: 1
  Your to-do list is empty.

1. Show tasks  2. Add task  3. Complete task  4. Quit
Choose: 2
New task: Buy groceries
  Added: Buy groceries

1. Show tasks  2. Add task  3. Complete task  4. Quit
Choose: 2
New task: Finish Day 17 notes
  Added: Finish Day 17 notes

1. Show tasks  2. Add task  3. Complete task  4. Quit
Choose: 2
New task: 
  Nothing added (empty task).

1. Show tasks  2. Add task  3. Complete task  4. Quit
Choose: 3
  1. Buy groceries
  2. Finish Day 17 notes
Number of the finished task: 1
  Completed and removed: Buy groceries

1. Show tasks  2. Add task  3. Complete task  4. Quit
Choose: 4
Goodbye! Your tasks are saved.
```

**Run 2 (the next day: the task is still there):**

```
Loaded 1 task(s) from todo.txt

1. Show tasks  2. Add task  3. Complete task  4. Quit
Choose: 1
  1. Finish Day 17 notes

1. Show tasks  2. Add task  3. Complete task  4. Quit
Choose: 3
  1. Finish Day 17 notes
Number of the finished task: 9
  No task with that number.

1. Show tasks  2. Add task  3. Complete task  4. Quit
Choose: 3
  1. Finish Day 17 notes
Number of the finished task: abc
  Please type a number.

1. Show tasks  2. Add task  3. Complete task  4. Quit
Choose: 4
Goodbye! Your tasks are saved.
```

**How it works:**

| Part | Explanation |
|------|-------------|
| `TODO_FILE = Path("todo.txt")` | One place that names the file. |
| `load_tasks()` | If the file does not exist yet, return an empty list. Otherwise read it line by line and drop empty lines. |
| `save_tasks()` | Opens in `"w"` mode, which **replaces** the whole file with the current list. We call it after every change. |
| `complete_task()` | `tasks.pop(number - 1)` removes the chosen task. The `if 1 <= number <= len(tasks)` check prevents `IndexError`, and `try/except ValueError` handles non-numbers. |
| `if __name__ == "__main__":` | Starts the program only when the file is run directly. |

---

## 17.14 Common Mistakes (Day 17)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Opening with `"w"` to add data | Erases the old content | Use `"a"` |
| Forgetting `close()` | Data may not be saved | Use `with` |
| `f.write(42)` | `TypeError`: write needs a string | `f.write(str(42))` |
| Forgetting `\n` | Everything on one line | Add `"\n"` |
| Printing lines without `strip()` | Blank line after every line | `line.strip()` |
| `f.read()` on a huge file | Uses too much memory | Loop over lines |
| Reading a file after the `with` block | `ValueError: I/O operation on closed file` | Keep the reading inside `with` |
| Wrong path or working directory | `FileNotFoundError` | Check `Path.cwd()`, use absolute paths |
| Backslashes in a Windows path | `\n`, `\t` become escapes | Raw string or `pathlib` |
| Reading after writing without `seek(0)` | Reads nothing | Reopen the file or `seek(0)` |
| No `encoding` argument | Strange characters on some computers | `encoding="utf-8"` |
| Using `"w"` when the file is open for reading elsewhere | Possible data loss | Read first, then write |
| Using text mode for images | Corrupt data | Use `"rb"` / `"wb"` |

## 17.15 Day 17 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is the difference between `"w"` and `"a"`? | `"w"` erases and rewrites the file; `"a"` adds to the end. |
| 2 | Why use `with open(...)`? | It closes the file automatically, even when an error occurs. |
| 3 | `read()` vs `readline()` vs `readlines()`? | Whole file as a string / one line / list of all lines. |
| 4 | How do you read a very large file? | Loop over the file object (`for line in f`) or read in chunks. |
| 5 | What does `"rb"` mean? | Open for reading in binary mode (bytes). |
| 6 | What is `pathlib`? | A module that treats paths as objects and works on every operating system. |
| 7 | What is a context manager? | An object used with `with` that runs set-up and clean-up code automatically. |
| 8 | What happens if you open a missing file in `"r"` mode? | `FileNotFoundError`. |
| 9 | How do you check whether a file exists? | `Path("x").exists()` or `os.path.exists("x")`. |
| 10 | What does `seek(0)` do? | Moves the file position to the start. |
| 11 | Absolute vs relative path? | Absolute starts from the root of the drive; relative starts from the current working directory. |
| 12 | What does `f.closed` tell you? | Whether the file is closed (`True`/`False`). |

## 17.16 Day 17 Practice Questions

1. Which mode adds text at the end without deleting the old content?
2. What does `open("a.txt", "w")` do if `a.txt` already has data?
3. What does `readline()` return at the end of a file?
4. Why does `print(line)` inside a file loop show extra blank lines?
5. What is the difference between `Path("a") / "b.txt"` and `"a" + "b.txt"`?
6. Which mode do you use to copy a photo?
7. How do you write the number `99` to a text file?
8. After this code, is `f.closed` True or False? `with open("x.txt", "w") as f: f.write("a")`

### Answers (Day 17 Practice Questions)

1. `"a"` (append).
2. It **erases** all existing data first and starts a new empty file.
3. An empty string `''`.
4. Each line already ends with `\n`, and `print` adds another. Use `line.strip()` or `print(line, end="")`.
5. `Path("a") / "b.txt"` builds the path `a/b.txt` (using the correct separator); `"a" + "b.txt"` is the text `"ab.txt"`.
6. Binary modes: `"rb"` to read and `"wb"` to write.
7. `f.write(str(99))` (or `f.write("99")`).
8. `True`. The `with` block closes the file when it ends.

## 17.17 Day 17 Coding Exercises

### Exercise 1: Write the numbers 1 to 10 to a file, then read their sum

```python
with open("numbers.txt", "w", encoding="utf-8") as f:
    for n in range(1, 11):
        f.write(f"{n}\n")

with open("numbers.txt", encoding="utf-8") as f:
    total = sum(int(line) for line in f)

print("Sum:", total)
```

**Output:**
```
Sum: 55
```

### Exercise 2: Copy a text file, adding line numbers

```python
with open("source.txt", "w", encoding="utf-8") as f:
    f.write("apple\nbanana\ncherry\n")

with open("source.txt", encoding="utf-8") as src, open("numbered.txt", "w", encoding="utf-8") as dst:
    for number, line in enumerate(src, start=1):
        dst.write(f"{number}: {line}")

print(open("numbered.txt", encoding="utf-8").read(), end="")
```

**Output:**
```
1: apple
2: banana
3: cherry
```

### Exercise 3: Find the longest line in a file

```python
with open("lines.txt", "w", encoding="utf-8") as f:
    f.write("short\na much longer line here\nmedium line\n")

with open("lines.txt", encoding="utf-8") as f:
    longest = max((line.rstrip("\n") for line in f), key=len)

print(longest)
print(len(longest))
```

**Output:**
```
a much longer line here
23
```

### Exercise 4: Append a visit counter

```python
from pathlib import Path

counter_file = Path("visits.txt")

def record_visit():
    count = int(counter_file.read_text()) if counter_file.exists() else 0
    count += 1
    counter_file.write_text(str(count))
    return count

print(record_visit())
print(record_visit())
print(record_visit())
```

**Output:**
```
1
2
3
```

### Exercise 5: Remove blank lines from a file

```python
raw = "line 1\n\n\nline 2\n   \nline 3\n"
with open("messy.txt", "w", encoding="utf-8") as f:
    f.write(raw)

with open("messy.txt", encoding="utf-8") as f:
    clean = [line for line in f if line.strip()]

with open("clean.txt", "w", encoding="utf-8") as f:
    f.writelines(clean)

print(open("clean.txt", encoding="utf-8").read(), end="")
```

**Output:**
```
line 1
line 2
line 3
```

### Exercise 6 (Bonus): Count files by extension in a folder

```python
from pathlib import Path

folder = Path("files_demo")
folder.mkdir(exist_ok=True)
for name in ["a.txt", "b.txt", "c.py", "d.py", "e.py", "f.md"]:
    (folder / name).write_text("x")

counts = {}
for file in folder.iterdir():
    counts[file.suffix] = counts.get(file.suffix, 0) + 1

print(dict(sorted(counts.items())))
```

**Output:**
```
{'.md': 1, '.py': 3, '.txt': 2}
```

## 17.18 Day 17 Revision Summary

- Files keep data after the program ends. Modes: `r` (read), `w` (write, erases), `a` (append), `x` (new only), `b` (binary).
- **Always** use `with open(..., encoding="utf-8") as f:`. It closes the file automatically.
- Read with `read()`, `readline()`, `readlines()`, or (best) `for line in f`.
- `write()` needs strings and does not add `\n`.
- `pathlib.Path` joins paths with `/`, and offers `exists`, `read_text`, `write_text`, `mkdir`, `iterdir`, `glob`.
- Handle `FileNotFoundError`, `PermissionError`, and other `OSError`s.

## 17.19 Day 17 Daily Quiz

1. Which mode erases a file's old content? (`"w"`)
2. What keyword closes a file automatically? (`with`)
3. `f.readline()` returns `''` when ______. (the end of the file is reached)
4. Which module gives `Path`? (`pathlib`)
5. Which mode do you use to write an image? (`"wb"`)

## 17.20 Day 17 Checkpoint Test

1. Write code that appends today's note to `diary.txt` without deleting the old notes.
2. Write a function that counts how many lines of a file contain the word `"error"` (any case).
3. Explain why `with open(...)` is safer than `open()` and `close()`.

## 17.21 Expected Learning Outcome

You can read, write, and append files safely, handle paths with `pathlib`, deal with missing files, and build programs that remember their data.

---

# DAY 18: JSON AND CSV

## 18.1 Learning Objectives

1. Explain what JSON and CSV are and when to use each.
2. Convert Python data to JSON and back (serialization and deserialization).
3. Use `json.dumps`, `json.loads`, `json.dump`, and `json.load`.
4. Read and write CSV files with the `csv` module.
5. Convert between JSON and CSV and store data in both.

---

## 18.2 What is JSON?

**Simple definition:** JSON (**J**ava**S**cript **O**bject **N**otation) is a **text format for storing and exchanging structured data**. It is easy for humans to read and for programs to parse.

**Why we use it:** It is the standard format for **web APIs**, configuration files, and saving structured data (nested lists and dictionaries). Almost every programming language can read it.

### JSON structure

```json
{
  "name": "Asha",
  "age": 20,
  "is_student": true,
  "marks": [90, 85, 78],
  "address": {"city": "Pune", "pin": "411001"},
  "nickname": null
}
```

### JSON rules

- Data is made of **objects** `{ }` (key-value pairs) and **arrays** `[ ]` (lists).
- Keys are **always strings in double quotes**.
- Strings use **double quotes only** (`'single'` is invalid).
- No trailing commas, **no comments**.
- Values: string, number, `true`, `false`, `null`, object, array.

### JSON and Python types

| JSON | Python |
|------|--------|
| object `{}` | `dict` |
| array `[]` | `list` (a Python `tuple` is written as an array) |
| string | `str` |
| number (whole) | `int` |
| number (decimal) | `float` |
| `true` / `false` | `True` / `False` |
| `null` | `None` |

---

## 18.3 Serialization and Deserialization

| Term | Meaning | Python tool |
|------|---------|-------------|
| **Serialization** | Python object → JSON **text** (to save or send) | `json.dumps()`, `json.dump()` |
| **Deserialization** | JSON text → Python object | `json.loads()`, `json.load()` |

**Memory trick:** the **`s`** in `dumps`/`loads` means **string**. Functions without `s` (`dump`, `load`) work with **files**.

| Function | Works with | Direction |
|----------|-----------|-----------|
| `json.dumps(obj)` | string | Python → JSON string |
| `json.loads(text)` | string | JSON string → Python |
| `json.dump(obj, file)` | file | Python → JSON file |
| `json.load(file)` | file | JSON file → Python |

---

## 18.4 The `json` Module

### `dumps()`: Python to a JSON string

```python
import json

student = {
    "name": "Asha",
    "age": 20,
    "marks": [90, 85],
    "passed": True,
    "address": None,
}

text = json.dumps(student)
print(text)
print(type(text))
```

**Output:**
```
{"name": "Asha", "age": 20, "marks": [90, 85], "passed": true, "address": null}
<class 'str'>
```

Notice that `True` became `true` and `None` became `null`.

### Pretty printing with `indent`

```python
import json

student = {"name": "Asha", "marks": [90, 85], "address": {"city": "Pune"}}
print(json.dumps(student, indent=2))
```

**Output:**
```
{
  "name": "Asha",
  "marks": [
    90,
    85
  ],
  "address": {
    "city": "Pune"
  }
}
```

### Other useful options

```python
import json

data = {"b": 2, "a": 1, "city": "Pune", "word": "café"}

print(json.dumps(data, sort_keys=True))
print(json.dumps(data, separators=(",", ":")))
print(json.dumps(data))
print(json.dumps(data, ensure_ascii=False))
```

**Output:**
```
{"a": 1, "b": 2, "city": "Pune", "word": "caf\u00e9"}
{"b":2,"a":1,"city":"Pune","word":"caf\u00e9"}
{"b": 2, "a": 1, "city": "Pune", "word": "caf\u00e9"}
{"b": 2, "a": 1, "city": "Pune", "word": "café"}
```

- `sort_keys=True` sorts the keys.
- `separators=(",", ":")` makes the smallest (compact) output.
- By default, non-English characters are escaped as `\uXXXX`. `ensure_ascii=False` keeps them readable.

### `loads()`: JSON string to Python

```python
import json

text = '{"name": "Ravi", "age": 25, "skills": ["Python", "SQL"], "active": true, "manager": null}'
data = json.loads(text)

print(data)
print(type(data))
print(data["name"])
print(data["skills"][0])
print(data["active"], data["manager"])
```

**Output:**
```
{'name': 'Ravi', 'age': 25, 'skills': ['Python', 'SQL'], 'active': True, 'manager': None}
<class 'dict'>
Ravi
Python
True None
```

### Round trips and what changes

```python
import json

print(json.dumps({1: "a", 2: "b"}))
print(json.loads(json.dumps((1, 2, 3))))
print(json.loads(json.dumps({"x": 1.0, "y": 10})))
```

**Output:**
```
{"1": "a", "2": "b"}
[1, 2, 3]
{'x': 1.0, 'y': 10}
```

- Dictionary keys must be strings in JSON, so integer keys become strings.
- Tuples become lists after the round trip.

### Data that JSON cannot store directly

```python
import json
from datetime import date

try:
    json.dumps({"tags": {"python", "sql"}})
except TypeError as error:
    print("TypeError:", error)

print(json.dumps({"tags": sorted({"python", "sql"})}))
print(json.dumps({"today": date(2025, 1, 15)}, default=str))
```

**Output:**
```
TypeError: Object of type set is not JSON serializable
{"tags": ["python", "sql"]}
{"today": "2025-01-15"}
```

`default=str` tells `json` what to do with objects it does not know: convert them with `str()`. You can pass your own function too.

### Invalid JSON raises `JSONDecodeError`

```python
import json

bad_examples = ["{'name': 'Asha'}", '{"name": "Asha",}', "not json"]

for text in bad_examples:
    try:
        json.loads(text)
    except json.JSONDecodeError as error:
        print("Invalid JSON:", error)
```

**Output:**
```
Invalid JSON: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
Invalid JSON: Illegal trailing comma before end of object: line 1 column 16 (char 15)
Invalid JSON: Expecting value: line 1 column 1 (char 0)
```

(The wording of the second message is from Python 3.13. Older versions say "Expecting property name enclosed in double quotes". In every version the exception type is the same.)

### Working with nested JSON (like an API response)

```python
import json

response = """
{
  "status": "ok",
  "students": [
    {"name": "Asha", "marks": {"maths": 90, "physics": 85}},
    {"name": "Ravi", "marks": {"maths": 75, "physics": 80}}
  ]
}
"""

data = json.loads(response)
print(data["status"])

for student in data["students"]:
    average = sum(student["marks"].values()) / len(student["marks"])
    print(f"{student['name']}: {average}")
```

**Output:**
```
ok
Asha: 87.5
Ravi: 77.5
```

---

## 18.5 Reading and Writing JSON Files

### `dump()` and `load()`

```python
import json

data = {"name": "Asha", "courses": ["Python", "SQL"], "year": 2}

with open("student.json", "w", encoding="utf-8") as f:
    json.dump(data, f, indent=4)

print(open("student.json", encoding="utf-8").read())

with open("student.json", encoding="utf-8") as f:
    loaded = json.load(f)

print(loaded == data)
print(loaded["courses"])
```

**Output:**
```
{
    "name": "Asha",
    "courses": [
        "Python",
        "SQL"
    ],
    "year": 2
}
True
['Python', 'SQL']
```

### A small "JSON database": read, change, write

```python
import json
from pathlib import Path

FILE = Path("students.json")

def load_students():
    if FILE.exists():
        with FILE.open(encoding="utf-8") as f:
            return json.load(f)
    return []

def save_students(students):
    with FILE.open("w", encoding="utf-8") as f:
        json.dump(students, f, indent=2)

def add_student(name, marks):
    students = load_students()
    students.append({"name": name, "marks": marks})
    save_students(students)

add_student("Asha", 92)
add_student("Ravi", 85)
add_student("Meera", 78)

students = load_students()
print(len(students), "students saved")
print([s["name"] for s in students if s["marks"] > 80])
```

**Output:**
```
3 students saved
['Asha', 'Ravi']
```

**Pattern:** **load the whole file → change the Python data → write the whole file back.** JSON is not meant for editing one line in the middle.

### Settings file with defaults

```python
import json
from pathlib import Path

DEFAULTS = {"theme": "light", "font_size": 12, "language": "en"}
SETTINGS_FILE = Path("settings.json")

def load_settings():
    settings = dict(DEFAULTS)
    try:
        with SETTINGS_FILE.open(encoding="utf-8") as f:
            settings.update(json.load(f))
    except (FileNotFoundError, json.JSONDecodeError):
        pass
    return settings

print(load_settings())

SETTINGS_FILE.write_text(json.dumps({"theme": "dark"}), encoding="utf-8")
print(load_settings())

SETTINGS_FILE.write_text("{ broken json", encoding="utf-8")
print(load_settings())
```

**Output:**
```
{'theme': 'light', 'font_size': 12, 'language': 'en'}
{'theme': 'dark', 'font_size': 12, 'language': 'en'}
{'theme': 'light', 'font_size': 12, 'language': 'en'}
```

---

## 18.6 What is CSV?

**Simple definition:** CSV (**C**omma-**S**eparated **V**alues) is a **plain-text table**. Each line is a row and commas separate the columns. The first line is usually a **header** with column names.

```
name,age,city
Asha,20,Pune
Ravi,22,Delhi
Meera,21,Chennai
```

**Why we use it:** Every spreadsheet program (Excel, Google Sheets) opens CSV. It is the simplest way to exchange tables and data sets.

---

## 18.7 Reading CSV Files

Always open CSV files with `newline=""` so the `csv` module controls line endings.

### `csv.reader`: rows as lists

```python
import csv

with open("people.csv", "w", newline="", encoding="utf-8") as f:
    f.write("name,age,city\nAsha,20,Pune\nRavi,22,Delhi\nMeera,21,Chennai\n")

with open("people.csv", newline="", encoding="utf-8") as f:
    reader = csv.reader(f)
    header = next(reader)
    print("Header:", header)
    for row in reader:
        print(row)
```

**Output:**
```
Header: ['name', 'age', 'city']
['Asha', '20', 'Pune']
['Ravi', '22', 'Delhi']
['Meera', '21', 'Chennai']
```

> **Important:** Every value from a CSV file is a **string**, even numbers. Convert with `int()` or `float()`.

### `csv.DictReader`: rows as dictionaries (recommended)

Each row becomes a dictionary using the header names as keys.

```python
import csv

with open("people.csv", "w", newline="", encoding="utf-8") as f:
    f.write("name,age,city\nAsha,20,Pune\nRavi,22,Delhi\nMeera,21,Chennai\n")

with open("people.csv", newline="", encoding="utf-8") as f:
    people = list(csv.DictReader(f))

print(people[0])
print(people[1]["city"])

ages = [int(person["age"]) for person in people]
print("Average age:", sum(ages) / len(ages))
print([p["name"] for p in people if int(p["age"]) >= 21])
```

**Output:**
```
{'name': 'Asha', 'age': '20', 'city': 'Pune'}
Delhi
Average age: 21.0
['Ravi', 'Meera']
```

---

## 18.8 Writing CSV Files

### `csv.writer`

```python
import csv

rows = [
    ["name", "age", "city"],
    ["Asha", 20, "Pune"],
    ["Ravi", 22, "Delhi"],
]

with open("out.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["id", "item"])
    writer.writerows([[1, "pen"], [2, "book"]])

print(open("out.csv", newline="", encoding="utf-8").read())

with open("people2.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerows(rows)

print(open("people2.csv", encoding="utf-8").read())
```

**Output:**
```
id,item
1,pen
2,book

name,age,city
Asha,20,Pune
Ravi,22,Delhi

```

- `writerow(list)` writes one row. `writerows(list_of_lists)` writes many.
- Numbers are converted to text automatically.

### `csv.DictWriter`

```python
import csv

students = [
    {"name": "Asha", "marks": 92},
    {"name": "Ravi", "marks": 85},
]

with open("marks.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "marks"])
    writer.writeheader()
    writer.writerows(students)

print(open("marks.csv", encoding="utf-8").read())
```

**Output:**
```
name,marks
Asha,92
Ravi,85

```

### Values that contain commas or quotes

The writer adds quotes when needed.

```python
import csv

with open("quotes.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerow(["Asha", "Pune, India", 'said "hi"'])

print(open("quotes.csv", encoding="utf-8").read())

with open("quotes.csv", newline="", encoding="utf-8") as f:
    print(next(csv.reader(f)))
```

**Output:**
```
Asha,"Pune, India","said ""hi"""

['Asha', 'Pune, India', 'said "hi"']
```

This is why you should **never build CSV lines by hand with `",".join(...)`**. Use the `csv` module.

### Other separators

```python
import csv

with open("semi.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f, delimiter=";").writerow(["a", "b", "c"])

print(open("semi.csv", encoding="utf-8").read(), end="")

with open("semi.csv", newline="", encoding="utf-8") as f:
    print(list(csv.reader(f, delimiter=";")))
```

**Output:**
```
a;b;c
[['a', 'b', 'c']]
```

---

## 18.9 JSON vs CSV

| Point | JSON | CSV |
|-------|------|-----|
| Structure | Nested (objects inside arrays inside objects) | Flat table (rows and columns) |
| Data types | Numbers, strings, booleans, null, lists, objects | Everything is text |
| Readability | Readable, a bit verbose | Very compact; opens in Excel |
| File size for tables | Larger (repeats key names) | Smaller |
| Best for | APIs, settings, nested records | Spreadsheets, data science tables, exports |
| Python module | `json` | `csv` (or `pandas`) |
| Comments / schema | None | None |
| Missing values | `null` | Empty cell |

**Rule of thumb:** use **JSON** for structured/nested data and web APIs, and **CSV** for simple tables you may open in a spreadsheet.

---

## 18.10 Data Storage Examples

### Example 1: Convert CSV to JSON

```python
import csv
import json

with open("products.csv", "w", newline="", encoding="utf-8") as f:
    f.write("item,price,stock\npen,10,100\nbook,250,20\nbag,799,5\n")

with open("products.csv", newline="", encoding="utf-8") as f:
    products = [
        {"item": row["item"], "price": float(row["price"]), "stock": int(row["stock"])}
        for row in csv.DictReader(f)
    ]

with open("products.json", "w", encoding="utf-8") as f:
    json.dump(products, f, indent=2)

print(open("products.json", encoding="utf-8").read())
```

**Output:**
```
[
  {
    "item": "pen",
    "price": 10.0,
    "stock": 100
  },
  {
    "item": "book",
    "price": 250.0,
    "stock": 20
  },
  {
    "item": "bag",
    "price": 799.0,
    "stock": 5
  }
]
```

### Example 2: Convert JSON to CSV

```python
import csv
import json

records = [
    {"name": "Asha", "city": "Pune", "score": 92},
    {"name": "Ravi", "city": "Delhi", "score": 85},
]
json_text = json.dumps(records)

data = json.loads(json_text)
with open("scores.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=data[0].keys())
    writer.writeheader()
    writer.writerows(data)

print(open("scores.csv", encoding="utf-8").read())
```

**Output:**
```
name,city,score
Asha,Pune,92
Ravi,Delhi,85

```

### Example 3: Expense tracker stored in JSON, summarised by category

```python
import json
from pathlib import Path

FILE = Path("expenses.json")

def add_expense(category, amount, note=""):
    expenses = json.loads(FILE.read_text()) if FILE.exists() else []
    expenses.append({"category": category, "amount": amount, "note": note})
    FILE.write_text(json.dumps(expenses, indent=2))

add_expense("food", 250, "lunch")
add_expense("transport", 80, "bus")
add_expense("food", 120, "snacks")
add_expense("books", 600)

expenses = json.loads(FILE.read_text())
totals = {}
for e in expenses:
    totals[e["category"]] = totals.get(e["category"], 0) + e["amount"]

for category, total in sorted(totals.items(), key=lambda item: item[1], reverse=True):
    print(f"{category:10} {total:6}")
print("Grand total:", sum(totals.values()))
```

**Output:**
```
books         600
food          370
transport      80
Grand total: 1050
```

### Example 4: Student report from a CSV file

```python
import csv

with open("results.csv", "w", newline="", encoding="utf-8") as f:
    f.write("name,maths,physics,chemistry\nAsha,90,85,88\nRavi,70,65,80\nMeera,95,92,98\n")

with open("results.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

report = []
for row in rows:
    marks = [int(row[s]) for s in ("maths", "physics", "chemistry")]
    report.append({"name": row["name"], "total": sum(marks), "average": round(sum(marks) / 3, 1)})

report.sort(key=lambda r: r["total"], reverse=True)
for rank, r in enumerate(report, start=1):
    print(f"{rank}. {r['name']:6} total={r['total']} average={r['average']}")

with open("report.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "total", "average"])
    writer.writeheader()
    writer.writerows(report)
```

**Output:**
```
1. Meera  total=285 average=95.0
2. Asha   total=263 average=87.7
3. Ravi   total=215 average=71.7
```

### Example 5: Handle a missing or damaged data file

```python
import csv
import json

def read_json(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default
    except json.JSONDecodeError:
        print(f"Warning: {path} is damaged, using defaults")
        return default

def read_csv(path):
    try:
        with open(path, newline="", encoding="utf-8") as f:
            return list(csv.DictReader(f))
    except FileNotFoundError:
        return []

print(read_json("nope.json", {"empty": True}))
print(read_csv("nope.csv"))

with open("bad.json", "w", encoding="utf-8") as f:
    f.write("{oops")
print(read_json("bad.json", []))
```

**Output:**
```
{'empty': True}
[]
Warning: bad.json is damaged, using defaults
[]
```

---

## 18.11 Common Mistakes (Day 18)

| Mistake | Problem | Fix |
|---------|---------|-----|
| `json.load(text)` with a string | `AttributeError` (`load` needs a file) | `json.loads(text)` |
| `json.dump(data)` without a file | `TypeError` | `json.dump(data, f)` or `json.dumps(data)` |
| Single quotes in JSON text | `JSONDecodeError` | Use double quotes |
| Trailing comma in JSON | `JSONDecodeError` | Remove it |
| Expecting int keys after a round trip | They become strings | Convert back with `int(key)` |
| Trying to dump a `set` or `datetime` | `TypeError` | Convert, or use `default=` |
| Forgetting `newline=""` for CSV | Blank lines between rows on Windows | `open(..., newline="")` |
| Treating CSV numbers as numbers | They are strings | `int(row["age"])` |
| Building CSV lines with `",".join(...)` | Breaks when a value has a comma | Use `csv.writer` |
| Not skipping the header with `csv.reader` | Header appears as data | `next(reader)` or use `DictReader` |
| Opening the JSON file in `"w"` mode before reading it | Erases the data | Read first, then write |
| Editing the JSON file by hand and breaking it | `JSONDecodeError` | Validate; handle the error |
| `json.dumps` on a file object or a custom class | `TypeError` | Convert to dict first |

## 18.12 Day 18 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is JSON? | A text format for structured data using objects and arrays; the standard format for web APIs. |
| 2 | `dump()` vs `dumps()`? | `dump` writes to a file; `dumps` returns a string. |
| 3 | `load()` vs `loads()`? | `load` reads from a file; `loads` parses a string. |
| 4 | What is serialization? | Converting an in-memory object into a format (like JSON) for storage or transfer. |
| 5 | How does Python's `None` appear in JSON? | As `null`. |
| 6 | What types does JSON not support? | Sets, tuples (become arrays), dates, custom objects, and `NaN` is non-standard. |
| 7 | Why `newline=""` for CSV? | It lets the `csv` module handle line endings correctly and avoids blank lines. |
| 8 | `csv.reader` vs `csv.DictReader`? | `reader` gives each row as a list; `DictReader` gives a dict using the header names. |
| 9 | Are values read from CSV numbers? | No, they are strings. Convert them. |
| 10 | JSON vs CSV? | JSON handles nested data and types; CSV is a flat text table that opens in spreadsheets. |
| 11 | How do you pretty-print JSON? | `json.dumps(data, indent=2)`. |
| 12 | Is `pickle` the same as JSON? | No. `pickle` saves almost any Python object in a Python-only binary format and is **unsafe to load from untrusted sources**. JSON is portable and safe. |

## 18.13 Day 18 Practice Questions

1. What does `json.dumps({"ok": True, "v": None})` return?
2. What is the type of `json.loads('[1, 2, 3]')`?
3. Which function writes a Python object to an open file as JSON?
4. What is the type of `row["age"]` when read with `csv.DictReader`?
5. Why is `{'a': 1}` (with single quotes) not valid JSON?
6. What happens to the key `1` in `json.dumps({1: "x"})`?
7. What does `next(reader)` do in the CSV example?
8. When would you choose CSV over JSON?

### Answers (Day 18 Practice Questions)

1. `'{"ok": true, "v": null}'`.
2. `list`.
3. `json.dump(obj, file)`.
4. `str` (all CSV values are text).
5. JSON requires **double quotes** around keys and strings.
6. It becomes the string `"1"`: `'{"1": "x"}'`.
7. It reads and returns the next row, which is the header, so the loop starts at the data rows.
8. When the data is a simple flat table, size matters, or people want to open it in Excel or Google Sheets.

## 18.14 Day 18 Coding Exercises

### Exercise 1: Save and load a shopping list in JSON

```python
import json

cart = {"user": "Asha", "items": [{"name": "pen", "qty": 3}, {"name": "book", "qty": 1}]}

with open("cart.json", "w", encoding="utf-8") as f:
    json.dump(cart, f, indent=2)

with open("cart.json", encoding="utf-8") as f:
    loaded = json.load(f)

print(loaded["user"])
print(sum(item["qty"] for item in loaded["items"]), "items in total")
```

**Output:**
```
Asha
4 items in total
```

### Exercise 2: Find the highest scorer in a CSV file

```python
import csv

with open("scores.csv", "w", newline="", encoding="utf-8") as f:
    f.write("name,score\nAsha,88\nRavi,95\nMeera,79\n")

with open("scores.csv", newline="", encoding="utf-8") as f:
    best = max(csv.DictReader(f), key=lambda row: int(row["score"]))

print(best["name"], best["score"])
```

**Output:**
```
Ravi 95
```

### Exercise 3: Filter a CSV and write a new CSV

```python
import csv

with open("employees.csv", "w", newline="", encoding="utf-8") as f:
    f.write("name,dept,salary\nAsha,IT,60000\nRavi,HR,45000\nMeera,IT,72000\nDev,Sales,38000\n")

with open("employees.csv", newline="", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    fields = reader.fieldnames
    it_staff = [row for row in reader if row["dept"] == "IT"]

with open("it_staff.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=fields)
    writer.writeheader()
    writer.writerows(it_staff)

print(open("it_staff.csv", encoding="utf-8").read())
```

**Output:**
```
name,dept,salary
Asha,IT,60000
Meera,IT,72000

```

### Exercise 4: Count how many times each value appears in a JSON list

```python
import json

text = '["red", "blue", "red", "green", "blue", "red"]'
colors = json.loads(text)

counts = {}
for color in colors:
    counts[color] = counts.get(color, 0) + 1

print(json.dumps(counts, sort_keys=True))
```

**Output:**
```
{"blue": 2, "green": 1, "red": 3}
```

### Exercise 5: Merge two JSON files of lists

```python
import json

with open("a.json", "w", encoding="utf-8") as f:
    json.dump([1, 2, 3], f)
with open("b.json", "w", encoding="utf-8") as f:
    json.dump([3, 4, 5], f)

merged = []
for name in ("a.json", "b.json"):
    with open(name, encoding="utf-8") as f:
        merged.extend(json.load(f))

print(merged)
print(sorted(set(merged)))
```

**Output:**
```
[1, 2, 3, 3, 4, 5]
[1, 2, 3, 4, 5]
```

### Exercise 6 (Bonus): Convert dictionary keys back to integers after a JSON round trip

```python
import json

original = {1: "one", 2: "two"}
restored = json.loads(json.dumps(original))
print(restored)

fixed = {int(key): value for key, value in restored.items()}
print(fixed)
print(fixed == original)
```

**Output:**
```
{'1': 'one', '2': 'two'}
{1: 'one', 2: 'two'}
True
```

## 18.15 Day 18 Revision Summary

- **JSON** = nested text format (objects `{}` and arrays `[]`); **CSV** = flat text table.
- Serialize: `json.dumps` (string) / `json.dump` (file). Deserialize: `json.loads` / `json.load`.
- `indent`, `sort_keys`, `default=`, `ensure_ascii` control the output.
- JSON keys must be strings; tuples become lists; sets and dates need conversion.
- CSV: `csv.reader` / `csv.writer` (lists) and `csv.DictReader` / `csv.DictWriter` (dictionaries); use `newline=""`; all CSV values are strings.
- Pattern for small data stores: **load → change → save**.

## 18.16 Day 18 Daily Quiz

1. `json.loads('{"a": true}')` → ? (`{'a': True}`)
2. Which function returns a string? (`dumps`)
3. CSV values are always of type ______. (`str`)
4. Which argument pretty-prints JSON? (`indent`)
5. `null` in JSON becomes ______ in Python. (`None`)

## 18.17 Day 18 Checkpoint Test

1. Write a program that saves `{"name": "Asha", "scores": [90, 80]}` to a JSON file and reads it back.
2. Write code that reads a CSV file of `name,price` rows and prints the total price.
3. Explain two differences between JSON and CSV.

## 18.18 Expected Learning Outcome

You can store and exchange data in JSON and CSV, convert between them, and build programs that save and load their data safely.

---


# DAY 19: MODULES AND PACKAGES

## 19.1 Learning Objectives

1. Explain what modules and packages are and why they exist.
2. Use `import`, `from ... import`, and aliases.
3. Create your own modules and packages.
4. Explain `__name__` and `"__main__"`.
5. Install third-party packages with `pip`.
6. Use the important standard modules: `math`, `random`, `datetime`, `os`, `sys`, `pathlib`, `collections`, and `re`.

---

## 19.2 What is a Module?

**Simple definition:** A module is **a Python file (`.py`) that contains code you can reuse** in other files: functions, variables, and classes.

**Why we use it:**
- **Reuse:** write once, import anywhere.
- **Organisation:** split a big program into small files, each with one purpose.
- **No name clashes:** each module has its own namespace (`math.sqrt` and `numpy.sqrt` can both exist).
- **Sharing:** Python has thousands of ready-made modules.

### Three kinds of modules

| Kind | Where it comes from | Example |
|------|---------------------|---------|
| **Built-in / standard library** | Installed with Python | `math`, `random`, `datetime`, `os`, `json` |
| **Third-party** | Installed with `pip` from PyPI | `requests`, `numpy`, `pandas`, `flask` |
| **Custom** | Written by you | `mathtools.py` |

A **package** is a **folder of modules** (it contains an `__init__.py` file). Think of a module as a book and a package as a shelf of books.

---

## 19.3 The `import` Statement

| Form | Syntax | Use it as |
|------|--------|-----------|
| Import the module | `import math` | `math.sqrt(16)` |
| Import with an alias | `import math as m` | `m.sqrt(16)` |
| Import specific names | `from math import sqrt, pi` | `sqrt(16)`, `pi` |
| Import a name with an alias | `from math import sqrt as root` | `root(16)` |
| Import everything (avoid) | `from math import *` | `sqrt(16)` |

```python
import math
print(math.sqrt(25))

import math as m
print(m.pi)

from math import sqrt, pi
print(sqrt(49), pi)

from math import factorial as fact
print(fact(5))
```

**Output:**
```
5.0
3.141592653589793
7.0 3.141592653589793
120
```

### Common aliases used by everyone

```python
import numpy as np            # numerical computing
import pandas as pd           # data tables
import matplotlib.pyplot as plt   # charts
```

(These are third-party packages and need `pip install` first.)

### `import` vs `from ... import`

| Point | `import math` | `from math import sqrt` |
|-------|---------------|-------------------------|
| How you call it | `math.sqrt(4)` | `sqrt(4)` |
| Name clashes | Unlikely | Possible (you may overwrite your own `sqrt`) |
| Clarity | Shows where a function comes from | Shorter code |
| Imports | The whole module (as one name) | Only the names you ask for |

### Why `from module import *` is a bad idea

It dumps every public name into your file. You cannot tell where names come from, and it may overwrite your own variables.

```python
from math import *
print(sqrt(16), pi)
```

**Output:**
```
4.0 3.141592653589793
```

It works, but in real code use `import math` or import the exact names you need.

### Looking inside a module

```python
import math

print(type(math))
print(math.__name__)
print(hasattr(math, "sqrt"), hasattr(math, "square"))
print("sqrt" in dir(math))
print(math.sqrt.__doc__)
```

**Output:**
```
<class 'module'>
math
True False
True
Return the square root of x.
```

`dir(module)` lists everything inside it, and `help(math.sqrt)` shows its documentation.

---

## 19.4 How Python Finds Modules

When you write `import something`, Python searches these places **in order**:

1. Modules **already imported** (`sys.modules`, a cache).
2. **Built-in** modules.
3. The folders listed in **`sys.path`**: first the folder of the running script, then installed packages (`site-packages`) and the standard library.

```python
import sys

print(type(sys.path))
print("math" in sys.modules)
import math
print("math" in sys.modules)
```

**Output:**
```
<class 'list'>
False
True
```

A module is **run only once**, the first time it is imported. Later imports use the cached copy.

> **Warning:** Never name your own file `random.py`, `math.py`, `json.py`, or `test.py`. Python finds **your** file first and your program breaks with confusing errors (`AttributeError: module 'random' has no attribute 'randint'`).

---

## 19.5 Custom Modules

Any `.py` file is a module. Create two files in the **same folder**.

**File 1: `mathtools.py`**

```python
"""A tiny module of math helpers."""

PI = 3.14159


def circle_area(radius):
    return PI * radius ** 2


def is_even(n):
    return n % 2 == 0


def average(*numbers):
    return sum(numbers) / len(numbers)


print("mathtools module loaded")
```

**File 2: `main1.py`**

```python
import mathtools
print(mathtools.circle_area(5))
print(mathtools.is_even(10))

from mathtools import average, PI
print(average(10, 20, 30))
print(PI)

import mathtools as mt
print(mt.is_even(3))

import mathtools        # a second import does NOT run the file again
print("done")
```

**Output of `python main1.py`:**
```
mathtools module loaded
78.53975
True
20.0
3.14159
False
done
```

**Step-by-step:**
1. The first `import mathtools` finds `mathtools.py` in the same folder and **runs it**, which prints "mathtools module loaded".
2. Later imports of `mathtools` use the saved copy, so the message appears **only once**.
3. A **docstring** at the top (`"""A tiny module..."""`) describes the module.

You will also notice a folder named `__pycache__` appear. Python stores a compiled version (bytecode) of your module there to load faster next time. You can ignore it (and add it to `.gitignore`).

---

## 19.6 `__name__` and `"__main__"`

Every module has a built-in variable `__name__`:

- If the file is **run directly** (`python greetings.py`), `__name__` is `"__main__"`.
- If the file is **imported**, `__name__` is the **module's name** (`"greetings"`).

**File: `greetings.py`**

```python
def greet(name):
    return f"Hello, {name}!"


print("greetings.py: __name__ is", __name__)

if __name__ == "__main__":
    print("Running directly:", greet("Asha"))
```

**Output of `python greetings.py`:**
```
greetings.py: __name__ is __main__
Running directly: Hello, Asha!
```

**Output of `python -c "import greetings"` (importing it):**
```
greetings.py: __name__ is greetings
```

The block under `if __name__ == "__main__":` runs **only when the file is run directly**, not when another file imports it.

**Why this matters:** You can put **tests or a demo** at the bottom of a module without them running every time someone imports it. Almost every professional Python script ends like this:

```python
def main():
    print("The program starts here")

if __name__ == "__main__":
    main()
```

**Output:**
```
The program starts here
```

---

## 19.7 Creating Packages

**Simple definition:** A package is a **folder** that contains modules and a file named **`__init__.py`**. It lets you group related modules under one name.

### Example folder structure

```
project/
├── main2.py
└── shop/                    <- the package
    ├── __init__.py
    ├── pricing.py
    ├── cart.py
    └── utils/               <- a sub-package
        ├── __init__.py
        └── formatting.py
```

**`shop/pricing.py`**

```python
TAX_RATE = 0.18


def add_tax(amount):
    return round(amount * (1 + TAX_RATE), 2)


def apply_discount(amount, percent):
    return round(amount * (1 - percent / 100), 2)
```

**`shop/utils/formatting.py`**

```python
def money(amount):
    return f"Rs. {amount:,.2f}"
```

**`shop/utils/__init__.py`** is an **empty file**.

**`shop/cart.py`** (uses **relative imports** with a dot)

```python
from .pricing import add_tax, apply_discount
from .utils.formatting import money


def total_price(prices, discount_percent=0):
    subtotal = sum(prices)
    discounted = apply_discount(subtotal, discount_percent)
    return add_tax(discounted)


def receipt(prices, discount_percent=0):
    total = total_price(prices, discount_percent)
    return f"Items: {len(prices)} | Total: {money(total)}"
```

**`shop/__init__.py`**

```python
"""The shop package."""
from .cart import total_price, receipt

__all__ = ["total_price", "receipt"]
print("shop package loaded")
```

**`main2.py`** (in the folder that contains `shop/`)

```python
import shop
from shop import receipt
from shop.pricing import add_tax
from shop.utils.formatting import money
import shop.utils.formatting as fmt

print(receipt([500, 250, 750], discount_percent=10))
print(add_tax(100))
print(money(1234567.891))
print(shop.total_price([100]))
print(fmt.money(5))
```

**Output of `python main2.py`:**
```
shop package loaded
Items: 3 | Total: Rs. 1,593.00
118.0
Rs. 1,234,567.89
118.0
Rs. 5.00
```

**Check of the first result:** subtotal `500 + 250 + 750 = 1500`; 10% discount gives `1350.0`; adding 18% tax gives `1593.0`.

### What does `__init__.py` do?

| Purpose | Explanation |
|---------|-------------|
| Marks a folder as a package | Needed for older Python and for clarity (modern Python can import folders without it, called a *namespace package*, but always include it for your own packages) |
| Runs when the package is first imported | Put set-up code here (keep it small) |
| Makes imports shorter | `from .cart import receipt` inside lets users write `from shop import receipt` |
| `__all__` | The list of names exported by `from shop import *` |

### Absolute vs relative imports

| Kind | Example | Meaning |
|------|---------|---------|
| **Absolute** | `from shop.pricing import add_tax` | Full path from the project's top folder (clear and recommended) |
| **Relative** | `from .pricing import add_tax` | `.` = this package, `..` = the parent package (only inside packages) |

> **Note:** Run `python main2.py` from the project folder. Relative imports only work for files that are part of a package, so you cannot run `shop/cart.py` directly as a script.

### Circular imports

If `a.py` imports `b.py` and `b.py` imports `a.py` at the top, Python may fail with `ImportError ... partially initialized module`. Fix it by moving shared code into a third module, or by importing inside a function.

---

## 19.8 `pip` and Installing Packages

**Simple definition:** `pip` is Python's **package installer**. It downloads packages from **PyPI** (the Python Package Index, `pypi.org`) and installs them.

Run these commands in the **terminal** (not inside Python):

```bash
pip --version                       # check pip is installed
pip install requests                # install the latest version
pip install requests==2.32.3        # install an exact version
pip install "requests>=2.30"        # at least this version
pip install --upgrade requests      # update
pip list                            # show installed packages
pip show requests                   # details of one package
pip uninstall requests              # remove
pip freeze > requirements.txt       # save exact versions of everything installed
pip install -r requirements.txt     # install everything from that file
```

**Safer form:** `python -m pip install requests`. It guarantees that you use the pip that belongs to the `python` you are running. On macOS/Linux you may need `python3 -m pip` and `pip3`.

### Using an installed package

```python
import requests

response = requests.get("https://api.github.com")
print(response.status_code)
```

This needs an internet connection. A successful request prints `200`. (APIs and `requests` are covered on Day 25.)

### Good practice

- Install packages **inside a virtual environment** so projects do not interfere with each other (Day 27).
- Keep a `requirements.txt` for every project.
- Install only trusted packages and check the exact spelling (typo-squatting attacks use names similar to popular packages).

---

## 19.9 The `math` Module

```python
import math

print(math.sqrt(16), math.pow(2, 10))
print(math.ceil(4.2), math.floor(4.8), math.trunc(-4.8))
print(math.pi, math.e)
print(math.factorial(5), math.gcd(12, 18), math.lcm(4, 6))
print(math.log(100, 10), math.log10(1000), math.log2(8))
print(round(math.sin(math.radians(30)), 2), math.degrees(math.pi))
print(math.hypot(3, 4), math.comb(5, 2), math.perm(5, 2))
print(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
print(math.inf > 10 ** 100)
```

**Output:**
```
4.0 1024.0
5 4 -4
3.141592653589793 2.718281828459045
120 6 12
2.0 3.0 3.0
0.5 180.0
5.0 10 20
False True
True
```

| Function | Meaning |
|----------|---------|
| `sqrt(x)` | Square root |
| `ceil(x)` / `floor(x)` | Round up / down to an integer |
| `trunc(x)` | Cut off the decimals (towards zero) |
| `factorial(n)` | n! |
| `gcd(a, b)` / `lcm(a, b)` | Greatest common divisor / least common multiple |
| `log(x, base)`, `log10`, `log2` | Logarithms |
| `sin`, `cos`, `tan` | Trigonometry (in **radians**) |
| `radians(deg)` / `degrees(rad)` | Convert angles |
| `hypot(a, b)` | Length of the hypotenuse |
| `comb(n, k)` / `perm(n, k)` | Combinations / permutations |
| `isclose(a, b)` | Compare floats safely |
| `pi`, `e`, `inf` | Constants |

### Built-in number helpers (no import needed)

```python
print(abs(-7), round(3.14159, 2), round(2.5), round(3.5))
print(divmod(17, 5), pow(2, 3, 5), max(3, 9, 4), min([4, 2, 8]))
```

**Output:**
```
7 3.14 2 4
(3, 2) 3 9 2
```

`round(2.5)` is `2` and `round(3.5)` is `4`. Python rounds halves to the **nearest even number** ("banker's rounding").

---

## 19.10 The `random` Module

`random` generates pseudo-random numbers. Use `random.seed(n)` to get the **same** sequence every time (useful for testing and teaching).

```python
import random

random.seed(42)
print(random.random())
print(random.randint(1, 10), random.randint(1, 10), random.randint(1, 10))
print(random.choice(["red", "green", "blue"]))
print(random.sample(range(1, 50), 6))

numbers = [1, 2, 3, 4, 5]
random.shuffle(numbers)
print(numbers)

print(round(random.uniform(1, 2), 3))
print(random.choices(["H", "T"], k=5))
print(random.randrange(0, 100, 10))
```

**Output:**
```
0.6394267984578837
1 5 4
red
[9, 48, 7, 44, 35, 6]
[2, 3, 1, 4, 5]
1.094
['H', 'T', 'T', 'T', 'T']
60
```

Because the seed is fixed, you get the **same numbers** on your computer. Without `random.seed(...)` the numbers change every run.

| Function | Meaning |
|----------|---------|
| `random()` | Float from 0.0 up to (not including) 1.0 |
| `randint(a, b)` | Integer from `a` to `b` (**both included**) |
| `randrange(start, stop, step)` | Like `range()`, picks one |
| `uniform(a, b)` | Random float between `a` and `b` |
| `choice(seq)` | One random item |
| `choices(seq, k=n)` | `n` random items **with** repeats |
| `sample(seq, k)` | `k` different items (**no** repeats) |
| `shuffle(list)` | Shuffle a list **in place** |
| `seed(n)` | Make the sequence repeatable |

### Same seed, same results

```python
import random

random.seed(1)
first = [random.randint(1, 6) for _ in range(5)]
random.seed(1)
second = [random.randint(1, 6) for _ in range(5)]
print(first, first == second)
```

**Output:**
```
[2, 5, 1, 3, 1] True
```

> **Security note:** `random` is **not safe for passwords or security tokens**. Use the `secrets` module instead (`secrets.token_hex(16)`, `secrets.choice(...)`).

---

## 19.11 The `datetime` Module

| Class | Represents |
|-------|-----------|
| `date` | A calendar date (year, month, day) |
| `time` | A time of day |
| `datetime` | Date **and** time |
| `timedelta` | A **difference** or duration |

```python
from datetime import date, datetime, timedelta

d = date(2025, 1, 15)
print(d)
print(d.year, d.month, d.day)
print(d.weekday(), d.strftime("%A"))

print(d + timedelta(days=30))
print(d - timedelta(weeks=2))

gap = date(2025, 12, 25) - d
print(gap)
print(gap.days)

t = datetime(2025, 1, 15, 14, 30, 45)
print(t)
print(t.hour, t.minute, t.second)
print(t + timedelta(hours=10))
```

**Output:**
```
2025-01-15
2025 1 15
2 Wednesday
2025-02-14
2025-01-01
344 days, 0:00:00
344
2025-01-15 14:30:45
14 30 45
2025-01-16 00:30:45
```

`weekday()` returns 0 for Monday up to 6 for Sunday.

### Current date and time

```python
from datetime import date, datetime

today = date.today()
now = datetime.now()
print(today)
print(now)
print(now.strftime("%d-%m-%Y %H:%M"))
```

These lines print the real date and time of the moment you run them, so the output is different every time.

### Formatting with `strftime` and parsing with `strptime`

| Code | Meaning | Example |
|------|---------|---------|
| `%Y` / `%y` | Year (4 / 2 digits) | `2025` / `25` |
| `%m` | Month number | `01` |
| `%B` / `%b` | Month name (full / short) | `January` / `Jan` |
| `%d` | Day of month | `15` |
| `%A` / `%a` | Weekday name (full / short) | `Wednesday` / `Wed` |
| `%H` / `%I` | Hour (24-hour / 12-hour) | `14` / `02` |
| `%M` / `%S` | Minute / second | `30` / `45` |
| `%p` | AM / PM | `PM` |

```python
from datetime import date, datetime

d = date(2025, 1, 15)
print(d.strftime("%d/%m/%Y"))
print(d.strftime("%B %d, %Y"))

t = datetime(2025, 1, 15, 14, 30, 45)
print(t.strftime("%H:%M"), t.strftime("%I:%M %p"))

parsed = datetime.strptime("25/12/2025 08:15", "%d/%m/%Y %H:%M")
print(parsed)
print(date.fromisoformat("2025-03-01"))
print(d < date(2025, 2, 1))
```

**Output:**
```
15/01/2025
January 15, 2025
14:30 02:30 PM
2025-12-25 08:15:00
2025-03-01
True
```

- `strftime`: **datetime → string** (f**ormat**).
- `strptime`: **string → datetime** (**p**arse).

### Age calculator

```python
from datetime import date

def calculate_age(born, today):
    had_birthday = (today.month, today.day) >= (born.month, born.day)
    return today.year - born.year - (0 if had_birthday else 1)

print(calculate_age(date(2000, 6, 15), date(2025, 1, 15)))
print(calculate_age(date(2000, 6, 15), date(2025, 6, 15)))
```

**Output:**
```
24
25
```

---

## 19.12 The `os`, `sys`, and `pathlib` Modules

### `os`: talk to the operating system

```python
import os

print(os.path.join("a", "b", "c.txt"))
print(os.path.splitext("archive.tar.gz"))
print(os.environ.get("NOT_DEFINED_VAR_XYZ", "default"))
print(type(os.getcwd()))
print(os.name)
```

**Output:**
```
a/b/c.txt
('archive.tar', '.gz')
default
<class 'str'>
posix
```

(On Windows, `os.path.join` uses a backslash and `os.name` is `nt`.)

| Function | Purpose |
|----------|---------|
| `os.getcwd()` | Current working directory |
| `os.listdir(path)` | Names inside a folder |
| `os.makedirs(path, exist_ok=True)` | Create folders |
| `os.remove(path)` / `os.rmdir(path)` | Delete a file / empty folder |
| `os.rename(old, new)` | Rename or move |
| `os.path.exists/isfile/isdir(path)` | Check a path |
| `os.environ` / `os.getenv("NAME")` | Environment variables (settings, secrets) |

(Day 17 covered these along with `pathlib`, the modern replacement for `os.path`.)

### `sys`: talk to the Python interpreter

**File: `args_demo.py`**

```python
import sys

print("Script name:", sys.argv[0])
print("Arguments:", sys.argv[1:])

if len(sys.argv) < 2:
    sys.exit("Usage: python args_demo.py <name>")

print("Hello,", sys.argv[1])
```

**Output of `python args_demo.py Asha`:**
```
Script name: args_demo.py
Arguments: ['Asha']
Hello, Asha
```

**Output of `python args_demo.py` (no argument; exit code 1):**
```
Script name: args_demo.py
Arguments: []
Usage: python args_demo.py <name>
```

```python
import sys

print(sys.version_info.major)
print(sys.version_info >= (3, 8))
print(type(sys.argv), type(sys.path))
print(sys.platform in ("linux", "win32", "darwin"))
```

**Output:**
```
3
True
<class 'list'> <class 'list'>
True
```

| Item | Purpose |
|------|---------|
| `sys.argv` | Command-line arguments (list of strings; `argv[0]` is the script name) |
| `sys.exit(msg)` | Stop the program (a message exits with code 1) |
| `sys.path` | Where Python looks for modules |
| `sys.version_info` | Python version |
| `sys.platform` | Operating system name |
| `sys.stdin` / `sys.stdout` / `sys.stderr` | Standard input, output, and error streams |

### `pathlib` (short recap)

```python
from pathlib import Path

p = Path("data") / "reports" / "jan.csv"
print(p)
print(p.suffix, p.stem, p.parent)
print(p.with_suffix(".json"))
```

**Output:**
```
data/reports/jan.csv
.csv jan data/reports
data/reports/jan.json
```

---

## 19.13 The `collections` Module

### `Counter`: count items

```python
from collections import Counter

counts = Counter("mississippi")
print(counts)
print(counts.most_common(2))

votes = Counter(["a", "b", "a"])
votes.update(["a", "c"])
print(votes)
print(votes["z"])
print(sorted(votes.elements()))
```

**Output:**
```
Counter({'i': 4, 's': 4, 'p': 2, 'm': 1})
[('i', 4), ('s', 4)]
Counter({'a': 3, 'b': 1, 'c': 1})
0
['a', 'a', 'a', 'b', 'c']
```

### `defaultdict`: a dictionary with automatic default values

```python
from collections import defaultdict

groups = defaultdict(list)
groups["fruits"].append("apple")
groups["fruits"].append("banana")
groups["veg"].append("carrot")
print(dict(groups))

count = defaultdict(int)
for word in "a b a c a".split():
    count[word] += 1
print(dict(count))
```

**Output:**
```
{'fruits': ['apple', 'banana'], 'veg': ['carrot']}
{'a': 3, 'b': 1, 'c': 1}
```

A normal dictionary raises `KeyError` for a missing key. A `defaultdict(list)` creates an empty list automatically.

### `deque`: a fast double-ended queue

```python
from collections import deque

queue = deque([1, 2, 3])
queue.append(4)
queue.appendleft(0)
print(queue)

print(queue.popleft())
print(queue.pop())
print(queue)

queue.rotate(1)
print(queue)

last_three = deque(maxlen=3)
for i in range(5):
    last_three.append(i)
print(last_three)
```

**Output:**
```
deque([0, 1, 2, 3, 4])
0
4
deque([1, 2, 3])
deque([3, 1, 2])
deque([2, 3, 4], maxlen=3)
```

Adding or removing from **either end** of a `deque` is O(1); `list.pop(0)` is O(n). Use `deque` for queues (Day 28).

### `namedtuple`: a tuple with named fields

```python
from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)

print(p)
print(p.x, p.y, p[1])
print(p._asdict())
print(p._replace(x=10))
x, y = p
print(x + y)
```

**Output:**
```
Point(x=3, y=4)
3 4 4
{'x': 3, 'y': 4}
Point(x=10, y=4)
7
```

---

## 19.14 Regular Expressions: `re` Basics

**Simple definition:** A regular expression (regex) is a **pattern** that describes text. Use it to **search, validate, extract, and replace** text.

**Always write patterns as raw strings: `r"..."`**, so backslashes are not treated as escape characters.

### Pattern building blocks

| Pattern | Matches |
|---------|---------|
| `.` | Any one character (except newline) |
| `\d` / `\D` | A digit / a non-digit |
| `\w` / `\W` | A letter, digit, or `_` / the opposite |
| `\s` / `\S` | Whitespace / non-whitespace |
| `\b` | A word boundary |
| `[abc]`, `[a-z]`, `[^abc]` | One of these / a range / **not** these |
| `^` / `$` | Start / end of the text |
| `*` | 0 or more |
| `+` | 1 or more |
| `?` | 0 or 1 (optional) |
| `{n}` / `{n,m}` | Exactly `n` / between `n` and `m` times |
| `a\|b` | `a` or `b` |
| `( )` | A group (capture) |
| `\.` | A literal dot (escape special characters with `\`) |

### Main functions

| Function | Purpose |
|----------|---------|
| `re.search(p, s)` | Find the **first match anywhere** (returns a match object or `None`) |
| `re.match(p, s)` | Match **at the start** only |
| `re.fullmatch(p, s)` | The **whole string** must match |
| `re.findall(p, s)` | List of **all** matches |
| `re.sub(p, new, s)` | **Replace** matches |
| `re.split(p, s)` | **Split** at matches |
| `re.compile(p)` | Pre-compile a pattern for repeated use |

```python
import re

text = "Call 98765-43210 or 91234-56789 now. Email: asha@example.com, ravi@mail.in"

print(re.findall(r"\d{5}-\d{5}", text))
print(re.findall(r"\d+", text))

m = re.search(r"\d+", text)
print(m.group(), m.span())

print(re.match(r"Call", text) is not None)
print(re.match(r"now", text))

print(re.fullmatch(r"\d{10}", "9876543210") is not None)
print(re.fullmatch(r"\d{10}", "98765") is not None)
```

**Output:**
```
['98765-43210', '91234-56789']
['98765', '43210', '91234', '56789']
98765 (5, 10)
True
None
True
False
```

### Replace and split

```python
import re

print(re.sub(r"\s+", " ", "too    many   spaces"))
print(re.sub(r"\d", "#", "a1b22c333"))
print(re.split(r"[,;]\s*", "a, b;c,   d"))
print(re.sub(r"(\w+) (\w+)", r"\2 \1", "hello world"))
```

**Output:**
```
too many spaces
a#b##c###
['a', 'b', 'c', 'd']
world hello
```

### Groups

```python
import re

text = "Contact: asha@example.com"

m = re.search(r"(\w+)@(\w+)\.(\w+)", text)
print(m.groups())
print(m.group(0))
print(m.group(1))

named = re.search(r"(?P<user>\w+)@(?P<domain>[\w.]+)", text)
print(named.group("user"), named.group("domain"))
```

**Output:**
```
('asha', 'example', 'com')
asha@example.com
asha
asha example.com
```

### Flags, compiled patterns, and greedy vs lazy

```python
import re

print(re.findall(r"hello", "Hello HELLO hello", re.IGNORECASE))

name_pattern = re.compile(r"^[A-Z][a-z]+$")
print(bool(name_pattern.match("Asha")), bool(name_pattern.match("asha")))

print(re.findall(r"\b\w{5}\b", "hello world python code"))
print(re.findall(r"colou?r", "color colour"))

html = "<b>bold</b><i>it</i>"
print(re.findall(r"<.+>", html))
print(re.findall(r"<.+?>", html))
```

**Output:**
```
['Hello', 'HELLO', 'hello']
True False
['hello', 'world']
['color', 'colour']
['<b>bold</b><i>it</i>']
['<b>', '</b>', '<i>', '</i>']
```

`.+` is **greedy** (takes as much as possible). `.+?` is **lazy** (takes as little as possible).

### Practical validators

```python
import re

def is_valid_email(email):
    return re.fullmatch(r"[\w.+-]+@[\w-]+(\.[\w-]+)+", email) is not None

def is_valid_phone(phone):
    return re.fullmatch(r"[6-9]\d{9}", phone) is not None

def strong_password(password):
    return (len(password) >= 8
            and re.search(r"[A-Z]", password)
            and re.search(r"[a-z]", password)
            and re.search(r"\d", password)
            and re.search(r"[^\w\s]", password)) is not None

print(is_valid_email("asha@example.com"), is_valid_email("asha@com"))
print(is_valid_phone("9876543210"), is_valid_phone("1234567890"))
print(strong_password("Python@123"), strong_password("python123"))
```

**Output:**
```
True False
True False
True False
```

---

## 19.15 Other Useful Standard Modules

| Module | What it gives you | Example |
|--------|-------------------|---------|
| `time` | Pauses and timing | `time.sleep(1)`, `time.perf_counter()` |
| `statistics` | Mean, median, mode, standard deviation | `statistics.mean([1, 2, 3, 4])` |
| `string` | Letter and digit constants | `string.ascii_lowercase` |
| `itertools` | Fast loops, combinations, permutations | `itertools.combinations("abc", 2)` |
| `functools` | `lru_cache`, `reduce`, `wraps` | Days 13 and 23 |
| `json`, `csv` | Data files | Day 18 |
| `shutil` | Copy, move, delete folders | `shutil.copy(a, b)` |
| `logging` | Professional logging | Day 26 |
| `unittest` | Testing | Day 26 |
| `sqlite3` | Database | Day 24 |
| `urllib`, `http` | Web access (`requests` is easier) | Day 25 |
| `secrets` | Secure random values | `secrets.token_hex(8)` |
| `typing` | Type hints | `list[int]`, `Optional[str]` |
| `dataclasses` | Short classes for data | Day 21 |
| `argparse` | Command-line arguments | Bigger scripts |

```python
import statistics
import string
import itertools

print(statistics.mean([1, 2, 3, 4]), statistics.median([5, 1, 3]), statistics.mode([1, 2, 2, 3]))
print(round(statistics.stdev([2, 4, 4, 4, 5, 5, 7, 9]), 3))
print(string.ascii_lowercase[:5], string.digits)
print(list(itertools.combinations("abc", 2)))
print(list(itertools.product([0, 1], repeat=2)))
```

**Output:**
```
2.5 3 2
2.138
abcde 0123456789
[('a', 'b'), ('a', 'c'), ('b', 'c')]
[(0, 0), (0, 1), (1, 0), (1, 1)]
```

---

## 19.16 Practical Examples

### Example 1: Dice game with a fixed seed

```python
import random

random.seed(7)
rolls = [random.randint(1, 6) for _ in range(10)]
print(rolls)
print("Sixes:", rolls.count(6))
print("Average:", sum(rolls) / len(rolls))
```

**Output:**
```
[3, 2, 4, 6, 1, 1, 5, 1, 3, 5]
Sixes: 1
Average: 3.1
```

### Example 2: Days until a deadline

```python
from datetime import date

today = date(2025, 3, 10)
deadline = date(2025, 4, 1)
remaining = deadline - today
print(f"{remaining.days} days left ({deadline.strftime('%A, %d %B %Y')})")
```

**Output:**
```
22 days left (Tuesday, 01 April 2025)
```

### Example 3: Find the most common words in a text

```python
import re
from collections import Counter

text = "The cat and the hat. The cat sat; the hat did not!"
words = re.findall(r"[a-z]+", text.lower())
print(Counter(words).most_common(3))
```

**Output:**
```
[('the', 4), ('cat', 2), ('hat', 2)]
```

### Example 4: Group names by first letter

```python
from collections import defaultdict

names = ["Asha", "Arun", "Ravi", "Rohan", "Meera"]
groups = defaultdict(list)
for name in names:
    groups[name[0]].append(name)
print(dict(groups))
```

**Output:**
```
{'A': ['Asha', 'Arun'], 'R': ['Ravi', 'Rohan'], 'M': ['Meera']}
```

### Example 5: Password generator (secure)

```python
import secrets
import string

alphabet = string.ascii_letters + string.digits + "!@#$%"
password = "".join(secrets.choice(alphabet) for _ in range(12))
print(len(password))
print(all(ch in alphabet for ch in password))
```

**Output:**
```
12
True
```

(The password itself is different on every run, so only its properties are printed.)

### Example 6: Extract all numbers from text and total them

```python
import re

bill = "Pen 10, Book 250.50, Bag 799, Discount -50"
numbers = [float(x) for x in re.findall(r"-?\d+(?:\.\d+)?", bill)]
print(numbers)
print(sum(numbers))
```

**Output:**
```
[10.0, 250.5, 799.0, -50.0]
1009.5
```

### Example 7: Time a piece of code

```python
import time

start = time.perf_counter()
total = sum(i * i for i in range(100_000))
elapsed = time.perf_counter() - start

print(total)
print(elapsed < 5)
```

**Output:**
```
333328333350000
True
```

(The real elapsed time varies from computer to computer, so only a safe comparison is printed.)

---

## 19.17 Common Mistakes (Day 19)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Naming your file `random.py`, `math.py`, `json.py` | Your file hides the real module | Use a different name |
| `from module import *` | Unclear names, name clashes | Import explicitly |
| Forgetting `module.` before the name after `import module` | `NameError` | `math.sqrt(4)` |
| Running a package file directly (with relative imports) | `ImportError: attempted relative import with no known parent package` | Run the top-level script, or `python -m package.module` |
| Missing `__init__.py` in your package | Import problems in some tools | Add an empty `__init__.py` |
| Circular imports | `ImportError` | Move shared code to a third module |
| `pip install` for the wrong Python | `ModuleNotFoundError` later | `python -m pip install ...` |
| Calling `re.match` expecting a search anywhere | `match` only checks the **start** | Use `re.search` |
| Not using a raw string for a regex | `\d`, `\b` misbehave | `r"\d+"` |
| Using `random` for passwords | Predictable | Use `secrets` |
| `datetime.now()` in tests | Output changes every run | Pass the date in as an argument |
| Treating `random.randint(1, 6)` as 1 to 5 | Both ends **are** included | Remember `randint` is inclusive |
| Editing a module and re-importing in a running shell | Old version is cached | Restart Python (or use `importlib.reload`) |

## 19.18 Day 19 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is a module? A package? | A module is a `.py` file; a package is a folder of modules with an `__init__.py`. |
| 2 | `import x` vs `from x import y`? | The first imports the module and you use `x.y`; the second imports only the name `y` directly. |
| 3 | What does `if __name__ == "__main__":` do? | Runs code only when the file is executed directly, not when imported. |
| 4 | What is `__name__` when a file is imported? | The module's name (for example `"greetings"`). |
| 5 | How does Python find modules? | It checks the import cache, built-ins, then folders in `sys.path`. |
| 6 | What is `__init__.py`? | A file that marks a folder as a package and can run initialisation code. |
| 7 | What is `pip`? | The package installer that downloads packages from PyPI. |
| 8 | What is `requirements.txt`? | A file listing a project's dependencies so others can install them with `pip install -r`. |
| 9 | Difference between `random.randint(1, 6)` and `random.randrange(1, 6)`? | `randint` includes 6; `randrange` stops before 6. |
| 10 | `re.match` vs `re.search`? | `match` checks only at the start of the string; `search` scans the whole string. |
| 11 | What is a circular import? | Two modules importing each other, which can fail because one is not fully loaded yet. |
| 12 | Why is `from module import *` discouraged? | It pollutes the namespace and hides where names come from. |
| 13 | What is `defaultdict` used for? | A dictionary that creates a default value for missing keys (counting, grouping). |
| 14 | `Counter` vs a normal dict for counting? | `Counter` counts automatically and has `most_common()`. |

## 19.19 Day 19 Practice Questions

1. What does `from math import sqrt as root` let you write?
2. What is `__name__` when you run `python app.py`?
3. How many times is a module's top-level code executed if you `import` it three times?
4. Which command installs the package `requests`?
5. What is the difference between `re.findall(r"\d+", "a1b22")` and `re.search(r"\d+", "a1b22")`?
6. What is `random.randint(1, 6)`'s smallest and largest possible value?
7. What does `timedelta(days=7)` added to a date give?
8. What does `deque(maxlen=3)` do when you append a 4th item?

### Answers (Day 19 Practice Questions)

1. `root(16)` instead of `sqrt(16)`.
2. `"__main__"`.
3. **Once.** After the first import, Python uses the cached module.
4. `pip install requests` (or `python -m pip install requests`).
5. `findall` returns **all** matches as a list (`['1', '22']`); `search` returns only the **first** match as a match object (`'1'`).
6. 1 and 6 (both inclusive).
7. The date exactly one week later.
8. It drops the **oldest** item from the other end, so it always keeps the last 3.

## 19.20 Day 19 Coding Exercises

### Exercise 1: Write your own module

Create `converters.py`:

```python
def km_to_miles(km):
    return round(km * 0.621371, 2)


def kg_to_pounds(kg):
    return round(kg * 2.20462, 2)


if __name__ == "__main__":
    print(km_to_miles(10))
    print(kg_to_pounds(70))
```

**Output of `python converters.py`:**
```
6.21
154.32
```

In another file you can write `from converters import km_to_miles`, and the demo lines will **not** run.

### Exercise 2: Count the words in a sentence and find the longest

```python
import re
from collections import Counter

sentence = "Python makes programming fun, and programming makes learning fun!"
words = re.findall(r"\w+", sentence.lower())

print(len(words))
print(Counter(words).most_common(2))
print(max(words, key=len))
```

**Output:**
```
9
[('makes', 2), ('programming', 2)]
programming
```

### Exercise 3: How many days until the next birthday?

```python
from datetime import date

def days_to_birthday(born, today):
    birthday = date(today.year, born.month, born.day)
    if birthday < today:
        birthday = date(today.year + 1, born.month, born.day)
    return (birthday - today).days

print(days_to_birthday(date(2000, 6, 15), date(2025, 1, 15)))
print(days_to_birthday(date(2000, 1, 10), date(2025, 1, 15)))
```

**Output:**
```
151
360
```

### Exercise 4: Extract the domain names from emails

```python
import re

emails = ["asha@example.com", "ravi@mail.in", "dev@example.com", "bad-email"]
domains = []
for email in emails:
    match = re.fullmatch(r"[\w.+-]+@([\w.-]+)", email)
    if match:
        domains.append(match.group(1))

from collections import Counter
print(Counter(domains))
```

**Output:**
```
Counter({'example.com': 2, 'mail.in': 1})
```

### Exercise 5: A tiny "random quote" picker (with a seed)

```python
import random

quotes = ["Practice daily.", "Read the error message.", "Break big problems down.", "Test your code."]
random.seed(3)
for _ in range(3):
    print(random.choice(quotes))
```

**Output:**
```
Read the error message.
Read the error message.
Break big problems down.
```

### Exercise 6 (Bonus): Roll two dice 1000 times and find the most common sum

```python
import random
from collections import Counter

random.seed(10)
sums = Counter(random.randint(1, 6) + random.randint(1, 6) for _ in range(1000))
print(sums.most_common(1))
print(sorted(sums)[:3], sorted(sums)[-1])
```

**Output:**
```
[(6, 157)]
[2, 3, 4] 12
```

## 19.21 Day 19 Revision Summary

- A **module** is a `.py` file; a **package** is a folder with `__init__.py`. Use `import m`, `import m as x`, `from m import name`.
- A module's top-level code runs **once**, at the first import. `if __name__ == "__main__":` runs only when the file is run directly.
- Python searches `sys.path`. Never name your file after a standard module.
- `pip install name` adds third-party packages; `pip freeze > requirements.txt` records them.
- Key modules: `math` (maths), `random` (random numbers; `seed`), `datetime` (dates; `strftime`/`strptime`, `timedelta`), `os`/`sys`/`pathlib` (system and paths), `collections` (`Counter`, `defaultdict`, `deque`, `namedtuple`), `re` (patterns: `search`, `findall`, `sub`, raw strings).

## 19.22 Day 19 Daily Quiz

1. A folder of modules with `__init__.py` is called a ______. (package)
2. `__name__` is `"__main__"` when ______. (the file is run directly)
3. Which module do you use for dates? (`datetime`)
4. `re.findall(r"\d", "a1b2")` → ? (`['1', '2']`)
5. Which command installs a package? (`pip install`)

## 19.23 Day 19 Checkpoint Test

1. Create a module `shapes.py` with `area_of_square(side)` and a demo that runs only when the file is executed directly.
2. Write a regex check that a string is exactly a 6-digit PIN code.
3. Explain why naming your file `random.py` can break your program.

## 19.24 Expected Learning Outcome

You can organise code into modules and packages, install and import third-party libraries, and use the key standard-library modules for maths, randomness, dates, system access, counting and grouping, and text patterns.

---

# DAY 20: OBJECT-ORIENTED PROGRAMMING FUNDAMENTALS

## 20.1 Learning Objectives

1. Explain what OOP is and why it is used.
2. Create classes and objects.
3. Use `__init__` and `self`.
4. Distinguish instance variables from class variables.
5. Write instance methods, class methods, and static methods.
6. Use encapsulation with private names and `@property`.

---

## 20.2 What is Object-Oriented Programming?

**Simple definition:** OOP is a way of organising a program as a **group of objects**. Each object **keeps its own data** (attributes) and has **its own actions** (methods).

**Why we use it:**
- Real-world things (a student, a bank account, a car) map naturally to objects.
- **Data and the code that uses it stay together.**
- Code is easier to reuse, extend, test, and share in a team.
- Large programs (games, web frameworks, banking systems) are built this way.

### Class and object

| Term | Meaning | Real-world analogy |
|------|---------|--------------------|
| **Class** | A **blueprint** (a template) | The architect's plan for a house |
| **Object (instance)** | One thing **made from** the blueprint | One actual house built from the plan |
| **Attribute** | Data stored in an object | The house's colour, number of rooms |
| **Method** | A function inside a class | "open the door", "turn on the light" |

One class can create **many objects**, each with its own data.

### Procedural vs object-oriented thinking

| Point | Procedural | Object-oriented |
|-------|-----------|-----------------|
| Focus | Functions and steps | Objects that combine data and behaviour |
| Data | Passed between functions | Stored inside objects |
| Example | `deposit(account, 500)` | `account.deposit(500)` |
| Good for | Small scripts | Large, growing programs |

### The four pillars of OOP

| Pillar | One-line meaning | Day |
|--------|------------------|-----|
| **Encapsulation** | Bundle data with methods and control access to it | 20 |
| **Inheritance** | A class reuses the features of another class | 21 |
| **Polymorphism** | The same method name works differently for different classes | 21 |
| **Abstraction** | Show what an object does and hide how | 21 |

---

## 20.3 Classes and Objects

**Syntax:**

```python
class ClassName:
    # attributes and methods
```

- Class names use **PascalCase** (`BankAccount`, `StudentRecord`).
- Create an object by **calling** the class: `obj = ClassName()`.

### The simplest class

```python
class Dog:
    species = "Canis familiaris"

    def bark(self):
        print("Woof!")

buddy = Dog()
rex = Dog()

print(type(buddy))
print(isinstance(buddy, Dog))
print(buddy.species)
buddy.bark()
print(buddy is rex)
```

**Output:**
```
<class '__main__.Dog'>
True
Canis familiaris
Woof!
False
```

`buddy` and `rex` are **two different objects** made from the same class. `__main__.Dog` means "the class `Dog` defined in the main script".

---

## 20.4 The Constructor `__init__` and `self`

**Simple definition:**
- `__init__` is a special method called the **constructor**. Python calls it **automatically** when you create an object. Use it to **set up the object's data**.
- `self` is **the object itself**. It must be the first parameter of every instance method, and it lets the method reach that object's data.

```python
class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def introduce(self):
        print(f"Hi, I am {self.name} and I am {self.age} years old.")

s1 = Student("Asha", 20)
s2 = Student("Ravi", 22)

s1.introduce()
s2.introduce()
print(s1.name, s2.name)
```

**Output:**
```
Hi, I am Asha and I am 20 years old.
Hi, I am Ravi and I am 22 years old.
Asha Ravi
```

**Step-by-step for `s1 = Student("Asha", 20)`:**

1. Python creates a new, empty `Student` object.
2. It calls `Student.__init__(that_object, "Asha", 20)`. Inside, `self` **is** that new object.
3. `self.name = name` stores `"Asha"` **in that object**.
4. The finished object is assigned to `s1`.

When you call `s1.introduce()`, Python passes `s1` as `self` automatically (it is the same as `Student.introduce(s1)`).

### `self` is just the object

```python
class Demo:
    def who(self):
        return self

d = Demo()
print(d.who() is d)
print(Demo.who(d) is d)
```

**Output:**
```
True
True
```

### Default values in `__init__`

```python
class Product:
    def __init__(self, name, price, quantity=0):
        self.name = name
        self.price = price
        self.quantity = quantity

pen = Product("Pen", 10)
book = Product("Book", 250, 4)
print(pen.name, pen.price, pen.quantity)
print(book.name, book.price, book.quantity)
```

**Output:**
```
Pen 10 0
Book 250 4
```

### Rules for `__init__`

- The name has **two underscores on each side**.
- It must **not return** a value (it returns `None`).
- A class can have only **one** `__init__`. Use default arguments for flexibility.
- If you do not write one, Python provides an empty default.

---

## 20.5 Instance Variables

**Simple definition:** An instance variable is **data that belongs to one object**. It is created with `self.name = value` inside methods (usually `__init__`).

```python
class Car:
    def __init__(self, brand, color):
        self.brand = brand
        self.color = color
        self.speed = 0

car1 = Car("Toyota", "red")
car2 = Car("Honda", "blue")

car1.speed = 60
print(car1.brand, car1.color, car1.speed)
print(car2.brand, car2.color, car2.speed)

car2.color = "black"
print(car2.color)
print(car1.color)
```

**Output:**
```
Toyota red 60
Honda blue 0
black
red
```

Changing `car2.color` does **not** affect `car1`. Each object has its own copy.

### Looking at an object's data

```python
class Car:
    def __init__(self, brand, color):
        self.brand = brand
        self.color = color

car = Car("Toyota", "red")
print(vars(car))
print(car.__dict__)
print(hasattr(car, "brand"), hasattr(car, "price"))
print(getattr(car, "color"), getattr(car, "price", "unknown"))
setattr(car, "year", 2024)
print(car.year)
```

**Output:**
```
{'brand': 'Toyota', 'color': 'red'}
{'brand': 'Toyota', 'color': 'red'}
True False
red unknown
2024
```

Python lets you add new attributes at any time (`car.year = 2024`), but it is better to define all attributes in `__init__` so every object has the same shape.

---

## 20.6 Class Variables

**Simple definition:** A class variable is **shared by all objects** of the class. It is defined **inside the class but outside any method**.

| Point | Instance variable | Class variable |
|-------|-------------------|----------------|
| Defined | `self.x = ...` inside a method | `x = ...` directly in the class body |
| Belongs to | One object | The class (shared by every object) |
| Changing it | Affects only that object | Changing via the class affects **all** objects |
| Access | `obj.x` | `ClassName.x` or `obj.x` |
| Use for | Individual data (name, balance) | Shared data (counters, constants, defaults) |

```python
class Employee:
    company = "TechNova"
    count = 0

    def __init__(self, name):
        self.name = name
        Employee.count += 1

e1 = Employee("Asha")
e2 = Employee("Ravi")
e3 = Employee("Meera")

print(Employee.count)
print(e1.company, e2.company)

Employee.company = "NovaTech"
print(e1.company, e3.company)
```

**Output:**
```
3
TechNova TechNova
NovaTech NovaTech
```

### The shadowing trap

If you **assign** through an object, Python creates a **new instance variable** that hides the class variable for that object only.

```python
class Employee:
    company = "TechNova"

e1 = Employee()
e2 = Employee()

e1.company = "Freelance"
print(e1.company)
print(e2.company)
print(Employee.company)
print(e1.__dict__)
```

**Output:**
```
Freelance
TechNova
TechNova
{'company': 'Freelance'}
```

### The mutable class variable trap

```python
class Team:
    members = []

    def add(self, name):
        self.members.append(name)

a = Team()
b = Team()
a.add("Asha")
b.add("Ravi")
print(a.members)
print(b.members)
```

**Output:**
```
['Asha', 'Ravi']
['Asha', 'Ravi']
```

Both teams share **one** list. The fix is to create the list per object in `__init__`:

```python
class Team:
    def __init__(self):
        self.members = []

    def add(self, name):
        self.members.append(name)

a = Team()
b = Team()
a.add("Asha")
b.add("Ravi")
print(a.members)
print(b.members)
```

**Output:**
```
['Asha']
['Ravi']
```

---

## 20.7 Instance Methods

**Simple definition:** An instance method is a function inside a class that **works on one object**. Its first parameter is `self`.

```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self.balance

    def withdraw(self, amount):
        if amount > self.balance:
            print("Insufficient funds")
            return self.balance
        self.balance -= amount
        return self.balance

    def show(self):
        print(f"{self.owner}: Rs. {self.balance}")

account = BankAccount("Asha", 1000)
account.deposit(500)
account.withdraw(200)
account.withdraw(5000)
account.show()

other = BankAccount("Ravi")
other.deposit(50)
other.show()
```

**Output:**
```
Insufficient funds
Asha: Rs. 1300
Ravi: Rs. 50
```

### Methods can call other methods

```python
class Rectangle:
    def __init__(self, length, width):
        self.length = length
        self.width = width

    def area(self):
        return self.length * self.width

    def perimeter(self):
        return 2 * (self.length + self.width)

    def describe(self):
        return f"{self.length}x{self.width}: area={self.area()}, perimeter={self.perimeter()}"

print(Rectangle(4, 5).describe())
```

**Output:**
```
4x5: area=20, perimeter=18
```

### Method chaining (return `self`)

```python
class Calculator:
    def __init__(self):
        self.value = 0

    def add(self, n):
        self.value += n
        return self

    def multiply(self, n):
        self.value *= n
        return self

print(Calculator().add(5).multiply(3).add(1).value)
```

**Output:**
```
16
```

### Function vs method

| Point | Function | Method |
|-------|----------|--------|
| Defined | Anywhere (`def f(x)`) | Inside a class |
| Called | `f(x)` | `obj.f()` |
| First parameter | Your own data | `self` (the object) |

---

## 20.8 Class Methods

**Simple definition:** A class method works with **the class itself**, not one object. It is marked with `@classmethod` and its first parameter is `cls` (the class).

**Why we use it:** To change class variables and, most importantly, to build **alternative constructors** (create an object in a different way).

```python
class Student:
    school = "Greenfield High"

    def __init__(self, name, grade):
        self.name = name
        self.grade = grade

    @classmethod
    def from_string(cls, text):
        name, grade = text.split("-")
        return cls(name, int(grade))

    @classmethod
    def change_school(cls, new_name):
        cls.school = new_name

s1 = Student("Asha", 10)
s2 = Student.from_string("Ravi-9")
print(s2.name, s2.grade)

Student.change_school("Sunrise Academy")
print(s1.school, s2.school)
```

**Output:**
```
Ravi 9
Sunrise Academy Sunrise Academy
```

**Explanation:** `from_string` receives the class as `cls`, so `cls(name, int(grade))` is the same as `Student(...)`. It returns a **new object** built from a text. Using `cls` (instead of the fixed name `Student`) also makes it work for subclasses (Day 21).

---

## 20.9 Static Methods

**Simple definition:** A static method is a **plain function placed inside a class** for organisation. It gets **no `self` and no `cls`**. It is marked with `@staticmethod`.

**Why we use it:** For helper functions that belong to the topic of the class but do not need any object or class data.

```python
class MathHelper:
    @staticmethod
    def is_even(n):
        return n % 2 == 0

    @staticmethod
    def celsius_to_fahrenheit(c):
        return c * 9 / 5 + 32

print(MathHelper.is_even(10))
print(MathHelper.celsius_to_fahrenheit(100))

helper = MathHelper()
print(helper.is_even(7))
```

**Output:**
```
True
212.0
False
```

### Instance vs class vs static methods

| Point | Instance method | Class method | Static method |
|-------|-----------------|--------------|---------------|
| Decorator | None | `@classmethod` | `@staticmethod` |
| First parameter | `self` (the object) | `cls` (the class) | None |
| Can use object data? | **Yes** | No | No |
| Can use class data? | Yes (via `self.__class__` or the class name) | **Yes** | Only by naming the class |
| Called with | `obj.method()` | `Class.method()` or `obj.method()` | `Class.method()` or `obj.method()` |
| Typical use | Behaviour of one object | Alternative constructors, class-wide changes | Utility helpers |

### All three together

```python
class Temperature:
    unit = "Celsius"

    def __init__(self, degrees):
        self.degrees = degrees

    def to_fahrenheit(self):
        return self.degrees * 9 / 5 + 32

    @classmethod
    def freezing_point(cls):
        return cls(0)

    @staticmethod
    def is_valid(degrees):
        return degrees >= -273.15

t = Temperature(37)
print(t.to_fahrenheit())
print(Temperature.freezing_point().degrees)
print(Temperature.is_valid(-300))
```

**Output:**
```
98.6
0
False
```

---

## 20.10 `__str__` and `__repr__`: Printing Objects

By default, printing an object shows an unhelpful text.

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Point(3, 4)
print("<__main__.Point object at 0x" in str(p))
```

**Output:**
```
True
```

(Printing `p` itself would show something like `<__main__.Point object at 0x7f...>`, with an address that changes.) Define these **special (dunder) methods** to control what you see:

| Method | Used by | Purpose |
|--------|---------|---------|
| `__str__` | `print(obj)`, `str(obj)`, f-strings | Readable text for **users** |
| `__repr__` | `repr(obj)`, the console, lists of objects | Unambiguous text for **developers** (ideally looks like code to rebuild the object) |

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

p = Point(3, 4)
print(p)
print(f"Point is {p}")
print(repr(p))
print([p, Point(0, 0)])
```

**Output:**
```
(3, 4)
Point is (3, 4)
Point(3, 4)
[Point(3, 4), Point(0, 0)]
```

If only `__repr__` is defined, `print(obj)` uses it too. A good habit is to define `__repr__` for every class.

### Other useful special methods (introduction)

```python
class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __len__(self):
        return len(self.songs)

    def __contains__(self, song):
        return song in self.songs

    def __getitem__(self, index):
        return self.songs[index]

    def __eq__(self, other):
        return isinstance(other, Playlist) and self.songs == other.songs

mix = Playlist(["Song A", "Song B", "Song C"])
print(len(mix))
print("Song B" in mix)
print(mix[0])
print(mix == Playlist(["Song A", "Song B", "Song C"]))
for song in mix:
    print("-", song)
```

**Output:**
```
3
True
Song A
True
- Song A
- Song B
- Song C
```

`__len__` powers `len()`, `__contains__` powers `in`, `__getitem__` powers indexing (and makes looping work), and `__eq__` powers `==`. Day 21 shows more.

---

## 20.11 Encapsulation

**Simple definition:** Encapsulation means **keeping an object's data together with the methods that use it, and controlling access to that data** so it cannot be changed carelessly.

**Why we use it:** To **protect** data from invalid changes (for example, a negative balance) and to keep the inside of a class free to change without breaking the code that uses it.

### Access levels in Python (by naming convention)

Python has no strict `private` keyword. It uses **naming conventions**:

| Name | Convention | Meaning |
|------|------------|---------|
| `name` | **Public** | Anyone may use it |
| `_name` | **Protected** (one underscore) | "For internal use. Please do not touch" (a polite agreement, not enforced) |
| `__name` | **Private** (two underscores) | Python **renames** it to `_ClassName__name` (name mangling) so it is hard to reach by accident |

```python
class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self._branch = "Pune"
        self.__balance = balance

    def get_balance(self):
        return self.__balance

acc = Account("Asha", 1000)
print(acc.owner)
print(acc._branch)
print(acc.get_balance())

try:
    print(acc.__balance)
except AttributeError as error:
    print("AttributeError:", error)

print(acc._Account__balance)
print([name for name in vars(acc)])
```

**Output:**
```
Asha
Pune
1000
AttributeError: 'Account' object has no attribute '__balance'
1000
['owner', '_branch', '_Account__balance']
```

Python stored the private variable as `_Account__balance`. It is not truly secret (you **can** reach it), but the double underscore clearly says "keep out", and it prevents accidental clashes in subclasses.

### Getters and setters (the traditional way)

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.__marks = marks

    def get_marks(self):
        return self.__marks

    def set_marks(self, value):
        if not 0 <= value <= 100:
            raise ValueError("Marks must be between 0 and 100")
        self.__marks = value

s = Student("Asha", 80)
s.set_marks(95)
print(s.get_marks())

try:
    s.set_marks(150)
except ValueError as error:
    print("Error:", error)
```

**Output:**
```
95
Error: Marks must be between 0 and 100
```

### `@property`: the Pythonic way

`@property` lets you write validation **but still use simple attribute syntax** (`s.marks`).

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, value):
        if not 0 <= value <= 100:
            raise ValueError("Marks must be between 0 and 100")
        self._marks = value

    @property
    def grade(self):
        return "A" if self._marks >= 80 else "B" if self._marks >= 60 else "C"

s = Student("Asha", 85)
print(s.marks, s.grade)

s.marks = 55
print(s.marks, s.grade)

try:
    s.marks = -5
except ValueError as error:
    print("Error:", error)

try:
    s.grade = "Z"
except AttributeError as error:
    print("AttributeError:", error)

try:
    Student("Ravi", 500)
except ValueError as error:
    print("Error at creation:", error)
```

**Output:**
```
85 A
55 C
Error: Marks must be between 0 and 100
AttributeError: property 'grade' of 'Student' object has no setter
Error at creation: Marks must be between 0 and 100
```

**Explanation:**
- `@property` on `marks` makes `s.marks` **call the method** and return its value.
- `@marks.setter` runs when you **assign** (`s.marks = 55`), so validation always runs, even inside `__init__`.
- `grade` has **no setter**, so it is **read-only** (a computed value).

### A computed property

```python
class Circle:
    def __init__(self, radius):
        self.radius = radius

    @property
    def area(self):
        return round(3.14159 * self.radius ** 2, 2)

    @property
    def diameter(self):
        return self.radius * 2

c = Circle(5)
print(c.area, c.diameter)
c.radius = 10
print(c.area, c.diameter)
```

**Output:**
```
78.54 10
314.16 20
```

Because `area` is computed on demand, it is **always correct** after `radius` changes.

---

## 20.12 Practical Examples

### Example 1: A `Counter` class

```python
class Counter:
    def __init__(self, start=0):
        self.value = start

    def increment(self, step=1):
        self.value += step

    def reset(self):
        self.value = 0

    def __repr__(self):
        return f"Counter({self.value})"

c = Counter()
c.increment()
c.increment(5)
print(c)
c.reset()
print(c)
```

**Output:**
```
Counter(6)
Counter(0)
```

### Example 2: A `Stack` class

```python
class Stack:
    def __init__(self):
        self._items = []

    def push(self, item):
        self._items.append(item)

    def pop(self):
        if self.is_empty():
            raise IndexError("pop from empty stack")
        return self._items.pop()

    def peek(self):
        return self._items[-1] if self._items else None

    def is_empty(self):
        return not self._items

    def __len__(self):
        return len(self._items)

s = Stack()
s.push(10)
s.push(20)
s.push(30)
print(s.pop(), s.peek(), len(s))
print(s.is_empty())
```

**Output:**
```
30 20 2
False
```

### Example 3: An inventory with a class-level count

```python
class Product:
    total_products = 0

    def __init__(self, name, price, stock):
        self.name = name
        self.price = price
        self.stock = stock
        Product.total_products += 1

    def sell(self, quantity):
        if quantity > self.stock:
            return f"Only {self.stock} {self.name}(s) in stock"
        self.stock -= quantity
        return f"Sold {quantity} {self.name}(s). Revenue: {quantity * self.price}"

    def __str__(self):
        return f"{self.name} (Rs. {self.price}, stock {self.stock})"

pen = Product("Pen", 10, 100)
book = Product("Book", 250, 5)

print(pen.sell(30))
print(book.sell(8))
print(book)
print("Products created:", Product.total_products)
```

**Output:**
```
Sold 30 Pen(s). Revenue: 300
Only 5 Book(s) in stock
Book (Rs. 250, stock 5)
Products created: 2
```

### Example 4: A `Student` with several marks

```python
class Student:
    def __init__(self, name):
        self.name = name
        self.marks = {}

    def add_mark(self, subject, mark):
        self.marks[subject] = mark

    def average(self):
        return sum(self.marks.values()) / len(self.marks) if self.marks else 0

    def best_subject(self):
        return max(self.marks, key=self.marks.get) if self.marks else None

    def __str__(self):
        return f"{self.name}: average {self.average():.1f}, best in {self.best_subject()}"

s = Student("Asha")
s.add_mark("Maths", 92)
s.add_mark("Physics", 85)
s.add_mark("English", 78)
print(s)
```

**Output:**
```
Asha: average 85.0, best in Maths
```

### Example 5: A `Temperature` class with a validated property

```python
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("Below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

t = Temperature(25)
print(t.fahrenheit)
t.celsius = 100
print(t.fahrenheit)
try:
    t.celsius = -500
except ValueError as error:
    print("Error:", error)
```

**Output:**
```
77.0
212.0
Error: Below absolute zero
```

---

## 20.13 Common Mistakes (Day 20)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Forgetting `self` as the first parameter | `TypeError: takes 0 positional arguments but 1 was given` | `def method(self):` |
| Writing `name = name` instead of `self.name = name` | The attribute is never stored | `self.name = name` |
| Forgetting `self.` when using an attribute | `NameError` | `self.balance`, not `balance` |
| Calling a method on the class without an object | `TypeError` | Create an object first |
| Misspelling `__init__` (`__int__`, `_init_`) | Constructor never runs | Two underscores each side |
| Returning a value from `__init__` | `TypeError` | Do not return anything |
| A mutable class variable (`items = []`) | Shared by all objects | Create it in `__init__` |
| Assigning through an object to change a class variable | Creates a hiding instance variable | `ClassName.variable = value` |
| Forgetting parentheses: `obj.method` | Prints the method, does nothing | `obj.method()` |
| Using `@property` but calling it like a method: `obj.area()` | `TypeError: 'float' object is not callable` | `obj.area` |
| Setting a property with no setter | `AttributeError` | Add a `@x.setter` |
| Believing `__private` is truly secret | It can be reached by `_Class__name` | It is a convention |
| No `__repr__`/`__str__` | Prints `<... object at 0x...>` | Define `__repr__` |

## 20.14 Day 20 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is OOP? | A style of programming that organises code into objects that combine data and behaviour. |
| 2 | Class vs object? | A class is a blueprint; an object is an instance created from it. |
| 3 | What is `self`? | The reference to the current object, passed automatically as the first argument of instance methods. |
| 4 | What is `__init__`? | The constructor: called automatically to initialise a new object. |
| 5 | Instance variable vs class variable? | Instance variables belong to one object; class variables are shared by all objects of the class. |
| 6 | Instance, class, and static methods? | Instance methods use `self`; class methods use `cls` and `@classmethod`; static methods use neither and `@staticmethod`. |
| 7 | What is encapsulation? | Bundling data and methods and restricting direct access to the data. |
| 8 | How do you make an attribute "private" in Python? | Prefix with `__` (name mangling) or `_` by convention; Python has no true private. |
| 9 | What is `@property`? | A decorator that lets a method be accessed like an attribute, enabling validation and computed values. |
| 10 | `__str__` vs `__repr__`? | `__str__` is the readable, user-friendly text; `__repr__` is the unambiguous developer text. |
| 11 | What is a dunder (magic) method? | A method with double underscores on both sides that Python calls for special behaviour (`__init__`, `__len__`, `__eq__`). |
| 12 | Can a class have multiple constructors? | Not several `__init__`s, but you can use default arguments and `@classmethod` alternative constructors. |
| 13 | What is name mangling? | Python renames `__x` inside class `C` to `_C__x`. |
| 14 | When would you use a static method? | For a helper related to the class that needs neither the object nor the class. |

## 20.15 Day 20 Practice Questions

1. What does the first parameter `self` refer to?
2. What is the output? `class A: x = 1` then `a = A(); a.x = 2; print(A.x)`
3. How many `__init__` methods can one class effectively have?
4. What does `@classmethod` receive as its first argument?
5. What does `print(obj)` call?
6. Why would you use `@property` instead of a plain attribute?
7. What is wrong with `class A: items = []` when each object should have its own list?
8. How is `__balance` stored inside an object of class `Account`?

### Answers (Day 20 Practice Questions)

1. The object on which the method is being called.
2. `1`. The assignment `a.x = 2` creates an **instance** variable. The class variable `A.x` stays `1`.
3. One. (A second definition replaces the first. Use default arguments or class methods instead.)
4. The class itself (`cls`).
5. `obj.__str__()` (or `__repr__` if `__str__` is missing).
6. To run validation or computation when the value is read or set, while keeping the simple `obj.value` syntax.
7. The list is a **class variable**, shared by all objects. Create it in `__init__` with `self.items = []`.
8. As `_Account__balance` (name mangling).

## 20.16 Day 20 Coding Exercises

### Exercise 1: A `Book` class

```python
class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages
        self.current_page = 0

    def read(self, pages):
        self.current_page = min(self.current_page + pages, self.pages)

    def progress(self):
        return round(self.current_page / self.pages * 100)

    def __str__(self):
        return f"'{self.title}' by {self.author} ({self.progress()}% read)"

book = Book("Python Basics", "A. Kumar", 200)
book.read(50)
print(book)
book.read(500)
print(book)
```

**Output:**
```
'Python Basics' by A. Kumar (25% read)
'Python Basics' by A. Kumar (100% read)
```

### Exercise 2: A `Rectangle` with `is_square` and a class method

```python
class Rectangle:
    def __init__(self, length, width):
        self.length = length
        self.width = width

    @classmethod
    def square(cls, side):
        return cls(side, side)

    def area(self):
        return self.length * self.width

    def is_square(self):
        return self.length == self.width

r = Rectangle(4, 6)
s = Rectangle.square(5)
print(r.area(), r.is_square())
print(s.area(), s.is_square())
```

**Output:**
```
24 False
25 True
```

### Exercise 3: A `Person` that counts how many people exist

```python
class Person:
    population = 0

    def __init__(self, name):
        self.name = name
        Person.population += 1

    @staticmethod
    def is_adult(age):
        return age >= 18

    @classmethod
    def how_many(cls):
        return cls.population

Person("Asha")
Person("Ravi")
Person("Meera")
print(Person.how_many())
print(Person.is_adult(17), Person.is_adult(30))
```

**Output:**
```
3
False True
```

### Exercise 4: A `BankAccount` with validation and a transaction list

```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance
        self.history = []

    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self._balance += amount
        self.history.append(("deposit", amount))

    def withdraw(self, amount):
        if amount > self._balance:
            raise ValueError("Insufficient funds")
        self._balance -= amount
        self.history.append(("withdraw", amount))

acc = BankAccount("Asha", 500)
acc.deposit(250)
acc.withdraw(100)
print(acc.balance)
print(acc.history)

for action in (lambda: acc.withdraw(5000), lambda: acc.deposit(-5)):
    try:
        action()
    except ValueError as error:
        print("Error:", error)
```

**Output:**
```
650
[('deposit', 250), ('withdraw', 100)]
Error: Insufficient funds
Error: Deposit must be positive
```

### Exercise 5: A `Queue` class built on a list

```python
class Queue:
    def __init__(self):
        self._items = []

    def enqueue(self, item):
        self._items.append(item)

    def dequeue(self):
        return self._items.pop(0) if self._items else None

    def __len__(self):
        return len(self._items)

    def __repr__(self):
        return f"Queue({self._items})"

q = Queue()
for name in ("Asha", "Ravi", "Meera"):
    q.enqueue(name)
print(q, len(q))
print(q.dequeue())
print(q)
```

**Output:**
```
Queue(['Asha', 'Ravi', 'Meera']) 3
Asha
Queue(['Ravi', 'Meera'])
```

### Exercise 6 (Bonus): Compare objects with `__eq__` and sort them with `__lt__`

```python
class Version:
    def __init__(self, major, minor):
        self.major = major
        self.minor = minor

    def __eq__(self, other):
        return (self.major, self.minor) == (other.major, other.minor)

    def __lt__(self, other):
        return (self.major, self.minor) < (other.major, other.minor)

    def __repr__(self):
        return f"v{self.major}.{self.minor}"

versions = [Version(2, 1), Version(1, 9), Version(2, 0)]
print(sorted(versions))
print(Version(1, 0) == Version(1, 0), Version(1, 0) < Version(1, 1))
print(max(versions))
```

**Output:**
```
[v1.9, v2.0, v2.1]
True True
v2.1
```

## 20.17 Day 20 Revision Summary

- **Class** = blueprint; **object** = instance. Create with `ClassName(args)`.
- `__init__(self, ...)` initialises an object; `self` is the object; attributes are created with `self.x = ...`.
- **Instance variables** belong to one object; **class variables** are shared (do not share mutable ones by accident).
- Methods: **instance** (`self`), **class** (`@classmethod`, `cls`, alternative constructors), **static** (`@staticmethod`, no `self`/`cls`).
- `__str__` (readable) and `__repr__` (developer) control how objects print. Special methods such as `__len__` and `__eq__` customise built-in behaviour.
- **Encapsulation:** `_protected` and `__private` naming; use `@property` with setters for validation and computed values.

## 20.18 Day 20 Daily Quiz

1. The special constructor method is ______. (`__init__`)
2. A variable shared by all objects is a ______ variable. (class)
3. Which decorator turns a method into a read-only attribute? (`@property`)
4. `__str__` is used by ______. (`print()` and `str()`)
5. What does `cls` stand for? (the class)

## 20.19 Day 20 Checkpoint Test

1. Write a class `Circle` with `radius`, an `area()` method, and a `__str__`.
2. Explain why `self.name = name` is needed in `__init__`.
3. Give one situation each for an instance method, a class method, and a static method.

## 20.20 Expected Learning Outcome

You can design simple classes with attributes and methods, create objects, share data safely at class level, protect data with encapsulation and properties, and control how objects print and compare.

---


# DAY 21: OOP ADVANCED AND BANK MANAGEMENT SYSTEM

## 21.1 Learning Objectives

By the end of today you will be able to:

- Use **inheritance** (single, multilevel, hierarchical, multiple) and `super()`.
- Use **method overriding** and **polymorphism**.
- Build **abstract classes** with `abc.ABC` and `@abstractmethod`.
- Use **composition** ("has-a") and choose between inheritance and composition.
- Understand the **Method Resolution Order (MRO)** and the **diamond problem**.
- Check types with `isinstance()` and `issubclass()`, and understand **duck typing**.
- Customise operators with **dunder methods** such as `__add__` and `__eq__`.
- Build a **Bank Management System** that uses classes, custom exceptions, transaction history and **JSON storage**.

---

## 21.2 Inheritance

**Inheritance** lets a new class (the **child**, **subclass** or **derived class**) reuse the attributes and methods of an existing class (the **parent**, **base class** or **superclass**). The child gets everything the parent has, and can add or change things.

Why use it? It avoids copying code. Common behaviour lives in one parent class; specialised behaviour lives in the children.

Syntax: put the parent's name in brackets after the child's name.

```python
class Parent:
    pass

class Child(Parent):   # Child inherits from Parent
    pass
```

### Single inheritance and `super()`

`super()` gives access to the parent class. It is most often used to call the parent's `__init__` so the parent sets up its part of the object.

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return f"{self.name} makes a sound."


class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)      # let Animal set up "name"
        self.breed = breed

    def speak(self):               # method overriding (see 21.3)
        return f"{self.name} the {self.breed} says Woof!"


d = Dog("Tommy", "Labrador")
print(d.speak())
print(d.name)
print(isinstance(d, Animal))
```

**Output:**
```
Tommy the Labrador says Woof!
Tommy
True
```

**Step by step:**
1. `Dog("Tommy", "Labrador")` runs `Dog.__init__`.
2. `super().__init__(name)` runs `Animal.__init__`, which sets `self.name`.
3. `Dog` then sets `self.breed`. The object now has both attributes.
4. `isinstance(d, Animal)` is `True` because a `Dog` **is an** `Animal`.

### Multilevel inheritance

A chain: `Grandparent → Parent → Child`. The child inherits from the parent, which inherits from the grandparent.

```python
class LivingThing:
    def breathe(self):
        return "breathing"


class Mammal(LivingThing):
    def feed_young(self):
        return "feeds milk to young"


class Human(Mammal):
    def think(self):
        return "thinking"


h = Human()
print(h.breathe())      # from LivingThing
print(h.feed_young())   # from Mammal
print(h.think())        # from Human
```

**Output:**
```
breathing
feeds milk to young
thinking
```

### Hierarchical inheritance

Several children share the same parent.

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def describe(self):
        return f"{self.name} earns {self.salary}"


class Developer(Employee):
    def role(self):
        return "writes code"


class Tester(Employee):
    def role(self):
        return "checks code"


for worker in [Developer("Asha", 90000), Tester("Ravi", 70000)]:
    print(worker.describe(), "and", worker.role())
```

**Output:**
```
Asha earns 90000 and writes code
Ravi earns 70000 and checks code
```

### Multiple inheritance

A class can have more than one parent: `class C(A, B)`.

```python
class Swimmer:
    def move(self):
        return "swimming"


class Flyer:
    def travel(self):
        return "flying"


class Duck(Swimmer, Flyer):
    pass


duck = Duck()
print(duck.move())
print(duck.travel())
```

**Output:**
```
swimming
flying
```

> **Warning:** multiple inheritance can cause confusion when two parents define the same method. Python solves this with the MRO (see 21.6).

---

## 21.3 Method Overriding and Polymorphism

**Method overriding:** a child class defines a method with the **same name** as a parent method. When you call it on a child object, the child's version runs.

**Polymorphism** (Greek: "many forms"): the same method call behaves differently depending on the object. The calling code does not need to know the exact class.

```python
class Shape:
    def area(self):
        raise NotImplementedError("Subclasses must define area()")


class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2


class Triangle(Shape):
    def __init__(self, base, height):
        self.base = base
        self.height = height

    def area(self):
        return 0.5 * self.base * self.height


shapes = [Square(4), Triangle(10, 3)]
for s in shapes:                      # one loop, many shapes
    print(type(s).__name__, "area =", s.area())
```

**Output:**
```
Square area = 16
Triangle area = 15.0
```

### Duck typing

Python does not check the class. If an object has the method, it can be used: "If it walks like a duck and quacks like a duck, it is a duck."

```python
class Duck:
    def speak(self):
        return "Quack"


class Robot:
    def speak(self):
        return "Beep"


for thing in [Duck(), Robot()]:       # Robot is not related to Duck
    print(thing.speak())
```

**Output:**
```
Quack
Beep
```

---

## 21.4 Abstraction and Abstract Classes

**Abstraction** means showing the important parts and hiding the detail. An **abstract class** is a base class that you **cannot create objects from**. It describes what subclasses must provide.

Python provides this with the `abc` module:
- `ABC`: the base class to inherit from.
- `@abstractmethod`: marks a method that every subclass **must** override.

```python
from abc import ABC, abstractmethod


class Payment(ABC):
    @abstractmethod
    def pay(self, amount):
        """Every payment type must implement pay()."""


class CardPayment(Payment):
    def pay(self, amount):
        return f"Paid {amount} by card"


class BrokenPayment(Payment):
    pass                               # forgot to implement pay()


print(CardPayment().pay(500))

try:
    BrokenPayment()
except TypeError as error:
    print("Error:", error)
```

**Output:**
```
Paid 500 by card
Error: Can't instantiate abstract class BrokenPayment without an implementation for abstract method 'pay'
```

> **Note:** the error is raised when you **create** the object, not when you define the class. This catches the mistake early.

---

## 21.5 Composition: "has-a" instead of "is-a"

**Inheritance** models **is-a**: a `Dog` is an `Animal`.
**Composition** models **has-a**: a `Car` **has an** `Engine`. The class stores objects of other classes as attributes.

```python
class Engine:
    def start(self):
        return "Engine started"


class Car:
    def __init__(self):
        self.engine = Engine()          # Car HAS an Engine

    def drive(self):
        return f"{self.engine.start()}, the car is moving"


print(Car().drive())
```

**Output:**
```
Engine started, the car is moving
```

### Inheritance vs composition

| Question | Use inheritance | Use composition |
|----------|-----------------|-----------------|
| Relationship | "is a" (Dog is an Animal) | "has a" (Car has an Engine) |
| Reuse | Child gets all parent behaviour | Only the parts you choose are reused |
| Flexibility | Fixed at class definition time | Parts can be replaced at run time |
| Risk | Deep chains are hard to change | Needs a little more wiring code |
| Typical advice | Use for clear "is-a" cases | Prefer it when unsure ("favour composition over inheritance") |

---

## 21.6 Method Resolution Order (MRO) and the Diamond Problem

The **diamond problem** happens when a class inherits from two classes that both inherit from the same base:

```
      A
     / \
    B   C
     \ /
      D
```

If `B` and `C` both define `who()`, which one should `D` use? Python answers with the **MRO**: a fixed search order. You can see it with `ClassName.__mro__` or `ClassName.mro()`.

```python
class A:
    def who(self):
        return "A"


class B(A):
    def who(self):
        return "B"


class C(A):
    def who(self):
        return "C"


class D(B, C):
    pass


d = D()
print(d.who())
print([cls.__name__ for cls in D.__mro__])
```

**Output:**
```
B
['D', 'B', 'C', 'A', 'object']
```

**Explanation:** Python looks in `D`, then `B`, then `C`, then `A`, then `object`. It stops at the first class that has `who()`, which is `B`. Each class appears only once in the order.

---

## 21.7 `isinstance()`, `issubclass()` and Type Checks

```python
class Animal: pass
class Dog(Animal): pass

rex = Dog()
print(isinstance(rex, Dog))        # True: rex is a Dog
print(isinstance(rex, Animal))     # True: a Dog is also an Animal
print(isinstance(5, Animal))       # False: 5 is not an Animal
print(issubclass(Dog, Animal))     # True: Dog is a subclass of Animal
print(issubclass(Animal, Dog))     # False
```

**Output:**
```
True
True
False
True
False
```

> **Tip:** prefer `isinstance` to `type(x) == Dog`. `isinstance` also accepts subclasses, which is what you usually want.

---

## 21.8 Operator Overloading (Dunder Methods)

You can make your own objects work with operators such as `+`, `==` and `<`. You do this by writing the special methods (dunder methods) from Day 20.

| Operator | Method | Example |
|----------|--------|---------|
| `+` | `__add__` | `a + b` |
| `-` | `__sub__` | `a - b` |
| `*` | `__mul__` | `a * 3` |
| `==` | `__eq__` | `a == b` |
| `<` | `__lt__` | `a < b` (also makes `sorted()` work) |
| `len()` | `__len__` | `len(a)` |

```python
class Money:
    def __init__(self, amount):
        self.amount = amount

    def __add__(self, other):
        return Money(self.amount + other.amount)

    def __eq__(self, other):
        return self.amount == other.amount

    def __lt__(self, other):
        return self.amount < other.amount

    def __repr__(self):
        return f"Money({self.amount})"


a = Money(100)
b = Money(250)
print(a + b)
print(a == Money(100))
print(a < b)
print(sorted([b, a]))
```

**Output:**
```
Money(350)
True
True
[Money(100), Money(250)]
```

---

## 21.9 Bonus: `@dataclass` (Short Introduction)

Writing `__init__`, `__repr__` and `__eq__` by hand is repetitive for simple data holders. The `dataclasses` module writes them for you.

```python
from dataclasses import dataclass


@dataclass
class Point:
    x: int
    y: int


p = Point(3, 4)
print(p)
print(p == Point(3, 4))
print(p.x + p.y)
```

**Output:**
```
Point(x=3, y=4)
True
7
```

---

## 21.10 Project: Bank Management System

### Problem statement

Build a console bank program that:

1. **Creates** savings and current accounts (with an optional opening deposit).
2. **Deposits** and **withdraws** money. Savings accounts cannot go below zero. Current accounts may use an overdraft of up to 5000.
3. **Transfers** money between two accounts.
4. Shows the **balance**, the **transaction history** and a list of **all accounts**.
5. Applies **monthly interest** to savings accounts.
6. **Saves all data to a JSON file** after every change, so the data is still there next time.

Rules:
- Amounts must be numbers greater than zero.
- A failed transaction must not change any balance.
- The program must not crash on bad input.

### Concepts used

| Concept | Where it is used |
|---------|------------------|
| Abstract base class (`ABC`, `@abstractmethod`) | `Account` |
| Inheritance and `super()` style reuse | `SavingsAccount`, `CurrentAccount` inherit from `Account` |
| Polymorphism | `withdraw()` calls `available_for_withdrawal()`, which each subclass answers differently; `apply_interest_all()` loops over all accounts |
| Composition | `Bank` holds a dictionary of `Account` objects; each `Account` holds a list of `Transaction` objects |
| Custom exceptions (Day 16) | `BankError`, `InsufficientFundsError`, `AccountNotFoundError` |
| Exception handling (Day 16) | `try/except (BankError, ValueError)` in `main()` |
| Class variables (Day 20) | `YEARLY_RATE`, `OVERDRAFT_LIMIT` |
| Properties (Day 20) | `account_type` |
| JSON file storage (Day 18) | `save()` and `load()` |
| `datetime` (Day 19) | timestamp on each transaction |
| Dictionaries and f-strings | `accounts` dictionary; formatted tables |

### Program structure

```
Transaction          one record: kind, amount, balance after, timestamp
Account (ABC)        balance, history; deposit(), withdraw()
  ├── SavingsAccount   4 % yearly interest (paid monthly), no overdraft
  └── CurrentAccount   5000 overdraft, no interest
Bank                 dictionary of accounts; create, deposit, withdraw,
                     transfer, interest; load() and save() to bank_data.json
main()               menu loop: calls the right console function
```

### Complete source code

Save as `bank.py`. There is no extra library to install: it uses `json`, `abc` and `datetime`, which come with Python.

```python
import json
from abc import ABC, abstractmethod
from datetime import datetime

DATA_FILE = "bank_data.json"


# ---------- Custom exceptions ----------
class BankError(Exception):
    """Base class for all bank errors."""


class InsufficientFundsError(BankError):
    """Raised when a withdrawal is larger than the available money."""


class AccountNotFoundError(BankError):
    """Raised when an account number does not exist."""


# ---------- Transaction record ----------
class Transaction:
    def __init__(self, kind, amount, balance_after, timestamp=None):
        self.kind = kind
        self.amount = amount
        self.balance_after = balance_after
        self.timestamp = timestamp or datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    def to_dict(self):
        return {
            "kind": self.kind,
            "amount": self.amount,
            "balance_after": self.balance_after,
            "timestamp": self.timestamp,
        }

    @classmethod
    def from_dict(cls, data):
        return cls(data["kind"], data["amount"], data["balance_after"], data["timestamp"])

    def __str__(self):
        return (f"{self.timestamp} | {self.kind:<9} | {self.amount:>10.2f} "
                f"| balance {self.balance_after:>10.2f}")


# ---------- Abstract base class and subclasses ----------
class Account(ABC):
    def __init__(self, number, owner, balance=0.0, history=None):
        self.number = number
        self.owner = owner
        self.balance = balance
        self.history = history if history is not None else []

    @property
    @abstractmethod
    def account_type(self):
        """Each subclass must say what kind of account it is."""

    @abstractmethod
    def available_for_withdrawal(self):
        """How much money may be withdrawn right now."""

    @abstractmethod
    def apply_interest(self):
        """Add interest (if any) and return the amount added."""

    def _record(self, kind, amount):
        self.history.append(Transaction(kind, amount, self.balance))

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Deposit amount must be positive.")
        self.balance += amount
        self._record("Deposit", amount)

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("Withdrawal amount must be positive.")
        limit = self.available_for_withdrawal()
        if amount > limit:
            raise InsufficientFundsError(
                f"Cannot withdraw {amount:.2f}. Available: {limit:.2f}")
        self.balance -= amount
        self._record("Withdraw", amount)

    def to_dict(self):
        return {
            "number": self.number,
            "owner": self.owner,
            "type": self.account_type,
            "balance": self.balance,
            "history": [t.to_dict() for t in self.history],
        }


class SavingsAccount(Account):
    YEARLY_RATE = 0.04  # 4 % per year, paid monthly in this demo

    @property
    def account_type(self):
        return "Savings"

    def available_for_withdrawal(self):
        return self.balance

    def apply_interest(self):
        interest = round(self.balance * self.YEARLY_RATE / 12, 2)
        self.balance += interest
        self._record("Interest", interest)
        return interest


class CurrentAccount(Account):
    OVERDRAFT_LIMIT = 5000.0

    @property
    def account_type(self):
        return "Current"

    def available_for_withdrawal(self):
        return self.balance + self.OVERDRAFT_LIMIT

    def apply_interest(self):
        return 0.0  # current accounts earn no interest


ACCOUNT_CLASSES = {"Savings": SavingsAccount, "Current": CurrentAccount}


# ---------- The bank: owns the accounts and saves them ----------
class Bank:
    def __init__(self, data_file=DATA_FILE):
        self.data_file = data_file
        self.accounts = {}          # "ACC1001" -> Account object
        self.next_number = 1001
        self.load()

    def load(self):
        try:
            with open(self.data_file, encoding="utf-8") as f:
                data = json.load(f)
        except FileNotFoundError:
            return                  # first run: nothing saved yet
        self.next_number = data["next_number"]
        for item in data["accounts"]:
            cls = ACCOUNT_CLASSES[item["type"]]
            history = [Transaction.from_dict(t) for t in item["history"]]
            account = cls(item["number"], item["owner"], item["balance"], history)
            self.accounts[account.number] = account

    def save(self):
        data = {
            "next_number": self.next_number,
            "accounts": [a.to_dict() for a in self.accounts.values()],
        }
        with open(self.data_file, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)

    def get(self, number):
        if number not in self.accounts:
            raise AccountNotFoundError(f"No account with number {number}.")
        return self.accounts[number]

    def create_account(self, kind, owner, opening=0.0):
        cls = ACCOUNT_CLASSES[kind]
        number = f"ACC{self.next_number}"
        self.next_number += 1
        account = cls(number, owner)
        self.accounts[number] = account
        if opening > 0:
            account.deposit(opening)
        self.save()
        return account

    def deposit(self, number, amount):
        self.get(number).deposit(amount)
        self.save()

    def withdraw(self, number, amount):
        self.get(number).withdraw(amount)
        self.save()

    def transfer(self, from_no, to_no, amount):
        source = self.get(from_no)
        target = self.get(to_no)
        source.withdraw(amount)      # if this fails, nothing is changed
        target.deposit(amount)
        self.save()

    def apply_interest_all(self):
        total = 0.0
        for account in self.accounts.values():
            total += account.apply_interest()
        self.save()
        return round(total, 2)


# ---------- Console helpers ----------
def read_amount(prompt, allow_zero=False):
    while True:
        text = input(prompt).strip()
        try:
            value = float(text)
        except ValueError:
            print("Please enter a number, for example 250 or 99.50.")
            continue
        if value < 0 or (value == 0 and not allow_zero):
            print("Amount must be greater than zero.")
            continue
        return round(value, 2)


def print_menu():
    print("\n=== Simple Bank ===")
    print("1. Create account")
    print("2. Deposit")
    print("3. Withdraw")
    print("4. Transfer")
    print("5. Check balance")
    print("6. Transaction history")
    print("7. List all accounts")
    print("8. Apply monthly interest")
    print("9. Exit")


def create_account_flow(bank):
    owner = input("Account holder name: ").strip().title()
    if not owner:
        print("Name cannot be empty.")
        return
    print("Account type: 1. Savings   2. Current")
    kind = {"1": "Savings", "2": "Current"}.get(input("Choose 1 or 2: ").strip())
    if kind is None:
        print("Invalid account type.")
        return
    opening = read_amount("Opening deposit (0 to skip): ", allow_zero=True)
    account = bank.create_account(kind, owner, opening)
    print(f"{kind} account {account.number} created for {owner}. "
          f"Balance: {account.balance:.2f}")


def deposit_flow(bank):
    number = input("Account number: ").strip().upper()
    amount = read_amount("Amount to deposit: ")
    bank.deposit(number, amount)
    print(f"Deposited {amount:.2f}. New balance: {bank.get(number).balance:.2f}")


def withdraw_flow(bank):
    number = input("Account number: ").strip().upper()
    amount = read_amount("Amount to withdraw: ")
    bank.withdraw(number, amount)
    print(f"Withdrew {amount:.2f}. New balance: {bank.get(number).balance:.2f}")


def transfer_flow(bank):
    from_no = input("From account: ").strip().upper()
    to_no = input("To account: ").strip().upper()
    amount = read_amount("Amount to transfer: ")
    bank.transfer(from_no, to_no, amount)
    print(f"Transferred {amount:.2f} from {from_no} to {to_no}.")


def balance_flow(bank):
    account = bank.get(input("Account number: ").strip().upper())
    print(f"{account.owner} ({account.account_type}) balance: {account.balance:.2f}")


def history_flow(bank):
    account = bank.get(input("Account number: ").strip().upper())
    if not account.history:
        print("No transactions yet.")
        return
    print(f"Transactions for {account.number} ({account.owner}):")
    for t in account.history:
        print("  " + str(t))


def list_flow(bank):
    if not bank.accounts:
        print("No accounts yet.")
        return
    print(f"{'Number':<10}{'Owner':<18}{'Type':<10}{'Balance':>12}")
    print("-" * 50)
    for a in bank.accounts.values():
        print(f"{a.number:<10}{a.owner:<18}{a.account_type:<10}{a.balance:>12.2f}")


def interest_flow(bank):
    total = bank.apply_interest_all()
    print(f"Interest added to savings accounts: {total:.2f}")


def main():
    bank = Bank()
    while True:
        print_menu()
        choice = input("Choose an option: ").strip()
        try:
            if choice == "1":
                create_account_flow(bank)
            elif choice == "2":
                deposit_flow(bank)
            elif choice == "3":
                withdraw_flow(bank)
            elif choice == "4":
                transfer_flow(bank)
            elif choice == "5":
                balance_flow(bank)
            elif choice == "6":
                history_flow(bank)
            elif choice == "7":
                list_flow(bank)
            elif choice == "8":
                interest_flow(bank)
            elif choice == "9":
                print("Goodbye! Your data is saved in", bank.data_file)
                break
            else:
                print("Invalid option. Choose 1 to 9.")
        except (BankError, ValueError) as error:
            print(f"Error: {error}")


if __name__ == "__main__":
    main()
```

### Sample run 1: creating accounts and making transactions

The program starts with no data file. The menu lines are removed from the transcript below to save space; each `Choose an option:` line starts a new menu. The text in the transcript is what appears on screen; lines the user typed are shown after each prompt.

```text
Choose an option: 1
Account holder name: asha verma
Account type: 1. Savings   2. Current
Choose 1 or 2: 1
Opening deposit (0 to skip): 500
Savings account ACC1001 created for Asha Verma. Balance: 500.00
Choose an option: 2
Account number: ACC1001
Amount to deposit: 300
Deposited 300.00. New balance: 800.00
Choose an option: 3
Account number: ACC1001
Amount to withdraw: 999999
Error: Cannot withdraw 999999.00. Available: 800.00
Choose an option: 4
From account: ACC1001
To account: ACC9999
Amount to transfer: 50
Error: No account with number ACC9999.
Choose an option: 1
Account holder name: ravi kumar
Account type: 1. Savings   2. Current
Choose 1 or 2: 2
Opening deposit (0 to skip): 0
Current account ACC1002 created for Ravi Kumar. Balance: 0.00
Choose an option: 4
From account: ACC1001
To account: ACC1002
Amount to transfer: 200
Transferred 200.00 from ACC1001 to ACC1002.
Choose an option: 6
Account number: ACC1001
Transactions for ACC1001 (Asha Verma):
  2026-12-15 11:00:07 | Deposit   |     500.00 | balance     500.00
  2026-12-15 11:00:07 | Deposit   |     300.00 | balance     800.00
  2026-12-15 11:00:07 | Withdraw  |     200.00 | balance     600.00
Choose an option: 2
Account number: ACC1002
Amount to deposit: abc
Please enter a number, for example 250 or 99.50.
Amount to deposit: -5
Amount must be greater than zero.
Amount to deposit: 0
Amount must be greater than zero.
Amount to deposit: 100
Deposited 100.00. New balance: 300.00
Choose an option: 3
Account number: ACC1002
Amount to withdraw: 500
Withdrew 500.00. New balance: -200.00
Choose an option: 3
Account number: ACC1002
Amount to withdraw: 6000
Error: Cannot withdraw 6000.00. Available: 4800.00
Choose an option: 8
Interest added to savings accounts: 2.00
Choose an option: 7
Number    Owner             Type           Balance
--------------------------------------------------
ACC1001   Asha Verma        Savings         602.00
ACC1002   Ravi Kumar        Current        -200.00
Choose an option: 5
Account number: ACC1002
Ravi Kumar (Current) balance: -200.00
Choose an option: 9
Goodbye! Your data is saved in bank_data.json
```

**What happened:**
- Transfer to `ACC9999` failed, and `ACC1001` kept its 800.00. The program checks **both** accounts before it moves any money.
- `abc` and `-5` were rejected by `read_amount()`, and the program asked again.
- `ACC1002` is a current account, so it went to **-500.00** after the withdrawal. The overdraft allowed it, and the available limit was 5000 + 300 = 5300 before the withdrawal and 4800 after it.
- Monthly interest on 600.00 is 600 × 0.04 ÷ 12 = 2.00, so `ACC1001` became 602.00.

> **Note:** your timestamps and the final balances will match this run only if you type the same inputs. The dates and times are the moment you run it.

### Sample run 2: the data is still there

The program is started again. It loads `bank_data.json` and shows the same accounts.

```text
Choose an option: 7
Number    Owner             Type           Balance
--------------------------------------------------
ACC1001   Asha Verma        Savings         602.00
ACC1002   Ravi Kumar        Current        -200.00
Choose an option: 6
Account number: ACC1002
Transactions for ACC1002 (Ravi Kumar):
  2026-12-15 11:00:07 | Deposit   |     200.00 | balance     200.00
  2026-12-15 11:00:07 | Deposit   |     100.00 | balance     300.00
  2026-12-15 11:00:07 | Withdraw  |     500.00 | balance    -200.00
Choose an option: 1
Account holder name: meera rao
Account type: 1. Savings   2. Current
Choose 1 or 2: 1
Opening deposit (0 to skip): 50
Savings account ACC1003 created for Meera Rao. Balance: 50.00
Choose an option: 9
Goodbye! Your data is saved in bank_data.json
```

### The saved file: `bank_data.json` (excerpt)

Each save writes the whole bank as readable JSON. Here is the first account from the same run:

```json
{
  "number": "ACC1001",
  "owner": "Asha Verma",
  "type": "Savings",
  "balance": 602.0,
  "history": [
    {
      "kind": "Deposit",
      "amount": 500.0,
      "balance_after": 500.0,
      "timestamp": "2026-12-15 11:00:07"
    },
    {
      "kind": "Deposit",
      "amount": 300.0,
      "balance_after": 800.0,
      "timestamp": "2026-12-15 11:00:07"
    },
    {
      "kind": "Withdraw",
      "amount": 200.0,
      "balance_after": 600.0,
      "timestamp": "2026-12-15 11:00:07"
    },
    {
      "kind": "Interest",
      "amount": 2.0,
      "balance_after": 602.0,
      "timestamp": "2026-12-15 11:00:07"
    }
  ]
}
```

### Step-by-step explanation

| Part of code | What it does |
|--------------|--------------|
| `class BankError(Exception)` | A base exception. Catching it catches every bank error at once. |
| `Transaction.to_dict()` / `from_dict()` | Converts one transaction to a dictionary and back, so it can be saved as JSON. `from_dict` is a `@classmethod` (Day 20). |
| `Account` is an ABC | `Account(...)` on its own raises `TypeError`, because `account_type`, `available_for_withdrawal` and `apply_interest` are abstract. |
| `@property` + `@abstractmethod` | Each subclass must provide `account_type` as a property. |
| `Account.withdraw()` | Calls `self.available_for_withdrawal()`. The **same** line gives different answers for a savings account (balance) and a current account (balance + 5000). This is polymorphism. |
| `SavingsAccount.apply_interest()` | Uses the class variable `YEARLY_RATE` and `round(..., 2)` for money. |
| `CurrentAccount.apply_interest()` | Returns `0.0`. The abstract method must exist, but the current account chooses to earn nothing. |
| `Bank.accounts` | A dictionary: `"ACC1001"` → account object. Looking up by number is fast. |
| `Bank.load()` | Reads the JSON file. `ACCOUNT_CLASSES[item["type"]]` picks `SavingsAccount` or `CurrentAccount` from the saved text. If the file does not exist yet, `FileNotFoundError` is caught and the bank starts empty. |
| `Bank.transfer()` | Gets **both** accounts first, then withdraws, then deposits. If the withdrawal fails, nothing has changed yet. |
| `Bank.save()` | Called after every change, so no data is lost if the program stops. |
| `read_amount()` | Loops until the user types a positive number. |
| `main()` | The menu loop. `except (BankError, ValueError)` prints the message and returns to the menu instead of crashing. |
| `if __name__ == "__main__":` | Starts the program only when `bank.py` is run directly. |

### Testing the project

| Test | Input | Expected result |
|------|-------|-----------------|
| Text instead of an amount | `abc` | "Please enter a number, for example 250 or 99.50." |
| Negative amount | `-5` | "Amount must be greater than zero." |
| Zero deposit | `0` | "Amount must be greater than zero." |
| Withdraw too much from savings | 999999 | "Cannot withdraw 999999.00. Available: 800.00" |
| Transfer to a missing account | `ACC9999` | "No account with number ACC9999." and the sender's balance is unchanged |
| Overdraft allowed | Withdraw 500 from a current account with 300 | Balance becomes -200.00 |
| Overdraft limit | Withdraw 6000 from a current account at -200 | "Cannot withdraw 6000.00. Available: 4800.00" |
| Interest only on savings | Option 8 | Only the savings balance grows |
| Data survives restart | Run again, option 7 | Same balances as before |
| Unknown menu option | `42` | "Invalid option. Choose 1 to 9." |

### Common mistakes in this project

| Mistake | Effect | Fix |
|---------|--------|-----|
| Changing the balance before checking the limit | A failed withdrawal still changes the money | Check first, then change (as `withdraw()` does) |
| Withdrawing from the sender before checking the receiver | Money disappears when the receiver is missing | Look up both accounts first (as `transfer()` does) |
| Forgetting `save()` after a change | Data is lost when the program closes | Call `save()` in every method that changes data |
| Saving `Transaction` objects directly to JSON | `TypeError: Object of type Transaction is not JSON serializable` | Convert with `to_dict()` first |
| Using `float` for real money in large systems | Small rounding errors build up | Use `decimal.Decimal` in production code (used here for simplicity) |
| Creating `Account(...)` directly | `TypeError`: the class is abstract | Create `SavingsAccount` or `CurrentAccount` |
| Comparing account types with `==` strings everywhere | Hard to extend | Use polymorphism: give each class its own method |

### Possible improvements (later in the course)

1. Store accounts in an **SQLite** database instead of a JSON file (Day 24).
2. Add a **PIN** and hide the balance behind a login (Day 26 testing).
3. Write **unit tests** for `withdraw()` and `transfer()` with `unittest` (Day 26).
4. Turn the console into a **web API** with FastAPI (Part 5).

---

## 21.11 Day 21 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is inheritance? | A class reuses the attributes and methods of a parent class and can add or change them. |
| 2 | What does `super()` do? | It gives access to the parent class, usually to call the parent's `__init__` or an overridden method. |
| 3 | What is method overriding? | A child defines a method with the same name as a parent method, and its version is used for child objects. |
| 4 | What is polymorphism? | The same method call works on different classes and gives class-specific results. |
| 5 | What is an abstract class? | A class that cannot be instantiated and that declares methods subclasses must implement (`ABC` + `@abstractmethod`). |
| 6 | Inheritance or composition: which is "is-a" and which is "has-a"? | Inheritance is "is-a"; composition is "has-a". |
| 7 | What is the diamond problem? | Ambiguity when a class inherits from two classes that share a base and define the same method. |
| 8 | How does Python resolve it? | With the MRO (C3 linearisation). See `ClassName.__mro__`. |
| 9 | What is duck typing? | Using an object because it has the needed method, regardless of its class. |
| 10 | Difference between `isinstance` and `type(x) == C`? | `isinstance` also accepts subclasses, so it is usually the better test. |
| 11 | What is operator overloading? | Defining dunder methods such as `__add__` so operators work on your objects. |
| 12 | Why use a `@dataclass`? | It writes `__init__`, `__repr__` and `__eq__` for simple data classes. |
| 13 | What is the favoured design advice about inheritance? | "Favour composition over inheritance": use inheritance only for clear is-a relationships. |
| 14 | Why save the bank after each change? | So that a crash or exit does not lose recent transactions. |

---

## 21.12 Day 21 Practice Questions

1. What is the output of `print(issubclass(Dog, Animal))` if `Dog` inherits from `Animal`?
2. Why does `Account("ACC1", "Ravi")` fail when `Account` is an ABC with an abstract method?
3. In `class D(B, C)`, which parent is searched first?
4. Is a `Car` with an `Engine` attribute an example of inheritance or composition?
5. What is the difference between `__str__` and `__repr__` for an object (see Day 20)?
6. Why must a subclass implement every abstract method before it can be created?

### Answers (Day 21 Practice Questions)

1. `True`. A subclass is a subclass of its parent.
2. An abstract class cannot be instantiated. Python raises `TypeError` because the abstract method has no implementation.
3. `B` (the left-most parent). The MRO order starts with `D`, then `B`, then `C`.
4. Composition ("has-a").
5. `__str__` is for users (`print`); `__repr__` is for developers and is the fallback for `print`.
6. Otherwise some required behaviour would be missing, and the object could not be used safely in polymorphic code.
7. Why does `CardPayment().pay(500)` work when `Payment.pay` is abstract? (`CardPayment` overrides `pay()`, so it is no longer abstract and can be created.)

---

## 21.13 Day 21 Coding Exercises

### Exercise 1: Employee and Manager with overriding

Write `Employee(name, salary)` with a method `pay()` that returns the salary. Write `Manager(Employee)` with an extra `bonus` that overrides `pay()` to return salary plus bonus. Print the pay for one of each.

**Solution:**

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def pay(self):
        return self.salary


class Manager(Employee):
    def __init__(self, name, salary, bonus):
        super().__init__(name, salary)
        self.bonus = bonus

    def pay(self):
        return super().pay() + self.bonus


e = Employee("Asha", 50000)
m = Manager("Ravi", 80000, 15000)
print(e.name, e.pay())
print(m.name, m.pay())
```

**Output:**
```
Asha 50000
Ravi 95000
```

### Exercise 2: An abstract Shape with perimeter

Create an abstract class `Shape` with an abstract method `perimeter()`. Create `Rectangle(width, height)` and `Square(side)` where `Square` inherits from `Rectangle`. Print the perimeter of a rectangle and a square.

**Solution:**

```python
from abc import ABC, abstractmethod


class Shape(ABC):
    @abstractmethod
    def perimeter(self):
        pass


class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def perimeter(self):
        return 2 * (self.width + self.height)


class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)


for shape in [Rectangle(3, 5), Square(4)]:
    print(type(shape).__name__, shape.perimeter())
```

**Output:**
```
Rectangle 16
Square 16
```

### Exercise 3: A Vector2D with operators

Write a class `Vector2D(x, y)` with `__add__` (vector addition), `__mul__` (multiply by a number), `__eq__` and `__repr__`. Test `v1 + v2`, `v1 * 3` and `v1 == Vector2D(1, 2)`.

**Solution:**

```python
class Vector2D:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Vector2D(self.x + other.x, self.y + other.y)

    def __mul__(self, number):
        return Vector2D(self.x * number, self.y * number)

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def __repr__(self):
        return f"Vector2D({self.x}, {self.y})"


v1 = Vector2D(1, 2)
v2 = Vector2D(3, 4)
print(v1 + v2)
print(v1 * 3)
print(v1 == Vector2D(1, 2))
```

**Output:**
```
Vector2D(4, 6)
Vector2D(3, 6)
True
```

### Exercise 4 (Bonus): Count accounts by type in the bank

Write a function `count_by_type(bank)` that takes any object with an `accounts` dictionary (as the `Bank` class in 21.10 has) and returns a dictionary such as `{"Savings": 1, "Current": 1}`. Test it with two small stand-in classes.

**Solution:**

```python
from collections import Counter


def count_by_type(bank):
    return dict(Counter(a.account_type for a in bank.accounts.values()))


class FakeBank:                       # small stand-in so the function can be tested alone
    def __init__(self, accounts):
        self.accounts = {a.number: a for a in accounts}


class FakeAccount:
    def __init__(self, number, account_type):
        self.number = number
        self.account_type = account_type


bank = FakeBank([FakeAccount("A1", "Savings"),
                 FakeAccount("A2", "Current"),
                 FakeAccount("A3", "Savings")])
print(count_by_type(bank))
```

**Output:**
```
{'Savings': 2, 'Current': 1}
```

---

## 21.14 Week 3 Test (Days 15–21)

Answer these without looking at your notes. Answers are below.

1. Write a list comprehension that gives the squares of the even numbers from 1 to 10.
2. What is the difference between `except Exception` and `finally`?
3. Why use `with open(...)` for files?
4. What is the difference between `json.dump` and `json.dumps`?
5. What is the difference between `import math` and `from math import sqrt`?
6. What does `if __name__ == "__main__":` do?
7. Name the four pillars of OOP.
8. What is the difference between a class variable and an instance variable?

### Week 3 Test Answers

1. `[x * x for x in range(1, 11) if x % 2 == 0]` gives `[4, 16, 36, 64, 100]`.
2. `except Exception` runs when an error happens and handles it. `finally` runs whether or not there was an error, and is used for cleanup such as closing resources.
3. `with` closes the file automatically, even when an error happens.
4. `json.dump` writes JSON to a file object; `json.dumps` returns a JSON **string**.
5. `import math` needs `math.sqrt`; `from math import sqrt` lets you write `sqrt` directly.
6. It runs the code below it only when the file is executed directly, not when it is imported.
7. Encapsulation, inheritance, polymorphism and abstraction.
8. A class variable is shared by all objects of the class; an instance variable belongs to one object.

---

## 21.15 Day 21 Revision Summary

- **Inheritance:** `class Child(Parent)` reuses and extends the parent. Use `super()` to call the parent's `__init__` or methods.
- **Overriding:** the child's method replaces the parent's method of the same name.
- **Polymorphism:** one call, different behaviour per class. Duck typing uses any object that has the method.
- **Abstraction:** `ABC` and `@abstractmethod`. You cannot create an abstract class; subclasses must implement the abstract methods.
- **Composition:** "has-a". Prefer it when inheritance is not a clear "is-a".
- **MRO:** the search order for methods; check it with `ClassName.__mro__`.
- **Operators:** dunder methods such as `__add__`, `__eq__`, `__lt__` make your objects work with operators and `sorted()`.
- **`@dataclass`:** writes the boring methods for simple data classes.
- **Bank project:** abstract `Account`, two subclasses, a `Bank` that composes them, custom exceptions, transaction history, and JSON save and load.

## 21.16 Day 21 Daily Quiz

1. What keyword is used to call the parent's `__init__`? (`super()`)
2. A class with abstract methods can be ______ . (inherited from; it cannot be instantiated)
3. Which operator method does `a + b` call? (`__add__`)
4. What does MRO stand for? (Method Resolution Order)
5. Which module provides `ABC`? (`abc`)

## 21.17 Day 21 Checkpoint Test

1. Write `Vehicle` (abstract, with `wheels()`) and `Bike(Vehicle)` that returns 2.
2. Explain the diamond problem and how Python solves it.
3. Name one example that should use composition instead of inheritance.
4. Describe how the bank avoids changing balances when a transfer fails.

## 21.18 Expected Learning Outcome

You can design class hierarchies with inheritance and overriding, use abstract classes and polymorphism, choose between inheritance and composition, add operator behaviour to your classes, and build a complete menu-driven application that saves its data to JSON.

---

## Coverage Check for Part 3

| Day | Syllabus items | Covered in |
|-----|----------------|------------|
| 15 | List, dictionary, set and generator comprehensions, conditions in comprehensions, nested comprehensions | §15.2–15.10 |
| 16 | `try/except`, multiple except, `else`, `finally`, `raise`, custom exceptions, practical error handling | §16.2–16.10 |
| 17 | Opening, reading, writing, appending, `with`, file modes, pathlib, practical file programs | §17.2–17.13 |
| 18 | JSON read/write, CSV read/write, `DictReader`/`DictWriter`, converting between formats | §18.2–18.10 |
| 19 | Import forms, custom modules, packages, pip, standard library (math, random, datetime, os, sys, pathlib, collections, re) | §19.2–19.20 |
| 20 | Classes, objects, `__init__`, instance/class/static methods, `__str__`/`__repr__`, encapsulation, `@property` | §20.2–20.12 |
| 21 | Inheritance, polymorphism, overriding, `super()`, abstraction, composition, MRO/diamond problem, `isinstance`/`issubclass`, duck typing, operator overloading, Bank Management System with JSON storage | §21.2–21.10 |

Every syllabus item for Days 15–21 is covered. Each day has objectives, notes, examples with outputs, practice questions with answers, coding exercises with solutions, common mistakes, interview Q&A, a revision summary, a daily quiz, a checkpoint test, and the expected learning outcome.

**Next: Part 4 (Days 22–28): Iterators and Generators, Decorators, SQLite, APIs and HTTP, Debugging and Testing, Virtual Environments and Git, and an introduction to Data Structures and Algorithms.** Reply "continue" to receive it.
