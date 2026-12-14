# Python Programming: 30-Day Study Notes (Part 2: Days 8–14)

> **Continuity note:** Part 1 covered Days 1–7. This part covers Days 8–14. Part 3 (Days 15–21) comes next. All code is Python 3.10+.

## Part 2 Contents

- **Day 8:** Strings
- **Day 9:** Lists
- **Day 10:** Tuples and Sets
- **Day 11:** Dictionaries
- **Day 12:** Functions
- **Day 13:** Advanced Function Basics
- **Day 14:** Week 2 Revision and Mini Project (Contact Management System)

## New Glossary Terms (Part 2)

| Term | Simple Meaning |
|------|----------------|
| **Sequence** | An ordered collection you can index: string, list, tuple, range. |
| **Index** | The position number of an item. The first item is index 0. |
| **Slice** | A part of a sequence, like `text[2:5]`. |
| **Method** | A function that belongs to an object, called with a dot: `text.upper()`. |
| **Mutable** | Can be changed after creation (list, set, dict). |
| **Immutable** | Cannot be changed after creation (str, tuple, int). |
| **Hashable** | Has a fixed value that never changes, so it can be a dict key or set item. |
| **Key-value pair** | One entry in a dictionary: a key and its value. |
| **Shallow copy** | A copy of the outer container only; inner objects are shared. |
| **Function** | A named, reusable block of code. |
| **Parameter** | A name in the function definition that receives a value. |
| **Argument** | The actual value you pass when calling a function. |
| **Scope** | The part of the program where a name can be used. |
| **Recursion** | A function that calls itself. |
| **Lambda** | A small one-line anonymous function. |
| **Higher-order function** | A function that takes a function as input or returns one. |

---

# WEEK 2: DATA STRUCTURES AND FUNCTIONS

---

# DAY 8: STRINGS

## 8.1 Learning Objectives

1. Create strings and read characters with indexing and slicing.
2. Join and format strings, including f-strings.
3. Explain why strings are immutable.
4. Use the important string methods.
5. Solve classic problems: reversal, palindrome, character frequency.

---

## 8.2 What is a String?

**Simple definition:** A string (`str`) is a sequence of characters, such as letters, digits, spaces, and symbols, written inside quotes.

**Why we use it:** All text in a program is a string: names, messages, emails, file contents, web data.

### Creating strings

```python
s1 = 'Python'
s2 = "Programming"
s3 = """This string
spans many lines"""
empty = ""

print(s1, s2)
print(s3)
print(len(s1), len(empty))
print(type(s1))
```

**Output:**
```
Python Programming
This string
spans many lines
6 0
<class 'str'>
```

**Explanation:** Single and double quotes work the same. Triple quotes allow several lines. `len()` counts the characters.

### Raw strings

A raw string (prefix `r`) treats backslashes as normal characters. It is useful for Windows paths and regular expressions.

```python
print("C:\new_folder")
print(r"C:\new_folder")
```

**Output:**
```
C:
ew_folder
C:\new_folder
```

In the first line `\n` became a new line. The raw string keeps it as typed.

---

## 8.3 Indexing and Negative Indexing

Each character has a position called an **index**. Counting starts at **0**. Negative indexes count from the end: `-1` is the last character.

```
 P   Y   T   H   O   N
 0   1   2   3   4   5     (positive index)
-6  -5  -4  -3  -2  -1     (negative index)
```

```python
word = "PYTHON"
print(word[0])
print(word[3])
print(word[5])
print(word[-1])
print(word[-6])
print(word[len(word) - 1])
```

**Output:**
```
P
H
N
N
P
N
```

Using an index that does not exist raises an error:

```python
word = "PYTHON"
print(word[6])
```

**Output (error):**
```
IndexError: string index out of range
```

**Real-world use:** Take the first letter of a name, the last digit of a phone number, or the file extension.

---

## 8.4 Slicing

**Syntax:** `text[start:stop:step]`

- `start`: first index to include (default 0).
- `stop`: index to stop **before** (not included; default end).
- `step`: jump size (default 1; negative means backwards).

```python
text = "Hello, World"
print(text[0:5])
print(text[7:])
print(text[:5])
print(text[-5:])
print(text[::2])
print(text[2:10:3])
print(text[::-1])
```

**Output:**
```
Hello
World
Hello
World
Hlo ol
l,o
dlroW ,olleH
```

**Step-by-step for `text[2:10:3]`:** start at index 2 (`l`), then 5 (`,`), then 8 (`o`); the next would be 11, which is beyond the stop (10), so we end.

Slicing never raises an `IndexError`; out-of-range limits are trimmed:

```python
print("Python"[2:100])
print("Python"[10:20] == "")
```

**Output:**
```
thon
True
```

### Useful slice patterns

| Slice | Meaning |
|-------|---------|
| `s[:n]` | First n characters |
| `s[-n:]` | Last n characters |
| `s[::-1]` | Reversed string |
| `s[::2]` | Every second character |
| `s[1:-1]` | Remove first and last character |

---

## 8.5 Concatenation and Repetition

```python
first = "Data"
second = "Science"
print(first + second)
print(first + " " + second)
print("ab" * 3)
print("-" * 15)
```

**Output:**
```
DataScience
Data Science
ababab
---------------
```

`+` only joins strings with strings. Convert numbers first:

```python
age = 20
print("Age: " + str(age))
```

**Output:**
```
Age: 20
```

---

## 8.6 String Formatting

There are three ways to put values inside text.

### Method 1: `%` formatting (old style; you will see it in older code)

```python
name = "Asha"
marks = 92.5
print("Name: %s, Marks: %.1f" % (name, marks))
```

**Output:**
```
Name: Asha, Marks: 92.5
```

### Method 2: `.format()`

```python
print("Name: {}, Marks: {}".format("Asha", 92.5))
print("{1} scored {0}".format(95, "Ravi"))
print("{n} lives in {c}".format(n="Meera", c="Pune"))
```

**Output:**
```
Name: Asha, Marks: 92.5
Ravi scored 95
Meera lives in Pune
```

### Method 3: f-strings (best, Python 3.6+)

Put `f` before the quotes and write variables or expressions inside `{ }`.

```python
name = "Asha"
age = 20
print(f"My name is {name} and I am {age} years old.")
print(f"Next year I will be {age + 1}.")
print(f"Name in capitals: {name.upper()}")
```

**Output:**
```
My name is Asha and I am 20 years old.
Next year I will be 21.
Name in capitals: ASHA
```

### Format specifiers (after a colon)

| Specifier | Meaning | Example | Result |
|-----------|---------|---------|--------|
| `:.2f` | 2 decimals | `f"{3.14159:.2f}"` | `3.14` |
| `:,` | Thousands separator | `f"{1234567:,}"` | `1,234,567` |
| `:05d` | Pad with zeros to width 5 | `f"{42:05d}"` | `00042` |
| `:>8` | Right-align in width 8 | `f"{'hi':>8}"` | `      hi` |
| `:<8` | Left-align | `f"{'hi':<8}"` | `hi      ` |
| `:^8` | Centre | `f"{'hi':^8}"` | `   hi   ` |
| `:.1%` | Percentage | `f"{0.256:.1%}"` | `25.6%` |

```python
price = 1234.5
rank = 7
ratio = 0.256
print(f"Price: {price:,.2f}")
print(f"Rank: {rank:03d}")
print(f"Ratio: {ratio:.1%}")
print(f"[{'left':<8}] [{'right':>8}] [{'mid':^8}]")
```

**Output:**
```
Price: 1,234.50
Rank: 007
Ratio: 25.6%
[left    ] [   right] [  mid   ]
```

### A neat table with f-strings

```python
items = [("Pen", 10, 12.5), ("Notebook", 3, 45.0), ("Bag", 1, 799.99)]
print(f"{'Item':<10}{'Qty':>5}{'Price':>10}")
print("-" * 25)
for name, qty, price in items:
    print(f"{name:<10}{qty:>5}{price:>10.2f}")
```

**Output:**
```
Item        Qty     Price
-------------------------
Pen          10     12.50
Notebook      3     45.00
Bag           1    799.99
```

---

## 8.7 String Immutability

**Simple definition:** Immutable means **cannot be changed after it is created**. You cannot change a character inside an existing string.

```python
s = "Python"
s[0] = "J"
```

**Output (error):**
```
TypeError: 'str' object does not support item assignment
```

**Fix:** Build a **new** string.

```python
s = "Python"
new_s = "J" + s[1:]
print(new_s)
print(s)

t = "hello"
t = t.upper()      # creates a new string and re-points the name t
print(t)
```

**Output:**
```
Jython
Python
HELLO
```

**Why are strings immutable?** It makes them safe to share, lets Python reuse them, and allows them to be dictionary keys.

> **Important:** String methods never change the original. They **return a new string**. If you do not store it, the result is lost:
>
> ```python
> name = "asha"
> name.upper()          # result thrown away
> print(name)           # still "asha"
> ```

---

## 8.8 Important String Methods

| Method | Purpose | Example | Result |
|--------|---------|---------|--------|
| `upper()` | All capitals | `"hi".upper()` | `'HI'` |
| `lower()` | All small letters | `"HI".lower()` | `'hi'` |
| `title()` | Capital first letter of each word | `"hello world".title()` | `'Hello World'` |
| `capitalize()` | Only first letter capital | `"hello world".capitalize()` | `'Hello world'` |
| `strip()` | Remove spaces at both ends | `"  hi  ".strip()` | `'hi'` |
| `lstrip()` / `rstrip()` | Remove from left / right | `"  hi".lstrip()` | `'hi'` |
| `replace(old, new)` | Replace text | `"cat".replace("c","b")` | `'bat'` |
| `split(sep)` | Break into a list | `"a,b".split(",")` | `['a', 'b']` |
| `join(list)` | Join a list into a string | `"-".join(["a","b"])` | `'a-b'` |
| `find(sub)` | Index of first match, or -1 | `"hello".find("l")` | `2` |
| `index(sub)` | Like find but raises error | `"hello".index("l")` | `2` |
| `count(sub)` | Number of matches | `"banana".count("a")` | `3` |
| `startswith(x)` | Begins with? | `"hello".startswith("he")` | `True` |
| `endswith(x)` | Ends with? | `"hello".endswith("lo")` | `True` |
| `isdigit()` | Only digits? | `"123".isdigit()` | `True` |
| `isalpha()` | Only letters? | `"abc".isalpha()` | `True` |
| `isalnum()` | Letters and digits only? | `"abc1".isalnum()` | `True` |
| `isspace()` | Only whitespace? | `"  ".isspace()` | `True` |

### `upper()`, `lower()`, `title()`, `capitalize()`

```python
text = "pyTHon is FUN"
print(text.upper())
print(text.lower())
print(text.title())
print(text.capitalize())
```

**Output:**
```
PYTHON IS FUN
python is fun
Python Is Fun
Python is fun
```

**Real-world use:** Compare user input regardless of case: `if answer.lower() == "yes"`.

### `strip()`

```python
raw = "   hello world   "
print(f"[{raw.strip()}]")
print(f"[{raw.lstrip()}]")
print(f"[{raw.rstrip()}]")
print("***Sale***".strip("*"))
```

**Output:**
```
[hello world]
[hello world   ]
[   hello world]
Sale
```

### `replace()`

```python
sentence = "I like Java. Java is popular."
print(sentence.replace("Java", "Python"))
print(sentence.replace("Java", "Python", 1))
print("a b c".replace(" ", ""))
```

**Output:**
```
I like Python. Python is popular.
I like Python. Java is popular.
abc
```

The optional third argument limits how many replacements are made.

### `split()` and `join()`

```python
sentence = "Python is easy to learn"
words = sentence.split()
print(words)
print(len(words))

csv_line = "Asha,20,Pune"
print(csv_line.split(","))

print("-".join(words))
print(" ".join(["Hello", "World"]))
print("".join(["a", "b", "c"]))
```

**Output:**
```
['Python', 'is', 'easy', 'to', 'learn']
5
['Asha', '20', 'Pune']
Python-is-easy-to-learn
Hello World
abc
```

`split()` with no argument splits on any run of spaces and ignores extra spaces at the ends.

### `find()` and `index()`

```python
text = "hello world, hello python"
print(text.find("hello"))
print(text.find("hello", 1))
print(text.find("java"))
print(text.rfind("hello"))
```

**Output:**
```
0
13
-1
13
```

`find()` returns `-1` when the text is not found. `index()` raises `ValueError` in that case.

### `count()`

```python
text = "banana"
print(text.count("a"))
print(text.count("an"))
print(text.count("z"))
```

**Output:**
```
3
2
0
```

### `startswith()` and `endswith()`

```python
file_name = "report_2025.pdf"
print(file_name.startswith("report"))
print(file_name.endswith(".pdf"))
print(file_name.endswith((".pdf", ".docx")))
```

**Output:**
```
True
True
True
```

Both accept a **tuple** of options.

### Checking content

```python
print("2025".isdigit())
print("abc".isalpha())
print("abc123".isalnum())
print("Hello World".isalpha())
print("hello".islower(), "HELLO".isupper())
```

**Output:**
```
True
True
True
False
True True
```

`"Hello World".isalpha()` is `False` because of the space.

### Looping through a string

```python
for ch in "Hi!":
    print(ch)

for index, ch in enumerate("abc"):
    print(index, ch)
```

**Output:**
```
H
i
!
0 a
1 b
2 c
```

---

## 8.9 String Reversal

### Method 1: Slicing (best)

```python
s = "Python"
print(s[::-1])
```

**Output:**
```
nohtyP
```

### Method 2: Loop

```python
s = "Python"
result = ""
for ch in s:
    result = ch + result
print(result)
```

**Output:**
```
nohtyP
```

**Step-by-step:** `result` goes `""` → `"P"` → `"yP"` → `"tyP"` → ... → `"nohtyP"`. Each new character is placed **in front**.

### Method 3: `reversed()` and `join()`

```python
s = "Python"
print("".join(reversed(s)))
```

**Output:**
```
nohtyP
```

### Reverse the order of words

```python
sentence = "I love Python"
print(" ".join(sentence.split()[::-1]))
```

**Output:**
```
Python love I
```

---

## 8.10 Palindrome Checking

**Definition:** A palindrome reads the same forwards and backwards (`madam`, `level`, `racecar`).

```python
def is_palindrome(text):
    return text == text[::-1]

print(is_palindrome("madam"))
print(is_palindrome("python"))
```

**Output:**
```
True
False
```

### Better version: ignore case, spaces, and punctuation

```python
def is_palindrome(text):
    cleaned = ""
    for ch in text.lower():
        if ch.isalnum():
            cleaned += ch
    return cleaned == cleaned[::-1]

print(is_palindrome("A man, a plan, a canal: Panama"))
print(is_palindrome("Hello"))
```

**Output:**
```
True
False
```

(`def` creates a function; it is explained fully on Day 12.)

---

## 8.11 Character Frequency

**Goal:** Count how many times each character appears.

### Method 1: using `count()`

```python
text = "banana"
for ch in set(text):
    print(ch, text.count(ch))
```

The order of a set is not fixed, so the lines may appear in any order. One possible output:

```
n 2
b 1
a 3
```

### Method 2: using a dictionary (predictable order)

```python
text = "banana"
freq = {}
for ch in text:
    if ch in freq:
        freq[ch] += 1
    else:
        freq[ch] = 1
print(freq)
```

**Output:**
```
{'b': 1, 'a': 3, 'n': 2}
```

**Explanation:** A dictionary stores `character: count` pairs. If the character is already a key, add 1; otherwise start at 1. (Dictionaries are covered fully on Day 11.)

### Method 3: `collections.Counter` (shortcut)

```python
from collections import Counter

print(Counter("banana"))
print(Counter("banana").most_common(1))
```

**Output:**
```
Counter({'a': 3, 'n': 2, 'b': 1})
[('a', 3)]
```

### First non-repeating character

```python
text = "swiss"
for ch in text:
    if text.count(ch) == 1:
        print(ch)
        break
```

**Output:**
```
w
```

---

## 8.12 Escape Characters, Unicode, and Useful Functions

```python
print(len("Python"))
print(max("apple"), min("apple"))
print(sorted("python"))
print(ord("A"), chr(97))
print("py" in "python")
print("café".upper())
```

**Output:**
```
6
p a
['h', 'n', 'o', 'p', 't', 'y']
65 a
True
CAFÉ
```

- `ord()` gives the character code; `chr()` gives the character for a code.
- Python 3 strings are Unicode, so they handle many languages and symbols.

---

## 8.13 Common Mistakes (Day 8)

| Mistake | Problem | Fix |
|---------|---------|-----|
| `s[0] = "J"` | Strings are immutable | Build a new string |
| `name.upper()` without storing | Original unchanged | `name = name.upper()` |
| `"Age: " + 20` | str + int | `f"Age: {20}"` |
| `s[len(s)]` | Index out of range | Last index is `len(s) - 1` or `-1` |
| Expecting `s[1:3]` to include index 3 | Stop is excluded | Use `s[1:4]` |
| `if text.find("a"):` | `find` returns -1 (truthy) or 0 (falsy) | `if text.find("a") != -1:` or `"a" in text` |
| `split()` vs `split(" ")` confusion | `"a  b".split(" ")` gives an empty item | Use `split()` for words |
| Using `+` in a loop for huge strings | Slow | Use `"".join(list)` |
| Forgetting `f` before the quotes | `{name}` printed as-is | `f"..."` |

## 8.14 Day 8 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | Are strings mutable? | No. Methods return new strings. |
| 2 | How do you reverse a string? | `s[::-1]`. |
| 3 | Difference between `find()` and `index()`? | `find` returns -1 if missing; `index` raises `ValueError`. |
| 4 | Difference between `split()` and `join()`? | `split` turns a string into a list; `join` turns an iterable of strings into one string. |
| 5 | What is an f-string? | A string with `f` prefix where `{expression}` is evaluated and inserted (Python 3.6+). |
| 6 | What does `"abc"[::-1]` return? | `'cba'`. |
| 7 | `"hello".replace("l", "L")` result? | `'heLLo'`. |
| 8 | How can you check if a string is a palindrome? | Compare it with its reverse after cleaning case and punctuation. |
| 9 | Why use `"".join(...)` instead of `+` in loops? | `+` creates a new string each time (slow for many items); `join` builds once. |
| 10 | What is the output of `"a,b,,c".split(",")`? | `['a', 'b', '', 'c']`. |

## 8.15 Day 8 Practice Questions

1. What is `"Python"[1:4]`?
2. What is `"Python"[-3:]`?
3. What does `"a-b-c".replace("-", "")` return?
4. What does `"hello world".count("o")` return?
5. Why does `"hello"[5]` fail?
6. What is `len("hello world")`?
7. What does `"  hi  ".strip() == "hi"` return?
8. What is the value of `"abc" * 2 + "d"`?

### Answers (Day 8 Practice Questions)

1. `'yth'`. Indexes 1, 2, 3.
2. `'hon'`. The last three characters.
3. `'abc'`.
4. `2`.
5. The valid indexes are 0 to 4. Index 5 is out of range → `IndexError`.
6. `11` (the space counts).
7. `True`.
8. `'abcabcd'`.

## 8.16 Day 8 Coding Exercises

### Exercise 1: Count vowels and consonants

```python
text = "Programming Language"
vowels = 0
consonants = 0
for ch in text.lower():
    if ch.isalpha():
        if ch in "aeiou":
            vowels += 1
        else:
            consonants += 1
print("Vowels:", vowels)
print("Consonants:", consonants)
```

**Output:**
```
Vowels: 7
Consonants: 12
```

**Explanation:** `isalpha()` skips the space. Then `in "aeiou"` separates vowels from consonants.

### Exercise 2: Check if two words are anagrams

Anagrams use the same letters in a different order (`listen` and `silent`).

```python
def is_anagram(a, b):
    return sorted(a.lower()) == sorted(b.lower())

print(is_anagram("Listen", "Silent"))
print(is_anagram("hello", "world"))
```

**Output:**
```
True
False
```

### Exercise 3: Capitalise each word and count words

```python
sentence = "  python makes   coding fun  "
words = sentence.split()
print(" ".join(word.capitalize() for word in words))
print("Word count:", len(words))
```

**Output:**
```
Python Makes Coding Fun
Word count: 4
```

### Exercise 4: Remove vowels

```python
text = "Education"
result = ""
for ch in text:
    if ch.lower() not in "aeiou":
        result += ch
print(result)
```

**Output:**
```
dctn
```

### Exercise 5 (Bonus): Simple Caesar cipher (shift by 3)

```python
def caesar(text, shift):
    result = ""
    for ch in text:
        if ch.isalpha():
            base = ord("A") if ch.isupper() else ord("a")
            result += chr((ord(ch) - base + shift) % 26 + base)
        else:
            result += ch
    return result

secret = caesar("Hello, World!", 3)
print(secret)
print(caesar(secret, -3))
```

**Output:**
```
Khoor, Zruog!
Hello, World!
```

## 8.17 Day 8 Revision Summary

- Strings are **immutable** sequences. Indexing starts at 0; negative indexes count from the end.
- Slicing `s[start:stop:step]` excludes `stop`; `s[::-1]` reverses.
- Use **f-strings** for formatting: `f"{value:.2f}"`.
- Methods return new strings: `upper lower strip replace split join find count startswith endswith`.
- Palindrome = text equals its reverse (clean it first).
- Count characters with a dictionary or `Counter`.

## 8.18 Day 8 Daily Quiz

1. `"abcdef"[::2]` → ? (`'ace'`)
2. `" a b ".split()` → ? (`['a', 'b']`)
3. `"x".join(["1", "2", "3"])` → ? (`'1x2x3'`)
4. Can you do `s[0] = "A"`? (No, immutable)
5. `"Hello".lower().startswith("he")` → ? (`True`)

## 8.19 Day 8 Checkpoint Test

1. Write code that reads a word and prints whether it is a palindrome.
2. Write code that prints the number of words in a sentence typed by the user.
3. Predict: `print("banana".replace("a", "", 2))` *(Answer: `bnna`)*

## 8.20 Expected Learning Outcome

You can slice, format, clean, search, and transform text, and solve common string interview problems.

---

# DAY 9: LISTS

## 9.1 Learning Objectives

1. Create and access lists.
2. Add, update, and remove items.
3. Use the main list methods.
4. Work with nested lists and understand copying.
5. Find maximum, minimum, second-largest, and remove duplicates.

---

## 9.2 What is a List?

**Simple definition:** A list is an **ordered, changeable (mutable)** collection of items inside square brackets `[ ]`. Items can be of any type and can repeat.

**Why we use it:** To keep many related values together: marks of students, items in a cart, names in a contact book.

```python
numbers = [10, 20, 30, 40]
names = ["Asha", "Ravi", "Meera"]
mixed = [1, "two", 3.0, True, None]
empty = []
from_range = list(range(5))
from_string = list("abc")

print(numbers)
print(mixed)
print(empty, len(empty))
print(from_range)
print(from_string)
print(type(numbers))
```

**Output:**
```
[10, 20, 30, 40]
[1, 'two', 3.0, True, None]
[] 0
[0, 1, 2, 3, 4]
['a', 'b', 'c']
<class 'list'>
```

**Real-world use:** A to-do list, the prices of products, rows of a table, search results.

---

## 9.3 Indexing and Slicing

Lists use the same indexing and slicing rules as strings.

```python
fruits = ["apple", "banana", "cherry", "date", "elderberry"]
print(fruits[0])
print(fruits[-1])
print(fruits[1:3])
print(fruits[:2])
print(fruits[2:])
print(fruits[::2])
print(fruits[::-1])
print(len(fruits))
```

**Output:**
```
apple
elderberry
['banana', 'cherry']
['apple', 'banana']
['cherry', 'date', 'elderberry']
['apple', 'cherry', 'elderberry']
['elderberry', 'date', 'cherry', 'banana', 'apple']
5
```

A slice always returns a **new list**.

---

## 9.4 Updating Elements

Lists are **mutable**: you can change items in place.

```python
marks = [70, 80, 90, 60]
marks[0] = 75
print(marks)

marks[1:3] = [85, 95]
print(marks)

marks[-1] += 10
print(marks)
```

**Output:**
```
[75, 80, 90, 60]
[75, 85, 95, 60]
[75, 85, 95, 70]
```

---

## 9.5 Adding Elements

| Method | What it does | Example |
|--------|--------------|---------|
| `append(x)` | Add one item at the end | `lst.append(5)` |
| `extend(iterable)` | Add all items of another iterable at the end | `lst.extend([5, 6])` |
| `insert(i, x)` | Add an item at position `i` | `lst.insert(1, 99)` |

```python
items = [1, 2, 3]
items.append(4)
print(items)

items.extend([5, 6])
print(items)

items.insert(0, 100)
print(items)

items.append([7, 8])
print(items)
```

**Output:**
```
[1, 2, 3, 4]
[1, 2, 3, 4, 5, 6]
[100, 1, 2, 3, 4, 5, 6]
[100, 1, 2, 3, 4, 5, 6, [7, 8]]
```

### `append()` vs `extend()`

| Point | `append` | `extend` |
|-------|----------|----------|
| Adds | **One** object (as a single item) | **Each item** of an iterable |
| `[1,2].append([3,4])` | `[1, 2, [3, 4]]` | |
| `[1,2].extend([3,4])` | | `[1, 2, 3, 4]` |
| Argument | Any object | Must be iterable |

Other ways to join lists:

```python
a = [1, 2]
b = [3, 4]
print(a + b)
print(a * 3)
```

**Output:**
```
[1, 2, 3, 4]
[1, 2, 1, 2, 1, 2]
```

`+` creates a new list; `extend` changes the existing one.

---

## 9.6 Removing Elements

| Method | What it does |
|--------|--------------|
| `remove(x)` | Remove the **first** item equal to `x` (error if missing) |
| `pop()` | Remove and **return** the last item |
| `pop(i)` | Remove and return the item at index `i` |
| `del lst[i]` | Delete the item at index `i` (also works on slices) |
| `clear()` | Remove everything |

```python
colors = ["red", "green", "blue", "green", "yellow"]

colors.remove("green")
print(colors)

last = colors.pop()
print(last, colors)

second = colors.pop(1)
print(second, colors)

del colors[0]
print(colors)

colors.clear()
print(colors)
```

**Output:**
```
['red', 'blue', 'green', 'yellow']
yellow ['red', 'blue', 'green']
blue ['red', 'green']
['green']
[]
```

Errors:

```python
nums = [1, 2, 3]
nums.remove(10)
```

**Output (error):**
```
ValueError: list.remove(x): x not in list
```

Safe removal:

```python
nums = [1, 2, 3]
if 10 in nums:
    nums.remove(10)
print(nums)
```

**Output:**
```
[1, 2, 3]
```

---

## 9.7 Sorting and Reversing

| Tool | Changes original? | Returns |
|------|-------------------|---------|
| `lst.sort()` | **Yes** (in place) | `None` |
| `sorted(lst)` | No | A **new** sorted list |
| `lst.reverse()` | **Yes** | `None` |
| `lst[::-1]` | No | A new reversed list |
| `reversed(lst)` | No | An iterator |

```python
numbers = [5, 2, 9, 1, 7]

print(sorted(numbers))
print(numbers)

numbers.sort()
print(numbers)

numbers.sort(reverse=True)
print(numbers)

numbers.reverse()
print(numbers)
```

**Output:**
```
[1, 2, 5, 7, 9]
[5, 2, 9, 1, 7]
[1, 2, 5, 7, 9]
[9, 7, 5, 2, 1]
[1, 2, 5, 7, 9]
```

### Sorting with a `key`

```python
words = ["banana", "kiwi", "apple", "fig"]
words.sort(key=len)
print(words)

names = ["asha", "Ravi", "meera", "Dev"]
names.sort(key=str.lower)
print(names)
```

**Output:**
```
['fig', 'kiwi', 'apple', 'banana']
['asha', 'Dev', 'meera', 'Ravi']
```

**Common mistake:** `sorted_list = numbers.sort()` makes `sorted_list` equal to `None`. Use `sorted(numbers)` instead.

---

## 9.8 Other Useful List Operations

```python
nums = [4, 8, 15, 16, 23, 42, 8]

print(len(nums))
print(sum(nums))
print(max(nums), min(nums))
print(nums.count(8))
print(nums.index(15))
print(15 in nums, 99 in nums)
print(nums + [1, 2])
```

**Output:**
```
7
116
42 4
2
2
True False
[4, 8, 15, 16, 23, 42, 8, 1, 2]
```

### Looping over lists

```python
scores = [80, 92, 75]
for score in scores:
    print(score)

for i, score in enumerate(scores, start=1):
    print(f"Student {i}: {score}")

for i in range(len(scores)):
    print(i, scores[i])
```

**Output:**
```
80
92
75
Student 1: 80
Student 2: 92
Student 3: 75
0 80
1 92
2 75
```

### Unpacking

```python
a, b, c = [10, 20, 30]
first, *rest = [1, 2, 3, 4]
print(a, b, c)
print(first, rest)
```

**Output:**
```
10 20 30
1 [2, 3, 4]
```

---

## 9.9 Nested Lists

A list can contain other lists. This is useful for tables (rows and columns) and grids.

```python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]

print(matrix[0])
print(matrix[1][2])
print(matrix[-1][0])

for row in matrix:
    print(row)

matrix[0][0] = 100
print(matrix[0])
```

**Output:**
```
[1, 2, 3]
6
7
[1, 2, 3]
[4, 5, 6]
[7, 8, 9]
[100, 2, 3]
```

`matrix[1][2]` means: row 1 (`[4, 5, 6]`), then item 2 (`6`).

### Sum of each row and each column

```python
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

for row in matrix:
    print("Row sum:", sum(row))

for col in range(3):
    total = 0
    for row in matrix:
        total += row[col]
    print("Column", col, "sum:", total)
```

**Output:**
```
Row sum: 6
Row sum: 15
Row sum: 24
Column 0 sum: 12
Column 1 sum: 15
Column 2 sum: 18
```

### Warning: the wrong way to create a grid

```python
wrong = [[0] * 3] * 3
wrong[0][0] = 1
print(wrong)

right = [[0] * 3 for _ in range(3)]
right[0][0] = 1
print(right)
```

**Output:**
```
[[1, 0, 0], [1, 0, 0], [1, 0, 0]]
[[1, 0, 0], [0, 0, 0], [0, 0, 0]]
```

In `wrong`, all three rows are the **same list object** repeated.

---

## 9.10 List Copying

**Assignment does not copy.** It gives a second name to the same list.

```python
a = [1, 2, 3]
b = a
b.append(4)
print(a)
print(a is b)
```

**Output:**
```
[1, 2, 3, 4]
True
```

### Real copies

```python
a = [1, 2, 3]

c1 = a.copy()
c2 = a[:]
c3 = list(a)

c1.append(99)
print(a)
print(c1)
print(c2 == a, c2 is a)
```

**Output:**
```
[1, 2, 3]
[1, 2, 3, 99]
True False
```

### Shallow copy vs deep copy

A shallow copy copies only the outer list. Inner lists are still shared.

```python
import copy

original = [[1, 2], [3, 4]]
shallow = original.copy()
deep = copy.deepcopy(original)

original[0][0] = 99
print(shallow)
print(deep)
```

**Output:**
```
[[99, 2], [3, 4]]
[[1, 2], [3, 4]]
```

| Method | Copies inner objects? | Use for |
|--------|----------------------|---------|
| `b = a` | No copy at all | Second name |
| `a.copy()`, `a[:]`, `list(a)` | No (shallow) | Flat lists |
| `copy.deepcopy(a)` | Yes | Nested lists |

---

## 9.11 Finding Maximum, Minimum, and Second-Largest

### Using built-in functions

```python
nums = [45, 12, 89, 34, 89, 7]
print(max(nums))
print(min(nums))
```

**Output:**
```
89
7
```

### Using a loop (interview style)

```python
nums = [45, 12, 89, 34, 7]
largest = nums[0]
smallest = nums[0]
for n in nums:
    if n > largest:
        largest = n
    if n < smallest:
        smallest = n
print("Largest:", largest)
print("Smallest:", smallest)
```

**Output:**
```
Largest: 89
Smallest: 7
```

### Second-largest (method 1: sort unique values)

```python
nums = [45, 12, 89, 34, 89, 7]
unique_sorted = sorted(set(nums), reverse=True)
print(unique_sorted)
print("Second largest:", unique_sorted[1])
```

**Output:**
```
[89, 45, 34, 12, 7]
Second largest: 45
```

### Second-largest (method 2: one pass, no sorting)

```python
nums = [45, 12, 89, 34, 89, 7]
largest = second = float("-inf")
for n in nums:
    if n > largest:
        second = largest
        largest = n
    elif largest > n > second:
        second = n
print("Largest:", largest)
print("Second largest:", second)
```

**Output:**
```
Largest: 89
Second largest: 45
```

**Explanation:** If a number beats `largest`, the old largest becomes `second`. Otherwise, if it is between `second` and `largest`, it becomes the new `second`. The `elif` ignores duplicates of the largest.

---

## 9.12 Removing Duplicates

### Method 1: `set()` (fast, but order is lost)

```python
nums = [3, 1, 3, 2, 1, 5]
print(list(set(nums)))
```

**Output:**
```
[1, 2, 3, 5]
```

The order of a set is not guaranteed. For small integers it often looks sorted, but do not depend on it.

### Method 2: keep the original order (loop)

```python
nums = [3, 1, 3, 2, 1, 5]
unique = []
for n in nums:
    if n not in unique:
        unique.append(n)
print(unique)
```

**Output:**
```
[3, 1, 2, 5]
```

### Method 3: keep the order using `dict.fromkeys()`

```python
nums = [3, 1, 3, 2, 1, 5]
print(list(dict.fromkeys(nums)))
```

**Output:**
```
[3, 1, 2, 5]
```

Dictionaries remember the order of insertion (Python 3.7+), and keys are unique.

---

## 9.13 Common Mistakes (Day 9)

| Mistake | Problem | Fix |
|---------|---------|-----|
| `b = a` to copy | Both names share one list | `b = a.copy()` |
| `x = lst.sort()` | `x` is `None` | `x = sorted(lst)` |
| `lst.append(1, 2)` | `append` takes one argument | `lst.extend([1, 2])` |
| Removing items while looping | Skips items | Loop over a copy or build a new list |
| `[[0]*3]*3` | Rows share the same list | Use a list comprehension |
| Index out of range | `IndexError` | Check `len()` |
| `lst.remove(x)` when `x` is missing | `ValueError` | Check `x in lst` first |
| `lst = lst.append(5)` | `lst` becomes `None` | Just call `lst.append(5)` |

## 9.14 Day 9 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | Are lists mutable? | Yes. |
| 2 | Difference between `append` and `extend`? | `append` adds one object; `extend` adds each item of an iterable. |
| 3 | Difference between `remove`, `pop`, `del`? | `remove` deletes by value; `pop` deletes by index and returns the item; `del` deletes by index or slice. |
| 4 | `sort()` vs `sorted()`? | `sort()` changes the list in place and returns `None`; `sorted()` returns a new list. |
| 5 | Shallow vs deep copy? | Shallow copies only the outer list; deep copies nested objects too. |
| 6 | How do you remove duplicates and keep order? | `list(dict.fromkeys(lst))`. |
| 7 | What is the time complexity of `append`? | O(1) on average. `insert(0, x)` is O(n). |
| 8 | How do you reverse a list? | `lst.reverse()` (in place) or `lst[::-1]` (new list). |
| 9 | What does `lst[::-1]` do? | Returns a reversed copy. |
| 10 | How can you check if an item exists in a list? | `x in lst`. |

## 9.15 Day 9 Practice Questions

1. What is `[1, 2, 3][-1]`?
2. What is `[10, 20, 30, 40][1:3]`?
3. What is the output? `a = [1, 2]; a.append([3]); print(len(a))`
4. What is the output? `a = [3, 1, 2]; print(a.sort())`
5. What does `[0] * 4` produce?
6. What is `list("hi")`?
7. If `a = [1, 2, 3]` and `b = a`, then `b.pop()`. What is `a`?
8. What does `[1, 2, 3].index(3)` return?

### Answers (Day 9 Practice Questions)

1. `3`.
2. `[20, 30]`.
3. `3`. The list `[3]` is added as **one** item: `[1, 2, [3]]`.
4. `None`. `sort()` returns `None` (it sorts in place).
5. `[0, 0, 0, 0]`.
6. `['h', 'i']`.
7. `[1, 2]`. `a` and `b` are the same list.
8. `2`.

## 9.16 Day 9 Coding Exercises

### Exercise 1: Average and above-average marks

```python
marks = [72, 88, 95, 64, 81]
average = sum(marks) / len(marks)
print("Average:", average)

above = []
for m in marks:
    if m > average:
        above.append(m)
print("Above average:", above)
```

**Output:**
```
Average: 80.0
Above average: [88, 95, 81]
```

### Exercise 2: Rotate a list by one position

```python
items = [1, 2, 3, 4, 5]
rotated = items[1:] + items[:1]
print(rotated)

items.append(items.pop(0))
print(items)
```

**Output:**
```
[2, 3, 4, 5, 1]
[2, 3, 4, 5, 1]
```

### Exercise 3: Separate even and odd numbers

```python
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
evens = []
odds = []
for n in numbers:
    if n % 2 == 0:
        evens.append(n)
    else:
        odds.append(n)
print("Even:", evens)
print("Odd:", odds)
```

**Output:**
```
Even: [2, 4, 6, 8, 10]
Odd: [1, 3, 5, 7, 9]
```

### Exercise 4: Merge two sorted lists

```python
a = [1, 4, 7]
b = [2, 3, 9]
merged = sorted(a + b)
print(merged)
```

**Output:**
```
[1, 2, 3, 4, 7, 9]
```

### Exercise 5 (Bonus): Transpose a matrix

```python
matrix = [[1, 2, 3], [4, 5, 6]]
transposed = []
for col in range(len(matrix[0])):
    new_row = []
    for row in matrix:
        new_row.append(row[col])
    transposed.append(new_row)
print(transposed)
```

**Output:**
```
[[1, 4], [2, 5], [3, 6]]
```

## 9.17 Day 9 Revision Summary

- A list is an ordered, mutable collection: `[1, "a", 3.5]`.
- Index and slice like strings. Assignment `b = a` does **not** copy.
- Add: `append`, `extend`, `insert`. Remove: `remove`, `pop`, `del`, `clear`.
- `sort()` changes in place and returns `None`; `sorted()` returns a new list.
- Nested lists model tables: `matrix[row][col]`.
- Use `deepcopy` for nested copies.
- Remove duplicates with `set` (no order) or `dict.fromkeys` (keeps order).

## 9.18 Day 9 Daily Quiz

1. `len([1, [2, 3]])` → ? (`2`)
2. `[1, 2] + [3]` → ? (`[1, 2, 3]`)
3. Which method removes by value? (`remove`)
4. What does `pop()` return? (the removed last item)
5. `sorted([3, 1, 2])[0]` → ? (`1`)

## 9.19 Day 9 Checkpoint Test

1. Given `nums = [5, 3, 8, 1]`, print the largest, smallest, sum, and sorted list.
2. Remove duplicates from `[1, 1, 2, 3, 3]` while keeping order.
3. Explain why `b = a` then `b.append(1)` changes `a`.

## 9.20 Expected Learning Outcome

You can store, modify, search, sort, copy, and clean collections of data with lists.

---

# DAY 10: TUPLES AND SETS

## 10.1 Learning Objectives

1. Create tuples, access items, unpack them, and explain immutability.
2. Create sets, add and remove items, and use set operations.
3. Choose correctly between list, tuple, and set.

---

## 10.2 What is a Tuple?

**Simple definition:** A tuple is an **ordered, unchangeable (immutable)** collection of items, written inside round brackets `( )`.

**Why we use it:** When data should not change (coordinates, RGB colours, days of the week), when a function returns several values, or when you need a dictionary key made from several values.

### Creating tuples

```python
point = (10, 20)
colors = ("red", "green", "blue")
mixed = (1, "two", 3.0)
empty = ()
no_brackets = 1, 2, 3
from_list = tuple([4, 5, 6])

print(point)
print(colors)
print(mixed)
print(empty, len(empty))
print(no_brackets)
print(from_list)
print(type(point))
```

**Output:**
```
(10, 20)
('red', 'green', 'blue')
(1, 'two', 3.0)
() 0
(1, 2, 3)
(4, 5, 6)
<class 'tuple'>
```

The commas make a tuple, not the brackets.

### The single-item tuple trap

```python
not_a_tuple = (5)
real_tuple = (5,)
print(type(not_a_tuple))
print(type(real_tuple))
```

**Output:**
```
<class 'int'>
<class 'tuple'>
```

A single-item tuple **needs a trailing comma**.

---

## 10.3 Indexing, Slicing, and Methods

Tuples use the same indexing and slicing as lists and strings.

```python
days = ("Mon", "Tue", "Wed", "Thu", "Fri")
print(days[0])
print(days[-1])
print(days[1:3])
print(days[::-1])
print(len(days))
print("Wed" in days)

numbers = (1, 2, 2, 3, 2)
print(numbers.count(2))
print(numbers.index(3))
```

**Output:**
```
Mon
Fri
('Tue', 'Wed')
('Fri', 'Thu', 'Wed', 'Tue', 'Mon')
5
True
3
3
```

Tuples have only two methods: `count()` and `index()`.

### Joining and repeating

```python
a = (1, 2)
b = (3, 4)
print(a + b)
print(a * 2)
```

**Output:**
```
(1, 2, 3, 4)
(1, 2, 1, 2)
```

---

## 10.4 Tuple Immutability

```python
t = (1, 2, 3)
t[0] = 100
```

**Output (error):**
```
TypeError: 'tuple' object does not support item assignment
```

You cannot add, remove, or change items. To "change" a tuple, create a new one:

```python
t = (1, 2, 3)
t = t + (4,)
print(t)

as_list = list(t)
as_list[0] = 100
t = tuple(as_list)
print(t)
```

**Output:**
```
(1, 2, 3, 4)
(100, 2, 3, 4)
```

### A subtle point

A tuple is immutable, but if it **contains** a mutable object (like a list), that inner object can still change.

```python
t = ([1, 2], 3)
t[0].append(99)
print(t)
```

**Output:**
```
([1, 2, 99], 3)
```

The tuple still holds the same list. The list itself changed.

---

## 10.5 Tuple Unpacking

Unpacking assigns each item of a tuple to a separate variable.

```python
point = (10, 20, 30)
x, y, z = point
print(x, y, z)

name, age = ("Asha", 20)
print(name, age)

first, *middle, last = (1, 2, 3, 4, 5)
print(first)
print(middle)
print(last)

a, b = 1, 2
a, b = b, a
print(a, b)
```

**Output:**
```
10 20 30
Asha 20
1
[2, 3, 4]
5
2 1
```

The number of variables must match the number of items (unless you use `*`).

```python
x, y = (1, 2, 3)
```

**Output (error):**
```
ValueError: too many values to unpack (expected 2)
```

### Returning multiple values from a function

```python
def min_max(numbers):
    return min(numbers), max(numbers)

low, high = min_max([4, 9, 1, 7])
print(low, high)
print(min_max([4, 9, 1, 7]))
```

**Output:**
```
1 9
(1, 9)
```

### Looping with unpacking

```python
students = [("Asha", 92), ("Ravi", 85), ("Meera", 78)]
for name, marks in students:
    print(f"{name} scored {marks}")
```

**Output:**
```
Asha scored 92
Ravi scored 85
Meera scored 78
```

---

## 10.6 Why Use Tuples?

| Reason | Explanation |
|--------|-------------|
| Safety | Data cannot be changed by mistake |
| Speed and memory | Slightly faster and smaller than lists |
| Dictionary keys | Tuples can be keys; lists cannot |
| Multiple return values | Functions return tuples |
| Fixed-size records | `(latitude, longitude)`, `(r, g, b)` |

```python
locations = {(12.97, 77.59): "Bengaluru", (28.61, 77.21): "Delhi"}
print(locations[(12.97, 77.59)])
```

**Output:**
```
Bengaluru
```

---

## 10.7 What is a Set?

**Simple definition:** A set is an **unordered collection of unique items**, written inside curly brackets `{ }`. A set automatically removes duplicates.

**Why we use it:** To remove duplicates, to check membership very fast, and to do mathematics-style operations (union, intersection, difference).

Key facts:
- **Unique:** no duplicates.
- **Unordered:** no index, no fixed position, so `s[0]` is an error.
- **Mutable:** you can add and remove items.
- Items must be **hashable** (immutable): numbers, strings, tuples are fine; lists and dicts are not.

### Creating sets

```python
fruits = {"apple", "banana", "cherry"}
numbers = {1, 2, 2, 3, 3, 3}
from_list = set([5, 5, 6, 7])
from_string = set("hello")
empty_set = set()
empty_dict = {}

print(sorted(fruits))
print(numbers)
print(from_list)
print(sorted(from_string))
print(type(empty_set), len(empty_set))
print(type(empty_dict))
```

**Output:**
```
['apple', 'banana', 'cherry']
{1, 2, 3}
{5, 6, 7}
['e', 'h', 'l', 'o']
<class 'set'> 0
<class 'dict'>
```

> **Important:** `{}` creates an empty **dictionary**, not a set. Use `set()` for an empty set.
>
> We used `sorted()` on text sets because the order of strings in a set can change each time you run the program.

### Fast membership test

```python
allowed = {"admin", "editor", "viewer"}
print("admin" in allowed)
print("guest" in allowed)
```

**Output:**
```
True
False
```

Checking `in` on a set is much faster than on a long list.

---

## 10.8 Adding and Removing Set Items

| Method | What it does |
|--------|--------------|
| `add(x)` | Add one item |
| `update(iterable)` | Add many items |
| `remove(x)` | Remove `x`; **error** if missing |
| `discard(x)` | Remove `x`; **no error** if missing |
| `pop()` | Remove and return an arbitrary item |
| `clear()` | Remove all items |

```python
s = {1, 2, 3}
s.add(4)
s.add(2)
print(s)

s.update([5, 6, 3])
print(s)

s.remove(1)
print(s)

s.discard(100)
print(s)

s.discard(6)
print(s)

s.clear()
print(s)
```

**Output:**
```
{1, 2, 3, 4}
{1, 2, 3, 4, 5, 6}
{2, 3, 4, 5, 6}
{2, 3, 4, 5, 6}
{2, 3, 4, 5}
set()
```

An empty set prints as `set()`.

```python
s = {1, 2}
s.remove(10)
```

**Output (error):**
```
KeyError: 10
```

---

## 10.9 Set Operations

Think of two circles in a Venn diagram.

```python
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}
```

| Operation | Operator | Method | Meaning | Result for a, b |
|-----------|----------|--------|---------|-----------------|
| Union | `a \| b` | `a.union(b)` | All items from both | `{1, 2, 3, 4, 5, 6}` |
| Intersection | `a & b` | `a.intersection(b)` | Items in **both** | `{3, 4}` |
| Difference | `a - b` | `a.difference(b)` | In `a` but not in `b` | `{1, 2}` |
| Symmetric difference | `a ^ b` | `a.symmetric_difference(b)` | In one but **not both** | `{1, 2, 5, 6}` |

```python
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

print("Union:", a | b)
print("Intersection:", a & b)
print("Difference a-b:", a - b)
print("Difference b-a:", b - a)
print("Symmetric difference:", a ^ b)
print(a.union(b) == a | b)
```

**Output:**
```
Union: {1, 2, 3, 4, 5, 6}
Intersection: {3, 4}
Difference a-b: {1, 2}
Difference b-a: {5, 6}
Symmetric difference: {1, 2, 5, 6}
True
```

### Subset, superset, disjoint

```python
x = {1, 2}
y = {1, 2, 3, 4}
z = {8, 9}

print(x.issubset(y))
print(y.issuperset(x))
print(x.isdisjoint(z))
print(x <= y)
```

**Output:**
```
True
True
True
True
```

### `frozenset`

A `frozenset` is an immutable set (it can be a dictionary key or a set item).

```python
fs = frozenset([1, 2, 3])
print(fs)
```

**Output:**
```
frozenset({1, 2, 3})
```

---

## 10.10 Practical Examples

### Example 1: Remove duplicates from a list

```python
emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com", "b@x.com"]
unique = set(emails)
print(len(emails), "->", len(unique))
print(sorted(unique))
```

**Output:**
```
5 -> 3
['a@x.com', 'b@x.com', 'c@x.com']
```

### Example 2: Students who take both subjects, or only one

```python
maths = {"Asha", "Ravi", "Meera", "Dev"}
physics = {"Ravi", "Dev", "Kiran"}

print("Both:", sorted(maths & physics))
print("Any:", sorted(maths | physics))
print("Only maths:", sorted(maths - physics))
print("Only one subject:", sorted(maths ^ physics))
```

**Output:**
```
Both: ['Dev', 'Ravi']
Any: ['Asha', 'Dev', 'Kiran', 'Meera', 'Ravi']
Only maths: ['Asha', 'Meera']
Only one subject: ['Asha', 'Kiran', 'Meera']
```

### Example 3: Find common and missing words

```python
required = {"python", "sql", "git"}
candidate = {"python", "git", "java"}
print("Has:", sorted(required & candidate))
print("Missing:", sorted(required - candidate))
```

**Output:**
```
Has: ['git', 'python']
Missing: ['sql']
```

### Example 4: Check if a string has all unique characters

```python
def all_unique(text):
    return len(set(text)) == len(text)

print(all_unique("python"))
print(all_unique("hello"))
```

**Output:**
```
True
False
```

### Example 5: Duplicates in a list

```python
nums = [1, 2, 3, 2, 4, 3, 5]
seen = set()
duplicates = set()
for n in nums:
    if n in seen:
        duplicates.add(n)
    seen.add(n)
print(duplicates)
```

**Output:**
```
{2, 3}
```

---

## 10.11 List vs Tuple vs Set

| Feature | List | Tuple | Set |
|---------|------|-------|-----|
| Brackets | `[ ]` | `( )` | `{ }` |
| Ordered | Yes | Yes | No |
| Indexing / slicing | Yes | Yes | No |
| Mutable | Yes | **No** | Yes (items must be hashable) |
| Duplicates | Allowed | Allowed | **Not allowed** |
| Can be a dict key | No | Yes (if items hashable) | No (`frozenset` can) |
| Membership test speed | Slow (O(n)) | Slow (O(n)) | **Fast (O(1) average)** |
| Typical use | Changing sequences | Fixed records | Unique items, set maths |
| Empty creation | `[]` | `()` | `set()` |

**Choosing:**
- Need order and changes → **list**.
- Fixed data or a dictionary key → **tuple**.
- Unique values or fast "is it in there?" → **set**.

---

## 10.12 Common Mistakes (Day 10)

| Mistake | Problem | Fix |
|---------|---------|-----|
| `t = (5)` | That is an int | `t = (5,)` |
| `s = {}` for an empty set | It is a dict | `s = set()` |
| `s[0]` on a set | Sets have no index | Convert to list or loop |
| Relying on set order | Order is not guaranteed | Use `sorted()` |
| Putting a list inside a set | `TypeError: unhashable type` | Use a tuple |
| `s.remove(x)` for a missing item | `KeyError` | `s.discard(x)` |
| Trying `t[0] = x` on a tuple | Immutable | Create a new tuple |
| Wrong number of variables in unpacking | `ValueError` | Match counts or use `*` |

## 10.13 Day 10 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | Why is a tuple faster than a list? | It is immutable, so Python can store it compactly and skip resizing work. |
| 2 | Can a tuple contain a list? | Yes. The tuple stays the same object, but the list inside can change. |
| 3 | How do you create a tuple with one item? | `(5,)`. |
| 4 | Difference between `remove()` and `discard()`? | `remove` raises `KeyError` if missing; `discard` does not. |
| 5 | Why can't a list be a set item? | Lists are mutable and unhashable. |
| 6 | How do you create an empty set? | `set()`. |
| 7 | What is the time complexity of membership in a set? | O(1) on average. |
| 8 | What is a `frozenset`? | An immutable, hashable set. |
| 9 | How do you remove duplicates from a list? | `list(set(lst))` (order lost) or `list(dict.fromkeys(lst))` (order kept). |
| 10 | What does `a ^ b` do for sets? | Symmetric difference: items in exactly one of the two sets. |

## 10.14 Day 10 Practice Questions

1. What type is `(1)`? What type is `(1,)`?
2. What is `{1, 2, 3} & {2, 3, 4}`?
3. What is `len({1, 1, 2, 2, 3})`?
4. What is `{1, 2, 3} - {2}`?
5. What happens with `{[1, 2], 3}`?
6. What does `a, *b = (1, 2, 3)` store in `b`?
7. How do you add a whole list of items to a set?

### Answers (Day 10 Practice Questions)

1. `int`; `tuple`.
2. `{2, 3}`.
3. `3`.
4. `{1, 3}`.
5. `TypeError: unhashable type: 'list'`. Lists cannot be set items.
6. `[2, 3]` (a list).
7. `s.update(my_list)`.

## 10.15 Day 10 Coding Exercises

### Exercise 1: Swap and sort a tuple

```python
t = (5, 2, 9, 1)
print(tuple(sorted(t)))
print(t[::-1])
```

**Output:**
```
(1, 2, 5, 9)
(1, 9, 2, 5)
```

### Exercise 2: Common elements of two lists (no duplicates)

```python
list1 = [1, 2, 3, 4, 5, 5]
list2 = [4, 5, 6, 7, 5]
common = set(list1) & set(list2)
print(sorted(common))
```

**Output:**
```
[4, 5]
```

### Exercise 3: Count unique words

```python
sentence = "the cat and the hat and the bat"
words = sentence.split()
unique_words = set(words)
print("Total words:", len(words))
print("Unique words:", len(unique_words))
print(sorted(unique_words))
```

**Output:**
```
Total words: 8
Unique words: 5
['and', 'bat', 'cat', 'hat', 'the']
```

### Exercise 4: Find the missing numbers

```python
expected = set(range(1, 11))
given = {1, 2, 4, 5, 7, 8, 10}
print(sorted(expected - given))
```

**Output:**
```
[3, 6, 9]
```

### Exercise 5 (Bonus): Pairs from two lists using `zip`

```python
names = ["Asha", "Ravi", "Meera"]
marks = [92, 85, 78]
pairs = tuple(zip(names, marks))
print(pairs)
```

**Output:**
```
(('Asha', 92), ('Ravi', 85), ('Meera', 78))
```

## 10.16 Day 10 Revision Summary

- **Tuple:** ordered, immutable, `(1, 2)`; single item needs a comma `(1,)`; supports unpacking.
- **Set:** unordered, unique, mutable `{1, 2}`; empty set is `set()`.
- Set operations: `|` union, `&` intersection, `-` difference, `^` symmetric difference.
- `remove` errors if missing; `discard` does not.
- Choose: list for changing sequences, tuple for fixed data, set for uniqueness and fast lookups.

## 10.17 Day 10 Daily Quiz

1. `(1, 2) + (3,)` → ? (`(1, 2, 3)`)
2. `{1, 2} | {2, 3}` → ? (`{1, 2, 3}`)
3. Can a set contain duplicates? (No)
4. Is `t[0] = 1` allowed on a tuple? (No)
5. Which is faster for `in`: list or set? (set)

## 10.18 Day 10 Checkpoint Test

1. Write code to get the unique values of `[4, 4, 5, 6, 6, 6]`.
2. Given `a = {1, 2, 3}` and `b = {3, 4}`, print the union, intersection, and difference `a - b`.
3. Explain why `{}` is not an empty set.

## 10.19 Expected Learning Outcome

You can use tuples for fixed data and unpacking, use sets for uniqueness and set maths, and pick the right collection for a task.

---

# DAY 11: DICTIONARIES

## 11.1 Learning Objectives

1. Create dictionaries and work with key-value pairs.
2. Access, add, update, and delete entries.
3. Use `keys()`, `values()`, `items()`, `get()`, `update()`, and `pop()`.
4. Build nested dictionaries.
5. Build a word-frequency counter and a student database.

---

## 11.2 What is a Dictionary?

**Simple definition:** A dictionary (`dict`) stores data as **key-value pairs** inside curly brackets `{ }`. You look up a value using its **key**, just like looking up a word in a real dictionary.

**Why we use it:** Fast lookup by name/ID instead of by position. A student record, a phone book, a product with its price, settings of an app.

Rules:
- Keys are **unique** (a repeated key replaces the older value).
- Keys must be **immutable** (str, int, float, tuple).
- Values can be anything.
- Dictionaries keep **insertion order** (Python 3.7+).
- Dictionaries are **mutable**.

### Creating dictionaries

```python
student = {"name": "Asha", "age": 20, "course": "CSE"}
empty = {}
from_pairs = dict([("a", 1), ("b", 2)])
from_keywords = dict(x=10, y=20)
from_keys = dict.fromkeys(["a", "b", "c"], 0)

print(student)
print(empty, len(empty))
print(from_pairs)
print(from_keywords)
print(from_keys)
print(type(student))
```

**Output:**
```
{'name': 'Asha', 'age': 20, 'course': 'CSE'}
{} 0
{'a': 1, 'b': 2}
{'x': 10, 'y': 20}
{'a': 0, 'b': 0, 'c': 0}
<class 'dict'>
```

### A repeated key keeps the last value

```python
d = {"a": 1, "a": 2}
print(d)
```

**Output:**
```
{'a': 2}
```

---

## 11.3 Accessing Values

```python
student = {"name": "Asha", "age": 20, "course": "CSE"}

print(student["name"])
print(student.get("age"))
print(student.get("phone"))
print(student.get("phone", "Not available"))
print("name" in student)
print("phone" in student)
```

**Output:**
```
Asha
20
None
Not available
True
False
```

### `[]` vs `get()`

| Point | `d[key]` | `d.get(key, default)` |
|-------|----------|----------------------|
| Key missing | Raises `KeyError` | Returns `None` or the default |
| Use when | You are sure the key exists | The key may be missing |

```python
student = {"name": "Asha"}
print(student["phone"])
```

**Output (error):**
```
KeyError: 'phone'
```

---

## 11.4 Adding and Updating Entries

```python
person = {"name": "Ravi", "age": 25}

person["city"] = "Pune"
print(person)

person["age"] = 26
print(person)

person.update({"age": 27, "job": "Engineer"})
print(person)

person.update(email="ravi@example.com")
print(person)

print(person.setdefault("country", "India"))
print(person.setdefault("name", "Other"))
print(person)
```

**Output:**
```
{'name': 'Ravi', 'age': 25, 'city': 'Pune'}
{'name': 'Ravi', 'age': 26, 'city': 'Pune'}
{'name': 'Ravi', 'age': 27, 'city': 'Pune', 'job': 'Engineer'}
{'name': 'Ravi', 'age': 27, 'city': 'Pune', 'job': 'Engineer', 'email': 'ravi@example.com'}
India
Ravi
{'name': 'Ravi', 'age': 27, 'city': 'Pune', 'job': 'Engineer', 'email': 'ravi@example.com', 'country': 'India'}
```

- `d[key] = value` adds the key if new, or updates it if it exists.
- `update()` merges another dictionary (or keyword arguments) into this one.
- `setdefault(key, default)` returns the value if the key exists, otherwise adds the key with the default.

### Merging with `|` (Python 3.9+)

```python
a = {"x": 1, "y": 2}
b = {"y": 99, "z": 3}
print(a | b)
```

**Output:**
```
{'x': 1, 'y': 99, 'z': 3}
```

---

## 11.5 Deleting Entries

| Tool | What it does |
|------|--------------|
| `pop(key)` | Remove the key and **return** its value (error if missing, unless a default is given) |
| `popitem()` | Remove and return the **last** inserted pair |
| `del d[key]` | Delete the key |
| `clear()` | Remove everything |

```python
data = {"a": 1, "b": 2, "c": 3, "d": 4}

print(data.pop("a"))
print(data)

print(data.pop("zzz", "not found"))

print(data.popitem())
print(data)

del data["b"]
print(data)

data.clear()
print(data)
```

**Output:**
```
1
{'b': 2, 'c': 3, 'd': 4}
not found
('d', 4)
{'b': 2, 'c': 3}
{'c': 3}
{}
```

---

## 11.6 `keys()`, `values()`, `items()`

```python
marks = {"Maths": 90, "Physics": 85, "Chemistry": 78}

print(marks.keys())
print(marks.values())
print(marks.items())

print(list(marks.keys()))
print(sum(marks.values()))
print(max(marks.values()))
```

**Output:**
```
dict_keys(['Maths', 'Physics', 'Chemistry'])
dict_values([90, 85, 78])
dict_items([('Maths', 90), ('Physics', 85), ('Chemistry', 78)])
['Maths', 'Physics', 'Chemistry']
253
90
```

These return **views**, which update automatically if the dictionary changes. Convert with `list()` if you need a list.

---

## 11.7 Dictionary Iteration

```python
marks = {"Maths": 90, "Physics": 85, "Chemistry": 78}

for key in marks:
    print(key)

for value in marks.values():
    print(value)

for subject, score in marks.items():
    print(f"{subject}: {score}")
```

**Output:**
```
Maths
Physics
Chemistry
90
85
78
Maths: 90
Physics: 85
Chemistry: 78
```

### Sorting a dictionary

```python
marks = {"Maths": 90, "Physics": 85, "Chemistry": 78}

print(sorted(marks))
print(sorted(marks.items(), key=lambda item: item[1]))
print(dict(sorted(marks.items(), key=lambda item: item[1], reverse=True)))
print(max(marks, key=marks.get))
```

**Output:**
```
['Chemistry', 'Maths', 'Physics']
[('Chemistry', 78), ('Physics', 85), ('Maths', 90)]
{'Maths': 90, 'Physics': 85, 'Chemistry': 78}
Maths
```

(`lambda` is explained on Day 13. Here `key=lambda item: item[1]` sorts by the value.)

### Removing items while looping is not allowed

```python
d = {"a": 1, "b": 2}
for k in d:
    del d[k]
```

**Output (error):**
```
RuntimeError: dictionary changed size during iteration
```

Loop over `list(d)` or build a new dictionary instead.

---

## 11.8 Nested Dictionaries

A dictionary can hold other dictionaries.

```python
students = {
    101: {"name": "Asha", "marks": {"Maths": 90, "Physics": 85}},
    102: {"name": "Ravi", "marks": {"Maths": 75, "Physics": 80}},
}

print(students[101]["name"])
print(students[102]["marks"]["Physics"])

students[101]["marks"]["Chemistry"] = 88
students[103] = {"name": "Meera", "marks": {}}

for roll, info in students.items():
    print(roll, info["name"], info["marks"])
```

**Output:**
```
Asha
80
101 Asha {'Maths': 90, 'Physics': 85, 'Chemistry': 88}
102 Ravi {'Maths': 75, 'Physics': 80}
103 Meera {}
```

---

## 11.9 Word Frequency Counter

**Goal:** Count how many times each word appears in a text.

```python
text = "the quick brown fox jumps over the lazy dog the end"
words = text.split()

frequency = {}
for word in words:
    frequency[word] = frequency.get(word, 0) + 1

print(frequency)
```

**Output:**
```
{'the': 3, 'quick': 1, 'brown': 1, 'fox': 1, 'jumps': 1, 'over': 1, 'lazy': 1, 'dog': 1, 'end': 1}
```

**Step-by-step:** For each word, `frequency.get(word, 0)` gives the old count (0 if new). We add 1 and store it back.

### Show the most common words

```python
text = "the quick brown fox jumps over the lazy dog the end"
frequency = {}
for word in text.split():
    frequency[word] = frequency.get(word, 0) + 1

ranked = sorted(frequency.items(), key=lambda item: item[1], reverse=True)
for word, count in ranked[:3]:
    print(f"{word:6} {count}")
```

**Output:**
```
the    3
quick  1
brown  1
```

### With `collections.Counter`

```python
from collections import Counter

counts = Counter("the quick brown fox jumps over the lazy dog the end".split())
print(counts.most_common(2))
```

**Output:**
```
[('the', 3), ('quick', 1)]
```

### Cleaning punctuation and case

```python
text = "Python is great. Python is easy! Is Python fun?"
cleaned = ""
for ch in text.lower():
    if ch.isalpha() or ch == " ":
        cleaned += ch

frequency = {}
for word in cleaned.split():
    frequency[word] = frequency.get(word, 0) + 1
print(frequency)
```

**Output:**
```
{'python': 3, 'is': 3, 'great': 1, 'easy': 1, 'fun': 1}
```

---

## 11.10 Student Database Example

```python
students = {}

def add_student(roll, name, marks):
    students[roll] = {"name": name, "marks": marks}

add_student(1, "Asha", [90, 85, 88])
add_student(2, "Ravi", [70, 65, 80])
add_student(3, "Meera", [95, 92, 98])

print("Roll  Name    Average")
for roll, info in students.items():
    average = sum(info["marks"]) / len(info["marks"])
    print(f"{roll:<5} {info['name']:<7} {average:.1f}")

topper = max(students, key=lambda r: sum(students[r]["marks"]))
print("Topper:", students[topper]["name"])

if 2 in students:
    students[2]["marks"].append(75)
    print(students[2])

del students[1]
print(list(students))
```

**Output:**
```
Roll  Name    Average
1     Asha    87.7
2     Ravi    71.7
3     Meera   95.0
Topper: Meera
{'name': 'Ravi', 'marks': [70, 65, 80, 75]}
[2, 3]
```

---

## 11.11 Dictionary vs List

| Point | List | Dictionary |
|-------|------|------------|
| Access by | Position (index) | Key |
| Lookup speed | O(n) to search by value | O(1) average by key |
| Order | Ordered | Insertion-ordered |
| Duplicates | Items can repeat | Keys are unique |
| Best for | Sequences of similar items | Records / mappings |

---

## 11.12 Common Mistakes (Day 11)

| Mistake | Problem | Fix |
|---------|---------|-----|
| `d["x"]` on a missing key | `KeyError` | `d.get("x")` or check `in` |
| Using a list as a key | `TypeError: unhashable` | Use a tuple |
| Changing a dict while looping | `RuntimeError` | Loop over `list(d)` |
| Expecting `d.keys()` to be a list | It is a view | `list(d.keys())` |
| Duplicate keys in one literal | Last one wins silently | Keep keys unique |
| `for k, v in d:` | Gets only keys → unpack error | `for k, v in d.items():` |
| Confusing `{}` with a set | `{}` is an empty dict | `set()` for sets |
| Using `d.has_key()` | Removed in Python 3 | `key in d` |

## 11.13 Day 11 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | Are dictionaries ordered? | Yes, they keep insertion order since Python 3.7. |
| 2 | What can be a dictionary key? | Any hashable (immutable) object: str, int, float, tuple of hashables. |
| 3 | `d[key]` vs `d.get(key)`? | `[]` raises `KeyError` if missing; `get` returns `None` or a default. |
| 4 | How do you merge two dictionaries? | `a.update(b)` (in place) or `a | b` (new dict, 3.9+). |
| 5 | How do you loop over keys and values? | `for k, v in d.items():`. |
| 6 | What does `setdefault()` do? | Returns the value for a key, adding it with a default if absent. |
| 7 | Time complexity of dictionary lookup? | O(1) on average (hash table). |
| 8 | How do you delete a key safely? | `d.pop(key, None)`. |
| 9 | How do you sort a dictionary by value? | `dict(sorted(d.items(), key=lambda x: x[1]))`. |
| 10 | What is a dict comprehension? | A short way to build a dict: `{k: v for ...}` (Day 15). |

## 11.14 Day 11 Practice Questions

1. What is `{"a": 1, "b": 2}["b"]`?
2. What does `{"a": 1}.get("z", 0)` return?
3. What is `len({"a": 1, "a": 2, "b": 3})`?
4. What does `list({"x": 1, "y": 2})` return?
5. What is the output? `d = {"a": 1}; d.update({"b": 2}); print(d)`
6. What does `dict.fromkeys("ab", 0)` produce?
7. Why does `{[1, 2]: "a"}` fail?

### Answers (Day 11 Practice Questions)

1. `2`.
2. `0`.
3. `2`. The key `"a"` is repeated, so there are two keys: `"a"` and `"b"`.
4. `['x', 'y']`. Looping/`list()` gives the keys.
5. `{'a': 1, 'b': 2}`.
6. `{'a': 0, 'b': 0}`.
7. A list is mutable and unhashable, so it cannot be a key.

## 11.15 Day 11 Coding Exercises

### Exercise 1: Invert a dictionary (swap keys and values)

```python
original = {"a": 1, "b": 2, "c": 3}
inverted = {}
for key, value in original.items():
    inverted[value] = key
print(inverted)
```

**Output:**
```
{1: 'a', 2: 'b', 3: 'c'}
```

### Exercise 2: Group words by their first letter

```python
words = ["apple", "avocado", "banana", "blueberry", "cherry"]
groups = {}
for word in words:
    first = word[0]
    if first not in groups:
        groups[first] = []
    groups[first].append(word)
print(groups)
```

**Output:**
```
{'a': ['apple', 'avocado'], 'b': ['banana', 'blueberry'], 'c': ['cherry']}
```

### Exercise 3: Find the student with the highest marks

```python
marks = {"Asha": 92, "Ravi": 85, "Meera": 97, "Dev": 78}
best = max(marks, key=marks.get)
print(best, marks[best])
```

**Output:**
```
Meera 97
```

### Exercise 4: Character frequency using a dictionary

```python
text = "mississippi"
freq = {}
for ch in text:
    freq[ch] = freq.get(ch, 0) + 1
print(freq)
```

**Output:**
```
{'m': 1, 'i': 4, 's': 4, 'p': 2}
```

### Exercise 5 (Bonus): Phone book lookup loop (sample run)

```python
phone_book = {"asha": "98765", "ravi": "91234"}

while True:
    name = input("Name to search (or 'quit'): ").strip().lower()
    if name == "quit":
        break
    print(phone_book.get(name, "Not found"))
```

**Sample run:**
```
Name to search (or 'quit'): Asha
98765
Name to search (or 'quit'): Zoya
Not found
Name to search (or 'quit'): quit
```

## 11.16 Day 11 Revision Summary

- A dict stores key-value pairs: `{"name": "Asha"}`. Keys are unique and hashable.
- Read with `d[key]` or `d.get(key, default)`. Add/update with `d[key] = value` or `update()`.
- Delete with `pop`, `popitem`, `del`, `clear`.
- Loop with `.items()`. `keys()`, `values()`, `items()` return live views.
- Nested dictionaries model records. Word frequency: `d[w] = d.get(w, 0) + 1`.

## 11.17 Day 11 Daily Quiz

1. `{"a": 1}.keys()` → ? (`dict_keys(['a'])`)
2. Which method returns pairs? (`items()`)
3. `"a" in {"a": 1}` → ? (`True`)
4. What does `pop("k")` return? (the removed value)
5. Can a dict key be a list? (No)

## 11.18 Day 11 Checkpoint Test

1. Create a dictionary of three products and prices. Print the total price.
2. Write code that counts how many times each letter appears in `"hello world"` (ignore spaces).
3. Explain the difference between `d["x"]` and `d.get("x")`.

## 11.19 Expected Learning Outcome

You can model records and lookups with dictionaries, loop over them, nest them, and count or group data with them.

---

# DAY 12: FUNCTIONS

## 12.1 Learning Objectives

1. Define and call functions.
2. Use parameters and arguments (positional, keyword, default).
3. Return values and understand `print()` vs `return`.
4. Understand local and global scope.
5. Write reusable functions for practical programs.

---

## 12.2 What is a Function?

**Simple definition:** A function is a **named block of code** that does one job. You write it once and use it many times.

**Why we use it:**
- **Reuse:** write once, call many times.
- **Organisation:** break a big problem into small pieces.
- **Readability:** `calculate_tax(price)` is clearer than ten lines of maths.
- **Testing and fixing:** fix a bug in one place.

You have already used built-in functions such as `print()`, `len()`, and `input()`. Now you will create your own.

---

## 12.3 Defining and Calling Functions

**Syntax:**

```python
def function_name(parameters):
    """Optional docstring: what the function does."""
    # body (indented)
    return value        # optional
```

- `def` is the keyword that defines a function.
- The name follows the same rules as variable names (`snake_case`).
- The body must be indented.
- Defining a function does **not** run it. You must **call** it.

```python
def greet():
    print("Hello! Welcome to Python.")

greet()
greet()
```

**Output:**
```
Hello! Welcome to Python.
Hello! Welcome to Python.
```

**Explanation:** `def greet():` creates the function. Each `greet()` call runs the body once.

### Calling before defining

```python
say_hi()

def say_hi():
    print("Hi")
```

**Output (error):**
```
NameError: name 'say_hi' is not defined
```

Python reads top to bottom, so define a function **before** you call it.

---

## 12.4 Parameters and Arguments

| Term | Meaning | Where |
|------|---------|-------|
| **Parameter** | Variable name in the function definition | `def greet(name):` |
| **Argument** | The actual value you pass | `greet("Asha")` |

```python
def greet(name):
    print(f"Hello, {name}!")

greet("Asha")
greet("Ravi")
```

**Output:**
```
Hello, Asha!
Hello, Ravi!
```

### Several parameters

```python
def add(a, b):
    print(a + b)

add(5, 3)
add(2.5, 4)
add("Py", "thon")
```

**Output:**
```
8
6.5
Python
```

The same function works with different types (Python is dynamically typed).

### Wrong number of arguments

```python
def add(a, b):
    return a + b

add(1)
```

**Output (error):**
```
TypeError: add() missing 1 required positional argument: 'b'
```

---

## 12.5 Positional Arguments

Values are matched to parameters **by position**: first value to first parameter, and so on.

```python
def student_info(name, age, city):
    print(f"{name}, {age} years, {city}")

student_info("Asha", 20, "Pune")
student_info("Pune", 20, "Asha")
```

**Output:**
```
Asha, 20 years, Pune
Pune, 20 years, Asha
```

The order matters. The second call mixes up the data.

---

## 12.6 Keyword Arguments

You can name the parameter when calling. The order then does not matter.

```python
def student_info(name, age, city):
    print(f"{name}, {age} years, {city}")

student_info(city="Pune", name="Asha", age=20)
student_info("Ravi", city="Delhi", age=22)
```

**Output:**
```
Asha, 20 years, Pune
Ravi, 22 years, Delhi
```

**Rule:** positional arguments must come **before** keyword arguments.

```python
student_info(name="Asha", 20, "Pune")
```

**Output (error):**
```
SyntaxError: positional argument follows keyword argument
```

---

## 12.7 Default Arguments

A parameter can have a **default value** that is used when you do not pass one.

```python
def greet(name, greeting="Hello"):
    print(f"{greeting}, {name}!")

greet("Asha")
greet("Ravi", "Good morning")
greet("Meera", greeting="Namaste")
```

**Output:**
```
Hello, Asha!
Good morning, Ravi!
Namaste, Meera!
```

Parameters with defaults must come **after** those without defaults.

```python
def power(base, exponent=2):
    return base ** exponent

print(power(5))
print(power(2, 10))
print(power(exponent=3, base=4))
```

**Output:**
```
25
1024
64
```

### The mutable default argument trap

```python
def add_item(item, items=[]):
    items.append(item)
    return items

print(add_item("a"))
print(add_item("b"))
```

**Output:**
```
['a']
['a', 'b']
```

The default list is created **once** when the function is defined and shared by every call. The safe pattern:

```python
def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(add_item("a"))
print(add_item("b"))
```

**Output:**
```
['a']
['b']
```

---

## 12.8 The `return` Statement

`return` sends a value **back** to the caller and **ends** the function immediately.

```python
def square(n):
    return n * n

result = square(6)
print(result)
print(square(3) + square(4))
```

**Output:**
```
36
25
```

### Returning multiple values

```python
def stats(numbers):
    return min(numbers), max(numbers), sum(numbers) / len(numbers)

low, high, avg = stats([4, 8, 6, 2])
print(low, high, avg)
```

**Output:**
```
2 8 5.0
```

Python actually returns **one tuple**, which is unpacked into three variables.

### Early return

```python
def check_age(age):
    if age < 0:
        return "Invalid age"
    if age >= 18:
        return "Adult"
    return "Minor"

print(check_age(-5))
print(check_age(25))
print(check_age(10))
```

**Output:**
```
Invalid age
Adult
Minor
```

### A function without `return` gives `None`

```python
def hello():
    print("Hello")

x = hello()
print(x)
```

**Output:**
```
Hello
None
```

---

## 12.9 `print()` vs `return`

| Point | `print()` | `return` |
|-------|-----------|----------|
| Purpose | Shows text on screen | Gives a value back to the caller |
| Can the result be reused? | No | Yes: store it, calculate with it |
| Ends the function? | No | Yes |
| What the caller gets | `None` | The returned value |
| Use for | Messages to the user | Results of calculations |

```python
def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

x = add_print(2, 3)
y = add_return(2, 3)
print("x =", x)
print("y =", y)
print(add_return(2, 3) * 10)
```

**Output:**
```
5
x = None
y = 5
50
```

**Rule of thumb:** Let functions `return` results, and let the **calling code** decide whether to print.

---

## 12.10 Docstrings and Type Hints

A **docstring** describes the function. It is the first string inside the body.

```python
def area_of_rectangle(length: float, width: float) -> float:
    """Return the area of a rectangle."""
    return length * width

print(area_of_rectangle(4, 5))
print(area_of_rectangle.__doc__)
```

**Output:**
```
20
Return the area of a rectangle.
```

Type hints (`length: float`, `-> float`) document the expected types. Python does not enforce them, but editors and tools use them.

---

## 12.11 Local and Global Scope

**Scope** is the area of the program where a variable can be used.

| Scope | Where created | Visible |
|-------|---------------|---------|
| **Local** | Inside a function | Only inside that function |
| **Global** | At the top level of the file | Everywhere in the file |

```python
x = 10                # global

def show():
    y = 5             # local
    print("Inside:", x, y)

show()
print("Outside:", x)
print(y)
```

**Output (error after the first two lines):**
```
Inside: 10 5
Outside: 10
NameError: name 'y' is not defined
```

### Local variables hide global ones

```python
count = 100

def change():
    count = 5
    print("Inside:", count)

change()
print("Outside:", count)
```

**Output:**
```
Inside: 5
Outside: 100
```

The `count` inside the function is a **new local variable**. The global one is unchanged.

### The `global` keyword

To change a global variable inside a function, declare it `global`.

```python
counter = 0

def increment():
    global counter
    counter += 1

increment()
increment()
print(counter)
```

**Output:**
```
2
```

Without `global`, `counter += 1` raises `UnboundLocalError`. Use global variables rarely; passing arguments and returning values is cleaner.

### The LEGB rule (how Python finds a name)

Python searches in this order:

1. **L**ocal (inside the current function)
2. **E**nclosing (inside outer functions)
3. **G**lobal (module level)
4. **B**uilt-in (`len`, `print`, ...)

### `nonlocal` (nested functions)

```python
def outer():
    total = 0
    def add(n):
        nonlocal total
        total += n
        return total
    add(5)
    return add(10)

print(outer())
```

**Output:**
```
15
```

`nonlocal` lets the inner function change a variable of the enclosing function.

---

## 12.12 Reusable Functions and Practical Programs

### Example 1: Is a number prime?

```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

print([n for n in range(1, 21) if is_prime(n)])
```

**Output:**
```
[2, 3, 5, 7, 11, 13, 17, 19]
```

(The `[ ... for ... if ...]` form is a list comprehension, explained on Day 15. It builds a list of numbers where `is_prime(n)` is true.)

### Example 2: Grade calculator

```python
def get_grade(percentage):
    if percentage >= 90:
        return "A+"
    elif percentage >= 80:
        return "A"
    elif percentage >= 70:
        return "B"
    elif percentage >= 60:
        return "C"
    elif percentage >= 50:
        return "D"
    return "F"

for score in (95, 82, 64, 30):
    print(score, get_grade(score))
```

**Output:**
```
95 A+
82 A
64 C
30 F
```

### Example 3: Temperature converter

```python
def celsius_to_fahrenheit(c):
    return c * 9 / 5 + 32

def fahrenheit_to_celsius(f):
    return (f - 32) * 5 / 9

print(celsius_to_fahrenheit(100))
print(round(fahrenheit_to_celsius(98.6), 1))
```

**Output:**
```
212.0
37.0
```

### Example 4: Factorial with a loop

```python
def factorial(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

print(factorial(5))
print(factorial(0))
print(factorial(10))
```

**Output:**
```
120
1
3628800
```

### Example 5: Count vowels in text

```python
def count_vowels(text):
    count = 0
    for ch in text.lower():
        if ch in "aeiou":
            count += 1
    return count

print(count_vowels("Python Programming"))
```

**Output:**
```
4
```

### Example 6: Simple interest with defaults

```python
def simple_interest(principal, rate=5, years=1):
    return principal * rate * years / 100

print(simple_interest(10000))
print(simple_interest(10000, 8, 2))
print(simple_interest(10000, years=3))
```

**Output:**
```
500.0
1600.0
1500.0
```

### Example 7: A function that calls other functions

```python
def square(n):
    return n * n

def sum_of_squares(a, b):
    return square(a) + square(b)

def hypotenuse(a, b):
    return sum_of_squares(a, b) ** 0.5

print(hypotenuse(3, 4))
```

**Output:**
```
5.0
```

### Best practices for writing functions

- One function, one job.
- Use clear verb-based names: `calculate_total`, `is_valid_email`.
- Keep functions short.
- Return results instead of printing them inside (when you want to reuse them).
- Write a one-line docstring.
- Avoid changing global variables.

---

## 12.13 Common Mistakes (Day 12)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Forgetting the parentheses: `greet` | Does not call the function | `greet()` |
| Using `print` when you need `return` | Caller gets `None` | `return` the value |
| Calling before defining | `NameError` | Define first |
| Mutable default `items=[]` | Shared between calls | `items=None` |
| Wrong number of arguments | `TypeError` | Check the signature |
| Expecting a local variable outside the function | `NameError` | Return it |
| Modifying a global without `global` | `UnboundLocalError` | Use `global` or return a value |
| Code after `return` | Never runs | Move it before |
| Forgetting the colon after `def ...()` | `SyntaxError` | Add `:` |

## 12.14 Day 12 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is a function? | A reusable named block of code that can take inputs and return an output. |
| 2 | Parameter vs argument? | A parameter is the name in the definition; an argument is the value passed in the call. |
| 3 | What does a function return if there is no `return`? | `None`. |
| 4 | What is the LEGB rule? | Local, Enclosing, Global, Built-in: the order Python searches for names. |
| 5 | What is the mutable default argument problem? | A default list/dict is created once and shared by all calls. Use `None` and create inside. |
| 6 | Can a function return multiple values? | Yes, as a tuple. |
| 7 | `print()` vs `return`? | `print` shows output; `return` hands a value back to the caller. |
| 8 | What does the `global` keyword do? | Lets a function assign to a module-level variable. |
| 9 | Are Python functions objects? | Yes. They can be assigned to variables and passed around (Day 13). |
| 10 | What is a docstring? | A string at the start of a function describing it; accessible via `__doc__` or `help()`. |

## 12.15 Day 12 Practice Questions

1. What is the output? `def f(x): return x * 2` then `print(f(f(3)))`
2. What does a function return if it has only `print()` inside?
3. What is wrong with `def f(a=1, b):`?
4. What is printed? `x = 5; def g(): x = 10; g(); print(x)` (assume `g()` is called)
5. How do you call `power(base, exponent)` using keyword arguments?
6. What is the output? `def f(): return 1, 2` then `print(type(f()))`
7. Why should you avoid `def f(items=[])`?
8. Where does a `return` statement end a function?

### Answers (Day 12 Practice Questions)

1. `12`. `f(3)` is 6, and `f(6)` is 12.
2. `None`.
3. A parameter with a default (`a=1`) cannot come before one without a default (`b`). Python raises `SyntaxError`.
4. `5`. The `x` inside `g` is local.
5. `power(base=2, exponent=3)`.
6. `<class 'tuple'>`.
7. The default list is shared between calls and keeps old data. Use `items=None`.
8. It ends the function immediately at that line; code after it does not run.

## 12.16 Day 12 Coding Exercises

### Exercise 1: Function to check even or odd

```python
def is_even(n):
    return n % 2 == 0

print(is_even(10))
print(is_even(7))
```

**Output:**
```
True
False
```

### Exercise 2: Largest of three numbers

```python
def largest(a, b, c):
    if a >= b and a >= c:
        return a
    if b >= c:
        return b
    return c

print(largest(4, 9, 2))
print(largest(7, 7, 1))
```

**Output:**
```
9
7
```

### Exercise 3: Palindrome function

```python
def is_palindrome(text):
    cleaned = "".join(ch.lower() for ch in text if ch.isalnum())
    return cleaned == cleaned[::-1]

print(is_palindrome("Race car"))
print(is_palindrome("Python"))
```

**Output:**
```
True
False
```

### Exercise 4: Fibonacci list

```python
def fibonacci(n):
    series = []
    a, b = 0, 1
    for _ in range(n):
        series.append(a)
        a, b = b, a + b
    return series

print(fibonacci(10))
```

**Output:**
```
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

### Exercise 5: Simple bank functions with a global balance

```python
balance = 1000

def deposit(amount):
    global balance
    balance += amount
    return balance

def withdraw(amount):
    global balance
    if amount > balance:
        return "Insufficient funds"
    balance -= amount
    return balance

print(deposit(500))
print(withdraw(200))
print(withdraw(5000))
```

**Output:**
```
1500
1300
Insufficient funds
```

### Exercise 6 (Bonus): Count words

```python
def word_count(sentence):
    return len(sentence.split())

print(word_count("Functions make code reusable"))
```

**Output:**
```
4
```

## 12.17 Day 12 Revision Summary

- `def name(params):` defines; `name(args)` calls.
- Parameters are in the definition; arguments are in the call. Types: positional, keyword, default.
- `return` gives a value back and stops the function; no `return` means `None`.
- Return many values as a tuple.
- Local variables live inside the function; use `global`/`nonlocal` carefully. LEGB order.
- Avoid mutable defaults; use `None`.

## 12.18 Day 12 Daily Quiz

1. Which keyword defines a function? (`def`)
2. What does `def f(): pass` return when called? (`None`)
3. `def f(a, b=2): return a + b` → `f(3)` gives? (`5`)
4. Which scope is checked first? (Local)
5. What does `return 1, 2` produce? (a tuple `(1, 2)`)

## 12.19 Day 12 Checkpoint Test

1. Write a function `rectangle_area(length, width=1)` and call it three ways.
2. Write a function that returns both the sum and the product of two numbers.
3. Explain why `print(add(2, 3))` can print `None` for a badly written `add`.

## 12.20 Expected Learning Outcome

You can break programs into reusable functions with clear inputs and outputs, and avoid common scope and default-argument bugs.

---

# DAY 13: ADVANCED FUNCTION BASICS

## 13.1 Learning Objectives

1. Accept any number of arguments with `*args` and `**kwargs`.
2. Write `lambda` functions.
3. Understand and write recursive functions.
4. Use functions as values and arguments; know `map`, `filter`, and `sorted(key=...)`.

---

## 13.2 `*args`: Any Number of Positional Arguments

**Simple definition:** `*args` collects extra positional arguments into a **tuple**.

**Why we use it:** When you do not know in advance how many values will be passed (sum of any amount of numbers, a flexible `print`).

```python
def total(*args):
    print(args)
    return sum(args)

print(total(1, 2, 3))
print(total(10, 20))
print(total())
```

**Output:**
```
(1, 2, 3)
6
(10, 20)
30
()
0
```

The name `args` is a convention. The `*` is what matters.

### Mix normal parameters with `*args`

```python
def show(title, *items):
    print(title)
    for item in items:
        print(" -", item)

show("Fruits", "apple", "banana", "cherry")
```

**Output:**
```
Fruits
 - apple
 - banana
 - cherry
```

### Unpacking a list into arguments

```python
def add3(a, b, c):
    return a + b + c

numbers = [1, 2, 3]
print(add3(*numbers))
```

**Output:**
```
6
```

---

## 13.3 `**kwargs`: Any Number of Keyword Arguments

**Simple definition:** `**kwargs` collects extra keyword arguments into a **dictionary**.

```python
def profile(**kwargs):
    print(kwargs)
    for key, value in kwargs.items():
        print(f"{key}: {value}")

profile(name="Asha", age=20, city="Pune")
```

**Output:**
```
{'name': 'Asha', 'age': 20, 'city': 'Pune'}
name: Asha
age: 20
city: Pune
```

### Parameter order

The correct order in a definition is:

```
def f(normal, default=value, *args, **kwargs):
```

```python
def demo(a, b=2, *args, **kwargs):
    print(a, b, args, kwargs)

demo(1)
demo(1, 5, 6, 7, x=10, y=20)
```

**Output:**
```
1 2 () {}
1 5 (6, 7) {'x': 10, 'y': 20}
```

### Unpacking a dictionary into keyword arguments

```python
def introduce(name, age):
    return f"{name} is {age}"

data = {"name": "Ravi", "age": 25}
print(introduce(**data))
```

**Output:**
```
Ravi is 25
```

### `*args` vs `**kwargs`

| Point | `*args` | `**kwargs` |
|-------|---------|------------|
| Collects | Extra positional arguments | Extra keyword arguments |
| Stored as | tuple | dict |
| Call example | `f(1, 2, 3)` | `f(a=1, b=2)` |
| Unpack in a call | `f(*my_list)` | `f(**my_dict)` |

### Real-world use: a flexible logger

```python
def log(message, *tags, **details):
    line = message
    if tags:
        line += " [" + ", ".join(tags) + "]"
    for key, value in details.items():
        line += f" {key}={value}"
    print(line)

log("Login")
log("Login", "auth", "info", user="asha", ip="10.0.0.1")
```

**Output:**
```
Login
Login [auth, info] user=asha ip=10.0.0.1
```

---

## 13.4 Lambda Functions

**Simple definition:** A lambda is a **small, anonymous (nameless) function written in one line**.

**Syntax:** `lambda parameters: expression`

The expression's value is returned automatically.

```python
square = lambda x: x * x
add = lambda a, b: a + b
greet = lambda name: f"Hello, {name}!"

print(square(5))
print(add(3, 4))
print(greet("Asha"))
```

**Output:**
```
25
7
Hello, Asha!
```

### Equivalent `def`

```python
def square(x):
    return x * x
```

### Where lambdas are useful: as short arguments

```python
students = [("Asha", 92), ("Ravi", 85), ("Meera", 97)]

students.sort(key=lambda s: s[1])
print(students)

print(max(students, key=lambda s: s[1]))
print(sorted(["banana", "kiwi", "apple"], key=lambda w: len(w)))
```

**Output:**
```
[('Ravi', 85), ('Asha', 92), ('Meera', 97)]
('Meera', 97)
['kiwi', 'apple', 'banana']
```

### Lambda with a condition

```python
grade = lambda m: "Pass" if m >= 40 else "Fail"
print(grade(75), grade(30))
```

**Output:**
```
Pass Fail
```

**When not to use lambda:** if the logic needs several lines or a clear name, use `def`. Assigning a lambda to a name (like `square`) is fine to learn, but PEP 8 recommends `def` for named functions.

| Point | `def` | `lambda` |
|-------|-------|----------|
| Has a name | Yes | No (anonymous) |
| Body | Many statements | One expression only |
| `return` keyword | Needed | Not allowed (implicit) |
| Best for | Reusable, readable logic | Short throwaway functions |

---

## 13.5 Recursion

**Simple definition:** Recursion is when a function **calls itself** to solve a smaller version of the same problem.

Every recursive function needs:

1. **Base case:** a simple situation that stops the recursion.
2. **Recursive case:** the function calls itself with a smaller input, moving towards the base case.

Without a base case, the function calls itself forever and Python raises `RecursionError`.

### Recursive factorial

`n! = n × (n-1)!`, and `0! = 1`.

```python
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```

**Output:**
```
120
```

**How it runs (the call stack):**

```
factorial(5)
= 5 * factorial(4)
= 5 * (4 * factorial(3))
= 5 * (4 * (3 * factorial(2)))
= 5 * (4 * (3 * (2 * factorial(1))))
= 5 * (4 * (3 * (2 * (1 * factorial(0)))))
= 5 * (4 * (3 * (2 * (1 * 1))))
= 120
```

The calls go down to the base case, then the answers come back up.

### Recursive sum of a list

```python
def list_sum(numbers):
    if not numbers:
        return 0
    return numbers[0] + list_sum(numbers[1:])

print(list_sum([1, 2, 3, 4]))
```

**Output:**
```
10
```

### Countdown

```python
def countdown(n):
    if n == 0:
        print("Liftoff!")
        return
    print(n)
    countdown(n - 1)

countdown(3)
```

**Output:**
```
3
2
1
Liftoff!
```

### Recursive Fibonacci

`fib(0) = 0`, `fib(1) = 1`, `fib(n) = fib(n-1) + fib(n-2)`.

```python
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

print([fib(i) for i in range(10)])
```

**Output:**
```
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

**Problem:** this version repeats the same calculations again and again. `fib(5)` calls `fib(3)` twice, `fib(2)` three times, and so on. For `fib(40)` it is very slow (it has exponential time, O(2ⁿ)).

### Speed it up with memoization

Memoization means **remembering results** that were already calculated.

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(50))
```

**Output:**
```
12586269025
```

(`@lru_cache` is a decorator; decorators are covered on Day 23.)

### Other classic recursive functions

```python
def power(base, exp):
    if exp == 0:
        return 1
    return base * power(base, exp - 1)

def reverse_string(s):
    if len(s) <= 1:
        return s
    return reverse_string(s[1:]) + s[0]

def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)

print(power(2, 8))
print(reverse_string("python"))
print(gcd(48, 18))
```

**Output:**
```
256
nohtyp
6
```

### Recursion depth

```python
import sys
print(sys.getrecursionlimit())
```

**Output:**
```
1000
```

Python limits recursion depth (about 1000 by default) to protect memory. Very deep problems should use loops.

### Recursion vs loop

| Point | Recursion | Loop |
|-------|-----------|------|
| Code | Often shorter and elegant for trees and divide-and-conquer | Usually simple and fast |
| Memory | Uses a stack frame per call | Constant memory |
| Risk | `RecursionError` for deep calls | None |
| Good for | Trees, nested data, backtracking, math definitions | Simple repetition |

---

## 13.6 Higher-Order Functions

**Simple definition:** A higher-order function **takes a function as an argument** or **returns a function**.

This works because functions in Python are **objects**: you can store them in variables, put them in lists, and pass them around.

### Functions as values

```python
def shout(text):
    return text.upper() + "!"

yell = shout
print(yell("hello"))
print(shout)
```

The second line prints something like `<function shout at 0x...>`. Here is the first line only:

**Output (first line):**
```
HELLO!
```

### Passing a function as an argument

```python
def apply_twice(func, value):
    return func(func(value))

def add_five(x):
    return x + 5

print(apply_twice(add_five, 10))
print(apply_twice(lambda x: x * 2, 3))
```

**Output:**
```
20
12
```

### A flexible calculator using a dictionary of functions

```python
def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

operations = {"+": add, "-": subtract, "*": multiply}

for symbol in operations:
    print(f"8 {symbol} 2 =", operations[symbol](8, 2))
```

**Output:**
```
8 + 2 = 10
8 - 2 = 6
8 * 2 = 16
```

### Returning a function

```python
def make_multiplier(n):
    def multiplier(x):
        return x * n
    return multiplier

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(10))
print(triple(10))
```

**Output:**
```
20
30
```

The inner function "remembers" `n`. This is called a **closure** (explained more on Day 23).

---

## 13.7 `map()`, `filter()`, and `sorted()`

### `map(function, iterable)`: transform every item

```python
numbers = [1, 2, 3, 4, 5]
squares = list(map(lambda x: x ** 2, numbers))
print(squares)

words = ["apple", "banana", "cherry"]
print(list(map(len, words)))
print(list(map(str.upper, words)))
```

**Output:**
```
[1, 4, 9, 16, 25]
[5, 6, 6]
['APPLE', 'BANANA', 'CHERRY']
```

### `filter(function, iterable)`: keep items where the function is true

```python
numbers = [1, 2, 3, 4, 5, 6, 7, 8]
evens = list(filter(lambda x: x % 2 == 0, numbers))
print(evens)

names = ["Asha", "", "Ravi", "", "Meera"]
print(list(filter(None, names)))
```

**Output:**
```
[2, 4, 6, 8]
['Asha', 'Ravi', 'Meera']
```

`filter(None, ...)` removes falsy items (empty strings, 0, None).

### `sorted(iterable, key=function)`

```python
people = [{"name": "Asha", "age": 25}, {"name": "Ravi", "age": 20}, {"name": "Meera", "age": 30}]
by_age = sorted(people, key=lambda p: p["age"])
print([p["name"] for p in by_age])
```

**Output:**
```
['Ravi', 'Asha', 'Meera']
```

### `functools.reduce`

`reduce` combines all items into **one** value.

```python
from functools import reduce

numbers = [1, 2, 3, 4, 5]
print(reduce(lambda a, b: a * b, numbers))
print(reduce(lambda a, b: a + b, numbers))
```

**Output:**
```
120
15
```

### Chaining: sum of squares of even numbers

```python
numbers = range(1, 11)
result = sum(map(lambda x: x * x, filter(lambda x: x % 2 == 0, numbers)))
print(result)
```

**Output:**
```
220
```

Calculation: `4 + 16 + 36 + 64 + 100 = 220`. Day 15 shows a more readable way using comprehensions.

---

## 13.8 Practical Examples

### Example 1: Average of any number of marks

```python
def average(*marks):
    if not marks:
        return 0
    return sum(marks) / len(marks)

print(average(80, 90, 70))
print(average(95))
print(average())
```

**Output:**
```
80.0
95.0
0
```

### Example 2: Build an HTML tag with attributes

```python
def make_tag(tag, content, **attrs):
    attributes = "".join(f' {k}="{v}"' for k, v in attrs.items())
    return f"<{tag}{attributes}>{content}</{tag}>"

print(make_tag("p", "Hello"))
print(make_tag("a", "Click", href="https://example.com", target="_blank"))
```

**Output:**
```
<p>Hello</p>
<a href="https://example.com" target="_blank">Click</a>
```

### Example 3: Sum of digits (recursive)

```python
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(4827))
```

**Output:**
```
21
```

### Example 4: Apply discounts using functions

```python
def apply_discount(prices, rule):
    return [rule(p) for p in prices]

prices = [100, 250, 400]
print(apply_discount(prices, lambda p: p * 0.9))
print(apply_discount(prices, lambda p: p - 50 if p > 200 else p))
```

**Output:**
```
[90.0, 225.0, 360.0]
[100, 200, 350]
```

### Example 5: Binary search (recursive)

```python
def binary_search(items, target, low, high):
    if low > high:
        return -1
    mid = (low + high) // 2
    if items[mid] == target:
        return mid
    if items[mid] < target:
        return binary_search(items, target, mid + 1, high)
    return binary_search(items, target, low, mid - 1)

data = [2, 5, 8, 12, 16, 23, 38]
print(binary_search(data, 23, 0, len(data) - 1))
print(binary_search(data, 7, 0, len(data) - 1))
```

**Output:**
```
5
-1
```

---

## 13.9 Common Mistakes (Day 13)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Recursion without a base case | `RecursionError` | Always add a stopping condition |
| Recursive call not moving toward the base case | Infinite recursion | Reduce the input each call |
| Wrong order: `def f(**kwargs, *args)` | `SyntaxError` | `*args` before `**kwargs` |
| Expecting `args` to be a list | It is a tuple | `list(args)` |
| Writing multi-line logic in a lambda | Not allowed | Use `def` |
| `map()` result printed directly | Prints `<map object ...>` | Wrap in `list()` |
| Forgetting `list()` around `filter()` | Same | `list(filter(...))` |
| Using plain recursive `fib(40)` | Extremely slow | Use `lru_cache` or a loop |
| Calling `f` instead of `f()` when passing | Passes the result, not the function | Pass `f`, not `f()`, when you want to hand over the function |

## 13.10 Day 13 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What are `*args` and `**kwargs`? | `*args` collects extra positional arguments into a tuple; `**kwargs` collects extra keyword arguments into a dict. |
| 2 | What is a lambda? | A small anonymous function with a single expression. |
| 3 | What is recursion? | A function calling itself, with a base case to stop. |
| 4 | What happens without a base case? | `RecursionError: maximum recursion depth exceeded`. |
| 5 | What is the time complexity of naive recursive Fibonacci? | O(2ⁿ). With memoization it is O(n). |
| 6 | What is a higher-order function? | A function that takes or returns a function (`map`, `filter`, `sorted(key=...)`). |
| 7 | What is memoization? | Caching results of function calls so they are not recomputed. |
| 8 | Difference between `map` and a list comprehension? | Both transform items; comprehensions are usually more readable, and `map` returns a lazy iterator. |
| 9 | What is a closure? | An inner function that remembers variables from its enclosing function. |
| 10 | Can lambdas contain statements? | No, only a single expression. |

## 13.11 Day 13 Practice Questions

1. What is the type of `args` in `def f(*args)`?
2. What does `(lambda x, y: x + y)(2, 3)` return?
3. What is `list(map(lambda x: x + 1, [1, 2, 3]))`?
4. What is `list(filter(lambda x: x > 2, [1, 2, 3, 4]))`?
5. What is the base case in `factorial(n)`?
6. What does `f(*[1, 2, 3])` do?
7. What does this print? `def f(**kw): print(kw)` then `f(a=1)`.
8. Why is `fib(35)` slow without caching?

### Answers (Day 13 Practice Questions)

1. A `tuple`.
2. `5`.
3. `[2, 3, 4]`.
4. `[3, 4]`.
5. `n == 0` (returns 1).
6. It passes 1, 2, 3 as three separate positional arguments: `f(1, 2, 3)`.
7. `{'a': 1}`.
8. It recomputes the same sub-problems millions of times (exponential growth).

## 13.12 Day 13 Coding Exercises

### Exercise 1: Multiply any number of values

```python
def multiply_all(*numbers):
    result = 1
    for n in numbers:
        result *= n
    return result

print(multiply_all(2, 3, 4))
print(multiply_all(5))
```

**Output:**
```
24
5
```

### Exercise 2: Power of a number (recursive)

```python
def power(base, exp):
    if exp == 0:
        return 1
    return base * power(base, exp - 1)

print(power(3, 4))
```

**Output:**
```
81
```

### Exercise 3: Sort words by last letter using lambda

```python
words = ["apple", "banana", "kiwi", "mango"]
print(sorted(words, key=lambda w: w[-1]))
```

**Output:**
```
['banana', 'apple', 'kiwi', 'mango']
```

### Exercise 4: Palindrome (recursive)

```python
def is_palindrome(s):
    if len(s) <= 1:
        return True
    if s[0] != s[-1]:
        return False
    return is_palindrome(s[1:-1])

print(is_palindrome("level"))
print(is_palindrome("hello"))
```

**Output:**
```
True
False
```

### Exercise 5: Flatten a nested list (recursive)

```python
def flatten(items):
    result = []
    for item in items:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result

print(flatten([1, [2, [3, 4]], 5, [[6]]]))
```

**Output:**
```
[1, 2, 3, 4, 5, 6]
```

### Exercise 6 (Bonus): Tower of Hanoi moves

```python
def hanoi(n, source, target, helper):
    if n == 0:
        return 0
    moves = hanoi(n - 1, source, helper, target)
    print(f"Move disk {n} from {source} to {target}")
    moves += 1
    moves += hanoi(n - 1, helper, target, source)
    return moves

print("Total moves:", hanoi(3, "A", "C", "B"))
```

**Output:**
```
Move disk 1 from A to C
Move disk 2 from A to B
Move disk 1 from C to B
Move disk 3 from A to C
Move disk 1 from B to A
Move disk 2 from B to C
Move disk 1 from A to C
Total moves: 7
```

## 13.13 Day 13 Revision Summary

- `*args` → tuple of extra positional arguments; `**kwargs` → dict of extra keyword arguments. Order: normal, default, `*args`, `**kwargs`.
- `lambda params: expression` for tiny functions, mostly as `key=` or with `map`/`filter`.
- Recursion needs a **base case** and a smaller **recursive case**. Naive recursive Fibonacci is slow; use `lru_cache`.
- Functions are objects: pass them, store them, return them.
- `map` transforms, `filter` selects, `reduce` combines, `sorted(key=...)` orders.

## 13.14 Day 13 Daily Quiz

1. `*args` collects into a ______. (tuple)
2. `**kwargs` collects into a ______. (dict)
3. `(lambda x: x * 3)(4)` → ? (`12`)
4. What stops recursion? (the base case)
5. `list(map(str, [1, 2]))` → ? (`['1', '2']`)

## 13.15 Day 13 Checkpoint Test

1. Write a function `describe(**info)` that prints each key and value.
2. Write a recursive function to compute the sum of numbers from 1 to n.
3. Sort `[(1, "b"), (2, "a")]` by the second item using a lambda.

## 13.16 Expected Learning Outcome

You can write flexible functions with `*args`/`**kwargs`, use lambdas and higher-order functions, and solve problems recursively with a correct base case.

---

# DAY 14: WEEK 2 REVISION AND MINI PROJECT

## 14.1 Learning Objectives

1. Revise strings, lists, tuples, sets, dictionaries, and functions in one place.
2. Choose the right data structure for a job.
3. Build the **Contact Management System** using lists, dictionaries, and functions.
4. Organise a program as small functions plus a menu loop.
5. Test a program with normal, boundary, and bad input.

---

## 14.2 Revision of Days 8–13

### Day 8: Strings

| Topic | Key points |
|-------|-----------|
| Nature | Immutable sequence of characters |
| Access | `s[0]`, `s[-1]`, slice `s[start:stop:step]` (stop excluded) |
| Reverse | `s[::-1]` |
| Formatting | f-strings: `f"{value:.2f}"` |
| Methods | `upper lower strip replace split join find count startswith endswith` (all return **new** strings) |
| Problems | Palindrome (compare with reverse), character frequency (dict or `Counter`) |

### Day 9: Lists

| Topic | Key points |
|-------|-----------|
| Nature | Ordered, mutable, duplicates allowed |
| Add | `append`, `extend`, `insert` |
| Remove | `remove` (by value), `pop` (by index, returns item), `del`, `clear` |
| Order | `sort()` in place returns `None`; `sorted()` returns a new list |
| Copying | `b = a` shares the list; `a.copy()` is shallow; `deepcopy` for nested |
| Duplicates | `set` (no order) or `dict.fromkeys` (keeps order) |

### Day 10: Tuples and sets

| Topic | Key points |
|-------|-----------|
| Tuple | Ordered, **immutable**, unpacking, single item needs a comma `(5,)` |
| Set | Unordered, **unique**, mutable; empty set is `set()` |
| Set maths | `\|` union, `&` intersection, `-` difference, `^` symmetric difference |
| Removal | `remove` raises an error if missing; `discard` does not |

### Day 11: Dictionaries

| Topic | Key points |
|-------|-----------|
| Nature | Key-value pairs; keys unique and hashable; insertion-ordered |
| Access | `d[key]` (error if missing), `d.get(key, default)` |
| Change | `d[key] = value`, `update()`, `pop()`, `del` |
| Loop | `for k, v in d.items():` |
| Patterns | Counting: `d[x] = d.get(x, 0) + 1`; grouping; nested records |

### Day 12: Functions

| Topic | Key points |
|-------|-----------|
| Define / call | `def name(params):` and `name(args)` |
| Arguments | Positional, keyword, default (defaults after non-defaults) |
| Return | `return` gives a value and ends the function; no `return` gives `None` |
| Scope | Local vs global; LEGB; use `global` sparingly |
| Trap | Never use a mutable default (`items=[]`); use `None` |

### Day 13: Advanced function basics

| Topic | Key points |
|-------|-----------|
| `*args` / `**kwargs` | Extra positional arguments in a tuple / extra keyword arguments in a dict |
| Lambda | `lambda x: expression`; best as a short `key=` function |
| Recursion | Needs a base case and a smaller recursive case |
| Higher-order | `map`, `filter`, `reduce`, `sorted(key=...)`; functions are objects |

### Choosing the right data structure

| Question | Use |
|----------|-----|
| Ordered items that change? | **list** |
| Fixed record, or dictionary key? | **tuple** |
| Only unique items, or fast membership test? | **set** |
| Look up a value by a name or ID? | **dict** |
| Many records, each with named fields? | **list of dicts** (used in today's project) |

### Methods worth memorising

| Type | Methods |
|------|---------|
| `str` | `upper lower title strip replace split join find count startswith endswith isdigit isalpha` |
| `list` | `append extend insert remove pop sort reverse index count copy clear` |
| `set` | `add update remove discard union intersection difference` |
| `dict` | `get keys values items update pop popitem setdefault` |

---

## 14.3 Mini Project: Contact Management System

### Problem statement

Build a console program that stores contacts in memory and lets the user:

1. **Add** a contact (name, phone, optional email).
2. **View** all contacts as a neat table, sorted by name.
3. **Search** contacts by part of a name or phone number.
4. **Update** a contact (press Enter to keep an old value).
5. **Delete** a contact after confirmation.
6. **Exit**.

Rules:
- The phone number must be exactly 10 digits.
- Two contacts cannot share the same phone number.
- The program must not crash on bad input.

> **Note:** In this version the contacts live in memory, so they disappear when the program closes. On Day 17 (file handling) and Day 18 (JSON), you will save them to a file.

### How we store the data: a list of dictionaries

Each contact is a **dictionary**. All contacts are kept in a **list**.

```python
contacts = [
    {"name": "Asha Verma", "phone": "9876543210", "email": "asha@example.com"},
    {"name": "Ravi Kumar", "phone": "9123456789", "email": ""},
]
```

| Why a list of dicts? | Reason |
|----------------------|--------|
| Dictionary per contact | Fields have names (`contact["phone"]`), which is clearer than positions |
| List of contacts | Keeps order, easy to loop, easy to sort, easy to remove one |
| Phone as text (`str`) | We never do maths on a phone number; text keeps leading zeros |

### Program structure

| Function | Job |
|----------|-----|
| `show_menu()` | Print the menu |
| `read_non_empty(prompt)` | Ask until the user types something |
| `read_phone(prompt)` | Ask until a valid 10-digit phone is typed |
| `read_email(prompt)` | Optional email with a basic check |
| `find_index_by_phone(phone)` | Return the position of a contact, or -1 |
| `print_contacts(list)` | Print a table of contacts |
| `add_contact()` | Feature 1 |
| `view_contacts()` | Feature 2 |
| `search_contacts()` | Feature 3 |
| `update_contact()` | Feature 4 |
| `delete_contact()` | Feature 5 |
| `main()` | Menu loop that calls the features |

### Concepts used

| Concept | Where |
|---------|-------|
| Lists and dictionaries | `contacts` |
| Functions, parameters, `return` | Every feature is a function |
| `while True` with `return` / `break` | Re-asking until the input is valid; the menu loop |
| String methods | `.strip()`, `.title()`, `.lower()`, `.isdigit()`, `.split()` |
| `enumerate` | Numbering rows and finding positions |
| `sorted(..., key=lambda ...)` | Sorting contacts by name |
| f-string alignment | `{name:<18}` for table columns |
| Global list used inside functions | `contacts.append(...)` and `contacts.pop(...)` change the list in place, so no `global` keyword is needed |

### Complete source code

Save this as `contact_manager.py` and run `python contact_manager.py`.

```python
# contact_manager.py
# Week 2 Mini Project: Contact Management System
# Uses: lists, dictionaries, functions, loops, strings, input validation.

contacts = []   # each contact is a dictionary: {"name": ..., "phone": ..., "email": ...}


# ---------- Helper functions ----------

def show_menu():
    print("\n" + "=" * 36)
    print("     CONTACT MANAGEMENT SYSTEM")
    print("=" * 36)
    print("1. Add contact")
    print("2. View all contacts")
    print("3. Search contacts")
    print("4. Update contact")
    print("5. Delete contact")
    print("6. Exit")


def read_non_empty(prompt):
    """Keep asking until the user types something."""
    while True:
        text = input(prompt).strip()
        if text:
            return text
        print("  This field cannot be empty.")


def read_phone(prompt):
    """Keep asking until the user types a 10-digit phone number."""
    while True:
        phone = input(prompt).strip()
        if phone.isdigit() and len(phone) == 10:
            return phone
        print("  Phone must be exactly 10 digits.")


def read_email(prompt):
    """Email is optional. Return '' if skipped, else a basic valid email."""
    while True:
        email = input(prompt).strip().lower()
        if email == "":
            return ""
        if "@" in email and "." in email.split("@")[-1]:
            return email
        print("  Enter a valid email (like name@example.com) or press Enter to skip.")


def find_index_by_phone(phone):
    """Return the position of the contact with this phone, or -1."""
    for index, contact in enumerate(contacts):
        if contact["phone"] == phone:
            return index
    return -1


def print_contacts(contact_list):
    """Print contacts as a neat table."""
    if not contact_list:
        print("  No contacts to show.")
        return
    print(f"{'No.':<5}{'Name':<18}{'Phone':<13}{'Email'}")
    print("-" * 52)
    for number, contact in enumerate(contact_list, start=1):
        email = contact["email"] if contact["email"] else "-"
        print(f"{number:<5}{contact['name']:<18}{contact['phone']:<13}{email}")


# ---------- Main features ----------

def add_contact():
    print("\n--- Add Contact ---")
    name = read_non_empty("Name: ").title()
    phone = read_phone("Phone (10 digits): ")
    if find_index_by_phone(phone) != -1:
        print("A contact with this phone number already exists.")
        return
    email = read_email("Email (optional): ")
    contacts.append({"name": name, "phone": phone, "email": email})
    print(f"Contact '{name}' added.")


def view_contacts():
    print("\n--- All Contacts ---")
    print_contacts(sorted(contacts, key=lambda c: c["name"]))
    print(f"Total contacts: {len(contacts)}")


def search_contacts():
    print("\n--- Search Contacts ---")
    keyword = read_non_empty("Search by name or phone: ").lower()
    matches = []
    for contact in contacts:
        if keyword in contact["name"].lower() or keyword in contact["phone"]:
            matches.append(contact)
    print_contacts(matches)
    print(f"{len(matches)} match(es) found.")


def update_contact():
    print("\n--- Update Contact ---")
    phone = read_non_empty("Enter the phone number of the contact to update: ")
    index = find_index_by_phone(phone)
    if index == -1:
        print("Contact not found.")
        return

    contact = contacts[index]
    print(f"Editing {contact['name']}. Press Enter to keep the current value.")

    new_name = input(f"Name [{contact['name']}]: ").strip()
    if new_name:
        contact["name"] = new_name.title()

    new_phone = input(f"Phone [{contact['phone']}]: ").strip()
    if new_phone:
        if not (new_phone.isdigit() and len(new_phone) == 10):
            print("  Invalid phone. Phone not changed.")
        elif new_phone != contact["phone"] and find_index_by_phone(new_phone) != -1:
            print("  That phone already belongs to another contact. Phone not changed.")
        else:
            contact["phone"] = new_phone

    current_email = contact["email"] if contact["email"] else "none"
    new_email = input(f"Email [{current_email}]: ").strip().lower()
    if new_email:
        if "@" in new_email and "." in new_email.split("@")[-1]:
            contact["email"] = new_email
        else:
            print("  Invalid email. Email not changed.")

    print("Contact updated.")


def delete_contact():
    print("\n--- Delete Contact ---")
    phone = read_non_empty("Enter the phone number of the contact to delete: ")
    index = find_index_by_phone(phone)
    if index == -1:
        print("Contact not found.")
        return
    contact = contacts[index]
    answer = input(f"Delete {contact['name']}? (y/n): ").strip().lower()
    if answer == "y":
        contacts.pop(index)
        print("Contact deleted.")
    else:
        print("Deletion cancelled.")


# ---------- Program starts here ----------

def main():
    while True:
        show_menu()
        choice = input("Choose an option (1-6): ").strip()

        if choice == "1":
            add_contact()
        elif choice == "2":
            view_contacts()
        elif choice == "3":
            search_contacts()
        elif choice == "4":
            update_contact()
        elif choice == "5":
            delete_contact()
        elif choice == "6":
            print("Goodbye!")
            break
        else:
            print("Invalid choice. Please enter a number from 1 to 6.")


if __name__ == "__main__":
    main()
```

### Sample run

The menu is printed before every choice. It is shown once here and left out afterwards to save space. Everything else is the real output of the program.

```
====================================
     CONTACT MANAGEMENT SYSTEM
====================================
1. Add contact
2. View all contacts
3. Search contacts
4. Update contact
5. Delete contact
6. Exit
Choose an option (1-6): 1

--- Add Contact ---
Name: asha verma
Phone (10 digits): 98765432
  Phone must be exactly 10 digits.
Phone (10 digits): 9876543210
Email (optional): asha@example.com
Contact 'Asha Verma' added.

Choose an option (1-6): 1

--- Add Contact ---
Name: ravi kumar
Phone (10 digits): 9123456789
Email (optional): bad-email
  Enter a valid email (like name@example.com) or press Enter to skip.
Email (optional): ravi@mail.in
Contact 'Ravi Kumar' added.

Choose an option (1-6): 1

--- Add Contact ---
Name: meera nair
Phone (10 digits): 9988776655
Email (optional): 
Contact 'Meera Nair' added.

Choose an option (1-6): 1

--- Add Contact ---
Name: dev
Phone (10 digits): 9876543210
A contact with this phone number already exists.

Choose an option (1-6): 2

--- All Contacts ---
No.  Name              Phone        Email
----------------------------------------------------
1    Asha Verma        9876543210   asha@example.com
2    Meera Nair        9988776655   -
3    Ravi Kumar        9123456789   ravi@mail.in
Total contacts: 3

Choose an option (1-6): 3

--- Search Contacts ---
Search by name or phone: ASHA
No.  Name              Phone        Email
----------------------------------------------------
1    Asha Verma        9876543210   asha@example.com
1 match(es) found.

Choose an option (1-6): 3

--- Search Contacts ---
Search by name or phone: zzz
  No contacts to show.
0 match(es) found.

Choose an option (1-6): 4

--- Update Contact ---
Enter the phone number of the contact to update: 9123456789
Editing Ravi Kumar. Press Enter to keep the current value.
Name [Ravi Kumar]: ravi k
Phone [9123456789]: 9111111111
Email [ravi@mail.in]: ravi.k@mail.in
Contact updated.

Choose an option (1-6): 4

--- Update Contact ---
Enter the phone number of the contact to update: 0000000000
Contact not found.

Choose an option (1-6): 5

--- Delete Contact ---
Enter the phone number of the contact to delete: 9988776655
Delete Meera Nair? (y/n): n
Deletion cancelled.

Choose an option (1-6): 5

--- Delete Contact ---
Enter the phone number of the contact to delete: 9988776655
Delete Meera Nair? (y/n): y
Contact deleted.

Choose an option (1-6): 2

--- All Contacts ---
No.  Name              Phone        Email
----------------------------------------------------
1    Asha Verma        9876543210   asha@example.com
2    Ravi K            9111111111   ravi.k@mail.in
Total contacts: 2

Choose an option (1-6): 7
Invalid choice. Please enter a number from 1 to 6.

Choose an option (1-6): 6
Goodbye!
```

### Step-by-step explanation

| Part of code | What it does |
|--------------|--------------|
| `contacts = []` | The "database": an empty list at the top of the file. Every function can see it. |
| `read_non_empty()` | `while True` loop. `.strip()` removes spaces; `if text:` is true only for non-empty text; `return text` leaves both the loop and the function. |
| `read_phone()` | `phone.isdigit()` checks digits only and `len(phone) == 10` checks the length. Both must be true. |
| `read_email()` | Optional. Empty input returns `""`. Otherwise it needs `@` and a `.` after the `@` (`email.split("@")[-1]` is the part after the last `@`). |
| `find_index_by_phone()` | Loops with `enumerate` to get the position and the contact together. Returns `-1` when nothing matches, a common "not found" convention. |
| `print_contacts()` | `{'Name':<18}` left-aligns in 18 characters, so columns line up. `"-" * 52` draws a line. An empty email is shown as `-`. |
| `add_contact()` | Reads the fields, rejects a duplicate phone, then `contacts.append({...})` adds a dictionary. `.title()` makes `asha verma` into `Asha Verma`. |
| `view_contacts()` | `sorted(contacts, key=lambda c: c["name"])` makes a sorted **copy**, so the original order is untouched. |
| `search_contacts()` | Lower-cases both the keyword and the name so the search ignores case. `keyword in contact["name"].lower()` is a substring test, so `"as"` finds `Asha`. |
| `update_contact()` | Finds the contact by phone. `contact = contacts[index]` points at the **same dictionary**, so changing `contact["name"]` changes the stored contact. Empty input means "keep the old value". |
| `delete_contact()` | Asks for confirmation, then `contacts.pop(index)` removes the item at that position. |
| `main()` | An endless menu loop. `if / elif` calls the right function. Option 6 uses `break` to leave the loop. |
| `if __name__ == "__main__":` | Runs `main()` only when the file is run directly, not when it is imported by another file (explained on Day 19). |

### Testing the project

| Test | Input | Expected result |
|------|-------|-----------------|
| Short phone | `98765432` | "Phone must be exactly 10 digits." and asks again |
| Letters in phone | `98765abcde` | Same message |
| Duplicate phone | Add the same phone twice | "A contact with this phone number already exists." |
| Empty name | Press Enter | "This field cannot be empty." |
| Bad email | `bad-email` | Asked again, or Enter to skip |
| Search with capital letters | `ASHA` | Finds `Asha Verma` |
| Search with no match | `zzz` | "0 match(es) found." |
| Update a missing phone | `0000000000` | "Contact not found." |
| Update, keep everything | Press Enter three times | Contact unchanged |
| Update to a phone that belongs to someone else | Existing phone | "Phone not changed." |
| Delete, answer `n` | `n` | "Deletion cancelled." |
| Invalid menu option | `7` or `abc` | "Invalid choice." |
| View with no contacts | Option 2 at the start | "No contacts to show." and "Total contacts: 0" |

### Common mistakes in this project

| Mistake | Effect | Fix |
|---------|--------|-----|
| Storing the phone as `int` | Leading zeros lost; `isdigit()` fails | Keep it as `str` |
| `contacts.remove(index)` instead of `pop(index)` | `remove` deletes by **value**, so you get a `ValueError` | Use `pop(index)` |
| Using `contact_list.sort()` in `view_contacts` | Changes the real order of the stored list | Use `sorted(...)` for a copy |
| Forgetting `return` after "Contact not found." | The function continues and crashes on index `-1` logic | `return` early |
| Using `==` to search part of a name | Only exact matches are found | Use `keyword in name` |
| Not lower-casing before comparing | `"asha"` does not match `"Asha"` | `.lower()` on both sides |
| Reassigning `contacts = []` inside a function | Creates a new local list | Use `contacts.clear()` or `append`/`pop` |

### Possible improvements (later in the course)

1. Save and load contacts from a **JSON file** (Days 17–18).
2. Export contacts to **CSV** (Day 18).
3. Use a **class** `Contact` instead of dictionaries (Day 20).
4. Store contacts in an **SQLite** database (Day 24).
5. Use `try/except` around the whole menu so unexpected errors never crash the program (Day 16).
6. Add unit tests for `find_index_by_phone` (Day 26).

---

## 14.4 Day 14 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | Why store records as a list of dictionaries? | Each dictionary has named fields, and the list keeps order and supports looping, sorting, and removal. |
| 2 | Why is a phone number stored as a string? | We do not do maths with it, and a string keeps leading zeros and symbols such as `+`. |
| 3 | Why can a function change a global list without the `global` keyword? | `append` and `pop` **modify** the existing list. `global` is needed only to **reassign** the name. |
| 4 | What does `contact = contacts[i]` do? | It gives a second name to the **same dictionary**, so changing `contact` changes the stored contact. |
| 5 | Why return `-1` for "not found"? | It is an impossible index, so callers can test `if index == -1`. (`None` is another good choice.) |
| 6 | Why use `sorted()` instead of `.sort()` when only displaying? | `sorted()` returns a copy and leaves the stored order unchanged. |
| 7 | What is the purpose of `if __name__ == "__main__":`? | Run code only when the file is executed directly, not when imported. |
| 8 | How do you search part of a string? | `keyword in text` (use `.lower()` on both for case-insensitive search). |
| 9 | How would you make the contact lookup faster for thousands of contacts? | Store contacts in a dict keyed by phone for O(1) lookup instead of a list scan. |
| 10 | Why break a program into functions? | Reuse, readability, easier testing, and each function does one job. |

## 14.5 Day 14 Practice Questions

1. In the project, why does `update_contact()` change the stored contact even though we never write `contacts[index] = ...`?
2. What does `find_index_by_phone("1234567890")` return when the list is empty?
3. What does `"asha@example.com".split("@")[-1]` return?
4. Why does the program print `-` for an empty email?
5. What is the difference between `contacts.pop(2)` and `contacts.remove(2)`?
6. A user types `  ravi kumar  ` as the name. What is stored after `.strip().title()`?
7. Which data structure would you use to find a contact by phone in O(1) time?
8. Why is `sorted(contacts, key=lambda c: c["name"])` safe to call in `view_contacts()`?

### Answers (Day 14 Practice Questions)

1. `contact = contacts[index]` does not copy. It points to the same dictionary object, so changing its fields changes the stored one (dictionaries are mutable).
2. `-1`. The loop never runs, so execution reaches `return -1`.
3. `'example.com'`.
4. For readability. `print_contacts` uses `contact["email"] if contact["email"] else "-"`, because an empty string is falsy.
5. `pop(2)` removes the item at **index** 2. `remove(2)` removes the first item **equal to** 2, and a list of dictionaries has none, so it raises `ValueError`.
6. `'Ravi Kumar'`.
7. A dictionary keyed by phone number, for example `{"9876543210": {"name": "Asha Verma", "email": "..."}}`.
8. `sorted()` returns a new list and does not change `contacts`, so the stored order remains the order of entry.

## 14.6 Day 14 Coding Exercises

### Exercise 1: Count contacts by email domain

```python
contacts = [
    {"name": "Asha", "phone": "9876543210", "email": "asha@example.com"},
    {"name": "Ravi", "phone": "9123456789", "email": "ravi@mail.in"},
    {"name": "Meera", "phone": "9988776655", "email": ""},
    {"name": "Dev", "phone": "9000000001", "email": "dev@example.com"},
]

domain_count = {}
for contact in contacts:
    if contact["email"]:
        domain = contact["email"].split("@")[1]
        domain_count[domain] = domain_count.get(domain, 0) + 1

print(domain_count)
```

**Output:**
```
{'example.com': 2, 'mail.in': 1}
```

### Exercise 2: Contacts without an email

```python
contacts = [
    {"name": "Asha", "email": "asha@example.com"},
    {"name": "Meera", "email": ""},
    {"name": "Kiran", "email": ""},
]

missing = []
for contact in contacts:
    if not contact["email"]:
        missing.append(contact["name"])

print("No email:", missing)
```

**Output:**
```
No email: ['Meera', 'Kiran']
```

### Exercise 3: A function that formats one contact

```python
def format_contact(contact, show_email=True):
    line = f"{contact['name']} ({contact['phone']})"
    if show_email and contact.get("email"):
        line += f" - {contact['email']}"
    return line

c = {"name": "Asha Verma", "phone": "9876543210", "email": "asha@example.com"}
print(format_contact(c))
print(format_contact(c, show_email=False))
print(format_contact({"name": "Dev", "phone": "9000000001"}))
```

**Output:**
```
Asha Verma (9876543210) - asha@example.com
Asha Verma (9876543210)
Dev (9000000001)
```

### Exercise 4: Use a dictionary keyed by phone for instant lookup

```python
contacts_by_phone = {
    "9876543210": {"name": "Asha Verma", "email": "asha@example.com"},
    "9123456789": {"name": "Ravi Kumar", "email": ""},
}

def find_contact(phone):
    return contacts_by_phone.get(phone)

print(find_contact("9123456789"))
print(find_contact("0000000000"))

contacts_by_phone["9988776655"] = {"name": "Meera Nair", "email": ""}
del contacts_by_phone["9123456789"]
print(sorted(contacts_by_phone))
```

**Output:**
```
{'name': 'Ravi Kumar', 'email': ''}
None
['9876543210', '9988776655']
```

**Explanation:** Lookup, add, and delete are all O(1) on average. This design is better for very large address books. The list-of-dicts design is better for sorting, numbering rows, and keeping the data simple.

### Exercise 5 (Bonus): Find duplicate names

```python
names = ["Asha", "Ravi", "Asha", "Meera", "Ravi", "Dev"]

seen = set()
duplicates = set()
for name in names:
    if name in seen:
        duplicates.add(name)
    seen.add(name)

print(sorted(duplicates))
```

**Output:**
```
['Asha', 'Ravi']
```

---

## 14.7 Week 2 Test (Days 8–13)

Time: 60 minutes. Do not use notes.

**Section A: Predict the output**

1. `print("Python"[1:4])`
2. `print([1, 2, 3][::-1])`
3. `print({1, 2, 3} & {2, 3, 4})`
4. `d = {"a": 1}` then `print(d.get("b", 0))`
5. `def f(*args): return len(args)` then `print(f(1, 2, 3))`
6. `print((lambda x: x * 2)(5))`
7. `a = [1, 2]; b = a; b.append(3); print(a)`
8. `print("a,b,c".split(","))`

**Section B: Short answers**

9. Which of `str`, `list`, `tuple`, `set`, `dict` are immutable?
10. Why is `{}` not an empty set?
11. What is the difference between `print()` and `return`?
12. What is a base case in recursion?
13. When would you choose a tuple over a list?

**Section C: Coding**

14. Count how many times each word appears in `"to be or not to be"`.
15. Remove duplicates from `[3, 1, 3, 2, 1]` and keep the original order.
16. Write a recursive function that returns the sum of the digits of a number.
17. Write a function `describe(name, age=18, **extra)` that returns a string with the name, the age, and any extra fields.
18. Given `students = {"Asha": {"maths": 90}, "Ravi": {"maths": 75}}`, print the name of the student with the highest maths mark.

### Week 2 Test Answers

1. `yth`
2. `[3, 2, 1]`
3. `{2, 3}`
4. `0`
5. `3`
6. `10`
7. `[1, 2, 3]` (`a` and `b` are the same list)
8. `['a', 'b', 'c']`
9. `str` and `tuple`. (`int`, `float`, `bool`, and `frozenset` are also immutable.)
10. In Python `{}` is the literal for an empty dictionary. An empty set must be created with `set()`.
11. `print()` shows text on the screen and gives back `None`. `return` sends a value back to the caller and ends the function, so the value can be stored or reused.
12. The simple case that stops the recursion without another recursive call, such as `n == 0` for factorial.
13. When the data should not change, when you need a dictionary key or set item, or when a function returns several values.

14.
```python
sentence = "to be or not to be"
counts = {}
for word in sentence.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)
```

**Output:**
```
{'to': 2, 'be': 2, 'or': 1, 'not': 1}
```

15.
```python
nums = [3, 1, 3, 2, 1]
print(list(dict.fromkeys(nums)))
```

**Output:**
```
[3, 1, 2]
```

16.
```python
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(9045))
```

**Output:**
```
18
```

17.
```python
def describe(name, age=18, **extra):
    text = f"{name}, {age}"
    for key, value in extra.items():
        text += f", {key}={value}"
    return text

print(describe("Asha"))
print(describe("Ravi", 25, city="Pune", job="Engineer"))
```

**Output:**
```
Asha, 18
Ravi, 25, city=Pune, job=Engineer
```

18.
```python
students = {"Asha": {"maths": 90}, "Ravi": {"maths": 75}}
best = max(students, key=lambda name: students[name]["maths"])
print(best)
```

**Output:**
```
Asha
```

**Scoring (18 questions):** 16–18 → excellent, go to Week 3. 12–15 → revise the weak days. Below 12 → repeat Days 8–13 examples before continuing.

---

## 14.8 Day 14 Revision Summary

- A real program is a **menu loop** calling small **functions**; each function does one job.
- A **list of dictionaries** is the standard way to store a table of records in memory.
- A name that points to a mutable object (`contact = contacts[i]`) is **not** a copy.
- Validate input in small helper functions with `while True` and `return`.
- Use `in` for part-of-text search and `.lower()` for case-insensitive comparison.
- Return `-1` or `None` for "not found" and check for it before using the result.
- Use `sorted()` to display in order without changing the stored data.

## 14.9 Day 14 Daily Quiz

1. How do you store many contacts, each with a name and a phone? (A list of dictionaries)
2. Which method removes the item at a given position? (`pop(index)`)
3. What does `"abc" in "xabcx"` return? (`True`)
4. What is returned when `find_index_by_phone` finds nothing? (`-1`)
5. Why use `.lower()` while searching? (To ignore capital letters)

## 14.10 Day 14 Checkpoint Test

1. Without looking, write `read_phone(prompt)` that returns a valid 10-digit phone.
2. Add a new menu option "Show total contacts". Which functions do you edit? *(`show_menu`, `main`, and a new small function.)*
3. Explain why `update_contact()` changes the stored contact without writing back into the list.

## 14.11 Expected Learning Outcome (Week 2)

You can store and process data with strings, lists, tuples, sets, and dictionaries, write clean reusable functions, and combine them into a working menu-driven application.

---

# END OF PART 2 (DAYS 8–14)

## Coverage Check for Part 2

| Day | Syllabus items | Covered in |
|-----|----------------|------------|
| 8 | String creation, indexing, negative indexing, slicing, concatenation, formatting, f-strings, immutability, `upper`, `lower`, `strip`, `replace`, `split`, `join`, `find`, `count`, `startswith`, `endswith`, reversal, palindrome, character frequency | §8.2–8.11 |
| 9 | Creation, indexing and slicing, updating, adding, removing, `append`, `extend`, `insert`, `remove`, `pop`, `sort`, `reverse`, nested lists, copying, list operations, max/min/second-largest, removing duplicates | §9.2–9.12 |
| 10 | Tuple creation, indexing, unpacking, immutability, set creation, unique elements, add/remove, union, intersection, difference, symmetric difference, practical examples, list vs tuple vs set | §10.2–10.11 |
| 11 | Key-value pairs, creation, accessing, adding/updating, deleting, `keys`, `values`, `items`, `get`, `update`, `pop`, nested dictionaries, iteration, word-frequency counter, student database | §11.2–11.10 |
| 12 | What functions are, defining, calling, parameters and arguments, positional, keyword, default, `return`, local and global scope, variable scope, reusable functions, `print()` vs `return`, practical programs | §12.2–12.12 |
| 13 | `*args`, `**kwargs`, lambda, recursion, recursive factorial, recursive Fibonacci, higher-order functions, functions as arguments, practical examples | §13.2–13.8 |
| 14 | Revision, Contact Management System (add, view, search, update, delete, lists and dictionaries, complete source code, explanation) | §14.2–14.3 |

Every syllabus item for Days 8–14 is covered. Each day has objectives, notes, examples with outputs, practice questions with answers (at least 5), coding exercises with solutions (at least 3), common mistakes, interview Q&A, a revision summary, a daily quiz, a checkpoint test, and the expected learning outcome.

**Next: Part 3 (Days 15–21): Comprehensions, Exception Handling, File Handling, JSON and CSV, Modules and Packages, OOP Fundamentals, OOP Advanced and the Bank Management System project.** Reply "continue" to receive it.
