# Python Programming: 30-Day Study Notes (Part 4: Days 22–28)

> **Continuity note:** Part 1 covered Days 1–7, Part 2 covered Days 8–14, and Part 3 covered Days 15–21. This part covers Days 22–28. Part 5 (Days 29–30 and the final reference chapters) comes next. All code is Python 3.10+.

## Part 4 Contents

- **Day 22:** Iterators and Generators
- **Day 23:** Decorators and Advanced Functions
- **Day 24:** Database Programming with SQLite
- **Day 25:** APIs and HTTP
- **Day 26:** Debugging and Testing
- **Day 27:** Virtual Environments and Git
- **Day 28:** Data Structures and Algorithms

## New Glossary Terms (Part 4)

| Term | Simple Meaning |
|------|----------------|
| **Iterable** | An object you can loop over (list, string, dict, file, range). |
| **Iterator** | An object that hands out one item at a time with `next()`. |
| **Generator** | A function that uses `yield` to produce values one by one, remembering where it stopped. |
| **Lazy evaluation** | Calculating a value only at the moment it is needed. |
| **Closure** | An inner function that remembers variables from the function that created it. |
| **Decorator** | A function that takes a function and returns an improved version of it. |
| **Database** | An organised store of data that programs can search and change safely. |
| **SQL** | The language used to talk to relational databases. |
| **Primary key** | A column whose value uniquely identifies each row. |
| **Foreign key** | A column that points to the primary key of another table. |
| **CRUD** | Create, Read, Update, Delete: the four basic data operations. |
| **Transaction** | A group of database steps that all succeed or all fail together. |
| **API** | A set of rules that lets one program use the features of another. |
| **REST** | A common style of web API built on HTTP and URLs. |
| **Endpoint** | One URL of an API that does one job. |
| **Status code** | A three-digit number in an HTTP response (200 OK, 404 Not Found). |
| **Logging** | Recording messages about what a program is doing. |
| **Assertion** | A check that stops the program if a condition is false. |
| **Unit test** | A small automatic test of one function or class. |
| **Virtual environment** | A private folder of Python packages for one project. |
| **Repository** | A project folder tracked by Git. |
| **Commit** | A saved snapshot of the project in Git. |
| **Branch** | A separate line of development in Git. |
| **Big O** | A way of describing how running time or memory grows with input size. |
| **Stack / Queue** | Collections that remove the newest item first (stack) or the oldest first (queue). |
| **Hash table** | A structure that finds items quickly using a hash of the key (Python's `dict` and `set`). |

---

# WEEK 4: ADVANCED FUNDAMENTALS AND REAL-WORLD PYTHON

---

# DAY 22: ITERATORS AND GENERATORS

## 22.1 Learning Objectives

1. Explain the difference between an **iterable** and an **iterator**.
2. Use `iter()` and `next()` and understand `StopIteration`.
3. Build **custom iterators** with `__iter__` and `__next__`.
4. Write **generator functions** with `yield` and **generator expressions**.
5. Explain **lazy evaluation** and why generators save memory.
6. Build practical generator pipelines.

---

## 22.2 Iterable vs Iterator

Every `for` loop you have written works on an **iterable**.

| Term | Meaning | Has `__iter__`? | Has `__next__`? | Examples |
|------|---------|-----------------|-----------------|----------|
| **Iterable** | Something you can loop over. It can give you an iterator. | Yes | Not necessarily | list, tuple, str, dict, set, range, file |
| **Iterator** | The object that actually produces the items one at a time and remembers its position. | Yes (returns itself) | Yes | `iter([1, 2])`, generators, `map`, `zip`, `enumerate` |

```python
numbers = [10, 20, 30]
print(hasattr(numbers, "__iter__"), hasattr(numbers, "__next__"))

it = iter(numbers)
print(hasattr(it, "__iter__"), hasattr(it, "__next__"))
print(type(it).__name__)
```

**Output:**
```
True False
True True
list_iterator
```

**Explanation:** A list is **iterable** (it has `__iter__`) but is not itself an iterator (no `__next__`). Calling `iter()` on it gives a `list_iterator`, which has both.

> **Real-life picture:** A book is *iterable*. A bookmark moving through the book is the *iterator*. Many bookmarks can exist for one book.

---

## 22.3 `iter()` and `next()`

- `iter(x)` returns an iterator for the iterable `x`.
- `next(it)` returns the next item. When there are no items left it raises `StopIteration`.
- `next(it, default)` returns `default` instead of raising the error.

```python
colors = ["red", "green", "blue"]
it = iter(colors)

print(next(it))
print(next(it))
print(next(it))

try:
    print(next(it))
except StopIteration:
    print("No more items")

print(next(it, "done"))
```

**Output:**
```
red
green
blue
No more items
done
```

### What a `for` loop really does

A `for` loop calls `iter()` once, then calls `next()` again and again until `StopIteration` appears. This `while` loop does the same job:

```python
it = iter([1, 2, 3])
while True:
    try:
        item = next(it)
    except StopIteration:
        break
    print(item * 2)
```

**Output:**
```
2
4
6
```

### An iterator is used up once

```python
it = iter([1, 2, 3])
print(list(it))
print(list(it))
```

**Output:**
```
[1, 2, 3]
[]
```

The second `list(it)` is empty because the first call already consumed every item. An **iterable** such as a list can create a fresh iterator every time.

### `range` is iterable, not an iterator

```python
r = range(3)
print(list(r), list(r))
print(iter(r) is r)
```

**Output:**
```
[0, 1, 2] [0, 1, 2]
False
```

---

## 22.4 Custom Iterators

To make your own iterator, write a class with two methods:

| Method | Job |
|--------|-----|
| `__iter__(self)` | Returns the iterator (usually `self`). |
| `__next__(self)` | Returns the next value, or raises `StopIteration` when finished. |

### Example 1: Countdown

```python
class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value


for n in Countdown(3):
    print(n)
print(list(Countdown(5)))
```

**Output:**
```
3
2
1
[5, 4, 3, 2, 1]
```

### Example 2: Fibonacci numbers (a fixed count)

```python
class Fibonacci:
    def __init__(self, count):
        self.count = count
        self.produced = 0
        self.a, self.b = 0, 1

    def __iter__(self):
        return self

    def __next__(self):
        if self.produced >= self.count:
            raise StopIteration
        value = self.a
        self.a, self.b = self.b, self.a + self.b
        self.produced += 1
        return value


print(list(Fibonacci(10)))
```

**Output:**
```
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

### Example 3: A re-usable iterable (separate iterator class)

`Countdown` can only be looped once because it is its own iterator. If you want a collection that can be looped many times, make the **iterable** hand out a **new iterator** each time.

```python
class Squares:
    """An iterable: each loop gets a fresh iterator."""
    def __init__(self, limit):
        self.limit = limit

    def __iter__(self):
        return SquaresIterator(self.limit)


class SquaresIterator:
    def __init__(self, limit):
        self.limit = limit
        self.n = 1

    def __iter__(self):
        return self

    def __next__(self):
        if self.n > self.limit:
            raise StopIteration
        value = self.n ** 2
        self.n += 1
        return value


sq = Squares(4)
print(list(sq))
print(list(sq))
print(sum(sq))
```

**Output:**
```
[1, 4, 9, 16]
[1, 4, 9, 16]
30
```

---

## 22.5 Generator Functions and `yield`

Writing a class for every iterator is long. A **generator function** does the same job with much less code. Any function that contains `yield` is a generator function.

- Calling it does **not** run the body. It returns a **generator object** (which is an iterator).
- Each `next()` runs the body until the next `yield`, hands back the value, and **pauses**, keeping all local variables.
- When the function ends, `StopIteration` is raised automatically.

```python
def count_up(limit):
    n = 1
    while n <= limit:
        yield n
        n += 1


gen = count_up(3)
print(type(gen).__name__)
print(next(gen))
print(next(gen))
print(next(gen))

try:
    next(gen)
except StopIteration:
    print("finished")
```

**Output:**
```
generator
1
2
3
finished
```

### Watching the pause and resume

```python
def demo():
    print("start")
    yield 1
    print("middle")
    yield 2
    print("end")


for value in demo():
    print("got", value)
```

**Output:**
```
start
got 1
middle
got 2
end
```

**Step by step:**
1. The `for` loop calls `next()`. The body runs, prints `start`, and stops at `yield 1`.
2. The loop body prints `got 1`.
3. `next()` resumes right after `yield 1`, prints `middle`, and pauses at `yield 2`.
4. After `got 2`, the function resumes, prints `end`, and finishes, so the loop stops.

### `return` vs `yield`

| `return` | `yield` |
|----------|---------|
| Ends the function and sends back **one** value. | Sends back a value and **pauses**; the function can continue later. |
| Local variables are lost. | Local variables are kept. |
| Function runs once per call. | Generator can produce many values from one call. |

### An infinite generator

A generator can run forever because it only computes the next value when asked. Use `itertools.islice` to take a few items.

```python
from itertools import islice


def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b


print(list(islice(fib(), 10)))
```

**Output:**
```
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

### `yield from`: hand over to another iterable

```python
def chain(*lists):
    for items in lists:
        yield from items


print(list(chain([1, 2], [3], [4, 5])))
```

**Output:**
```
[1, 2, 3, 4, 5]
```

### Generators are used up too

```python
g = (x for x in range(3))
print(list(g))
print(list(g))
```

**Output:**
```
[0, 1, 2]
[]
```

---

## 22.6 Generator Expressions

A generator expression looks like a list comprehension but uses **round brackets**. It produces items lazily instead of building a list.

```python
squares_list = [n * n for n in range(1, 6)]
squares_gen = (n * n for n in range(1, 6))
print(type(squares_list).__name__, type(squares_gen).__name__)

print(next(squares_gen))
print(sum(squares_gen))
```

**Output:**
```
list generator
1
54
```

**Explanation:** The first `next()` takes `1`. `sum()` then adds the remaining items `4 + 9 + 16 + 25 = 54`.

When a generator expression is the only argument of a function you can drop the extra brackets: `sum(n * n for n in range(10))`.

| | List comprehension | Generator expression |
|---|--------------------|----------------------|
| Brackets | `[ ]` | `( )` |
| Result | A full list in memory | A lazy iterator |
| Can be indexed / `len()` | Yes | No |
| Can be looped many times | Yes | Only once |
| Best for | Small data, repeated use | Big or infinite data, one pass |

---

## 22.7 Lazy Evaluation

**Lazy evaluation** means a value is calculated only when it is needed, not in advance.

```python
def noisy_numbers():
    for n in range(1, 4):
        print(f"producing {n}")
        yield n


lazy = noisy_numbers()
print("Generator created, nothing produced yet")
first = next(lazy)
print("First is", first)
```

**Output:**
```
Generator created, nothing produced yet
producing 1
First is 1
```

Laziness lets you stop early without wasting work. Here we search an endless sequence and stop at the first match:

```python
def numbers():
    n = 1
    while True:
        yield n
        n += 1


print(next(n for n in numbers() if n * n > 50))
```

**Output:**
```
8
```

Python itself uses lazy objects: `range`, `map`, `filter`, `zip` and `enumerate`.

```python
m = map(str.upper, ["a", "b"])
print(type(m).__name__)
print(list(m))
```

**Output:**
```
map
['A', 'B']
```

---

## 22.8 Memory Efficiency

A list of one million numbers keeps all of them in memory. A generator keeps only its current state.

```python
import sys

big_list = [n for n in range(100_000)]
big_gen = (n for n in range(100_000))

print(sys.getsizeof(big_list) > sys.getsizeof(big_gen))
print(sys.getsizeof(big_gen) < 1000)
print(sum(big_list) == sum(big_gen))
```

**Output:**
```
True
True
True
```

**Explanation:** The generator object is tiny (a few hundred bytes) however large the range is, and both give the same sum. The exact byte counts differ between Python versions, so we compare them instead of printing them.

| Situation | Use |
|-----------|-----|
| Reading a huge file | Generator (one line at a time) |
| Data you will loop over many times, or need `len()` / indexing | List |
| Endless sequence | Generator |
| Passing results through several processing steps | Generator pipeline |

---

## 22.9 Practical Examples

### Example 1: A file-reading pipeline

Each step is a generator, so only one line is in memory at a time, even for a file of many gigabytes.

```python
from pathlib import Path

Path("log.txt").write_text(
    "INFO start\nERROR disk full\nINFO ok\nERROR timeout\n", encoding="utf-8")


def read_lines(path):
    with open(path, encoding="utf-8") as f:
        for line in f:
            yield line.rstrip("\n")


def only_errors(lines):
    for line in lines:
        if line.startswith("ERROR"):
            yield line


for line in only_errors(read_lines("log.txt")):
    print(line)
```

**Output:**
```
ERROR disk full
ERROR timeout
```

### Example 2: Split data into batches

```python
def batches(items, size):
    for i in range(0, len(items), size):
        yield items[i:i + size]


print(list(batches([1, 2, 3, 4, 5, 6, 7], 3)))
```

**Output:**
```
[[1, 2, 3], [4, 5, 6], [7]]
```

### Example 3: An endless prime-number generator

```python
from itertools import islice


def primes():
    found = []
    n = 2
    while True:
        if all(n % p for p in found):
            found.append(n)
            yield n
        n += 1


print(list(islice(primes(), 8)))
```

**Output:**
```
[2, 3, 5, 7, 11, 13, 17, 19]
```

**Explanation:** `n % p` is non-zero (true) when `p` does not divide `n`. If `n` is divisible by none of the primes found so far, it is prime.

### Example 4: A chain of generator expressions

```python
nums = range(1, 11)
squares = (n * n for n in nums)
evens = (s for s in squares if s % 2 == 0)
print(list(evens))
```

**Output:**
```
[4, 16, 36, 64, 100]
```

Nothing is calculated until `list(evens)` pulls the values through the chain, one at a time.

### Example 5: Running total

```python
def running_total(values):
    total = 0
    for v in values:
        total += v
        yield total


print(list(running_total([5, 10, 15])))
```

**Output:**
```
[5, 15, 30]
```

---

## 22.10 Common Mistakes (Day 22)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Using a generator twice | Second pass is empty | Recreate the generator or store results in a list |
| Calling `len(gen)` or `gen[0]` | `TypeError` | Convert with `list(gen)` first (only if it is small) |
| Using `return value` where you meant `yield value` | The function ends after one value | Use `yield` |
| Forgetting `StopIteration` in a custom iterator | Infinite loop | Raise `StopIteration` when finished |
| Calling `next()` on an iterable such as a list | `TypeError: 'list' object is not an iterator` | `next(iter(my_list))` |
| Converting an infinite generator with `list()` | Program never ends and uses all memory | Use `islice` or a stop condition |
| Expecting generator code to run when the generator is created | Nothing runs until the first `next()` | Remember generators are lazy |
| Using a list comprehension for a huge one-time sum | Needs a lot of memory | `sum(x for x in ...)` |

## 22.11 Day 22 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is the difference between an iterable and an iterator? | An iterable can be looped over and gives an iterator with `iter()`. An iterator has `__next__` and produces items one by one. |
| 2 | What happens when an iterator has no more items? | It raises `StopIteration`. A `for` loop catches it and ends quietly. |
| 3 | What is a generator? | A function with `yield` (or a generator expression) that produces values lazily and remembers its state. |
| 4 | Difference between `yield` and `return`? | `return` ends the function; `yield` pauses it and can resume later. |
| 5 | Why are generators memory-efficient? | They compute one item at a time and never store the whole sequence. |
| 6 | Can you reuse a generator? | No. It is exhausted after one pass. |
| 7 | What is `yield from`? | It passes values from another iterable through the generator. |
| 8 | What is lazy evaluation? | Calculating values only when they are requested. |
| 9 | Difference between `[x for ...]` and `(x for ...)`? | The first builds a list now; the second creates a lazy generator. |
| 10 | Is a list an iterator? | No. It is an iterable. `iter(list)` returns an iterator. |
| 11 | How do you take the first N items from an infinite generator? | `itertools.islice(gen, N)`. |
| 12 | Name three built-ins that return lazy iterators. | `map`, `filter`, `zip` (also `enumerate`, `reversed`). |

## 22.12 Day 22 Practice Questions

1. What does `iter()` return for a list?
2. What error does `next()` raise when an iterator is empty, and how can you avoid it?
3. What is the type of `(n for n in range(3))`?
4. What is the output of `g = (x for x in [1, 2, 3]); print(list(g)); print(list(g))`?
5. Which two methods must a custom iterator class define?
6. Why is `sum(x * x for x in range(10**6))` better than `sum([x * x for x in range(10**6)])`?
7. What does a generator function return when it is called?
8. What does `list(islice(count_up(100), 3))` give if `count_up(limit)` yields `1, 2, 3, ...`?

### Answers (Day 22 Practice Questions)

1. A `list_iterator` object.
2. `StopIteration`. Give a default: `next(it, None)`, or catch it with `try/except`.
3. `generator`.
4. `[1, 2, 3]` then `[]`.
5. `__iter__` and `__next__`.
6. The generator version never builds the list of a million squares, so it uses much less memory.
7. A generator object. The body does not run until you call `next()` (or loop over it).
8. `[1, 2, 3]`.

## 22.13 Day 22 Coding Exercises

### Exercise 1: Even numbers up to a limit

Write a generator `evens(limit)` that yields the even numbers from 0 to `limit` (inclusive).

```python
def evens(limit):
    for n in range(0, limit + 1, 2):
        yield n


print(list(evens(10)))
```

**Output:**
```
[0, 2, 4, 6, 8, 10]
```

### Exercise 2: A reverse iterator class

Write a class `Reverse` that loops over any sequence backwards using `__iter__` and `__next__`.

```python
class Reverse:
    def __init__(self, sequence):
        self.sequence = sequence
        self.index = len(sequence)

    def __iter__(self):
        return self

    def __next__(self):
        if self.index == 0:
            raise StopIteration
        self.index -= 1
        return self.sequence[self.index]


print(list(Reverse("abc")))
print(list(Reverse([1, 2, 3, 4])))
```

**Output:**
```
['c', 'b', 'a']
[4, 3, 2, 1]
```

### Exercise 3: Word lengths

Write a generator that yields the length of each word in a sentence.

```python
def word_lengths(sentence):
    for word in sentence.split():
        yield len(word)


print(list(word_lengths("Hello to Python")))
```

**Output:**
```
[5, 2, 6]
```

### Exercise 4: Cycle through items

Write a generator `cycle(items)` that repeats the items forever. Show the first 7 values of `"ABC"`.

```python
from itertools import islice


def cycle(items):
    while True:
        for item in items:
            yield item


print(list(islice(cycle("ABC"), 7)))
```

**Output:**
```
['A', 'B', 'C', 'A', 'B', 'C', 'A']
```

### Exercise 5: Squares of odd numbers with a generator pipeline

Build a pipeline: numbers 1 to 10 → keep the odd ones → square them → sum.

```python
numbers = range(1, 11)
odds = (n for n in numbers if n % 2 == 1)
squares = (n * n for n in odds)
print(sum(squares))
```

**Output:**
```
165
```

### Exercise 6 (Bonus): Read a file in chunks of N lines

```python
from pathlib import Path

Path("nums.txt").write_text("1\n2\n3\n4\n5\n", encoding="utf-8")


def line_chunks(path, size):
    chunk = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            chunk.append(line.strip())
            if len(chunk) == size:
                yield chunk
                chunk = []
    if chunk:
        yield chunk


for part in line_chunks("nums.txt", 2):
    print(part)
```

**Output:**
```
['1', '2']
['3', '4']
['5']
```

## 22.14 Day 22 Revision Summary

- **Iterable:** can be looped over (`__iter__`). **Iterator:** gives items one by one (`__next__`) and is used up after one pass.
- `iter(x)` creates an iterator. `next(it)` gets the next item. `StopIteration` marks the end; `next(it, default)` avoids the error.
- **Custom iterator:** a class with `__iter__` (return `self`) and `__next__` (return a value or raise `StopIteration`).
- **Generator function:** uses `yield`; pauses and resumes and keeps its local variables. `yield from` delegates to another iterable.
- **Generator expression:** `(expr for x in it)`. Lazy and one-pass.
- Generators are **lazy** and **memory efficient**. Chain them to build pipelines.

## 22.15 Day 22 Daily Quiz

1. Which function turns an iterable into an iterator? (`iter()`)
2. What does a generator function contain? (`yield`)
3. What exception ends an iterator? (`StopIteration`)
4. `(x for x in range(3))` is a ______ . (generator expression)
5. True or false: you can loop over the same generator twice. (False)

## 22.16 Day 22 Checkpoint Test

1. Explain, in your own words, why `for x in my_list` works but `next(my_list)` does not.
2. Write a generator that yields the squares of numbers from 1 to `n`.
3. Why can an endless generator be safe to use but an endless list cannot?

## 22.17 Expected Learning Outcome

You can explain how `for` loops work, build custom iterators, write generators and generator expressions, use lazy evaluation to process large or endless data, and design memory-efficient pipelines.

---


# DAY 23: DECORATORS AND ADVANCED FUNCTIONS

## 23.1 Learning Objectives

1. Use functions as objects: pass them, return them, and nest them.
2. Explain **closures** and use `nonlocal`.
3. Write a **decorator** and apply it with the **`@` syntax**.
4. Decorate functions that take arguments and return values.
5. Keep function names and docstrings with **`functools.wraps`**.
6. Write **decorators with arguments**.
7. Build **logging** and **timer** decorators and other practical decorators.

---

## 23.2 Functions Are Objects, and Nested Functions

In Python a function is an object. You can store it in a variable, pass it to another function, and return it from a function. (Day 13 introduced this with higher-order functions.)

```python
def shout(text):
    return text.upper() + "!"


yell = shout                 # a second name for the same function
print(yell("hi"))
print(shout.__name__, yell.__name__)


def apply(func, value):      # a function as an argument
    return func(value)


print(apply(len, "python"))
```

**Output:**
```
HI!
shout shout
6
```

### Nested (inner) functions

A function can be defined **inside** another function. The inner function exists only while the outer function runs, unless you return it.

```python
def outer():
    def inner():
        return "Hello from inner"
    return inner()


print(outer())
```

**Output:**
```
Hello from inner
```

### Returning a function

```python
def make_greeter(greeting):
    def greeter(name):
        return f"{greeting}, {name}!"
    return greeter          # return the function itself (no brackets)


hello = make_greeter("Hello")
namaste = make_greeter("Namaste")
print(hello("Asha"))
print(namaste("Ravi"))
```

**Output:**
```
Hello, Asha!
Namaste, Ravi!
```

> **Important:** `return greeter` returns the function. `return greeter()` would **call** it and return its result.

---

## 23.3 Closures

A **closure** is an inner function that **remembers the variables** of the outer function, even after the outer function has finished.

```python
def make_multiplier(factor):
    def multiply(x):
        return x * factor      # "factor" comes from the outer function
    return multiply


double = make_multiplier(2)
triple = make_multiplier(3)
print(double(5), triple(5))
print(double.__closure__[0].cell_contents)
```

**Output:**
```
10 15
2
```

**Explanation:** `make_multiplier(2)` has already finished, yet `double` still knows that `factor` is 2. Python keeps that value in the function's `__closure__`. `double` and `triple` each keep their own `factor`.

### Changing a remembered variable: `nonlocal`

An inner function can **read** an outer variable freely. To **change** it, declare it `nonlocal`.

```python
def make_counter():
    count = 0

    def counter():
        nonlocal count
        count += 1
        return count

    return counter


c1 = make_counter()
c2 = make_counter()
print(c1(), c1(), c1())
print(c2())
```

**Output:**
```
1 2 3
1
```

Each counter has its own private `count`. There is no global variable and no class.

### What happens without `nonlocal`

```python
def broken_counter():
    count = 0

    def counter():
        count += 1          # Python treats "count" as a new local variable
        return count

    return counter


try:
    broken_counter()()
except UnboundLocalError as error:
    print("UnboundLocalError:", error)
```

**Output:**
```
UnboundLocalError: cannot access local variable 'count' where it is not associated with a value
```

| Keyword | Used for |
|---------|----------|
| `global x` | Change a module-level variable from inside a function |
| `nonlocal x` | Change a variable of the **enclosing function** from an inner function |

---

## 23.4 What Are Decorators? Function Wrapping

**Simple definition:** A decorator is a function that **takes a function, wraps extra behaviour around it, and returns the new function.**

**Why use one?** To add behaviour such as logging, timing, access checks, or caching to many functions **without changing their code**.

Real-life picture: gift-wrapping. The gift (the function) stays the same; the wrapper adds something around it.

### Wrapping by hand

```python
def add_stars(func):
    def wrapper():
        print("*" * 10)
        func()               # call the original function
        print("*" * 10)
    return wrapper


def say_hello():
    print("Hello!")


say_hello = add_stars(say_hello)    # replace the name with the wrapped version
say_hello()
```

**Output:**
```
**********
Hello!
**********
```

**Step by step:**
1. `add_stars(say_hello)` receives the original function as `func`.
2. It defines `wrapper`, which prints stars, calls `func()`, then prints stars.
3. It returns `wrapper`. We store it under the old name `say_hello`.
4. Calling `say_hello()` now runs `wrapper()`.

---

## 23.5 The `@` Syntax

Writing `say_hello = add_stars(say_hello)` is repetitive. Python provides a shortcut: put `@decorator_name` on the line above the function.

```python
def add_stars(func):
    def wrapper():
        print("*" * 10)
        func()
        print("*" * 10)
    return wrapper


@add_stars                  # same as: say_goodbye = add_stars(say_goodbye)
def say_goodbye():
    print("Goodbye!")


say_goodbye()
```

**Output:**
```
**********
Goodbye!
**********
```

---

## 23.6 Decorating Functions with Arguments and Return Values

Real functions take arguments and return values, so the wrapper must pass them through. Use `*args` and `**kwargs` (Day 13) so the decorator works with **any** function.

```python
def announce(func):
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result}")
        return result            # do not forget to return the result
    return wrapper


@announce
def add(a, b):
    return a + b


total = add(3, 4)
print("Total:", total)
add(a=1, b=2)
```

**Output:**
```
Calling add
add returned 7
Total: 7
Calling add
add returned 3
```

---

## 23.7 `functools.wraps`: Keep the Original Identity

A plain wrapper replaces the original function, so `__name__` and `__doc__` become those of `wrapper`. This confuses debugging tools and documentation. The fix is `@wraps(func)` from `functools`.

```python
from functools import wraps


def plain(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper


def better(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper


@plain
def f1():
    """Doc of f1"""


@better
def f2():
    """Doc of f2"""


print(f1.__name__, f1.__doc__)
print(f2.__name__, f2.__doc__)
print(f2.__wrapped__.__name__)
```

**Output:**
```
wrapper None
f2 Doc of f2
f2
```

> **Best practice:** always use `@wraps(func)` inside your decorators.

---

## 23.8 Decorators with Arguments

Sometimes the decorator needs its own settings, such as `@repeat(3)`. That needs **three** levels of functions:

1. The outer function receives the settings (`times`) and returns the real decorator.
2. The decorator receives the function (`func`) and returns the wrapper.
3. The wrapper receives the call arguments.

```python
from functools import wraps


def repeat(times):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            result = None
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator


@repeat(3)                      # same as: greet = repeat(3)(greet)
def greet(name):
    print(f"Hi, {name}")


greet("Asha")
```

**Output:**
```
Hi, Asha
Hi, Asha
Hi, Asha
```

**Explanation:** `repeat(3)` runs first and returns `decorator`. Then `decorator(greet)` runs and returns `wrapper`. The name `greet` now refers to `wrapper`.

---

## 23.9 A Logging Decorator

A logging decorator records every call: the function name, the arguments, the result, and any error. We use Python's `logging` module (more on it on Day 26). Here it is set up to print to the screen.

```python
import logging
import sys
from functools import wraps

logging.basicConfig(stream=sys.stdout, level=logging.INFO,
                    format="%(levelname)s: %(message)s")


def log_calls(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        logging.info("Calling %s with args=%s kwargs=%s", func.__name__, args, kwargs)
        try:
            result = func(*args, **kwargs)
        except Exception as error:
            logging.error("%s raised %s: %s", func.__name__, type(error).__name__, error)
            raise                      # let the caller handle it too
        logging.info("%s returned %r", func.__name__, result)
        return result
    return wrapper


@log_calls
def divide(a, b):
    return a / b


divide(10, 4)
try:
    divide(1, 0)
except ZeroDivisionError:
    print("handled outside")
```

**Output:**
```
INFO: Calling divide with args=(10, 4) kwargs={}
INFO: divide returned 2.5
INFO: Calling divide with args=(1, 0) kwargs={}
ERROR: divide raised ZeroDivisionError: division by zero
handled outside
```

---

## 23.10 A Timer Decorator

A timer decorator measures how long a function takes. `time.perf_counter()` is the best clock for this.

```python
import time
from functools import wraps


def timer(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__} took {elapsed:.1f} seconds")
        return result
    return wrapper


@timer
def slow_task():
    time.sleep(0.2)
    return "done"


print(slow_task())
```

**Output:**
```
slow_task took 0.2 seconds
done
```

> The time printed on your computer will be very close to 0.2 but can differ slightly. Real programs often show more decimals, such as `{elapsed:.4f}`.

---

## 23.11 More Tools: Stacking, Built-in Decorators and `functools`

### Stacking decorators

Several decorators can be applied to one function. The one **closest to the function** is applied first.

```python
def bold(func):
    def wrapper():
        return "<b>" + func() + "</b>"
    return wrapper


def italic(func):
    def wrapper():
        return "<i>" + func() + "</i>"
    return wrapper


@bold
@italic
def text():
    return "hello"


print(text())
```

**Output:**
```
<b><i>hello</i></b>
```

`@bold @italic def text` means `text = bold(italic(text))`.

### Decorators you already know

| Decorator | Purpose | Day |
|-----------|---------|-----|
| `@staticmethod`, `@classmethod` | Change how a method receives its first argument | 20 |
| `@property` | Turn a method into an attribute | 20 |
| `@abstractmethod` | Force subclasses to implement a method | 21 |
| `@functools.wraps` | Copy the original function's name and docstring | 23 |
| `@functools.lru_cache` | Remember results of earlier calls (caching) | 23 |

### `lru_cache`: caching results

```python
from functools import lru_cache


@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)


print(fib(30))
print(fib.cache_info())
```

**Output:**
```
832040
CacheInfo(hits=28, misses=31, maxsize=None, currsize=31)
```

Without the cache, `fib(30)` makes about 2.7 million calls. With the cache, each value of `n` from 0 to 30 is calculated once (31 misses).

### `functools.partial` and `reduce`

```python
from functools import partial, reduce


def power(base, exponent):
    return base ** exponent


square = partial(power, exponent=2)        # fix one argument in advance
print(square(7))

print(reduce(lambda a, b: a * b, [1, 2, 3, 4]))    # ((1*2)*3)*4
```

**Output:**
```
49
24
```

---

## 23.12 Practical Examples

### Example 1: Access control

```python
from functools import wraps


def require_admin(func):
    @wraps(func)
    def wrapper(user, *args, **kwargs):
        if user.get("role") != "admin":
            raise PermissionError(f"{user['name']} is not allowed")
        return func(user, *args, **kwargs)
    return wrapper


@require_admin
def delete_account(user, account_id):
    return f"Account {account_id} deleted by {user['name']}"


print(delete_account({"name": "Asha", "role": "admin"}, 7))
try:
    delete_account({"name": "Ravi", "role": "user"}, 7)
except PermissionError as error:
    print("Denied:", error)
```

**Output:**
```
Account 7 deleted by Asha
Denied: Ravi is not allowed
```

### Example 2: Retry a flaky operation

```python
from functools import wraps


def retry(times):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except ConnectionError as error:
                    print(f"Attempt {attempt} failed: {error}")
            raise ConnectionError("All attempts failed")
        return wrapper
    return decorator


calls = {"n": 0}


@retry(3)
def flaky():
    calls["n"] += 1
    if calls["n"] < 3:
        raise ConnectionError("network down")
    return "connected"


print(flaky())
```

**Output:**
```
Attempt 1 failed: network down
Attempt 2 failed: network down
connected
```

### Example 3: Count how many times a function is called

A function is an object, so we can give it an attribute.

```python
from functools import wraps


def count_calls(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper


@count_calls
def hello():
    return "hi"


hello()
hello()
hello()
print(hello.calls)
```

**Output:**
```
3
```

### Example 4: Validate arguments

```python
from functools import wraps


def positive_only(func):
    @wraps(func)
    def wrapper(*args):
        if any(a <= 0 for a in args):
            raise ValueError("All arguments must be positive")
        return func(*args)
    return wrapper


@positive_only
def area(width, height):
    return width * height


print(area(3, 4))
try:
    area(-1, 5)
except ValueError as error:
    print("Error:", error)
```

**Output:**
```
12
Error: All arguments must be positive
```

---

## 23.13 Common Mistakes (Day 23)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Forgetting to `return wrapper` | The decorated name becomes `None` | End the decorator with `return wrapper` |
| Forgetting `return result` inside the wrapper | The decorated function always returns `None` | `return func(*args, **kwargs)` |
| Writing `return wrapper()` | Calls the wrapper immediately | Return the function: `return wrapper` |
| Wrapper without `*args, **kwargs` | Breaks when the function has arguments | Accept and pass them on |
| Not using `@wraps` | Name and docstring are lost | Add `@wraps(func)` |
| Using `@repeat` instead of `@repeat(3)` | The function is passed as `times` | Add the brackets when the decorator takes arguments |
| Changing an outer variable without `nonlocal` | `UnboundLocalError` | Declare `nonlocal` |
| Stacking in the wrong order | Unexpected results | The decorator nearest the function runs first |

## 23.14 Day 23 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is a decorator? | A function that takes a function and returns a new function with added behaviour. |
| 2 | What does `@decorator` do? | `@decorator` above `def f` is the same as `f = decorator(f)`. |
| 3 | What is a closure? | An inner function that remembers variables from its enclosing function. |
| 4 | Why use `nonlocal`? | To rebind a variable of the enclosing function from an inner function. |
| 5 | Why use `functools.wraps`? | It copies `__name__`, `__doc__` and other metadata to the wrapper. |
| 6 | Why do wrappers use `*args, **kwargs`? | So the decorator works for any function signature. |
| 7 | How do you write a decorator that takes arguments? | Add one more outer level: `def deco(arg): def decorator(func): def wrapper(...)`. |
| 8 | In which order are stacked decorators applied? | From the bottom (closest to the function) upward. |
| 9 | Name a built-in decorator. | `@property`, `@staticmethod`, `@classmethod`, `@lru_cache`, `@wraps`. |
| 10 | What does `lru_cache` do? | Stores results of earlier calls so repeated calls with the same arguments return instantly. |
| 11 | Can a class be a decorator? | Yes. A class with `__call__` can wrap a function. |
| 12 | Give two real uses of decorators. | Logging, timing, authentication, caching, retrying, validation. |

## 23.15 Day 23 Practice Questions

1. What is the difference between `return inner` and `return inner()`?
2. What is a closure? Give a one-line example.
3. What does `@my_decorator` placed above `def f()` do?
4. Why is `functools.wraps` used?
5. What is printed by `print(f.__name__)` if `f` was decorated with a decorator that does **not** use `@wraps` and its wrapper is named `wrapper`?
6. Which keyword lets an inner function change a variable of its outer function?
7. How many nested function levels does `@repeat(3)` need, and why?
8. If you stack `@a` above `@b` above `def f`, which decorator is applied first?

### Answers (Day 23 Practice Questions)

1. `return inner` returns the function itself; `return inner()` calls it and returns its result.
2. A closure is an inner function that remembers outer variables, e.g. `def make(n): return lambda x: x * n`.
3. It is the same as `f = my_decorator(f)`.
4. To keep the original function's name, docstring and metadata on the wrapper.
5. `wrapper`.
6. `nonlocal`.
7. Three: the outer function takes `3`, the middle one takes the function, and the inner wrapper takes the call arguments.
8. `@b` is applied first (it is closest to `f`); then `@a` wraps the result.

## 23.16 Day 23 Coding Exercises

### Exercise 1: An `uppercase` decorator

Write a decorator that converts the returned string to upper case.

```python
from functools import wraps


def uppercase(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs).upper()
    return wrapper


@uppercase
def greet(name):
    return f"hello, {name}"


print(greet("asha"))
```

**Output:**
```
HELLO, ASHA
```

### Exercise 2: Memoize

Write a `memoize` decorator that stores results in a dictionary. Show that the function body runs only once for repeated arguments.

```python
from functools import wraps


def memoize(func):
    cache = {}

    @wraps(func)
    def wrapper(n):
        if n not in cache:
            cache[n] = func(n)
        return cache[n]
    return wrapper


real_calls = 0


@memoize
def slow_square(n):
    global real_calls
    real_calls += 1
    return n * n


print(slow_square(4), slow_square(4), slow_square(5))
print("Real calls:", real_calls)
```

**Output:**
```
16 16 25
Real calls: 2
```

### Exercise 3: A decorator with an argument: limit the number of calls

```python
from functools import wraps


def limit_calls(max_calls):
    def decorator(func):
        count = 0

        @wraps(func)
        def wrapper(*args, **kwargs):
            nonlocal count
            if count >= max_calls:
                raise RuntimeError(f"{func.__name__} can be called only {max_calls} times")
            count += 1
            return func(*args, **kwargs)
        return wrapper
    return decorator


@limit_calls(2)
def ping():
    return "pong"


print(ping())
print(ping())
try:
    ping()
except RuntimeError as error:
    print(error)
```

**Output:**
```
pong
pong
ping can be called only 2 times
```

### Exercise 4: A closure that accumulates

Write `make_accumulator()` that returns a function. Each call adds the given number to a running total and returns the total.

```python
def make_accumulator():
    total = 0

    def add(amount):
        nonlocal total
        total += amount
        return total

    return add


acc = make_accumulator()
print(acc(10), acc(5), acc(1))
```

**Output:**
```
10 15 16
```

### Exercise 5: Convert arguments to integers

```python
from functools import wraps


def ensure_ints(func):
    @wraps(func)
    def wrapper(*args):
        return func(*(int(a) for a in args))
    return wrapper


@ensure_ints
def add(a, b):
    return a + b


print(add("3", 4.9))
```

**Output:**
```
7
```

### Exercise 6 (Bonus): A timer that accepts the number of decimals

```python
import time
from functools import wraps


def timer(decimals=1):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            start = time.perf_counter()
            result = func(*args, **kwargs)
            elapsed = time.perf_counter() - start
            print(f"{func.__name__}: {round(elapsed, decimals)} s")
            return result
        return wrapper
    return decorator


@timer(decimals=1)
def nap():
    time.sleep(0.3)


nap()
```

**Output:**
```
nap: 0.3 s
```

## 23.17 Day 23 Revision Summary

- Functions are objects: assign, pass, return, and nest them.
- A **closure** remembers outer variables; use `nonlocal` to change them.
- A **decorator** takes a function and returns a wrapped function. `@deco` above `def f` means `f = deco(f)`.
- The wrapper should accept `*args, **kwargs`, return the result, and use `@wraps(func)`.
- **Decorators with arguments** need three levels: `@repeat(3)` is `repeat(3)(func)`.
- Common decorators: logging, timer, access control, retry, caching (`lru_cache`), call counting, validation.
- Stacked decorators apply from the bottom upward.

## 23.18 Day 23 Daily Quiz

1. `@d` above `def f` equals `f = ______`. (`d(f)`)
2. Which module provides `wraps`? (`functools`)
3. A function that remembers outer variables is a ______ . (closure)
4. Which keyword changes an enclosing variable? (`nonlocal`)
5. Which built-in decorator caches results? (`functools.lru_cache`)

## 23.19 Day 23 Checkpoint Test

1. Write a decorator `shout` that makes a function's returned text upper case.
2. Explain why `@wraps` matters when you print `func.__name__`.
3. Write the three-level structure of a decorator that takes an argument.

## 23.20 Expected Learning Outcome

You can explain closures, write decorators (with and without arguments) that preserve function metadata, build logging, timer, retry and caching decorators, and read decorated code with confidence.

---


# DAY 24: DATABASE PROGRAMMING WITH SQLITE

## 24.1 Learning Objectives

1. Explain what a database is and use the standard terminology.
2. Describe tables, rows, columns, **primary keys** and **foreign keys**.
3. Write basic **SQL**: `CREATE`, `INSERT`, `SELECT`, `UPDATE`, `DELETE`.
4. Use the **`sqlite3`** module: connection, cursor, `execute`, `commit`.
5. Use **parameterized queries** and explain why they prevent SQL injection.
6. Use **transactions** (`commit`, `rollback`).
7. Build a small Python class that stores data in SQLite.

---

## 24.2 What is a Database?

**Simple definition:** A database is an organised collection of data stored so that programs can **search, add, change and delete** it quickly and safely.

**Why not just use files?** Text, CSV and JSON files (Days 17–18) are fine for small data. A database is better when you need:

- fast searching in thousands or millions of records,
- rules that keep the data correct (no duplicate IDs, no missing names),
- several related tables,
- safe changes (a transaction either fully happens or not at all).

### Database terminology

| Term | Meaning | Example |
|------|---------|---------|
| **Database** | The whole collection of data | `school.db` |
| **DBMS** | Software that manages the database | SQLite, MySQL, PostgreSQL |
| **Table** | A grid of data about one kind of thing | `students` |
| **Row / record / tuple** | One item in a table | one student |
| **Column / field / attribute** | One property of every row | `name`, `marks` |
| **Schema** | The design: tables, columns and their types | |
| **Query** | A question or command sent to the database | `SELECT ...` |
| **Primary key** | Column that uniquely identifies each row | `id` |
| **Foreign key** | Column that refers to a row in another table | `course_id` |
| **Index** | A structure that makes searching faster | index on `name` |
| **Constraint** | A rule on the data | `NOT NULL`, `UNIQUE` |

### Relational databases and SQL

A **relational database** stores data in tables that are linked by keys. You talk to it using **SQL** (Structured Query Language, pronounced "S-Q-L" or "sequel").

### Why SQLite?

SQLite is a complete database in a **single file** (or in memory). There is no server to install or start, and the `sqlite3` module is built into Python. It is used in phones, browsers and many applications. Larger systems (MySQL, PostgreSQL) use the same SQL ideas.

---

## 24.3 Tables, Rows, Columns and Keys

A table called `students`:

| id (primary key) | name | age | marks |
|------------------|------|-----|-------|
| 1 | Asha | 20 | 88.5 |
| 2 | Ravi | 21 | 72.0 |
| 3 | Meera | 19 | 91.0 |

- Each **column** has a name and a type (`id`, `name`, ...).
- Each **row** is one student.

### Primary key

A **primary key** must be **unique** and **not empty** for every row. It lets you find exactly one row. In SQLite, `id INTEGER PRIMARY KEY` is filled in automatically (1, 2, 3, ...) when you do not give a value.

### Foreign key

A **foreign key** is a column whose values must exist in the **primary key** of another table. It links tables together without repeating data.

**courses**

| id | title |
|----|-------|
| 1 | Python |
| 2 | SQL |

**students**

| id | name | course_id (foreign key → courses.id) |
|----|------|---------------------------------------|
| 1 | Asha | 1 |
| 2 | Ravi | 2 |
| 3 | Meera | 1 |

The student table stores only the number `1`, not the word "Python". If the course is renamed, you change it in one place.

---

## 24.4 SQL Basics

SQL commands are grouped by purpose:

| Group | Meaning | Commands |
|-------|---------|----------|
| **DDL** (Data Definition) | Create or change the structure | `CREATE TABLE`, `DROP TABLE`, `ALTER TABLE` |
| **DML** (Data Manipulation) | Change the data | `INSERT`, `UPDATE`, `DELETE` |
| **DQL** (Data Query) | Read the data | `SELECT` |

### The four CRUD operations

| CRUD | SQL | Meaning |
|------|-----|---------|
| **C**reate | `INSERT` | Add a new row |
| **R**ead | `SELECT` | Get rows |
| **U**pdate | `UPDATE` | Change existing rows |
| **D**elete | `DELETE` | Remove rows |

### SQL syntax (read first, run later)

```sql
CREATE TABLE students (
    id    INTEGER PRIMARY KEY,
    name  TEXT NOT NULL,
    age   INTEGER,
    marks REAL
);

INSERT INTO students (name, age, marks) VALUES ('Asha', 20, 88.5);

SELECT name, marks FROM students WHERE marks > 70 ORDER BY marks DESC;

UPDATE students SET marks = 95 WHERE name = 'Asha';

DELETE FROM students WHERE id = 3;
```

> **Warning:** `UPDATE` and `DELETE` **without** `WHERE` change or remove **every** row.

### Common SQLite data types

| Type | Stores | Python value |
|------|--------|--------------|
| `INTEGER` | Whole numbers | `int` |
| `REAL` | Decimal numbers | `float` |
| `TEXT` | Text | `str` |
| `BLOB` | Raw bytes | `bytes` |
| `NULL` | No value | `None` |

### Useful `SELECT` parts

| Clause | Purpose | Example |
|--------|---------|---------|
| `WHERE` | Filter rows | `WHERE marks > 70` |
| `ORDER BY` | Sort | `ORDER BY marks DESC` |
| `LIMIT` | Keep only N rows | `LIMIT 3` |
| `LIKE` | Pattern match (`%` = any text) | `WHERE name LIKE 'A%'` |
| `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` | Summaries | `SELECT AVG(marks)` |
| `GROUP BY` | One result per group | `GROUP BY course_id` |
| `JOIN` | Combine tables | `JOIN courses ON ...` |

---

## 24.5 The `sqlite3` Module: Connection and Cursor

| Step | Code | Purpose |
|------|------|---------|
| 1 | `conn = sqlite3.connect("school.db")` | Open (or create) the database file. `":memory:"` makes a temporary database in RAM. |
| 2 | `cur = conn.cursor()` | A **cursor** sends commands and holds results. |
| 3 | `cur.execute(sql, params)` | Run one SQL command. |
| 4 | `cur.fetchone()`, `fetchall()` | Get result rows. |
| 5 | `conn.commit()` | Save the changes permanently. |
| 6 | `conn.close()` | Close the connection. |

```python
import sqlite3

conn = sqlite3.connect(":memory:")
cur = conn.cursor()

cur.execute("""
    CREATE TABLE students (
        id    INTEGER PRIMARY KEY,
        name  TEXT NOT NULL,
        age   INTEGER,
        marks REAL
    )
""")

cur.execute("INSERT INTO students (name, age, marks) VALUES (?, ?, ?)",
            ("Asha", 20, 88.5))
conn.commit()

cur.execute("SELECT * FROM students")
print(cur.fetchall())
conn.close()
```

**Output:**
```
[(1, 'Asha', 20, 88.5)]
```

**Step by step:**
1. `connect(":memory:")` creates a temporary database (it disappears when the program ends).
2. `CREATE TABLE` defines the structure.
3. `?` is a **placeholder**. Python fills it safely with the values in the tuple.
4. `commit()` saves the change.
5. `fetchall()` returns a **list of tuples**, one tuple per row. The `id` was set automatically to `1`.

> **Tip:** `conn.execute(...)` is a shortcut that creates a cursor for you.

---

## 24.6 CRUD Operations in Python

### CREATE and INSERT

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, age INTEGER, marks REAL)")

cur = conn.execute("INSERT INTO students (name, age, marks) VALUES (?, ?, ?)", ("Asha", 20, 88.5))
print("New id:", cur.lastrowid)

rows = [("Ravi", 21, 72.0), ("Meera", 19, 91.0), ("Kabir", 22, 65.5)]
cur = conn.executemany("INSERT INTO students (name, age, marks) VALUES (?, ?, ?)", rows)
print("Rows added:", cur.rowcount)
conn.commit()

print(conn.execute("SELECT COUNT(*) FROM students").fetchone())
```

**Output:**
```
New id: 1
Rows added: 3
(4,)
```

- `lastrowid` is the primary key of the row just inserted.
- `executemany` runs one statement for many rows.
- `fetchone()` returns one row (a tuple) or `None`.

### SELECT: reading data

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, age INTEGER, marks REAL)")
conn.executemany("INSERT INTO students (name, age, marks) VALUES (?, ?, ?)",
                 [("Asha", 20, 88.5), ("Ravi", 21, 72.0), ("Meera", 19, 91.0), ("Kabir", 22, 65.5)])

print(conn.execute("SELECT name, marks FROM students WHERE marks > 70 ORDER BY marks DESC").fetchall())
print(conn.execute("SELECT name FROM students WHERE name LIKE 'A%'").fetchall())
print(conn.execute("SELECT COUNT(*), AVG(marks), MAX(marks) FROM students").fetchone())
print(conn.execute("SELECT name FROM students ORDER BY marks DESC LIMIT 2").fetchall())

for row in conn.execute("SELECT id, name FROM students WHERE age >= 21 ORDER BY id"):
    print(row)
```

**Output:**
```
[('Meera', 91.0), ('Asha', 88.5), ('Ravi', 72.0)]
[('Asha',)]
(4, 79.25, 91.0)
[('Meera',), ('Asha',)]
(2, 'Ravi')
(4, 'Kabir')
```

**Ways to read results:**

| Method | Returns |
|--------|---------|
| `fetchone()` | The next row, or `None` |
| `fetchmany(n)` | A list of up to `n` rows |
| `fetchall()` | A list of all remaining rows |
| `for row in cursor:` | One row at a time (memory friendly) |

### UPDATE

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, marks REAL)")
conn.executemany("INSERT INTO students (name, marks) VALUES (?, ?)", [("Asha", 88.5), ("Ravi", 72.0)])

cur = conn.execute("UPDATE students SET marks = marks + ? WHERE name = ?", (5, "Ravi"))
conn.commit()
print("Rows changed:", cur.rowcount)
print(conn.execute("SELECT name, marks FROM students ORDER BY id").fetchall())

cur = conn.execute("UPDATE students SET marks = 0 WHERE name = ?", ("Nobody",))
print("Rows changed:", cur.rowcount)
```

**Output:**
```
Rows changed: 1
[('Asha', 88.5), ('Ravi', 77.0)]
Rows changed: 0
```

`rowcount` tells you how many rows were affected. `0` means no row matched.

### DELETE

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, marks REAL)")
conn.executemany("INSERT INTO students (name, marks) VALUES (?, ?)",
                 [("Asha", 88.5), ("Ravi", 72.0), ("Kabir", 65.5)])

cur = conn.execute("DELETE FROM students WHERE marks < ?", (70,))
conn.commit()
print("Deleted:", cur.rowcount)
print(conn.execute("SELECT name FROM students ORDER BY id").fetchall())
```

**Output:**
```
Deleted: 1
[('Asha',), ('Ravi',)]
```

### Constraints protect your data

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE)")
conn.execute("INSERT INTO users (email) VALUES ('asha@example.com')")

for email in ["asha@example.com", None]:
    try:
        conn.execute("INSERT INTO users (email) VALUES (?)", (email,))
    except sqlite3.IntegrityError as error:
        print("IntegrityError:", error)
```

**Output:**
```
IntegrityError: UNIQUE constraint failed: users.email
IntegrityError: NOT NULL constraint failed: users.email
```

---

## 24.7 Parameterized Queries and SQL Injection

**Never build SQL by putting user text straight into the string.** A user can type SQL code and change what your query does. This attack is called **SQL injection**.

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE users (name TEXT, password TEXT)")
conn.execute("INSERT INTO users VALUES ('asha', 'secret1')")
conn.execute("INSERT INTO users VALUES ('ravi', 'secret2')")

name = "nobody"
password = "' OR '1'='1"          # what an attacker types

unsafe = f"SELECT name FROM users WHERE name = '{name}' AND password = '{password}'"
print(unsafe)
print("Unsafe result:", conn.execute(unsafe).fetchall())

safe = "SELECT name FROM users WHERE name = ? AND password = ?"
print("Safe result:", conn.execute(safe, (name, password)).fetchall())
```

**Output:**
```
SELECT name FROM users WHERE name = 'nobody' AND password = '' OR '1'='1'
Unsafe result: [('asha',), ('ravi',)]
Safe result: []
```

**Explanation:** In the unsafe version the attacker's text became part of the SQL. `OR '1'='1'` is always true, so every user was returned. With `?` placeholders, the value is sent **separately** as data and is never treated as SQL, so nothing matches.

| Do | Do not |
|----|--------|
| `execute("... WHERE name = ?", (name,))` | `execute(f"... WHERE name = '{name}'")` |
| Pass parameters as a **tuple**, even for one value: `(name,)` | Use `+` or f-strings to build SQL with user input |

> **Note:** Placeholders work for **values** only. Table and column names cannot be parameters.

---

## 24.8 Transactions: `commit` and `rollback`

A **transaction** is a group of changes that must **all** succeed or **all** be cancelled. Classic example: moving money. If subtracting works but adding fails, you must undo the subtraction.

- `conn.commit()` makes the changes permanent.
- `conn.rollback()` cancels changes since the last commit.
- `with conn:` commits automatically if the block finishes normally and **rolls back** if an exception occurs.

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE accounts (name TEXT PRIMARY KEY, balance REAL)")
conn.executemany("INSERT INTO accounts VALUES (?, ?)", [("Asha", 500.0), ("Ravi", 100.0)])
conn.commit()


def transfer(conn, source, target, amount):
    try:
        with conn:                                   # commit or rollback
            conn.execute("UPDATE accounts SET balance = balance - ? WHERE name = ?",
                         (amount, source))
            balance = conn.execute("SELECT balance FROM accounts WHERE name = ?",
                                   (source,)).fetchone()[0]
            if balance < 0:
                raise ValueError("Insufficient funds")
            conn.execute("UPDATE accounts SET balance = balance + ? WHERE name = ?",
                         (amount, target))
        print(f"Transferred {amount}")
    except ValueError as error:
        print("Failed:", error)


transfer(conn, "Asha", "Ravi", 200)
transfer(conn, "Ravi", "Asha", 1000)
print(conn.execute("SELECT * FROM accounts ORDER BY name").fetchall())
```

**Output:**
```
Transferred 200
Failed: Insufficient funds
[('Asha', 300.0), ('Ravi', 300.0)]
```

**Explanation:** In the second transfer, Ravi's balance became -700 inside the transaction. The `ValueError` made `with conn:` **roll back**, so Ravi's balance returned to 300.

### Manual commit and rollback

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE items (name TEXT)")
conn.execute("INSERT INTO items VALUES ('keep')")
conn.commit()

conn.execute("INSERT INTO items VALUES ('discard')")
conn.rollback()                       # cancel the last insert

print(conn.execute("SELECT name FROM items").fetchall())
```

**Output:**
```
[('keep',)]
```

---

## 24.9 Foreign Keys and JOINs

SQLite does **not** check foreign keys unless you switch them on with `PRAGMA foreign_keys = ON` for each connection.

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")

conn.execute("CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL)")
conn.execute("""
    CREATE TABLE students (
        id        INTEGER PRIMARY KEY,
        name      TEXT NOT NULL,
        course_id INTEGER,
        FOREIGN KEY (course_id) REFERENCES courses(id)
    )
""")

conn.executemany("INSERT INTO courses VALUES (?, ?)", [(1, "Python"), (2, "SQL")])
conn.executemany("INSERT INTO students (name, course_id) VALUES (?, ?)",
                 [("Asha", 1), ("Ravi", 2), ("Meera", 1)])

try:
    conn.execute("INSERT INTO students (name, course_id) VALUES ('Kabir', 99)")
except sqlite3.IntegrityError as error:
    print("IntegrityError:", error)

query = """
    SELECT students.name, courses.title
    FROM students JOIN courses ON students.course_id = courses.id
    ORDER BY students.name
"""
for row in conn.execute(query):
    print(row)

summary = """
    SELECT courses.title, COUNT(*)
    FROM students JOIN courses ON students.course_id = courses.id
    GROUP BY courses.title
    ORDER BY courses.title
"""
print(conn.execute(summary).fetchall())
```

**Output:**
```
IntegrityError: FOREIGN KEY constraint failed
('Asha', 'Python')
('Meera', 'Python')
('Ravi', 'SQL')
[('Python', 2), ('SQL', 1)]
```

**Explanation:**
- Course `99` does not exist, so the foreign key rule rejected the insert.
- `JOIN ... ON` matches each student with the course whose `id` equals the student's `course_id`.
- `GROUP BY` with `COUNT(*)` counts students per course.

---

## 24.10 Rows as Dictionaries: `row_factory`

By default each row is a tuple, so you must remember column positions. Setting `row_factory = sqlite3.Row` lets you use column names.

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, marks REAL)")
conn.execute("INSERT INTO students (name, age, marks) VALUES ('Asha', 20, 88.5)")

row = conn.execute("SELECT * FROM students WHERE id = 1").fetchone()
print(row["name"], row["marks"])
print(dict(row))
print(row.keys())
```

**Output:**
```
Asha 88.5
{'id': 1, 'name': 'Asha', 'age': 20, 'marks': 88.5}
['id', 'name', 'age', 'marks']
```

---

## 24.11 A Database File That Survives Restarts

With `":memory:"` the data disappears. Give a file name and the data is saved on disk.

```python
import sqlite3

conn = sqlite3.connect("school.db")
conn.execute("CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, text TEXT)")
conn.execute("INSERT INTO notes (text) VALUES (?)", ("first note",))
conn.commit()
conn.close()

conn = sqlite3.connect("school.db")            # open it again: the data is still there
print(conn.execute("SELECT * FROM notes").fetchall())
conn.close()
```

**Output:**
```
[(1, 'first note')]
```

> If you run this program a second time on your computer, the table already exists (`IF NOT EXISTS` avoids an error) and a **second** note is added. You can open `school.db` with the free tool *DB Browser for SQLite* or the VS Code extension *SQLite Viewer* to see the data.

---

## 24.12 Practical Example: A `StudentDB` Class

This class hides the SQL behind simple methods. It uses parameterized queries, transactions, a `CHECK` constraint and `row_factory`.

```python
import sqlite3


class StudentDB:
    def __init__(self, path=":memory:"):
        self.conn = sqlite3.connect(path)
        self.conn.row_factory = sqlite3.Row
        self.conn.execute("""
            CREATE TABLE IF NOT EXISTS students (
                id    INTEGER PRIMARY KEY AUTOINCREMENT,
                name  TEXT NOT NULL,
                marks REAL NOT NULL CHECK (marks BETWEEN 0 AND 100)
            )
        """)
        self.conn.commit()

    def add(self, name, marks):
        with self.conn:
            cur = self.conn.execute(
                "INSERT INTO students (name, marks) VALUES (?, ?)", (name, marks))
        return cur.lastrowid

    def get(self, student_id):
        row = self.conn.execute(
            "SELECT * FROM students WHERE id = ?", (student_id,)).fetchone()
        return dict(row) if row else None

    def all(self):
        return [dict(r) for r in self.conn.execute("SELECT * FROM students ORDER BY id")]

    def update_marks(self, student_id, marks):
        with self.conn:
            cur = self.conn.execute(
                "UPDATE students SET marks = ? WHERE id = ?", (marks, student_id))
        return cur.rowcount == 1

    def delete(self, student_id):
        with self.conn:
            cur = self.conn.execute("DELETE FROM students WHERE id = ?", (student_id,))
        return cur.rowcount == 1

    def average(self):
        return self.conn.execute("SELECT AVG(marks) FROM students").fetchone()[0]

    def close(self):
        self.conn.close()


db = StudentDB()
print(db.add("Asha", 88.5), db.add("Ravi", 72))
print(db.get(1))
print(db.update_marks(2, 80))
print(db.update_marks(99, 10))
print(db.average())
print(db.delete(1))
print(db.all())
try:
    db.add("Bad", 150)
except sqlite3.IntegrityError as error:
    print("Rejected:", error)
db.close()
```

**Output:**
```
1 2
{'id': 1, 'name': 'Asha', 'marks': 88.5}
True
False
84.25
True
[{'id': 2, 'name': 'Ravi', 'marks': 80.0}]
Rejected: CHECK constraint failed: marks BETWEEN 0 AND 100
```

**Explanation:**
- `AUTOINCREMENT` makes ids that are never reused.
- `CHECK (marks BETWEEN 0 AND 100)` makes the **database** reject bad marks, even if the Python code forgets to check.
- Each change method returns `True` or `False` by looking at `rowcount`, so the caller knows whether a row was found.
- The same `StudentDB` class can use a file: `StudentDB("school.db")`. On Day 29 you will use this idea in a full project.

---

## 24.13 Common Mistakes (Day 24)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Forgetting `conn.commit()` | Changes are lost when the program ends | Commit, or use `with conn:` |
| Building SQL with f-strings and user input | SQL injection | Use `?` placeholders |
| Passing a single value as `(name)` | `(name)` is not a tuple; error | Use `(name,)` |
| `UPDATE` or `DELETE` without `WHERE` | Changes **all** rows | Always check the `WHERE` |
| Forgetting `PRAGMA foreign_keys = ON` | Bad foreign keys are accepted | Run it after every `connect` |
| Re-running `CREATE TABLE` | `OperationalError: table ... already exists` | `CREATE TABLE IF NOT EXISTS` |
| Using `:memory:` and expecting saved data | Data disappears at exit | Use a file name |
| Not closing the connection | Locked file, resource leak | `conn.close()` |
| Using a table name as a `?` parameter | Not allowed | Check the name against a fixed list and build the SQL yourself |
| Calling `fetchall()` on huge results | High memory use | Loop over the cursor |

## 24.14 Day 24 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is a primary key? | A column (or columns) that uniquely identifies each row; it cannot be `NULL` or duplicated. |
| 2 | What is a foreign key? | A column that refers to the primary key of another table, linking the tables. |
| 3 | What is SQLite? | A lightweight, serverless SQL database stored in a single file; built into Python as `sqlite3`. |
| 4 | What does CRUD mean? | Create, Read, Update, Delete: `INSERT`, `SELECT`, `UPDATE`, `DELETE`. |
| 5 | What is a cursor? | The object used to execute SQL and fetch results. |
| 6 | What is SQL injection and how do you prevent it? | Attacker text becoming part of the SQL. Prevent it with parameterized queries (`?`). |
| 7 | What is a transaction? | A group of operations that all succeed (`commit`) or all fail (`rollback`). |
| 8 | What do `commit()` and `rollback()` do? | `commit` saves the changes; `rollback` cancels changes since the last commit. |
| 9 | Difference between `fetchone`, `fetchmany` and `fetchall`? | One row, up to N rows, or all remaining rows. |
| 10 | What is a JOIN? | It combines rows from two tables using a matching column. |
| 11 | What does `row_factory = sqlite3.Row` do? | Lets you access columns by name instead of by index. |
| 12 | Why use a database instead of a JSON file? | Fast queries, constraints, relationships, and safe transactions for larger or shared data. |
| 13 | What does `PRAGMA foreign_keys = ON` do? | Enables foreign-key checking for that connection. |
| 14 | What does `:memory:` mean? | A temporary database in RAM that disappears when closed. |

## 24.15 Day 24 Practice Questions

1. What is the difference between a table, a row and a column?
2. Write the SQL to select the names of students whose marks are above 80, highest first.
3. Why is `("Asha")` not valid as the parameter for one `?`? What is correct?
4. What does `cursor.rowcount` tell you after an `UPDATE`?
5. What happens if you run `DELETE FROM students` without a `WHERE` clause?
6. Why does `with conn:` help when two related updates must succeed together?
7. What is the output type of `fetchall()`?
8. What problem does a foreign key solve?

### Answers (Day 24 Practice Questions)

1. A table is the whole grid about one kind of thing; a row is one record; a column is one property shared by all rows.
2. `SELECT name FROM students WHERE marks > 80 ORDER BY marks DESC;`
3. `("Asha")` is just the string `"Asha"` in brackets. A tuple needs a comma: `("Asha",)`.
4. The number of rows changed by the statement. `0` means nothing matched.
5. Every row in the table is deleted.
6. It commits if the block finishes normally and rolls back if an exception occurs, so both updates happen or neither does.
7. A list of tuples (or of `sqlite3.Row` objects if `row_factory` is set).
8. It keeps data consistent: a value in the child table must exist in the parent table, and related data is stored once instead of being repeated.

## 24.16 Day 24 Coding Exercises

### Exercise 1: Expensive products

Create a `products` table. Insert Pen (10), Book (150), Bag (800), Pencil (5). Select the products that cost more than 100, cheapest first.

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE products (name TEXT, price REAL)")
conn.executemany("INSERT INTO products VALUES (?, ?)",
                 [("Pen", 10), ("Book", 150), ("Bag", 800), ("Pencil", 5)])
print(conn.execute("SELECT name, price FROM products WHERE price > ? ORDER BY price",
                   (100,)).fetchall())
```

**Output:**
```
[('Book', 150.0), ('Bag', 800.0)]
```

### Exercise 2: Update stock and remove empty items

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE items (name TEXT, qty INTEGER)")
conn.executemany("INSERT INTO items VALUES (?, ?)", [("Pen", 10), ("Ink", 0), ("Cap", 3)])

conn.execute("UPDATE items SET qty = qty - 1 WHERE name = ?", ("Pen",))
conn.execute("DELETE FROM items WHERE qty = 0")
conn.commit()
print(conn.execute("SELECT * FROM items").fetchall())
```

**Output:**
```
[('Pen', 9), ('Cap', 3)]
```

### Exercise 3: Total sales per category

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE sales (category TEXT, amount INTEGER)")
conn.executemany("INSERT INTO sales VALUES (?, ?)",
                 [("Food", 100), ("Tech", 500), ("Food", 250), ("Tech", 300), ("Books", 80)])

query = "SELECT category, SUM(amount) FROM sales GROUP BY category ORDER BY SUM(amount) DESC"
print(conn.execute(query).fetchall())
```

**Output:**
```
[('Tech', 800), ('Food', 350), ('Books', 80)]
```

### Exercise 4: Join authors and books

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT)")
conn.execute("CREATE TABLE books (title TEXT, author_id INTEGER)")
conn.executemany("INSERT INTO authors VALUES (?, ?)", [(1, "Tagore"), (2, "Premchand")])
conn.executemany("INSERT INTO books VALUES (?, ?)",
                 [("Gitanjali", 1), ("Godaan", 2), ("Kabuliwala", 1)])

query = """
    SELECT books.title, authors.name
    FROM books JOIN authors ON books.author_id = authors.id
    ORDER BY books.title
"""
print(conn.execute(query).fetchall())
```

**Output:**
```
[('Gitanjali', 'Tagore'), ('Godaan', 'Premchand'), ('Kabuliwala', 'Tagore')]
```

### Exercise 5: A safe search function

Write `search_by_name(conn, text)` that finds students whose names **contain** the text, ignoring case, using a parameter.

```python
import sqlite3


def search_by_name(conn, text):
    sql = "SELECT name FROM students WHERE LOWER(name) LIKE ? ORDER BY name"
    return [row[0] for row in conn.execute(sql, (f"%{text.lower()}%",))]


conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (name TEXT)")
conn.executemany("INSERT INTO students VALUES (?)", [("Asha",), ("Kasha",), ("Ravi",)])
print(search_by_name(conn, "ASH"))
print(search_by_name(conn, "zzz"))
```

**Output:**
```
['Asha', 'Kasha']
[]
```

### Exercise 6 (Bonus): Convert a table to a list of dictionaries

```python
import sqlite3


def table_to_dicts(conn, table):
    allowed = {"students", "courses"}             # table names cannot be parameters
    if table not in allowed:
        raise ValueError("Unknown table")
    conn.row_factory = sqlite3.Row
    return [dict(row) for row in conn.execute(f"SELECT * FROM {table} ORDER BY 1")]


conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT)")
conn.executemany("INSERT INTO students (name) VALUES (?)", [("Asha",), ("Ravi",)])
print(table_to_dicts(conn, "students"))
```

**Output:**
```
[{'id': 1, 'name': 'Asha'}, {'id': 2, 'name': 'Ravi'}]
```

## 24.17 Day 24 Revision Summary

- A **database** stores organised data; **SQLite** is a built-in, serverless, single-file SQL database.
- **Table** = rows × columns. **Primary key** = unique id. **Foreign key** = link to another table's primary key.
- **CRUD:** `INSERT`, `SELECT`, `UPDATE`, `DELETE`. `CREATE TABLE` defines structure.
- `sqlite3`: `connect()` → `cursor()` / `execute()` → `fetch...()` → `commit()` → `close()`.
- Always use **`?` placeholders** with a tuple of values to stop SQL injection.
- **Transactions:** `commit()` saves, `rollback()` cancels; `with conn:` does it automatically.
- Turn on foreign keys with `PRAGMA foreign_keys = ON`. Use `JOIN` to combine tables, `GROUP BY` to summarise.
- `row_factory = sqlite3.Row` gives access by column name.

## 24.18 Day 24 Daily Quiz

1. Which SQL command adds a row? (`INSERT`)
2. Which method saves changes? (`commit()`)
3. What character marks a placeholder in `sqlite3`? (`?`)
4. A column that identifies each row uniquely is the ______ key. (primary)
5. What does `":memory:"` create? (A temporary in-memory database)

## 24.19 Day 24 Checkpoint Test

1. Design two tables, `courses` and `students`, linked by a foreign key, and write the `CREATE TABLE` statements.
2. Explain with an example why f-strings are dangerous in SQL.
3. Write Python that inserts three rows with `executemany` and prints the one with the highest marks.

## 24.20 Expected Learning Outcome

You can design simple tables with primary and foreign keys, perform all CRUD operations from Python with `sqlite3`, write safe parameterized queries, use transactions, join tables, and wrap database code in a reusable class.

---


# DAY 25: APIs AND HTTP

## 25.1 Learning Objectives

1. Explain what an **API** is and how **client and server** talk to each other.
2. Describe **HTTP**: requests, responses, **methods** (GET, POST, PUT, PATCH, DELETE), **status codes**, **headers**, **query parameters** and the **request body**.
3. Explain **REST** APIs and **JSON** responses.
4. Use the **`requests`** library for every HTTP method.
5. Use **API keys** and other **authentication** basics safely.
6. **Handle API errors**: bad status codes, timeouts and connection problems.
7. Read and call public APIs and test your code against a local practice API.

---

## 25.2 What is an API?

**Simple definition:** An **API** (Application Programming Interface) is a set of rules that lets one program **ask another program to do something or give data**.

**Real-life picture:** In a restaurant you do not walk into the kitchen. You tell the **waiter** what you want, and the waiter brings the food. The API is the waiter: you only need to know the menu (the allowed requests), not how the kitchen works.

| Example | What the API does for you |
|---------|---------------------------|
| Weather app | Asks a weather service for today's temperature |
| "Login with Google" | Asks Google to confirm who you are |
| Payment on a shop site | Asks a payment company to charge a card |
| Maps in a delivery app | Asks a map service for a route |

Python libraries have APIs too (the functions you call). In this chapter, API means a **web API**: one you call over the internet using HTTP.

### Client and server

| Role | Meaning | Example |
|------|---------|---------|
| **Client** | The program that **sends a request** | Your Python script, a browser, a mobile app |
| **Server** | The program that **receives the request and sends a response** | The weather service |

```
 Client (your Python code)  --- request  --->  Server (the API)
                            <--- response ---
```

Every interaction is a **request** followed by a **response**.

---

## 25.3 URLs: The Address of a Resource

A **URL** says where a resource lives. Python can split it into parts with `urllib.parse`.

```python
from urllib.parse import urlparse, parse_qs

url = "https://api.example.com:8080/v1/items/42?done=true&limit=5#top"
p = urlparse(url)

print(p.scheme)
print(p.netloc)
print(p.hostname, p.port)
print(p.path)
print(p.query)
print(parse_qs(p.query))
```

**Output:**
```
https
api.example.com:8080
api.example.com 8080
/v1/items/42
done=true&limit=5
{'done': ['true'], 'limit': ['5']}
```

| Part | Example | Meaning |
|------|---------|---------|
| Scheme | `https` | The protocol (`https` is the secure version of `http`) |
| Host | `api.example.com` | The server's name |
| Port | `8080` | The door on the server (defaults: 80 for http, 443 for https) |
| Path | `/v1/items/42` | Which resource |
| Query | `done=true&limit=5` | Extra options as `name=value` pairs |
| Fragment | `#top` | A place inside a page (not sent to the server) |

An **endpoint** is one URL (plus a method) of an API that does one job, such as `GET /v1/items/42`.

---

## 25.4 HTTP Basics

**HTTP** (HyperText Transfer Protocol) is the language that clients and servers use on the web. **HTTPS** is HTTP with encryption, so others cannot read or change the data on the way. Always use HTTPS for real APIs.

### A request has four parts

| Part | Meaning | Example |
|------|---------|---------|
| **Method** | What you want to do | `GET` |
| **URL** | Which resource | `/items?done=true` |
| **Headers** | Extra information about the request | `Accept: application/json`, `X-API-Key: ...` |
| **Body** | Data you send (optional) | `{"title": "Buy milk"}` |

### A response has three parts

| Part | Meaning | Example |
|------|---------|---------|
| **Status code** | Result of the request | `200 OK` |
| **Headers** | Information about the response | `Content-Type: application/json` |
| **Body** | The data you asked for | `{"id": 1, "title": "Buy milk"}` |

---

## 25.5 HTTP Methods: GET, POST, PUT, PATCH, DELETE

The method says what **action** you want. They match the CRUD operations from Day 24.

| Method | CRUD | Purpose | Has a body? | Safe? | Idempotent? |
|--------|------|---------|-------------|-------|-------------|
| **GET** | Read | Get a resource or a list | No | Yes | Yes |
| **POST** | Create | Create a new resource | Yes | No | No |
| **PUT** | Update | **Replace** a whole resource | Yes | No | Yes |
| **PATCH** | Update | Change **part** of a resource | Yes | No | Not guaranteed |
| **DELETE** | Delete | Remove a resource | Usually no | No | Yes |

- **Safe** means it does not change anything on the server.
- **Idempotent** means doing it once or ten times leaves the server in the same state. (Deleting item 5 ten times still leaves item 5 deleted. Posting ten times creates ten items.)

### Typical REST endpoints for items

| Request | Meaning |
|---------|---------|
| `GET /items` | List all items |
| `GET /items/3` | Get item 3 |
| `POST /items` | Create a new item (data in the body) |
| `PUT /items/3` | Replace item 3 completely |
| `PATCH /items/3` | Change some fields of item 3 |
| `DELETE /items/3` | Delete item 3 |

---

## 25.6 HTTP Status Codes

The first digit tells the story:

| Range | Meaning | Common codes |
|-------|---------|--------------|
| **1xx** | Information | 100 Continue |
| **2xx** | **Success** | 200 OK, 201 Created, 204 No Content |
| **3xx** | Redirection | 301 Moved Permanently, 304 Not Modified |
| **4xx** | **Client error** (your request is wrong) | 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests |
| **5xx** | **Server error** (their problem) | 500 Internal Server Error, 503 Service Unavailable |

Python lists them in the `http.HTTPStatus` enumeration:

```python
from http import HTTPStatus

for code in (200, 201, 204, 301, 400, 401, 403, 404, 429, 500, 503):
    print(code, HTTPStatus(code).phrase)
```

**Output:**
```
200 OK
201 Created
204 No Content
301 Moved Permanently
400 Bad Request
401 Unauthorized
403 Forbidden
404 Not Found
429 Too Many Requests
500 Internal Server Error
503 Service Unavailable
```

| Code | Typical reason |
|------|----------------|
| **401** | You did not send credentials, or they are wrong ("who are you?") |
| **403** | The server knows who you are, but you are not allowed ("you may not") |
| **404** | The URL or resource does not exist |
| **429** | You sent too many requests; wait and slow down |

---

## 25.7 REST APIs

**REST** (Representational State Transfer) is a popular way to design web APIs using HTTP. A **REST API** follows these ideas:

| Idea | Meaning |
|------|---------|
| **Resources** | Things are identified by URLs using nouns: `/users`, `/users/7/orders` |
| **Methods** | HTTP methods say the action: GET, POST, PUT, PATCH, DELETE |
| **Stateless** | Each request carries everything the server needs; the server does not remember you between requests |
| **Representations** | Data usually travels as **JSON** |
| **Status codes** | The response code tells whether it worked |

**Good URL design:** use nouns and plural names (`/items`, not `/getItems`); the method provides the verb.

---

## 25.8 Headers, Query Parameters, Request Body and JSON

### Headers

Headers are `name: value` pairs that describe a request or a response. Common ones:

| Header | Direction | Purpose |
|--------|-----------|---------|
| `Content-Type` | Both | Format of the body, e.g. `application/json` |
| `Accept` | Request | The format you want back |
| `Authorization` | Request | Credentials, e.g. `Bearer <token>` |
| `X-API-Key` | Request | A common place to send an API key |
| `User-Agent` | Request | Name of the client program |
| `Location` | Response | Where the new resource is (after `POST`) |

### Query parameters

Query parameters filter, sort or page the results. They come after `?` in the URL and are separated by `&`. Special characters must be encoded (a space becomes `+` or `%20`). Let Python do it.

```python
from urllib.parse import urlencode

params = {"q": "python tutorial", "page": 2, "lang": "en"}
print(urlencode(params))
```

**Output:**
```
q=python+tutorial&page=2&lang=en
```

With the `requests` library you only pass a dictionary and it builds the query for you. The next example prepares (but does **not** send) a request, so you can see what would be sent:

```python
import requests

req = requests.Request(
    "GET",
    "https://api.example.com/search",
    params={"q": "data science", "page": 2},
    headers={"Accept": "application/json"},
)
prepared = req.prepare()

print(prepared.method)
print(prepared.url)
print(prepared.headers["Accept"])
```

**Output:**
```
GET
https://api.example.com/search?q=data+science&page=2
application/json
```

### Request body

`POST`, `PUT` and `PATCH` send data in the **body**. With `json=...`, `requests` converts the dictionary to JSON text and sets `Content-Type: application/json`.

```python
import requests

req = requests.Request(
    "POST",
    "https://api.example.com/items",
    json={"title": "Buy milk", "done": False},
    headers={"X-API-Key": "abc"},
)
prepared = req.prepare()

print(prepared.method, prepared.url)
print(prepared.headers["Content-Type"])
print(prepared.body)
```

**Output:**
```
POST https://api.example.com/items
application/json
b'{"title": "Buy milk", "done": false}'
```

| Parameter of `requests` | Sends |
|-------------------------|-------|
| `params={...}` | Query string (`?a=1&b=2`) |
| `json={...}` | JSON body with the right `Content-Type` |
| `data={...}` | Form-style body (`a=1&b=2`) |
| `headers={...}` | Request headers |
| `timeout=5` | Give up after 5 seconds |

### JSON responses

Most APIs reply with **JSON** (Day 18). In Python, `response.json()` converts it to dictionaries and lists, exactly like `json.loads()`.

```python
import json

text = '{"userId": 1, "id": 1, "title": "delectus aut autem", "completed": false}'
data = json.loads(text)                # JSON text -> Python dict

print(type(data).__name__)
print(data["title"], data["completed"])
print(json.dumps(data, indent=2))
```

**Output:**
```
dict
delectus aut autem False
{
  "userId": 1,
  "id": 1,
  "title": "delectus aut autem",
  "completed": false
}
```

> JSON `false` becomes Python `False`, `null` becomes `None`, and objects become dictionaries.

---

## 25.9 The `requests` Library

`requests` is the most popular Python library for calling web APIs. It is not part of the standard library, so install it once:

```bash
pip install requests
```

### The basic calls

```python
import requests

response = requests.get("https://example.com/api/items", params={"page": 1}, timeout=5)
response = requests.post(url, json={"title": "New"}, timeout=5)
response = requests.put(url, json={"title": "Replaced", "done": False}, timeout=5)
response = requests.patch(url, json={"done": True}, timeout=5)
response = requests.delete(url, timeout=5)
```

### The `Response` object

| Attribute / method | Meaning |
|--------------------|---------|
| `response.status_code` | The number, e.g. `200` |
| `response.ok` | `True` if the status is below 400 |
| `response.json()` | The body converted from JSON |
| `response.text` | The body as text |
| `response.content` | The body as bytes (images, files) |
| `response.headers` | The response headers (case-insensitive dictionary) |
| `response.url` | The final URL, including the query string |
| `response.raise_for_status()` | Raises `requests.HTTPError` for 4xx and 5xx |
| `response.elapsed` | How long the request took |

### Always set a `timeout`

Without `timeout`, `requests` may wait **forever** if the server does not answer. Use `timeout=5` (seconds) on every call.

### Sessions

If you make many calls to the same API, a `Session` reuses the connection and lets you set common headers once.

```python
import requests

session = requests.Session()
session.headers.update({"X-API-Key": "secret123"})

response = session.get("http://127.0.0.1:8000/items", timeout=5)   # key sent automatically
```

---

## 25.10 Authentication Basics and API Keys

**Authentication** proves **who you are**. **Authorization** decides **what you may do**. Many APIs need credentials, so the server can identify you, apply limits, or charge you.

| Method | How it is sent | Used for |
|--------|----------------|----------|
| **API key** | A header (`X-API-Key: ...`) or a query parameter (`?api_key=...`) | Simple identification of your app |
| **Bearer token** | `Authorization: Bearer <token>` | Tokens from a login or OAuth |
| **Basic auth** | `Authorization: Basic <base64 of user:password>` | Simple username and password (use only over HTTPS) |

```python
import os
import requests

os.environ["MY_API_KEY"] = "abc123"      # normally you set this outside the program
api_key = os.environ.get("MY_API_KEY")

headers = {"Authorization": f"Bearer {api_key}"}
print(headers)

basic = requests.Request("GET", "https://api.example.com/me", auth=("user", "pass")).prepare()
print(basic.headers["Authorization"])
```

**Output:**
```
{'Authorization': 'Bearer abc123'}
Basic dXNlcjpwYXNz
```

### Keep secrets out of your code

| Do | Do not |
|----|--------|
| Read keys from **environment variables** (`os.environ`) or a `.env` file | Write the key directly in your `.py` file |
| Add `.env` to `.gitignore` | Upload keys to GitHub (bots find them within minutes) |
| Give each key the smallest permissions needed | Share one key between many people |
| Rotate (replace) a key if it leaks | Ignore a leaked key |

---

## 25.11 Handling API Errors

Calls can fail in several ways. Handle each one.

| Problem | What you see | How to handle |
|---------|--------------|---------------|
| Wrong request or no permission | Status 4xx | Read `response.json()` for the message; fix the request |
| Server problem | Status 5xx | Wait and retry |
| Too many requests | Status 429 | Slow down; wait (often a `Retry-After` header) |
| Slow server | `requests.Timeout` | Retry later; always set `timeout` |
| No network or server down | `requests.ConnectionError` | Tell the user; retry later |
| Reply is not JSON | `requests.JSONDecodeError` (a `ValueError`) | Check `Content-Type`; print `response.text` |

A reusable helper:

```python
import time
import requests


def get_json(url, headers=None, params=None, retries=3):
    """GET a URL and return its JSON, or None if everything failed."""
    for attempt in range(1, retries + 1):
        try:
            response = requests.get(url, headers=headers, params=params, timeout=5)
            response.raise_for_status()          # 4xx / 5xx -> HTTPError
            return response.json()
        except requests.HTTPError as error:
            status = error.response.status_code
            if status < 500:                     # client errors will not fix themselves
                print(f"Request rejected ({status}): {error}")
                return None
            print(f"Server error {status}, attempt {attempt}")
        except (requests.ConnectionError, requests.Timeout):
            print(f"Network problem, attempt {attempt}")
        except ValueError:
            print("The reply was not valid JSON")
            return None
        time.sleep(2 ** (attempt - 1))           # wait 1 s, 2 s, 4 s: "exponential backoff"
    return None
```

Ideas used: **timeouts**, **retries** only for problems that may go away (5xx, network), **backoff** (waiting longer each time), and **no retry** for 4xx errors.

---

## 25.12 Public API Examples

> **Note:** The services below are on the public internet. They were **not** called from the environment where these notes were prepared (its internet access is restricted), so the output blocks show the **documented shape** of the responses. Run the code on your own computer. Exact values may change.

### Example 1: JSONPlaceholder (free fake data for practice)

```python
import requests

response = requests.get("https://jsonplaceholder.typicode.com/todos/1", timeout=5)
print(response.status_code)
print(response.json())
```

**Output (live service; may change):**
```
200
{'userId': 1, 'id': 1, 'title': 'delectus aut autem', 'completed': False}
```

Creating data (the service pretends to save it and answers with `201` and a new `id`):

```python
import requests

new_post = {"title": "My first post", "body": "Hello API", "userId": 1}
response = requests.post("https://jsonplaceholder.typicode.com/posts", json=new_post, timeout=5)
print(response.status_code)
print(response.json())
```

**Output (live service; may change):**
```
201
{'title': 'My first post', 'body': 'Hello API', 'userId': 1, 'id': 101}
```

### Example 2: Open-Meteo (weather, no API key)

```python
import requests

url = "https://api.open-meteo.com/v1/forecast"
params = {
    "latitude": 28.61,
    "longitude": 77.21,
    "current": "temperature_2m,wind_speed_10m",
}
response = requests.get(url, params=params, timeout=5)
data = response.json()
print(data["current"])
```

**Output (illustrative; the numbers depend on the day):**
```
{'time': '2026-12-15T10:45', 'interval': 900, 'temperature_2m': 21.3, 'wind_speed_10m': 5.4}
```

This is the kind of call you will use in the Weather Application project on Day 29.

### Example 3: GitHub (public user information)

```python
import requests

response = requests.get("https://api.github.com/users/octocat", timeout=5)
user = response.json()
print(user["login"], user["public_repos"] >= 0)
print(response.headers.get("X-RateLimit-Limit"))
```

**Output (live service; may change):**
```
octocat True
60
```

Without a token GitHub allows about 60 requests per hour for each IP address; with an API token the limit is much higher. Always read an API's **documentation** for its URLs, limits, keys and response format.

---

## 25.13 Practice API: Build and Call Your Own

Because public services can change or be blocked, here is a tiny REST API written with Python's standard library. Run it on your computer and call it with `requests`. It supports all five methods, query parameters, an API key, JSON bodies, and correct status codes.

### The server: `mini_api.py`

```python
"""mini_api.py: a tiny REST API for practising HTTP requests.

Run it:   python mini_api.py
Stop it:  press Ctrl+C
"""
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

API_KEY = "secret123"

items = {
    1: {"id": 1, "title": "Learn HTTP", "done": False},
    2: {"id": 2, "title": "Build an API client", "done": True},
}
next_id = 3


class Handler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):      # keep the console quiet
        pass

    # ---------- helpers ----------
    def send_json(self, status, data=None, headers=None):
        body = b"" if data is None else json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        for name, value in (headers or {}).items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        """Return the request body as a dict, or None if it is not a JSON object."""
        length = int(self.headers.get("Content-Length", 0))
        try:
            data = json.loads(self.rfile.read(length) or b"null")
        except json.JSONDecodeError:
            return None
        return data if isinstance(data, dict) else None

    # ---------- routing ----------
    def route(self, method):
        url = urlparse(self.path)
        parts = [p for p in url.path.split("/") if p]

        if parts == ["health"] and method == "GET":
            return self.send_json(200, {"status": "ok"})

        if self.headers.get("X-API-Key") != API_KEY:       # authentication
            return self.send_json(401, {"error": "Missing or wrong API key"})

        if parts == ["items"]:
            if method == "GET":
                return self.list_items(parse_qs(url.query))
            if method == "POST":
                return self.create_item()
            return self.send_json(405, {"error": "Method not allowed"})

        if len(parts) == 2 and parts[0] == "items" and parts[1].isdigit():
            item_id = int(parts[1])
            if item_id not in items:
                return self.send_json(404, {"error": f"Item {item_id} not found"})
            if method == "GET":
                return self.send_json(200, items[item_id])
            if method == "PUT":
                return self.replace_item(item_id)
            if method == "PATCH":
                return self.update_item(item_id)
            if method == "DELETE":
                del items[item_id]
                return self.send_json(204)
            return self.send_json(405, {"error": "Method not allowed"})

        self.send_json(404, {"error": "Not found"})

    # ---------- the endpoints ----------
    def list_items(self, query):
        result = list(items.values())
        if "done" in query:                                  # ?done=true
            wanted = query["done"][0].lower() == "true"
            result = [i for i in result if i["done"] == wanted]
        total = len(result)
        if "limit" in query and query["limit"][0].isdigit():  # ?limit=1
            result = result[:int(query["limit"][0])]
        self.send_json(200, result, {"X-Total-Count": str(total)})

    def create_item(self):
        global next_id
        data = self.read_json()
        if not data or not str(data.get("title", "")).strip():
            return self.send_json(400, {"error": "title is required"})
        item = {"id": next_id, "title": data["title"].strip(),
                "done": bool(data.get("done", False))}
        items[next_id] = item
        next_id += 1
        self.send_json(201, item, {"Location": f"/items/{item['id']}"})

    def replace_item(self, item_id):                      # PUT: replace everything
        data = self.read_json()
        if not data or "title" not in data or "done" not in data:
            return self.send_json(400, {"error": "PUT needs title and done"})
        items[item_id] = {"id": item_id, "title": data["title"], "done": bool(data["done"])}
        self.send_json(200, items[item_id])

    def update_item(self, item_id):                       # PATCH: change only what is sent
        data = self.read_json()
        if data is None:
            return self.send_json(400, {"error": "Body must be a JSON object"})
        for key in ("title", "done"):
            if key in data:
                items[item_id][key] = data[key]
        self.send_json(200, items[item_id])

    # ---------- HTTP methods ----------
    def do_GET(self):
        self.route("GET")

    def do_POST(self):
        self.route("POST")

    def do_PUT(self):
        self.route("PUT")

    def do_PATCH(self):
        self.route("PATCH")

    def do_DELETE(self):
        self.route("DELETE")


def run(port=8000):
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print(f"Serving on http://127.0.0.1:{port}  (press Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    run()
```

Start it in one terminal:

```bash
python mini_api.py
```

### The client: `client_demo.py`

Run this in a **second** terminal (the server must be running). It needs `pip install requests`.

```python
import requests

BASE = "http://127.0.0.1:8000"
HEADERS = {"X-API-Key": "secret123"}

# 1. A public endpoint (no key needed)
r = requests.get(f"{BASE}/health", timeout=5)
print("GET /health      ->", r.status_code, r.json())

# 2. Missing API key
r = requests.get(f"{BASE}/items", timeout=5)
print("GET /items (no key) ->", r.status_code, r.json())

# 3. GET a list, with the key in a header
r = requests.get(f"{BASE}/items", headers=HEADERS, timeout=5)
print("GET /items       ->", r.status_code, "total:", r.headers["X-Total-Count"])
print("  content-type:", r.headers["Content-Type"])
for item in r.json():
    print("  ", item)

# 4. Query parameters
r = requests.get(f"{BASE}/items", headers=HEADERS, params={"done": "true"}, timeout=5)
print("URL used:", r.url)
print("  ", r.json())

# 5. POST: create a new item (the body is JSON)
r = requests.post(f"{BASE}/items", headers=HEADERS, json={"title": "Write notes"}, timeout=5)
print("POST /items      ->", r.status_code, r.headers["Location"])
print("  ", r.json())
new_id = r.json()["id"]

# 6. GET one item
r = requests.get(f"{BASE}/items/{new_id}", headers=HEADERS, timeout=5)
print(f"GET /items/{new_id}     ->", r.status_code, r.json())

# 7. PUT: replace the whole item
r = requests.put(f"{BASE}/items/{new_id}", headers=HEADERS,
                 json={"title": "Write better notes", "done": False}, timeout=5)
print(f"PUT /items/{new_id}     ->", r.status_code, r.json())

# 8. PATCH: change one field only
r = requests.patch(f"{BASE}/items/{new_id}", headers=HEADERS, json={"done": True}, timeout=5)
print(f"PATCH /items/{new_id}   ->", r.status_code, r.json())

# 9. DELETE
r = requests.delete(f"{BASE}/items/{new_id}", headers=HEADERS, timeout=5)
print(f"DELETE /items/{new_id}  ->", r.status_code, repr(r.text))

# 10. Errors: not found, bad request
r = requests.get(f"{BASE}/items/{new_id}", headers=HEADERS, timeout=5)
print(f"GET /items/{new_id}     ->", r.status_code, r.json())

r = requests.post(f"{BASE}/items", headers=HEADERS, json={"done": True}, timeout=5)
print("POST (no title)  ->", r.status_code, r.json())

# 11. raise_for_status turns an error status into an exception
try:
    r = requests.get(f"{BASE}/items/99", headers=HEADERS, timeout=5)
    r.raise_for_status()
except requests.HTTPError as error:
    print("HTTPError:", error)

# 12. A server that is not running
try:
    requests.get("http://127.0.0.1:9/items", timeout=2)
except requests.ConnectionError:
    print("ConnectionError: could not reach the server")
```

### Sample run of the client

```text
GET /health      -> 200 {'status': 'ok'}
GET /items (no key) -> 401 {'error': 'Missing or wrong API key'}
GET /items       -> 200 total: 2
  content-type: application/json
   {'id': 1, 'title': 'Learn HTTP', 'done': False}
   {'id': 2, 'title': 'Build an API client', 'done': True}
URL used: http://127.0.0.1:8000/items?done=true
   [{'id': 2, 'title': 'Build an API client', 'done': True}]
POST /items      -> 201 /items/3
   {'id': 3, 'title': 'Write notes', 'done': False}
GET /items/3     -> 200 {'id': 3, 'title': 'Write notes', 'done': False}
PUT /items/3     -> 200 {'id': 3, 'title': 'Write better notes', 'done': False}
PATCH /items/3   -> 200 {'id': 3, 'title': 'Write better notes', 'done': True}
DELETE /items/3  -> 204 ''
GET /items/3     -> 404 {'error': 'Item 3 not found'}
POST (no title)  -> 400 {'error': 'title is required'}
HTTPError: 404 Client Error: Not Found for url: http://127.0.0.1:8000/items/99
ConnectionError: could not reach the server
```

**What each line shows:**

| Line | Lesson |
|------|--------|
| `GET /health -> 200` | A public endpoint needs no key |
| `401 ... Missing or wrong API key` | Authentication failed because no key was sent |
| `X-Total-Count: 2` and `content-type` | Response **headers** carry extra information |
| `?done=true` in `r.url` | `params=` was turned into a query string |
| `POST -> 201` and `Location` | **Created**; the header tells where the new item lives |
| `PUT` vs `PATCH` | `PUT` replaced the whole item; `PATCH` changed only `done` |
| `DELETE -> 204 ''` | **No Content**: success with an empty body |
| `404` with a JSON error | Asking for a missing resource |
| `400` | The request body was invalid (no `title`) |
| `HTTPError: 404 Client Error ...` | `raise_for_status()` converts a bad status into an exception |
| `ConnectionError` | Nothing was listening at the address |

> **Note:** The server keeps its data in memory, so restarting it resets the items. It is a learning tool; real APIs use a database (Day 24) and a framework such as FastAPI or Django (Part 5).

---

## 25.14 Common Mistakes (Day 25)

| Mistake | Problem | Fix |
|---------|---------|-----|
| No `timeout` | The program may hang forever | `timeout=5` on every call |
| Not checking the status code | You treat an error page as data | `response.raise_for_status()` or check `response.ok` |
| Calling `.json()` on a non-JSON reply | `JSONDecodeError` | Check `Content-Type`; look at `response.text` |
| Building query strings by hand | Spaces and `&` break the URL | Use `params={...}` |
| Using `data=` when the API expects JSON | Server cannot read the body | Use `json=` |
| Hard-coding API keys in source code | Keys leak on GitHub | Use environment variables |
| Using `http://` for private data | Others can read it | Use `https://` |
| Calling an API in a tight loop | `429 Too Many Requests` | Add delays; respect rate limits |
| Retrying a `400` or `404` | It will never succeed | Retry only network errors and 5xx |
| Forgetting that a `204` response has no body | `.json()` fails | Do not parse an empty body |

## 25.15 Day 25 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is an API? | A set of rules that lets one program use the features or data of another. |
| 2 | What is REST? | A style of web API design using resources (URLs), HTTP methods and usually JSON. |
| 3 | Difference between GET and POST? | GET reads data and has no body; POST sends data in the body to create something. |
| 4 | Difference between PUT and PATCH? | PUT replaces the whole resource; PATCH changes only some fields. |
| 5 | What does idempotent mean? | Repeating the request has the same effect as doing it once (GET, PUT, DELETE). |
| 6 | What do 200, 201, 204, 400, 401, 403, 404, 500 mean? | OK, Created, No Content, Bad Request, Unauthorized, Forbidden, Not Found, Internal Server Error. |
| 7 | 401 vs 403? | 401: not authenticated (no or wrong credentials). 403: authenticated but not allowed. |
| 8 | What are headers? | Name-value pairs that carry information about the request or response. |
| 9 | What are query parameters? | Options after `?` in a URL, such as `?page=2&limit=10`. |
| 10 | How do you send JSON with `requests`? | `requests.post(url, json=my_dict)`. |
| 11 | How do you handle an error status in `requests`? | `response.raise_for_status()` inside `try/except requests.HTTPError`. |
| 12 | Why set a timeout? | So a slow or dead server cannot freeze your program. |
| 13 | How should you store an API key? | In an environment variable or a `.env` file that is not committed to Git. |
| 14 | What is rate limiting? | The server restricts how many requests you may send per period (returns 429 when exceeded). |
| 15 | What does "stateless" mean in REST? | Each request contains all needed information; the server keeps no session memory between requests. |

## 25.16 Day 25 Practice Questions

1. Which HTTP method would you use to create a new resource?
2. What does status code `404` mean, and whose fault is it, usually?
3. How do you pass `?page=3&size=20` with `requests` without writing the `?`?
4. What is the difference between `response.text` and `response.json()`?
5. What does `204 No Content` tell you about the body?
6. Which exception is raised by `raise_for_status()` for a `500` response?
7. Why should you not put an API key directly in your script?
8. A server answers `429`. What should your program do?

### Answers (Day 25 Practice Questions)

1. `POST`.
2. "Not Found": the resource or URL does not exist. It is a client-side (4xx) error: the request was wrong.
3. `requests.get(url, params={"page": 3, "size": 20})`.
4. `text` is the raw body as a string; `json()` parses JSON text into Python dictionaries and lists.
5. The request succeeded and the body is empty, so do not call `.json()`.
6. `requests.HTTPError` (`requests.exceptions.HTTPError`).
7. If you share or upload the script (for example to GitHub), anyone can read and misuse the key. Use an environment variable.
8. Stop sending, wait (use the `Retry-After` header if present), and then retry more slowly.

## 25.17 Day 25 Coding Exercises

These exercises run without internet access.

### Exercise 1: Build a URL with query parameters

Write `build_url(base, **params)` that returns the full URL.

```python
from urllib.parse import urlencode


def build_url(base, **params):
    return f"{base}?{urlencode(params)}" if params else base


print(build_url("https://api.example.com/search", q="python", page=2))
print(build_url("https://api.example.com/items"))
```

**Output:**
```
https://api.example.com/search?q=python&page=2
https://api.example.com/items
```

### Exercise 2: Classify a status code

Write `classify_status(code)` returning `"informational"`, `"success"`, `"redirect"`, `"client error"` or `"server error"`.

```python
def classify_status(code):
    if 100 <= code < 200:
        return "informational"
    if 200 <= code < 300:
        return "success"
    if 300 <= code < 400:
        return "redirect"
    if 400 <= code < 500:
        return "client error"
    if 500 <= code < 600:
        return "server error"
    return "unknown"


for code in (200, 204, 301, 404, 429, 503, 99):
    print(code, classify_status(code))
```

**Output:**
```
200 success
204 success
301 redirect
404 client error
429 client error
503 server error
99 unknown
```

### Exercise 3: Read an API response

An API returned this JSON text. Print the names of the users older than 25, and the average age.

```python
import json

text = '''
{"count": 3, "users": [
  {"name": "Asha", "age": 28},
  {"name": "Ravi", "age": 22},
  {"name": "Meera", "age": 31}
]}
'''
data = json.loads(text)
users = data["users"]

print([u["name"] for u in users if u["age"] > 25])
print(sum(u["age"] for u in users) / len(users))
```

**Output:**
```
['Asha', 'Meera']
27.0
```

### Exercise 4: Authentication headers

Write `make_headers(token=None, api_key=None)` that returns a headers dictionary containing `Accept: application/json` plus `Authorization` (if a token is given) and `X-API-Key` (if a key is given).

```python
def make_headers(token=None, api_key=None):
    headers = {"Accept": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    if api_key:
        headers["X-API-Key"] = api_key
    return headers


print(make_headers())
print(make_headers(token="t123"))
print(make_headers(api_key="k456"))
```

**Output:**
```
{'Accept': 'application/json'}
{'Accept': 'application/json', 'Authorization': 'Bearer t123'}
{'Accept': 'application/json', 'X-API-Key': 'k456'}
```

### Exercise 5: Collect all pages of an API

Many APIs return results in **pages**. Write `fetch_all(fetch_page)` that keeps asking for the next page until an empty page comes back. A fake `fetch_page` stands in for the real API.

```python
PAGES = {1: [1, 2], 2: [3, 4], 3: [5], 4: []}


def fake_fetch_page(page):
    return PAGES.get(page, [])


def fetch_all(fetch_page):
    results = []
    page = 1
    while True:
        items = fetch_page(page)
        if not items:                 # an empty page means we are done
            break
        results.extend(items)
        page += 1
    return results


print(fetch_all(fake_fetch_page))
```

**Output:**
```
[1, 2, 3, 4, 5]
```

### Exercise 6 (Bonus): A tiny server and client in one file

This starts a server in a background thread and calls it with the standard library's `urllib`. It shows a `200` response and a `404` error with no internet needed.

```python
import json
import threading
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/hello":
            body = json.dumps({"message": "Hello, API!"}).encode()
            self.send_response(200)
        else:
            body = json.dumps({"error": "Not found"}).encode()
            self.send_response(404)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Handler)      # port 0 = pick any free port
port = server.server_address[1]
threading.Thread(target=server.serve_forever, daemon=True).start()

with urllib.request.urlopen(f"http://127.0.0.1:{port}/hello") as response:
    print(response.status, json.load(response))

try:
    urllib.request.urlopen(f"http://127.0.0.1:{port}/missing")
except urllib.error.HTTPError as error:
    print(error.code, json.loads(error.read()))

server.shutdown()
```

**Output:**
```
200 {'message': 'Hello, API!'}
404 {'error': 'Not found'}
```

## 25.18 Day 25 Revision Summary

- An **API** lets programs talk to each other. The **client** sends a request; the **server** sends a response.
- **HTTP** request = method + URL + headers + body. Response = status code + headers + body.
- Methods: **GET** (read), **POST** (create), **PUT** (replace), **PATCH** (partly change), **DELETE** (remove).
- Status codes: **2xx** success, **3xx** redirect, **4xx** client error, **5xx** server error.
- **REST** = resources as URLs + HTTP methods + JSON + stateless requests.
- `requests`: `get/post/put/patch/delete`, `params=`, `json=`, `headers=`, `timeout=`, `.status_code`, `.json()`, `.raise_for_status()`.
- **Authentication:** API keys, bearer tokens, basic auth. Keep secrets in environment variables, never in Git.
- **Handle errors:** timeouts, connection errors, 4xx (do not retry) and 5xx (retry with backoff).

## 25.19 Day 25 Daily Quiz

1. Which method creates a resource? (POST)
2. Which status family means a client error? (4xx)
3. Which `requests` argument sends a JSON body? (`json=`)
4. Which call raises an exception for 4xx/5xx? (`response.raise_for_status()`)
5. Where should an API key be stored? (Environment variable / `.env` file kept out of Git)

## 25.20 Day 25 Checkpoint Test

1. Explain the difference between `PUT` and `PATCH` with an example.
2. Write the code to GET `https://api.example.com/items` with a query `?done=true`, an `X-API-Key` header and a 5-second timeout, and print the JSON.
3. List three things that can go wrong in an API call and how your code would handle each.

## 25.21 Expected Learning Outcome

You can explain how clients and servers communicate over HTTP, choose the right method and read status codes, call REST APIs with the `requests` library (parameters, headers, JSON, authentication), handle errors safely, and test your code against a local API.

---


# DAY 26: DEBUGGING AND TESTING

## 26.1 Learning Objectives

1. Explain what **debugging** is and recognise syntax, runtime and logic bugs.
2. Read a **traceback** from the bottom up.
3. Use print debugging, **breakpoints** and the `pdb` debugger.
4. Debug in **VS Code** with breakpoints, stepping and the Variables panel.
5. Use the **`logging`** module with levels, formats and files.
6. Use **assertions** correctly.
7. Write **unit tests** with **`unittest`** and **`pytest`**, and design good test cases.
8. Find and fix bugs in practical programs.

---

## 26.2 What is Debugging?

**Simple definition:** Debugging is the process of **finding and fixing mistakes (bugs)** in a program.

**Why it matters:** Every programmer writes bugs. Professionals are not the people who never make mistakes; they are the people who **find them quickly**.

### Three kinds of bugs

| Kind | When it appears | Example | How you notice |
|------|-----------------|---------|----------------|
| **Syntax error** | Before the program runs | Missing bracket | Python refuses to start and shows `SyntaxError` |
| **Runtime error (exception)** | While the program runs | Dividing by zero | The program stops with a traceback |
| **Logic error** | Program runs but gives the **wrong answer** | `a + b / 2` instead of `(a + b) / 2` | Only your testing shows it |

```python
try:
    compile("print('hi'", "<demo>", "exec")        # a bracket is not closed
except SyntaxError as error:
    print("SyntaxError:", error.msg)


def average(a, b):
    return a + b / 2            # logic error: division happens first


print(average(10, 20))          # we expected 15.0
```

**Output:**
```
SyntaxError: '(' was never closed
20.0
```

Logic errors are the hardest because Python does not complain. Python did exactly what you wrote; you wrote the wrong thing. Fixing it: `return (a + b) / 2` gives `15.0`.

### A debugging method that works

| Step | What to do |
|------|------------|
| 1. **Reproduce** | Find the exact input that causes the bug. A bug you cannot repeat is very hard to fix. |
| 2. **Read** | Read the error message and traceback carefully. |
| 3. **Isolate** | Narrow down where it goes wrong (print values, comment out code, test small parts). |
| 4. **Guess** | Form a **hypothesis**: "I think `total` is wrong after the loop." |
| 5. **Check** | Test the hypothesis with a print, a breakpoint or a test. |
| 6. **Fix** | Change one thing at a time. |
| 7. **Verify** | Run the original case **and** other cases. Add a test so the bug cannot return. |

> **Rubber-duck debugging:** explain your code line by line to a rubber duck (or a friend). Saying it aloud often reveals the mistake.

---

## 26.3 Understanding Tracebacks

When an exception is not handled, Python prints a **traceback**: the chain of calls that led to the error. (Day 16 introduced it. Here is how to use it as a debugging tool.)

Program `report.py`:

```python
def average(numbers):
    return sum(numbers) / len(numbers)


def report(scores):
    avg = average(scores)
    print(f"Average: {avg:.1f}")


report([])
```

**Output (error):**
```
Traceback (most recent call last):
  File "/home/student/project/report.py", line 10, in <module>
    report([])
    ~~~~~~^^^^
  File "/home/student/project/report.py", line 6, in report
    avg = average(scores)
  File "/home/student/project/report.py", line 2, in average
    return sum(numbers) / len(numbers)
           ~~~~~~~~~~~~~^~~~~~~~~~~~~~
ZeroDivisionError: division by zero
```

### How to read it: from the bottom up

| Line | What it tells you |
|------|-------------------|
| `ZeroDivisionError: division by zero` | **What** went wrong (the type and the message). Read this first. |
| `File ..., line 2, in average` | **Where** it happened: the last frame is the exact line. |
| `return sum(numbers) / len(numbers)` and the `~~~^~~~` marks | The code line, with marks under the failing part (here the `/` operation). |
| `line 6, in report` | Who called `average`. |
| `line 10, in <module>` | The first call, at the top level of the file. |

The calls are listed **oldest first**, so the **last** frame is where it crashed. Here `len(numbers)` was `0` because `report([])` passed an empty list. The bug is not inside `average`; it is that nobody handled an empty list. The traceback shows both places.

> **Tip:** Start with the last line, then go up the frames until you reach **your own code**. Ignore frames inside library code at first.

### Common exceptions and usual causes

| Exception | Usual cause |
|-----------|-------------|
| `NameError` | Misspelled variable or used before defining |
| `TypeError` | Wrong type: `"5" + 5`, wrong number of arguments |
| `ValueError` | Right type, wrong value: `int("abc")` |
| `IndexError` | List index out of range |
| `KeyError` | Missing dictionary key |
| `AttributeError` | Object has no such attribute: `None.append(...)` |
| `ZeroDivisionError` | Division by zero |
| `FileNotFoundError` | Wrong file name or folder |
| `ModuleNotFoundError` | Package not installed or wrong name |
| `RecursionError` | Missing or wrong base case |

---

## 26.4 Print Debugging and Breakpoints

### Print debugging

The simplest tool: print values at key points. Label them so you can find them.

```python
def discount(price, percent):
    print("DEBUG price =", price, "percent =", percent)
    result = price - price * percent / 100
    print("DEBUG result =", result)
    return result


print(discount(200, 15))
```

**Output:**
```
DEBUG price = 200 percent = 15
DEBUG result = 170.0
170.0
```

Print debugging is quick, but you must **remember to delete** the prints. Use `f"{x = }"` (Python 3.8+) as a shortcut: `print(f"{price = }")` prints `price = 200`.

### Breakpoints and `pdb`

A **breakpoint** pauses the program on a chosen line so you can look around. Python's built-in debugger is **`pdb`**. Writing `breakpoint()` in your code starts it.

Program `price.py`:

```python
def total_price(prices, tax):
    total = 0
    for p in prices:
        total += p
    breakpoint()
    return total * (1 + tax)


print(total_price([100, 250], 0.18))
```

Run `python price.py`. The program stops at the `breakpoint()` and shows a `(Pdb)` prompt. We typed these commands, one per line: `p total`, `p tax`, `n`, `p total * (1 + tax)`, `c`.

**Output (what the screen showed; the typed commands are not echoed in this capture):**
```
> /home/student/project/price.py(5)total_price()
-> breakpoint()
(Pdb) 350
(Pdb) 0.18
(Pdb) > /home/student/project/price.py(6)total_price()
-> return total * (1 + tax)
(Pdb) 413.0
(Pdb) 413.0
```

| We typed | Result |
|----------|--------|
| (program starts) | Stops at line 5 `breakpoint()` |
| `p total` | `350` (the sum of the prices so far) |
| `p tax` | `0.18` |
| `n` | Moves to the next line (6) |
| `p total * (1 + tax)` | `413.0`: we can test any expression |
| `c` | Continues; the program finishes and prints `413.0` |

### Important `pdb` commands

| Command | Meaning |
|---------|---------|
| `n` (next) | Run the current line; do not enter function calls |
| `s` (step) | Run the current line; **step into** a function call |
| `c` (continue) | Run until the next breakpoint or the end |
| `r` (return) | Run until the current function returns |
| `l` (list) | Show the source code around the current line |
| `p expr` / `pp expr` | Print / pretty-print a value or expression |
| `w` (where) | Show the call stack |
| `u` / `d` | Move up / down the call stack |
| `b 12` | Set a breakpoint at line 12 |
| `h` | Help |
| `q` (quit) | Stop the debugger and the program |

> **Tip:** You can also start a program under the debugger with `python -m pdb myscript.py`. When a program crashes, `python -m pdb myscript.py` followed by `c` stops at the crash (post-mortem) so you can inspect the variables. Set the environment variable `PYTHONBREAKPOINT=0` to ignore all `breakpoint()` calls.

---

## 26.5 Debugging in VS Code

Visual Studio Code gives you a graphical debugger, which is easier than typing `pdb` commands.

### Setup (once)

1. Install **VS Code** and the **Python** extension (by Microsoft). It includes the debugger.
2. Open your project **folder** (File → Open Folder).
3. Choose the right interpreter: `Ctrl+Shift+P` → "Python: Select Interpreter" (pick your virtual environment, see Day 27).

### Debugging steps

| Step | How |
|------|-----|
| 1. Set a **breakpoint** | Click in the left margin next to a line number (a red dot appears) or press `F9` |
| 2. Start debugging | Press `F5` (or Run → Start Debugging) and choose "Python File" |
| 3. The program **pauses** on the red dot | The line is highlighted in yellow |
| 4. Inspect | Look at the **Variables** panel (left); hover over a variable; add expressions to **Watch** |
| 5. **Step** through the code | Use the debug toolbar (see below) |
| 6. Stop | `Shift+F5` |

### The debug toolbar

| Button | Shortcut | Meaning |
|--------|----------|---------|
| Continue | `F5` | Run to the next breakpoint |
| Step Over | `F10` | Run the line; do not go into functions (like `n`) |
| Step Into | `F11` | Go into the function being called (like `s`) |
| Step Out | `Shift+F11` | Finish the current function and return to the caller |
| Restart | `Ctrl+Shift+F5` | Start again |
| Stop | `Shift+F5` | End debugging |

(On macOS use `Cmd` in place of `Ctrl` for some shortcuts. Shortcuts can change with versions and keyboard settings; the toolbar buttons are always there.)

### Panels

| Panel | Use |
|-------|-----|
| **Variables** | Current values of local and global variables |
| **Watch** | Expressions that you type, re-evaluated at every stop (e.g. `total / count`) |
| **Call Stack** | The chain of function calls (like a traceback); click a frame to see its variables |
| **Breakpoints** | List of all breakpoints; enable, disable or remove them |
| **Debug Console** | Type Python expressions and run them while paused |

### More powerful breakpoints

| Type | How | Use |
|------|-----|-----|
| **Conditional breakpoint** | Right-click the red dot → Edit Breakpoint → Expression, e.g. `i == 500` | Stop only when something specific happens (great inside loops) |
| **Logpoint** | Right-click → Add Logpoint, e.g. `total is {total}` | Prints a message without changing your code |
| **Exception breakpoints** | Breakpoints panel → tick "Raised Exceptions" or "Uncaught Exceptions" | Stop where the error happens |

### Optional: `.vscode/launch.json`

VS Code can create this file for you (Run → Add Configuration). A simple one:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Python: Current File",
      "type": "debugpy",
      "request": "launch",
      "program": "${file}",
      "console": "integratedTerminal"
    }
  ]
}
```

Add `"args": ["--name", "Asha"]` for command-line arguments, or `"justMyCode": false` to step into library code.

---

## 26.6 Logging

**Simple definition:** **Logging** means recording messages about what a program is doing, with a **level** that says how important each message is.

### Why use `logging` instead of `print`?

| | `print` | `logging` |
|---|---------|-----------|
| Turn messages on and off | Delete or comment out lines | Change one level setting |
| Importance levels | None | DEBUG, INFO, WARNING, ERROR, CRITICAL |
| Send to a file | Needs extra code | Built in |
| Add time, module name, line number | Manual | Automatic with a format |
| Used in real projects | Rarely | Standard |

### Log levels

| Level | Number | Use |
|-------|--------|-----|
| `DEBUG` | 10 | Detailed information for finding bugs |
| `INFO` | 20 | Normal events ("Order placed") |
| `WARNING` | 30 | Something unexpected, but the program continues (the **default** level shown) |
| `ERROR` | 40 | A serious problem; some feature failed |
| `CRITICAL` | 50 | The program may not be able to continue |

A logger shows messages **at or above** its level.

```python
import logging
import sys

logging.basicConfig(stream=sys.stdout, level=logging.DEBUG,
                    format="%(levelname)s - %(message)s")

logging.debug("Starting the program")
logging.info("Loaded 3 records")
logging.warning("Disk is 90% full")
logging.error("Could not open settings file")
logging.critical("Out of memory")
```

**Output:**
```
DEBUG - Starting the program
INFO - Loaded 3 records
WARNING - Disk is 90% full
ERROR - Could not open settings file
CRITICAL - Out of memory
```

### Filtering by level

```python
import logging
import sys

logging.basicConfig(stream=sys.stdout, level=logging.WARNING,
                    format="%(levelname)s - %(message)s")

logging.debug("hidden")
logging.info("hidden too")
logging.warning("this is shown")
logging.error("this is shown too")
```

**Output:**
```
WARNING - this is shown
ERROR - this is shown too
```

### Named loggers (best practice for modules)

```python
import logging
import sys

logging.basicConfig(stream=sys.stdout, level=logging.INFO,
                    format="%(name)s:%(levelname)s:%(message)s")

logger = logging.getLogger("shop")          # in a module: logging.getLogger(__name__)


def place_order(item, qty):
    logger.info("Order placed: %s x%d", item, qty)
    if qty > 100:
        logger.warning("Large order: %d", qty)


place_order("pen", 5)
place_order("book", 500)
```

**Output:**
```
shop:INFO:Order placed: pen x5
shop:INFO:Order placed: book x500
shop:WARNING:Large order: 500
```

> **Tip:** Pass values as arguments (`logger.info("... %s", item)`) instead of building the string with an f-string. Logging then builds the text only if the message will actually be shown.

### Useful format fields

| Field | Meaning |
|-------|---------|
| `%(asctime)s` | Time of the message |
| `%(levelname)s` | DEBUG, INFO, ... |
| `%(name)s` | Logger name |
| `%(message)s` | Your message |
| `%(filename)s`, `%(lineno)d` | File name and line number |
| `%(funcName)s` | Function name |

A common real-world format: `"%(asctime)s | %(levelname)s | %(name)s | %(message)s"`.

### Logging to a file

```python
import logging

logging.basicConfig(filename="app.log", level=logging.INFO,
                    format="%(levelname)s:%(message)s")

logging.info("Program started")
logging.error("Something failed")

print(open("app.log", encoding="utf-8").read())
```

**Output:**
```
INFO:Program started
ERROR:Something failed

```

(The blank line at the end appears because the file ends with a newline and `print` adds another.)

### Logging an exception with its traceback

Inside an `except` block, `logger.exception("message")` logs at `ERROR` level **and** adds the full traceback. This is the correct way to record an unexpected error without crashing.

```python
import logging

logger = logging.getLogger("app")

try:
    result = 10 / 0
except ZeroDivisionError:
    logger.exception("Calculation failed")      # message + traceback
```

---

## 26.7 Assertions

An **assertion** checks that something you believe is **always true** really is true. If not, Python raises `AssertionError`.

```
assert condition, "optional message"
```

```python
def set_age(age):
    assert age >= 0, "age cannot be negative"
    return age


print(set_age(20))
try:
    set_age(-5)
except AssertionError as error:
    print("AssertionError:", error)
```

**Output:**
```
20
AssertionError: age cannot be negative
```

### Assertions vs exceptions

| | `assert` | `raise` / `if ...: raise` |
|---|----------|----------------------------|
| Purpose | Check **your own** assumptions; find programmer mistakes | Report **bad input or a bad situation** to callers |
| Example | "This list must not be empty here" | "The user typed a negative age" |
| Can be disabled? | **Yes**: `python -O` removes all asserts | No |
| Use for user input? | **Never** | Yes |

> **Rule:** never use `assert` to validate data from users, files or the network. Use `if` and `raise ValueError(...)`. Use `assert` for internal checks and in tests.

---

## 26.8 Unit Testing: Concepts

**Simple definition:** A **unit test** is a small piece of code that automatically checks that one **unit** (a function or a method) gives the expected result.

**Why test?**

- You find bugs immediately instead of after release.
- You can change code with confidence: run the tests, and if all pass, nothing broke.
- Tests document how code should behave.
- You do not have to type the same inputs again and again.

| Term | Meaning |
|------|---------|
| **Test case** | One check, e.g. `add(2, 3)` should be `5` |
| **Test suite** | A group of test cases |
| **Test runner** | The tool that finds, runs and reports tests (`unittest`, `pytest`) |
| **Assertion** | The statement that compares the actual result with the expected one |
| **Fixture / setUp** | Code that prepares what each test needs |
| **Pass / fail / error** | Passed; an assertion was false; the code crashed |

### The Arrange - Act - Assert pattern

```
Arrange: set up the data           numbers = [10, 20, 30]
Act:     call the code             result = average(numbers)
Assert:  compare with expectation  assert result == 20
```

### What to test (designing test cases)

| Kind of test | Example for `divide(a, b)` |
|--------------|----------------------------|
| **Normal case** | `divide(10, 4)` → `2.5` |
| **Edge / boundary case** | `divide(0, 5)` → `0.0`; very big or very small numbers |
| **Negative values** | `divide(-10, 2)` → `-5.0` |
| **Error case** | `divide(1, 0)` raises `ValueError` |
| **Type / empty input** | `average([])` raises `ValueError` |

---

## 26.9 The `unittest` Module

`unittest` is built into Python. Tests are methods whose names start with `test_`, inside a class that inherits from `unittest.TestCase`.

### The code to test: `calculator.py`

```python
def add(a, b):
    return a + b


def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b


def is_even(n):
    return n % 2 == 0


def average(numbers):
    if not numbers:
        raise ValueError("numbers must not be empty")
    return sum(numbers) / len(numbers)
```

### The tests: `test_calculator.py`

```python
import unittest

from calculator import add, average, divide, is_even


class TestCalculator(unittest.TestCase):
    def setUp(self):
        self.numbers = [10, 20, 30]          # runs before every test

    def test_add_positive(self):
        self.assertEqual(add(2, 3), 5)

    def test_add_negative(self):
        self.assertEqual(add(-2, -3), -5)

    def test_divide(self):
        self.assertEqual(divide(10, 4), 2.5)

    def test_divide_by_zero(self):
        with self.assertRaises(ValueError):
            divide(1, 0)

    def test_is_even(self):
        self.assertTrue(is_even(4))
        self.assertFalse(is_even(7))

    def test_average(self):
        self.assertEqual(average(self.numbers), 20)

    def test_average_float(self):
        self.assertAlmostEqual(average([0.1, 0.2]), 0.15)

    def test_average_empty(self):
        with self.assertRaises(ValueError):
            average([])


if __name__ == "__main__":
    unittest.main()
```

### Running the tests

From the folder that contains both files:

```bash
python -m unittest -v
```

**Output of `python -m unittest -v`:**
```
test_add_negative (test_buggy.TestCalculator.test_add_negative) ... FAIL
test_add_positive (test_buggy.TestCalculator.test_add_positive) ... FAIL
test_average (test_buggy.TestCalculator.test_average) ... ok
test_average_empty (test_buggy.TestCalculator.test_average_empty) ... ok
test_average_float (test_buggy.TestCalculator.test_average_float) ... ok
test_divide (test_buggy.TestCalculator.test_divide) ... ok
test_divide_by_zero (test_buggy.TestCalculator.test_divide_by_zero) ... ok
test_is_even (test_buggy.TestCalculator.test_is_even) ... ok
test_add_negative (test_calculator.TestCalculator.test_add_negative) ... ok
test_add_positive (test_calculator.TestCalculator.test_add_positive) ... ok
test_average (test_calculator.TestCalculator.test_average) ... ok
test_average_empty (test_calculator.TestCalculator.test_average_empty) ... ok
test_average_float (test_calculator.TestCalculator.test_average_float) ... ok
test_divide (test_calculator.TestCalculator.test_divide) ... ok
test_divide_by_zero (test_calculator.TestCalculator.test_divide_by_zero) ... ok
test_is_even (test_calculator.TestCalculator.test_is_even) ... ok

======================================================================
FAIL: test_add_negative (test_buggy.TestCalculator.test_add_negative)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/student/project/test_buggy.py", line 14, in test_add_negative
    self.assertEqual(add(-2, -3), -5)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^
AssertionError: 1 != -5

======================================================================
FAIL: test_add_positive (test_buggy.TestCalculator.test_add_positive)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/student/project/test_buggy.py", line 11, in test_add_positive
    self.assertEqual(add(2, 3), 5)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^
AssertionError: -1 != 5

----------------------------------------------------------------------
Ran 16 tests in 0.002s

FAILED (failures=2)
```

(The time in "Ran 8 tests in 0.000s" will differ on your computer.)

### Common assertion methods

| Method | Checks |
|--------|--------|
| `assertEqual(a, b)` | `a == b` |
| `assertNotEqual(a, b)` | `a != b` |
| `assertTrue(x)` / `assertFalse(x)` | `x` is true / false |
| `assertIs(a, b)` / `assertIsNone(x)` | Identity / `x is None` |
| `assertIn(a, b)` | `a in b` |
| `assertAlmostEqual(a, b)` | Equal to 7 decimal places (use for floats) |
| `assertGreater(a, b)`, `assertLess(a, b)` | Comparisons |
| `assertRaises(Error)` | A `with` block must raise that exception |
| `assertIsInstance(a, T)` | `isinstance(a, T)` |

### Setup and teardown

| Method | When it runs |
|--------|--------------|
| `setUp()` | Before **each** test (create fresh data) |
| `tearDown()` | After **each** test (clean up, close files) |
| `setUpClass()` / `tearDownClass()` | Once for the whole class (`@classmethod`) |

### What a failing test looks like

If someone changes `add` to `return a - b`, the tests catch it:

**Output of `python -m unittest test_buggy` (the buggy version):**
```
FF......
======================================================================
FAIL: test_add_negative (test_buggy.TestCalculator.test_add_negative)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/student/project/test_buggy.py", line 14, in test_add_negative
    self.assertEqual(add(-2, -3), -5)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^
AssertionError: 1 != -5

======================================================================
FAIL: test_add_positive (test_buggy.TestCalculator.test_add_positive)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/student/project/test_buggy.py", line 11, in test_add_positive
    self.assertEqual(add(2, 3), 5)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^
AssertionError: -1 != 5

----------------------------------------------------------------------
Ran 8 tests in 0.001s

FAILED (failures=2)
```

Read it like a traceback: the test name, the line of the failed assertion, and `AssertionError: -1 != 5` (the **actual** value `-1` is not equal to the **expected** `5`). The `FF......` line shows two failures (`F`) and six passes (`.`).

### Running tests from Python code

You can run a test class inside a program and read the result object. This is handy when you want to see the counts.

```python
import io
import unittest


def is_palindrome(text):
    cleaned = [c.lower() for c in text if c.isalnum()]
    return cleaned == cleaned[::-1]


class TestPalindrome(unittest.TestCase):
    def test_simple(self):
        self.assertTrue(is_palindrome("level"))

    def test_sentence(self):
        self.assertTrue(is_palindrome("A man, a plan, a canal: Panama"))

    def test_not_palindrome(self):
        self.assertFalse(is_palindrome("python"))

    def test_empty(self):
        self.assertTrue(is_palindrome(""))


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestPalindrome)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("Ran:", result.testsRun)
print("Failures:", len(result.failures))
print("Errors:", len(result.errors))
print("All passed:", result.wasSuccessful())
```

**Output:**
```
Ran: 4
Failures: 0
Errors: 0
All passed: True
```

### Several inputs in one test: `subTest`

```python
import io
import unittest


def is_prime(n):
    if n < 2:
        return False
    return all(n % d for d in range(2, int(n ** 0.5) + 1))


class TestPrime(unittest.TestCase):
    def test_many(self):
        cases = [(2, True), (3, True), (4, False), (1, False), (0, False), (17, True), (21, False)]
        for number, expected in cases:
            with self.subTest(number=number):
                self.assertEqual(is_prime(number), expected)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestPrime)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print(result.testsRun, len(result.failures), result.wasSuccessful())
```

**Output:**
```
1 0 True
```

---

## 26.10 Introduction to `pytest`

**pytest** is a very popular third-party testing tool. Its tests are **plain functions** with plain `assert` statements, which is shorter than `unittest`. It can also run `unittest` tests.

```bash
pip install pytest
```

### The tests: `test_pytest_calc.py`

```python
import pytest

from calculator import add, divide, is_even


def test_add():
    assert add(2, 3) == 5


def test_divide_by_zero():
    with pytest.raises(ValueError):
        divide(1, 0)


@pytest.mark.parametrize("number, expected", [(2, True), (3, False), (0, True), (-4, True)])
def test_is_even(number, expected):
    assert is_even(number) == expected


@pytest.fixture
def scores():
    return [70, 80, 90]


def test_with_fixture(scores):
    assert sum(scores) / len(scores) == 80
```

Run them (from the same folder as `calculator.py`):

```bash
pytest -v
```

**Output of `pytest -v` (version numbers and time will differ):**
```
============================= test session starts ==============================
platform linux -- Python 3.13.18, pytest-9.1.1, pluggy-1.6.0 -- python
rootdir: /home/student/project
collecting ... collected 7 items

test_pytest_calc.py::test_add PASSED                                     [ 14%]
test_pytest_calc.py::test_divide_by_zero PASSED                          [ 28%]
test_pytest_calc.py::test_is_even[2-True] PASSED                         [ 42%]
test_pytest_calc.py::test_is_even[3-False] PASSED                        [ 57%]
test_pytest_calc.py::test_is_even[0-True] PASSED                         [ 71%]
test_pytest_calc.py::test_is_even[-4-True] PASSED                        [ 85%]
test_pytest_calc.py::test_with_fixture PASSED                            [100%]

============================== 7 passed in 0.01s ===============================
```

### What is new here?

| Feature | Meaning |
|---------|---------|
| Plain `assert` | No `self.assertEqual`. pytest rewrites asserts to give detailed failure messages |
| `pytest.raises(ValueError)` | Checks that an exception is raised |
| `@pytest.mark.parametrize` | Runs one test function with many inputs (one test per row) |
| `@pytest.fixture` | Reusable setup. A test asks for it by putting its name in the parameters |
| Automatic discovery | Finds files named `test_*.py` or `*_test.py` and functions named `test_*` |

### A failing pytest test

With the buggy `add`, pytest shows the values it compared:

**Output of `pytest -q` (buggy version):**
```
F......                                                                  [100%]
=================================== FAILURES ===================================
___________________________________ test_add ___________________________________

    def test_add():
>       assert add(2, 3) == 5
E       assert -1 == 5
E        +  where -1 = add(2, 3)

test_pytest_buggy.py:7: AssertionError
=========================== short test summary info ============================
FAILED test_pytest_buggy.py::test_add - assert -1 == 5
1 failed, 6 passed in 0.01s
```

`assert -1 == 5` with `where -1 = add(2, 3)` tells you the actual result and the call that produced it.

### `unittest` vs `pytest`

| | `unittest` | `pytest` |
|---|------------|----------|
| Installation | Built in | `pip install pytest` |
| Style | Classes, `self.assertX` methods | Plain functions, `assert` |
| Several inputs | `subTest` | `@pytest.mark.parametrize` |
| Setup | `setUp` / `tearDown` | Fixtures |
| Failure messages | Good | Excellent |
| Popularity in industry | Common in older code | Most new projects |

### Running tests in VS Code

Open the **Testing** view (beaker icon) → "Configure Python Tests" → choose `unittest` or `pytest` → choose the folder. VS Code lists every test with a green or red mark, and you can run or **debug** a single test with a click.

---

## 26.11 Good Habits for Testing

| Habit | Why |
|-------|-----|
| One idea per test | A failure points to one problem |
| Descriptive names: `test_divide_by_zero_raises` | The test name explains the bug |
| Tests do not depend on each other | Any test can be run alone, in any order |
| Test **normal, edge and error** cases | Most bugs hide at the edges |
| Write a test **when you find a bug** | The bug can never return unnoticed |
| Keep tests fast | You will run them often |
| Do not test with real internet, real money or the real database | Use small fake data (or `:memory:` databases) |

### Test-Driven Development (TDD), briefly

1. **Red:** write a test for a feature that does not exist yet; it fails.
2. **Green:** write the simplest code that makes it pass.
3. **Refactor:** clean up the code; the tests protect you.

---

## 26.12 Debugging Practical Programs

Each example shows the **bug**, why it happens, and the **fix**.

### Bug 1: Off-by-one error

```python
def sum_first_n(n):
    total = 0
    for i in range(1, n):          # bug: range stops before n
        total += i
    return total


print(sum_first_n(5))              # expected 15
```

**Output:**
```
10
```

`range(1, 5)` is `1, 2, 3, 4`. Fix: `range(1, n + 1)`.

```python
def sum_first_n(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total


print(sum_first_n(5))
```

**Output:**
```
15
```

### Bug 2: Wrong starting value

```python
def find_max(values):
    biggest = 0                    # bug: wrong if every value is negative
    for v in values:
        if v > biggest:
            biggest = v
    return biggest


print(find_max([-5, -2, -9]))      # expected -2
```

**Output:**
```
0
```

Fix: start with the first value: `biggest = values[0]`.

```python
def find_max(values):
    biggest = values[0]
    for v in values[1:]:
        if v > biggest:
            biggest = v
    return biggest


print(find_max([-5, -2, -9]))
```

**Output:**
```
-2
```

### Bug 3: Mutable default argument

```python
def add_item(item, basket=[]):     # bug: the same list is reused for every call
    basket.append(item)
    return basket


print(add_item("apple"))
print(add_item("banana"))
```

**Output:**
```
['apple']
['apple', 'banana']
```

The default list is created **once**, when the function is defined. Fix: use `None` and create a new list inside.

```python
def add_item(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket


print(add_item("apple"))
print(add_item("banana"))
```

**Output:**
```
['apple']
['banana']
```

### Bug 4: Changing a list while looping over it

```python
numbers = [2, 4, 6, 8]
for n in numbers:
    if n % 2 == 0:
        numbers.remove(n)          # bug: skips items because the list shrinks

print(numbers)                     # expected []
```

**Output:**
```
[4, 8]
```

Fix: build a new list.

```python
numbers = [2, 4, 6, 8]
numbers = [n for n in numbers if n % 2 != 0]
print(numbers)
```

**Output:**
```
[]
```

### Bug 5: A wrong counter in a dictionary

```python
def word_count(text):
    counts = {}
    for word in text.split():
        if word in counts:
            counts[word] += 1
        else:
            counts[word] = 0       # bug: the first time should count 1
    return counts


print(word_count("the cat and the hat"))
```

**Output:**
```
{'the': 1, 'cat': 0, 'and': 0, 'hat': 0}
```

"the" appears twice but shows `1`, and every other word shows `0`. A single test would have caught it. Fix: `counts[word] = 1` (or use `counts[word] = counts.get(word, 0) + 1`).

```python
def word_count(text):
    counts = {}
    for word in text.split():
        counts[word] = counts.get(word, 0) + 1
    return counts


print(word_count("the cat and the hat"))
```

**Output:**
```
{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}
```

### Common bug patterns

| Pattern | Symptom | Check |
|---------|---------|-------|
| Off-by-one | Last item missing or extra | `range` end, `<` vs `<=`, slice end |
| Wrong initial value | Wrong total, max or min | What happens with empty, zero or negative data? |
| Mutable default argument | Data "leaks" between calls | Default is `[]`, `{}` or `set()` |
| Changing a collection while looping | Items skipped | Loop over a copy or build a new list |
| `=` instead of `==` | `SyntaxError` or always-true condition | Conditions use `==` |
| Integer vs string | `"5" + 5` error; `"10" < "9"` is True | Print `type(x)` |
| Variable shadowing | A built-in stops working (`list = [...]`) | Do not name variables `list`, `str`, `sum`, `max` |
| Float comparison | `0.1 + 0.2 == 0.3` is False | `math.isclose(a, b)` |
| Forgetting `return` | Function gives `None` | Look for `return` |
| Modifying a shared list | A copy changes the original | Use `.copy()` or `copy.deepcopy()` |

---

## 26.13 Common Mistakes (Day 26)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Changing many things at once while debugging | You do not know which change helped | Change one thing, test, repeat |
| Not reading the traceback | You waste time guessing | Read from the bottom; find your own file and line |
| Leaving `print`/`breakpoint()` in finished code | Noise, or the program freezes at a breakpoint | Remove them or use `logging` |
| Using `assert` to check user input | Removed with `python -O` | Raise `ValueError` |
| Catching all exceptions with `except:` and `pass` | Bugs are hidden | Catch specific errors and log them |
| Testing only the "happy path" | Edge cases break in production | Add edge and error tests |
| Tests that depend on each other | Random failures | Make each test independent |
| Comparing floats with `assertEqual` | `0.1 + 0.2` fails | `assertAlmostEqual` / `pytest.approx` |
| Naming a test file `test.py` inside the code folder and shadowing modules | Import problems | Use `test_<module>.py` |
| Writing tests but never running them | No protection | Run them before every commit |

## 26.14 Day 26 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is debugging? | Finding and fixing bugs: reproduce, isolate, hypothesise, fix, verify. |
| 2 | How do you read a traceback? | From the bottom: the error type and message first, then the last frames in your own code. |
| 3 | What are the three types of errors? | Syntax, runtime (exceptions) and logic errors. |
| 4 | What is a breakpoint? | A marker where the program pauses so you can inspect it. |
| 5 | Difference between step over and step into? | Step over runs a line without entering function calls; step into enters the called function. |
| 6 | Why use `logging` instead of `print`? | Levels, formats, files, easy on/off, and standard in real projects. |
| 7 | Name the logging levels in order. | DEBUG, INFO, WARNING, ERROR, CRITICAL. |
| 8 | What is the default logging level? | WARNING. |
| 9 | What does `assert` do and when should you avoid it? | Raises `AssertionError` if a condition is false; avoid it for user input, because `-O` disables it. |
| 10 | What is a unit test? | An automated check of one small unit of code (a function or method). |
| 11 | How do you test that a function raises an error? | `with self.assertRaises(ValueError):` or `with pytest.raises(ValueError):`. |
| 12 | What are fixtures? | Reusable setup code for tests (`setUp` in `unittest`; `@pytest.fixture` in pytest). |
| 13 | What does `parametrize` do? | Runs one test function with several sets of inputs. |
| 14 | What is TDD? | Test-driven development: write a failing test, make it pass, then refactor. |
| 15 | What does `logger.exception()` do? | Logs an ERROR message with the current traceback; use it inside `except`. |

## 26.15 Day 26 Practice Questions

1. Which line of a traceback tells you **what** the error was?
2. In `pdb`, what is the difference between `n` and `s`?
3. What does `assert x > 0, "x must be positive"` do when `x` is `-1`?
4. Which logging level is shown by default?
5. Why is `assertEqual(0.1 + 0.2, 0.3)` a bad test? What is better?
6. What naming rule must a method follow to be run by `unittest`?
7. Why should you write a test when you fix a bug?
8. What is wrong with `def add(item, items=[])`?

### Answers (Day 26 Practice Questions)

1. The **last** line, for example `ZeroDivisionError: division by zero`.
2. `n` runs the current line and does not enter function calls; `s` steps **into** a function call.
3. It raises `AssertionError: x must be positive`.
4. `WARNING` (so `DEBUG` and `INFO` are hidden until you set the level).
5. Floats are stored approximately, so the sum is `0.30000000000000004`. Use `assertAlmostEqual(0.1 + 0.2, 0.3)` or `pytest.approx`.
6. It must start with `test` (e.g. `test_add`), inside a class that inherits from `unittest.TestCase`.
7. The test proves the bug is fixed and fails if the bug ever returns (a **regression test**).
8. The default list is created once and shared by all calls, so items from earlier calls remain. Use `items=None` and create the list inside.

## 26.16 Day 26 Coding Exercises

### Exercise 1: Find and fix the bug

This function should return the **average** of a list, but it prints the wrong result. Fix it.

```python
def average(numbers):
    total = 0
    for n in numbers:
        total += n
        return total / len(numbers)     # bug: return is inside the loop


print(average([10, 20, 30]))
```

**Output (buggy):**
```
3.3333333333333335
```

The `return` is indented inside the loop, so the function returns after the **first** number (`10 / 3`). Fix: move `return` out of the loop.

```python
def average(numbers):
    total = 0
    for n in numbers:
        total += n
    return total / len(numbers)


print(average([10, 20, 30]))
```

**Output:**
```
20.0
```

### Exercise 2: Test `fizzbuzz` with `unittest`

Write tests for `fizzbuzz(n)` (returns `"Fizz"` for multiples of 3, `"Buzz"` for 5, `"FizzBuzz"` for both, otherwise the number as text) and report the counts.

```python
import io
import unittest


def fizzbuzz(n):
    if n % 15 == 0:
        return "FizzBuzz"
    if n % 3 == 0:
        return "Fizz"
    if n % 5 == 0:
        return "Buzz"
    return str(n)


class TestFizzBuzz(unittest.TestCase):
    def test_fizz(self):
        self.assertEqual(fizzbuzz(9), "Fizz")

    def test_buzz(self):
        self.assertEqual(fizzbuzz(10), "Buzz")

    def test_fizzbuzz(self):
        self.assertEqual(fizzbuzz(30), "FizzBuzz")

    def test_number(self):
        self.assertEqual(fizzbuzz(7), "7")


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestFizzBuzz)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("Ran", result.testsRun, "tests; passed:", result.wasSuccessful())
```

**Output:**
```
Ran 4 tests; passed: True
```

### Exercise 3: Add logging to a function

Add `INFO` and `ERROR` logging to a `safe_divide(a, b)` function.

```python
import logging
import sys

logging.basicConfig(stream=sys.stdout, level=logging.INFO,
                    format="%(levelname)s: %(message)s")


def safe_divide(a, b):
    logging.info("Dividing %s by %s", a, b)
    try:
        return a / b
    except ZeroDivisionError:
        logging.error("Division by zero attempted")
        return None


print(safe_divide(10, 4))
print(safe_divide(1, 0))
```

**Output:**
```
INFO: Dividing 10 by 4
2.5
INFO: Dividing 1 by 0
ERROR: Division by zero attempted
None
```

### Exercise 4: Use an assertion to protect a function

```python
import math


def circle_area(radius):
    assert radius >= 0, f"radius must not be negative, got {radius}"
    return round(math.pi * radius ** 2, 2)


print(circle_area(3))
try:
    circle_area(-1)
except AssertionError as error:
    print("AssertionError:", error)
```

**Output:**
```
28.27
AssertionError: radius must not be negative, got -1
```

### Exercise 5: A test that catches a bug

`remove_duplicates` should keep the **first occurrence** of each item and keep the original order. This buggy version uses `set()`. Write a test that finds the bug.

```python
import io
import unittest


def remove_duplicates(items):
    return list(set(items))            # buggy: order is not guaranteed


class TestDuplicates(unittest.TestCase):
    def test_keeps_order(self):
        self.assertEqual(remove_duplicates(["b", "a", "b", "c", "a"]), ["b", "a", "c"])


suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestDuplicates)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("Passed:", result.wasSuccessful())
```

Because set order depends on string hashing (which changes between runs), the buggy version passes only by luck. A correct version never depends on luck:

```python
def remove_duplicates(items):
    return list(dict.fromkeys(items))     # dict keeps insertion order


print(remove_duplicates(["b", "a", "b", "c", "a"]))
```

**Output:**
```
['b', 'a', 'c']
```

### Exercise 6 (Bonus): Check floating-point results correctly

```python
import math

print(0.1 + 0.2 == 0.3)
print(math.isclose(0.1 + 0.2, 0.3))
print(abs((0.1 + 0.2) - 0.3) < 1e-9)
```

**Output:**
```
False
True
True
```

## 26.17 Day 26 Revision Summary

- **Debugging** = reproduce → read → isolate → hypothesise → fix → verify. Bugs are **syntax**, **runtime** or **logic**.
- Read a **traceback from the bottom**: error type and message first, then the last frame in your code.
- Tools: **print debugging**, **`breakpoint()` / `pdb`** (`n`, `s`, `c`, `p`, `l`, `q`), and the **VS Code debugger** (breakpoints, F5, F10, F11, Variables, Watch, Call Stack).
- **`logging`** levels: DEBUG < INFO < WARNING < ERROR < CRITICAL. Use `basicConfig`, named loggers, files, and `logger.exception()`.
- **`assert`** checks your own assumptions; never use it for user input.
- **Unit tests:** `unittest.TestCase` with `test_` methods and `assertEqual`, `assertRaises`, ...; **pytest** with plain `assert`, `parametrize` and fixtures.
- Test **normal, edge and error** cases. Write a test when you fix a bug.

## 26.18 Day 26 Daily Quiz

1. Which command starts Python's built-in debugger inside your code? (`breakpoint()`)
2. Which logging level is higher: WARNING or INFO? (WARNING)
3. Which keyword raises `AssertionError`? (`assert`)
4. Name the two common Python testing tools. (`unittest` and `pytest`)
5. Which `pdb` command continues to the next breakpoint? (`c`)

## 26.19 Day 26 Checkpoint Test

1. A program crashes with a long traceback. Describe, in order, what you would read and do.
2. Write three unit tests for a function `is_even(n)`: a normal, an edge and a negative case.
3. Explain when you would use `logging.warning` vs `logging.error`.

## 26.20 Expected Learning Outcome

You can read tracebacks, use print debugging, `pdb` and the VS Code debugger, record events with `logging`, protect assumptions with assertions, and write automated tests with `unittest` and `pytest`, covering normal, edge and error cases.

---


# DAY 27: VIRTUAL ENVIRONMENTS AND GIT

## 27.1 Learning Objectives

1. Explain what a **virtual environment** is and why every project needs one.
2. Create, **activate** and **deactivate** environments with `venv`.
3. Manage packages with **pip** and share them with **`requirements.txt`**.
4. Explain **Git** and **GitHub** and the difference between them.
5. Use `git init`, `git add`, `git commit`, `git status`, `git log`, `git diff`.
6. Work with **branches**, merges and merge conflicts.
7. Use remotes: `git push`, `git pull`, `git clone`.
8. Write a good **README** and **upload a Python project to GitHub**.

> **Note:** This chapter is about **tools used in the terminal**, not Python code. Every transcript below was produced by really running the commands. Lines that start with `$` are what you type. Commit ids (like `e53481b`) and version numbers will be different on your computer.

---

## 27.2 What is a Virtual Environment?

**Simple definition:** A virtual environment is a **private folder that holds its own copy of Python packages** for one project, separate from every other project and from the system Python.

### Why do we need it?

Imagine two projects on one computer:

| Project | Needs |
|---------|-------|
| Project A (old) | `requests 2.20` |
| Project B (new) | `requests 2.34` |

If both share one global installation, only **one** version can exist, and one project breaks. With a virtual environment per project, each has the version it needs.

| Problem without virtual environments | How a virtual environment helps |
|--------------------------------------|----------------------------------|
| **Version conflicts** between projects | Each project has its own package versions |
| A global install gets **messy** with packages from old projects | The environment contains only what this project uses |
| "It works on my computer" | You record the exact versions in `requirements.txt`; others recreate the same environment |
| You might damage the system Python (on Linux and macOS, the operating system uses it) | The system Python is never touched |
| Hard to know what the project really needs | `pip freeze` lists the real dependencies |

> **Modern Linux and macOS:** if you try `pip install` against the system Python you may see `error: externally-managed-environment`. This is Python protecting the system. The correct fix is to **use a virtual environment**.

**Real-life picture:** a virtual environment is a separate **toolbox for each job**, so tools for one job never get mixed with the other.

---

## 27.3 Creating and Using a Virtual Environment with `venv`

`venv` is built into Python 3. The usual name for the folder is `.venv`.

### Step 1: Create it (once per project)

Inside your project folder:

| System | Command |
|--------|---------|
| Windows | `python -m venv .venv` (or `py -m venv .venv`) |
| macOS / Linux | `python3 -m venv .venv` |

### Step 2: Activate it (every time you open a new terminal)

| System / shell | Command |
|----------------|---------|
| Windows, PowerShell | `.venv\Scripts\Activate.ps1` |
| Windows, Command Prompt | `.venv\Scripts\activate.bat` |
| macOS / Linux (bash, zsh) | `source .venv/bin/activate` |

When it is active, the terminal prompt starts with `(.venv)`. Now `python` and `pip` refer to the environment's own copies.

> **Windows PowerShell:** if activation is blocked by "running scripts is disabled", run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or use Command Prompt.

### Step 3: Install packages

```bash
pip install requests
```

### Step 4: Deactivate when finished

```bash
deactivate
```

### A real session

```text
$ python -m venv .venv
$ ls -a
.
..
.venv
$ cat .venv/pyvenv.cfg | head -3
home = /usr/local/bin
include-system-site-packages = false
version = 3.13.18
$ source .venv/bin/activate
(.venv) $ which python
/home/student/shop/.venv/bin/python
(.venv) $ python -m pip install requests
Collecting requests
  Downloading requests-2.34.2-py3-none-any.whl.metadata (4.8 kB)
Collecting charset_normalizer<4,>=2 (from requests)
  Downloading charset_normalizer-3.5.3-cp313-cp313-manylinux1_x86_64.manylinux_2_28_x86_64.manylinux_2_5_x86_64.whl.metadata (43 kB)
Collecting idna<4,>=2.5 (from requests)
  Downloading idna-3.22-py3-none-any.whl.metadata (7.2 kB)
Collecting urllib3<3,>=1.26 (from requests)
  Downloading urllib3-2.8.0-py3-none-any.whl.metadata (7.4 kB)
Collecting certifi>=2023.5.7 (from requests)
  Downloading certifi-2026.11.20-py3-none-any.whl.metadata (2.5 kB)
Downloading requests-2.34.2-py3-none-any.whl (73 kB)
Downloading charset_normalizer-3.5.3-cp313-cp313-manylinux1_x86_64.manylinux_2_28_x86_64.manylinux_2_5_x86_64.whl (256 kB)
Downloading idna-3.22-py3-none-any.whl (70 kB)
Downloading urllib3-2.8.0-py3-none-any.whl (135 kB)
Downloading certifi-2026.11.20-py3-none-any.whl (127 kB)
Installing collected packages: urllib3, idna, charset_normalizer, certifi, requests

Successfully installed certifi-2026.11.20 charset_normalizer-3.5.3 idna-3.22 requests-2.34.2 urllib3-2.8.0
(.venv) $ pip list
Package            Version
------------------ ----------
certifi            2026.11.20
charset-normalizer 3.5.3
idna               3.22
pip                26.2.2
requests           2.34.2
urllib3            2.8.0
(.venv) $ pip freeze
certifi==2026.11.20
charset-normalizer==3.5.3
idna==3.22
requests==2.34.2
urllib3==2.8.0
(.venv) $ pip freeze > requirements.txt
(.venv) $ cat requirements.txt
certifi==2026.11.20
charset-normalizer==3.5.3
idna==3.22
requests==2.34.2
urllib3==2.8.0
(.venv) $ python -c "import requests; print(requests.__version__)"
2.34.2
(.venv) $ deactivate
```

**Reading the transcript:**

| Command | What it shows |
|---------|---------------|
| `python -m venv .venv` | Creates the folder `.venv` (it appears in `ls -a`) |
| `cat .venv/pyvenv.cfg` | A small settings file: which Python was used, and `include-system-site-packages = false` (the environment is isolated) |
| `source .venv/bin/activate` | The prompt changes to `(.venv)` |
| `which python` | `python` now points **inside** `.venv/bin`, not the system Python |
| `python -m pip install requests` | Installs `requests` **and the packages it depends on** into `.venv` only |
| `pip list` | A table of installed packages (only a handful, because the environment is clean) |
| `pip freeze` | The same packages in `name==version` form, ready for `requirements.txt` |
| `deactivate` | Back to the normal prompt |

> **Tip:** `python -m pip` (instead of just `pip`) guarantees that you use the pip that belongs to the Python you are running.

### What is inside the `.venv` folder?

| Item (Linux / macOS) | Windows | Meaning |
|----------------------|---------|---------|
| `bin/` | `Scripts/` | `python`, `pip` and the activation scripts |
| `lib/pythonX.Y/site-packages/` | `Lib\\site-packages\\` | The installed packages |
| `pyvenv.cfg` | `pyvenv.cfg` | Settings |

### Rules for the `.venv` folder

- **Never copy or move it** to another computer; create a new one from `requirements.txt`.
- **Never commit it to Git** (put `.venv/` in `.gitignore`).
- **Do not edit files inside it.**
- Make **one environment per project**.
- In VS Code choose it as the interpreter: `Ctrl+Shift+P` → "Python: Select Interpreter" → pick `.venv`. VS Code then activates it automatically in new terminals.

### Checking from Python whether you are inside an environment

```python
import sys

print(sys.prefix == sys.base_prefix)     # True: no venv.  False: inside a venv
```

**Output:**
```
True
```

(The result is `True` here because the program ran outside any virtual environment. Inside an active `.venv` it prints `False`.)

### Creating a virtual environment from Python code

```python
import venv
from pathlib import Path

venv.create("demo_env", with_pip=False)          # with_pip=True also installs pip
config = Path("demo_env/pyvenv.cfg")

print(config.exists())
print(config.read_text().splitlines()[0].startswith("home = "))
```

**Output:**
```
True
True
```

---

## 27.4 `pip`: The Package Installer

**pip** downloads packages from **PyPI** (the Python Package Index, <https://pypi.org>) and installs them. It comes with Python.

| Task | Command |
|------|---------|
| Install the latest version | `pip install requests` |
| Install an exact version | `pip install requests==2.34.2` |
| Install a minimum version | `pip install "requests>=2.30"` |
| Install a compatible version (see the note below) | `pip install "requests~=2.34.0"` |
| Upgrade | `pip install --upgrade requests` |
| Uninstall | `pip uninstall requests` |
| List installed packages | `pip list` |
| Show details of one package | `pip show requests` |
| List packages that have newer versions | `pip list --outdated` |
| Write installed packages to a file | `pip freeze > requirements.txt` |
| Install everything from a file | `pip install -r requirements.txt` |
| Check for broken dependencies | `pip check` |
| Upgrade pip itself | `python -m pip install --upgrade pip` |

> **Note on `~=`:** `~=2.34.0` means "2.34.0 or newer, but below 2.35". Write `~=2.34` to mean "2.34 or newer, but below 3".

### Version specifiers

| Specifier | Meaning |
|-----------|---------|
| `==2.34.2` | Exactly this version (best for reproducible installs) |
| `>=2.30` | This version or newer |
| `<3` | Below version 3 |
| `>=2.30,<3` | Between |
| `~=2.34` | Compatible release |

---

## 27.5 `requirements.txt` and Dependency Management

A **dependency** is a package your project needs. A **`requirements.txt`** file lists them so anyone can recreate your environment.

### Creating the file

```bash
pip freeze > requirements.txt
```

### Using the file in a **new** environment

```text
$ python3 -m venv .venv2
$ source .venv2/bin/activate
(.venv2) $ pip install -r requirements.txt -q
(.venv2) $ pip list
Package            Version
------------------ ----------
certifi            2026.11.20
charset-normalizer 3.5.3
idna               3.22
pip                26.2.2
requests           2.34.2
urllib3            2.8.0
(.venv2) $ deactivate
```

The second environment ends up with exactly the same packages and versions.

### A `requirements.txt` file

```text
certifi==2026.11.20
charset-normalizer==3.5.3
idna==3.22
requests==2.34.2
urllib3==2.8.0
```

Lines starting with `#` are comments. Blank lines are ignored. Here is how a program could read such a file:

```python
text = """requests==2.34.2
urllib3==2.8.0
# testing tools
pytest>=8.0

"""

packages = {}
for line in text.splitlines():
    line = line.strip()
    if not line or line.startswith("#"):
        continue
    for separator in ("==", ">=", "~=", "<="):
        if separator in line:
            name, version = line.split(separator, 1)
            packages[name] = separator + version
            break
    else:
        packages[line] = "any version"

print(packages)
```

**Output:**
```
{'requests': '==2.34.2', 'urllib3': '==2.8.0', 'pytest': '>=8.0'}
```

### Pinned or loose?

| Style | Example | Good for |
|-------|---------|----------|
| **Pinned** (`==`) | `requests==2.34.2` | Applications: everyone gets the **same** result |
| **Loose** (`>=`) | `requests>=2.30` | Libraries that others will install with other packages |
| **Top-level only** | `requests` | A short hand-written list of what you directly use (pip finds the rest) |

`pip freeze` pins **everything**, including packages that were installed only as dependencies. For a beginner project that is a perfectly good choice.

### Dependency management: good habits

| Habit | Reason |
|-------|--------|
| One virtual environment **per project** | No conflicts |
| Keep `requirements.txt` **in Git** | Others can set up the project in two commands |
| **Pin versions** for applications | Reproducible results |
| Update `requirements.txt` whenever you install something new | The file stays true |
| Use separate files for tools: `requirements-dev.txt` (pytest, black, ...) | Production installs stay small |
| Update packages deliberately (`pip list --outdated`), then run your tests | Updates can break things |
| Install packages only from trusted names on PyPI | Fake look-alike packages exist |
| Never put secrets (API keys) in `requirements.txt` or in Git | Security |

> **Other tools:** `pipenv`, `poetry` and `uv` also manage environments and dependencies, usually with a `pyproject.toml` file. Everything in this chapter (`venv`, `pip`, `requirements.txt`) is the foundation they build on, and it is what most tutorials and companies still use.

---

## 27.6 What is Git? What is GitHub?

**Version control** records the history of your files so you can see what changed, when, and why, and go back to any earlier state.

**Git** is the most popular **version control system**. It runs **on your computer**, even without internet.

**Why use Git?**

| Benefit | Example |
|---------|---------|
| **History** | See every change to every file |
| **Undo** | Return to the version that worked yesterday |
| **Experiment safely** | Try a risky idea on a **branch** without damaging the working code |
| **Teamwork** | Many people work on the same project and combine their changes |
| **Backup** | Push the project to GitHub |
| **Portfolio** | Employers read your GitHub profile |

### Git vs GitHub

| | **Git** | **GitHub** |
|---|---------|-----------|
| What is it? | A **tool** (software) installed on your computer | A **website / service** that stores Git repositories online |
| Works offline? | Yes | No (needs internet) |
| Made by | Linus Torvalds (2005) | GitHub, a Microsoft company |
| Purpose | Track changes in files | Share, back up and collaborate; pull requests, issues |
| Alternatives | (Mercurial, Subversion) | GitLab, Bitbucket |

Git is like a **camera that takes snapshots of your project**; GitHub is like an **online photo album** where you store and share the snapshots.

### Important words

| Term | Meaning |
|------|---------|
| **Repository (repo)** | A project folder tracked by Git (it contains a hidden `.git` folder with all the history) |
| **Commit** | A saved snapshot of the project, with a message and an id |
| **Working directory** | Your files as they are on disk right now |
| **Staging area (index)** | The "waiting room" where you place the changes that go into the next commit |
| **Branch** | A separate line of commits (the default is `main`) |
| **Merge** | Combine the changes from one branch into another |
| **Remote** | A copy of the repository on another computer (usually named `origin`) |
| **Clone** | Download a copy of a remote repository |
| **Push** | Send your commits to the remote |
| **Pull** | Download new commits from the remote and merge them |
| **HEAD** | A pointer to the commit/branch you are on now |
| **`.gitignore`** | A file listing what Git should **not** track |

### The three areas of Git

```
Working directory  --git add-->  Staging area  --git commit-->  Repository (history)
 (your files)                    (next snapshot)                (.git folder)
                                                                    |  git push
                                                                    v
                                                          Remote (GitHub)
```

---

## 27.7 Installing and Setting Up Git

1. Install Git from <https://git-scm.com> (Windows, macOS, Linux). On Linux: `sudo apt install git`. On macOS the first `git` command offers to install the developer tools.
2. Check: `git --version`.
3. Tell Git who you are (once per computer). This name and e-mail appear on your commits.

```text
$ git config --global user.name "Asha Verma"
$ git config --global user.email "asha@example.com"
$ git config --global init.defaultBranch main
$ git config --global --list
user.name=Asha Verma
user.email=asha@example.com
init.defaultbranch=main
```

The `--global` option stores the setting for your user account. (The transcript lists the settings in a lower-case form; that is normal.) For GitHub, use the **same e-mail address** as your GitHub account, or GitHub's private "noreply" address.

---

## 27.8 The Basic Git Workflow: `init`, `add`, `commit`, `status`, `log`, `diff`

### The commands

| Command | Meaning |
|---------|---------|
| `git init` | Start tracking the current folder (creates `.git`) |
| `git status` | What changed? What is staged? |
| `git add file.py` | Stage one file for the next commit |
| `git add .` | Stage **all** changes in the current folder |
| `git commit -m "message"` | Save a snapshot of the staged changes |
| `git commit -am "message"` | Stage all **already tracked** files and commit |
| `git log` / `git log --oneline` | Show the history |
| `git diff` | Show what changed but is **not** staged yet |
| `git diff --staged` | Show what is staged |

### A real session

```text
$ mkdir shop && cd shop
$ git init
Initialized empty Git repository in /home/student/work/shop/.git/
$ echo "print(\"Welcome to the shop\")" > app.py
$ git status
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	app.py

nothing added to commit but untracked files present (use "git add" to track)
$ git add app.py
$ git status
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   app.py

$ git commit -m "Add app.py with a welcome message"
[main (root-commit) e53481b] Add app.py with a welcome message
 1 file changed, 1 insertion(+)
 create mode 100644 app.py
$ git log --oneline
e53481b Add app.py with a welcome message
$ echo "print(\"Have a nice day\")" >> app.py
$ git status -s
 M app.py
$ git diff
diff --git a/app.py b/app.py
index e3b8e9a..06b5b25 100644
--- a/app.py
+++ b/app.py
@@ -1 +1,2 @@
 print("Welcome to the shop")
+print("Have a nice day")
$ git commit -am "Add goodbye message"
[main f33c8da] Add goodbye message
 1 file changed, 1 insertion(+)
$ git log --oneline
f33c8da Add goodbye message
e53481b Add app.py with a welcome message
```

**What to notice:**

| Step | Explanation |
|------|-------------|
| `git status` after creating `app.py` | `app.py` is **untracked**: Git sees it but does not track it |
| `git add app.py` then `git status` | It is now **"Changes to be committed"** (staged) |
| `git commit -m ...` | Creates a commit. `e53481b` is its **id**; `root-commit` means it is the very first commit |
| `git status -s` | Short status: ` M` means modified |
| `git diff` | Lines starting with `+` were added, lines starting with `-` were removed |
| `git log --oneline` | The newest commit is on top |

### Writing good commit messages

| Do | Do not |
|----|--------|
| Short, in the imperative: "Add login form", "Fix tax calculation" | "stuff", "changes", "asdf" |
| One logical change per commit | One giant commit for a week of work |
| Commit often, **when something works** | Commit broken code without saying so |

---

## 27.9 Ignoring Files with `.gitignore`

Some files must **never** go into Git:

| Ignore | Why |
|--------|-----|
| `.venv/`, `venv/` | Large and can be recreated from `requirements.txt` |
| `__pycache__/`, `*.pyc` | Generated by Python |
| `.env` | Contains secrets (API keys, passwords) |
| `*.log`, `*.db` (sometimes) | Generated data (decide for each project) |
| `.vscode/` (sometimes), `.idea/` | Personal editor settings |

```text
$ mkdir __pycache__ && touch __pycache__/app.cpython-313.pyc .env
$ git status -s
?? .env
?? __pycache__/
$ printf ".venv/\n__pycache__/\n.env\n" > .gitignore
$ git status -s
?? .gitignore
$ git add .gitignore && git commit -m "Add .gitignore"
[main 925d665] Add .gitignore
 1 file changed, 3 insertions(+)
 create mode 100644 .gitignore
```

Before the `.gitignore`, `.env` and `__pycache__/` appeared as untracked. After it, they disappeared from the status, and only the new `.gitignore` was left. A typical Python `.gitignore`:

```text
# Virtual environments
.venv/
venv/

# Python files generated automatically
__pycache__/
*.pyc

# Secrets
.env

# Logs and local databases
*.log
*.db

# Editors / OS
.vscode/
.idea/
.DS_Store
```

> **If a file was already committed** before you ignored it, `.gitignore` does not remove it. Run `git rm --cached filename` to stop tracking it. If a **secret** was ever committed, consider it leaked: change the password or key.

---

## 27.10 Branches

A **branch** is a separate line of development. The default branch is called **`main`**. Branches let you build or fix something without disturbing the working code, and then **merge** it back.

| Command | Meaning |
|---------|---------|
| `git branch` | List branches (`*` marks the current one) |
| `git switch -c feature/x` | **Create** and switch to a new branch |
| `git switch main` | Switch to an existing branch |
| `git merge feature/x` | Merge `feature/x` **into the branch you are on** |
| `git branch -d feature/x` | Delete a merged branch |

(Older tutorials use `git checkout` instead of `git switch`; both work.)

```text
$ git switch -c feature/discount
Switched to a new branch 'feature/discount'
$ echo "print(\"10% discount today\")" >> app.py
$ git commit -am "Add discount message"
[feature/discount ba414c0] Add discount message
 1 file changed, 1 insertion(+)
$ git branch
* feature/discount
  main
$ git switch main
Switched to branch 'main'
$ git merge feature/discount
Updating 925d665..ba414c0
Fast-forward
 app.py | 1 +
 1 file changed, 1 insertion(+)
$ git branch -d feature/discount
Deleted branch feature/discount (was ba414c0).
$ git log --oneline
ba414c0 Add discount message
925d665 Add .gitignore
f33c8da Add goodbye message
e53481b Add app.py with a welcome message
```

**Fast-forward:** because `main` had no new commits while we worked on `feature/discount`, Git simply moved `main` forward. No new "merge commit" was needed.

### Merge conflicts

A **merge conflict** happens when two branches change the **same lines** of the same file. Git cannot decide which to keep, so it asks **you**.

```text
$ git switch -c fix-a
Switched to a new branch 'fix-a'
$ sed -i "1s/.*/print(\"Welcome to Asha Shop\")/" app.py
$ git commit -am "Rename shop (branch fix-a)"
[fix-a 5131817] Rename shop (branch fix-a)
 1 file changed, 1 insertion(+), 1 deletion(-)
$ git switch main
Switched to branch 'main'
$ sed -i "1s/.*/print(\"Welcome to Best Shop\")/" app.py
$ git commit -am "Rename shop (main)"
[main ee57def] Rename shop (main)
 1 file changed, 1 insertion(+), 1 deletion(-)
$ git merge fix-a
Auto-merging app.py
CONFLICT (content): Merge conflict in app.py
Automatic merge failed; fix conflicts and then commit the result.
$ cat app.py
<<<<<<< HEAD
print("Welcome to Best Shop")
=======
print("Welcome to Asha Shop")
>>>>>>> fix-a
print("Have a nice day")
print("10% discount today")
--- resolve by editing the file, then: ---
$ printf "print(\"Welcome to Asha Best Shop\")\nprint(\"Have a nice day\")\nprint(\"10%% discount today\")\n" > app.py
$ git add app.py
$ git commit -m "Merge fix-a and resolve the conflict"
[main 7a3945a] Merge fix-a and resolve the conflict
$ git log --oneline --graph
*   7a3945a Merge fix-a and resolve the conflict
|\  
| * 5131817 Rename shop (branch fix-a)
* | ee57def Rename shop (main)
|/  
* ba414c0 Add discount message
* 925d665 Add .gitignore
* f33c8da Add goodbye message
* e53481b Add app.py with a welcome message
```

**How to resolve a conflict:**

1. Run `git status` to see which files conflict.
2. Open the file. Git marks the conflict:
   - `<<<<<<< HEAD` and `=======` surround **your current branch's** version,
   - `=======` and `>>>>>>> fix-a` surround **the other branch's** version.
3. Edit the file so it contains the final text you want, and **delete all three marker lines**.
4. `git add file.py` to mark it as resolved.
5. `git commit` to finish the merge.

The `git log --oneline --graph` output at the end shows the branches splitting (`|\`) and joining again (`|/`).

> **Tip:** VS Code shows conflicts with buttons: "Accept Current Change", "Accept Incoming Change", "Accept Both". To cancel a merge you do not want, run `git merge --abort`.

### Branching habits

| Habit | Reason |
|-------|--------|
| Keep `main` working | It is the version people use |
| One branch per feature or fix | Easy to review and to throw away |
| Merge `main` into your branch often | Fewer, smaller conflicts |
| Delete branches after merging | Tidy repository |

---

## 27.11 Remotes: `clone`, `push`, `pull`

A **remote** is a copy of your repository on a server such as GitHub. Teammates, and you on another computer, use it to share work.

| Command | Meaning |
|---------|---------|
| `git clone URL` | Download a repository (with its full history) |
| `git remote add origin URL` | Connect your local repo to a remote named `origin` |
| `git remote -v` | Show the remotes |
| `git push -u origin main` | Upload your `main` branch (`-u` remembers it, so later `git push` is enough) |
| `git push` | Upload new commits |
| `git fetch` | Download new commits but **do not** change your files |
| `git pull` | Download new commits **and** merge them (`fetch` + `merge`) |

Below, a **folder on the same computer** (`remote.git`, a "bare" repository) stands in for GitHub. The commands are exactly the same with a real GitHub URL; only the address differs.

```text
$ git init --bare ../../remote.git
Initialized empty Git repository in /home/student/remote.git/
$ git remote add origin ../../remote.git
$ git remote -v
origin	../../remote.git (fetch)
origin	../../remote.git (push)
$ git push -u origin main
To ../../remote.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
$ cd ../..
$ git clone remote.git shop-clone
Cloning into 'shop-clone'...
done.
$ cd shop-clone
$ git log --oneline | head -3
7a3945a Merge fix-a and resolve the conflict
ee57def Rename shop (main)
5131817 Rename shop (branch fix-a)
$ echo "print(\"Free delivery\")" >> app.py
$ git commit -am "Add free delivery message"
[main 991c7b7] Add free delivery message
 1 file changed, 1 insertion(+)
$ git push
To /home/student/remote.git
   7a3945a..991c7b7  main -> main
$ cd ../work/shop
$ git pull
From ../../remote
   7a3945a..991c7b7  main       -> origin/main
Updating 7a3945a..991c7b7
Fast-forward
 app.py | 1 +
 1 file changed, 1 insertion(+)
$ git log --oneline | head -3
991c7b7 Add free delivery message
7a3945a Merge fix-a and resolve the conflict
ee57def Rename shop (main)
```

**What happened in the second half:** a second copy (`shop-clone`, like a teammate's computer) added a commit and pushed it. Back in the first copy, `git pull` downloaded that commit and moved forward (`Fast-forward`).

> **Golden rule:** `git pull` **before** you start working and before you push. If `git push` is rejected with "failed to push some refs", someone else pushed first: run `git pull`, fix any conflicts, and push again.

---

## 27.12 README Files

A **README** is the front page of your project. GitHub shows `README.md` automatically below the file list. A good README answers: **What is this? How do I install it? How do I run it?**

`README.md` is written in **Markdown**:

| Markdown | Result |
|----------|--------|
| `# Title`, `## Section` | Headings |
| `**bold**`, `*italic*` | Bold, italic |
| `- item` | Bullet list |
| `1. item` | Numbered list |
| `` `code` `` | Inline code |
| Three backticks + `bash` ... three backticks | Code block |
| `[text](https://example.com)` | Link |

### A README template for a Python project

````markdown
# Expense Tracker

A command-line program that records daily expenses in an SQLite database
and exports them to CSV.

## Features
- Add, view, update and delete expenses
- Monthly totals by category
- Export to CSV

## Requirements
- Python 3.10 or newer

## Installation
```bash
git clone https://github.com/<your-username>/expense-tracker.git
cd expense-tracker
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

## Usage
```bash
python main.py
```

## Project structure
```text
expense-tracker/
├── main.py
├── database.py
├── requirements.txt
└── README.md
```

## Running the tests
```bash
pytest
```

## License
MIT
````

---

## 27.13 Uploading a Python Project to GitHub (Step by Step)

### Recommended project layout

```text
my_project/
├── main.py              # your code
├── helpers.py
├── tests/
│   └── test_helpers.py
├── requirements.txt     # pip freeze > requirements.txt
├── README.md            # what it is and how to run it
├── .gitignore           # .venv/, __pycache__/, .env ...
└── (LICENSE)            # optional: tells others how they may use your code
```

### Method 1: Using Git (recommended)

**Step 1: Create an empty repository on GitHub.**
Sign in at github.com → **New repository** (the "+" menu) → choose a name (for example `my_project`) → choose **Public** or **Private** → **do not** tick "Add a README" or ".gitignore" (your folder already has them) → **Create repository**. GitHub shows the repository URL, such as `https://github.com/<your-username>/my_project.git`.

**Step 2: In your project folder, in the terminal:**

```bash
git init -b main                       # start Git (use "git init" and then "git branch -M main" on older Git)
git add .                              # stage everything (check .gitignore first!)
git status                             # make sure no .venv or .env is listed
git commit -m "Initial commit"
git remote add origin https://github.com/<your-username>/my_project.git
git push -u origin main
```

**Step 3: Refresh the GitHub page.** Your files and README are there.

**Step 4: Every time you change something:**

```bash
git add .
git commit -m "Describe the change"
git push
```

### Logging in (authentication)

GitHub does **not** accept your account password for `git push` over HTTPS. Use one of:

| Method | How |
|--------|-----|
| **Git Credential Manager** (installed with Git for Windows) | A browser window opens the first time you push; sign in once |
| **GitHub CLI** | Install `gh`, run `gh auth login`, follow the prompts |
| **Personal access token** | Create it in GitHub → Settings → Developer settings; paste it when Git asks for a password |
| **SSH key** | Create a key (`ssh-keygen`), add the public key in GitHub settings, and use the `git@github.com:<user>/<repo>.git` URL |

### Method 2: Upload through the website (for a quick start)

On your repository page choose **Add file → Upload files**, drag your files in, write a commit message, and press **Commit changes**. This works for a few small files, but it has limits on the number and size of files, cannot keep your folder structure automatically in every case, and does not teach you Git. Use Git for real projects.

### Cloning your project on another computer

```bash
git clone https://github.com/<your-username>/my_project.git
cd my_project
python -m venv .venv
source .venv/bin/activate            # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

### Common problems when uploading

| Problem | Cause | Fix |
|---------|-------|-----|
| `rejected ... fetch first` / `failed to push some refs` | The GitHub repo has commits you do not have (for example you ticked "Add a README") | `git pull origin main --allow-unrelated-histories`, resolve, then push |
| `fatal: not a git repository` | You are not inside the project folder | `cd` into it, or run `git init` |
| `remote origin already exists` | You added the remote twice | `git remote set-url origin <URL>` |
| Authentication failed | Wrong password type | Use a token, `gh auth login`, or SSH |
| `.venv` or `.env` was uploaded | Not ignored | Add to `.gitignore`, `git rm -r --cached .venv`, commit, push. **Change any secret that was uploaded.** |
| Very large files rejected | GitHub blocks files over 100 MB | Do not commit big data files |
| Nothing to commit | You forgot to change or `add` files | `git status` |

---

## 27.14 Undoing Things and Handy Commands

| Situation | Command |
|-----------|---------|
| Discard changes in a file (not yet staged) | `git restore app.py` |
| Unstage a file (keep the changes) | `git restore --staged app.py` |
| Fix the **last** commit message | `git commit --amend -m "New message"` (only if not pushed) |
| Undo a commit **safely** by adding a new commit | `git revert <commit-id>` |
| Temporarily put changes aside | `git stash`, later `git stash pop` |
| See who changed each line | `git blame app.py` |
| Show one commit | `git show <commit-id>` |
| Delete uncommitted changes and go back to the last commit | `git reset --hard` (**dangerous**: the changes are lost) |

### Everyday cycle

```
git pull                     # get the latest work
(edit files, test)
git status
git add .
git commit -m "Clear message"
git push
```

### Command cheat sheet

| Group | Commands |
|-------|----------|
| Setup | `git config --global user.name "..."`, `git config --global user.email "..."` |
| Start | `git init`, `git clone URL` |
| Save | `git status`, `git add`, `git commit`, `git diff`, `git log --oneline` |
| Branch | `git branch`, `git switch -c name`, `git switch name`, `git merge name`, `git branch -d name` |
| Share | `git remote add origin URL`, `git push -u origin main`, `git push`, `git pull`, `git fetch` |
| Undo | `git restore`, `git revert`, `git stash`, `git commit --amend` |

---

## 27.15 A Small Idea: Why a Commit Has an Id

Each Git commit gets a unique id (a long hash) calculated from its **content and its parent commit**. Change anything in history and every id after it changes, so history cannot be altered silently. Here is a **simplified** version of the idea with Python's `hashlib` (real Git hashes more information, so these ids will not match Git's):

```python
import hashlib


def snapshot_id(content, parent=""):
    return hashlib.sha1((parent + content).encode()).hexdigest()[:7]


first = snapshot_id("print('hi')")
second = snapshot_id("print('hello')", parent=first)
print(first, second)

changed = snapshot_id("print('HI')")
print(snapshot_id("print('hello')", parent=changed) == second)
```

**Output:**
```
f34d33b 91218e9
False
```

Changing the first snapshot changed the id of everything built on it.

---

## 27.16 Common Mistakes (Day 27)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Installing packages without activating the environment | They go into the system or another environment | Check the `(.venv)` prefix or `which python` |
| Committing `.venv/` | Huge, useless repository | Add `.venv/` to `.gitignore` *before* the first `git add .` |
| Committing `.env` or API keys | Secrets leak | Ignore `.env`; if leaked, replace the key |
| Forgetting `requirements.txt` | Others cannot run the project | `pip freeze > requirements.txt` and commit it |
| Not updating `requirements.txt` after installing a package | The file is out of date | Re-run `pip freeze > requirements.txt` |
| `git add .` before checking `git status` | Unwanted files are staged | Always run `git status` first |
| Meaningless commit messages | History is useless | Short, clear messages |
| Working directly on `main` for everything | Broken code on the main line | Use feature branches |
| `git push` without `git pull` first | Rejected push or conflicts | Pull first |
| Using `git reset --hard` without thinking | Lost work | Prefer `git restore` and `git revert`; use `git stash` to save |
| Moving or renaming the project folder with an old `.venv` | The environment's paths break | Delete `.venv` and recreate it |
| Forgetting `.git` is a hidden folder with the history | Deleting it destroys the history | Never delete `.git` unless you mean to |

## 27.17 Day 27 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is a virtual environment and why use one? | An isolated set of Python packages for one project; it avoids version conflicts and keeps projects reproducible. |
| 2 | How do you create and activate one? | `python -m venv .venv`, then `source .venv/bin/activate` (macOS/Linux) or `.venv\Scripts\activate` (Windows). |
| 3 | What does `pip freeze` do? | Lists installed packages with exact versions; `pip freeze > requirements.txt` saves them. |
| 4 | How do you install the packages in `requirements.txt`? | `pip install -r requirements.txt`. |
| 5 | Should `.venv` be committed to Git? | No. It is large and rebuildable; add it to `.gitignore`. |
| 6 | What is the difference between Git and GitHub? | Git is the version-control tool on your computer; GitHub is an online service that hosts Git repositories. |
| 7 | What do `git add` and `git commit` do? | `add` stages changes; `commit` saves a snapshot of the staged changes. |
| 8 | What is the staging area? | A place where you collect changes that will go into the next commit. |
| 9 | What is a branch? | A separate line of commits that lets you work without affecting the main code. |
| 10 | What is a merge conflict and how do you fix it? | Two branches changed the same lines. Edit the file to the final text, remove the markers, `git add`, then `git commit`. |
| 11 | Difference between `git fetch` and `git pull`? | `fetch` downloads changes only; `pull` downloads and merges them. |
| 12 | What is `origin`? | The default name for the remote repository you cloned from or added. |
| 13 | What is a `.gitignore` file? | A list of files and folders that Git should not track (secrets, generated files, environments). |
| 14 | How do you undo a commit that was already pushed? | `git revert <id>` creates a new commit that reverses it (do not rewrite shared history). |
| 15 | What should a README contain? | What the project is, how to install it, how to run it, and (optionally) features, structure and tests. |

## 27.18 Day 27 Practice Questions

1. Why should you never `pip install` into the system Python for your projects?
2. Write the commands to create a virtual environment called `.venv` and activate it on Windows PowerShell.
3. What is the difference between `pip freeze` and `pip list`?
4. What is the difference between the working directory, the staging area and the repository?
5. What does `git status` show for a brand-new file that you have not added yet?
6. What does `git push -u origin main` do?
7. Why is `.env` normally listed in `.gitignore`?
8. After `git merge` reports a conflict, what are the four things you do to finish?

### Answers (Day 27 Practice Questions)

1. It can break other programs (and, on Linux and macOS, the operating system's own tools), and different projects may need different versions of the same package.
2. `python -m venv .venv` and then `.venv\Scripts\Activate.ps1`.
3. `pip list` shows a readable table; `pip freeze` prints `name==version` lines that can be saved to `requirements.txt`.
4. The working directory is your files as they are now; the staging area holds the changes selected for the next commit; the repository (`.git`) stores the committed history.
5. It lists the file under "Untracked files".
6. It uploads your `main` branch to the remote called `origin` and remembers that link, so later `git push` and `git pull` need no extra words.
7. It usually holds secrets such as API keys and passwords, which must not be published.
8. Open the file and edit it to the final text (removing the markers), `git add` the file, `git commit`, and check `git log` / `git status`.

## 27.19 Day 27 Coding and Command Exercises

### Exercise 1: Set up a project environment

Write the commands to create a project `weather_app`, a virtual environment, install `requests`, and save the dependencies.

**Solution (macOS / Linux):**

```bash
mkdir weather_app
cd weather_app
python3 -m venv .venv
source .venv/bin/activate
pip install requests
pip freeze > requirements.txt
```

On Windows PowerShell use `python -m venv .venv` and `.venv\Scripts\Activate.ps1`.

### Exercise 2: Parse requirements lines

Write `parse_requirements(text)` that returns a list of `(name, version)` tuples for lines of the form `name==version`, ignoring blank lines and comments.

```python
def parse_requirements(text):
    result = []
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        name, version = line.split("==")
        result.append((name, version))
    return result


sample = """
# web
requests==2.34.2

urllib3==2.8.0
"""
print(parse_requirements(sample))
```

**Output:**
```
[('requests', '2.34.2'), ('urllib3', '2.8.0')]
```

### Exercise 3: Write a `.gitignore`

Write a `.gitignore` for a Python project that has a virtual environment `.venv`, a secrets file `.env`, a SQLite database `expenses.db` and log files.

**Solution:**

```text
.venv/
__pycache__/
*.pyc
.env
expenses.db
*.log
```

### Exercise 4: Branch, change and merge

Starting in a repository on `main`, write the commands to create a branch `feature/export`, commit a change, and merge it into `main`.

**Solution:**

```bash
git switch -c feature/export
# ... edit files ...
git add .
git commit -m "Add CSV export"
git switch main
git merge feature/export
git branch -d feature/export
```

### Exercise 5: Are we inside a virtual environment?

Write `in_virtualenv(prefix, base_prefix)` returning `True` when the two paths differ.

```python
def in_virtualenv(prefix, base_prefix):
    return prefix != base_prefix


print(in_virtualenv("/usr", "/usr"))
print(in_virtualenv("/home/asha/project/.venv", "/usr"))
```

**Output:**
```
False
True
```

### Exercise 6 (Bonus): Find unpinned packages

Write `unpinned(text)` that returns the names of packages in a requirements text that do **not** use `==`.

```python
def unpinned(text):
    names = []
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        if "==" not in line:
            for separator in (">=", "<=", "~=", ">", "<"):
                line = line.split(separator)[0]
            names.append(line.strip())
    return names


sample = """requests==2.34.2
pytest>=8.0
rich
flask~=3.0
"""
print(unpinned(sample))
```

**Output:**
```
['pytest', 'rich', 'flask']
```

### Exercise 7 (Bonus): Publish your own project

Take any program from the earlier days (for example the Contact Management System or the Bank Management System). Give it a folder, a `README.md`, a `.gitignore` and a `requirements.txt` (it may be empty if you used only the standard library), then follow section 27.13 to upload it to GitHub.

## 27.20 Day 27 Revision Summary

- A **virtual environment** keeps one project's packages separate: `python -m venv .venv` → activate → `pip install ...` → `deactivate`. Never commit it.
- **pip:** `install`, `uninstall`, `list`, `freeze`, `install -r requirements.txt`. `requirements.txt` records the dependencies. Pin versions for applications.
- **Git** tracks history on your computer; **GitHub** hosts repositories online.
- Core cycle: `git status` → `git add` → `git commit -m "..."` → `git push`. Use `git pull` to get updates.
- **`.gitignore`** keeps `.venv`, `__pycache__`, `.env` and other files out of Git.
- **Branches** (`git switch -c`, `git merge`) let you work safely; resolve **conflicts** by editing, `git add`, `git commit`.
- A good **README** explains what, how to install and how to run. To upload a project: create an empty GitHub repo, `git init`, `git add .`, `git commit`, `git remote add origin URL`, `git push -u origin main`.

## 27.21 Day 27 Daily Quiz

1. Which command creates a virtual environment? (`python -m venv .venv`)
2. Which file lists a project's packages? (`requirements.txt`)
3. Which command saves changes in Git? (`git commit`)
4. Which file keeps `.env` out of Git? (`.gitignore`)
5. Which command downloads and merges new remote commits? (`git pull`)

## 27.22 Day 27 Checkpoint Test

1. Describe what happens, step by step, when a teammate clones your repository and wants to run your project.
2. Why must you add `.venv/` to `.gitignore` before the first `git add .`?
3. Write the full list of commands to upload a new local project to an empty GitHub repository.

## 27.23 Expected Learning Outcome

You can isolate each project in a virtual environment, manage and share dependencies with `pip` and `requirements.txt`, track your work with Git (commits, branches, merges, conflicts), keep secrets and generated files out of the repository, write a README, and publish a Python project to GitHub.

---


# DAY 28: DATA STRUCTURES AND ALGORITHMS

## 28.1 Learning Objectives

1. Explain what **data structures** and **algorithms** are.
2. Use **Big O notation** to describe **time** and **space complexity**.
3. Write **linear search** and **binary search**.
4. Write and compare **sorting algorithms**.
5. Build a **stack**, a **queue** and a **linked list**.
6. Explain **hashing** and how `dict` and `set` use it.
7. Understand **trees**, **graphs**, **BFS** and **DFS**.
8. Use **recursion** and **dynamic programming** (memoization and tabulation).
9. Solve common **coding interview problems**.

---

## 28.2 What are Data Structures and Algorithms?

A **data structure** is a way of **organising data** so that it can be used efficiently (a list, a dictionary, a stack).
An **algorithm** is a **step-by-step method** for solving a problem (searching, sorting, finding a path).

Choosing the right data structure often makes a program **hundreds of times faster**, and it is the heart of most coding interviews.

### Python's built-in data structures

| Structure | Ordered? | Changeable? | Duplicates? | Typical use |
|-----------|----------|-------------|-------------|-------------|
| `list` | Yes | Yes | Yes | General sequence |
| `tuple` | Yes | No | Yes | Fixed records |
| `set` | No | Yes | No | Unique items, fast membership test |
| `dict` | Yes (insertion order) | Yes | Unique keys | Fast lookup by key |
| `deque` (`collections`) | Yes | Yes | Yes | Queue; fast at both ends |
| `heapq` (on a list) | Heap order | Yes | Yes | Priority queue |

### Which operation costs how much (average)?

| Structure | Access / lookup | Search (`in`) | Add at end | Add or remove at the start |
|-----------|-----------------|---------------|------------|-----------------------------|
| `list` | O(1) by index | O(n) | O(1) | O(n) |
| `tuple` | O(1) by index | O(n) | not possible | not possible |
| `dict` | O(1) by key | O(1) by key | O(1) | n/a |
| `set` | n/a | O(1) | O(1) | n/a |
| `deque` | O(n) in the middle | O(n) | O(1) | **O(1)** |

(The symbols are explained next.)

---

## 28.3 Big O Notation, Time and Space Complexity

**Simple definition:** **Big O notation** describes **how the running time (or memory) of an algorithm grows as the input gets bigger**. It ignores constants and small details and looks at the **shape of the growth**.

- **Time complexity:** how the **number of steps** grows with the input size `n`.
- **Space complexity:** how the **extra memory** grows with `n`.

### Common growth rates (from fastest to slowest)

| Big O | Name | Example |
|-------|------|---------|
| **O(1)** | Constant | `items[0]`, dictionary lookup |
| **O(log n)** | Logarithmic | Binary search (halves the work each step) |
| **O(n)** | Linear | One loop over the data; linear search |
| **O(n log n)** | Linearithmic | Good sorting (merge sort, Python's `sorted`) |
| **O(n²)** | Quadratic | Two nested loops; bubble sort |
| **O(2ⁿ)** | Exponential | Naive recursive Fibonacci |
| **O(n!)** | Factorial | Trying all orderings |

```python
import math

print(f"{'n':>6} {'O(log n)':>9} {'O(n)':>9} {'O(n log n)':>11} {'O(n^2)':>12}")
for n in (10, 100, 1000):
    print(f"{n:>6} {math.ceil(math.log2(n)):>9} {n:>9} {round(n * math.log2(n)):>11} {n * n:>12}")
```

**Output:**
```
     n  O(log n)      O(n)  O(n log n)       O(n^2)
    10         4        10          33          100
   100         7       100         664        10000
  1000        10      1000        9966      1000000
```

When `n` grows from 10 to 1000 (100 times more data), an O(n²) algorithm does **10 000 times** more work, while an O(log n) algorithm does only 2.5 times more. This is why complexity matters.

### How to find the Big O of code

| Rule | Example | Result |
|------|---------|--------|
| A fixed number of steps | `x = items[0]` | O(1) |
| One loop over `n` items | `for x in items:` | O(n) |
| Two **nested** loops over `n` | `for i...: for j...:` | O(n²) |
| Loop that **halves** the data | `while n > 1: n //= 2` | O(log n) |
| Two loops one after another | `O(n) + O(n)` | O(n) (drop constants) |
| Keep only the **biggest** term | `O(n² + n)` | O(n²) |

### Example: the same problem, two complexities

```python
def has_duplicate_slow(items):                 # O(n^2) time, O(1) space
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False


def has_duplicate_fast(items):                 # O(n) time, O(n) space
    seen = set()
    for x in items:
        if x in seen:
            return True
        seen.add(x)
    return False


print(has_duplicate_slow([1, 2, 3, 2]), has_duplicate_fast([1, 2, 3, 2]))
print(has_duplicate_slow([1, 2, 3]), has_duplicate_fast([1, 2, 3]))
```

**Output:**
```
True True
False False
```

Both give the same answer. The fast version **uses more memory** (the set) to **save time**. This is the common **time-space trade-off**.

### Space complexity

| Code | Extra memory | Space |
|------|--------------|-------|
| `total = 0; for x in items: total += x` | One variable | O(1) |
| `squares = [x * x for x in items]` | A new list of size `n` | O(n) |
| Recursive function of depth `n` | `n` stack frames | O(n) |

> **Best / average / worst case:** Big O usually describes the **worst case** (for example, linear search when the item is last or missing).

---

## 28.4 Searching

### Linear search: O(n)

Check the items one by one from the start. It works on **any** list (sorted or not).

```python
def linear_search(items, target):
    comparisons = 0
    for index, value in enumerate(items):
        comparisons += 1
        if value == target:
            return index, comparisons
    return -1, comparisons


data = [7, 3, 9, 1, 5]
print(linear_search(data, 9))
print(linear_search(data, 4))
```

**Output:**
```
(2, 3)
(-1, 5)
```

The function returns `(index, number of comparisons)`. `-1` means "not found".

### Binary search: O(log n)

Works only on a **sorted** list. Look at the **middle**: if it is the target, done; if the target is bigger, discard the left half; otherwise discard the right half. Repeat.

```
[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]   target = 23
 low=0            mid=4 (16)             high=9   16 < 23 -> search the right half
                  low=5   mid=7 (56)     high=9   56 > 23 -> search the left half
                  low=5 mid=5 (23) high=6          found at index 5
```

```python
def binary_search(items, target):
    low, high = 0, len(items) - 1
    steps = 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if items[mid] == target:
            return mid, steps
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1, steps


numbers = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(binary_search(numbers, 23))
print(binary_search(numbers, 100))

big = list(range(1, 1_000_001))           # one million sorted numbers
print(binary_search(big, 999_999))
```

**Output:**
```
(5, 3)
(-1, 4)
(999998, 19)
```

(The list starts at 1, so the number 999 999 sits at index 999 998.) Even for **one million** numbers, binary search needs at most about 20 steps (`log2(1 000 000) ≈ 20`), while linear search might need nearly a million.

### Binary search with recursion

```python
def binary_search_rec(items, target, low=0, high=None):
    if high is None:
        high = len(items) - 1
    if low > high:
        return -1
    mid = (low + high) // 2
    if items[mid] == target:
        return mid
    if items[mid] < target:
        return binary_search_rec(items, target, mid + 1, high)
    return binary_search_rec(items, target, low, mid - 1)


print(binary_search_rec([1, 3, 5, 7, 9, 11], 7))
print(binary_search_rec([1, 3, 5, 7, 9, 11], 4))
```

**Output:**
```
3
-1
```

### The `bisect` module (ready-made binary search)

```python
import bisect

nums = [10, 20, 30, 40]
print(bisect.bisect_left(nums, 30))      # position of 30
print(bisect.bisect_left(nums, 35))      # where 35 would be inserted
bisect.insort(nums, 25)                  # insert and keep the list sorted
print(nums)
```

**Output:**
```
2
3
[10, 20, 25, 30, 40]
```

| | Linear search | Binary search |
|---|---------------|---------------|
| Needs sorted data? | No | **Yes** |
| Time | O(n) | O(log n) |
| Space | O(1) | O(1) (iterative) |
| Best for | Small or unsorted data | Large sorted data |

---

## 28.5 Sorting Algorithms

**Sorting** arranges items in order. It makes searching faster and data easier to read. Learn the simple algorithms to understand the ideas, but in real programs use Python's built-in `sorted()` or `.sort()`.

### Bubble sort: O(n²)

Compare neighbouring items and swap them if they are in the wrong order. The largest item "bubbles" to the end in each pass. Stop early when a pass makes no swap.

```python
def bubble_sort(items):
    items = items[:]                      # work on a copy
    n = len(items)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if items[j] > items[j + 1]:
                items[j], items[j + 1] = items[j + 1], items[j]
                swapped = True
        print(f"Pass {i + 1}: {items}")
        if not swapped:
            break
    return items


print(bubble_sort([5, 2, 9, 1, 7]))
```

**Output:**
```
Pass 1: [2, 5, 1, 7, 9]
Pass 2: [2, 1, 5, 7, 9]
Pass 3: [1, 2, 5, 7, 9]
Pass 4: [1, 2, 5, 7, 9]
[1, 2, 5, 7, 9]
```

### Selection sort: O(n²)

Find the smallest item in the unsorted part and put it at the front. Repeat.

```python
def selection_sort(items):
    items = items[:]
    for i in range(len(items)):
        smallest = i
        for j in range(i + 1, len(items)):
            if items[j] < items[smallest]:
                smallest = j
        items[i], items[smallest] = items[smallest], items[i]
    return items
```

### Insertion sort: O(n²), fast on nearly sorted data

Take the next item and insert it into the correct place among the already sorted items (like sorting playing cards in your hand).

```python
def insertion_sort(items):
    items = items[:]
    for i in range(1, len(items)):
        key = items[i]
        j = i - 1
        while j >= 0 and items[j] > key:
            items[j + 1] = items[j]       # shift larger items right
            j -= 1
        items[j + 1] = key
    return items
```

### Merge sort: O(n log n)

**Divide and conquer:** split the list in halves, sort each half (recursively), then **merge** the two sorted halves.

```python
def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left = merge_sort(items[:mid])
    right = merge_sort(items[mid:])
    return merge(left, right)


def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result
```

### Quick sort: O(n log n) on average

Choose a **pivot**, put smaller items on its left and larger on its right, and sort each side recursively.

```python
def quick_sort(items):
    if len(items) <= 1:
        return items
    pivot = items[len(items) // 2]
    left = [x for x in items if x < pivot]
    middle = [x for x in items if x == pivot]
    right = [x for x in items if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)
```

### All five on the same data

```python
def selection_sort(items):
    items = items[:]
    for i in range(len(items)):
        smallest = i
        for j in range(i + 1, len(items)):
            if items[j] < items[smallest]:
                smallest = j
        items[i], items[smallest] = items[smallest], items[i]
    return items


def insertion_sort(items):
    items = items[:]
    for i in range(1, len(items)):
        key = items[i]
        j = i - 1
        while j >= 0 and items[j] > key:
            items[j + 1] = items[j]
            j -= 1
        items[j + 1] = key
    return items


def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left, right = merge_sort(items[:mid]), merge_sort(items[mid:])
    result, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]


def quick_sort(items):
    if len(items) <= 1:
        return items
    pivot = items[len(items) // 2]
    return (quick_sort([x for x in items if x < pivot])
            + [x for x in items if x == pivot]
            + quick_sort([x for x in items if x > pivot]))


data = [38, 27, 43, 3, 9, 82, 10]
print("selection:", selection_sort(data))
print("insertion:", insertion_sort(data))
print("merge:    ", merge_sort(data))
print("quick:    ", quick_sort(data))
print("sorted(): ", sorted(data))
print("original: ", data)
```

**Output:**
```
selection: [3, 9, 10, 27, 38, 43, 82]
insertion: [3, 9, 10, 27, 38, 43, 82]
merge:     [3, 9, 10, 27, 38, 43, 82]
quick:     [3, 9, 10, 27, 38, 43, 82]
sorted():  [3, 9, 10, 27, 38, 43, 82]
original:  [38, 27, 43, 3, 9, 82, 10]
```

### Comparison

| Algorithm | Best | Average | Worst | Extra space | Stable? |
|-----------|------|---------|-------|-------------|---------|
| Bubble | O(n) (with early stop) | O(n²) | O(n²) | O(1) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) | No (in-place version) |
| **Timsort** (Python's `sorted`) | O(n) | O(n log n) | O(n log n) | O(n) | **Yes** |

A **stable** sort keeps equal items in their original order.

### Python's built-in sorting

```python
words = ["pear", "fig", "banana", "kiwi", "apple"]
print(sorted(words))
print(sorted(words, key=len))             # sort by length; equal lengths keep their order (stable)
print(sorted(words, key=len, reverse=True))

records = [("Asha", 82), ("Ravi", 91), ("Meera", 82)]
print(sorted(records, key=lambda r: (-r[1], r[0])))    # by marks (high to low), then name
```

**Output:**
```
['apple', 'banana', 'fig', 'kiwi', 'pear']
['fig', 'pear', 'kiwi', 'apple', 'banana']
['banana', 'apple', 'pear', 'kiwi', 'fig']
[('Ravi', 91), ('Asha', 82), ('Meera', 82)]
```

`sorted(x)` returns a **new** list; `x.sort()` sorts **in place** and returns `None`.

---

## 28.6 Stack and Queue

### Stack: Last In, First Out (LIFO)

Like a pile of plates: you add and remove at the **top** only.

| Operation | Meaning | Time |
|-----------|---------|------|
| `push(x)` | Put `x` on top | O(1) |
| `pop()` | Remove and return the top item | O(1) |
| `peek()` | Look at the top item | O(1) |
| `is_empty()` | Is it empty? | O(1) |

A Python `list` works as a stack (`append` and `pop`).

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
        if self.is_empty():
            raise IndexError("peek at empty stack")
        return self._items[-1]

    def is_empty(self):
        return not self._items

    def __len__(self):
        return len(self._items)


s = Stack()
for value in (1, 2, 3):
    s.push(value)

print(s.pop())
print(s.peek())
print(len(s))

try:
    Stack().pop()
except IndexError as error:
    print("Error:", error)
```

**Output:**
```
3
2
2
Error: pop from empty stack
```

**Uses of stacks:** the **undo** button, the browser **back** button, Python's own **call stack**, evaluating expressions, and **matching brackets**:

```python
def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack


for expression in ["(a+b)*[c-d]", "([)]", "((", "{[()]}"]:
    print(expression, is_balanced(expression))
```

**Output:**
```
(a+b)*[c-d] True
([)] False
(( False
{[()]} True
```

### Queue: First In, First Out (FIFO)

Like a line at a ticket counter: add at the **back**, remove from the **front**.

| Operation | Meaning | Time (with `deque`) |
|-----------|---------|---------------------|
| `enqueue(x)` | Add at the back | O(1) |
| `dequeue()` | Remove from the front | O(1) |

> **Do not use `list.pop(0)` for a queue.** Removing from the start of a list is O(n) because every other item must shift. Use **`collections.deque`**, where `popleft()` is O(1).

```python
from collections import deque

queue = deque()
queue.append("Asha")
queue.append("Ravi")
queue.append("Meera")

print(queue.popleft())
print(queue)
print(len(queue))
```

**Output:**
```
Asha
deque(['Ravi', 'Meera'])
2
```

**Uses of queues:** print jobs, customer-service lines, task schedulers, and **BFS** (see below).

### Priority queue with `heapq`

A **priority queue** always gives you the item with the **smallest** value first (lower number = more urgent).

```python
import heapq

tasks = []
heapq.heappush(tasks, (2, "write report"))
heapq.heappush(tasks, (1, "fix bug"))
heapq.heappush(tasks, (3, "lunch"))

while tasks:
    priority, name = heapq.heappop(tasks)
    print(priority, name)
```

**Output:**
```
1 fix bug
2 write report
3 lunch
```

| | Stack | Queue |
|---|-------|-------|
| Order | LIFO | FIFO |
| Python tool | `list` (`append`, `pop`) | `collections.deque` (`append`, `popleft`) |
| Typical use | Undo, brackets, DFS, call stack | Scheduling, buffers, BFS |

---

## 28.7 Linked List (Introduction)

A **linked list** is a chain of **nodes**. Each node holds a **value** and a **reference to the next node**. The last node points to `None`.

```
head -> [10 | •]-> [20 | •]-> [30 | None]
```

```python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None


class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, value):                   # add at the end: O(n)
        node = Node(value)
        if self.head is None:
            self.head = node
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = node

    def prepend(self, value):                  # add at the start: O(1)
        node = Node(value)
        node.next = self.head
        self.head = node

    def delete(self, value):                   # remove the first match: O(n)
        if self.head is None:
            return False
        if self.head.value == value:
            self.head = self.head.next
            return True
        current = self.head
        while current.next:
            if current.next.value == value:
                current.next = current.next.next
                return True
            current = current.next
        return False

    def reverse(self):                         # O(n) time, O(1) space
        previous = None
        current = self.head
        while current:
            following = current.next
            current.next = previous
            previous = current
            current = following
        self.head = previous

    def to_list(self):
        values = []
        current = self.head
        while current:
            values.append(current.value)
            current = current.next
        return values


ll = LinkedList()
for v in (10, 20, 30):
    ll.append(v)
ll.prepend(5)

print(ll.to_list())
print(ll.delete(20), ll.delete(99))
print(ll.to_list())
ll.reverse()
print(ll.to_list())
```

**Output:**
```
[5, 10, 20, 30]
True False
[5, 10, 30]
[30, 10, 5]
```

### List vs linked list

| | Python `list` (dynamic array) | Linked list |
|---|-------------------------------|-------------|
| Access by index | **O(1)** | O(n) |
| Insert/remove at the start | O(n) | **O(1)** |
| Insert/remove in the middle (position known) | O(n) | **O(1)** |
| Memory | Compact | Extra memory for the links |
| In practice in Python | Used almost always | Mainly for learning and interviews |

---

## 28.8 Hashing and Hash Tables

**Hashing** turns a key (such as a string) into a number, called its **hash**. A **hash table** uses that number to decide **where to store** the item, so it can find it again **without searching**: O(1) on average. Python's **`dict`** and **`set`** are hash tables.

```
key "cat" --hash function--> number --% table size--> bucket 2
```

### A tiny hash table (with chaining)

When two keys go to the same bucket, it is called a **collision**. This table handles collisions by keeping a **list of pairs** in each bucket.

```python
class HashTable:
    def __init__(self, size=5):
        self.buckets = [[] for _ in range(size)]

    def _index(self, key):
        return sum(ord(c) for c in str(key)) % len(self.buckets)   # a simple hash function

    def put(self, key, value):
        bucket = self.buckets[self._index(key)]
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value
                return
        bucket.append([key, value])

    def get(self, key, default=None):
        for k, v in self.buckets[self._index(key)]:
            if k == key:
                return v
        return default


table = HashTable()
table.put("cat", 1)
table.put("act", 2)              # same letters as "cat": same sum, so a collision
table.put("dog", 3)

print(table.buckets)
print(table.get("cat"), table.get("act"), table.get("bird"))
print(table._index("cat"), table._index("act"))
```

**Output:**
```
[[], [], [['cat', 1], ['act', 2]], [], [['dog', 3]]]
1 2 None
2 2
```

Real hash functions spread keys much more evenly, and real tables grow automatically so buckets stay short.

### Keys must be hashable

```python
print(hash(42), hash(True))

try:
    {[1, 2]: "list as a key"}
except TypeError as error:
    print("TypeError:", error)

print({(1, 2): "a tuple works"})
```

**Output:**
```
42 1
TypeError: unhashable type: 'list'
{(1, 2): 'a tuple works'}
```

**Mutable** objects (list, dict, set) cannot be keys because their content, and so their hash, could change. **Immutable** ones (int, str, tuple of immutables) can. (The hash of a string changes from run to run for security, so we do not print it.)

### What hashing is used for

| Use | Example |
|-----|---------|
| Fast lookup | `dict`, phone book by name |
| Remove duplicates, fast membership | `set` |
| Counting | `collections.Counter` |
| Caching (memoization) | `functools.lru_cache` |
| Solving problems in O(n) | "Two Sum", "first repeated element" |
| Security | Password hashes (with special **cryptographic** hash functions such as SHA-256) |

---

## 28.9 Trees (Introduction)

A **tree** is a structure of **nodes** connected by edges with **no cycles**, like a family tree turned upside down.

```
         50          <- root
        /  \
      30    70       <- 30 and 70 are children of 50
     /  \   /  \
    20  40 60  80    <- leaves (no children)
```

| Term | Meaning |
|------|---------|
| **Root** | The top node |
| **Parent / child** | A node and the nodes directly below it |
| **Leaf** | A node with no children |
| **Height** | Number of levels from the root to the deepest leaf |
| **Binary tree** | Each node has **at most two** children (left and right) |
| **Binary Search Tree (BST)** | A binary tree where **left < node < right** at every node |

**Uses:** file systems (folders), HTML pages (the DOM), databases (indexes), decision trees in machine learning, autocomplete.

### A binary search tree

```python
class TreeNode:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None


def insert(root, value):
    if root is None:
        return TreeNode(value)
    if value < root.value:
        root.left = insert(root.left, value)
    elif value > root.value:
        root.right = insert(root.right, value)
    return root


def contains(node, value):
    if node is None:
        return False
    if value == node.value:
        return True
    return contains(node.left if value < node.value else node.right, value)


def inorder(node):                       # left, node, right  -> sorted order for a BST
    return inorder(node.left) + [node.value] + inorder(node.right) if node else []


def preorder(node):                      # node, left, right
    return [node.value] + preorder(node.left) + preorder(node.right) if node else []


def postorder(node):                     # left, right, node
    return postorder(node.left) + postorder(node.right) + [node.value] if node else []


def height(node):
    return 0 if node is None else 1 + max(height(node.left), height(node.right))


root = None
for v in [50, 30, 70, 20, 40, 60, 80]:
    root = insert(root, v)

print("inorder:  ", inorder(root))
print("preorder: ", preorder(root))
print("postorder:", postorder(root))
print("height:", height(root))
print(contains(root, 60), contains(root, 65))
```

**Output:**
```
inorder:   [20, 30, 40, 50, 60, 70, 80]
preorder:  [50, 30, 20, 40, 70, 60, 80]
postorder: [20, 40, 30, 60, 80, 70, 50]
height: 3
True False
```

| Traversal | Order | Common use |
|-----------|-------|------------|
| **Inorder** | left → node → right | Gives a BST in **sorted** order |
| **Preorder** | node → left → right | Copy a tree |
| **Postorder** | left → right → node | Delete a tree |
| **Level-order** | level by level (uses a **queue**) | Print by levels |

A balanced BST finds, inserts and deletes in **O(log n)**. A badly unbalanced one (for example, inserting already sorted numbers) behaves like a linked list: O(n).

```python
from collections import deque


class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right


def level_order(root):
    levels = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):          # exactly one level at a time
            node = queue.popleft()
            level.append(node.value)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        levels.append(level)
    return levels


tree = TreeNode(50,
                TreeNode(30, TreeNode(20), TreeNode(40)),
                TreeNode(70, TreeNode(60), TreeNode(80)))
print(level_order(tree))
```

**Output:**
```
[[50], [30, 70], [20, 40, 60, 80]]
```

---


## 28.10 Graphs (Introduction)

A **graph** is a set of **vertices** (nodes) connected by **edges**. Unlike a tree, a graph can have cycles and any node can connect to any other.

```
A --- B --- D
|     |
C     E
|     |
F ----+
```

(The graph used below: `A-B`, `A-C`, `B-D`, `B-E`, `C-F`, `E-F`.)

| Term | Meaning |
|------|---------|
| **Vertex / node** | A point (a city, a person, a web page) |
| **Edge** | A connection between two vertices (a road, a friendship, a link) |
| **Directed graph** | Edges have a direction (A → B), like one-way streets or "follows" |
| **Undirected graph** | Edges go both ways, like friendship |
| **Weighted graph** | Edges have a value (distance, cost) |
| **Neighbours** | Vertices joined to a vertex by an edge |
| **Path** | A sequence of vertices joined by edges |
| **Cycle** | A path that returns to its start |

**Uses:** maps and routes, social networks, the web, recommendation systems, dependency tracking, networks.

### Representing a graph

| Representation | How | Good for |
|----------------|-----|----------|
| **Adjacency list** | A dictionary: vertex → list of neighbours | Most problems (memory efficient) |
| **Adjacency matrix** | A 2-D table of 0/1 (or weights) | Dense graphs; quick "is there an edge?" |
| **Edge list** | A list of pairs `(a, b)` | Simple storage, input data |

```python
graph = {
    "A": ["B", "C"],
    "B": ["A", "D", "E"],
    "C": ["A", "F"],
    "D": ["B"],
    "E": ["B", "F"],
    "F": ["C", "E"],
}

print(graph["B"])
print(len(graph["B"]))
print(sum(len(n) for n in graph.values()) // 2)

weighted = {"A": {"B": 4, "C": 2}, "B": {"A": 4}, "C": {"A": 2}}
print(weighted["A"]["C"])
```

**Output:**
```
['A', 'D', 'E']
3
6
2
```

`B` has three neighbours, and the graph has 6 edges (each edge appears twice in an undirected adjacency list, so we divide by 2).

---

## 28.11 Graph Traversal: BFS and DFS

To explore a graph we need a **visited** record, so we do not loop forever around cycles.

### BFS: Breadth-First Search (uses a queue)

Visit all neighbours first, then their neighbours, level by level. BFS finds the **shortest path in an unweighted graph** (fewest edges).

```python
from collections import deque

graph = {
    "A": ["B", "C"], "B": ["A", "D", "E"], "C": ["A", "F"],
    "D": ["B"], "E": ["B", "F"], "F": ["C", "E"],
}


def bfs(graph, start):
    visited = {start}
    order = []
    queue = deque([start])
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbour in graph[node]:
            if neighbour not in visited:
                visited.add(neighbour)
                queue.append(neighbour)
    return order


print(bfs(graph, "A"))
```

**Output:**
```
['A', 'B', 'C', 'D', 'E', 'F']
```

**Step by step:** the queue starts as `[A]`. Take `A` and add its new neighbours `B, C`. Take `B` and add `D, E`. Take `C` and add `F`. Then `D`, `E`, `F` have no new neighbours.

### Shortest path with BFS

```python
from collections import deque

graph = {
    "A": ["B", "C"], "B": ["A", "D", "E"], "C": ["A", "F"],
    "D": ["B"], "E": ["B", "F"], "F": ["C", "E"],
}


def shortest_path(graph, start, goal):
    parents = {start: None}                  # remember how we reached each node
    queue = deque([start])
    while queue:
        node = queue.popleft()
        if node == goal:
            path = []
            while node is not None:          # walk back to the start
                path.append(node)
                node = parents[node]
            return path[::-1]
        for neighbour in graph[node]:
            if neighbour not in parents:
                parents[neighbour] = node
                queue.append(neighbour)
    return None                              # no path


print(shortest_path(graph, "A", "F"))
print(shortest_path(graph, "D", "F"))
print(shortest_path({"A": ["B"], "B": ["A"], "C": []}, "A", "C"))
```

**Output:**
```
['A', 'C', 'F']
['D', 'B', 'E', 'F']
None
```

### DFS: Depth-First Search (uses a stack or recursion)

Go as **deep** as possible along one path, then **backtrack**.

```python
graph = {
    "A": ["B", "C"], "B": ["A", "D", "E"], "C": ["A", "F"],
    "D": ["B"], "E": ["B", "F"], "F": ["C", "E"],
}


def dfs(graph, node, visited=None):
    if visited is None:
        visited = []
    visited.append(node)
    for neighbour in graph[node]:
        if neighbour not in visited:
            dfs(graph, neighbour, visited)
    return visited


def dfs_iterative(graph, start):
    visited = []
    stack = [start]
    while stack:
        node = stack.pop()
        if node in visited:
            continue
        visited.append(node)
        for neighbour in reversed(graph[node]):
            if neighbour not in visited:
                stack.append(neighbour)
    return visited


print(dfs(graph, "A"))
print(dfs_iterative(graph, "A"))
```

**Output:**
```
['A', 'B', 'D', 'E', 'F', 'C']
['A', 'B', 'D', 'E', 'F', 'C']
```

**Step by step (recursive):** `A` → first neighbour `B` → `B`'s first unvisited neighbour `D` (dead end, go back) → `E` → `E`'s neighbour `F` → `F`'s neighbour `C` (all neighbours visited, go back all the way up).

### BFS vs DFS

| | BFS | DFS |
|---|-----|-----|
| Data structure | **Queue** | **Stack** / recursion |
| Explores | Level by level (nearest first) | One path as deep as possible |
| Shortest path (unweighted)? | **Yes** | No |
| Memory | Can be large (whole level) | Smaller (current path) |
| Good for | Shortest path, nearest item, level order | Cycle detection, all paths, maze solving, topological order |
| Time | O(V + E) | O(V + E) |

(V = number of vertices, E = number of edges.)

---

## 28.12 Recursion (Revisited)

**Recursion** means a function **calls itself** to solve a smaller version of the same problem. (Day 13 introduced it.) Every recursive function needs:

1. A **base case**: a simple input answered directly, which stops the recursion.
2. A **recursive case**: the function calls itself with a **smaller** input that moves towards the base case.

```python
def factorial(n):
    if n <= 1:                 # base case
        return 1
    return n * factorial(n - 1)    # recursive case


def countdown(n):
    if n == 0:
        print("Liftoff!")
        return
    print(n)
    countdown(n - 1)


print(factorial(5))
countdown(3)
```

**Output:**
```
120
3
2
1
Liftoff!
```

**The call stack:** `factorial(3)` waits for `factorial(2)`, which waits for `factorial(1)`. When the base case returns `1`, the waiting calls finish one by one, **last in, first out**: `1`, `2 * 1`, `3 * 2`. That is why recursion is closely related to the **stack**.

### More recursive examples

```python
def sum_list(items):
    if not items:
        return 0
    return items[0] + sum_list(items[1:])


def power(base, exp):                       # fast exponentiation: O(log n)
    if exp == 0:
        return 1
    half = power(base, exp // 2)
    return half * half if exp % 2 == 0 else half * half * base


def flatten(items):
    result = []
    for item in items:
        if isinstance(item, list):
            result.extend(flatten(item))    # recursion handles any depth
        else:
            result.append(item)
    return result


print(sum_list([1, 2, 3, 4]))
print(power(2, 10), power(3, 5))
print(flatten([1, [2, [3, 4]], 5]))
```

**Output:**
```
10
1024 243
[1, 2, 3, 4, 5]
```

### Tower of Hanoi

Move `n` disks from peg A to peg C using peg B. Move `n-1` disks out of the way, move the biggest disk, then move the `n-1` disks on top of it.

```python
def hanoi(n, source, target, spare, moves):
    if n == 0:
        return
    hanoi(n - 1, source, spare, target, moves)
    moves.append(f"{source}->{target}")
    hanoi(n - 1, spare, target, source, moves)


moves = []
hanoi(3, "A", "C", "B", moves)
print(len(moves), moves)
```

**Output:**
```
7 ['A->C', 'A->B', 'C->B', 'A->C', 'B->A', 'B->C', 'A->C']
```

With `n` disks you need `2ⁿ - 1` moves (7 for 3 disks).

### Recursion limit

Python limits the call depth to stop runaway recursion from using all memory.

```python
import sys


def forever(n):
    return forever(n + 1)           # no base case


print(sys.getrecursionlimit())
try:
    forever(0)
except RecursionError as error:
    print("RecursionError:", error)
```

**Output:**
```
1000
RecursionError: maximum recursion depth exceeded
```

### Recursion vs iteration

| | Recursion | Iteration (loops) |
|---|-----------|-------------------|
| Code | Short and natural for trees, graphs, divide and conquer | Usually longer for those problems |
| Memory | Uses stack space for every call | Uses constant memory |
| Speed | Slower (function-call overhead) | Faster |
| Risk | `RecursionError` for deep inputs | None |
| Use when | The problem is naturally recursive (trees, nested data, backtracking) | A simple repeat will do |

---

## 28.13 Dynamic Programming (Introduction)

**Dynamic programming (DP)** solves a problem by breaking it into **smaller overlapping subproblems**, solving each **only once**, and **remembering** the answers.

It applies when a problem has:

| Property | Meaning |
|----------|---------|
| **Overlapping subproblems** | The same smaller problem appears again and again |
| **Optimal substructure** | The best answer is built from the best answers to smaller problems |

### The problem: naive Fibonacci repeats work

`fib(5)` calls `fib(4)` and `fib(3)`; `fib(4)` calls `fib(3)` again, and so on. The number of calls explodes.

```python
calls = 0


def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)


print(fib(20), calls)
```

**Output:**
```
6765 21891
```

21 891 calls to compute `fib(20)`. For `fib(40)` it would be hundreds of millions. This is O(2ⁿ).

### Way 1: Memoization (top-down: recursion + cache)

Store each result the first time it is computed.

```python
from functools import lru_cache

calls = 0


@lru_cache(maxsize=None)
def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)


print(fib(20), calls)
print(fib(80))
```

**Output:**
```
6765 21
23416728348467685
```

Only **21** real calls (one per value from 0 to 20). Time is now O(n).

### Way 2: Tabulation (bottom-up: fill a table)

Start from the smallest cases and build up with a loop, with no recursion.

```python
def fib_table(n):
    if n < 2:
        return n
    table = [0, 1]
    for i in range(2, n + 1):
        table.append(table[-1] + table[-2])
    return table[n]


print(fib_table(50))
```

**Output:**
```
12586269025
```

| | Memoization | Tabulation |
|---|-------------|------------|
| Direction | Top-down | Bottom-up |
| Uses | Recursion + a cache | A loop + a table |
| Computes | Only the needed subproblems | All subproblems in order |
| Risk | Recursion depth | None |

### Example: Climbing stairs

You can climb 1 or 2 steps at a time. How many different ways reach step `n`? The last move came from step `n-1` or `n-2`, so `ways(n) = ways(n-1) + ways(n-2)` (it is the Fibonacci pattern).

```python
def climb(n):
    if n <= 2:
        return n
    a, b = 1, 2                        # ways(1), ways(2)
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b


print([climb(n) for n in range(1, 11)])
```

**Output:**
```
[1, 2, 3, 5, 8, 13, 21, 34, 55, 89]
```

### Example: Minimum coins (a classic DP)

What is the fewest number of coins that make a given amount? A greedy "take the biggest coin" strategy can fail: for coins `[1, 3, 4]` and amount `6`, greedy takes `4 + 1 + 1` (3 coins), but `3 + 3` needs only 2.

```python
def min_coins(coins, amount):
    INF = float("inf")
    best = [0] + [INF] * amount            # best[a] = fewest coins to make amount a
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a and best[a - coin] + 1 < best[a]:
                best[a] = best[a - coin] + 1
    return best[amount] if best[amount] != INF else -1


print(min_coins([1, 3, 4], 6))
print(min_coins([1, 5, 10, 25], 63))
print(min_coins([2], 3))
```

**Output:**
```
2
6
-1
```

**How to approach a DP problem:**

1. Define what a table entry means (here: `best[a]` = fewest coins for amount `a`).
2. Find the **recurrence**: how an entry depends on smaller ones (`best[a] = 1 + best[a - coin]`).
3. Set the **base case** (`best[0] = 0`).
4. Fill the table in an order that always has the needed smaller answers ready.
5. Read the answer from the table.

---

## 28.14 Coding Interview Problems

For every problem: **understand** it, try a small example, think of a simple (brute force) solution, then **improve** it with a better data structure, **code** it, **test** it, and **state the time and space complexity**.

### 1. Two Sum (hash map)

Return the indices of two numbers that add up to `target`.

```python
def two_sum(nums, target):
    seen = {}                                   # value -> index
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
    return []


print(two_sum([2, 7, 11, 15], 9))
print(two_sum([3, 2, 4], 6))
```

**Output:**
```
[0, 1]
[1, 2]
```

*Time O(n), space O(n).* The brute force (two nested loops) is O(n²).

### 2. Valid parentheses (stack)

Solved in section 28.6 with `is_balanced`. *Time O(n), space O(n).*

### 3. Valid anagram (counting)

```python
from collections import Counter


def is_anagram(a, b):
    return Counter(a.replace(" ", "").lower()) == Counter(b.replace(" ", "").lower())


print(is_anagram("Listen", "Silent"), is_anagram("hello", "world"))
```

**Output:**
```
True False
```

*Time O(n), space O(1) for a fixed alphabet.*

### 4. First non-repeating character

```python
from collections import Counter


def first_unique(text):
    counts = Counter(text)
    for i, ch in enumerate(text):
        if counts[ch] == 1:
            return i, ch
    return None


print(first_unique("swiss"))
print(first_unique("aabb"))
```

**Output:**
```
(1, 'w')
None
```

*Time O(n), space O(1).*

### 5. Maximum subarray (Kadane's algorithm)

Find the largest sum of a contiguous part of a list.

```python
def max_subarray(nums):
    best = current = nums[0]
    for n in nums[1:]:
        current = max(n, current + n)          # extend the run, or start again here
        best = max(best, current)
    return best


print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))
print(max_subarray([-3, -1, -2]))
```

**Output:**
```
6
-1
```

The best part of the first list is `[4, -1, 2, 1]` with sum 6. *Time O(n), space O(1)* (brute force is O(n²)).

### 6. Merge two sorted lists

```python
def merge_sorted(a, b):
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    return result + a[i:] + b[j:]


print(merge_sorted([1, 3, 5, 7], [2, 4, 6]))
```

**Output:**
```
[1, 2, 3, 4, 5, 6, 7]
```

*Time O(n + m), space O(n + m).* This is the "merge" step of merge sort.

### 7. Missing number

The list contains the numbers `1..n` with one missing.

```python
def missing_number(nums, n):
    return n * (n + 1) // 2 - sum(nums)


print(missing_number([1, 2, 4, 5], 5))
```

**Output:**
```
3
```

*Time O(n), space O(1).* The sum of `1..n` is `n(n+1)/2`; subtract what is present.

### 8. Move zeros to the end (keeping order)

```python
def move_zeros(nums):
    non_zero = [x for x in nums if x != 0]
    return non_zero + [0] * (len(nums) - len(non_zero))


print(move_zeros([0, 1, 0, 3, 12]))
```

**Output:**
```
[1, 3, 12, 0, 0]
```

### 9. Find all duplicates

```python
from collections import Counter


def find_duplicates(nums):
    return sorted(n for n, count in Counter(nums).items() if count > 1)


print(find_duplicates([4, 3, 2, 7, 8, 2, 3, 1]))
```

**Output:**
```
[2, 3]
```

### 10. Rotate a list to the right by `k`

```python
def rotate(nums, k):
    k %= len(nums)
    return nums[-k:] + nums[:-k] if k else nums[:]


print(rotate([1, 2, 3, 4, 5, 6, 7], 3))
print(rotate([1, 2, 3], 3))
```

**Output:**
```
[5, 6, 7, 1, 2, 3, 4]
[1, 2, 3]
```

### 11. Reverse the words in a sentence

```python
def reverse_words(sentence):
    return " ".join(reversed(sentence.split()))


print(reverse_words("the sky is blue"))
```

**Output:**
```
blue is sky the
```

### 12. Most frequent items

```python
from collections import Counter

print(Counter("mississippi").most_common(2))
```

**Output:**
```
[('i', 4), ('s', 4)]
```

Other classic problems to practise, using what you learned today: reverse a linked list (section 28.7), maximum depth of a binary tree (`height`, section 28.9), Fibonacci and climbing stairs (28.13), binary search (28.4), and validate a BST (use `inorder` and check that it is sorted).

### Interview approach

| Step | What to do |
|------|------------|
| 1. **Clarify** | Ask about input size, duplicates, negatives, empty input |
| 2. **Example** | Work a small example by hand |
| 3. **Brute force** | State the simple solution and its complexity |
| 4. **Optimise** | Which data structure helps? (hash map for lookup, stack for nesting, queue for levels, sorting, two pointers) |
| 5. **Code** | Write clean code with good names |
| 6. **Test** | Try normal, empty, one-item, and duplicate inputs |
| 7. **Complexity** | Say the time and space complexity aloud |

| Clue in the problem | Try |
|---------------------|-----|
| "Find a pair / count / duplicate" | `dict`, `set`, `Counter` |
| "Matching brackets / nested / undo" | Stack |
| "Shortest path / level by level" | BFS (queue) |
| "All paths / explore everything" | DFS / recursion |
| "Sorted input" | Binary search, two pointers |
| "Best / maximum / minimum with overlapping choices" | Dynamic programming |
| "Top K / smallest first" | `heapq` |

---

## 28.15 Common Mistakes (Day 28)

| Mistake | Problem | Fix |
|---------|---------|-----|
| Binary search on an **unsorted** list | Wrong answers | Sort first, or use linear search |
| `mid = (low + high) / 2` | Float index error | Use `//` |
| `while low < high` instead of `<=` | Misses the last candidate | Check the loop condition on a one-item list |
| Using `list.pop(0)` as a queue | O(n) per removal | `deque.popleft()` |
| Recursion without a base case | `RecursionError` | Always write the base case first |
| Not tracking visited nodes in a graph | Infinite loop in cycles | Keep a `visited` set |
| Mutable default arguments in recursive helpers (`visited=[]`) | State leaks between calls | Use `None` and create the list inside |
| Sorting inside a loop | O(n² log n) | Sort once outside |
| Using a list for membership tests on large data | Slow `in` | Use a `set` |
| Assuming `O(n)` means "fast" | Constants and `n` still matter | Measure when it matters |
| Using a list `[0] * n` for a 2-D grid like `[[0] * n] * m` | All rows are the **same** list | `[[0] * n for _ in range(m)]` |
| Reimplementing `sorted`, `heapq`, `deque` in production code | Slower and buggier | Use the standard library (write your own only to learn) |

## 28.16 Day 28 Interview Questions and Answers

| # | Question | Answer |
|---|----------|--------|
| 1 | What is Big O notation? | A way to describe how running time or memory grows with input size, ignoring constants. |
| 2 | What is the time complexity of binary search and why? | O(log n): each step halves the remaining items. It needs sorted data. |
| 3 | Time complexity of `x in list` vs `x in set`? | O(n) for a list; O(1) on average for a set. |
| 4 | Difference between a stack and a queue? | Stack: last in, first out. Queue: first in, first out. |
| 5 | How do you implement a queue efficiently in Python? | `collections.deque` with `append` and `popleft`. |
| 6 | What is a hash table and how does it handle collisions? | It maps keys to buckets using a hash function; collisions are handled by chaining (a list per bucket) or open addressing. |
| 7 | Why can't a list be a dictionary key? | It is mutable, so it is not hashable. |
| 8 | Array (list) vs linked list? | List: O(1) index access, O(n) insert at the start. Linked list: O(1) insert at the start, O(n) access. |
| 9 | What does a BST inorder traversal give? | The values in sorted order. |
| 10 | BFS vs DFS? | BFS uses a queue and goes level by level (finds shortest paths); DFS uses a stack or recursion and goes deep first. |
| 11 | What are the two requirements of a recursive function? | A base case and a recursive case that moves towards it. |
| 12 | What is dynamic programming? | Solving a problem by storing answers to overlapping subproblems (memoization or tabulation). |
| 13 | What is the complexity of Python's `sorted`? | O(n log n) (Timsort); it is stable. |
| 14 | What is the difference between memoization and tabulation? | Memoization is top-down recursion with a cache; tabulation is a bottom-up loop filling a table. |
| 15 | What is the time-space trade-off? | Using more memory (a set, a cache) to make the program faster. |
| 16 | Which sorting algorithm is best? | For real work, Python's built-in `sorted`; merge sort and quick sort are the classic O(n log n) algorithms. |

## 28.17 Day 28 Practice Questions

1. What is the Big O of: (a) `items[5]`, (b) a loop over `n` items, (c) two nested loops over `n` items, (d) binary search?
2. Why does binary search require a sorted list?
3. Which data structure would you use to check balanced brackets, and why?
4. What is printed by `deque([1, 2, 3]).popleft()`?
5. Why is `fib(40)` with plain recursion very slow, and how can you fix it in one line?
6. What is the difference between a tree and a graph?
7. For the graph in 28.10, what does BFS from `A` visit first after `A`?
8. Name two ways to avoid an infinite loop when traversing a graph that has cycles.

### Answers (Day 28 Practice Questions)

1. (a) O(1), (b) O(n), (c) O(n²), (d) O(log n).
2. It decides which half to discard by comparing with the middle item; that is only valid if the items are in order.
3. A stack: the most recent opening bracket must be closed first (last in, first out).
4. `1`.
5. It recomputes the same values exponentially many times (about 2ⁿ calls). Add `@functools.lru_cache(maxsize=None)` above the function to memoize it.
6. A tree is a connected graph with no cycles and a root with parent-child direction; a graph may contain cycles, and any vertex can connect to any other.
7. Its neighbours `B` and `C`, in that order.
8. Keep a **visited** set (or list) and skip visited nodes; or track the parent and never go back to it (for undirected graphs, together with a visited set for longer cycles).

## 28.18 Day 28 Coding Exercises

### Exercise 1: Sum of digits (recursion)

```python
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)


print(digit_sum(2468))
print(digit_sum(7))
```

**Output:**
```
20
7
```

### Exercise 2: Reverse a string with a stack

```python
def reverse_with_stack(text):
    stack = list(text)                     # push every character
    result = []
    while stack:
        result.append(stack.pop())         # pop gives them back in reverse
    return "".join(result)


print(reverse_with_stack("python"))
```

**Output:**
```
nohtyp
```

### Exercise 3: Round-robin scheduling with a queue

Each process needs some units of time. The CPU gives every process at most `quantum` units per turn and sends unfinished ones to the back of the queue. Print the order in which processes finish.

```python
from collections import deque


def round_robin(processes, quantum):
    queue = deque(processes)               # (name, time still needed)
    finished = []
    while queue:
        name, remaining = queue.popleft()
        remaining -= quantum
        if remaining > 0:
            queue.append((name, remaining))
        else:
            finished.append(name)
    return finished


print(round_robin([("A", 3), ("B", 1), ("C", 2)], 2))
```

**Output:**
```
['B', 'C', 'A']
```

### Exercise 4: Distance from a start node (BFS)

```python
from collections import deque

graph = {
    "A": ["B", "C"], "B": ["A", "D", "E"], "C": ["A", "F"],
    "D": ["B"], "E": ["B", "F"], "F": ["C", "E"],
}


def distances(graph, start):
    dist = {start: 0}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for neighbour in graph[node]:
            if neighbour not in dist:
                dist[neighbour] = dist[node] + 1
                queue.append(neighbour)
    return dist


print(distances(graph, "A"))
```

**Output:**
```
{'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 2, 'F': 2}
```

### Exercise 5: Unique paths in a grid (dynamic programming)

A robot starts at the top-left of a `rows × cols` grid and can move only **right** or **down**. How many different paths lead to the bottom-right corner?

```python
def unique_paths(rows, cols):
    table = [[1] * cols for _ in range(rows)]        # first row and column: only one way
    for r in range(1, rows):
        for c in range(1, cols):
            table[r][c] = table[r - 1][c] + table[r][c - 1]
    return table[-1][-1]


print(unique_paths(3, 3), unique_paths(3, 7))
```

**Output:**
```
6 28
```

A cell can be reached from the cell above or the cell to its left, so its count is the sum of those two.

### Exercise 6 (Bonus): Search insert position

Return the index where `target` is found, or where it would be inserted to keep the list sorted, in O(log n).

```python
def search_insert(nums, target):
    low, high = 0, len(nums)
    while low < high:
        mid = (low + high) // 2
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid
    return low


nums = [1, 3, 5, 6]
print(search_insert(nums, 5), search_insert(nums, 2), search_insert(nums, 7), search_insert(nums, 0))
```

**Output:**
```
2 1 4 0
```

## 28.19 Week 4 Test (Days 22–28)

Answer without looking at your notes. Answers are below.

1. What is the difference between an iterable and an iterator?
2. Write a generator `squares(n)` that yields `1, 4, 9, ...` up to `n` squares.
3. What does `@decorator` above `def f` mean?
4. Write the SQL to insert a student safely from Python (with a placeholder).
5. Which HTTP method creates a resource, and which status code usually reports success?
6. What are two benefits of a virtual environment and of a `requirements.txt` file?
7. How do you read a traceback?
8. What is the time complexity of binary search, and what must be true of the data?
9. Which Git commands save and upload your work?
10. Which data structure would you use for a "first come, first served" line?

### Week 4 Test Answers

1. An iterable can be looped over and creates an iterator with `iter()`. An iterator produces items one by one with `next()` and is used up after one pass.
2. ```python
   def squares(n):
       for i in range(1, n + 1):
           yield i * i
   ```
3. It is the same as `f = decorator(f)`: the function is replaced by the wrapped version the decorator returns.
4. `cursor.execute("INSERT INTO students (name, marks) VALUES (?, ?)", (name, marks))`, followed by `conn.commit()`.
5. `POST`; `201 Created` (or `200 OK`).
6. Isolation from other projects (no version conflicts) and a clean, reproducible setup; `requirements.txt` lets anyone recreate the same package versions with `pip install -r requirements.txt`.
7. From the bottom: the error type and message, then the last frame in your own code, then upwards through the call chain.
8. O(log n); the data must be sorted.
9. `git add`, `git commit -m "..."`, then `git push`.
10. A queue (`collections.deque`).

## 28.20 Day 28 Revision Summary

- **Big O** describes growth: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). Time vs space trade-offs: sets and caches use memory to save time.
- **Search:** linear O(n) on any data; binary O(log n) on sorted data (`bisect` in the standard library).
- **Sort:** bubble, selection, insertion are O(n²); merge and quick are O(n log n); Python's `sorted` is Timsort, O(n log n) and stable.
- **Stack** (LIFO, `list`), **queue** (FIFO, `deque`), **priority queue** (`heapq`), **linked list** (nodes with `next`).
- **Hash table** = `dict` / `set`: O(1) average lookup; keys must be hashable.
- **Tree:** nodes with children; BST keeps left < node < right; inorder gives sorted order.
- **Graph:** vertices and edges, stored as an adjacency list; **BFS** (queue, shortest path) and **DFS** (stack/recursion).
- **Recursion:** base case + smaller recursive case. **Dynamic programming:** store answers to overlapping subproblems (memoization or tabulation).
- Interview method: clarify, example, brute force, optimise, code, test, state complexity.

## 28.21 Day 28 Daily Quiz

1. Binary search needs the data to be ______ . (sorted)
2. Which structure is LIFO? (stack)
3. Which class in `collections` gives an O(1) queue? (`deque`)
4. BFS uses a ______ and DFS uses a ______ . (queue; stack / recursion)
5. What do you call storing results of recursive calls to avoid repeating work? (memoization)

## 28.22 Day 28 Checkpoint Test

1. Explain, with an example, why a `set` makes a duplicate check faster than two nested loops.
2. Draw the BST made by inserting `8, 3, 10, 1, 6` and write its inorder traversal.
3. Write a function that returns the number of ways to climb `n` stairs taking 1 or 2 steps at a time, and give its time complexity.

## 28.23 Expected Learning Outcome

You can analyse code with Big O, choose the right data structure (list, set, dict, stack, queue, heap, linked list, tree, graph), implement searching and sorting algorithms, traverse trees and graphs with BFS and DFS, use recursion and dynamic programming, and solve typical coding interview problems.

---

# END OF PART 4 (DAYS 22–28)

## Coverage Check for Part 4

| Day | Syllabus items | Covered in |
|-----|----------------|------------|
| 22 | Iterable vs iterator, `iter()`, `next()`, custom iterators, generator functions, `yield`, generator expressions, lazy evaluation, memory efficiency, practical examples | §22.2–22.9 |
| 23 | What decorators are, nested functions, closures, function wrapping, `@` syntax, decorators with arguments, `functools.wraps`, logging decorator, timer decorator, practical examples | §23.2–23.12 |
| 24 | What a database is, terminology, tables/rows/columns, primary and foreign keys, SQL basics, CRUD (CREATE, INSERT, SELECT, UPDATE, DELETE), SQLite, `sqlite3`, connection, cursor, transactions, parameterized queries, Python and SQLite integration | §24.2–24.12 |
| 25 | What an API is, client and server, REST, HTTP, GET/POST/PUT/PATCH/DELETE, status codes, headers, query parameters, request body, JSON responses, `requests`, authentication basics, API keys, handling errors, public API examples | §25.2–25.13 |
| 26 | Debugging, traceback, breakpoints, debugging in VS Code, logging, assertions, unit testing, `unittest`, pytest introduction, test cases, testing functions, debugging practical programs | §26.2–26.12 |
| 27 | Virtual environments (why, `venv`, activate/deactivate), pip, `requirements.txt`, dependency management, Git, GitHub, `init`, `add`, `commit`, `status`, `push`, `pull`, branches, README files, uploading a project to GitHub | §27.2–27.13 |
| 28 | Data structures, Big O, time and space complexity, linear and binary search, sorting algorithms, stack, queue, linked list, hashing, trees, graphs, BFS, DFS, recursion, dynamic programming, coding interview problems | §28.2–28.14 |

Every syllabus item for Days 22–28 is covered. Each day has objectives, notes, examples with outputs, practice questions with answers (at least 5), coding exercises with solutions (at least 3), common mistakes, interview Q&A, a revision summary, a daily quiz, a checkpoint test, and the expected learning outcome.

**Next: Part 5 (Days 29–30 and the final reference chapters): the Final Python Project, the Final Assessment, the cheat sheet, the built-in function and method references, common errors, interview questions, 50 beginner and 30 intermediate coding problems with solutions, project ideas, next steps (FastAPI, Django, NumPy, Pandas, Scikit-learn, PyTorch, Generative AI), the full glossary, and the syllabus coverage verification.** Reply "continue" to receive it.
