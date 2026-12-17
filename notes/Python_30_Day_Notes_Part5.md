# Python Programming: 30-Day Study Notes (Part 5: Days 29–30 and Final Reference Chapters)

> **Continuity note:** Parts 1 to 4 covered Days 1 to 28. This is the **last part**. It contains the final project (Day 29), the final assessment (Day 30), and the reference chapters. All code is Python 3.10+.

## Part 5 Contents

- **Day 29:** Final Python Project (Expense Tracker with SQLite and CSV export, plus blueprints for three more projects)
- **Day 30:** Final Assessment
- **Chapter A:** Complete Python Cheat Sheet
- **Chapter B:** Important Built-in Functions Reference
- **Chapter C:** String, List, Dictionary and Set Methods Reference
- **Chapter D:** Common Python Errors and Solutions
- **Chapter E:** Python Interview Questions and Answers
- **Chapter F:** 50 Beginner Coding Problems with Solutions
- **Chapter G:** 30 Intermediate Coding Problems with Solutions
- **Chapter H:** Complete Project Ideas for a Beginner Python Developer
- **Chapter I:** Recommended Next Steps (FastAPI, Django, NumPy, Pandas, Scikit-learn, PyTorch, Generative AI)
- **Chapter J:** Complete Glossary
- **Chapter K:** Syllabus Coverage Verification (Days 1–30)

---

# WEEK 5: THE FINAL PROJECT AND ASSESSMENT

---

# DAY 29: FINAL PYTHON PROJECT

## 29.1 Learning Objectives

1. Plan a project: requirements, design, data, modules, tests.
2. Organise a project into **modules** with a clear **folder structure**.
3. Build a complete **Expense Tracker** with **SQLite** storage and **CSV export**.
4. Validate input, handle errors, and test the code with **pytest**.
5. Run, document and publish a project (README, `requirements.txt`, Git).
6. Understand the design of three other projects: Employee Management System, Weather Application, and Personal File Automation Tool.

---

## 29.2 How to Build a Project from Scratch

A project is not "one big program". It is a series of **small, working steps**.

| Step | What you do | For the Expense Tracker |
|------|-------------|-------------------------|
| 1. **Requirements** | Write what the program must do, and what it must **not** do | Add, view, update, delete, summarise, export |
| 2. **Design the data** | What do you store? In which form? | One `expenses` table in SQLite |
| 3. **Design the structure** | Which modules (files) and which responsibility for each? | `validators`, `database`, `exporter`, `main` |
| 4. **Build the smallest working version** | Start with one feature, end to end | Add an expense and list it |
| 5. **Add features one by one** | After each, run and test | Update, delete, filters, summary, export |
| 6. **Handle bad input and errors** | Users type wrong things | Validators; friendly messages |
| 7. **Test** | Automatic tests for logic; manual tests for the menu | `pytest` |
| 8. **Document** | README: what, how to install, how to run | `README.md` |
| 9. **Publish** | Git and GitHub (Day 27) | Push to a public repository |

> **Golden rule:** always keep the program **runnable**. Make one small change, run it, then continue.

### Separation of concerns

Good programs split into **layers**, each with one job. The menu never writes SQL; the database class never prints or asks questions.

```
 User  <-->  main.py (menu, input, output)
                |  uses
                +--> validators.py   (checks text typed by the user)
                +--> database.py     (all SQL, all data access)
                +--> exporter.py     (writes CSV files)
```

Benefit: each layer can be **tested alone**, and replaced (for example, a web page instead of a menu) without touching the others.

---

## 29.3 Project Choices

| # | Project | Main skills | Difficulty |
|---|---------|-------------|------------|
| 1 | **Expense Tracker** (SQLite + CSV export) | SQL, CRUD, validation, `csv`, modules, tests | Medium |
| 2 | **Employee Management System** (OOP + SQLite) | Classes, inheritance, polymorphism, abstract classes, SQL | Medium |
| 3 | **Weather Application** (public API) | `requests`, JSON, API errors, parsing, mocking | Medium |
| 4 | **Personal File Automation Tool** (`os`, `pathlib`) | File system, `pathlib`, `shutil`, safe automation | Easy to medium |

The rest of this chapter builds **Project 1 completely**, with every file, the tests, and real runs. Projects 2 to 4 are then shown as **blueprints** with a working, tested core, so that you can complete any of them yourself.

---

## 29.4 Project 1: Expense Tracker (Complete)

### Problem statement

A student wants to record daily spending, see where the money goes, and export the data to a spreadsheet.

### Requirements

**Functional requirements** (what the program does):

| # | Requirement |
|---|-------------|
| F1 | **Add** an expense: date, category, amount, optional note |
| F2 | **View** expenses in a table, sorted by date, optionally filtered by **month** and/or **category** |
| F3 | **Update** an expense (press Enter to keep a value) |
| F4 | **Delete** an expense after confirmation |
| F5 | **Summary report:** total per category with count and share (%), plus the total per month |
| F6 | **Export** the (filtered) expenses to a **CSV** file |
| F7 | Data is **saved** in an **SQLite** database and is still there next time |

**Non-functional requirements** (how well it does it):

| # | Requirement |
|---|-------------|
| N1 | Never crash on bad input: show a clear message and ask again |
| N2 | Dates are `YYYY-MM-DD`; amounts are positive numbers with 2 decimals |
| N3 | Safe against SQL injection (parameterized queries only) |
| N4 | The logic is covered by automatic tests |

### Database design

One table is enough for this project:

| Column | Type | Rules |
|--------|------|-------|
| `id` | INTEGER | **Primary key**, automatic |
| `date` | TEXT | `NOT NULL`, stored as `YYYY-MM-DD` (text in this format sorts correctly) |
| `category` | TEXT | `NOT NULL`, stored in Title Case (`Food`) |
| `amount` | REAL | `NOT NULL`, `CHECK (amount > 0)` |
| `note` | TEXT | `NOT NULL DEFAULT ''` |

> **Design note:** Dates are stored as text `YYYY-MM-DD` because SQLite has no separate date type, and this format sorts in the right order and lets us select a month with `substr(date, 1, 7)`. A larger project would put categories in their own table linked by a **foreign key** (Day 24).

### Folder structure

```text
expense_tracker/
├── main.py              # menu and user interaction
├── database.py          # ExpenseDB class: all SQL
├── validators.py        # parse and validate user input
├── exporter.py          # CSV export
├── conftest.py          # (empty) lets pytest find the modules
├── tests/
│   ├── __init__.py      # (empty)
│   ├── test_validators.py
│   ├── test_database.py
│   └── test_exporter.py
├── requirements.txt     # pytest
├── README.md
├── .gitignore
└── (expenses.db and expenses.csv are created when you run the program)
```

### Concepts used

| Concept | Day | Where |
|---------|-----|-------|
| Functions, loops, dictionaries | 5–12 | everywhere |
| Exceptions (`try/except`, `raise ... from None`) | 16 | `validators.py`, `ask()` |
| File handling and the `csv` module | 17–18 | `exporter.py` |
| Modules and imports | 19 | the four modules |
| Classes | 20 | `ExpenseDB` |
| `sqlite3`, parameterized queries, transactions | 24 | `database.py` |
| `datetime` | 19 | `validators.py`, `main.py` |
| Testing with pytest | 26 | `tests/` |
| Git and a README | 27 | publishing |

### Source code

Create the folder, then create each file below.

#### `validators.py`: turn typed text into clean values

Each function returns a clean value or raises `ValueError` with a **friendly message**. `raise ... from None` hides the confusing technical message of the original error.

```python
from datetime import datetime


def parse_date(text):
    """Return the date as 'YYYY-MM-DD' or raise ValueError."""
    try:
        return datetime.strptime(text.strip(), "%Y-%m-%d").strftime("%Y-%m-%d")
    except ValueError:
        raise ValueError("Date must look like 2026-12-31.") from None


def parse_month(text):
    """Return the month as 'YYYY-MM' or raise ValueError."""
    try:
        return datetime.strptime(text.strip(), "%Y-%m").strftime("%Y-%m")
    except ValueError:
        raise ValueError("Month must look like 2026-12.") from None


def parse_amount(text):
    """Return a positive amount rounded to 2 decimals or raise ValueError."""
    try:
        amount = round(float(text.strip()), 2)
    except ValueError:
        raise ValueError("Amount must be a number, for example 250 or 99.50.") from None
    if amount <= 0:
        raise ValueError("Amount must be greater than zero.")
    return amount


def clean_category(text):
    """Return the category in Title Case or raise ValueError if it is empty."""
    category = text.strip().title()
    if not category:
        raise ValueError("Category cannot be empty.")
    return category


def parse_id(text):
    """Return a positive integer id or raise ValueError."""
    text = text.strip()
    if not text.isdigit() or int(text) == 0:
        raise ValueError("Id must be a positive whole number.")
    return int(text)
```

#### `database.py`: all the SQL

The rest of the program never writes SQL. Notice: every value goes through `?` placeholders; in `update()` the **column names** come from a fixed list (`EDITABLE_FIELDS`), never from user text, because column names cannot be placeholders.

```python
import sqlite3

EDITABLE_FIELDS = ("date", "category", "amount", "note")


class ExpenseDB:
    """All SQL lives in this class. The rest of the program never writes SQL."""

    def __init__(self, path="expenses.db"):
        self.conn = sqlite3.connect(path)
        self.conn.row_factory = sqlite3.Row
        self.conn.execute("""
            CREATE TABLE IF NOT EXISTS expenses (
                id       INTEGER PRIMARY KEY AUTOINCREMENT,
                date     TEXT NOT NULL,
                category TEXT NOT NULL,
                amount   REAL NOT NULL CHECK (amount > 0),
                note     TEXT NOT NULL DEFAULT ''
            )
        """)
        self.conn.commit()

    def add(self, date, category, amount, note=""):
        with self.conn:
            cur = self.conn.execute(
                "INSERT INTO expenses (date, category, amount, note) VALUES (?, ?, ?, ?)",
                (date, category, amount, note),
            )
        return cur.lastrowid

    def get(self, expense_id):
        row = self.conn.execute(
            "SELECT * FROM expenses WHERE id = ?", (expense_id,)).fetchone()
        return dict(row) if row else None

    def list(self, month=None, category=None):
        sql = "SELECT * FROM expenses WHERE 1 = 1"
        params = []
        if month:
            sql += " AND substr(date, 1, 7) = ?"
            params.append(month)
        if category:
            sql += " AND category = ?"
            params.append(category)
        sql += " ORDER BY date, id"
        return [dict(row) for row in self.conn.execute(sql, params)]

    def update(self, expense_id, **fields):
        unknown = set(fields) - set(EDITABLE_FIELDS)
        if unknown:
            raise ValueError(f"Cannot update: {', '.join(sorted(unknown))}")
        if not fields:
            return False
        # Column names come from the fixed list above; the values use placeholders.
        assignments = ", ".join(f"{name} = ?" for name in fields)
        with self.conn:
            cur = self.conn.execute(
                f"UPDATE expenses SET {assignments} WHERE id = ?",
                (*fields.values(), expense_id),
            )
        return cur.rowcount == 1

    def delete(self, expense_id):
        with self.conn:
            cur = self.conn.execute("DELETE FROM expenses WHERE id = ?", (expense_id,))
        return cur.rowcount == 1

    def total(self, month=None):
        sql = "SELECT COALESCE(SUM(amount), 0) FROM expenses"
        params = []
        if month:
            sql += " WHERE substr(date, 1, 7) = ?"
            params.append(month)
        return round(self.conn.execute(sql, params).fetchone()[0], 2)

    def summary_by_category(self, month=None):
        sql = "SELECT category, SUM(amount) AS total, COUNT(*) AS count FROM expenses"
        params = []
        if month:
            sql += " WHERE substr(date, 1, 7) = ?"
            params.append(month)
        sql += " GROUP BY category ORDER BY total DESC, category"
        return [(r["category"], round(r["total"], 2), r["count"])
                for r in self.conn.execute(sql, params)]

    def monthly_totals(self):
        rows = self.conn.execute(
            "SELECT substr(date, 1, 7) AS month, SUM(amount) AS total "
            "FROM expenses GROUP BY month ORDER BY month")
        return [(r["month"], round(r["total"], 2)) for r in rows]

    def close(self):
        self.conn.close()
```

#### `exporter.py`: write CSV

`newline=""` is required by the `csv` module on Windows, so that blank lines do not appear. `DictWriter` writes dictionaries as rows and handles commas and quotes inside values.

```python
import csv

FIELDS = ["id", "date", "category", "amount", "note"]


def export_csv(expenses, path):
    """Write a list of expense dictionaries to a CSV file. Returns the number of rows."""
    with open(path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(expenses)
    return len(expenses)
```

#### `main.py`: the menu

`ask()` is the key helper: it repeats the question until the parser accepts the answer, so every flow is short and safe. The `actions` dictionary replaces a long `if/elif` chain: it maps the menu choice to the function.

```python
from datetime import date

from database import ExpenseDB
from exporter import export_csv
from validators import (clean_category, parse_amount, parse_date, parse_id,
                        parse_month)


def ask(prompt, parser, default=None):
    """Keep asking until the parser accepts the text.
    If a default is given, pressing Enter returns it."""
    while True:
        text = input(prompt)
        if default is not None and text.strip() == "":
            return default
        try:
            return parser(text)
        except ValueError as error:
            print(f"  {error}")


def print_menu():
    print("\n=== Expense Tracker ===")
    print("1. Add expense")
    print("2. View expenses")
    print("3. Update expense")
    print("4. Delete expense")
    print("5. Summary report")
    print("6. Export to CSV")
    print("7. Exit")


def print_expenses(rows):
    if not rows:
        print("No expenses found.")
        return
    print(f"{'ID':<4}{'Date':<12}{'Category':<14}{'Amount':>10}  Note")
    print("-" * 52)
    for r in rows:
        print(f"{r['id']:<4}{r['date']:<12}{r['category']:<14}{r['amount']:>10.2f}  {r['note']}")
    print("-" * 52)
    print(f"{len(rows)} expense(s), total {sum(r['amount'] for r in rows):.2f}")


def add_flow(db):
    when = ask("Date (YYYY-MM-DD, Enter for today): ", parse_date, default=date.today().isoformat())
    category = ask("Category: ", clean_category)
    amount = ask("Amount: ", parse_amount)
    note = input("Note (optional): ").strip()
    expense_id = db.add(when, category, amount, note)
    print(f"Saved expense #{expense_id}.")


def view_flow(db):
    month = ask("Month filter (YYYY-MM, Enter for all): ", parse_month, default="")
    category = input("Category filter (Enter for all): ").strip().title()
    print_expenses(db.list(month=month or None, category=category or None))


def update_flow(db):
    expense_id = ask("Expense id to update: ", parse_id)
    current = db.get(expense_id)
    if current is None:
        print("Expense not found.")
        return
    print("Press Enter to keep the current value.")
    changes = {}
    new_date = ask(f"Date [{current['date']}]: ", parse_date, default="")
    if new_date:
        changes["date"] = new_date
    new_category = input(f"Category [{current['category']}]: ").strip().title()
    if new_category:
        changes["category"] = new_category
    new_amount = ask(f"Amount [{current['amount']:.2f}]: ", parse_amount, default="")
    if new_amount != "":
        changes["amount"] = new_amount
    new_note = input(f"Note [{current['note']}]: ").strip()
    if new_note:
        changes["note"] = new_note
    if not changes:
        print("Nothing changed.")
    elif db.update(expense_id, **changes):
        print(f"Expense #{expense_id} updated.")


def delete_flow(db):
    expense_id = ask("Expense id to delete: ", parse_id)
    current = db.get(expense_id)
    if current is None:
        print("Expense not found.")
        return
    answer = input(f"Delete '{current['note'] or current['category']}' "
                   f"({current['amount']:.2f})? (y/n): ").strip().lower()
    if answer == "y":
        db.delete(expense_id)
        print("Deleted.")
    else:
        print("Deletion cancelled.")


def summary_flow(db):
    month = ask("Month for the report (YYYY-MM, Enter for all): ", parse_month, default="")
    rows = db.summary_by_category(month or None)
    if not rows:
        print("No expenses found.")
        return
    grand = db.total(month or None)
    print(f"{'Category':<14}{'Total':>10}{'Count':>7}{'Share':>8}")
    print("-" * 39)
    for category, total, count in rows:
        print(f"{category:<14}{total:>10.2f}{count:>7}{total / grand * 100:>7.1f}%")
    print("-" * 39)
    print(f"{'All':<14}{grand:>10.2f}")
    if not month:
        print("\nMonth totals:")
        for m, total in db.monthly_totals():
            print(f"  {m}: {total:.2f}")


def export_flow(db):
    path = input("File name (Enter for expenses.csv): ").strip() or "expenses.csv"
    month = ask("Month to export (YYYY-MM, Enter for all): ", parse_month, default="")
    count = export_csv(db.list(month=month or None), path)
    print(f"Exported {count} expense(s) to {path}.")


def main(db_path="expenses.db"):
    db = ExpenseDB(db_path)
    actions = {"1": add_flow, "2": view_flow, "3": update_flow,
               "4": delete_flow, "5": summary_flow, "6": export_flow}
    try:
        while True:
            print_menu()
            choice = input("Choose an option: ").strip()
            if choice == "7":
                print("Goodbye!")
                break
            action = actions.get(choice)
            if action is None:
                print("Invalid option. Choose 1 to 7.")
            else:
                action(db)
    finally:
        db.close()


if __name__ == "__main__":
    main()
```

### Step-by-step explanation

| Part | What it does |
|------|--------------|
| `ask(prompt, parser, default)` | Loops until `parser(text)` succeeds. A `ValueError` message is printed and the question repeats. If `default` is given, an empty answer returns it (used for "Enter to skip"). |
| `add_flow` | Reads date (default today), category, amount, note, then calls `db.add(...)`. |
| `view_flow` | Reads optional filters; `month or None` turns the empty string into "no filter". |
| `print_expenses` | Prints a formatted table with f-string alignment (`:<12`, `:>10.2f`) and a total line. |
| `update_flow` | Shows current values in brackets. Empty answers are **not** added to `changes`, so unchanged fields are not touched. |
| `delete_flow` | Looks the expense up first, then asks for confirmation. |
| `summary_flow` | Calls `summary_by_category()` (SQL `GROUP BY`) and computes each share in Python. |
| `export_flow` | Gets the filtered list and passes it to `export_csv`. |
| `ExpenseDB.list()` | Builds the SQL step by step: the **fixed** text `AND substr(date, 1, 7) = ?` is added only when a filter exists; values go into a `params` list. |
| `ExpenseDB.update()` | Builds `SET date = ?, amount = ?` from the keyword arguments, after checking them against `EDITABLE_FIELDS`. |
| `main()` | Opens the database, loops on the menu, and **always closes** the database in `finally`. |

### Tests

Tests are written for the three modules that contain logic. They use `:memory:` databases and pytest's temporary folder, so they never touch your real data.

#### `tests/test_validators.py`

```python
import pytest

from validators import (clean_category, parse_amount, parse_date, parse_id,
                        parse_month)


def test_parse_date_valid():
    assert parse_date(" 2026-12-05 ") == "2026-12-05"


@pytest.mark.parametrize("text", ["05/12/2026", "2026-13-01", "2026-12-32", "abc", ""])
def test_parse_date_invalid(text):
    with pytest.raises(ValueError):
        parse_date(text)


def test_parse_month():
    assert parse_month("2026-3") == "2026-03"
    with pytest.raises(ValueError):
        parse_month("March")


@pytest.mark.parametrize("text, expected", [("250", 250.0), ("99.5", 99.5), ("10.456", 10.46)])
def test_parse_amount_valid(text, expected):
    assert parse_amount(text) == expected


@pytest.mark.parametrize("text", ["abc", "0", "-5", ""])
def test_parse_amount_invalid(text):
    with pytest.raises(ValueError):
        parse_amount(text)


def test_clean_category():
    assert clean_category("  food  ") == "Food"
    with pytest.raises(ValueError):
        clean_category("   ")


def test_parse_id():
    assert parse_id("7") == 7
    for bad in ("0", "-1", "x", ""):
        with pytest.raises(ValueError):
            parse_id(bad)
```

#### `tests/test_database.py`

```python
import sqlite3

import pytest

from database import ExpenseDB


@pytest.fixture
def db():
    database = ExpenseDB(":memory:")          # a fresh, empty database for every test
    database.add("2026-12-01", "Food", 250.50, "Groceries")
    database.add("2026-12-02", "Transport", 120, "Metro card")
    database.add("2026-11-28", "Shopping", 1999.99, "Headphones")
    database.add("2026-12-05", "Food", 180, "Dinner")
    yield database
    database.close()


def test_add_and_get(db):
    expense_id = db.add("2026-12-10", "Books", 300, "Python book")
    assert db.get(expense_id) == {"id": expense_id, "date": "2026-12-10",
                                  "category": "Books", "amount": 300.0, "note": "Python book"}


def test_get_missing_returns_none(db):
    assert db.get(999) is None


def test_list_is_sorted_by_date(db):
    dates = [e["date"] for e in db.list()]
    assert dates == sorted(dates)


def test_list_filters(db):
    assert len(db.list(month="2026-12")) == 3
    assert len(db.list(category="Food")) == 2
    assert len(db.list(month="2026-12", category="Food")) == 2
    assert db.list(month="2020-01") == []


def test_update(db):
    assert db.update(1, amount=300, note="Big shop") is True
    assert db.get(1)["amount"] == 300.0
    assert db.get(1)["note"] == "Big shop"


def test_update_missing_or_empty(db):
    assert db.update(999, amount=5) is False
    assert db.update(1) is False


def test_update_rejects_unknown_field(db):
    with pytest.raises(ValueError):
        db.update(1, id=50)


def test_delete(db):
    assert db.delete(1) is True
    assert db.delete(1) is False
    assert db.get(1) is None


def test_totals(db):
    assert db.total() == 2550.49
    assert db.total(month="2026-12") == 550.5
    assert db.total(month="2020-01") == 0


def test_summary_by_category(db):
    assert db.summary_by_category() == [
        ("Shopping", 1999.99, 1), ("Food", 430.5, 2), ("Transport", 120.0, 1)]


def test_monthly_totals(db):
    assert db.monthly_totals() == [("2026-11", 1999.99), ("2026-12", 550.5)]


def test_database_rejects_non_positive_amount(db):
    with pytest.raises(sqlite3.IntegrityError):
        db.add("2026-12-10", "Food", -5)


def test_sql_injection_is_harmless(db):
    db.add("2026-12-10", "x'); DROP TABLE expenses; --", 10)
    assert len(db.list()) == 5
```

#### `tests/test_exporter.py`

```python
import csv

from exporter import export_csv


def test_export_csv(tmp_path):
    rows = [
        {"id": 1, "date": "2026-12-01", "category": "Food", "amount": 250.5, "note": "Rice, dal"},
        {"id": 2, "date": "2026-12-02", "category": "Travel", "amount": 120.0, "note": ""},
    ]
    path = tmp_path / "out.csv"
    assert export_csv(rows, path) == 2

    with open(path, newline="", encoding="utf-8") as f:
        result = list(csv.DictReader(f))
    assert result[0]["note"] == "Rice, dal"          # commas inside a value are handled
    assert [r["category"] for r in result] == ["Food", "Travel"]
```

Run all tests from the project folder:

```bash
pytest -q
```

**Output of `pytest -q` (the time will differ):**
```
..............................                                           [100%]
30 passed in 0.07s
```

All 30 tests pass. The fixture `db` in `test_database.py` creates a fresh database with four expenses before **each** test, so tests cannot affect one another. One test even tries an **SQL injection** string and shows that it is stored as plain text.

### Running the program

```bash
cd expense_tracker
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install pytest                 # only needed for the tests
python main.py
```

### Sample run 1: adding, viewing, updating, summarising, exporting

The menu lines are removed from the transcript to save space (each `Choose an option:` line starts a new menu). Lines after a prompt are what the user typed. A line that is empty after the prompt means the user just pressed Enter.

```text
Choose an option: 1
Date (YYYY-MM-DD, Enter for today): 2026-12-01
Category: food
Amount: 250.50
Note (optional): Groceries
Saved expense #1.
Choose an option: 1
Date (YYYY-MM-DD, Enter for today): 01/12/2026
  Date must look like 2026-12-31.
Date (YYYY-MM-DD, Enter for today): 2026-12-02
Category: transport
Amount: abc
  Amount must be a number, for example 250 or 99.50.
Amount: -5
  Amount must be greater than zero.
Amount: 120
Note (optional): Metro card
Saved expense #2.
Choose an option: 1
Date (YYYY-MM-DD, Enter for today): 2026-12-05
Category: food
Amount: 180
Note (optional): Dinner
Saved expense #3.
Choose an option: 1
Date (YYYY-MM-DD, Enter for today): 2026-11-28
Category: shopping
Amount: 1999.99
Note (optional): Headphones
Saved expense #4.
Choose an option: 2
Month filter (YYYY-MM, Enter for all):
Category filter (Enter for all):
ID  Date        Category          Amount  Note
----------------------------------------------------
4   2026-11-28  Shopping         1999.99  Headphones
1   2026-12-01  Food              250.50  Groceries
2   2026-12-02  Transport         120.00  Metro card
3   2026-12-05  Food              180.00  Dinner
----------------------------------------------------
4 expense(s), total 2550.49
Choose an option: 2
Month filter (YYYY-MM, Enter for all): 2026-12
Category filter (Enter for all): food
ID  Date        Category          Amount  Note
----------------------------------------------------
1   2026-12-01  Food              250.50  Groceries
3   2026-12-05  Food              180.00  Dinner
----------------------------------------------------
2 expense(s), total 430.50
Choose an option: 3
Expense id to update: 2
Press Enter to keep the current value.
Date [2026-12-02]:
Category [Transport]:
Amount [120.00]: 150
Note [Metro card]:
Expense #2 updated.
Choose an option: 4
Expense id to delete: 4
Delete 'Headphones' (1999.99)? (y/n): n
Deletion cancelled.
Choose an option: 4
Expense id to delete: 99
Expense not found.
Choose an option: 5
Month for the report (YYYY-MM, Enter for all):
Category           Total  Count   Share
---------------------------------------
Shopping         1999.99      1   77.5%
Food              430.50      2   16.7%
Transport         150.00      1    5.8%
---------------------------------------
All              2580.49
Month totals:
  2026-11: 1999.99
  2026-12: 580.50
Choose an option: 6
File name (Enter for expenses.csv):
Month to export (YYYY-MM, Enter for all): 2026-12
Exported 3 expense(s) to expenses.csv.
Choose an option: 7
Goodbye!
```

**What to notice:**

- `01/12/2026` was rejected, and the program asked again.
- `abc` and `-5` were rejected as amounts.
- The update changed only the amount (150); the other fields kept their values (Enter).
- Deleting with `n` cancelled; deleting id `99` said "not found".
- The summary shows each category's total, count and share, and the monthly totals.
- The export wrote only the three December expenses.

### Sample run 2: the data is still there

Start the program again. The database file `expenses.db` still contains everything.

```text
Choose an option: 2
Month filter (YYYY-MM, Enter for all): 2026-12
Category filter (Enter for all):
ID  Date        Category          Amount  Note
----------------------------------------------------
1   2026-12-01  Food              250.50  Groceries
2   2026-12-02  Transport         150.00  Metro card
3   2026-12-05  Food              180.00  Dinner
----------------------------------------------------
3 expense(s), total 580.50
Choose an option: 5
Month for the report (YYYY-MM, Enter for all): 2026-12
Category           Total  Count   Share
---------------------------------------
Food              430.50      2   74.2%
Transport         150.00      1   25.8%
---------------------------------------
All               580.50
Choose an option: 9
Invalid option. Choose 1 to 7.
Choose an option: 7
Goodbye!
```

### The exported file `expenses.csv`

```text
id,date,category,amount,note
1,2026-12-01,Food,250.5,Groceries
2,2026-12-02,Transport,150.0,Metro card
3,2026-12-05,Food,180.0,Dinner
```

You can open this file in Excel or Google Sheets.

### Manual test checklist

| Test | Input | Expected result |
|------|-------|-----------------|
| Wrong date format | `01/12/2026` | "Date must look like 2026-12-31." and asks again |
| Impossible date | `2026-02-30` | Same message |
| Amount is text | `abc` | "Amount must be a number..." |
| Amount is zero or negative | `0`, `-5` | "Amount must be greater than zero." |
| Empty category | Enter | "Category cannot be empty." |
| Enter at the date prompt | Enter | Today's date is used |
| Filter by month with no data | `2020-01` | "No expenses found." |
| Update a missing id | `999` | "Expense not found." |
| Update, keep everything | Enter four times | "Nothing changed." |
| Delete and answer `n` | `n` | "Deletion cancelled." |
| Id is not a number | `abc` | "Id must be a positive whole number." |
| Restart the program | | Data is still there |
| Menu choice `9` | | "Invalid option. Choose 1 to 7." |

### Building it in stages (the order to type it)

| Stage | Write | Test by |
|-------|-------|---------|
| 1 | `database.py` with `__init__`, `add`, `list` | A small script: add two rows, print `list()` |
| 2 | `validators.py` | `pytest tests/test_validators.py` |
| 3 | `main.py` with only "Add" and "View" | Run it; add and view an expense |
| 4 | `update`, `delete` in the database and the menu | Run it; try both |
| 5 | `total`, `summary_by_category`, `monthly_totals` and the report | Compare with a calculator |
| 6 | `exporter.py` and the export option | Open the CSV file |
| 7 | Remaining tests, README, `.gitignore`, `requirements.txt` | `pytest`, then `git status` |

### Common mistakes in this project

| Mistake | Effect | Fix |
|---------|--------|-----|
| Building SQL with f-strings from user input | SQL injection | Placeholders `?` only |
| Forgetting `commit` | Data lost when the program closes | `with self.conn:` |
| Storing the date as `DD/MM/YYYY` | Sorting and month filters break | Store `YYYY-MM-DD` |
| Storing money as text | Cannot add it | Use `REAL` (or integer paise/cents for exact money) |
| Opening the CSV without `newline=""` on Windows | Blank line after every row | `open(..., newline="")` |
| Mixing SQL and `print` in one function | Cannot test or reuse | Keep layers separate |
| Not closing the database | Locked file | `finally: db.close()` |
| `GROUP BY` without sorting | Random order | `ORDER BY total DESC` |
| Tests that use the real `expenses.db` | Tests change your data | Use `":memory:"` |

### Possible improvements

1. **Budgets:** set a monthly limit per category and warn when it is exceeded.
2. **Charts:** draw a bar chart of category totals with `matplotlib`.
3. **Import** a CSV file (the reverse of the export).
4. **Recurring expenses** (rent, subscriptions).
5. A separate `categories` table with a **foreign key**.
6. A **web interface** with FastAPI or Django, or a desktop interface with Tkinter.
7. Money stored in **paise** (integers) to avoid floating-point rounding.
8. **Search** by note text (`LIKE`).

### Project files for GitHub

**`requirements.txt`**

```text
pytest
```

**`.gitignore`**

```text
.venv/
__pycache__/
*.pyc
.pytest_cache/
expenses.db
expenses.csv
```

**`README.md`** (short)

````markdown
# Expense Tracker

A command-line program to record expenses in SQLite, see summaries by category
and month, and export the data to CSV.

## Run
```bash
python -m venv .venv
source .venv/bin/activate    # Windows: .venv\Scripts\activate
python main.py
```

## Test
```bash
pip install -r requirements.txt
pytest -q
```

## Structure
- `main.py`: menu
- `database.py`: all SQL
- `validators.py`: input checks
- `exporter.py`: CSV export
````

To publish it, follow Day 27, section 27.13.

---

## 29.5 Project 2 Blueprint: Employee Management System (OOP + SQLite)

### Requirements

- Store employees of different **roles** (Developer, Manager, Intern); each role is paid in a different way.
- Add, list and delete employees; show the monthly pay of each and the total payroll.
- Data is stored in **SQLite**; the program rebuilds the right **object** for each database row.

### Design

```
Employee (abstract)  ── name, base_salary, extra; abstract: role, monthly_pay()
  ├── Developer   pay = base + extra (overtime hours) × 500
  ├── Manager     pay = base + extra (bonus)
  └── Intern      pay = base (a stipend)

EmployeeRepository   ── SQLite: add(employee), all(), delete(name), total_payroll()
                        a dictionary ROLES maps the stored role text to the right class
```

```text
employee_system/
├── models.py            # Employee classes
├── repository.py        # SQLite access
├── main.py              # menu
└── tests/
```

### Working core (models and repository together)

```python
import sqlite3
from abc import ABC, abstractmethod


class Employee(ABC):
    def __init__(self, name, base_salary, extra=0):
        self.name = name
        self.base_salary = base_salary
        self.extra = extra                 # overtime hours (Developer) or bonus (Manager)

    @property
    @abstractmethod
    def role(self):
        """Every employee type must say its role."""

    @abstractmethod
    def monthly_pay(self):
        """Every employee type calculates pay in its own way."""

    def __str__(self):
        return f"{self.name:<8} {self.role:<10} {self.monthly_pay():>10,.2f}"


class Developer(Employee):
    role = "Developer"

    def monthly_pay(self):
        return self.base_salary + self.extra * 500


class Manager(Employee):
    role = "Manager"

    def monthly_pay(self):
        return self.base_salary + self.extra


class Intern(Employee):
    role = "Intern"

    def monthly_pay(self):
        return self.base_salary


ROLES = {"Developer": Developer, "Manager": Manager, "Intern": Intern}


class EmployeeRepository:
    def __init__(self, path=":memory:"):
        self.conn = sqlite3.connect(path)
        self.conn.execute("""
            CREATE TABLE IF NOT EXISTS employees (
                id          INTEGER PRIMARY KEY AUTOINCREMENT,
                name        TEXT NOT NULL,
                role        TEXT NOT NULL,
                base_salary REAL NOT NULL,
                extra       REAL NOT NULL DEFAULT 0
            )
        """)

    def add(self, employee):
        with self.conn:
            cur = self.conn.execute(
                "INSERT INTO employees (name, role, base_salary, extra) VALUES (?, ?, ?, ?)",
                (employee.name, employee.role, employee.base_salary, employee.extra))
        return cur.lastrowid

    def all(self):
        rows = self.conn.execute(
            "SELECT name, role, base_salary, extra FROM employees ORDER BY id")
        return [ROLES[role](name, salary, extra) for name, role, salary, extra in rows]

    def delete(self, name):
        with self.conn:
            return self.conn.execute("DELETE FROM employees WHERE name = ?", (name,)).rowcount

    def total_payroll(self):
        return sum(e.monthly_pay() for e in self.all())


repo = EmployeeRepository()
repo.add(Developer("Asha", 60000, extra=10))        # 10 overtime hours
repo.add(Manager("Ravi", 90000, extra=15000))       # bonus 15000
repo.add(Intern("Meera", 15000))

for employee in repo.all():
    print(employee)
print(f"Total payroll: {repo.total_payroll():,.2f}")
print("Deleted:", repo.delete("Meera"))
print(f"Total payroll: {repo.total_payroll():,.2f}")

try:
    Employee("Nobody", 1)
except TypeError as error:
    print("TypeError:", error)
```

**Output:**
```
Asha     Developer   65,000.00
Ravi     Manager    105,000.00
Meera    Intern      15,000.00
Total payroll: 185,000.00
Deleted: 1
Total payroll: 170,000.00
TypeError: Can't instantiate abstract class Employee without an implementation for abstract methods 'monthly_pay', 'role'
```

**Ideas used:** an abstract base class; **polymorphism** (`e.monthly_pay()` works for every role); a **dictionary of classes** (`ROLES`) to rebuild the right object from a database row; the **repository pattern** (all SQL in one class). **To finish the project:** add a menu in `main.py` (add, list, delete, search by name, payroll report), input validation like Project 1, a `raise_salary()` method, and tests.

---

## 29.6 Project 3 Blueprint: Weather Application (Public API)

### Requirements

- The user types a **city name**.
- The program finds its coordinates (a **geocoding API**), asks a **weather API** for the current conditions, and prints a readable report.
- It must handle: city not found, no internet, slow server, and error statuses.

### Design

```
main.py        asks for a city, prints the report
weather.py     find_city(name)  -> (latitude, longitude)       network
               fetch_current(lat, lon) -> JSON                 network
               parse_weather(json) -> dict                     pure function (easy to test)
               format_report(city, info) -> text               pure function (easy to test)
```

Keep the **network code small** and the **parsing code pure** (no network), so the important logic can be tested without internet.

### The pure functions (tested here)

```python
WEATHER_CODES = {
    0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
    45: "Fog", 51: "Light drizzle", 61: "Light rain", 63: "Moderate rain",
    65: "Heavy rain", 80: "Rain showers", 95: "Thunderstorm",
}


def describe_code(code):
    return WEATHER_CODES.get(code, f"Weather code {code}")


def parse_weather(data):
    current = data["current"]
    return {
        "time": current["time"],
        "temperature": current["temperature_2m"],
        "wind": current["wind_speed_10m"],
        "description": describe_code(current["weather_code"]),
    }


def format_report(city, info):
    return (f"{city}: {info['temperature']} °C, {info['description']}, "
            f"wind {info['wind']} km/h (as of {info['time']})")


sample = {"current": {"time": "2026-12-15T10:45", "interval": 900,
                      "temperature_2m": 21.3, "wind_speed_10m": 5.4, "weather_code": 1}}

print(format_report("Delhi", parse_weather(sample)))
print(describe_code(77))
```

**Output:**
```
Delhi: 21.3 °C, Mainly clear, wind 5.4 km/h (as of 2026-12-15T10:45)
Weather code 77
```

### The network functions

```python
import requests

GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
FORECAST_URL = "https://api.open-meteo.com/v1/forecast"


class WeatherError(Exception):
    """Any problem that the user should be told about."""


def find_city(name):
    try:
        response = requests.get(GEOCODING_URL, params={"name": name, "count": 1}, timeout=5)
        response.raise_for_status()
    except requests.RequestException as error:
        raise WeatherError(f"Could not reach the geocoding service: {error}") from None
    results = response.json().get("results")
    if not results:
        raise WeatherError(f"City '{name}' was not found.")
    place = results[0]
    return place["name"], place["latitude"], place["longitude"]


def fetch_current(latitude, longitude):
    params = {"latitude": latitude, "longitude": longitude,
              "current": "temperature_2m,wind_speed_10m,weather_code"}
    try:
        response = requests.get(FORECAST_URL, params=params, timeout=5)
        response.raise_for_status()
    except requests.RequestException as error:
        raise WeatherError(f"Could not get the weather: {error}") from None
    return response.json()


def main():
    city = input("City: ").strip()
    try:
        name, lat, lon = find_city(city)
        print(format_report(name, parse_weather(fetch_current(lat, lon))))
    except WeatherError as error:
        print("Error:", error)
```

> The live calls need internet and were not run when these notes were prepared, so the output of `main()` is not shown. The functions use only features you learned on Day 25.

### Testing network code without the internet (mocking)

`unittest.mock.patch` temporarily replaces `requests.get` with a fake. The test is fast, needs no internet, and also checks **how** the function called the API.

```python
from unittest.mock import MagicMock, patch

import requests

FORECAST_URL = "https://api.open-meteo.com/v1/forecast"


class WeatherError(Exception):
    pass


def fetch_current(latitude, longitude):
    params = {"latitude": latitude, "longitude": longitude,
              "current": "temperature_2m,wind_speed_10m,weather_code"}
    try:
        response = requests.get(FORECAST_URL, params=params, timeout=5)
        response.raise_for_status()
    except requests.RequestException as error:
        raise WeatherError(f"Could not get the weather: {error}") from None
    return response.json()


fake_response = MagicMock()
fake_response.json.return_value = {"current": {"temperature_2m": 25.0}}

with patch("requests.get", return_value=fake_response) as fake_get:
    print(fetch_current(28.61, 77.21))
    print(fake_get.call_args.kwargs["timeout"])
    print(fake_get.call_args.kwargs["params"]["latitude"])

with patch("requests.get", side_effect=requests.ConnectionError("no network")):
    try:
        fetch_current(0, 0)
    except WeatherError as error:
        print("WeatherError:", error)
```

**Output:**
```
{'current': {'temperature_2m': 25.0}}
5
28.61
WeatherError: Could not get the weather: no network
```

**To finish the project:** show a 3-day forecast (the API supports `daily=` parameters), choose °C or °F, cache the last answer in a JSON file, keep a history in SQLite, and read an API key from an environment variable if your chosen API needs one.

---

## 29.7 Project 4 Blueprint: Personal File Automation Tool (`os` and `pathlib`)

### Requirements

- Look into a folder (for example `Downloads`) and **sort the files into sub-folders by type** (Images, Documents, Code, Archives, Other).
- A **dry run** mode that only **shows** what would happen (safety first).
- Never overwrite an existing file; never touch folders.
- Print a short report.

### Design

```text
file_organizer/
├── organizer.py     # category_for(), plan_moves(), organize()
├── main.py          # command line: folder and --apply
└── tests/
```

### Working core (tested in a temporary folder)

```python
import shutil
import tempfile
from collections import Counter
from pathlib import Path

CATEGORIES = {
    "Images": {".jpg", ".jpeg", ".png", ".gif"},
    "Documents": {".pdf", ".docx", ".txt", ".md"},
    "Code": {".py", ".js", ".html"},
    "Archives": {".zip", ".tar", ".gz"},
}


def category_for(path):
    extension = path.suffix.lower()
    for name, extensions in CATEGORIES.items():
        if extension in extensions:
            return name
    return "Other"


def unique_target(target):
    """If the file already exists, use 'name (1).ext', 'name (2).ext', ..."""
    counter = 1
    candidate = target
    while candidate.exists():
        candidate = target.with_name(f"{target.stem} ({counter}){target.suffix}")
        counter += 1
    return candidate


def plan_moves(folder):
    return [(item, folder / category_for(item) / item.name)
            for item in sorted(folder.iterdir()) if item.is_file()]


def organize(folder, apply=False):
    folder = Path(folder)
    moves = plan_moves(folder)
    if apply:
        for source, target in moves:
            target.parent.mkdir(exist_ok=True)
            shutil.move(str(source), str(unique_target(target)))
    return moves


with tempfile.TemporaryDirectory() as temp:
    folder = Path(temp)
    for name in ["holiday.JPG", "notes.txt", "script.py", "data.zip", "README", "photo.png"]:
        (folder / name).write_text("demo")
    (folder / "Images").mkdir()
    (folder / "Images" / "photo.png").write_text("an older file with the same name")

    print("DRY RUN (nothing is moved):")
    for source, target in organize(folder):
        print(f"  {source.name:<12} -> {target.parent.name}/")

    organize(folder, apply=True)
    print("\nAFTER organizing:")
    for path in sorted(folder.rglob("*")):
        print(" ", path.relative_to(folder).as_posix())

    counts = Counter(category_for(p) for p in folder.rglob("*") if p.is_file())
    print("\nReport:", dict(sorted(counts.items())))
```

**Output:**
```
DRY RUN (nothing is moved):
  README       -> Other/
  data.zip     -> Archives/
  holiday.JPG  -> Images/
  notes.txt    -> Documents/
  photo.png    -> Images/
  script.py    -> Code/

AFTER organizing:
  Archives
  Archives/data.zip
  Code
  Code/script.py
  Documents
  Documents/notes.txt
  Images
  Images/holiday.JPG
  Images/photo (1).png
  Images/photo.png
  Other
  Other/README

Report: {'Archives': 1, 'Code': 1, 'Documents': 1, 'Images': 3, 'Other': 1}
```

**What to notice:** the dry run changed nothing; with `apply=True` the files moved; `holiday.JPG` was recognised even though its extension is upper case (`.lower()`); `README` has no extension, so it went to `Other`; and the second `photo.png` did **not** overwrite the older one: `unique_target` named it `photo (1).png`.

**Ideas used:** `pathlib` (`iterdir`, `suffix`, `stem`, `with_name`, `rglob`, `relative_to`), `shutil.move`, a **dry-run** mode for safety, a dictionary of categories, `Counter`, and a temporary folder for safe testing. **To finish the project:** a command-line interface with `argparse` (`python main.py ~/Downloads --apply`), a log file of every move (`logging`), an **undo** option that reads the log, rules by file age or size, and duplicate detection with `hashlib`.

---

## 29.8 Project Review Checklist

Before you call a project finished, check each line.

| Area | Question | Done? |
|------|----------|-------|
| **Works** | Does every feature in the requirements work? | |
| **Input** | Does bad input give a clear message instead of a crash? | |
| **Structure** | Is the code split into modules/functions with one job each? | |
| **Names** | Do variables and functions have clear names? | |
| **Data** | Is data saved safely (transactions, parameterized SQL, closed files)? | |
| **Errors** | Are specific exceptions caught, and are messages helpful? | |
| **Tests** | Do automatic tests cover the logic, including edge and error cases? | |
| **Security** | No secrets in the code; no SQL built from user text | |
| **Docs** | README says what it is, how to install and run it | |
| **Dependencies** | `requirements.txt` is up to date | |
| **Git** | `.gitignore` is correct; commits have clear messages | |
| **Run it fresh** | Does it work after cloning into a new folder with a new virtual environment? | |

## 29.9 Day 29 Practice Questions

1. Why does the Expense Tracker keep SQL only in `database.py`?
2. Why must the dates be stored as `YYYY-MM-DD` and not `DD/MM/YYYY`?
3. What does `raise ValueError(...) from None` do, and why is it used in the validators?
4. Why do the tests use `ExpenseDB(":memory:")`?
5. Why does `update()` check the field names against `EDITABLE_FIELDS`, although all values already use `?`?
6. What does `CHECK (amount > 0)` give you that the Python validator does not?
7. Why is the CSV file opened with `newline=""`?
8. In the weather project, why is `parse_weather` a separate pure function from the network call?

### Answers (Day 29 Practice Questions)

1. So the menu code stays simple, the SQL can be tested alone, and the storage could be replaced without changing the menu.
2. Text in `YYYY-MM-DD` form sorts in the correct date order, and the first seven characters give the month.
3. It hides the original technical error so the user sees only your friendly message.
4. Each test gets a fresh, empty database in memory: tests are fast, independent, and never touch real data.
5. Placeholders protect **values** only. Column names cannot be placeholders, so they must come from a fixed trusted list, never from user text.
6. The database itself rejects bad data, even if some other code path forgets to validate it.
7. The `csv` module writes its own line endings; without `newline=""`, Windows adds an extra carriage return and blank lines appear.
8. A pure function needs no internet, so it can be tested quickly and reliably, and the network code stays tiny.

## 29.10 Day 29 Coding Exercises

These exercises extend the Expense Tracker. Each is self-contained.

### Exercise 1: The biggest expenses

Write `top_expenses(conn, n)` returning the `n` largest expenses.

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE expenses (id INTEGER PRIMARY KEY, category TEXT, amount REAL)")
conn.executemany("INSERT INTO expenses (category, amount) VALUES (?, ?)",
                 [("Food", 250.5), ("Transport", 120), ("Shopping", 1999.99), ("Food", 180)])


def top_expenses(conn, n):
    return conn.execute(
        "SELECT category, amount FROM expenses ORDER BY amount DESC LIMIT ?", (n,)).fetchall()


print(top_expenses(conn, 2))
```

**Output:**
```
[('Shopping', 1999.99), ('Food', 250.5)]
```

### Exercise 2: Budget warnings

Given the totals per category and the budgets, return how much each **over-spent** category exceeded its budget.

```python
def over_budget(totals, budgets):
    return {category: round(total - budgets[category], 2)
            for category, total in totals.items()
            if category in budgets and total > budgets[category]}


totals = {"Food": 430.5, "Transport": 150.0, "Shopping": 1999.99}
budgets = {"Food": 400, "Transport": 200}
print(over_budget(totals, budgets))
```

**Output:**
```
{'Food': 30.5}
```

### Exercise 3: Export to JSON

```python
import json

rows = [{"id": 1, "date": "2026-12-01", "category": "Food", "amount": 250.5}]
text = json.dumps(rows, indent=2)
print(text)
print(json.loads(text) == rows)
```

**Output:**
```
[
  {
    "id": 1,
    "date": "2026-12-01",
    "category": "Food",
    "amount": 250.5
  }
]
True
```

### Exercise 4: Import from CSV

The reverse of the export: read CSV text and turn each row into an expense dictionary (the amount must become a `float`).

```python
import csv
import io

text = ("id,date,category,amount,note\n"
        "1,2026-12-01,Food,250.5,Groceries\n"
        "2,2026-12-02,Transport,150.0,\n")

rows = []
for row in csv.DictReader(io.StringIO(text)):
    rows.append({"date": row["date"], "category": row["category"],
                 "amount": float(row["amount"]), "note": row["note"]})
print(rows)
```

**Output:**
```
[{'date': '2026-12-01', 'category': 'Food', 'amount': 250.5, 'note': 'Groceries'}, {'date': '2026-12-02', 'category': 'Transport', 'amount': 150.0, 'note': ''}]
```

### Exercise 5 (Bonus): Weekly totals

```python
from collections import defaultdict
from datetime import date

expenses = [("2026-12-01", 250.5), ("2026-12-02", 120), ("2026-12-05", 180), ("2026-12-08", 90)]

weekly = defaultdict(float)
for text, amount in expenses:
    year, week, _ = date.fromisoformat(text).isocalendar()
    weekly[f"{year}-W{week:02d}"] += amount

print(dict(weekly))
```

**Output:**
```
{'2026-W49': 550.5, '2026-W50': 90.0}
```

## 29.11 Day 29 Common Mistakes (Summary)

The detailed table for the Expense Tracker is in section 29.4 ("Common mistakes in this project"). The mistakes that matter for **every** project are:

| Mistake | Effect | Better habit |
|---|---|---|
| Starting to code before writing the requirements | Endless changes, features forgotten | Write a short requirements list first (section 29.2) |
| Putting everything in one file | Cannot test or reuse anything | Separate menu, validation, database and export |
| Building SQL strings from user input | SQL injection | Use `?` placeholders |
| Forgetting to commit a transaction | Data lost | `with conn:` |
| Testing only by hand | Old bugs return | Automatic `pytest` tests |
| Testing with the real database or the real internet | Tests change your data or fail offline | `:memory:` databases, temporary folders, mocks |
| Committing secrets or `.db` files to Git | Leaked keys, huge repository | `.gitignore`, environment variables |
| No README | Nobody (including you, later) knows how to run it | Write install / run / test steps |

## 29.12 Day 29 Interview Questions and Answers

**Q1. How do you start a project from scratch?**
Write the requirements (what it must and must not do), design the data, choose the modules, build the smallest working version, then add features one by one, testing after each step.

**Q2. What is separation of concerns?**
Each part of the program has one job: the menu talks to the user, validators check data, the database class runs SQL, the exporter writes files. It makes code easier to test, change and reuse.

**Q3. Why use SQLite for a small project?**
It is part of Python (`sqlite3`), needs no server, keeps everything in one file and supports real SQL with transactions and constraints.

**Q4. How do you test code that uses a database?**
Create the database in memory (`":memory:"`) or in a temporary folder for each test, so tests are fast, independent and never touch real data.

**Q5. How do you test code that calls a web API?**
Replace the network call with a mock (`unittest.mock.patch`) that returns prepared data, and test the success and the error paths.

**Q6. What does a dry-run option do (File Automation Tool)?**
It shows what the program *would* do without changing any file. It makes destructive tools safe to try.

**Q7. How do you deliver a project professionally?**
Put it in Git with a `.gitignore`, a `requirements.txt` and a README (what, install, run, test), make sure the tests pass from a fresh clone, and describe it in a few sentences when you present it.

## 29.13 Day 29 Revision Summary

- Build a project in **small, runnable steps**: requirements → data design → structure → smallest working version → features → error handling → tests → README → Git.
- **Separate layers:** menu (input/output), validators, database (all SQL), exporter. Each can be tested alone.
- Use **parameterized SQL**, **transactions** (`with conn:`), and **constraints** (`CHECK`, `NOT NULL`).
- Use a helper such as `ask(prompt, parser)` to make every input safe and every flow short.
- Test with **pytest**, using `:memory:` databases and temporary folders; **mock** network calls.
- A project is finished when it works, handles errors, has tests and a README, and runs from a fresh clone.

## 29.14 Day 29 Daily Quiz

1. Which layer should contain the SQL? (the database module / class)
2. Which option stops SQL injection? (placeholders with `?`)
3. What does a dry run do? (shows what would happen without changing anything)
4. How can you test code that calls an API without internet? (mock `requests.get`)
5. Which file explains to others how to install and run your project? (`README.md`)

## 29.15 Day 29 Checkpoint Test

1. Draw the module diagram of the Expense Tracker and say what each module must **not** do.
2. Add a new feature, "search by note text", and list which files you would change.
3. Explain how you would publish your project to GitHub and how a classmate would run it.

## 29.16 Expected Learning Outcome

You can plan, structure, build, test, document and publish a complete Python application that stores data in SQLite, exports CSV, validates input, handles errors, and is covered by automated tests, and you can apply the same method to other projects.

---

# DAY 30: FINAL ASSESSMENT

> **Today's goal:** prove to yourself that you can use everything from Days 1–29. There is **no new theory** today. You will answer theory questions, predict outputs, solve coding and problem-solving tasks, build small OOP / file / database / API programs, find bugs, review your final project, practise interview answers and tick a self-evaluation checklist.
>
> **Rule of the day:** try every question **before** you open the *Answer Key and Model Solutions* (section 30.15). Write or run your own code first.

## 30.1 Learning Objectives

By the end of Day 30 you will be able to:

- Answer core Python theory questions clearly, in your own words.
- Predict the output of short programs without running them.
- Solve coding and problem-solving tasks with lists, dicts, sets, strings, recursion, stacks and sliding windows.
- Design and test a small class hierarchy that uses abstraction, inheritance and custom exceptions.
- Read, write and process text, JSON and CSV files safely.
- Create tables and run queries with `sqlite3`, including joins, grouping and transactions.
- Parse JSON responses, build URLs, handle HTTP status codes, retry, and test API code with mocks.
- Find and fix common bugs from error messages and wrong outputs.
- Review a finished project against a checklist and explain it in an interview.
- Evaluate honestly which topics you have mastered and which need another revision.

## 30.2 How to Use This Assessment

| Part | Section | What you do | Marks |
|---|---|---|---|
| A | 30.3 | 20 theory questions | 20 |
| B | 30.4 | 8 output-prediction questions | 16 |
| C | 30.5 | 10 coding exercises | 30 |
| D | 30.6 | 5 problem-solving tasks | 25 |
| E | 30.7 | OOP assessment (2 tasks) | 20 |
| F | 30.8 | File handling assessment | 15 |
| G | 30.9 | Database assessment | 20 |
| H | 30.10 | API assessment | 20 |
| I | 30.11 | Debugging assessment (6 bugs) | 18 |
| J | 30.12 | Final project review | 16 |
| | | **Total** | **200** |

**How to score:** give full marks only when your answer is correct *and* you could explain it to someone else. Give half marks if the idea was right but the code had a small error.

| Your total | Level | What to do next |
|---|---|---|
| 170–200 | Strong | Start a bigger project (Chapter H) and learn a framework (Chapter I). |
| 130–169 | Good | Revise the weak parts, then repeat the problems in Chapters F and G. |
| 90–129 | Developing | Re-read the weak days and redo their exercises before moving on. |
| Below 90 | Needs more practice | Revise Weeks 1–2 first, then retry this assessment after one week. |

**Suggested time:** theory and prediction 45 minutes; coding and problem solving 2 hours; OOP, files, database, API and debugging 2 hours; project review and interview practice 1 hour.

---

## 30.3 Part A: Python Theory Questions (20 marks, 1 mark each)

Answer in one to three sentences. Write your answers first, then compare with section 30.15.

**A1.** What is the difference between a *mutable* and an *immutable* object? Give two examples of each.

**A2.** Compare `list`, `tuple`, `set` and `dict` in one sentence each.

**A3.** What is the difference between `==` and `is`?

**A4.** What do `*args` and `**kwargs` do in a function definition?

**A5.** Explain the LEGB rule.

**A6.** What is a decorator, and which problem does it solve?

**A7.** Why is a generator more memory-friendly than a list?

**A8.** What does the `with` statement guarantee when working with files?

**A9.** What is the difference between a *shallow copy* and a *deep copy*?

**A10.** Why is `x in my_set` usually faster than `x in my_list`?

**A11.** What is the difference between a module and a package?

**A12.** What does `if __name__ == "__main__":` do?

**A13.** When does the `else` block of a `try` statement run? When does `finally` run?

**A14.** What is the difference between a class attribute and an instance attribute?

**A15.** What is *inheritance*, and when should you prefer *composition*?

**A16.** Why should you never build an SQL query by joining strings with user input?

**A17.** What do HTTP status codes `200`, `201`, `400`, `401`, `404` and `500` mean?

**A18.** Why do we use a virtual environment?

**A19.** What is PEP 8? Name four of its rules.

**A20.** What is the difference between `append()` and `extend()` on a list?

---

## 30.4 Part B: Output Prediction (16 marks, 2 marks each)

Write the exact output of each program **without running it**. Then compare with section 30.15.

**B1.**
```python
a = [1, 2, 3]
b = a
b.append(4)
print(a, a is b)
```

**B2.**
```python
def add(x, items=[]):
    items.append(x)
    return items

print(add(1))
print(add(2))
```

**B3.**
```python
print(0.1 + 0.2 == 0.3, round(0.1 + 0.2, 2) == 0.3)
```

**B4.**
```python
x = 10

def f():
    x = 20
    return x

print(f(), x)
```

**B5.**
```python
print([i * i for i in range(5) if i % 2 == 0])
print({c: ord(c) - 96 for c in "abc"})
```

**B6.**
```python
def gen():
    for i in range(3):
        yield i

g = gen()
print(next(g), next(g), list(g))
```

**B7.**
```python
def f():
    try:
        return "try"
    finally:
        print("cleanup")

print(f())
```

**B8.**
```python
s = "Python"
print(s[::-1], s[1:4], s[-2:])
print("a,b,,c".split(","), len("a,b,,c".split(",")))
```

---

## 30.5 Part C: Coding Exercises (30 marks, 3 marks each)

Write each solution as a function and test it with the sample calls. Do not use the internet.

| # | Exercise | Sample call and expected idea |
|---|---|---|
| C1 | **Palindrome.** Return `True` if a text reads the same forwards and backwards, ignoring case, spaces and punctuation. | `is_palindrome("A man, a plan, a canal: Panama")` → `True` |
| C2 | **Top words.** Return the `n` most common words of a text (lower-cased). | `top_words("the cat and the hat and the bat", 3)` |
| C3 | **Flatten.** Flatten a list that contains lists or tuples nested at any depth. | `flatten([1, [2, [3, 4]], (5, [6]), 7])` → `[1, 2, 3, 4, 5, 6, 7]` |
| C4 | **Two sum.** Return the indices of two numbers that add up to a target, or `None`. Use one pass and a dictionary. | `two_sum([2, 7, 11, 15], 9)` → `(0, 1)` |
| C5 | **Group anagrams.** Group words that are anagrams of each other. | `group_anagrams(["eat","tea","tan","ate","nat","bat"])` |
| C6 | **Matrix tools.** Transpose a square matrix and return both diagonal sums. | `[[1,2,3],[4,5,6],[7,8,9]]` |
| C7 | **Run-length encoding.** Compress `"aaabccdddd"` to `"a3b1c2d4"` and decode it back. | `rle("aaabccdddd")` |
| C8 | **Balanced brackets.** Check `()`, `[]`, `{}` using a stack. | `is_balanced("{[()]}")` → `True` |
| C9 | **Roman numerals.** Convert a Roman numeral to an integer. | `roman_to_int("MCMXCIV")` → `1994` |
| C10 | **Fast Fibonacci and primes.** Write a memoised `fib(n)` and a `primes_upto(n)` using the Sieve of Eratosthenes. | `fib(50)`, `primes_upto(40)` |

---

## 30.6 Part D: Problem-Solving Test (25 marks, 5 marks each)

Treat this like a real interview round: read the problem, state your approach in one sentence, write the code, test with the examples, then state the time complexity.

**D1. Merge intervals.** Given a list of `[start, end]` intervals, merge all overlapping ones.
`[[1,3],[2,6],[8,10],[15,18]]` → `[[1, 6], [8, 10], [15, 18]]`

**D2. Longest unique substring.** Return the length of the longest substring without repeating characters (use a sliding window).
`"abcabcbb"` → `3`, `"bbbbb"` → `1`, `"pwwkew"` → `3`

**D3. Student report.** Given `(student, subject, mark)` records, print each student's average, highest average first (ties by name).

**D4. LRU cache.** Build a class `LRUCache(capacity)` with `get(key)` (returns `-1` when missing) and `put(key, value)`. When it is full, `put` removes the **least recently used** key.

**D5. Postfix calculator.** Evaluate a postfix expression such as `"3 4 + 2 *"` (= 14) using a stack. Support `+ - * /` and raise `ValueError` for a bad expression.

---

## 30.7 Part E: OOP Assessment (20 marks)

**E1. Shapes (10 marks).**
Create an abstract class `Shape` with abstract methods `area()` and `perimeter()`. Add `Circle(r)`, `Rectangle(w, h)` and `Square(side)` (a subclass of `Rectangle`). Requirements:

1. `Shape` itself cannot be instantiated.
2. `repr()` shows the class name and area with 2 decimals, for example `Circle(area=3.14)`.
3. Shapes can be sorted by area using `sorted()` and `max()` (hint: `__lt__`).

**E2. Library (10 marks).**
Create classes `Book`, `Member` and `Library`, and custom exceptions `LibraryError`, `BookNotAvailable` and `LimitReached` (both inherit from `LibraryError`). Requirements:

1. `Library.add(title)` registers a book.
2. `Library.borrow(member, title)` marks the book unavailable and adds it to the member's list. A member may hold at most **2** books.
3. Borrowing an unavailable book raises `BookNotAvailable`; borrowing a third book raises `LimitReached`; an unknown title raises `LibraryError`.
4. `Library.give_back(member, title)` makes the book available again.

---

## 30.8 Part F: File Handling Assessment (15 marks)

Write one program that works **inside a temporary folder** (use `tempfile.TemporaryDirectory`) and does all of this:

1. Write `notes.txt` with three lines and read it back with `with open(...)`.
2. Count lines, words and characters.
3. Append a fourth line, then print the last line.
4. Save a dictionary to `data.json` and load it again; check that both are equal.
5. Write `students.csv` using `csv.DictWriter` (3 rows), read it back with `csv.DictReader` and print the average mark.
6. Use `pathlib` to list all `.txt` and `.csv` files, sorted.
7. Handle a missing file with `try/except FileNotFoundError`.

---

## 30.9 Part G: Database Assessment (20 marks)

Using `sqlite3` with an **in-memory** database:

1. Create tables `students(id, name)`, `courses(id, title)` and `enrollments(student_id, course_id, marks)` with primary keys, foreign keys and a `CHECK(marks BETWEEN 0 AND 100)`.
2. Insert 4 students, 2 courses and 5 enrollments (one student must have **no** enrollment) using `executemany` and `?` placeholders.
3. Print every student with their course title and marks (a **JOIN**).
4. Print the average mark per course (**GROUP BY**), and only courses whose average is above 70 (**HAVING**).
5. Find students with **no** enrollment (**LEFT JOIN** or `NOT IN`).
6. Show that a transaction rolls back completely when one row in a batch breaks the `CHECK` rule.
7. Show how a parameterized query defeats the input `' OR '1'='1`.

---

## 30.10 Part H: API Assessment (20 marks)

You will not call a real server. You will write the **client-side logic** and test it offline.

1. `parse_user(text)` — parse a JSON response and return `{"id", "name", "city"}`; use `"unknown"` when the city is missing.
2. `build_url(base, **params)` — build a URL with a correctly encoded query string.
3. `explain_status(code)` — return a friendly sentence for `200, 201, 400, 401, 404, 500` and a default for others.
4. `retry(func, attempts=3)` — call `func()`, retry on `ConnectionError`, and re-raise after the last attempt.
5. `get_user_name(user_id)` — use `requests.get(...)` and `raise_for_status()`; then write a **test with `unittest.mock.patch`** so that no internet is needed.

> Install with `pip install requests` if you do not have it.

---

## 30.11 Part I: Debugging Assessment (18 marks, 3 marks each)

For each program, (a) say what is wrong, (b) say why, (c) write the fix. The symptom is shown **below** each program.

**I1.**
```python
scores = [70, 80, 90]
for i in range(len(scores) + 1):
    print(scores[i])
```
Symptom (last line of the error):
```
IndexError: list index out of range
```

**I2.**
```python
nums = [2, 4, 6, 1]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)
print(nums)
```
Symptom: we wanted `[1]`, but the output is
```
[4, 1]
```

**I3.**
```python
total = 5
print("Total: " + total)
```
Symptom (last line of the error):
```
TypeError: can only concatenate str (not "int") to str
```

**I4.**
```python
class Cart:
    items = []

    def add(self, item):
        self.items.append(item)

a, b = Cart(), Cart()
a.add("pen")
print(b.items)
```
Symptom: `b` never added anything, yet
```
['pen']
```

**I5.**
```python
def average(nums):
    return sum(nums) / len(nums)

print(average([]))
```
Symptom (last line of the error):
```
ZeroDivisionError: division by zero
```

**I6.**
```python
funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])
```
Symptom: we wanted `[0, 1, 2]`, but the output is
```
[2, 2, 2]
```

---

## 30.12 Part J: Final Project Review (16 marks)

Open your Day 29 project (or any project you built) and review it like a senior developer would.

| Area | Question | Marks |
|---|---|---|
| Requirements | Are the features written down (README or `requirements` list)? | 2 |
| Structure | Is the code split into modules (menu / validation / database / export)? | 2 |
| Correctness | Does every menu option work? Did you try wrong input? | 2 |
| Safety | Parameterized SQL, no secrets in code, inputs validated? | 2 |
| Errors | Are exceptions caught where you can handle them, with clear messages? | 2 |
| Tests | Do automated tests exist, and do they pass with one command? | 2 |
| Documentation | Does the README explain install, run, test, and examples? | 2 |
| Delivery | Is it in Git, with `.gitignore` and a `requirements.txt`? | 2 |

**Ten review questions to answer aloud** (as in an interview): (1) What problem does it solve? (2) Why did you choose SQLite? (3) How is the data validated? (4) What happens if the database file is missing? (5) How did you test it? (6) What was the hardest bug? (7) What would break if 10,000 rows were added? (8) What would you improve next? (9) How would another developer run it? (10) Which Python concepts did it use? *(Model answers are in section 30.15.)*

---

## 30.13 Part K: Python Interview Questions and Answers

**Q1. What is Python and why is it popular?**
Python is a high-level, interpreted, dynamically typed, general-purpose language. It is popular because its syntax is simple, it has a huge standard library and ecosystem (web, data, AI, automation) and a very large community.

**Q2. Is Python compiled or interpreted?**
Both, in a sense. Source code is compiled to **bytecode** (`.pyc`) and the Python Virtual Machine interprets that bytecode.

**Q3. What are Python's built-in data types?**
Numbers (`int`, `float`, `complex`), `bool`, `str`, `list`, `tuple`, `set`, `frozenset`, `dict`, `bytes`, `bytearray` and `NoneType`.

**Q4. What is the difference between a list and a tuple?**
A list is mutable (can change), a tuple is immutable (cannot change). Tuples are slightly faster and hashable if all items are hashable, so they can be dictionary keys.

**Q5. How does Python manage memory?**
Through reference counting plus a cyclic garbage collector. Objects live on a private heap managed by the interpreter.

**Q6. What is the GIL?**
The **Global Interpreter Lock** in CPython allows only one thread to execute Python bytecode at a time. It makes threads poor for CPU-heavy work (use `multiprocessing`) but they are fine for I/O-heavy work.

**Q7. What are `*args` and `**kwargs`?**
`*args` collects extra positional arguments into a tuple; `**kwargs` collects extra keyword arguments into a dict.

**Q8. What is a lambda function?**
An anonymous one-expression function: `lambda x: x * 2`. It is useful for short callbacks such as `key=` in `sorted()`.

**Q9. Explain list comprehension.**
A compact way to build a list: `[x * x for x in range(5) if x % 2 == 0]`. It is usually clearer and faster than a manual loop with `append`.

**Q10. What is the difference between `deepcopy` and `copy`?**
`copy.copy` copies only the outer container (inner objects are shared). `copy.deepcopy` copies everything recursively.

**Q11. What are Python's four pillars of OOP?**
Encapsulation, abstraction, inheritance and polymorphism.

**Q12. What is `self`?**
The first parameter of an instance method; it refers to the object on which the method is called. Python passes it automatically.

**Q13. What are dunder (magic) methods?**
Methods with double underscores such as `__init__`, `__str__`, `__repr__`, `__len__`, `__eq__`, `__lt__`, `__enter__`, `__exit__`. Python calls them automatically for built-in operations.

**Q14. What is the difference between `@staticmethod`, `@classmethod` and an instance method?**
Instance methods receive `self`; class methods receive `cls` (useful for alternative constructors); static methods receive nothing extra and behave like plain functions placed in a class for organisation.

**Q15. What is a context manager?**
An object with `__enter__` and `__exit__` that is used with `with`. It guarantees set-up and clean-up (closing files, releasing locks, committing transactions).

**Q16. What is the difference between an iterator and an iterable?**
An iterable can produce an iterator (`iter(x)`). An iterator has `__next__` and remembers its position. A list is iterable; `iter(list)` is an iterator.

**Q17. What is a generator?**
A function with `yield` that returns an iterator and produces values lazily, one at a time.

**Q18. How do you handle exceptions?**
With `try/except/else/finally`. Catch specific exceptions, never a bare `except:`, and use `raise` to re-raise or to raise custom exceptions.

**Q19. What is the difference between `is` and `==`?**
`==` compares **values**; `is` compares **identity** (same object in memory). Use `is` mainly for `None`.

**Q20. How do you make your project reproducible?**
Use a virtual environment, pin dependencies in `requirements.txt`, keep code in Git with a `.gitignore`, add tests and a README with run instructions.

---

## 30.14 Self-Evaluation Checklist

Tick **honestly**. If you cannot do something *without looking at the notes*, leave it blank and revise that day.

**Week 1 — Fundamentals (Days 1–7)**
- [ ] I can run Python from the terminal, VS Code and a script file.
- [ ] I know the basic types and can convert between them.
- [ ] I can use arithmetic, comparison, logical, membership and identity operators.
- [ ] I can read user input safely and format output with f-strings.
- [ ] I can write `if/elif/else`, `for`, `while`, `break`, `continue` and nested loops.
- [ ] I can print patterns and solve number problems (prime, factorial, Fibonacci).

**Week 2 — Data structures and functions (Days 8–14)**
- [ ] I can slice and format strings and use common string methods.
- [ ] I can use list methods, sorting, copying and nested lists.
- [ ] I can choose correctly between tuple, set and dictionary.
- [ ] I can write functions with default, keyword, `*args` and `**kwargs` parameters.
- [ ] I understand scope (LEGB), recursion, lambda, `map`, `filter` and `sorted(key=)`.
- [ ] I can build a small menu-driven program.

**Week 3 — Intermediate Python (Days 15–21)**
- [ ] I can write list, dict and set comprehensions and generator expressions.
- [ ] I can handle exceptions and raise custom exceptions.
- [ ] I can read and write text, JSON and CSV files with `with` and `pathlib`.
- [ ] I can import modules, create packages and use the standard library.
- [ ] I can design classes with inheritance, polymorphism, encapsulation and dunder methods.
- [ ] I can use abstract classes, dataclasses, properties and composition.

**Week 4 — Real-world Python (Days 22–28)**
- [ ] I can write iterators, generators and decorators.
- [ ] I can use SQLite with parameterized queries, joins and transactions.
- [ ] I can call a REST API, read JSON and handle HTTP errors.
- [ ] I can read a traceback, use `pdb`, and write tests with `unittest` or `pytest`.
- [ ] I can use `venv`, `pip`, and basic Git commands.
- [ ] I can implement stacks, queues, linked lists, trees, graphs, searching and sorting.

**Week 5 — Project and interview (Days 29–30)**
- [ ] I can plan, structure, build, test and document a project.
- [ ] I can explain my project and my design decisions in an interview.
- [ ] I can solve beginner problems without help and intermediate problems with a little thinking time.

---

## 30.15 Answer Key and Model Solutions

> Compare **after** you have tried every question. Your answer may use different words or a different (but correct) approach. In code questions, correct *behaviour* matters more than identical code.
>
> **Practice questions and exercises for Day 30:** Parts A and B are the practice questions (28 questions with answers below). Parts C, D, E, F, G, H and I are the coding exercises (30 tasks) with full solutions below.

### Answers to Part A: Theory

**A1.** A **mutable** object can be changed after creation (`list`, `dict`, `set`); an **immutable** object cannot (`int`, `str`, `tuple`, `float`, `bool`, `frozenset`). Changing an immutable value creates a new object.

**A2.** `list`: ordered, changeable, allows duplicates. `tuple`: ordered, unchangeable, allows duplicates. `set`: unordered, unique items only, very fast membership test. `dict`: key → value pairs with unique, hashable keys, insertion-ordered since Python 3.7.

**A3.** `==` asks "do these have the **same value**?". `is` asks "are these the **same object**?". Use `==` for values and `is` for `None` (`if x is None`).

**A4.** `*args` collects extra positional arguments into a **tuple**; `**kwargs` collects extra keyword arguments into a **dict**. Example: `def f(*args, **kwargs)`.

**A5.** Python looks up a name in this order: **L**ocal → **E**nclosing function → **G**lobal (module) → **B**uilt-in. The first match wins.

**A6.** A decorator is a function that takes a function and returns a new (usually wrapped) function. It adds behaviour (logging, timing, caching, access checks) without changing the original code. `@decorator` above a function is shorthand for `f = decorator(f)`.

**A7.** A list stores **all** items in memory. A generator produces **one item at a time** on demand and remembers its position, so it can represent huge or even infinite sequences with tiny memory.

**A8.** `with open(...) as f:` guarantees that the file is **closed** automatically when the block ends, even if an exception happens inside it.

**A9.** A **shallow** copy creates a new outer container but the inner objects are *shared*. A **deep** copy creates new copies of the inner objects as well, so changes to one do not affect the other.

**A10.** A set (like a dict) uses a **hash table**: membership is O(1) on average. A list must check items one by one: O(n).

**A11.** A **module** is a single `.py` file. A **package** is a folder of modules (traditionally containing `__init__.py`) that can be imported as one unit.

**A12.** It runs the indented code only when the file is executed **directly** (`python file.py`), not when it is imported by another file. It lets one file be both a program and a reusable module.

**A13.** `else` runs only if the `try` block finished **without an exception**. `finally` runs **always** (success, exception, `return`), so it is used for clean-up.

**A14.** A **class attribute** is defined in the class body and shared by all instances. An **instance attribute** is set on `self` (usually in `__init__`) and belongs to one object.

**A15.** **Inheritance** is an "is-a" relationship where a child class reuses and extends a parent class. Prefer **composition** ("has-a": an object holds other objects) when the child is not truly a kind of the parent, or when you want flexibility and less coupling (a `Car` *has an* `Engine`).

**A16.** Because the input can change the *meaning* of the query (**SQL injection**) and leak or destroy data. Use `?` placeholders so the database treats the input only as data.

**A17.** `200` OK; `201` Created; `400` Bad Request (client sent something invalid); `401` Unauthorized (not logged in / bad credentials); `404` Not Found; `500` Internal Server Error (server failed).

**A18.** A virtual environment gives each project its **own isolated set of packages and versions**, so projects do not conflict and dependencies are reproducible.

**A19.** PEP 8 is Python's style guide. Rules: 4 spaces for indentation; `snake_case` for functions and variables; `PascalCase` for classes; lines ≤ 79 characters; two blank lines between top-level functions; spaces around operators; imports at the top, one per line.

**A20.** `append(x)` adds **one** item (even a list) at the end. `extend(iterable)` adds **each item** of the iterable. `[1].append([2, 3])` → `[1, [2, 3]]`; `[1].extend([2, 3])` → `[1, 2, 3]`.

### Answers to Part B: Output Prediction

**B1.** `b = a` does not copy the list; both names point to the **same** object.

```
[1, 2, 3, 4] True
```

**B2.** The default list is created **once** when the function is defined and reused by every call (the classic mutable-default trap).

```
[1]
[1, 2]
```

**B3.** Floats are stored in binary, so `0.1 + 0.2` is `0.30000000000000004`. Compare with `round()` or `math.isclose()`.

```
False True
```

**B4.** Assigning `x = 20` inside the function creates a **new local** variable. The global `x` is untouched.

```
20 10
```

**B5.** Only even `i` (0, 2, 4) pass the filter; `ord("a") - 96 = 1`.

```
[0, 4, 16]
{'a': 1, 'b': 2, 'c': 3}
```

**B6.** The two `next()` calls consume `0` and `1`; `list(g)` collects what is left, `[2]`.

```
0 1 [2]
```

**B7.** `finally` runs **before** the function really returns, so "cleanup" prints first and then the returned value is printed.

```
cleanup
try
```

**B8.** `[::-1]` reverses; `[1:4]` is index 1, 2, 3; `[-2:]` is the last two characters. `split(",")` keeps the empty string between the commas.

```
nohtyP yth on
['a', 'b', '', 'c'] 4
```

### Solutions to Part C: Coding Exercises

**C1. Palindrome** — remove everything that is not a letter or digit, then compare with the reverse.

```python
import re

def is_palindrome(text):
    cleaned = re.sub(r"[^a-z0-9]", "", text.lower())
    return cleaned == cleaned[::-1]

for s in ["A man, a plan, a canal: Panama", "race a car", "", "No lemon, no melon"]:
    print(repr(s), is_palindrome(s))
```

**Output:**
```
'A man, a plan, a canal: Panama' True
'race a car' False
'' True
'No lemon, no melon' True
```

**C2. Top words** — `re.findall` extracts words and `Counter.most_common` ranks them (ties keep first-seen order).

```python
from collections import Counter
import re

def top_words(text, n=3):
    words = re.findall(r"[a-z']+", text.lower())
    return Counter(words).most_common(n)

print(top_words("the cat and the hat and the bat", 3))
```

**Output:**
```
[('the', 3), ('and', 2), ('cat', 1)]
```

**C3. Flatten** — recursion: if an item is a list or tuple, flatten it too.

```python
def flatten(items):
    result = []
    for item in items:
        if isinstance(item, (list, tuple)):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result

print(flatten([1, [2, [3, 4]], (5, [6]), 7]))
print(flatten([]))
```

**Output:**
```
[1, 2, 3, 4, 5, 6, 7]
[]
```

**C4. Two sum** — remember each number's index; for each new number, check whether its partner was already seen. Time O(n).

```python
def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        need = target - n
        if need in seen:
            return seen[need], i
        seen[n] = i
    return None

print(two_sum([2, 7, 11, 15], 9))
print(two_sum([3, 2, 4], 6))
print(two_sum([1, 2], 10))
```

**Output:**
```
(0, 1)
(1, 2)
None
```

**C5. Group anagrams** — anagrams have the same letters when sorted, so use the sorted word as the dictionary key.

```python
from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
```

**Output:**
```
[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]
```

**C6. Matrix tools** — `zip(*m)` pairs up the columns.

```python
def transpose(m):
    return [list(row) for row in zip(*m)]

def diagonal_sums(m):
    n = len(m)
    main = sum(m[i][i] for i in range(n))
    other = sum(m[i][n - 1 - i] for i in range(n))
    return main, other

m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print(transpose(m))
print(diagonal_sums(m))
```

**Output:**
```
[[1, 4, 7], [2, 5, 8], [3, 6, 9]]
(15, 15)
```

**C7. Run-length encoding** — `itertools.groupby` groups equal neighbours.

```python
import re
from itertools import groupby

def rle(s):
    return "".join(f"{ch}{len(list(group))}" for ch, group in groupby(s))

def unrle(s):
    return "".join(ch * int(n) for ch, n in re.findall(r"(\D)(\d+)", s))

encoded = rle("aaabccdddd")
print(encoded)
print(unrle(encoded))
print(unrle(encoded) == "aaabccdddd")
```

**Output:**
```
a3b1c2d4
aaabccdddd
True
```

**C8. Balanced brackets** — push opening brackets; for a closing bracket, the top of the stack must be its partner.

```python
def is_balanced(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

for s in ["()[]{}", "([)]", "((", "{[()]}"]:
    print(s, is_balanced(s))
```

**Output:**
```
()[]{} True
([)] False
(( False
{[()]} True
```

**C9. Roman numerals** — a smaller value before a larger one is subtracted (`IV` = 4).

```python
def roman_to_int(s):
    values = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    total = 0
    for i, ch in enumerate(s):
        v = values[ch]
        if i + 1 < len(s) and v < values[s[i + 1]]:
            total -= v
        else:
            total += v
    return total

print(roman_to_int("III"), roman_to_int("LVIII"), roman_to_int("MCMXCIV"))
```

**Output:**
```
3 58 1994
```

**C10. Memoised Fibonacci and the Sieve of Eratosthenes**

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

def primes_upto(n):
    sieve = [True] * (n + 1)
    sieve[:2] = [False, False]
    for i in range(2, int(n ** 0.5) + 1):
        if sieve[i]:
            for j in range(i * i, n + 1, i):
                sieve[j] = False
    return [i for i, is_prime in enumerate(sieve) if is_prime]

print(fib(50))
print(primes_upto(40))
```

**Output:**
```
12586269025
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]
```

Without `lru_cache`, `fib(50)` would make billions of repeated calls. With it, every value is computed once.

### Solutions to Part D: Problem-Solving Test

**D1. Merge intervals** — sort by start, then extend the last merged interval when the next one overlaps. Time O(n log n).

```python
def merge_intervals(intervals):
    result = []
    for start, end in sorted(intervals):
        if result and start <= result[-1][1]:
            result[-1][1] = max(result[-1][1], end)
        else:
            result.append([start, end])
    return result

print(merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]))
print(merge_intervals([[1, 4], [4, 5]]))
print(merge_intervals([]))
```

**Output:**
```
[[1, 6], [8, 10], [15, 18]]
[[1, 5]]
[]
```

**D2. Longest unique substring** — keep a window `[start, i]`. If the current character was seen inside the window, move `start` just past its last position. Time O(n).

```python
def longest_unique(s):
    last = {}
    start = best = 0
    for i, ch in enumerate(s):
        if ch in last and last[ch] >= start:
            start = last[ch] + 1
        last[ch] = i
        best = max(best, i - start + 1)
    return best

for s in ["abcabcbb", "bbbbb", "pwwkew", ""]:
    print(repr(s), longest_unique(s))
```

**Output:**
```
'abcabcbb' 3
'bbbbb' 1
'pwwkew' 3
'' 0
```

**D3. Student report** — group marks per student, compute averages, sort by `(-average, name)`.

```python
from collections import defaultdict

records = [
    ("Asha", "Maths", 90), ("Ravi", "Maths", 70), ("Asha", "Physics", 80),
    ("Ravi", "Physics", 85), ("Meena", "Maths", 78), ("Meena", "Physics", 92),
]

marks = defaultdict(list)
for student, subject, mark in records:
    marks[student].append(mark)

averages = {name: sum(m) / len(m) for name, m in marks.items()}
for name, avg in sorted(averages.items(), key=lambda kv: (-kv[1], kv[0])):
    print(f"{name:<6} {avg:6.2f}")
```

**Output:**
```
Asha    85.00
Meena   85.00
Ravi    77.50
```

**D4. LRU cache** — `OrderedDict` keeps order; `move_to_end` marks a key as most recently used, `popitem(last=False)` removes the oldest. `get` and `put` are O(1).

```python
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)
        return self.data[key]

    def put(self, key, value):
        if key in self.data:
            self.data.move_to_end(key)
        self.data[key] = value
        if len(self.data) > self.capacity:
            self.data.popitem(last=False)

cache = LRUCache(2)
cache.put(1, 1)
cache.put(2, 2)
print(cache.get(1))
cache.put(3, 3)
print(cache.get(2))
cache.put(4, 4)
print(cache.get(1), cache.get(3), cache.get(4))
```

**Output:**
```
1
-1
-1 3 4
```

**D5. Postfix calculator** — numbers are pushed; an operator pops the **right** operand first, then the left.

```python
def eval_postfix(expr):
    ops = {
        "+": lambda a, b: a + b,
        "-": lambda a, b: a - b,
        "*": lambda a, b: a * b,
        "/": lambda a, b: a / b,
    }
    stack = []
    for token in expr.split():
        if token in ops:
            if len(stack) < 2:
                raise ValueError(f"not enough operands for {token!r}")
            b = stack.pop()
            a = stack.pop()
            stack.append(ops[token](a, b))
        else:
            try:
                stack.append(float(token))
            except ValueError:
                raise ValueError(f"bad token: {token!r}") from None
    if len(stack) != 1:
        raise ValueError("bad expression")
    return stack[0]

print(eval_postfix("3 4 + 2 *"))
print(eval_postfix("5 1 2 + 4 * + 3 -"))
for bad in ["3 +", "3 4", "3 x +"]:
    try:
        eval_postfix(bad)
    except ValueError as e:
        print("ValueError:", e)
```

**Output:**
```
14.0
14.0
ValueError: not enough operands for '+'
ValueError: bad expression
ValueError: bad token: 'x'
```

Division by zero raises `ZeroDivisionError` naturally; in a real calculator you would catch it separately.

### Solutions to Part E: OOP Assessment

**E1. Shapes** — abstract base class, inheritance, `__lt__` and `__repr__`.

```python
from abc import ABC, abstractmethod
import math

class Shape(ABC):
    @abstractmethod
    def area(self): ...

    @abstractmethod
    def perimeter(self): ...

    def __lt__(self, other):
        return self.area() < other.area()

    def __repr__(self):
        return f"{type(self).__name__}(area={self.area():.2f})"

class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r ** 2

    def perimeter(self):
        return 2 * math.pi * self.r

class Rectangle(Shape):
    def __init__(self, w, h):
        self.w, self.h = w, h

    def area(self):
        return self.w * self.h

    def perimeter(self):
        return 2 * (self.w + self.h)

class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)

shapes = [Circle(1), Rectangle(2, 3), Square(2)]
print(sorted(shapes))
print(max(shapes))
print([round(s.perimeter(), 2) for s in shapes])
try:
    Shape()
except TypeError as e:
    print(e)
```

**Output:**
```
[Circle(area=3.14), Square(area=4.00), Rectangle(area=6.00)]
Rectangle(area=6.00)
[6.28, 10, 8]
Can't instantiate abstract class Shape without an implementation for abstract methods 'area', 'perimeter'
```

Why it works: `sorted()` and `max()` only need `<`, so `__lt__` is enough. `Square` reuses everything from `Rectangle` and only changes the constructor.

**E2. Library** — custom exception hierarchy plus clear rules.

```python
class LibraryError(Exception):
    pass

class BookNotAvailable(LibraryError):
    pass

class LimitReached(LibraryError):
    pass

class Book:
    def __init__(self, title):
        self.title = title
        self.available = True

class Member:
    LIMIT = 2

    def __init__(self, name):
        self.name = name
        self.borrowed = []

class Library:
    def __init__(self):
        self.books = {}

    def add(self, title):
        self.books[title] = Book(title)

    def borrow(self, member, title):
        book = self.books.get(title)
        if book is None:
            raise LibraryError(f"unknown book: {title}")
        if not book.available:
            raise BookNotAvailable(f"{title} is already borrowed")
        if len(member.borrowed) >= Member.LIMIT:
            raise LimitReached(f"{member.name} already has {Member.LIMIT} books")
        book.available = False
        member.borrowed.append(title)

    def give_back(self, member, title):
        if title not in member.borrowed:
            raise LibraryError(f"{member.name} does not have {title}")
        member.borrowed.remove(title)
        self.books[title].available = True

lib = Library()
for t in ["Python", "Algorithms", "Databases"]:
    lib.add(t)
asha, ravi = Member("Asha"), Member("Ravi")

lib.borrow(asha, "Python")
lib.borrow(asha, "Algorithms")
for who, title in [(ravi, "Python"), (asha, "Databases"), (ravi, "Networks")]:
    try:
        lib.borrow(who, title)
    except LibraryError as e:
        print(type(e).__name__ + ":", e)

lib.give_back(asha, "Python")
lib.borrow(ravi, "Python")
print(asha.borrowed, ravi.borrowed)
```

**Output:**
```
BookNotAvailable: Python is already borrowed
LimitReached: Asha already has 2 books
LibraryError: unknown book: Networks
['Algorithms'] ['Python']
```

Because the two specific exceptions inherit from `LibraryError`, one `except LibraryError` catches all of them, while callers who care can still catch the precise type.

### Solution to Part F: File Handling Assessment

```python
import csv
import json
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)

    # 1-2. write, read, count
    notes = folder / "notes.txt"
    notes.write_text("Python is fun\nFiles are easy\nPractice daily\n", encoding="utf-8")
    with open(notes, encoding="utf-8") as f:
        text = f.read()
    print("lines:", len(text.splitlines()), "words:", len(text.split()), "chars:", len(text))

    # 3. append, read last line
    with open(notes, "a", encoding="utf-8") as f:
        f.write("Never stop learning\n")
    print("last line:", notes.read_text(encoding="utf-8").splitlines()[-1])

    # 4. JSON round trip
    data = {"name": "Asha", "skills": ["python", "sql"], "year": 2}
    json_path = folder / "data.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
    with open(json_path, encoding="utf-8") as f:
        loaded = json.load(f)
    print("json equal:", loaded == data)

    # 5. CSV round trip
    csv_path = folder / "students.csv"
    rows = [{"name": "Asha", "mark": 88}, {"name": "Ravi", "mark": 72}, {"name": "Meena", "mark": 95}]
    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["name", "mark"])
        writer.writeheader()
        writer.writerows(rows)
    with open(csv_path, newline="", encoding="utf-8") as f:
        marks = [int(row["mark"]) for row in csv.DictReader(f)]
    print("average:", sum(marks) / len(marks))

    # 6. pathlib listing
    print([p.name for p in sorted(folder.iterdir()) if p.suffix in {".txt", ".csv"}])

    # 7. missing file
    try:
        (folder / "missing.txt").read_text()
    except FileNotFoundError:
        print("missing.txt not found")
```

**Output:**
```
lines: 3 words: 8 chars: 44
last line: Never stop learning
json equal: True
average: 85.0
['notes.txt', 'students.csv']
missing.txt not found
```

Key points: always pass `encoding="utf-8"`; use `newline=""` for CSV; the temporary folder and its files are deleted automatically at the end of the `with` block, so the program leaves nothing behind.

### Solution to Part G: Database Assessment

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")
conn.executescript("""
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE courses  (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE enrollments (
    student_id INTEGER NOT NULL REFERENCES students(id),
    course_id  INTEGER NOT NULL REFERENCES courses(id),
    marks      INTEGER CHECK (marks BETWEEN 0 AND 100),
    PRIMARY KEY (student_id, course_id)
);
""")
conn.executemany("INSERT INTO students VALUES (?, ?)",
                 [(1, "Asha"), (2, "Ravi"), (3, "Meena"), (4, "Neha")])
conn.executemany("INSERT INTO courses VALUES (?, ?)", [(1, "Python"), (2, "SQL")])
conn.executemany("INSERT INTO enrollments VALUES (?, ?, ?)",
                 [(1, 1, 90), (1, 2, 80), (2, 1, 60), (2, 2, 65), (3, 1, 50)])
conn.commit()   # save the set-up data; a later rollback must not undo it

print("-- JOIN")
for row in conn.execute("""
    SELECT s.name, c.title, e.marks
    FROM enrollments e
    JOIN students s ON s.id = e.student_id
    JOIN courses  c ON c.id = e.course_id
    ORDER BY s.name, c.title"""):
    print(row)

print("-- GROUP BY")
for row in conn.execute("""
    SELECT c.title, ROUND(AVG(e.marks), 2)
    FROM enrollments e JOIN courses c ON c.id = e.course_id
    GROUP BY c.id ORDER BY c.title"""):
    print(row)

print("-- HAVING average > 70")
print(conn.execute("""
    SELECT c.title, ROUND(AVG(e.marks), 2)
    FROM enrollments e JOIN courses c ON c.id = e.course_id
    GROUP BY c.id HAVING AVG(e.marks) > 70""").fetchall())

print("-- no enrollment")
print(conn.execute("""
    SELECT s.name FROM students s
    LEFT JOIN enrollments e ON e.student_id = s.id
    WHERE e.student_id IS NULL""").fetchall())

print("-- transaction rollback")
print("enrollments before:", conn.execute("SELECT COUNT(*) FROM enrollments").fetchone()[0])
try:
    with conn:
        conn.execute("INSERT INTO enrollments VALUES (4, 1, 70)")
        conn.execute("INSERT INTO enrollments VALUES (4, 2, 150)")
except sqlite3.IntegrityError as e:
    print("rolled back:", e)
print("enrollments after:", conn.execute("SELECT COUNT(*) FROM enrollments").fetchone()[0])
print("rows for Neha:", conn.execute("SELECT COUNT(*) FROM enrollments WHERE student_id = 4").fetchone()[0])

print("-- SQL injection")
evil = "' OR '1'='1"
unsafe_sql = f"SELECT * FROM students WHERE name = '{evil}'"   # NEVER do this
print("unsafe query returns", len(conn.execute(unsafe_sql).fetchall()), "rows")
print("safe query returns", conn.execute("SELECT * FROM students WHERE name = ?", (evil,)).fetchall())
conn.close()
```

**Output:**
```
-- JOIN
('Asha', 'Python', 90)
('Asha', 'SQL', 80)
('Meena', 'Python', 50)
('Ravi', 'Python', 60)
('Ravi', 'SQL', 65)
-- GROUP BY
('Python', 66.67)
('SQL', 72.5)
-- HAVING average > 70
[('SQL', 72.5)]
-- no enrollment
[('Neha',)]
-- transaction rollback
enrollments before: 5
rolled back: CHECK constraint failed: marks BETWEEN 0 AND 100
enrollments after: 5
rows for Neha: 0
-- SQL injection
unsafe query returns 4 rows
safe query returns []
```

The unsafe query turned the input into extra SQL (`OR '1'='1'` is always true), so it returned **every** row. The `?` version treated the same text as a plain name that matches nobody. The `with conn:` block commits on success and rolls back **both** inserts when one fails, so Neha has no partial data (even her first, valid row is gone). Notice the `conn.commit()` after the set-up inserts: `rollback()` undoes everything since the **last commit**, so without that line the rollback would also have erased the students, courses and enrollments inserted earlier. Always commit the data you want to keep.

### Solution to Part H: API Assessment

```python
import json
import time
from urllib.parse import urlencode

RESPONSE = '{"id": 7, "name": "Asha", "email": "asha@example.com", "address": {"city": "Pune"}}'
NO_CITY = '{"id": 8, "name": "Ravi"}'

def parse_user(text):
    data = json.loads(text)
    return {"id": data["id"], "name": data["name"],
            "city": data.get("address", {}).get("city", "unknown")}

def build_url(base, **params):
    return f"{base}?{urlencode(params)}"

def explain_status(code):
    messages = {
        200: "OK: the request worked.",
        201: "Created: the new item was saved.",
        400: "Bad request: check the data you sent.",
        401: "Unauthorized: log in or check your API key.",
        404: "Not found: check the URL or the id.",
        500: "Server error: not your fault, try again later.",
    }
    return messages.get(code, f"Unexpected status {code}.")

def retry(func, attempts=3, delay=0):
    for attempt in range(1, attempts + 1):
        try:
            return func()
        except ConnectionError as e:
            print(f"attempt {attempt} failed: {e}")
            if attempt == attempts:
                raise
            time.sleep(delay)

print(parse_user(RESPONSE))
print(parse_user(NO_CITY))
print(build_url("https://api.example.com/search", q="python tips", page=2, lang="en"))
for code in (200, 404, 418):
    print(code, "->", explain_status(code))

calls = {"n": 0}
def flaky():
    calls["n"] += 1
    if calls["n"] < 3:
        raise ConnectionError("network down")
    return "OK after retries"

print(retry(flaky))

def always_fail():
    raise ConnectionError("still down")

try:
    retry(always_fail, attempts=2)
except ConnectionError as e:
    print("gave up:", e)
```

**Output:**
```
{'id': 7, 'name': 'Asha', 'city': 'Pune'}
{'id': 8, 'name': 'Ravi', 'city': 'unknown'}
https://api.example.com/search?q=python+tips&page=2&lang=en
200 -> OK: the request worked.
404 -> Not found: check the URL or the id.
418 -> Unexpected status 418.
attempt 1 failed: network down
attempt 2 failed: network down
OK after retries
attempt 1 failed: still down
attempt 2 failed: still down
gave up: still down
```

**Testing `get_user_name` without the internet (`unittest.mock`)**

```python
import io
import unittest
from unittest.mock import MagicMock, patch

import requests

def get_user_name(user_id):
    response = requests.get(f"https://api.example.com/users/{user_id}", timeout=5)
    response.raise_for_status()
    return response.json()["name"]

class TestGetUserName(unittest.TestCase):
    @patch("requests.get")
    def test_success(self, mock_get):
        mock_get.return_value = MagicMock()
        mock_get.return_value.json.return_value = {"name": "Asha"}
        self.assertEqual(get_user_name(7), "Asha")
        mock_get.assert_called_once_with("https://api.example.com/users/7", timeout=5)

    @patch("requests.get")
    def test_http_error(self, mock_get):
        mock_get.return_value.raise_for_status.side_effect = requests.HTTPError("404")
        with self.assertRaises(requests.HTTPError):
            get_user_name(999)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestGetUserName)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests run:", result.testsRun, "| all passed:", result.wasSuccessful())
```

**Output:**
```
tests run: 2 | all passed: True
```

`patch("requests.get")` swaps the real network function for a fake one during the test, so the test is fast, free and repeatable, and it checks both the success path and the error path.

### Solutions to Part I: Debugging Assessment

**I1. IndexError** — `range(len(scores) + 1)` goes one step too far; valid indexes are `0 … len-1`. Best fix: loop over the items directly.

```python
scores = [70, 80, 90]
for score in scores:
    print(score)
```

**Output:**
```
70
80
90
```

**I2. Removing while iterating** — removing items shifts the remaining ones, so the loop skips elements. Build a **new** list instead.

```python
nums = [2, 4, 6, 1]
nums = [n for n in nums if n % 2 != 0]
print(nums)
```

**Output:**
```
[1]
```

**I3. TypeError** — `str + int` is not allowed. Convert, or use an f-string.

```python
total = 5
print("Total: " + str(total))
print(f"Total: {total}")
```

**Output:**
```
Total: 5
Total: 5
```

**I4. Shared class attribute** — `items = []` in the class body is **one** list shared by all carts. Create it per object in `__init__`.

```python
class Cart:
    def __init__(self):
        self.items = []

    def add(self, item):
        self.items.append(item)

a, b = Cart(), Cart()
a.add("pen")
print(a.items, b.items)
```

**Output:**
```
['pen'] []
```

**I5. ZeroDivisionError** — an empty list has length 0. Decide what an empty input should mean and handle it.

```python
def average(nums):
    if not nums:
        return 0.0
    return sum(nums) / len(nums)

print(average([]), average([2, 4]))
```

**Output:**
```
0.0 3.0
```

**I6. Late-binding closure** — every lambda looks up `i` when it is **called**, after the loop ended (`i == 2`). Bind the current value with a default argument.

```python
funcs = [lambda i=i: i for i in range(3)]
print([f() for f in funcs])
```

**Output:**
```
[0, 1, 2]
```

**General debugging routine:** (1) read the *last line* of the traceback, (2) find the line number, (3) print the values involved, (4) form a hypothesis, (5) fix one thing, (6) re-run, (7) add a test so the bug cannot return.

### Model Answers to Part J: Final Project Review (Expense Tracker example)

1. **Problem:** it lets a person record, edit, search, summarise and export daily expenses from a terminal.
2. **SQLite:** it is built into Python, needs no server, stores everything in one file and supports SQL queries and transactions.
3. **Validation:** separate `validators.py` functions check amount, date and category and raise `ValueError` with clear messages; the database also has `CHECK` and `NOT NULL` constraints.
4. **Missing database:** SQLite creates the file and the table automatically on first run (`CREATE TABLE IF NOT EXISTS`).
5. **Testing:** 30 `pytest` tests use `:memory:` databases and temporary folders; run them with `pytest -q`.
6. **Hardest bug:** a good answer names a *real* bug you met, how you reproduced it, and the test you added afterwards.
7. **10,000 rows:** listing would be slow if everything was printed; add `LIMIT`/paging and an index on the date column.
8. **Next improvements:** budgets with alerts, monthly charts, import from CSV, a web or GUI front end.
9. **Running it:** clone, create a virtual environment, `pip install -r requirements.txt`, run `python main.py`.
10. **Concepts used:** functions, dicts, exceptions, file I/O (CSV), `sqlite3`, modules, `datetime`, decorators or context managers, `pytest`, `venv`, Git.

**How to present a project in an interview (4 sentences):** *what* it is, *why* you built it, *how* it is designed (one sentence on layers), and *one challenge* you solved with the result. Practise saying this in under 60 seconds.

---

## 30.16 Day 30 Common Mistakes

| Mistake | Better habit |
|---|---|
| Opening the answer key too early | Struggle for 10–15 minutes first; effort is what builds memory. |
| Only reading the solutions | Type and run every solution, then change it (new input, new feature). |
| Memorising code | Learn the **pattern** (two pointers, dictionary count, stack, sliding window). |
| Skipping edge cases | Always test empty input, one item, duplicates, negatives and very large input. |
| Writing code before understanding the problem | Restate the problem, write 2–3 examples, then code. |
| Not stating complexity | After the code say "time O(n log n), space O(n)" and why. |
| Ignoring weak areas | Note every question you missed and revise that day tomorrow. |

## 30.17 Day 30 Revision Summary

- The assessment covers **every week**: basics, data structures, functions, files, OOP, databases, APIs, debugging, projects.
- Good answers are **correct, simple and explained**; in interviews think aloud.
- Strong habits: read errors from the bottom, test edge cases, use the right data structure (set for membership, dict for counting, stack for matching, `deque` for queues), write tests, keep functions small.
- Your score is a **map**, not a judgement: every missed question points to the day you should revise.

## 30.18 Day 30 Daily Quiz

1. Which data structure gives O(1) average membership tests? (set or dict)
2. Which structure is best for matching brackets? (stack)
3. What does `finally` guarantee? (it runs whether or not an exception occurred)
4. How do you prevent SQL injection? (parameterized queries with `?`)
5. What do you use so that a test does not call the real internet? (`unittest.mock.patch`)
6. What should you read first in a traceback? (the last line, then the line number)

## 30.19 Day 30 Checkpoint Test

1. Without notes, write a function that returns the most frequent word in a sentence.
2. Without notes, write a class `Account` with `deposit`, `withdraw` and a custom `InsufficientFunds` exception.
3. Explain in 60 seconds the project you built on Day 29.
4. List three topics you will revise again and when.

## 30.20 Expected Learning Outcome

After Day 30 you have **proved** your skills across the whole 30-day syllabus: you can write, read, test and debug Python programs; build and document a complete project; explain your choices in an interview; and you know exactly which topics still need practice and what to learn next.

---

# FINAL REFERENCE CHAPTERS

> These chapters are for **quick look-up and revision**. They repeat what you learned in Days 1–30 in compact form. Every expression marked `# ->` and every table example in Chapters A, B and C was executed in Python 3.13 and the result shown is the real result.

---

# CHAPTER A: COMPLETE PYTHON CHEAT SHEET

## A.1 Running Python

```bash
python --version              # show the version
python                        # interactive mode (REPL), exit with exit()
python script.py              # run a file
python -m venv .venv          # create a virtual environment
python -m pytest -q           # run tests
python -m pip install requests
```

## A.2 Variables, Types and Conversion

| Type | Example | Mutable? | Notes |
|---|---|---|---|
| `int` | `42` | No | Unlimited size |
| `float` | `3.14` | No | Binary floating point (small rounding errors) |
| `complex` | `2 + 3j` | No | Rarely used |
| `bool` | `True`, `False` | No | Subclass of `int` |
| `str` | `"hello"` | No | Unicode text |
| `NoneType` | `None` | No | "no value" |
| `list` | `[1, 2]` | **Yes** | Ordered, allows duplicates |
| `tuple` | `(1, 2)` | No | Ordered, fixed |
| `set` | `{1, 2}` | **Yes** | Unique items, unordered |
| `frozenset` | `frozenset({1})` | No | Immutable set |
| `dict` | `{"a": 1}` | **Yes** | Key → value, keys unique and hashable |
| `bytes` | `b"hi"` | No | Raw bytes |

```python
int("42")  # -> 42
int(3.99)  # -> 3
int("1010", 2)  # -> 10
float("3.5")  # -> 3.5
str(10)  # -> '10'
bool("")  # -> False
bool("0")  # -> True
bool([])  # -> False
list("abc")  # -> ['a', 'b', 'c']
tuple([1, 2])  # -> (1, 2)
set([1, 1, 2])  # -> {1, 2}
dict([("a", 1)])  # -> {'a': 1}
type(3.0)  # -> <class 'float'>
isinstance(True, int)  # -> True
```

**Falsy values:** `0`, `0.0`, `""`, `[]`, `()`, `{}`, `set()`, `None`, `False`. Everything else is truthy.

## A.3 Operators

| Group | Operators |
|---|---|
| Arithmetic | `+  -  *  /  //  %  **` |
| Comparison | `==  !=  <  >  <=  >=` (can be chained: `1 < x < 10`) |
| Logical | `and  or  not` (short-circuit) |
| Assignment | `=  +=  -=  *=  /=  //=  %=  **=` |
| Membership | `in  not in` |
| Identity | `is  is not` |
| Bitwise | `&  \|  ^  ~  <<  >>` |

**Precedence (high → low):** `**`, unary `-`, `* / // %`, `+ -`, comparisons / `in` / `is`, `not`, `and`, `or`.

```python
7 // 2  # -> 3
-7 // 2  # -> -4
7 % 3  # -> 1
2 ** 10  # -> 1024
divmod(17, 5)  # -> (3, 2)
round(2.5)  # -> 2
round(3.5)  # -> 4
1 < 2 < 3  # -> True
"a" in "cat"  # -> True
not (True and False)  # -> True
0 or "default"  # -> 'default'
5 & 3  # -> 1
5 | 3  # -> 7
5 ^ 3  # -> 6
1 << 4  # -> 16
```

## A.4 Strings

```python
s = "Hello, World"
len(s)  # -> 12
s.upper()  # -> 'HELLO, WORLD'
s[0]  # -> 'H'
s[-1]  # -> 'd'
s[7:]  # -> 'World'
s[::-1]  # -> 'dlroW ,olleH'
s.replace("l", "L", 1)  # -> 'HeLlo, World'
s.split(", ")  # -> ['Hello', 'World']
"-".join(["a", "b"])  # -> 'a-b'
s.find("World")  # -> 7
s.startswith("Hell")  # -> True
"  pad ".strip()  # -> 'pad'
"py" * 3  # -> 'pypypy'
```

**Formatting (f-strings):** `f"{value:format}"`

```python
f"{3.14159:.2f}"  # -> '3.14'
f"{42:>6}"  # -> '    42'
f"{'hi':^6}|"  # -> '  hi  |'
f"{1234567:,}"  # -> '1,234,567'
f"{0.256:.1%}"  # -> '25.6%'
f"{5:03d}"  # -> '005'
f"{255:#x}"  # -> '0xff'
f"{255:b}"  # -> '11111111'
```

| Spec | Meaning |
|---|---|
| `:.2f` | 2 decimals |
| `:>8` / `:<8` / `:^8` | right / left / centre in width 8 |
| `:08.3f` | zero-pad, width 8, 3 decimals |
| `:,` | thousands separator |
| `:%` / `:.1%` | percentage |
| `:x`, `:b`, `:o` | hex, binary, octal |
| `{x!r}` | use `repr(x)` |
| `{x=}` | debug: prints `x=value` |

## A.5 Lists

```python
nums = [5, 2, 9, 1]
nums[1:3]  # -> [2, 9]
nums[-1]  # -> 1
sorted(nums)  # -> [1, 2, 5, 9]
sorted(nums, reverse=True)  # -> [9, 5, 2, 1]
nums + [7]  # -> [5, 2, 9, 1, 7]
nums * 2  # -> [5, 2, 9, 1, 5, 2, 9, 1]
nums.index(9)  # -> 2
nums.count(5)  # -> 1
(max(nums), min(nums), sum(nums))  # -> (9, 1, 17)
list(reversed(nums))  # -> [1, 9, 2, 5]
[x * 2 for x in nums if x > 2]  # -> [10, 18]
[[0] * 2 for _ in range(2)]  # -> [[0, 0], [0, 0]]
```

## A.6 Tuples, Sets and Dictionaries

```python
point = (3, 4)
x, y = point
x + y  # -> 7
a, b = {1, 2, 3}, {3, 4}
a | b  # -> {1, 2, 3, 4}
a & b  # -> {3}
a - b  # -> {1, 2}
a ^ b  # -> {1, 2, 4}
a <= {1, 2, 3, 4}  # -> True
d = {"a": 1, "b": 2}
d["a"]  # -> 1
d.get("z", 0)  # -> 0
list(d.items())  # -> [('a', 1), ('b', 2)]
{**d, "c": 3}  # -> {'a': 1, 'b': 2, 'c': 3}
{k: v * 10 for k, v in d.items()}  # -> {'a': 10, 'b': 20}
sorted(d, key=d.get, reverse=True)  # -> ['b', 'a']
{x % 3 for x in range(10)}  # -> {0, 1, 2}
```

## A.7 Control Flow

```python
if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
else:
    grade = "C"

label = "pass" if score >= 40 else "fail"      # conditional expression

for i in range(5):            # 0..4
    if i == 2:
        continue              # skip this round
    if i == 4:
        break                 # leave the loop
else:
    print("no break happened")  # loop-else runs only when no break

while True:
    answer = input("Type q to quit: ")
    if answer == "q":
        break

for index, value in enumerate(["a", "b"], start=1):
    print(index, value)

for left, right in zip([1, 2], ["x", "y"]):
    print(left, right)

match command:                # Python 3.10+
    case "start":
        print("starting")
    case "stop" | "quit":
        print("stopping")
    case _:
        print("unknown")
```

## A.8 Functions

```python
def greet(name, greeting="Hello", *args, sep="-", **kwargs):
    """One-line summary of what the function does."""
    return f"{greeting}, {name}!"

def stats(numbers):
    return min(numbers), max(numbers)       # returns a tuple

low, high = stats([3, 1, 2])

square = lambda x: x * x                    # small anonymous function
sorted(["bb", "a"], key=len)                # key function

def outer():
    count = 0
    def inner():
        nonlocal count                      # modify the enclosing variable
        count += 1
        return count
    return inner

def decorator(func):
    def wrapper(*args, **kwargs):
        print("before")
        result = func(*args, **kwargs)
        print("after")
        return result
    return wrapper

@decorator
def hello():
    return "hi"
```

**Parameter order:** positional → default → `*args` → keyword-only → `**kwargs`. Never use a mutable default (`def f(x, items=[])`); use `None` and create the list inside.

## A.9 Comprehensions, Generators and Iterators

```python
squares = [x * x for x in range(10) if x % 2 == 0]
lookup = {word: len(word) for word in ["a", "bb"]}
unique = {c.lower() for c in "AaBb"}
total = sum(x * x for x in range(1000))      # generator expression: no list in memory

def countdown(n):
    while n > 0:
        yield n                              # generator function
        n -= 1

it = iter([1, 2, 3])
first = next(it)
second = next(it, None)                      # default instead of StopIteration
```

## A.10 Exceptions

```python
try:
    value = int(text)
    result = 10 / value
except ValueError:
    print("not a number")
except ZeroDivisionError as error:
    print("cannot divide:", error)
except (KeyError, IndexError):
    print("missing item")
else:
    print("success, no exception")           # runs only if no exception
finally:
    print("always runs")                     # clean-up

class AppError(Exception):                   # custom exception
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise AppError("insufficient funds")
    return balance - amount

try:
    withdraw(10, 50)
except AppError as error:
    raise RuntimeError("withdraw failed") from error   # exception chaining
```

## A.11 Files, JSON and CSV

```python
from pathlib import Path
import csv
import json

with open("notes.txt", "w", encoding="utf-8") as f:     # "r", "w", "a", "x", "rb", "wb"
    f.write("line 1\n")

with open("notes.txt", encoding="utf-8") as f:
    for line in f:                                       # reads one line at a time
        print(line.rstrip())

path = Path("data") / "report.txt"
path.parent.mkdir(parents=True, exist_ok=True)
path.write_text("hello", encoding="utf-8")
print(path.exists(), path.suffix, path.stem, path.name)

with open("data.json", "w", encoding="utf-8") as f:
    json.dump({"name": "Asha"}, f, indent=2)
with open("data.json", encoding="utf-8") as f:
    data = json.load(f)

with open("rows.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "mark"])
    writer.writeheader()
    writer.writerow({"name": "Asha", "mark": 90})
with open("rows.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
```

## A.12 Object-Oriented Programming

```python
from abc import ABC, abstractmethod
from dataclasses import dataclass

class Animal(ABC):
    species_count = 0                         # class attribute (shared)

    def __init__(self, name):
        self.name = name                      # instance attribute
        self._age = 0                         # "protected" by convention
        Animal.species_count += 1

    @abstractmethod
    def speak(self): ...

    @property
    def age(self):
        return self._age

    @age.setter
    def age(self, value):
        if value < 0:
            raise ValueError("age cannot be negative")
        self._age = value

    @classmethod
    def from_string(cls, text):               # alternative constructor
        return cls(text.strip())

    @staticmethod
    def is_valid_name(name):                  # no self / cls needed
        return name.isalpha()

    def __str__(self):                        # for print()
        return f"{type(self).__name__}({self.name})"

    def __repr__(self):                       # for debugging
        return f"{type(self).__name__}({self.name!r})"

class Dog(Animal):
    def speak(self):
        return "Woof"

@dataclass
class Point:
    x: int
    y: int = 0

p = Point(1)
print(p, Dog("Rex").speak(), isinstance(p, Point))
```

| Dunder method | Triggered by |
|---|---|
| `__init__` | creating an object |
| `__str__`, `__repr__` | `str(x)` / `print(x)`, `repr(x)` |
| `__len__` | `len(x)` |
| `__getitem__` | `x[i]` |
| `__iter__`, `__next__` | `for ... in x`, `next(x)` |
| `__eq__`, `__lt__` | `==`, `<` (and sorting) |
| `__add__` | `x + y` |
| `__call__` | `x()` |
| `__enter__`, `__exit__` | `with x:` |
| `__contains__` | `item in x` |

## A.13 Modules and the Standard Library

```python
import math
from collections import Counter, defaultdict, deque
```

```python
import math
math.sqrt(16)  # -> 4.0
math.ceil(2.1)  # -> 3
math.floor(-2.1)  # -> -3
math.gcd(12, 18)  # -> 6
math.isclose(0.1 + 0.2, 0.3)  # -> True
from collections import Counter, deque
Counter("banana").most_common(1)  # -> [('a', 3)]
list(deque([1, 2, 3], maxlen=2))  # -> [2, 3]
import itertools
list(itertools.islice(itertools.count(1), 3))  # -> [1, 2, 3]
list(itertools.permutations("ab"))  # -> [('a', 'b'), ('b', 'a')]
from datetime import date
(date(2026, 12, 25) - date(2026, 12, 15)).days  # -> 10
date(2026, 12, 15).strftime("%d %b %Y")  # -> '15 Dec 2026'
import json
json.dumps({"a": [1, 2]})  # -> '{"a": [1, 2]}'
json.loads('{"x": 1}')  # -> {'x': 1}
import re
re.findall(r"\d+", "a1b22c333")  # -> ['1', '22', '333']
re.sub(r"\s+", " ", "a   b \n c")  # -> 'a b c'
bool(re.fullmatch(r"[A-Z]\w+", "Python"))  # -> True
```

| Module | Use it for |
|---|---|
| `math`, `random`, `statistics` | maths, random numbers, mean / median |
| `datetime`, `time` | dates, times, delays |
| `os`, `pathlib`, `shutil` | files, folders, copying |
| `sys`, `argparse` | arguments, exit codes, command-line tools |
| `json`, `csv` | data files |
| `collections`, `itertools`, `functools` | `Counter`, `deque`, `groupby`, `lru_cache` |
| `re` | regular expressions |
| `sqlite3` | embedded database |
| `urllib`, `http.server` | URLs, simple web server |
| `logging` | log messages instead of `print` |
| `unittest`, `pdb`, `timeit` | testing, debugging, timing |
| `threading`, `multiprocessing`, `asyncio` | concurrency |
| `typing`, `dataclasses`, `abc`, `enum` | type hints, data classes, abstract classes, enumerations |

## A.14 SQLite and HTTP in Five Lines Each

```python
import sqlite3

conn = sqlite3.connect("app.db")                       # or ":memory:"
conn.execute("CREATE TABLE IF NOT EXISTS t (id INTEGER PRIMARY KEY, name TEXT NOT NULL)")
with conn:                                             # commit on success, rollback on error
    conn.execute("INSERT INTO t (name) VALUES (?)", ("Asha",))   # ALWAYS use ? placeholders
rows = conn.execute("SELECT id, name FROM t WHERE name = ?", ("Asha",)).fetchall()
conn.close()
```

```python
import requests                                        # pip install requests

response = requests.get("https://api.example.com/items", params={"page": 1}, timeout=10)
response.raise_for_status()                            # raises for 4xx / 5xx
data = response.json()
created = requests.post("https://api.example.com/items", json={"name": "pen"}, timeout=10)
```

| HTTP verb | Meaning | Typical status |
|---|---|---|
| GET | read | 200 |
| POST | create | 201 |
| PUT / PATCH | replace / update | 200 |
| DELETE | remove | 200 or 204 |

## A.15 Command-Line Cheat Sheet

```bash
# virtual environment
python -m venv .venv
source .venv/bin/activate          # Linux / macOS
.venv\Scripts\activate             # Windows
pip install requests pytest
pip freeze > requirements.txt
pip install -r requirements.txt
deactivate

# Git
git init
git status
git add .
git commit -m "Describe the change"
git log --oneline
git switch -c feature-name          # new branch
git switch main
git merge feature-name
git remote add origin https://github.com/USER/REPO.git
git push -u origin main
git pull
git clone https://github.com/USER/REPO.git

# tests
pytest -q                           # quiet
pytest -x                           # stop at first failure
pytest -k "name"                    # run matching tests
```

## A.16 Style (PEP 8) and Good Habits

- 4 spaces per indent; lines up to about 79–88 characters.
- `snake_case` for variables and functions, `PascalCase` for classes, `UPPER_CASE` for constants.
- One import per line; order: standard library, third-party, your own.
- Write docstrings for modules, classes and public functions.
- Use `with` for files, connections and locks.
- Compare with `None` using `is`; compare values using `==`.
- Prefer `enumerate`, `zip`, comprehensions and `Counter` over index juggling.
- Never use a bare `except:`; never put secrets (passwords, keys) in code.

## A.17 Complexity of Common Operations

| Operation | list | dict / set | deque |
|---|---|---|---|
| Access by index / key | O(1) | O(1) average | O(n) in the middle |
| Search (`in`) | O(n) | O(1) average | O(n) |
| Append at end | O(1) | O(1) average (add) | O(1) |
| Insert / delete at front | **O(n)** | n/a | **O(1)** |
| Sort | O(n log n) | n/a | n/a |

---

# CHAPTER B: IMPORTANT BUILT-IN FUNCTIONS REFERENCE

Built-in functions are always available; no `import` is needed. The tables show the result of each example.

## B.1 Numbers and Maths

| Function | What it does | Example | Result |
|---|---|---|---|
| `abs(x)` | Absolute value | `abs(-5)` | `5` |
| `divmod(a, b)` | Quotient and remainder | `divmod(17, 5)` | `(3, 2)` |
| `pow(a, b[, mod])` | Power (optionally modulo) | `pow(2, 10, 1000)` | `24` |
| `round(x[, n])` | Round (ties go to the even number) | `round(3.14159, 2)` | `3.14` |
| `sum(it[, start])` | Add items | `sum([1, 2, 3], 10)` | `16` |
| `min(...)` | Smallest | `min([3, 1, 2], default=0)` | `1` |
| `max(it, key=f)` | Largest, optionally by a key | `max(["bb", "a", "ccc"], key=len)` | `'ccc'` |
| `bin(n)` | Binary string | `bin(10)` | `'0b1010'` |
| `hex(n)` | Hexadecimal string | `hex(255)` | `'0xff'` |
| `oct(n)` | Octal string | `oct(8)` | `'0o10'` |
| `int(x, base)` | Convert to integer | `int("ff", 16)` | `255` |
| `float(x)` | Convert to float | `float("1e3")` | `1000.0` |
| `complex(a, b)` | Complex number | `complex(1, 2)` | `(1+2j)` |

## B.2 Sequences, Iteration and Functional Tools

| Function | What it does | Example | Result |
|---|---|---|---|
| `len(x)` | Number of items | `len("abc")` | `3` |
| `range(a, b, step)` | Number sequence | `list(range(2, 10, 3))` | `[2, 5, 8]` |
| `enumerate(it, start)` | Index + value pairs | `list(enumerate("ab", start=1))` | `[(1, 'a'), (2, 'b')]` |
| `zip(a, b)` | Pair items (stops at the shortest) | `list(zip([1, 2], "ab"))` | `[(1, 'a'), (2, 'b')]` |
| `reversed(seq)` | Reverse iterator | `list(reversed([1, 2, 3]))` | `[3, 2, 1]` |
| `sorted(it, key, reverse)` | New sorted list | `sorted(["b", "A", "c"], key=str.lower)` | `['A', 'b', 'c']` |
| `map(f, it)` | Apply a function to each item | `list(map(str.upper, ["a", "b"]))` | `['A', 'B']` |
| `filter(f, it)` | Keep items where `f` is true (`None` = truthy) | `list(filter(None, [0, 1, "", 2]))` | `[1, 2]` |
| `all(it)` | True if every item is truthy | `all([])` | `True` |
| `any(it)` | True if any item is truthy | `any([0, "", None])` | `False` |
| `iter(x)` / `next(it)` | Manual iteration | `it = iter([1, 2]); next(it)` | `1` |
| `next(it, default)` | Avoid `StopIteration` | `next(iter([]), "end")` | `'end'` |
| `slice(a, b)` | Slice object | `[10, 20, 30, 40][slice(1, 3)]` | `[20, 30]` |
| `sum` with generator | Memory-friendly total | `sum(x * x for x in range(4))` | `14` |

## B.3 Types, Objects and Introspection

| Function | What it does | Example | Result |
|---|---|---|---|
| `type(x)` | The type of an object | `type(3)` | `<class 'int'>` |
| `isinstance(x, T)` | Is `x` an instance of `T` (or a subclass)? | `isinstance(3, (int, float))` | `True` |
| `issubclass(A, B)` | Is class `A` a subclass of `B`? | `issubclass(bool, int)` | `True` |
| `callable(x)` | Can `x` be called? | `callable(len)` | `True` |
| `hasattr(o, "n")` | Does the attribute exist? | `hasattr("a", "upper")` | `True` |
| `getattr(o, "n", d)` | Read an attribute (with default) | `class P: x = 1; getattr(P, "x")` | `1` |
| `repr(x)` | Developer-friendly text | `repr("a")` | `"'a'"` |
| `chr(n)` / `ord(c)` | Code point ↔ character | `chr(65)` | `'A'` |
| `ord(c)` | Character → code point | `ord("a")` | `97` |
| `format(x, spec)` | Format a value | `format(255, "b")` | `'11111111'` |
| `eval(text)` | Evaluate an expression (**dangerous with untrusted text**) | `eval("2 + 3 * 4")` | `14` |
| `bool(x)` | Truth value | `bool([])` | `False` |
| `frozenset(it)` | Immutable set | `frozenset([1, 1, 2])` | `frozenset({1, 2})` |
| `bytes(s, enc)` | Text → bytes | `bytes("hi", "utf-8")` | `b'hi'` |
| `bytearray(b)` | Mutable bytes | `bytearray(b"ab")` | `bytearray(b'ab')` |

## B.4 Functions Without a Short Example

| Function | Purpose |
|---|---|
| `print(*values, sep, end, file)` | Show output |
| `input(prompt)` | Read a line of text (always returns `str`) |
| `open(file, mode, encoding)` | Open a file (use with `with`) |
| `help(x)` / `dir(x)` | Documentation / list of attributes of an object |
| `id(x)` | Identity (memory address in CPython) of an object |
| `hash(x)` | Hash value of a hashable object (used by dict / set) |
| `vars(x)` / `globals()` / `locals()` | Dictionaries of attributes / global names / local names |
| `setattr(o, "n", v)` / `delattr(o, "n")` | Set / delete an attribute by name |
| `super()` | Access the parent class |
| `property`, `staticmethod`, `classmethod` | Decorators used inside classes |
| `exec(code)` / `compile(src, ...)` | Run / compile Python source (avoid with untrusted text) |
| `object` | The base class of all classes |
| `memoryview(b)` | View binary data without copying |
| `ascii(x)` | Like `repr`, but escapes non-ASCII characters |
| `breakpoint()` | Start the debugger (`pdb`) at this line |
| `aiter()` / `anext()` | Asynchronous iteration helpers |
| `__import__(name)` | Low-level import (use `import` or `importlib` instead) |

## B.5 Five Patterns to Remember

```python
# 1. Count and rank
words = ["a", "b", "a", "c", "a", "b"]
ranking = sorted(set(words), key=words.count, reverse=True)

# 2. Pair names with values
scores = dict(zip(["Asha", "Ravi"], [90, 75]))

# 3. Index and value in one loop
for i, w in enumerate(words, start=1):
    pass

# 4. Test a whole collection
all_positive = all(n > 0 for n in [1, 2, 3])

# 5. Default for an empty collection
best = max([], default=None)
```

---

# CHAPTER C: STRING, LIST, DICTIONARY AND SET METHODS REFERENCE

> **How to read:** each row shows a **method**, what it does, an **example** and the **real result**. Where an example has several statements separated by `;`, the last one is the value shown.
>
> **Very important:** strings and tuples are **immutable**, so their methods return **new** values. Many list, dict and set methods **change the object in place and return `None`**. Writing `nums = nums.sort()` is a classic mistake: it stores `None`.

## C.1 String Methods (`str`)

### Case and testing

| Method | What it does | Example | Result |
|---|---|---|---|
| `capitalize()` | First letter upper, rest lower | `"hello WORLD".capitalize()` | `'Hello world'` |
| `title()` | First letter of each word upper | `"hello world".title()` | `'Hello World'` |
| `upper()` | All upper | `"abc".upper()` | `'ABC'` |
| `lower()` | All lower | `"ABC".lower()` | `'abc'` |
| `casefold()` | Aggressive lower for comparisons | `"Straße".casefold()` | `'strasse'` |
| `swapcase()` | Swap upper and lower | `"Hello".swapcase()` | `'hELLO'` |
| `isupper()` | All cased letters upper? | `"ABC".isupper()` | `True` |
| `islower()` | All cased letters lower? | `"abc".islower()` | `True` |
| `istitle()` | Title case? | `"Hello World".istitle()` | `True` |
| `isalpha()` | Only letters? | `"abc1".isalpha()` | `False` |
| `isdigit()` | Only digits? | `"12".isdigit()` | `True` |
| `isdecimal()` | Only decimal digits? | `"123".isdecimal()` | `True` |
| `isnumeric()` | Numeric characters (including fractions)? | `"½".isnumeric()` | `True` |
| `isalnum()` | Letters or digits only? | `"abc123".isalnum()` | `True` |
| `isspace()` | Only whitespace? | `"  ".isspace()` | `True` |
| `isidentifier()` | Valid Python name? | `"my_var".isidentifier()` | `True` |
| `isascii()` | Only ASCII characters? | `"abc".isascii()` | `True` |
| `isprintable()` | All printable? | `"abc\n".isprintable()` | `False` |

### Searching and checking

| Method | What it does | Example | Result |
|---|---|---|---|
| `find(sub)` | First index, or `-1` | `"hello".find("l")` | `2` |
| `rfind(sub)` | Last index, or `-1` | `"hello".rfind("l")` | `3` |
| `index(sub)` | First index, **error** if missing | `"hello".index("e")` | `1` |
| `rindex(sub)` | Last index, **error** if missing | `"hello".rindex("l")` | `3` |
| `count(sub)` | Non-overlapping occurrences | `"banana".count("an")` | `2` |
| `startswith(p)` | Starts with prefix? | `"Python".startswith("Py")` | `True` |
| `endswith(s)` | Ends with suffix? | `"report.pdf".endswith(".pdf")` | `True` |

### Changing, cleaning and aligning

| Method | What it does | Example | Result |
|---|---|---|---|
| `strip(chars)` | Remove from both ends | `"xxhixx".strip("x")` | `'hi'` |
| `lstrip()` | Remove from the left | `"  hi ".lstrip()` | `'hi '` |
| `rstrip(chars)` | Remove from the right | `"hi!!".rstrip("!")` | `'hi'` |
| `removeprefix(p)` | Remove a prefix (3.9+) | `"test_file".removeprefix("test_")` | `'file'` |
| `removesuffix(s)` | Remove a suffix (3.9+) | `"file.txt".removesuffix(".txt")` | `'file'` |
| `replace(old, new, n)` | Replace occurrences | `"aaa".replace("a", "b", 2)` | `'bba'` |
| `translate(table)` | Replace characters by a table | `"hello".translate(str.maketrans("el", "ip"))` | `'hippo'` |
| `center(w, fill)` | Centre in width `w` | `"hi".center(6, "*")` | `'**hi**'` |
| `ljust(w, fill)` | Left-align | `"hi".ljust(5, ".")` | `'hi...'` |
| `rjust(w, fill)` | Right-align | `"7".rjust(3, "0")` | `'007'` |
| `zfill(w)` | Pad with zeros on the left | `"42".zfill(5)` | `'00042'` |
| `expandtabs(n)` | Replace tabs by spaces | `"a\tb".expandtabs(4)` | `'a   b'` |

### Splitting, joining and formatting

| Method | What it does | Example | Result |
|---|---|---|---|
| `split(sep, maxsplit)` | Split into a list | `"a,b,c".split(",")` | `['a', 'b', 'c']` |
| `rsplit(sep, maxsplit)` | Split from the right | `"a b c".rsplit(" ", 1)` | `['a b', 'c']` |
| `splitlines()` | Split at line breaks | `"a\nb\r\nc".splitlines()` | `['a', 'b', 'c']` |
| `partition(sep)` | Split at the **first** separator into 3 parts | `"a=b=c".partition("=")` | `('a', '=', 'b=c')` |
| `rpartition(sep)` | Split at the **last** separator into 3 parts | `"a=b=c".rpartition("=")` | `('a=b', '=', 'c')` |
| `join(iterable)` | Join strings with this separator | `",".join(["a", "b"])` | `'a,b'` |
| `format(...)` | Fill `{}` placeholders | `"{} is {}".format("Asha", 20)` | `'Asha is 20'` |
| `format_map(d)` | Fill placeholders from a dict | `"{a}-{b}".format_map({"a": 1, "b": 2})` | `'1-2'` |
| `encode(enc)` | Text → bytes | `"é".encode("utf-8")` | `b'\xc3\xa9'` |

### String operations that are not methods

| Operation | What it does | Example | Result |
|---|---|---|---|
| `s[i]` | One character | `"Python"[0]` | `'P'` |
| `s[a:b:step]` | Slice | `"Python"[1:5:2]` | `'yh'` |
| `s * n` | Repeat | `"ab" * 3` | `'ababab'` |
| `a + b` | Concatenate | `"Hi, " + "there"` | `'Hi, there'` |
| `x in s` | Substring test | `"yth" in "Python"` | `True` |
| `len(s)` | Length | `len("Python")` | `6` |

## C.2 List Methods (`list`)

| Method | What it does | Example | Result |
|---|---|---|---|
| `append(x)` | Add **one** item at the end | `a = [1]; a.append(2); a` | `[1, 2]` |
| `extend(it)` | Add **each** item of an iterable | `a = [1]; a.extend([2, 3]); a` | `[1, 2, 3]` |
| `insert(i, x)` | Insert before index `i` | `a = [1, 3]; a.insert(1, 2); a` | `[1, 2, 3]` |
| `remove(x)` | Remove the **first** value `x` (error if missing) | `a = [1, 2, 1]; a.remove(1); a` | `[2, 1]` |
| `pop()` | Remove and return the last item | `a = [1, 2, 3]; a.pop()` | `3` |
| `pop(i)` | Remove and return item at `i` | `a = [1, 2, 3]; a.pop(0)` | `1` |
| `clear()` | Remove everything | `a = [1]; a.clear(); a` | `[]` |
| `index(x)` | Index of the first `x` (error if missing) | `[5, 6, 7].index(6)` | `1` |
| `count(x)` | Number of occurrences | `[1, 1, 2].count(1)` | `2` |
| `sort()` | Sort **in place** | `a = [3, 1, 2]; a.sort(); a` | `[1, 2, 3]` |
| `sort(key=f)` | Sort by a key | `a = ["bb", "a"]; a.sort(key=len); a` | `['a', 'bb']` |
| `sort(reverse=True)` | Sort descending | `a = [1, 3, 2]; a.sort(reverse=True); a` | `[3, 2, 1]` |
| `reverse()` | Reverse **in place** | `a = [1, 2, 3]; a.reverse(); a` | `[3, 2, 1]` |
| `copy()` | Shallow copy | `a = [1, 2]; b = a.copy(); b.append(3); a` | `[1, 2]` |

Other list operations:

| Operation | What it does | Example | Result |
|---|---|---|---|
| `a + b` | New concatenated list | `[1] + [2]` | `[1, 2]` |
| `a * n` | Repeat | `[0] * 3` | `[0, 0, 0]` |
| `del a[i]` | Delete by index | `a = [1, 2, 3]; del a[0]; a` | `[2, 3]` |
| `del a[i:j]` | Delete a slice | `a = [1, 2, 3, 4]; del a[1:3]; a` | `[1, 4]` |
| `a[i:j] = ...` | Replace a slice | `a = [1, 2, 3]; a[1:2] = [9, 9]; a` | `[1, 9, 9, 3]` |
| `sorted(a)` | New sorted list (original unchanged) | `a = [2, 1]; sorted(a); a` | `[2, 1]` |
| `x in a` | Membership | `3 in [1, 2, 3]` | `True` |

## C.3 Dictionary Methods (`dict`)

| Method | What it does | Example | Result |
|---|---|---|---|
| `d[k]` | Value of key (error if missing) | `{"a": 1}["a"]` | `1` |
| `get(k, default)` | Value or default (never an error) | `{"a": 1}.get("b", 0)` | `0` |
| `keys()` | Keys view | `list({"a": 1}.keys())` | `['a']` |
| `values()` | Values view | `list({"a": 1}.values())` | `[1]` |
| `items()` | `(key, value)` pairs | `list({"a": 1}.items())` | `[('a', 1)]` |
| `update(other)` | Add / overwrite from another dict | `d = {"a": 1}; d.update({"b": 2}); d` | `{'a': 1, 'b': 2}` |
| `pop(k)` | Remove key, return its value | `d = {"a": 1}; d.pop("a")` | `1` |
| `pop(k, default)` | Same, no error if missing | `{"a": 1}.pop("z", None)` | `None` |
| `popitem()` | Remove and return the **last** pair | `d = {"a": 1, "b": 2}; d.popitem()` | `('b', 2)` |
| `setdefault(k, v)` | Return `d[k]`; if missing, set it to `v` first | `d = {}; d.setdefault("k", []).append(1); d` | `{'k': [1]}` |
| `clear()` | Remove everything | `d = {"a": 1}; d.clear(); d` | `{}` |
| `copy()` | Shallow copy | `d = {"a": 1}; e = d.copy(); e["b"] = 2; d` | `{'a': 1}` |
| `fromkeys(keys, v)` | New dict with one value for all keys | `dict.fromkeys(["a", "b"], 0)` | `{'a': 0, 'b': 0}` |
| `del d[k]` | Delete a key | `d = {"a": 1, "b": 2}; del d["a"]; d` | `{'b': 2}` |
| `k in d` | Key test (not value test) | `"a" in {"a": 1}` | `True` |
| `len(d)` | Number of pairs | `len({"a": 1, "b": 2})` | `2` |

Merging (Python 3.9+) uses the `|` operator: `{"a": 1} | {"b": 2}` gives `{'a': 1, 'b': 2}`; the right-hand side wins when keys clash.

## C.4 Set Methods (`set`)

| Method | What it does | Example | Result |
|---|---|---|---|
| `add(x)` | Add one item | `s = {1}; s.add(2); s` | `{1, 2}` |
| `remove(x)` | Remove (error if missing) | `s = {1, 2}; s.remove(1); s` | `{2}` |
| `discard(x)` | Remove (no error if missing) | `s = {1}; s.discard(9); s` | `{1}` |
| `pop()` | Remove and return an **arbitrary** item | `s = {7}; s.pop()` | `7` |
| `clear()` | Remove all | `s = {1}; s.clear(); s` | `set()` |
| `update(it)` | Add many items | `s = {1}; s.update([2, 3]); s` | `{1, 2, 3}` |
| `union(o)` | All items from both | `{1, 2}.union({2, 3})` | `{1, 2, 3}` |
| `intersection(o)` | Items in both | `{1, 2}.intersection({2, 3})` | `{2}` |
| `difference(o)` | Items only in the first | `{1, 2}.difference({2, 3})` | `{1}` |
| `symmetric_difference(o)` | Items in exactly one | `{1, 2}.symmetric_difference({2, 3})` | `{1, 3}` |
| `intersection_update(o)` | Keep only common items (in place) | `s = {1, 2}; s.intersection_update({2, 3}); s` | `{2}` |
| `difference_update(o)` | Remove items found in `o` (in place) | `s = {1, 2, 3}; s.difference_update({2}); s` | `{1, 3}` |
| `issubset(o)` | Is every item also in `o`? | `{1}.issubset({1, 2})` | `True` |
| `issuperset(o)` | Does it contain every item of `o`? | `{1, 2}.issuperset({1})` | `True` |
| `isdisjoint(o)` | No items in common? | `{1}.isdisjoint({2})` | `True` |
| `copy()` | Shallow copy | `s = {1}; t = s.copy(); t.add(2); s` | `{1}` |

Operators: `a | b` (union), `a & b` (intersection), `a - b` (difference), `a ^ b` (symmetric difference), `a <= b` (subset). Use `set()` for an empty set because `{}` is an empty **dict**. Set items must be **hashable**: `{[1, 2]}` is an error, `{(1, 2)}` is fine.

## C.5 Tuple Methods (`tuple`)

| Method | What it does | Example | Result |
|---|---|---|---|
| `count(x)` | Number of occurrences | `(1, 2, 1).count(1)` | `2` |
| `index(x)` | Index of the first `x` | `(5, 6).index(6)` | `1` |
| unpacking | Split into names | `a, *rest = (1, 2, 3); rest` | `[2, 3]` |
| slicing | New tuple | `(1, 2, 3, 4)[1:3]` | `(2, 3)` |

## C.6 Which Methods Change the Object?

| Type | Changes the object in place (returns `None`) | Returns a new value |
|---|---|---|
| `str` | *(nothing; strings are immutable)* | every method |
| `list` | `append`, `extend`, `insert`, `remove`, `sort`, `reverse`, `clear` | `copy`, `index`, `count`, `sorted(a)`, slicing |
| `dict` | `update`, `clear`, `setdefault` (may add) | `get`, `keys`, `values`, `items`, `copy` |
| `set` | `add`, `remove`, `discard`, `update`, `*_update`, `clear` | `union`, `intersection`, `difference`, `copy` |
| `tuple` | *(nothing; tuples are immutable)* | `count`, `index` |

`pop()` and `popitem()` both change the object **and** return the removed value.

## C.7 Choosing the Right Collection

| You need… | Use |
|---|---|
| An ordered, changeable sequence | `list` |
| A fixed record, or a dictionary key made of several values | `tuple` |
| Fast "is it in there?" tests and unique items | `set` |
| Look-up by a name or id | `dict` |
| A queue (add right, remove left) | `collections.deque` |
| Counting items | `collections.Counter` |
| Auto-created default values in a dict | `collections.defaultdict` |
| Sorted order while inserting | `list` + `bisect.insort` |
| A priority queue | `heapq` |

---

# CHAPTER D: COMMON PYTHON ERRORS AND SOLUTIONS

> **How to use this chapter:** when your program crashes, read the **last line** of the traceback (it names the error), look at the **line number** above it, then find the error here. Every error message below was produced by really running the small program shown (Python 3.13). Your message can differ slightly in wording on another Python version.

## D.0 How to Read a Traceback

```text
Traceback (most recent call last):
  File "app.py", line 9, in <module>      <- where the call started
    result = average([])
  File "app.py", line 4, in average      <- where it went wrong (closest to the bug)
    return sum(nums) / len(nums)
ZeroDivisionError: division by zero       <- THE ERROR: type and message
```

1. Read the **last line**: error type + message.
2. Read the **bottom-most "File" line**: file, line number and the code.
3. Ask: *what value did that line receive?* Use `print()` or the debugger to check.
4. Fix one thing, run again.

## D.1 Syntax Errors (the program does not even start)

**SyntaxError — missing colon**

```python
if 5 > 3
    print("yes")
```
```
SyntaxError: expected ':'
```

*Cause:* a missing `:` after `if`, `for`, `while`, `def`, `class`, `else`, `try`, etc. *Fix:* add the colon: `if 5 > 3:`.

**SyntaxError — unclosed bracket or quote**

```python
print("Hello"
```
```
SyntaxError: '(' was never closed
```

*Cause:* a bracket `(`, `[`, `{` or a quote is not closed. *Fix:* close it. The error is often reported on the **next** line, so check the line before.

**SyntaxError — `=` instead of `==`**

```python
x = 5
if x = 5:
    print("five")
```
```
SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?
```

*Fix:* `=` assigns, `==` compares: `if x == 5:`.

**IndentationError**

```python
def f():
print("hi")
```
```
IndentationError: expected an indented block after function definition on line 1
```

*Cause:* the body of a block is not indented, or indentation is inconsistent (tabs mixed with spaces). *Fix:* indent the body by 4 spaces; configure your editor to insert spaces for the Tab key.

## D.2 Name and Scope Errors

**NameError — a name that does not exist**

```python
total = 10
print(totl)
```
```
NameError: name 'totl' is not defined. Did you mean: 'total'?
```

*Cause:* a typo, using a variable before creating it, forgetting an `import`, or using a name from another scope. *Fix:* correct the spelling (Python often suggests the right name), assign before use, add `import math`.

**UnboundLocalError**

```python
count = 0

def add():
    count += 1

add()
```
```
UnboundLocalError: cannot access local variable 'count' where it is not associated with a value
```

*Cause:* assigning to a name inside a function makes it **local** for the whole function, so reading it first fails. *Fix:* pass the value in and return the result (best), or declare `global count` (use sparingly), or `nonlocal` for an enclosing function.

```python
def add(count):
    return count + 1

count = add(0)
```

**Shadowing a built-in**

```python
list = [1, 2, 3]
print(list("abc"))
```
```
TypeError: 'list' object is not callable
```

*Cause:* you used a built-in name (`list`, `str`, `sum`, `max`, `id`, `input`, `type`) as a variable, so the built-in is hidden. *Fix:* use another name (`items`, `numbers`) and restart the program.

## D.3 TypeError (wrong type of value or wrong call)

**Mixing `str` and `int`**

```python
age = 20
print("Age: " + age)
```
```
TypeError: can only concatenate str (not "int") to str
```

*Fix:* `print("Age:", age)` or `print(f"Age: {age}")`.

**Comparing `input()` text with a number**

```python
answer = "5"          # input() always returns a string
print(answer > 3)
```
```
TypeError: '>' not supported between instances of 'str' and 'int'
```

*Fix:* convert first: `answer = int(input(...))`.

**Wrong number of arguments**

```python
def greet(name):
    return "Hi " + name

greet()
```
```
TypeError: greet() missing 1 required positional argument: 'name'
```

*Fix:* pass all required arguments, or give the parameter a default value.

**Calling something that is not a function**

```python
price = 100
print(price(5))
```
```
TypeError: 'int' object is not callable
```

*Cause:* parentheses after a value that is not callable, often caused by a name clash (a variable with the same name as a function). *Fix:* remove the `()` or rename.

**Unhashable key**

```python
data = {[1, 2]: "list as key"}
```
```
TypeError: unhashable type: 'list'
```

*Cause:* dictionary keys and set items must be **hashable** (immutable). *Fix:* use a tuple: `{(1, 2): "..."}`.

**Using a method result that is `None`**

```python
numbers = [3, 1, 2].sort()
print(numbers[0])
```
```
TypeError: 'NoneType' object is not subscriptable
```

*Cause:* `list.sort()` sorts in place and returns `None`. *Fix:* `numbers = sorted([3, 1, 2])` or sort the list in its own statement.

**Not subscriptable / no length**

```python
n = 12345
print(n[0])
```
```
TypeError: 'int' object is not subscriptable
```

*Fix:* convert to text first: `str(n)[0]`. The same family: `TypeError: object of type 'int' has no len()`.

## D.4 ValueError (right type, wrong value)

**Converting bad text**

```python
number = int("abc")
```
```
ValueError: invalid literal for int() with base 10: 'abc'
```

*Fix:* validate or catch the error:

```python
text = input("Number: ")
try:
    number = int(text)
except ValueError:
    print("Please type digits only")
```

**Unpacking the wrong number of values**

```python
a, b = [1, 2, 3]
```
```
ValueError: too many values to unpack (expected 2)
```

*Fix:* match the counts, or use a starred name: `a, *rest = [1, 2, 3]`.

## D.5 Lookup Errors

**IndexError**

```python
items = ["a", "b", "c"]
print(items[3])
```
```
IndexError: list index out of range
```

*Cause:* valid indexes are `0` to `len(items) - 1` (or `-1` to `-len(items)`). *Fix:* use `items[-1]` for the last item, check `if i < len(items)`, or loop over the items directly.

**KeyError**

```python
student = {"name": "Asha"}
print(student["age"])
```
```
KeyError: 'age'
```

*Fix:* `student.get("age", 0)`, or check `if "age" in student`, or use `defaultdict`.

**StopIteration**

```python
it = iter([])
print(next(it))
```
```
StopIteration
```

*Fix:* give `next` a default (`next(it, None)`) or loop with `for`.

## D.6 Attribute and Import Errors

**AttributeError**

```python
items = [1, 2]
items.push(3)
```
```
AttributeError: 'list' object has no attribute 'push'
```

*Cause:* the object has no such attribute or method (typo, wrong type, or the variable is `None`). Python lists use `append`, not `push`. *Fix:* check the spelling with `dir(obj)` or `help(obj)`.

**AttributeError on `None`**

```python
value = [3, 1].sort()
value.append(1)
```
```
AttributeError: 'NoneType' object has no attribute 'append'
```

*Cause:* a function or method that returns `None` was used as if it returned an object (forgot `return`, or an in-place method).

**ModuleNotFoundError**

```python
import numpyy
```
```
ModuleNotFoundError: No module named 'numpyy'
```

*Cause:* a typo in the module name, or the package is not installed in the **active** virtual environment. *Fix:* check the name; run `python -m pip install package`; make sure the right environment is activated.

**ImportError (name not in module)**

```python
from math import sqroot
```
```
ImportError: cannot import name 'sqroot' from 'math' (unknown location). Did you mean: 'sqrt'?
```

*Fix:* check the exact name in the documentation (`math.sqrt`). Also never name your own file like a library (`math.py`, `random.py`): your file would be imported instead of the real module.

## D.7 Arithmetic and Logic Errors

**ZeroDivisionError**

```python
print(10 / 0)
```
```
ZeroDivisionError: division by zero
```

*Fix:* check the divisor first (`if b != 0`) or catch the exception.

**AssertionError**

```python
assert 1 + 1 == 3, "math is broken"
```
```
AssertionError: math is broken
```

*Meaning:* a condition that must be true was false. Use `assert` for checks inside tests and for "this can never happen" conditions, not to validate user input.

**RecursionError**

```python
def forever(n):
    return forever(n + 1)

forever(0)
```
```
RecursionError: maximum recursion depth exceeded
```

*Cause:* a recursive function with no base case (or one that is never reached). *Fix:* add a base case that stops the recursion, or write the logic as a loop.

**RuntimeError — changing a dictionary while looping**

```python
scores = {"a": 1, "b": 2}
for key in scores:
    scores[key + "x"] = 0
```
```
RuntimeError: dictionary changed size during iteration
```

*Fix:* loop over a copy: `for key in list(scores):`, or build a new dictionary.

## D.8 File, Encoding and Data Errors

**FileNotFoundError**

```python
with open("missing.txt") as f:
    print(f.read())
```
```
FileNotFoundError: [Errno 2] No such file or directory: 'missing.txt'
```

*Cause:* wrong name, wrong folder, or the program is run from a different working directory. *Fix:* check `Path.cwd()`, use `Path(__file__).parent / "file.txt"` for files next to your script, and catch the error when the file may be absent.

**UnicodeDecodeError**

```python
data = b"\xff\xfe".decode("utf-8")
```
```
UnicodeDecodeError: 'utf-8' codec can't decode byte 0xff in position 0: invalid start byte
```

*Cause:* bytes read with the wrong encoding. *Fix:* open text files with the right `encoding="utf-8"` (or the true encoding of the file such as `"latin-1"`), and use binary mode (`"rb"`) for non-text files.

**JSONDecodeError**

```python
import json
data = json.loads("{'name': 'Asha'}")
```
```
json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
```

*Cause:* JSON needs **double quotes**, no trailing commas, and no `True/None` (use `true/null`). The text may also be empty or an HTML error page instead of JSON. *Fix:* produce JSON with `json.dumps(...)`, and print the raw text when debugging.

**sqlite3.IntegrityError**

```python
import sqlite3
conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE users (name TEXT UNIQUE)")
conn.execute("INSERT INTO users VALUES ('Asha')")
conn.execute("INSERT INTO users VALUES ('Asha')")
```
```
sqlite3.IntegrityError: UNIQUE constraint failed: users.name
```

*Cause:* a `UNIQUE`, `NOT NULL`, `CHECK`, `PRIMARY KEY` or `FOREIGN KEY` rule was broken. *Fix:* catch `sqlite3.IntegrityError` and show a friendly message, or check before inserting.

## D.9 Errors That Do Not Show an Error Message (Logic Bugs)

These are the dangerous ones: the program runs but the answer is wrong.

| Bug | Example | Symptom | Fix |
|---|---|---|---|
| Mutable default argument | `def add(x, items=[])` | Data "remembered" between calls | `items=None`, then `items = []` inside |
| `is` instead of `==` | `if name is "Asha"` | Works sometimes, fails later | Use `==` for values |
| Integer vs true division | `7 / 2` vs `7 // 2` | `3.5` where `3` was meant (or the reverse) | Choose the right operator |
| Off-by-one | `range(1, n)` | Last value missing | Use `range(1, n + 1)` |
| Modifying a list while looping | `for x in a: a.remove(x)` | Some items skipped | Loop over a copy or build a new list |
| Shallow copy | `b = a` or `a.copy()` with nested lists | Changing `b` also changes `a` | `copy.deepcopy(a)` |
| Float comparison | `0.1 + 0.2 == 0.3` | `False` | `math.isclose(...)` or `round(...)` |
| String-vs-number input | `"10" < "9"` | `True` (text order) | Convert with `int()` / `float()` |
| Forgetting `return` | function ends without it | Result is `None` | Add `return` |
| Late-binding lambda in loop | `[lambda: i for i in range(3)]` | All return the last `i` | `lambda i=i: i` |
| Overwriting a file | `open(name, "w")` | Old contents lost | Use mode `"a"` or `"x"` or check first |
| Catching too much | `except:` or `except Exception: pass` | Real bugs hidden | Catch specific exceptions and log them |

## D.10 Error Quick-Reference Table

| Error | Usual cause | First thing to try |
|---|---|---|
| `SyntaxError` | Missing `:`, bracket or quote; `=` vs `==` | Check the line **above** the reported one |
| `IndentationError` | Wrong or mixed indentation | Use 4 spaces everywhere |
| `NameError` | Typo, not defined yet, missing import | Spell-check; define before use |
| `UnboundLocalError` | Assigned a global inside a function | Pass in and return values |
| `TypeError` | Wrong type or wrong number of arguments | Print `type(x)` of each value |
| `ValueError` | Right type, bad value (`int("abc")`) | Validate input; `try/except` |
| `IndexError` | Index outside `0 … len-1` | Check `len()`; loop directly |
| `KeyError` | Missing dictionary key | `.get()` or `in` check |
| `AttributeError` | Wrong method name or `None` value | `dir(obj)`; check what returned `None` |
| `ModuleNotFoundError` | Not installed / wrong environment | `python -m pip install ...` |
| `ZeroDivisionError` | Division or modulo by 0 | Check the divisor |
| `RecursionError` | No base case | Add / fix the base case |
| `FileNotFoundError` | Wrong path or working directory | Print the full path |
| `PermissionError` | No rights, or file is open elsewhere | Close it; check permissions |
| `UnicodeDecodeError` | Wrong encoding | `encoding="utf-8"` or the real encoding |
| `JSONDecodeError` | Text is not valid JSON | Print the raw text |
| `sqlite3.IntegrityError` | A constraint was broken | Validate first; catch and explain |
| `requests.exceptions.ConnectionError` / `Timeout` | No network / slow server | Use `timeout=`, retry, handle the exception |
| `KeyboardInterrupt` | You pressed Ctrl+C | Normal; catch it for a clean exit if needed |

---

# CHAPTER E: PYTHON INTERVIEW QUESTIONS AND ANSWERS

> Day 30 (Part K) gave you the 20 most common questions. This chapter adds **more than 80 more**, grouped by topic, so that together you have a complete interview bank. Answers are short on purpose: in an interview, give the **short answer first**, then an **example**, then (if asked) the **details**.

## E.1 Language Basics

**1. What is the difference between a statement and an expression?**
An expression produces a value (`3 + 4`, `len(x)`). A statement performs an action (`x = 5`, `if ...:`, `import os`). Every expression can be used as a statement, but not the other way round.

**2. What is dynamic typing? Is Python strongly typed?**
Variables have no fixed type; the type belongs to the **object** the name points to, so `x = 5` then `x = "five"` is allowed. Python is also **strongly** typed: it will not silently mix incompatible types (`"5" + 5` is a `TypeError`).

**3. What is the difference between `/`, `//` and `%`?**
`/` is true division (always a float), `//` is floor division (rounds toward negative infinity), `%` is the remainder. They satisfy `a == (a // b) * b + a % b`.

**4. What are the rules for naming variables?**
Letters, digits and underscores; cannot start with a digit; cannot be a keyword (`class`, `for`, `if`...); case-sensitive. Style (PEP 8): `snake_case` for variables and functions.

**5. What does `pass` do?**
Nothing. It is a placeholder where a statement is required but you have nothing to write yet (an empty function, class or branch).

**6. What is the difference between `break`, `continue` and `pass`?**
`break` leaves the loop completely; `continue` skips to the next iteration; `pass` does nothing and the code continues normally.

**7. What is the `else` clause of a loop?**
It runs when the loop ends **without** hitting `break`. It is useful for searches ("not found" case).

**8. What is the walrus operator `:=`?**
It assigns and returns a value inside an expression (Python 3.8+): `if (n := len(items)) > 10: print(n)`.

**9. What are f-strings and why use them?**
String literals with `f""` that evaluate expressions inside `{}`. They are readable, fast and support format specs (`{price:.2f}`).

**10. What is the difference between `str()` and `repr()`?**
`str()` gives a readable text for users; `repr()` gives an unambiguous text for developers, ideally one that could recreate the object. `print(x)` uses `str`, the REPL and containers use `repr`.

## E.2 Data Structures

**11. How is a dictionary implemented, and why are its lookups fast?**
As a hash table: the key's hash decides the storage slot, so lookup, insert and delete are O(1) on average. Keys must be hashable (immutable). Since Python 3.7 dictionaries remember insertion order.

**12. Why can a list not be a dictionary key, but a tuple can?**
Lists are mutable, so their hash could change while stored. A tuple of hashable items is immutable and hashable. A tuple that contains a list is **not** hashable.

**13. How do you remove duplicates from a list and keep the order?**
`list(dict.fromkeys(items))`. Using `list(set(items))` removes duplicates but loses the original order.

**14. How do you merge two dictionaries?**
`{**a, **b}` or `a | b` (3.9+) create a new dictionary; `a.update(b)` changes `a` in place. For repeated keys, the later value wins.

**15. What is the difference between `remove`, `pop` and `del` on a list?**
`remove(x)` deletes the first item equal to `x`; `pop(i)` removes and **returns** the item at index `i` (last by default); `del a[i]` deletes by index (or slice) and returns nothing.

**16. When would you use a `deque` instead of a list?**
For queues: `popleft()` and `appendleft()` are O(1) on a `deque`, whereas `list.pop(0)` and `list.insert(0, x)` are O(n).

**17. What is the difference between `sort()` and `sorted()`?**
`list.sort()` sorts in place and returns `None`; `sorted(iterable)` works on any iterable and returns a **new** list. Both are stable and accept `key=` and `reverse=`.

**18. What does "sorting is stable" mean?**
Items that compare equal keep their original relative order. This lets you sort by several keys in turn (sort by name first, then by marks).

## E.3 Functions and Functional Tools

**19. What is the difference between a parameter and an argument?**
A parameter is the name in the function definition; an argument is the value passed in the call.

**20. Is Python "pass by value" or "pass by reference"?**
Neither exactly: it is **pass by object reference** (pass by assignment). The function receives a reference to the same object. Mutating a mutable argument is visible to the caller; rebinding the name inside is not.

**21. What are keyword-only and positional-only parameters?**
Parameters after `*` (or `*args`) must be passed by keyword: `def f(a, *, b)`. Parameters before `/` must be passed by position: `def f(a, /, b)`.

**22. What is a closure?**
A function that remembers variables from the enclosing function even after that function has finished. Closures are the basis of decorators and factory functions.

**23. What does `functools.wraps` do?**
It copies the name, docstring and other metadata of the original function to the wrapper in a decorator, so `help()` and debugging still show the real function.

**24. What is the difference between `map`/`filter` and a list comprehension?**
They give the same results; `map` and `filter` return lazy iterators, comprehensions build a list immediately. Comprehensions are usually considered more readable in Python.

**25. What does `lru_cache` do?**
It stores the results of a function for given arguments so repeated calls are instant (memoisation). The arguments must be hashable.

**26. What is recursion and what are its limits?**
A function calling itself with a smaller problem until a **base case**. Python limits depth (default about 1000 calls) to avoid a crash, so very deep recursion should be rewritten as a loop.

## E.4 Object-Oriented Programming

**27. What is the difference between a class and an object?**
A class is a blueprint; an object (instance) is a concrete thing created from it. `Dog` is a class; `Dog("Rex")` is an object.

**28. What is the difference between `__str__` and `__repr__`?**
`__str__` is the friendly text for end users (`print`); `__repr__` is the developer text (debugging, REPL). If only one is defined, define `__repr__`.

**29. What is method resolution order (MRO)?**
The order in which Python searches parent classes for a method, computed with the C3 linearisation. See it with `ClassName.__mro__`. It matters in multiple inheritance and with `super()`.

**30. What does `super()` do?**
It gives access to the next class in the MRO, usually the parent, so a child class can reuse and extend parent behaviour: `super().__init__(...)`.

**31. What is polymorphism? Give an example.**
Different classes provide the same method name, and calling code works with any of them. A loop calling `shape.area()` works for circles, squares and triangles, each computing its own way.

**32. How is encapsulation done in Python?**
By convention: `_name` means "internal", `__name` triggers name mangling (to avoid accidental clashes in subclasses). Python has no strict `private`. Use properties to control access.

**33. What is a `@dataclass` and when do you use it?**
A decorator that generates `__init__`, `__repr__`, `__eq__` (and more) from annotated fields. Use it for classes that mostly hold data.

**34. What is an abstract class?**
A class that cannot be instantiated and declares methods (`@abstractmethod`) that subclasses **must** implement. It defines a contract.

## E.5 Advanced Topics

**35. Explain the difference between threading, multiprocessing and asyncio.**
Threads share memory but, because of the GIL, do not run Python code in parallel (good for I/O waiting). Processes have separate memory and run truly in parallel (good for CPU work). `asyncio` runs many tasks in one thread using `async`/`await` (good for very many network calls).

**36. What is a generator expression?**
Like a list comprehension with round brackets: `(x * x for x in range(10**6))`. It yields values lazily and uses almost no memory.

**37. What is `yield from`?**
It delegates to another iterable or generator and yields all of its values: `yield from other_generator()`.

**38. How does garbage collection work?**
CPython counts references to each object and frees the object at zero. A cyclic garbage collector finds and frees groups of objects that reference each other. `del x` only removes a name, not necessarily the object.

**39. What is a context manager and how do you write one?**
It manages set-up and clean-up for a `with` block. Write a class with `__enter__`/`__exit__`, or use `@contextlib.contextmanager` on a generator function with one `yield`.

**40. What are type hints? Does Python enforce them?**
Annotations such as `def f(x: int) -> str:`. Python does **not** enforce them at run time; tools such as `mypy`, IDEs and libraries like FastAPI and Pydantic use them.

**41. What is the difference between `*` and `**` unpacking?**
`*` unpacks an iterable into positional arguments or list items (`f(*[1, 2])`, `[*a, *b]`); `**` unpacks a dictionary into keyword arguments or dictionary items (`f(**d)`, `{**a, **b}`).

**42. What are `__slots__`?**
A class attribute that lists the only allowed instance attributes. It removes the per-instance `__dict__`, saving memory when you create very many objects.

## E.6 Files, Databases, APIs, Testing and Tools

**43. What is the difference between `"w"`, `"a"` and `"x"` file modes?**
`"w"` creates or **truncates** the file; `"a"` appends at the end; `"x"` creates a new file and fails with `FileExistsError` if it already exists. Add `b` for binary and `+` for read and write.

**44. Why use `pathlib` instead of string paths?**
`Path` objects work the same on Windows, macOS and Linux, support `/` to join paths, and have convenient methods (`exists`, `read_text`, `glob`, `mkdir`).

**45. What is the difference between `json.load` and `json.loads`?**
`load` reads JSON from a **file object**; `loads` parses JSON from a **string**. The same pattern applies to `dump` and `dumps`.

**46. What is a primary key and a foreign key?**
A primary key uniquely identifies each row of a table. A foreign key is a column that refers to the primary key of another table and keeps the data consistent.

**47. What is the difference between `INNER JOIN` and `LEFT JOIN`?**
`INNER JOIN` returns only rows that match in both tables. `LEFT JOIN` returns all rows from the left table and fills `NULL` where the right table has no match.

**48. What is REST?**
An architecture style for web APIs: resources have URLs, and HTTP verbs (GET, POST, PUT/PATCH, DELETE) read, create, update or delete them, usually exchanging JSON, with each request standing alone (stateless).

**49. What is the difference between unit tests and integration tests?**
A unit test checks one small piece (a function) in isolation, often with mocks. An integration test checks that several parts (code, database, API) work together.

**50. What does `git clone`, `git pull` and `git push` do?**
`clone` copies a remote repository to your computer; `pull` downloads and merges new commits from the remote; `push` uploads your commits.

## E.7 Tricky "What Is the Output?" Questions

Try each before looking at the answer.

**T1.**
```python
print(True == 1, True + True)
```

**T2.**
```python
x = [[0] * 2] * 2
x[0][0] = 1
print(x)
```

**T3.**
```python
t = (1, 2, [3])
t[2].append(4)
print(t)
```

**T4.**
```python
print(10 // 3, -10 // 3, 10 % -3, -10 % 3)
```

**T5.**
```python
d = dict.fromkeys("abc", [])
d["a"].append(1)
print(d)
```

**T6.**
```python
print(round(0.5), round(1.5), round(2.5))
```

**T7.**
```python
d = {1: "a", 1.0: "b", True: "c"}
print(d, len(d))
```

**T8.**
```python
print(any([]), all([]), bool("False"), bool(" "))
```

**T9.**
```python
def f(a, b=[]):
    b.append(a)
    return b

print(f(1), f(2), f(3, []))
```

**T10.**
```python
a = "py"
b = "p" + "y"
print(a == b, "a" "b" * 2)
```

**Answers**

| # | Output | Why |
|---|---|---|
| T1 | `True 2` | `bool` is a subclass of `int`: `True` equals 1. |
| T2 | `[[1, 0], [1, 0]]` | `[[0] * 2] * 2` repeats **the same inner list** twice, so the change shows in both rows. Use `[[0] * 2 for _ in range(2)]`. |
| T3 | `(1, 2, [3, 4])` | The tuple cannot change, but the list **inside** it can. |
| T4 | `3 -4 -2 2` | `//` floors toward negative infinity, and `%` takes the sign of the divisor. |
| T5 | `{'a': [1], 'b': [1], 'c': [1]}` | `fromkeys` uses **one** list for all keys. |
| T6 | `0 2 2` | Python rounds ties to the nearest **even** number ("banker's rounding"). |
| T7 | `{1: 'c'} 1` | `1`, `1.0` and `True` are equal and have the same hash, so they are the **same key**; the last value wins and the first key is kept. |
| T8 | `False True True True` | An empty `any` is false, an empty `all` is true; any non-empty string is truthy, even `"False"`. |
| T9 | `[1, 2] [1, 2] [3]` | The default list is shared by the first two calls; the third call passes its own list. `f(1)` and `f(2)` return the **same** list object, and it is printed after all three calls have finished, so both show `[1, 2]`. |
| T10 | `True abab` | Neighbouring string literals are joined **when the code is compiled**, so `"a" "b" * 2` means `"ab" * 2`, which is `"abab"`. |

## E.8 Scenario and Design Questions

**51. A function is slow because it checks `if x in big_list` thousands of times. What do you do?**
Convert the list to a `set` once (`big = set(big_list)`); membership then takes O(1) instead of O(n). If order or duplicates matter, keep the list and use the set only for look-ups.

**52. You must read a 5 GB log file. How?**
Do not use `read()` or `readlines()`. Loop over the file object (`for line in f:`) or write a generator that yields processed lines, so only one line is in memory at a time.

**53. A user types data into your program. How do you handle bad input?**
Validate with small functions, convert with `try/except ValueError`, give a clear message, and ask again. Never trust input; for SQL use `?` placeholders; for files and paths check names; never use `eval` on user text.

**54. How would you count the most frequent words in a text file?**
Read line by line, lower-case, split or use `re.findall`, count with `collections.Counter`, then `most_common(n)`.

**55. Your script works on your laptop but not on a colleague's. Why, and how do you prevent it?**
Different Python version, missing or different packages, different paths or encodings. Use a virtual environment, pin versions in `requirements.txt`, use `pathlib` and `encoding="utf-8"`, write a README, and run tests on a clean checkout.

**56. How do you debug a function that returns a wrong answer without any error?**
Reproduce it with a small input, print intermediate values (or use `pdb`/`breakpoint()`), compare with the expected result by hand, find the first place where reality differs from expectation, fix, then add a test.

**57. How would you design a small "To-Do" application?**
A `Task` class (id, title, done), a repository layer (SQLite or JSON) with add / list / complete / delete, a command-line menu on top, input validation, tests for the repository, and a README. Keep the UI, logic and storage in separate modules.

**58. An API call sometimes fails. What do you do?**
Set a `timeout`, call `raise_for_status()`, catch `requests.exceptions.RequestException`, retry a limited number of times with a delay (backoff), log the failure, and never retry non-idempotent requests blindly.

## E.9 Behavioural and Project Questions

**59. Tell me about a project you built.** Use the four-sentence pattern: *what* it is, *why* you built it, *how* it is designed, *one challenge* and its solution.

**60. What was the hardest bug you fixed?** Describe the symptom, how you narrowed it down, the root cause and the test you added.

**61. How do you learn a new library?** Read the quick-start, run the examples, build a tiny program, read the error messages carefully, then consult the reference documentation.

**62. How do you make your code readable?** Meaningful names, small functions with one job, docstrings, PEP 8 formatting, no repeated code, comments that explain *why*, tests.

**63. What would you improve in your own project?** Name two real, specific improvements (for example paging for large tables, better error messages, a web interface), not "everything".

## E.10 Quick-Fire Round (answer in one line)

| Question | One-line answer |
|---|---|
| Which type is `{}`? | An empty **dict**; use `set()` for an empty set. |
| Is `"abc"[0] = "x"` valid? | No, strings are immutable. |
| Output type of `5 / 2`? | `float` (`2.5`). |
| Output of `bool([])`? | `False`. |
| How do you get a dict's keys sorted by value? | `sorted(d, key=d.get)`. |
| What does `len(set("hello"))` return? | `4` (unique letters h, e, l, o). |
| How do you read a file safely? | `with open(path, encoding="utf-8") as f:`. |
| How do you copy a nested list completely? | `copy.deepcopy(x)`. |
| Which module gives command-line arguments? | `sys.argv` or `argparse`. |
| How do you run a function 1000 times to time it? | `timeit.timeit(func, number=1000)`. |
| What does `__name__` equal when a file is run directly? | `"__main__"`. |
| What does `isinstance(True, int)` return? | `True`. |
| Which keyword creates a generator? | `yield`. |
| What does `*args` become inside the function? | A `tuple`. |
| What is the default value of `sep` in `print`? | A single space. |

## E.11 Interview Preparation Plan (7 Days)

| Day | Focus | What to do |
|---|---|---|
| 1 | Basics and data types | Answer E.1 aloud; redo Day 30 Part A. |
| 2 | Data structures | E.2, plus 5 problems from Chapter F (lists, dicts, sets). |
| 3 | Functions and OOP | E.3, E.4; write a class hierarchy from memory. |
| 4 | Files, DB, API | E.6; rebuild one small file or SQLite program without notes. |
| 5 | Problem solving | 5 problems from Chapter G; say the complexity of each. |
| 6 | Project and behavioural | Rehearse E.9 and your 60-second project pitch. |
| 7 | Mock interview | Ask a friend to ask 20 random questions; time your answers. |

**Coding-round habits:** (1) repeat the problem in your own words; (2) ask about edge cases (empty input, negatives, duplicates, very large input); (3) explain the idea *before* typing; (4) write clean code with good names; (5) test with the examples; (6) state time and space complexity; (7) if stuck, say what you know and talk through a simpler version.

---

# CHAPTER F: 50 BEGINNER CODING PROBLEMS WITH SOLUTIONS

> **How to practise:** read the problem, close the notes and try it yourself for 10 minutes, run your code, and only then compare it with the solution. Every solution below was **run**, and the output shown is the real output. To keep the problems repeatable, inputs are written into the code as sample values; to read from the keyboard, replace them with `int(input("..."))`.
>
> **Topics:** F1–F15 numbers and loops · F16–F20 strings · F21–F31 lists · F32–F33 decisions · F34–F36 patterns · F37–F40 more number problems · F41–F42 more strings · F43–F45 dictionaries · F46 matrices · F47–F48 tuples and sets · F49–F50 functions.

---

## Numbers, Conditions and Loops

**F1. Even or odd** — *Concepts: `%`, `if/else`.*
Tell whether each number is even or odd.

```python
for n in [10, 7, 0, -3]:
    print(n, "is", "even" if n % 2 == 0 else "odd")
```

**Output:**
```
10 is even
7 is odd
0 is even
-3 is odd
```

**F2. Swap two numbers** — *Concepts: tuple unpacking.*
Swap `a` and `b` without a temporary variable.

```python
a, b = 5, 9
a, b = b, a
print(a, b)
```

**Output:**
```
9 5
```

**F3. Largest of three numbers** — *Concepts: `if/elif`, `max`.*

```python
def largest(a, b, c):
    if a >= b and a >= c:
        return a
    elif b >= c:
        return b
    return c

print(largest(3, 9, 4), largest(10, 2, 2), largest(-1, -5, -3))
print(max(3, 9, 4))          # the built-in does the same
```

**Output:**
```
9 10 -1
9
```

**F4. Simple and compound interest** — *Concepts: formulas, f-string formatting.*

```python
principal, rate, years = 10000, 8, 3
simple = principal * rate * years / 100
compound = principal * (1 + rate / 100) ** years - principal
print(f"Simple interest:   {simple:.2f}")
print(f"Compound interest: {compound:.2f}")
```

**Output:**
```
Simple interest:   2400.00
Compound interest: 2597.12
```

**F5. Temperature table** — *Concepts: `range`, loop, formatting.*
Print Celsius to Fahrenheit for 0, 20, 40, 60, 80, 100.

```python
print("  C       F")
for c in range(0, 101, 20):
    print(f"{c:3d} {c * 9 / 5 + 32:7.1f}")
```

**Output:**
```
  C       F
  0    32.0
 20    68.0
 40   104.0
 60   140.0
 80   176.0
100   212.0
```

**F6. Sum of digits** — *Concepts: `while`, `%`, `//`.*

```python
def digit_sum(n):
    n = abs(n)
    total = 0
    while n > 0:
        total += n % 10      # last digit
        n //= 10             # drop the last digit
    return total

print(digit_sum(12345), digit_sum(907), digit_sum(0))
```

**Output:**
```
15 16 0
```

**F7. Reverse a number** — *Concepts: `while`, building a number.*

```python
def reverse_number(n):
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    return rev

print(reverse_number(12345), reverse_number(1200))
```

**Output:**
```
54321 21
```

**F8. Palindrome number** — *Concepts: reuse of F7.*

```python
def is_palindrome_number(n):
    return str(n) == str(n)[::-1]

for n in [121, 1331, 123, 10]:
    print(n, is_palindrome_number(n))
```

**Output:**
```
121 True
1331 True
123 False
10 False
```

**F9. Armstrong number** — *Concepts: digits, powers, `sum`.*
A number equals the sum of its digits each raised to the number of digits (153 = 1³ + 5³ + 3³).

```python
def is_armstrong(n):
    digits = str(n)
    return n == sum(int(d) ** len(digits) for d in digits)

print([n for n in range(1, 1000) if is_armstrong(n)])
```

**Output:**
```
[1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407]
```

**F10. Factorial** — *Concepts: loop and recursion.*

```python
def factorial(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

def factorial_recursive(n):
    return 1 if n <= 1 else n * factorial_recursive(n - 1)

print(factorial(5), factorial_recursive(10), factorial(0))
```

**Output:**
```
120 3628800 1
```

**F11. Fibonacci series** — *Concepts: loop, tuple assignment.*

```python
def fibonacci(n):
    series, a, b = [], 0, 1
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

**F12. Prime check** — *Concepts: loop up to √n.*

```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

print([is_prime(n) for n in [1, 2, 9, 17, 25, 97]])
```

**Output:**
```
[False, True, False, True, False, True]
```

**F13. Primes in a range** — *Concepts: function reuse, list comprehension.*

```python
def is_prime(n):
    return n > 1 and all(n % i for i in range(2, int(n ** 0.5) + 1))

print([n for n in range(10, 50) if is_prime(n)])
```

**Output:**
```
[11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
```

**F14. GCD and LCM** — *Concepts: Euclid's algorithm.*

```python
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

def lcm(a, b):
    return a * b // gcd(a, b)

print(gcd(48, 18), lcm(4, 6), gcd(17, 5))
```

**Output:**
```
6 12 1
```

**F15. Multiplication table** — *Concepts: nested formatting.*

```python
n = 7
for i in range(1, 6):
    print(f"{n} x {i:2d} = {n * i:3d}")
```

**Output:**
```
7 x  1 =   7
7 x  2 =  14
7 x  3 =  21
7 x  4 =  28
7 x  5 =  35
```

---

## Strings

**F16. Count vowels and consonants** — *Concepts: `str` methods, `in`.*

```python
def count_vowels_consonants(text):
    vowels = consonants = 0
    for ch in text.lower():
        if ch.isalpha():
            if ch in "aeiou":
                vowels += 1
            else:
                consonants += 1
    return vowels, consonants

print(count_vowels_consonants("Hello, World!"))
```

**Output:**
```
(3, 7)
```

**F17. Reverse a string** — *Concepts: slicing.*

```python
text = "Python"
print(text[::-1])
print("".join(reversed(text)))     # another way
```

**Output:**
```
nohtyP
nohtyP
```

**F18. Palindrome string** — *Concepts: cleaning text.*

```python
def is_palindrome(text):
    cleaned = [c.lower() for c in text if c.isalnum()]
    return cleaned == cleaned[::-1]

print(is_palindrome("Madam"), is_palindrome("Was it a car or a cat I saw?"), is_palindrome("Python"))
```

**Output:**
```
True True False
```

**F19. Count words and longest word** — *Concepts: `split`, `max`.*

```python
sentence = "Python makes programming simple and fun"
words = sentence.split()
print(len(words), max(words, key=len))
```

**Output:**
```
6 programming
```

**F20. Character frequency** — *Concepts: dictionary counting.*

```python
text = "mississippi"
freq = {}
for ch in text:
    freq[ch] = freq.get(ch, 0) + 1
print(freq)
print(max(freq, key=freq.get))      # most frequent character
```

**Output:**
```
{'m': 1, 'i': 4, 's': 4, 'p': 2}
i
```

---

## Lists

**F21. Remove duplicates but keep the order** — *Concepts: `set` for fast checks.*

```python
def unique(items):
    seen, result = set(), []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result

print(unique([3, 1, 3, 2, 1, 4]))
print(list(dict.fromkeys([3, 1, 3, 2, 1, 4])))     # one-line version
```

**Output:**
```
[3, 1, 2, 4]
[3, 1, 2, 4]
```

**F22. Second largest number** — *Concepts: `set`, `sorted`.*

```python
def second_largest(nums):
    unique_sorted = sorted(set(nums), reverse=True)
    return unique_sorted[1] if len(unique_sorted) > 1 else None

print(second_largest([10, 40, 30, 40, 20]), second_largest([5, 5]))
```

**Output:**
```
30 None
```

**F23. Sum and average of a list** — *Concepts: `sum`, `len`, empty-list check.*

```python
def summary(nums):
    if not nums:
        return 0, 0.0
    return sum(nums), sum(nums) / len(nums)

print(summary([4, 8, 15, 16, 23, 42]), summary([]))
```

**Output:**
```
(108, 18.0) (0, 0.0)
```

**F24. Minimum and maximum without `min()` / `max()`** — *Concepts: loop and comparison.*

```python
def find_min_max(nums):
    smallest = largest = nums[0]
    for n in nums[1:]:
        if n < smallest:
            smallest = n
        elif n > largest:
            largest = n
    return smallest, largest

print(find_min_max([7, 2, 9, -4, 5]))
```

**Output:**
```
(-4, 9)
```

**F25. Linear search** — *Concepts: loop with `enumerate`.*

```python
def linear_search(items, target):
    for index, value in enumerate(items):
        if value == target:
            return index
    return -1

print(linear_search([4, 8, 15, 16], 15), linear_search([4, 8, 15, 16], 99))
```

**Output:**
```
2 -1
```

---


**F26. Bubble sort** — *Concepts: nested loops, swapping, early exit.*

```python
def bubble_sort(nums):
    nums = nums[:]                       # work on a copy
    n = len(nums)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swapped = True
        if not swapped:                  # already sorted: stop early
            break
    return nums

print(bubble_sort([64, 25, 12, 22, 11]))
```

**Output:**
```
[11, 12, 22, 25, 64]
```

**F27. Reverse a list in place** — *Concepts: two indexes.*

```python
def reverse_in_place(items):
    left, right = 0, len(items) - 1
    while left < right:
        items[left], items[right] = items[right], items[left]
        left += 1
        right -= 1

data = [1, 2, 3, 4, 5]
reverse_in_place(data)
print(data)
```

**Output:**
```
[5, 4, 3, 2, 1]
```

**F28. Rotate a list by k positions** — *Concepts: slicing, `%`.*

```python
def rotate_left(items, k):
    if not items:
        return items
    k %= len(items)
    return items[k:] + items[:k]

print(rotate_left([1, 2, 3, 4, 5], 2), rotate_left([1, 2, 3], 7))
```

**Output:**
```
[3, 4, 5, 1, 2] [2, 3, 1]
```

**F29. Merge two sorted lists** — *Concepts: two pointers.*

```python
def merge_sorted(a, b):
    i = j = 0
    result = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i]); i += 1
        else:
            result.append(b[j]); j += 1
    return result + a[i:] + b[j:]

print(merge_sorted([1, 4, 7], [2, 3, 9, 10]))
```

**Output:**
```
[1, 2, 3, 4, 7, 9, 10]
```

**F30. Common elements of two lists** — *Concepts: sets.*

```python
a = [1, 2, 3, 4, 5, 5]
b = [4, 5, 6, 7]
print(sorted(set(a) & set(b)))     # in both
print(sorted(set(a) | set(b)))     # in either
print(sorted(set(a) - set(b)))     # only in a
```

**Output:**
```
[4, 5]
[1, 2, 3, 4, 5, 6, 7]
[1, 2, 3]
```

**F31. Count even and odd numbers** — *Concepts: comprehension, `sum`.*

```python
nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
evens = sum(1 for n in nums if n % 2 == 0)
print("even:", evens, "odd:", len(nums) - evens)
```

**Output:**
```
even: 5 odd: 6
```

---

## Decisions and Patterns

**F32. Leap year** — *Concepts: logical operators.*
A year is a leap year if it is divisible by 4, except century years, which must be divisible by 400.

```python
def is_leap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

print([(y, is_leap(y)) for y in (1900, 2000, 2024, 2026)])
```

**Output:**
```
[(1900, False), (2000, True), (2024, True), (2026, False)]
```

**F33. Grade calculator** — *Concepts: `if/elif/else`.*

```python
def grade(marks):
    if marks < 0 or marks > 100:
        return "Invalid"
    if marks >= 90:
        return "A"
    elif marks >= 75:
        return "B"
    elif marks >= 50:
        return "C"
    return "Fail"

print([grade(m) for m in (95, 80, 55, 30, 101)])
```

**Output:**
```
['A', 'B', 'C', 'Fail', 'Invalid']
```

**F34. Right-angled triangle pattern** — *Concepts: nested loops, string repetition.*

```python
rows = 5
for i in range(1, rows + 1):
    print("*" * i)
print()
for i in range(1, rows + 1):
    print(" ".join(str(n) for n in range(1, i + 1)))
```

**Output:**
```
*
**
***
****
*****

1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```

**F35. Pyramid pattern** — *Concepts: spaces and stars.*

```python
rows = 4
for i in range(1, rows + 1):
    print(" " * (rows - i) + "*" * (2 * i - 1))
```

**Output:**
```
   *
  ***
 *****
*******
```

**F36. Pascal's triangle** — *Concepts: building a row from the previous row.*

```python
def pascal(rows):
    row = [1]
    for _ in range(rows):
        yield row
        row = [1] + [a + b for a, b in zip(row, row[1:])] + [1]

for r in pascal(5):
    print(" ".join(map(str, r)).center(20))
```

**Output:**
```
         1          
        1 1         
       1 2 1        
      1 3 3 1       
     1 4 6 4 1      
```

---

## More Number Problems

**F37. Power without `**`** — *Concepts: loop, negative exponents.*

```python
def power(base, exp):
    result = 1
    for _ in range(abs(exp)):
        result *= base
    return result if exp >= 0 else 1 / result

print(power(2, 10), power(5, 0), power(2, -3))
```

**Output:**
```
1024 1 0.125
```

**F38. Count digits** — *Concepts: `while` or `len(str())`.*

```python
def count_digits(n):
    n = abs(n)
    count = 1
    while n >= 10:
        n //= 10
        count += 1
    return count

print(count_digits(0), count_digits(7), count_digits(12345), count_digits(-9876))
```

**Output:**
```
1 1 5 4
```

**F39. Perfect numbers** — *Concepts: divisors.*
A perfect number equals the sum of its proper divisors (6 = 1 + 2 + 3).

```python
def is_perfect(n):
    return n > 1 and sum(d for d in range(1, n) if n % d == 0) == n

print([n for n in range(1, 500) if is_perfect(n)])
```

**Output:**
```
[6, 28, 496]
```

**F40. FizzBuzz** — *Concepts: ordered conditions.*

```python
def fizzbuzz(n):
    if n % 15 == 0:
        return "FizzBuzz"
    if n % 3 == 0:
        return "Fizz"
    if n % 5 == 0:
        return "Buzz"
    return str(n)

print(", ".join(fizzbuzz(i) for i in range(1, 16)))
```

**Output:**
```
1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz
```

---

## More String Problems

**F41. Capitalise each word and clean spaces** — *Concepts: `split`, `join`, `title`.*

```python
text = "   the   quick  brown    fox "
print(" ".join(text.split()).title())
print(" ".join(word.capitalize() for word in text.split()))
```

**Output:**
```
The Quick Brown Fox
The Quick Brown Fox
```

**F42. Anagram check** — *Concepts: `sorted`, `Counter`.*

```python
from collections import Counter

def is_anagram(a, b):
    clean = lambda s: sorted(c.lower() for c in s if c.isalpha())
    return clean(a) == clean(b)

print(is_anagram("Listen", "Silent"), is_anagram("Dormitory", "dirty room"), is_anagram("abc", "abd"))
print(Counter("level") == Counter("level"[::-1]))
```

**Output:**
```
True True False
True
```

---

## Dictionaries

**F43. Merge two dictionaries and invert a dictionary** — *Concepts: `{**a, **b}`, comprehension.*

```python
a = {"x": 1, "y": 2}
b = {"y": 20, "z": 30}
merged = {**a, **b}                       # b wins on the key "y"
print(merged)
inverted = {value: key for key, value in merged.items()}
print(inverted)
```

**Output:**
```
{'x': 1, 'y': 20, 'z': 30}
{1: 'x', 20: 'y', 30: 'z'}
```

**F44. Highest scorer** — *Concepts: `max` with a key, `items()`.*

```python
marks = {"Asha": 88, "Ravi": 72, "Meena": 95, "Kiran": 95}
top = max(marks.values())
print("Top mark:", top)
print("Top scorers:", [name for name, m in marks.items() if m == top])
print("Ranking:", sorted(marks, key=lambda n: (-marks[n], n)))
```

**Output:**
```
Top mark: 95
Top scorers: ['Meena', 'Kiran']
Ranking: ['Kiran', 'Meena', 'Asha', 'Ravi']
```

**F45. Word-length dictionary and grouping by first letter** — *Concepts: `defaultdict`.*

```python
from collections import defaultdict

words = ["apple", "avocado", "banana", "blueberry", "cherry", "apricot"]
lengths = {w: len(w) for w in words}
print(lengths)

groups = defaultdict(list)
for w in words:
    groups[w[0]].append(w)
print(dict(groups))
```

**Output:**
```
{'apple': 5, 'avocado': 7, 'banana': 6, 'blueberry': 9, 'cherry': 6, 'apricot': 7}
{'a': ['apple', 'avocado', 'apricot'], 'b': ['banana', 'blueberry'], 'c': ['cherry']}
```

---

## Matrices, Tuples and Sets

**F46. Matrix addition and row/column sums** — *Concepts: nested lists, `zip`.*

```python
a = [[1, 2, 3], [4, 5, 6]]
b = [[7, 8, 9], [1, 1, 1]]
added = [[x + y for x, y in zip(row_a, row_b)] for row_a, row_b in zip(a, b)]
print(added)
print("row sums:", [sum(row) for row in added])
print("col sums:", [sum(col) for col in zip(*added)])
```

**Output:**
```
[[8, 10, 12], [5, 6, 7]]
row sums: [30, 18]
col sums: [13, 16, 19]
```

**F47. Tuples: min, max and swapping the first and last** — *Concepts: tuples are immutable, so build a new one.*

```python
t = (4, 9, 1, 7)
print(min(t), max(t))
swapped = (t[-1],) + t[1:-1] + (t[0],)
print(swapped)
name, age, city = ("Asha", 21, "Pune")      # unpacking
print(f"{name} is {age} and lives in {city}")
```

**Output:**
```
1 9
(7, 9, 1, 4)
Asha is 21 and lives in Pune
```

**F48. Sets: unique visitors and common interests** — *Concepts: set operations.*

```python
monday = {"asha", "ravi", "meena"}
tuesday = {"ravi", "kiran", "meena", "dev"}
print("came both days:", sorted(monday & tuesday))
print("came only Monday:", sorted(monday - tuesday))
print("total unique visitors:", len(monday | tuesday))
```

**Output:**
```
came both days: ['meena', 'ravi']
came only Monday: ['asha']
total unique visitors: 5
```

---

## Functions

**F49. Temperature converter with default and keyword arguments** — *Concepts: functions, defaults.*

```python
def convert(value, to="F"):
    if to.upper() == "F":
        return value * 9 / 5 + 32
    if to.upper() == "C":
        return (value - 32) * 5 / 9
    raise ValueError("to must be 'F' or 'C'")

print(convert(100), convert(212, to="C"), round(convert(37), 1))
try:
    convert(10, to="K")
except ValueError as error:
    print("Error:", error)
```

**Output:**
```
212.0 100.0 98.6
Error: to must be 'F' or 'C'
```

**F50. Calculator using a dictionary of functions** — *Concepts: first-class functions, `operator` module.*

```python
import operator

OPERATIONS = {
    "+": operator.add,
    "-": operator.sub,
    "*": operator.mul,
    "/": operator.truediv,
    "//": operator.floordiv,
    "**": operator.pow,
}

def calculate(a, symbol, b):
    if symbol not in OPERATIONS:
        raise ValueError(f"unknown operator {symbol!r}")
    try:
        return OPERATIONS[symbol](a, b)
    except ZeroDivisionError:
        return "cannot divide by zero"

for expression in [(8, "+", 2), (8, "/", 2), (8, "**", 3), (8, "/", 0), (7, "//", 2)]:
    print(*expression, "=", calculate(*expression))
```

**Output:**
```
8 + 2 = 10
8 / 2 = 4.0
8 ** 3 = 512
8 / 0 = cannot divide by zero
7 // 2 = 3
```

---

### Chapter F: Skills Map

| Problem group | Main skill practised | Related days |
|---|---|---|
| F1–F15 | Operators, conditions, loops, functions | 3, 5, 6, 12 |
| F16–F20, F41–F42 | Strings and counting | 8, 11 |
| F21–F31 | Lists, searching, sorting, sets | 9, 10 |
| F32–F36 | Conditions and loop patterns | 5, 6, 7 |
| F37–F40 | Number logic and recursion | 6, 13 |
| F43–F45 | Dictionaries and `defaultdict` | 11, 19 |
| F46–F48 | Nested lists, tuples, sets | 9, 10 |
| F49–F50 | Functions and first-class functions | 12, 13 |

---

# CHAPTER G: 30 INTERMEDIATE CODING PROBLEMS WITH SOLUTIONS

> **Level:** these problems combine several ideas (dictionaries + recursion, classes + files, decorators, generators, SQL, algorithms) and are typical of **interview and campus coding rounds**. Spend 20–30 minutes on each before reading the solution. For each solution, also say its **time complexity**.
>
> **Topics:** G1–G6 dictionaries, files and decorators · G7–G10 generators, iterators, context managers · G11–G16 data processing, databases and OOP · G17–G20 stacks, queues, linked lists, trees · G21–G23 graphs · G24–G26 sorting and heaps · G27–G28 arrays and prefix sums · G29–G30 text parsing and matrices.

---

**G1. Flatten a nested dictionary** — *Concepts: recursion, `isinstance`, string building.*
Turn `{"db": {"host": "x"}}` into `{"db.host": "x"}`.

```python
def flatten_dict(d, parent="", sep="."):
    flat = {}
    for key, value in d.items():
        name = f"{parent}{sep}{key}" if parent else str(key)
        if isinstance(value, dict):
            flat.update(flatten_dict(value, name, sep))
        else:
            flat[name] = value
    return flat

config = {"db": {"host": "localhost", "port": 5432, "auth": {"user": "admin"}}, "debug": True}
print(flatten_dict(config))
```

**Output:**
```
{'db.host': 'localhost', 'db.port': 5432, 'db.auth.user': 'admin', 'debug': True}
```

*Complexity:* O(n) for n total values.

**G2. Word frequency from a file** — *Concepts: files, `Counter`, `re`, `tempfile`.*

```python
import re
import tempfile
from collections import Counter
from pathlib import Path

text = """Python is easy to learn.
Python is powerful, and Python is popular.
Easy code, easy tests.
"""

with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "article.txt"
    path.write_text(text, encoding="utf-8")

    counts = Counter()
    with open(path, encoding="utf-8") as f:
        for line in f:                                  # one line in memory at a time
            counts.update(re.findall(r"[a-z']+", line.lower()))

print(counts.most_common(3))
print("distinct words:", len(counts), "| total words:", sum(counts.values()))
```

**Output:**
```
[('python', 3), ('is', 3), ('easy', 3)]
distinct words: 10 | total words: 16
```

**G3. Custom exceptions with data** — *Concepts: exception classes, `raise`, attributes.*

```python
class InsufficientFunds(Exception):
    def __init__(self, balance, amount):
        super().__init__(f"balance {balance} is less than {amount}")
        self.balance = balance
        self.amount = amount
        self.shortfall = amount - balance

def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("amount must be positive")
    if amount > balance:
        raise InsufficientFunds(balance, amount)
    return balance - amount

for amount in (300, 900, -5):
    try:
        print("new balance:", withdraw(500, amount))
    except InsufficientFunds as e:
        print("denied:", e, "| short by", e.shortfall)
    except ValueError as e:
        print("invalid:", e)
```

**Output:**
```
new balance: 200
denied: balance 500 is less than 900 | short by 400
invalid: amount must be positive
```

**G4. A retry decorator with arguments** — *Concepts: decorator factory, closures, `functools.wraps`.*

```python
import functools

def retry(times=3, exceptions=(Exception,)):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except exceptions as error:
                    print(f"  attempt {attempt} failed: {error}")
                    if attempt == times:
                        raise
        return wrapper
    return decorator

calls = {"n": 0}

@retry(times=3, exceptions=(ConnectionError,))
def download():
    calls["n"] += 1
    if calls["n"] < 3:
        raise ConnectionError("server busy")
    return "data received"

print(download())

@retry(times=2, exceptions=(ValueError,))
def always_bad():
    raise ValueError("bad value")

try:
    always_bad()
except ValueError as e:
    print("gave up:", e)
```

**Output:**
```
  attempt 1 failed: server busy
  attempt 2 failed: server busy
data received
  attempt 1 failed: bad value
  attempt 2 failed: bad value
gave up: bad value
```

**G5. A timing decorator that keeps the function's name** — *Concepts: `time.perf_counter`, `wraps`, function attributes.*

```python
import functools
import time

def timed(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        wrapper.last_elapsed = time.perf_counter() - start
        return result
    wrapper.last_elapsed = None
    return wrapper

@timed
def add(a, b):
    """Add two numbers."""
    return a + b

print(add(2, 3), add.__name__, "|", add.__doc__)
print("timing recorded:", add.last_elapsed is not None and add.last_elapsed >= 0)
```

**Output:**
```
5 add | Add two numbers.
timing recorded: True
```

**G6. A memoising decorator** — *Concepts: caching in a dictionary, closures.*

```python
def memoize(func):
    cache = {}
    def wrapper(*args):
        if args not in cache:
            cache[args] = func(*args)
        return cache[args]
    return wrapper

real_calls = 0

@memoize
def slow_square(n):
    global real_calls
    real_calls += 1
    return n * n

print([slow_square(n) for n in [4, 5, 4, 4, 5]], "real calls:", real_calls)
```

**Output:**
```
[16, 25, 16, 16, 25] real calls: 2
```

**G7. An infinite prime generator** — *Concepts: generator, `itertools.islice`.*

```python
from itertools import islice

def primes():
    found = []
    n = 2
    while True:
        if all(n % p for p in found if p * p <= n):
            found.append(n)
            yield n
        n += 1

print(list(islice(primes(), 10)))
```

**Output:**
```
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```

**G8. Batch an iterable into chunks** — *Concepts: iterators, walrus operator, `islice`.*

```python
from itertools import islice

def chunks(iterable, size):
    iterator = iter(iterable)
    while batch := list(islice(iterator, size)):
        yield batch

print(list(chunks(range(7), 3)))
print(list(chunks("abcdef", 2)))
```

**Output:**
```
[[0, 1, 2], [3, 4, 5], [6]]
[['a', 'b'], ['c', 'd'], ['e', 'f']]
```

**G9. A custom iterator class** — *Concepts: `__iter__`, `__next__`, `StopIteration`.*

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

print(list(Countdown(5)))
for n in Countdown(3):
    print(n, end=" ")
print()
```

**Output:**
```
[5, 4, 3, 2, 1]
3 2 1 
```

**G10. A context manager that always cleans up** — *Concepts: `contextlib.contextmanager`, `try/finally`.*

```python
from contextlib import contextmanager

@contextmanager
def managed(name):
    print(f"open {name}")
    try:
        yield name.upper()
    finally:
        print(f"close {name}")

with managed("db") as resource:
    print("using", resource)

try:
    with managed("file"):
        raise RuntimeError("boom")
except RuntimeError as e:
    print("caught:", e)
```

**Output:**
```
open db
using DB
close db
open file
close file
caught: boom
```

**G11. CSV sales report** — *Concepts: `csv.DictReader`, `defaultdict`, formatted tables.*

```python
import csv
import io
from collections import defaultdict

DATA = """region,product,amount
North,Pen,120.50
South,Book,300
North,Book,200
East,Pen,80.25
South,Pen,99.99
"""

totals = defaultdict(float)
for row in csv.DictReader(io.StringIO(DATA)):
    totals[row["region"]] += float(row["amount"])

for region, total in sorted(totals.items(), key=lambda kv: -kv[1]):
    print(f"{region:<6}{total:>10.2f}")
print(f"{'TOTAL':<6}{sum(totals.values()):>10.2f}")
```

**Output:**
```
South     399.99
North     320.50
East       80.25
TOTAL     800.74
```

**G12. JSON settings with defaults (deep merge)** — *Concepts: `json`, recursion, not mutating the defaults.*

```python
import json

DEFAULTS = {"theme": "light", "window": {"width": 800, "height": 600}, "plugins": []}

def deep_merge(base, override):
    result = dict(base)
    for key, value in override.items():
        if isinstance(value, dict) and isinstance(result.get(key), dict):
            result[key] = deep_merge(result[key], value)
        else:
            result[key] = value
    return result

user_settings = json.loads('{"theme": "dark", "window": {"width": 1024}}')
config = deep_merge(DEFAULTS, user_settings)
print(config)
print(DEFAULTS["window"])          # the defaults were not changed
```

**Output:**
```
{'theme': 'dark', 'window': {'width': 1024, 'height': 600}, 'plugins': []}
{'width': 800, 'height': 600}
```

**G13. A SQLite repository class** — *Concepts: `sqlite3`, `with conn`, `row_factory`, `rowcount`.*

```python
import sqlite3

class NoteRepo:
    def __init__(self, path=":memory:"):
        self.conn = sqlite3.connect(path)
        self.conn.row_factory = sqlite3.Row
        self.conn.execute(
            "CREATE TABLE IF NOT EXISTS notes ("
            "id INTEGER PRIMARY KEY AUTOINCREMENT, "
            "title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0)")

    def add(self, title):
        with self.conn:
            cursor = self.conn.execute("INSERT INTO notes (title) VALUES (?)", (title,))
        return cursor.lastrowid

    def all(self):
        return [dict(row) for row in self.conn.execute("SELECT * FROM notes ORDER BY id")]

    def mark_done(self, note_id):
        with self.conn:
            cursor = self.conn.execute("UPDATE notes SET done = 1 WHERE id = ?", (note_id,))
        return cursor.rowcount == 1

    def delete(self, note_id):
        with self.conn:
            cursor = self.conn.execute("DELETE FROM notes WHERE id = ?", (note_id,))
        return cursor.rowcount == 1

repo = NoteRepo()
ids = [repo.add(t) for t in ["Buy milk", "Write notes", "Call mom"]]
print("ids:", ids)
print(repo.mark_done(2), repo.mark_done(99))
print(repo.delete(1), repo.delete(1))
for note in repo.all():
    print(note)
```

**Output:**
```
ids: [1, 2, 3]
True False
True False
{'id': 2, 'title': 'Write notes', 'done': 1}
{'id': 3, 'title': 'Call mom', 'done': 0}
```

**G14. Top 3 customers by total spending** — *Concepts: `GROUP BY`, `SUM`, `ORDER BY`, `LIMIT`.*

```python
import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE orders (customer TEXT, amount REAL)")
conn.executemany("INSERT INTO orders VALUES (?, ?)", [
    ("Asha", 250.0), ("Ravi", 120.5), ("Asha", 99.5), ("Meena", 500.0),
    ("Kiran", 75.0), ("Ravi", 300.0), ("Meena", 20.0), ("Dev", 10.0),
])

query = """
SELECT customer, COUNT(*) AS orders, ROUND(SUM(amount), 2) AS total
FROM orders
GROUP BY customer
ORDER BY total DESC, customer
LIMIT 3
"""
for row in conn.execute(query):
    print(row)
```

**Output:**
```
('Meena', 2, 520.0)
('Ravi', 2, 420.5)
('Asha', 2, 349.5)
```

**G15. Dataclass inventory saved as JSON** — *Concepts: `@dataclass`, `asdict`, `json`, `pathlib`.*

```python
import json
import tempfile
from dataclasses import asdict, dataclass
from pathlib import Path

@dataclass
class Item:
    name: str
    price: float
    qty: int = 0

    def total(self):
        return self.price * self.qty

def save(items, path):
    path.write_text(json.dumps([asdict(i) for i in items], indent=2), encoding="utf-8")

def load(path):
    return [Item(**d) for d in json.loads(path.read_text(encoding="utf-8"))]

items = [Item("pen", 10.5, 4), Item("book", 250.0, 2), Item("bag", 899.99)]
with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "inventory.json"
    save(items, path)
    loaded = load(path)

print(loaded == items)
print(loaded[0])
print("stock value:", round(sum(i.total() for i in loaded), 2))
```

**Output:**
```
True
Item(name='pen', price=10.5, qty=4)
stock value: 542.0
```

**G16. Payroll with polymorphism** — *Concepts: abstract class, inheritance, `__str__`.*

```python
from abc import ABC, abstractmethod

class Worker(ABC):
    def __init__(self, name):
        self.name = name

    @abstractmethod
    def monthly_pay(self):
        ...

    def __str__(self):
        return f"{self.name:<8}{type(self).__name__:<12}{self.monthly_pay():>10,.2f}"

class FullTime(Worker):
    def __init__(self, name, yearly_salary):
        super().__init__(name)
        self.yearly_salary = yearly_salary

    def monthly_pay(self):
        return self.yearly_salary / 12

class PartTime(Worker):
    def __init__(self, name, hourly_rate, hours):
        super().__init__(name)
        self.hourly_rate, self.hours = hourly_rate, hours

    def monthly_pay(self):
        return self.hourly_rate * self.hours

class Contractor(Worker):
    def __init__(self, name, fee, tax_rate=0.10):
        super().__init__(name)
        self.fee, self.tax_rate = fee, tax_rate

    def monthly_pay(self):
        return self.fee * (1 - self.tax_rate)

staff = [FullTime("Asha", 960000), PartTime("Ravi", 400, 80), Contractor("Meena", 50000)]
for person in staff:
    print(person)
print(f"{'TOTAL':<20}{sum(p.monthly_pay() for p in staff):>10,.2f}")
```

**Output:**
```
Asha    FullTime     80,000.00
Ravi    PartTime     32,000.00
Meena   Contractor   45,000.00
TOTAL               157,000.00
```

---


**G17. A stack that returns its minimum in O(1)** — *Concepts: auxiliary stack.*

```python
class MinStack:
    def __init__(self):
        self._items = []
        self._mins = []          # _mins[i] = smallest of _items[0..i]

    def push(self, x):
        self._items.append(x)
        self._mins.append(x if not self._mins else min(x, self._mins[-1]))

    def pop(self):
        self._mins.pop()
        return self._items.pop()

    def top(self):
        return self._items[-1]

    def minimum(self):
        return self._mins[-1]

s = MinStack()
for x in [5, 3, 7, 3, 8]:
    s.push(x)
print(s.minimum())
for _ in range(3):
    s.pop()
print(s.minimum())
s.pop()
print(s.minimum(), s.top())
```

**Output:**
```
3
3
5 5
```

**G18. A queue built from two stacks** — *Concepts: amortised O(1), reversing order twice.*

```python
class QueueTwoStacks:
    def __init__(self):
        self.inbox, self.outbox = [], []

    def enqueue(self, x):
        self.inbox.append(x)

    def dequeue(self):
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())
        if not self.outbox:
            raise IndexError("dequeue from empty queue")
        return self.outbox.pop()

q = QueueTwoStacks()
for x in (1, 2, 3):
    q.enqueue(x)
print(q.dequeue())
q.enqueue(4)
print([q.dequeue() for _ in range(3)])
try:
    q.dequeue()
except IndexError as e:
    print("error:", e)
```

**Output:**
```
1
[2, 3, 4]
error: dequeue from empty queue
```

**G19. Linked list: reverse it and detect a cycle** — *Concepts: nodes, pointers, Floyd's slow/fast pointers.*

```python
class Node:
    def __init__(self, value, next=None):
        self.value, self.next = value, next

def from_list(values):
    head = None
    for v in reversed(values):
        head = Node(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.value)
        head = head.next
    return out

def reverse(head):
    prev = None
    while head:
        nxt = head.next
        head.next = prev
        prev, head = head, nxt
    return prev

def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False

head = from_list([1, 2, 3, 4, 5])
print(to_list(reverse(head)))

cyclic = from_list([1, 2, 3, 4])
tail = cyclic
while tail.next:
    tail = tail.next
tail.next = cyclic.next                   # connect the last node back to the 2nd node
print(has_cycle(cyclic), has_cycle(from_list([1, 2, 3])))
```

**Output:**
```
[5, 4, 3, 2, 1]
True False
```

**G20. Binary search tree: insert, search, in-order, height** — *Concepts: recursion, tree traversal.*

```python
class TreeNode:
    def __init__(self, value):
        self.value, self.left, self.right = value, None, None

def insert(root, value):
    if root is None:
        return TreeNode(value)
    if value < root.value:
        root.left = insert(root.left, value)
    elif value > root.value:
        root.right = insert(root.right, value)
    return root

def contains(root, value):
    while root:
        if value == root.value:
            return True
        root = root.left if value < root.value else root.right
    return False

def inorder(root):
    if root:
        yield from inorder(root.left)
        yield root.value
        yield from inorder(root.right)

def height(root):
    return 0 if root is None else 1 + max(height(root.left), height(root.right))

root = None
for v in [50, 30, 70, 20, 40, 60, 80, 35]:
    root = insert(root, v)

print(list(inorder(root)))          # a BST gives sorted order
print(contains(root, 60), contains(root, 65), "height:", height(root))
```

**Output:**
```
[20, 30, 35, 40, 50, 60, 70, 80]
True False height: 4
```

**G21. Shortest path in a grid (BFS)** — *Concepts: queue (`deque`), visited set, 4 directions.*
`S` is the start, `E` the exit, `#` a wall, `.` free.

```python
from collections import deque

def shortest_path(grid):
    rows, cols = len(grid), len(grid[0])
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "S":
                start = (r, c)
    queue = deque([(start, 0)])
    seen = {start}
    while queue:
        (r, c), steps = queue.popleft()
        if grid[r][c] == "E":
            return steps
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != "#" and (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append(((nr, nc), steps + 1))
    return -1

maze = ["S.#.....",
        ".##.###.",
        "....#...",
        ".##...#E"]
print(shortest_path(maze))
blocked = ["S#E"]
print(shortest_path(blocked))
```

**Output:**
```
12
-1
```

BFS explores level by level, so the first time it reaches `E` is the **shortest** route. *Complexity:* O(rows × cols).

**G22. Count islands (DFS)** — *Concepts: grid traversal, explicit stack.*

```python
def count_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1" and (r, c) not in seen:
                islands += 1
                stack = [(r, c)]
                seen.add((r, c))
                while stack:
                    cr, cc = stack.pop()
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1" and (nr, nc) not in seen:
                            seen.add((nr, nc))
                            stack.append((nr, nc))
    return islands

grid = ["11000",
        "11000",
        "00100",
        "00011"]
print(count_islands(grid))
```

**Output:**
```
3
```

**G23. Dijkstra's shortest paths** — *Concepts: weighted graph, `heapq`.*

```python
import heapq

def dijkstra(graph, start):
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist.get(node, float("inf")):
            continue                              # an outdated entry
        for neighbour, weight in graph[node]:
            new_d = d + weight
            if new_d < dist.get(neighbour, float("inf")):
                dist[neighbour] = new_d
                heapq.heappush(heap, (new_d, neighbour))
    return dist

graph = {
    "A": [("B", 4), ("C", 1)],
    "B": [("D", 1)],
    "C": [("B", 2), ("D", 5)],
    "D": [],
}
print(sorted(dijkstra(graph, "A").items()))
```

**Output:**
```
[('A', 0), ('B', 3), ('C', 1), ('D', 4)]
```

The direct edge `A→B` costs 4, but `A→C→B` costs only 1 + 2 = 3, and `A→C→B→D` costs 4. *Complexity:* O((V + E) log V).

**G24. Merge sort** — *Concepts: divide and conquer, merging.*

```python
def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left, right = merge_sort(nums[:mid]), merge_sort(nums[mid:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:]

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))
print(merge_sort([]), merge_sort([5]))
```

**Output:**
```
[3, 9, 10, 27, 38, 43, 82]
[] [5]
```

*Complexity:* O(n log n) time, O(n) extra space; it is **stable**.

**G25. k-th largest element with a heap** — *Concepts: `heapq`, min-heap of size k.*

```python
import heapq

def kth_largest(nums, k):
    heap = nums[:k]
    heapq.heapify(heap)                  # smallest of the k largest sits on top
    for n in nums[k:]:
        if n > heap[0]:
            heapq.heapreplace(heap, n)
    return heap[0]

data = [3, 2, 1, 5, 6, 4, 9, 8]
print(kth_largest(data, 2), kth_largest(data, 4))
print(sorted(data, reverse=True)[:4])    # check by sorting
print(heapq.nlargest(3, data))           # built-in helper
```

**Output:**
```
8 5
[9, 8, 6, 5]
[9, 8, 6]
```

*Complexity:* O(n log k), better than sorting everything when k is small.

**G26. Top-K frequent words** — *Concepts: `Counter`, sorting with a two-part key.*

```python
from collections import Counter

def top_k_words(words, k):
    counts = Counter(words)
    return sorted(counts, key=lambda w: (-counts[w], w))[:k]      # by count, then alphabetically

words = "the day is sunny the the sunny is is".split()
print(top_k_words(words, 3))
print(Counter(words).most_common(2))
```

**Output:**
```
['is', 'the', 'sunny']
[('the', 3), ('is', 3)]
```

**G27. Three-sum** — *Concepts: sorting, two pointers, skipping duplicates.*
Find all unique triplets that add up to zero.

```python
def three_sum(nums):
    nums = sorted(nums)
    result = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue                                   # skip duplicate first numbers
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                result.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
    return result

print(three_sum([-1, 0, 1, 2, -1, -4]))
print(three_sum([0, 0, 0, 0]), three_sum([1, 2, 3]))
```

**Output:**
```
[[-1, -1, 2], [-1, 0, 1]]
[[0, 0, 0]] []
```

*Complexity:* O(n²).

**G28. Subarrays with sum k (prefix sums)** — *Concepts: running total, dictionary of counts.*

```python
from collections import defaultdict

def count_subarrays(nums, k):
    seen = defaultdict(int)
    seen[0] = 1                       # the empty prefix
    running = count = 0
    for n in nums:
        running += n
        count += seen[running - k]    # earlier prefixes that leave exactly k
        seen[running] += 1
    return count

print(count_subarrays([1, 1, 1], 2))
print(count_subarrays([1, 2, 3, -3, 3], 3))
```

**Output:**
```
2
5
```

*Complexity:* O(n) time, instead of O(n²) with two loops.

**G29. Parse a log file with regular expressions** — *Concepts: `re` named groups, `Counter`, skipping bad lines.*

```python
import re
from collections import Counter

LOG = """2026-12-01 10:00:01 INFO 192.168.1.5 GET /home 200
2026-12-01 10:00:05 ERROR 10.0.0.7 POST /login 500
2026-12-01 10:01:11 INFO 192.168.1.5 GET /cart 200
this line is corrupted
2026-12-01 10:02:30 WARN 10.0.0.7 GET /search 404
2026-12-01 10:03:45 INFO 172.16.0.2 GET /home 200
2026-12-01 10:04:50 ERROR 192.168.1.5 POST /pay 502
"""

pattern = re.compile(
    r"^(?P<date>\S+) (?P<time>\S+) (?P<level>[A-Z]+) (?P<ip>\S+) "
    r"(?P<method>[A-Z]+) (?P<path>\S+) (?P<status>\d{3})$")

levels, ips, bad_lines = Counter(), Counter(), 0
for line in LOG.splitlines():
    match = pattern.match(line)
    if not match:
        bad_lines += 1
        continue
    levels[match["level"]] += 1
    if match["level"] == "ERROR":
        ips[match["ip"]] += 1

print(dict(levels))
print("errors by ip:", dict(ips))
print("unparsable lines:", bad_lines)
```

**Output:**
```
{'INFO': 3, 'ERROR': 2, 'WARN': 1}
errors by ip: {'10.0.0.7': 1, '192.168.1.5': 1}
unparsable lines: 1
```

**G30. Spiral order of a matrix** — *Concepts: shrinking boundaries.*

```python
def spiral(matrix):
    result = []
    top, bottom, left, right = 0, len(matrix) - 1, 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        result += matrix[top][left:right + 1]                       # left to right
        result += [matrix[r][right] for r in range(top + 1, bottom + 1)]   # top to bottom
        if top < bottom:
            result += matrix[bottom][left:right][::-1]              # right to left
        if left < right:
            result += [matrix[r][left] for r in range(bottom - 1, top, -1)]  # bottom to top
        top, bottom, left, right = top + 1, bottom - 1, left + 1, right - 1
    return result

m = [[1, 2, 3, 4],
     [5, 6, 7, 8],
     [9, 10, 11, 12]]
print(spiral(m))
print(spiral([[1], [2], [3]]), spiral([[1, 2, 3]]))
```

**Output:**
```
[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
[1, 2, 3] [1, 2, 3]
```

---

### Chapter G: Skills Map

| Problems | Skill | Pattern to remember |
|---|---|---|
| G1, G12 | Recursion on nested data | "If it is a dict, recurse; otherwise record it." |
| G3–G6 | Exceptions and decorators | Decorator factory = three nested functions. |
| G7–G10 | Lazy evaluation | `yield`, `__next__`, `try/finally`. |
| G11, G13–G15 | Data processing and storage | `defaultdict`, `Counter`, `?` placeholders, `asdict`. |
| G16 | Polymorphism | Same method name, different behaviour. |
| G17–G20 | Stacks, queues, lists, trees | Extra stack for the minimum; slow/fast pointers; in-order = sorted. |
| G21–G23 | Graph search | BFS = fewest steps; DFS = connected parts; Dijkstra = weighted shortest path. |
| G24–G26 | Sorting and heaps | Divide and conquer; keep only k items in a heap. |
| G27–G28 | Arrays | Two pointers after sorting; prefix sums with a dictionary. |
| G29–G30 | Parsing and matrices | Named groups; shrinking boundaries. |

---

# CHAPTER H: COMPLETE PROJECT IDEAS FOR A BEGINNER PYTHON DEVELOPER

> **Why projects?** Reading teaches you what Python *can* do; projects teach you what *you* can do. Employers and interviewers care about projects more than certificates. Build in small steps (Day 29, section 29.2), keep every project in Git, and write a README.

## H.1 How to Choose a Project

1. Pick something **you would use yourself** (budget, study timetable, file clean-up). You will finish it because you care.
2. Pick a size you can finish in **one to two weeks**. A small finished project beats a large abandoned one.
3. Each project should add **one new skill** (a database, an API, tests, a file format).
4. Write the **requirements first** (what it does, what it does not do).

## H.2 Level 1 Projects (after Week 1: variables, conditions, loops, functions)

| # | Project | Main features | Skills practised | Time |
|---|---|---|---|---|
| 1 | **Number guessing game** | Random secret, hints "higher/lower", count attempts, best score | `random`, loops, conditions | 2–3 h |
| 2 | **Rock–Paper–Scissors** | Play against the computer, running score | `random`, functions, dictionaries | 2–3 h |
| 3 | **Calculator** | Add, subtract, multiply, divide, power; history | Functions, exceptions, lists | 3 h |
| 4 | **Unit converter** | Length, weight, temperature, currency (fixed rates) | Dictionaries, functions, formatting | 3 h |
| 5 | **Quiz game** | Questions in a list of dicts, score, percentage, feedback | Data structures, loops | 3–4 h |
| 6 | **Password generator and strength checker** | Random password with chosen length; rate strength | `secrets`, `string`, conditions | 3 h |
| 7 | **Hangman** | Pick a word, guess letters, lives, display progress | Strings, sets, loops | 4 h |
| 8 | **Tic-tac-toe (two players)** | Board display, win/draw check | Nested lists, functions | 4–5 h |

## H.3 Level 2 Projects (after Weeks 2–3: data structures, files, OOP)

| # | Project | Main features | Skills practised | Time |
|---|---|---|---|---|
| 9 | **Contact book** (Day 14) | Add, search, edit, delete; save to a file | Dicts, JSON, menus | 1 day |
| 10 | **Student marks manager** | Add students and marks, averages, ranking, CSV export | Classes, `csv`, sorting | 1 day |
| 11 | **To-do list** | Add, complete, delete, priorities, due dates, save | OOP, `datetime`, JSON | 1 day |
| 12 | **Library system** | Books, members, borrow / return rules, fines | OOP, custom exceptions | 1–2 days |
| 13 | **Bank management system** (Day 21) | Accounts, deposit, withdraw, transfer, statement | OOP, file or DB storage | 2 days |
| 14 | **Inventory manager** | Products, stock levels, low-stock report | Dataclasses, JSON/CSV | 1–2 days |
| 15 | **Text adventure** | Rooms, items, commands, win/lose | Dictionaries, state, loops | 2 days |
| 16 | **Flashcards app** | Decks, review sessions, remember which cards were missed | JSON, random, OOP | 1–2 days |

## H.4 Level 3 Projects (after Week 4: databases, APIs, testing)

| # | Project | Main features | Skills practised | Time |
|---|---|---|---|---|
| 17 | **Expense tracker** (Day 29) | CRUD, categories, monthly summary, CSV export | SQLite, `pytest`, modules | 2–3 days |
| 18 | **Employee management system** (Day 29) | Employee types, payroll, search, reports | OOP, SQLite | 3 days |
| 19 | **Weather application** (Day 29) | City search, current weather, offline tests with mocks | `requests`, JSON, mocking | 2 days |
| 20 | **File organiser** (Day 29) | Sort files by type, dry run, report | `pathlib`, `shutil` | 1–2 days |
| 21 | **Log analyser** (Chapter G, G29) | Parse logs, count levels, top IPs, report | `re`, `Counter`, files | 1–2 days |
| 22 | **URL shortener** | Create short codes, redirect table, click counts | SQLite, hashing, uniqueness | 2 days |
| 23 | **Notes app with search** | Notes with tags, full-text search, export | SQLite, `argparse` | 2–3 days |
| 24 | **CSV data analyser** | Load a CSV, summary statistics, top-N, chart | `csv`/`pandas`, `matplotlib` | 2–3 days |
| 25 | **Habit tracker** | Daily check-ins, streaks, weekly report | Dates, SQLite, tests | 3 days |
| 26 | **REST API for tasks** (Day 25 style) | CRUD endpoints, JSON, status codes | `http.server` or FastAPI | 3 days |
| 27 | **Web page change monitor** | Fetch a page politely, compare with the last copy, report changes | `requests`, hashing, scheduling | 2 days |
| 28 | **Command-line quiz platform** | Quiz packs in JSON, scores in SQLite, leaderboard | Everything above | 4–5 days |

> **Scraping etiquette:** only fetch pages you are allowed to fetch, read the site's terms and `robots.txt`, add delays, identify your program, and prefer an official API whenever one exists.

## H.5 What Each Project Teaches (Pick by Weakness)

| If you are weak in… | Build… |
|---|---|
| Loops and conditions | #1, #2, #7, #8 |
| Strings and dictionaries | #4, #5, #7, #15 |
| Classes and objects | #10, #12, #13, #14 |
| File handling | #9, #11, #16, #20 |
| SQL and databases | #17, #18, #22, #23, #25 |
| APIs and HTTP | #19, #26, #27 |
| Testing and quality | any project: add `pytest` tests and run them in GitHub Actions |
| Algorithms | #8, #15, plus Chapters F and G |

## H.6 Three Starter Cores (tested)

A good way to start is to write the **logic** as small pure functions that you can test, and add the menu afterwards. Here are three such cores.

**1. Guessing game logic (testable, because the "random" secret is passed in)**

```python
import random

def check_guess(secret, guess):
    if guess < secret:
        return "higher"
    if guess > secret:
        return "lower"
    return "correct"

def play(secret, guesses):
    for attempt, guess in enumerate(guesses, start=1):
        result = check_guess(secret, guess)
        print(f"attempt {attempt}: {guess} -> {result}")
        if result == "correct":
            return attempt
    return None

rng = random.Random(7)                  # a fixed seed makes the "random" number repeatable
secret = rng.randint(1, 20)
print("secret is", secret)
print("solved in", play(secret, [10, 15, 12, secret]), "attempts")
```

**Output:**
```
secret is 11
attempt 1: 10 -> higher
attempt 2: 15 -> lower
attempt 3: 12 -> lower
attempt 4: 11 -> correct
solved in 4 attempts
```

**2. Password strength checker**

```python
import string

def strength(password):
    score = 0
    score += len(password) >= 8
    score += len(password) >= 12
    score += any(c.islower() for c in password)
    score += any(c.isupper() for c in password)
    score += any(c.isdigit() for c in password)
    score += any(c in string.punctuation for c in password)
    levels = ["very weak", "very weak", "weak", "fair", "good", "strong", "excellent"]
    return score, levels[score]

for pw in ["abc", "password", "Password1", "Tr0ub4dor&3x", "correct-Horse-Battery-9"]:
    print(f"{pw:<25} {strength(pw)}")
```

**Output:**
```
abc                       (1, 'very weak')
password                  (2, 'weak')
Password1                 (4, 'good')
Tr0ub4dor&3x              (6, 'excellent')
correct-Horse-Battery-9   (6, 'excellent')
```

To *generate* passwords use the `secrets` module (`secrets.choice`, `secrets.token_urlsafe`), not `random`, because `secrets` is designed for security.

**3. Quiz engine**

```python
QUESTIONS = [
    {"q": "Which keyword defines a function?", "options": ["def", "func", "lambda"], "answer": "def"},
    {"q": "What is len([1, 2, 3])?", "options": ["2", "3", "4"], "answer": "3"},
    {"q": "Which type is immutable?", "options": ["list", "dict", "tuple"], "answer": "tuple"},
]

def grade(questions, given_answers):
    correct = sum(1 for q, a in zip(questions, given_answers) if q["answer"] == a)
    return correct, len(questions), round(100 * correct / len(questions), 1)

print(grade(QUESTIONS, ["def", "3", "list"]))
```

**Output:**
```
(2, 3, 66.7)
```

## H.7 Project Quality Checklist (Before You Put It on GitHub)

- [ ] **README** with: what it does, a screenshot or sample output, install steps, how to run, how to test.
- [ ] **Folder structure** with separate modules; no 1000-line single file.
- [ ] **`requirements.txt`** (or `pyproject.toml`) and a **`.gitignore`** (`.venv/`, `__pycache__/`, `*.db`, `.env`).
- [ ] **No secrets** in the repository (API keys, passwords). Read them from environment variables.
- [ ] **Input validation** and friendly error messages.
- [ ] **Tests** that pass with one command (`pytest -q`).
- [ ] **Meaningful commit messages** ("Add CSV export", not "update").
- [ ] A short **"Future improvements"** list, which shows that you can think ahead.

## H.8 How to Present Your Projects

1. Pin your **three best** repositories on your GitHub profile.
2. In each README, start with **one sentence** on the problem it solves.
3. Record a short **demo GIF** or paste a sample session.
4. In interviews use the pattern: *problem → design → one challenge → result → next improvement.*

---

# CHAPTER I: RECOMMENDED NEXT STEPS

You now know the **core of Python**. The best next step depends on what you want to build. The seven areas below all build directly on what you learned in these 30 days.

## I.1 Choose Your Path

| Goal | Learn next | Uses from these notes |
|---|---|---|
| Build web APIs quickly | **FastAPI** | Functions, type hints, JSON, HTTP, `pytest` |
| Build full web sites | **Django** | OOP, SQL, modules, packages, virtual environments |
| Fast numerical computing | **NumPy** | Lists, loops, comprehensions, indexing |
| Data analysis | **Pandas** | Dictionaries, CSV, files, SQL ideas |
| Machine learning | **Scikit-learn** | NumPy + Pandas, functions, testing |
| Deep learning | **PyTorch** | OOP, NumPy, functions, patience |
| Generative AI applications | **LLM APIs, embeddings, RAG** | `requests`/SDKs, JSON, environment variables, files |

**A sensible order:** *(Option A, data/AI)* Python → NumPy → Pandas → Scikit-learn → PyTorch → Generative AI. *(Option B, web)* Python → SQL → FastAPI → Django → deployment. You can mix the two: many AI products are a FastAPI back end around a model.

> **Note on the examples below:** FastAPI, NumPy, Pandas, Scikit-learn and Django examples were **run** in the same way as the rest of these notes, and their outputs are real. The PyTorch and Generative-AI API examples need packages, hardware or an API key that were not available here, so they are marked **"not run"**: treat them as patterns and check the official documentation for the exact current API.

## I.2 FastAPI: Modern Web APIs

**What it is:** a framework for building REST APIs with Python type hints. It validates input automatically, produces interactive documentation at `/docs`, and is very fast to write.

**Prerequisites:** functions, dictionaries, JSON, HTTP verbs and status codes (Day 25), type hints, `pytest` (Day 26).

```bash
python -m venv .venv && source .venv/bin/activate
pip install fastapi uvicorn httpx          # httpx is needed for the test client
uvicorn main:app --reload                  # run the server; open http://127.0.0.1:8000/docs
```

The following program defines an API and tests it **without starting a server**, using FastAPI's `TestClient`:

```python
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient
from pydantic import BaseModel

app = FastAPI()
items = {}

class Item(BaseModel):
    name: str
    price: float

@app.post("/items/{item_id}", status_code=201)
def create_item(item_id: int, item: Item):
    items[item_id] = item
    return {"id": item_id, **item.model_dump()}

@app.get("/items/{item_id}")
def read_item(item_id: int):
    if item_id not in items:
        raise HTTPException(status_code=404, detail="Item not found")
    return items[item_id]

client = TestClient(app)
response = client.post("/items/1", json={"name": "pen", "price": 10.5})
print(response.status_code, response.json())
print(client.get("/items/1").json())
missing = client.get("/items/99")
print(missing.status_code, missing.json())
invalid = client.post("/items/2", json={"name": "no price"})
print(invalid.status_code, invalid.json()["detail"][0]["type"])
```

**Output:**
```
201 {'id': 1, 'name': 'pen', 'price': 10.5}
{'name': 'pen', 'price': 10.5}
404 {'detail': 'Item not found'}
422 missing
```

What you see: the **path parameter** `item_id` is converted to `int`; the JSON body is validated by the `Item` model (a missing `price` gives status `422` automatically); `HTTPException` gives a proper `404`. **Next topics:** query parameters, response models, dependency injection, databases (SQLModel/SQLAlchemy), authentication, background tasks, deployment.

## I.3 Django: The Full Web Framework

**What it is:** a "batteries-included" framework with an ORM (database layer), admin site, user authentication, forms and templates. Good for content sites, dashboards and business apps.

**Prerequisites:** OOP and inheritance (Days 20–21), SQL basics (Day 24), packages and modules (Day 19), virtual environments (Day 27).

This is a real run of the commands that start every Django project:

```text
$ pip install django
$ django-admin startproject mysite
$ cd mysite
$ find . -not -path "*/__pycache__*" | sort
.
./manage.py
./mysite
./mysite/__init__.py
./mysite/asgi.py
./mysite/settings.py
./mysite/urls.py
./mysite/wsgi.py
$ python manage.py check
System check identified no issues (0 silenced).
$ python manage.py runserver        # then open http://127.0.0.1:8000/
```

The core ideas to learn: **project vs app** (`python manage.py startapp shop`), **models** (Python classes that become database tables), **migrations** (`makemigrations`, `migrate`), **views** (functions or classes that return responses), **URL routing**, **templates**, the **admin site**, and **forms**.

A model looks like ordinary OOP (shown as a pattern; it must live inside a Django app):

```python
# shop/models.py   (pattern; run inside a Django project)
from django.db import models

class Product(models.Model):
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
```

## I.4 NumPy: Fast Arrays

**What it is:** the foundation of scientific Python: `ndarray`, a fixed-type multi-dimensional array with **vectorised** operations (no Python loops) and broadcasting.

```bash
pip install numpy
```

```python
import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])
print(a.shape, a.mean(), a.sum(axis=0))
print(a * 2)
print(a[:, 1])                      # the whole second column
print(np.arange(0, 1, 0.25))
print((a > 2).sum())                # how many items are greater than 2
```

**Output:**
```
(2, 3) 3.5 [5 7 9]
[[ 2  4  6]
 [ 8 10 12]]
[2 5]
[0.   0.25 0.5  0.75]
4
```

**Compare with plain Python:** `[x * 2 for x in row]` needs a loop for each row; `a * 2` does everything at once, in compiled code. **Learn next:** indexing and slicing, broadcasting, `reshape`, `axis`, random numbers (`np.random.default_rng`), linear algebra.

## I.5 Pandas: Tables of Data

**What it is:** `DataFrame`, a table with labelled columns, for loading (CSV, Excel, SQL, JSON), cleaning, grouping and analysing data.

```bash
pip install pandas
```

```python
import pandas as pd

df = pd.DataFrame({
    "name": ["Asha", "Ravi", "Meena", "Kiran", "Dev"],
    "dept": ["IT", "HR", "IT", "Sales", "HR"],
    "salary": [75000, 52000, 82000, 61000, 48000],
})
print(df.groupby("dept")["salary"].mean())
print()
print(df[df["salary"] > 60000].sort_values("salary", ascending=False))
```

**Output:**
```
dept
HR       50000.0
IT       78500.0
Sales    61000.0
Name: salary, dtype: float64

    name   dept  salary
2  Meena     IT   82000
0   Asha     IT   75000
3  Kiran  Sales   61000
```

**Compare with plain Python:** this is the `defaultdict` + `sum / len` + `sorted(..., key=...)` pattern from the earlier days, in two lines. **Learn next:** `read_csv`, `isna`/`fillna`, `merge` (SQL joins), `pivot_table`, dates, and plotting with `matplotlib`.

## I.6 Scikit-learn: Classical Machine Learning

**What it is:** a library with ready-made algorithms for classification, regression, clustering, preprocessing and model evaluation, with one consistent interface: `fit`, `predict`, `score`.

```bash
pip install scikit-learn
```

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

model = KNeighborsClassifier(n_neighbors=3)
model.fit(X_train, y_train)
print("training rows:", len(X_train), "| test rows:", len(X_test))
print("accuracy on unseen data:", round(model.score(X_test, y_test), 3))
print("prediction for one flower:", model.predict([[5.1, 3.5, 1.4, 0.2]])[0])
```

**Output:**
```
training rows: 105 | test rows: 45
accuracy on unseen data: 1.0
prediction for one flower: 0
```

The flower data set is built into the library. The important habit is shown by `train_test_split`: **always measure a model on data it has not seen**. The predicted class `0` stands for the species *setosa*. A score of `1.0` means every one of the 45 test flowers was classified correctly; on harder data you will see lower numbers, and exact values can differ slightly between library versions. **Learn next:** pipelines, cross-validation, feature scaling, decision trees and random forests, confusion matrices, avoiding data leakage.

## I.7 PyTorch: Deep Learning

**What it is:** a library for building and training neural networks, with tensors (like NumPy arrays that can use a GPU) and **automatic differentiation**.

**Prerequisites:** OOP (a model is a class), NumPy, functions, a little calculus and linear algebra.

```bash
# choose the right command for your computer at pytorch.org ("Get Started")
pip install torch
```

**Not run in these notes** (PyTorch was not installed in the environment used to check them). This is the standard training-loop pattern; the result should approach weight 2 and bias 1:

```python
import torch

x = torch.tensor([[1.0], [2.0], [3.0], [4.0]])
y = 2 * x + 1                                   # the rule the model must discover

model = torch.nn.Linear(1, 1)                   # y = weight * x + bias
loss_fn = torch.nn.MSELoss()
optimizer = torch.optim.SGD(model.parameters(), lr=0.05)

for epoch in range(500):
    optimizer.zero_grad()                       # 1. clear old gradients
    loss = loss_fn(model(x), y)                 # 2. forward pass and loss
    loss.backward()                             # 3. backward pass (gradients)
    optimizer.step()                            # 4. update the weights

print(model.weight.item(), model.bias.item())
```

**Learn next:** `Dataset` and `DataLoader`, `nn.Module` classes, GPU use (`.to("cuda")`), saving models, convolutional and sequence models, and using pre-trained models.

## I.8 Generative AI: Applications with Large Language Models

**What it is:** building programs that use large language models (LLMs) for writing, summarising, answering questions, extracting data and acting as assistants. As a Python developer you mostly **call an API**, prepare good input, and process the output.

**Key ideas:** *prompt* (the instructions you send), *tokens* (pieces of text the model reads and writes), *temperature* (how random the output is), *context window* (how much text fits at once), *embeddings* (numbers that capture meaning), **RAG** (retrieval-augmented generation: find relevant documents first, then give them to the model), *tool use / agents* (the model asks your code to run functions), *evaluation* and *safety* (test the answers; never trust them blindly).

**Calling an LLM API (not run here, because it needs an account and a secret key):**

```python
import anthropic

client = anthropic.Anthropic()          # reads the key from the ANTHROPIC_API_KEY environment variable
message = client.messages.create(
    model="claude-sonnet-5-5",          # check the documentation for current model names
    max_tokens=300,
    messages=[{"role": "user", "content": "Explain list comprehensions in two sentences."}],
)
print(message.content[0].text)
```

Never write the key into the program or into Git. Keep it in an environment variable or in a `.env` file listed in `.gitignore`.

**The "retrieval" half of RAG, in plain Python (this one runs offline).** Real systems use embeddings from a model; this toy version compares word counts with cosine similarity, but the **idea is identical**: find the most relevant document for a question, then put it in the prompt.

```python
import math
import re
from collections import Counter

DOCS = {
    "refunds": "You can request a refund within 30 days of purchase using the orders page.",
    "shipping": "Standard shipping takes 3 to 5 working days and tracking is sent by email.",
    "passwords": "Reset your password from the login page by choosing forgot password.",
}

def vectorise(text):
    return Counter(re.findall(r"[a-z]+", text.lower()))

def cosine(a, b):
    dot = sum(a[w] * b[w] for w in a)
    norm = math.sqrt(sum(v * v for v in a.values())) * math.sqrt(sum(v * v for v in b.values()))
    return dot / norm if norm else 0.0

def retrieve(question, docs):
    q = vectorise(question)
    return max(docs, key=lambda name: cosine(q, vectorise(docs[name])))

for question in ["How do I get a refund?", "how long does shipping take", "I forgot my password"]:
    best = retrieve(question, DOCS)
    print(f"{question!r:35} -> {best}")

best = retrieve("how long does shipping take", DOCS)
prompt = f"Answer using only this document:\n{DOCS[best]}\n\nQuestion: how long does shipping take"
print(prompt)
```

**Output:**
```
'How do I get a refund?'            -> refunds
'how long does shipping take'       -> shipping
'I forgot my password'              -> passwords
Answer using only this document:
Standard shipping takes 3 to 5 working days and tracking is sent by email.

Question: how long does shipping take
```

**Learn next:** prompt design, structured output (JSON), embeddings and vector search, chunking documents, evaluating answers, handling errors, rate limits and costs, and privacy (do not send personal data you are not allowed to share).

## I.9 A Six-Month Learning Plan

| Month | Focus | Output |
|---|---|---|
| 1 | Strengthen the core: redo Chapters F and G, add tests to all your projects | 3 polished GitHub projects |
| 2 | SQL in depth + **FastAPI** | A REST API with a database and tests |
| 3 | **NumPy** and **Pandas** | A data-analysis notebook on a data set you care about |
| 4 | **Scikit-learn** | A small prediction project with proper evaluation |
| 5 | **Django** *or* **PyTorch** (choose by goal) | A web app, or a small neural network |
| 6 | **Generative AI** application + deployment | A small RAG or assistant app, deployed and documented |

## I.10 Habits That Keep You Improving

- **Code every day**, even for 30 minutes. Consistency beats long, rare sessions.
- **Read other people's code** on GitHub and in the standard library.
- **Read the official documentation first:** `docs.python.org`, `fastapi.tiangolo.com`, `docs.djangoproject.com`, `numpy.org`, `pandas.pydata.org`, `scikit-learn.org`, `pytorch.org`.
- **Write tests** and **use Git** for everything.
- **Teach** what you learn (notes, blog posts, explaining to a friend).
- **Contribute** small fixes (documentation, typos, tests) to open-source projects.

---

# CHAPTER J: COMPLETE GLOSSARY OF PYTHON TERMINOLOGY

> This glossary merges the terms introduced in Parts 1–4 with the terms of Part 5. Each entry is a short, simple definition; the day where a term is taught is easy to find with the *Syllabus Coverage Verification* (Chapter K) or by searching the notes.

### A

| Term | Simple Meaning |
|------|----------------|
| **Abstract class** | A class that cannot be instantiated and declares methods (`@abstractmethod`) that subclasses must implement. |
| **Abstraction** | Showing only what is needed and hiding the details. |
| **Algorithm** | A step-by-step method for solving a problem. |
| **Annotation / type hint** | Extra information about expected types, such as `def f(x: int) -> str`. Python does not enforce it at run time. |
| **API** | A set of rules that lets one program use the features of another. |
| **Argument** | The actual value you pass when calling a function. |
| **Argument unpacking** | Using `*` or `**` to spread a list or dictionary into function arguments: `f(*args, **kwargs)`. |
| **Assertion** | A check that stops the program if a condition is false. |
| **Assignment** | Binding a name to a value with `=`. |
| **Attribute** | A variable that belongs to an object or class. |

### B

| Term | Simple Meaning |
|------|----------------|
| **Base case** | The condition in a recursive function that stops the recursion. |
| **BFS (breadth-first search)** | Graph search that visits all neighbours of a node before going deeper; finds the fewest steps with a queue. |
| **Big O** | A way of describing how running time or memory grows with input size. |
| **Binary search** | Searching a **sorted** sequence by repeatedly halving the range; O(log n). |
| **Block** | A group of indented lines that belong together. |
| **Boolean** | A value that is either `True` or `False`. |
| **Branch** | A separate line of development in Git. |
| **Bytecode** | The low-level instructions Python compiles your source into before running it on the Python Virtual Machine. |

### C

| Term | Simple Meaning |
|------|----------------|
| **Cache / memoization** | Storing results of expensive calls so repeated calls are instant (`functools.lru_cache`). |
| **Call stack** | The list of active function calls; shown in a traceback. |
| **Class** | A blueprint for creating objects. |
| **Class attribute** | A variable defined in the class body and shared by all instances. |
| **Class method** | A method that receives the class (`cls`) instead of an instance; used for alternative constructors. |
| **Clone** | Copying a remote Git repository to your computer (`git clone`). |
| **Closure** | An inner function that remembers variables from the function that created it. |
| **Commit** | A saved snapshot of the project in Git. |
| **Complexity (time / space)** | How the running time or memory use grows as the input size grows (written with Big O). |
| **Composition** | Building a class by putting other objects inside it ("has-a"). |
| **Comprehension** | A short one-line way to build a list, set, or dictionary from an iterable. |
| **Condition** | An expression that gives `True` or `False`. |
| **Connection / cursor** | In `sqlite3`: the connection links to the database file; the cursor runs queries and fetches rows. |
| **Constraint** | A database rule such as `NOT NULL`, `UNIQUE`, `CHECK` or `FOREIGN KEY`. |
| **Constructor** | The special method `__init__` that runs when an object is created. |
| **Context manager** | An object used with `with` that sets things up and cleans up automatically. |
| **CRUD** | Create, Read, Update, Delete: the four basic data operations. |
| **CSV** | Comma-separated values: a plain-text table format. |

### D

| Term | Simple Meaning |
|------|----------------|
| **Database** | An organised store of data that programs can search and change safely. |
| **Dataclass** | A class decorated with `@dataclass` that automatically gets `__init__`, `__repr__` and `__eq__` from its fields. |
| **Data type** | The kind of value: number, text, True/False, etc. |
| **Debugger** | A tool (such as `pdb` or the VS Code debugger) that lets you pause a program and inspect it line by line. |
| **Decorator** | A function that takes a function and returns an improved version of it. |
| **Decorator factory** | A function that takes arguments and returns a decorator, such as `@retry(times=3)`. |
| **Default argument** | A parameter value used when the caller does not supply one; never use a mutable default. |
| **Dependency** | A package that your project needs in order to run. |
| **Deserialization** | Converting stored text (like JSON) back into Python data. |
| **DFS (depth-first search)** | Graph search that goes as deep as possible before backtracking; uses recursion or a stack. |
| **Dictionary** | A collection of unique keys mapped to values (`dict`). |
| **Docstring** | A string right after `def` or `class` that documents it; read with `help()`. |
| **Dunder method** | A method with double underscores, such as `__init__` or `__str__`; Python calls it automatically. |
| **Dynamic programming** | Solving a problem by storing answers to overlapping smaller sub-problems. |
| **Dynamic typing** | Variables have no fixed type; the type belongs to the value. |

### E

| Term | Simple Meaning |
|------|----------------|
| **Edge case** | An unusual input (empty, one item, negative, very large) that must still work. |
| **Encapsulation** | Keeping data and the code that uses it together, and protecting the data. |
| **Endpoint** | One URL of an API that does one job. |
| **Enumerate** | Built-in that gives `(index, value)` pairs while looping. |
| **Environment variable** | A named value set outside the program (often used for secrets such as API keys). |
| **Escape sequence** | A special character inside a string, like `\n` for a new line. |
| **Exception** | An error that happens while the program is running. |
| **Expression** | Code that produces a value, like `2 + 3`. |

### F

| Term | Simple Meaning |
|------|----------------|
| **File object** | The object returned by `open()`; you read or write through it. |
| **Fixture** | Prepared data or objects that tests use (in `pytest`, a function marked `@pytest.fixture`). |
| **Floating-point error** | Tiny rounding errors in decimal arithmetic, such as `0.1 + 0.2` giving `0.30000000000000004`. |
| **Foreign key** | A column that points to the primary key of another table. |
| **f-string** | A string with an `f` prefix that evaluates expressions inside `{}`. |
| **Function** | A named, reusable block of code. |

### G

| Term | Simple Meaning |
|------|----------------|
| **Generator** | A function that uses `yield` to produce values one by one, remembering where it stopped. |
| **GIL** | The Global Interpreter Lock in CPython: only one thread runs Python bytecode at a time. |
| **Git** | A version-control system that records the history of your files. |
| **GitHub** | A website that hosts Git repositories for sharing and teamwork. |
| **Graph** | A set of nodes connected by edges. |

### H

| Term | Simple Meaning |
|------|----------------|
| **Handler** | The `except` block that deals with an exception. |
| **Hashable** | Has a fixed value that never changes, so it can be a dict key or set item. |
| **Hashing** | Turning a value into a number (hash) used to find it quickly in a dictionary or set. |
| **Hash table** | A structure that finds items quickly using a hash of the key (Python's `dict` and `set`). |
| **Heap / priority queue** | A structure that always gives the smallest (or largest) item first; `heapq`. |
| **Higher-order function** | A function that takes a function as input or returns one. |
| **HTTP** | The protocol that web clients and servers use to exchange requests and responses. |

### I

| Term | Simple Meaning |
|------|----------------|
| **Identity** | Which object a name refers to; compared with `is`. |
| **Immutability** | The property of not being changeable after creation. |
| **Import** | Loading a module so that its names can be used. |
| **Indentation** | Spaces at the start of a line. Python uses them to group code. |
| **Index** | The position number of an item. The first item is index 0. |
| **Inheritance** | A class receiving the features of another class. |
| **Instance** | An object created from a class. |
| **Integrity error** | A database error raised when a constraint is broken. |
| **Interpreter** | A tool that reads your Python code and runs it line by line. |
| **Iterable** | Something you can loop over (a string, a range, a list). |
| **Iteration** | One round of a loop. |
| **Iterator** | An object that hands out one item at a time with `next()`. |

### J

| Term | Simple Meaning |
|------|----------------|
| **JSON** | JavaScript Object Notation: a text format for structured data (objects, arrays, strings, numbers, booleans, null). |

### K

| Term | Simple Meaning |
|------|----------------|
| **Key-value pair** | One entry in a dictionary: a key and its value. |
| **Keyword argument** | An argument passed by name: `f(size=3)`. |

### L

| Term | Simple Meaning |
|------|----------------|
| **Lambda** | A small one-line anonymous function. |
| **Lazy evaluation** | Calculating a value only at the moment it is needed. |
| **LEGB** | Name look-up order: Local, Enclosing, Global, Built-in. |
| **Linked list** | A chain of nodes where each node points to the next. |
| **Literal** | A value written directly in code, like `10` or `"hello"`. |
| **Logging** | Recording messages about what a program is doing. |
| **Loop** | Code that repeats. |

### M

| Term | Simple Meaning |
|------|----------------|
| **`__main__`** | The name of the module that is run directly; `if __name__ == "__main__":` guards program start-up. |
| **Method** | A function that belongs to an object, called with a dot: `text.upper()`. |
| **Mock** | A fake object that replaces a real one (such as a network call) during a test. |
| **Module** | A single `.py` file with reusable code. |
| **MRO** | Method resolution order: the order in which Python searches classes for a method. |
| **Mutable / Immutable** | Mutable objects can be changed after creation (list, dict, set). Immutable objects cannot (int, str, tuple). |

### N

| Term | Simple Meaning |
|------|----------------|
| **Name mangling** | Python renames `__name` attributes inside a class to avoid accidental clashes. |
| **Namespace** | A mapping of names to objects (a module, a function's locals, a class). |
| **Nested function** | A function defined inside another function. |
| **None** | The single value that means "no value". |

### O

| Term | Simple Meaning |
|------|----------------|
| **Object** | A value with a type, identity and behaviour. In Python everything is an object; an *instance* is an object created from a class. |
| **Operand** | A value that an operator works on. In `2 + 3`, both 2 and 3 are operands. |
| **Operator** | A symbol that performs an action on values, like `+` or `==`. |
| **ORM** | Object-relational mapper: lets you use classes instead of SQL (for example the Django ORM). |
| **Overriding** | Redefining a parent class's method in a child class. |

### P

| Term | Simple Meaning |
|------|----------------|
| **Package** | A folder of modules (with an `__init__.py` file). |
| **Parameter** | A name in the function definition that receives a value. |
| **Parameterized query** | An SQL statement with `?` placeholders; values are passed separately, which prevents SQL injection. |
| **PEP 8** | Python's official style guide. |
| **pip** | Python's package installer. |
| **Polymorphism** | Different classes responding to the same method name in their own way. |
| **Positional argument** | An argument matched to a parameter by its position. |
| **Primary key** | A column whose value uniquely identifies each row. |
| **Program** | A set of instructions that tells the computer what to do. |
| **pytest** | A popular testing framework with simple `assert` statements and fixtures. |

### Q

| Term | Simple Meaning |
|------|----------------|
| **Query parameter** | A `key=value` pair in a URL after `?`, used to filter or page results. |
| **Queue** | A first-in, first-out (FIFO) collection: the first item added is the first removed (`collections.deque`). |

### R

| Term | Simple Meaning |
|------|----------------|
| **Raise** | To create an exception on purpose with `raise`. |
| **Recursion** | A function that calls itself. |
| **Regular expression** | A pattern language for matching text, used with the `re` module. |
| **Remote** | A copy of your repository on a server such as GitHub (named `origin` by default). |
| **Repository** | A project folder tracked by Git. |
| **Request / response** | A client sends a request; the server sends back a response with a status code, headers and a body. |
| **requirements.txt** | A text file listing the packages (and versions) a project needs. |
| **REST** | A common style of web API built on HTTP and URLs. |
| **Return value** | The value a function sends back with `return`; without it the result is `None`. |
| **Row / column / table** | The parts of a relational database: a table holds rows (records) made of columns (fields). |

### S

| Term | Simple Meaning |
|------|----------------|
| **Scope** | The part of the program where a name can be used. |
| **Sequence** | An ordered collection you can index: string, list, tuple, range. |
| **Serialization** | Converting Python data to a text or byte format (like JSON) for storing or sending. |
| **Shadowing** | Using a name that hides another one (for example calling a variable `list`). |
| **Shallow copy** | A copy of the outer container only; inner objects are shared. |
| **Slice** | A part of a sequence, like `text[2:5]`. |
| **Source code** | The text you write in a `.py` file. |
| **Space complexity** | How the memory used grows with the input size. |
| **SQL** | The language used to talk to relational databases. |
| **SQL injection** | An attack in which user input changes the meaning of an SQL query. |
| **SQLite** | A small database engine stored in a single file, available through `sqlite3`. |
| **Stable sort** | A sort that keeps equal items in their original order. |
| **Stack** | A last-in, first-out (LIFO) collection: the last item added is the first removed (`append` / `pop`). |
| **Standard library** | The modules that come with Python (`math`, `os`, `json`...). |
| **Statement** | A complete instruction, like `x = 5`. |
| **Static method** | A method with no `self` or `cls`; behaves like a plain function inside a class. |
| **Status code** | A three-digit number in an HTTP response (200 OK, 404 Not Found). |
| **Syntax** | The grammar rules of a language. Breaking them causes a `SyntaxError`. |

### T

| Term | Simple Meaning |
|------|----------------|
| **Time complexity** | How the number of steps grows with the input size. |
| **Traceback** | The error report Python prints when something goes wrong. |
| **Transaction** | A group of database steps that all succeed or all fail together. |
| **Tree** | A hierarchical structure of nodes; a binary search tree keeps smaller values on the left and larger on the right. |
| **Truthy / Falsy** | Values that act like `True` or `False` inside conditions. |
| **Tuple unpacking** | Assigning the items of a tuple (or list) to several names: `a, b = pair`. |
| **Type casting / conversion** | Changing a value from one type to another, like `int("5")`. |
| **Type error** | An error that happens when an operation gets a value of the wrong type. |

### U

| Term | Simple Meaning |
|------|----------------|
| **Unicode** | A standard that gives every character a number, so text in any language can be stored. |
| **Unit test** | A small automatic test of one function or class. |
| **UTF-8** | The most common encoding of Unicode text as bytes. |

### V

| Term | Simple Meaning |
|------|----------------|
| **Variable** | A name that points to a value stored in memory. |
| **Version control** | Tracking changes to files over time so you can go back and collaborate. |
| **Virtual environment** | A private folder of Python packages for one project. |
| **Virtual environment (venv)** | An isolated folder with its own Python packages for one project. |

### W

| Term | Simple Meaning |
|------|----------------|
| **Walrus operator** | `:=` assigns a value inside an expression. |
| **Web scraping** | Reading data from web pages with a program; follow the site's rules. |

### Y

| Term | Simple Meaning |
|------|----------------|
| **`yield`** | Gives a value from a generator and pauses the function until the next value is requested. |

*Total entries: 172.*

---

# CHAPTER K: SYLLABUS COVERAGE VERIFICATION (DAYS 1–30)

> **Purpose:** the original request said, *"At the end, verify that every topic in the syllabus has been covered."* This chapter does that.

## K.1 How the Check Was Done

1. Every line of the syllabus for Days 1–28 (**360 items**) was compared with the section headings (and, where the heading did not name the item, the section text) of the notes **by a program**, day by day. An item counts as covered only if a section of the **same day** contains it.
2. The result was **360 of 360 items found**. The tables below show, for every group of items, the section where it is taught.
3. Days 29 and 30, the final reference chapters, and the "for every topic / for every day" requirements are checked in sections K.3 to K.6.
4. Every program whose output is printed in the notes was **run**, and the output was compared with the text (K.7).

Section numbers use the format **§day.section**, for example **§8.4** is section 4 of Day 8. Parts: Days 1–7 in Part 1, 8–14 in Part 2, 15–21 in Part 3, 22–28 in Part 4, 29–30 and the reference chapters in Part 5.

## K.2 Days 1–28: Syllabus Item → Section

### Week 1: Python Fundamentals (Days 1–7), Part 1

| Day | Section | Syllabus items covered there |
|---|---|---|
| **1** Introduction to Python | §1.2 What is Python? | What is Python? |
|  | §1.3 History of Python | History and features of Python |
|  | §1.5 Applications of Python | Applications of Python |
|  | §1.6 Installing Python | Installing Python |
|  | §1.7 VS Code Setup | VS Code setup |
|  | §1.8 The Python Interpreter | Python interpreter |
|  | §1.9 Running Python Programs | Running Python programs |
|  | §1.10 The `print()` Function | print() |
|  | §1.11 Comments | Comments |
|  | §1.12 Indentation | Indentation |
|  | §1.13 Basic Syntax Rules | Basic syntax |
| **2** Variables and Data Types | §2.2 Variables | Variables |
|  | §2.3 Variable Naming Rules | Variable naming rules |
|  | §2.4 Data Types Overview | type() |
|  | §2.5 `int` (Integer) | int |
|  | §2.6 `float` (Floating-point) | float |
|  | §2.7 `str` (String) | str |
|  | §2.8 `bool` (Boolean) | bool |
|  | §2.9 `None` | None |
|  | §2.11 Dynamic Typing | Dynamic typing |
|  | §2.12 Type Conversion (Casting) | Type conversion |
| **3** Operators | §3.3 Arithmetic Operators | Arithmetic operators |
|  | §3.4 Comparison (Relational) Operators | Comparison operators |
|  | §3.5 Logical Operators | Logical operators |
|  | §3.6 Assignment Operators | Assignment operators |
|  | §3.7 Membership Operators | Membership operators |
|  | §3.8 Identity Operators | Identity operators |
|  | §3.9 Difference Between `==` and `is` | Difference between == and is |
|  | §3.10 Operator Precedence | Operator precedence |
| **4** User Input and Type Conversion | §4.2 The `input()` Function | input() |
|  | §4.3 Converting Input: `int()`, `float()`, `str()` | int(); float(); str(); Type conversion |
|  | §4.4 User Input Handling | User input handling |
|  | §4.5 Basic Input Validation | Basic input validation |
|  | §4.6 Building Interactive Programs | Building interactive programs |
| **5** Conditional Statements | §5.3 The `if` Statement | if |
|  | §5.4 `if ... else` | else |
|  | §5.5 `if ... elif ... else` | elif |
|  | §5.6 Nested `if` | Nested if |
|  | §5.7 Multiple Conditions and Logical Conditions | Multiple conditions; Logical conditions |
|  | §5.8 Truthy and Falsy Values | Truthy and falsy values |
|  | §5.9 Real-World Decision Examples | Real-world decision-making examples |
| **6** Loops | §6.3 The `for` Loop | for loop |
|  | §6.4 The `range()` Function | range() |
|  | §6.6 `break`, `continue`, `pass` | break; continue; pass |
|  | §6.7 Nested Loops | Nested loops |
|  | §6.8 Number and Star Patterns | Number patterns |
|  | §6.9 Multiplication Tables | Multiplication tables |
|  | §6.10 Factorial | Factorial |
|  | §6.11 Prime Number Checking | Prime number checking |
|  | §6.12 Fibonacci Series | Fibonacci series |
|  | §6.14 Common Mistakes (Day 6) | while loop |
| **7** Week 1 Revision and Mini Project | §7.2 Revision of Days 1–6 | Revision of Days 1–6 |
|  | §7.3 Mini Project: Student Marks Calculator | Student Marks Calculator; User input for five subjects; Calculate total and average; Calculate percentage; Grade calculation; Pass/fail result; Project explanation and complete source code |

### Week 2: Data Structures and Functions (Days 8–14), Part 2

| Day | Section | Syllabus items covered there |
|---|---|---|
| **8** Strings | §8.1 Learning Objectives | f-strings; join() |
|  | §8.2 What is a String? | String creation; count() |
|  | §8.3 Indexing and Negative Indexing | Indexing; Negative indexing |
|  | §8.4 Slicing | Slicing |
|  | §8.5 Concatenation and Repetition | String concatenation |
|  | §8.6 String Formatting | String formatting; upper() |
|  | §8.7 String Immutability | String immutability |
|  | §8.8 Important String Methods | lower(); strip(); replace(); split(); find(); startswith(); endswith() |
|  | §8.9 String Reversal | String reversal |
|  | §8.10 Palindrome Checking | Palindrome checking |
|  | §8.11 Character Frequency | Character frequency |
| **9** Lists | §9.1 Learning Objectives | remove() |
|  | §9.2 What is a List? | List creation |
|  | §9.3 Indexing and Slicing | Indexing and slicing |
|  | §9.4 Updating Elements | Updating elements |
|  | §9.5 Adding Elements | Adding elements; append(); extend(); insert() |
|  | §9.6 Removing Elements | Removing elements; pop() |
|  | §9.7 Sorting and Reversing | sort(); reverse() |
|  | §9.8 Other Useful List Operations | List operations |
|  | §9.9 Nested Lists | Nested lists |
|  | §9.10 List Copying | List copying |
|  | §9.11 Finding Maximum, Minimum, and Second-Largest | Finding maximum, minimum, and second-largest values |
|  | §9.12 Removing Duplicates | Removing duplicates |
| **10** Tuples and Sets | §10.2 What is a Tuple? | Tuple creation |
|  | §10.3 Indexing, Slicing, and Methods | Indexing |
|  | §10.4 Tuple Immutability | Immutability |
|  | §10.5 Tuple Unpacking | Tuple unpacking |
|  | §10.7 What is a Set? | Set creation; Unique elements; Union; Intersection; Difference |
|  | §10.8 Adding and Removing Set Items | Adding and removing elements |
|  | §10.9 Set Operations | Symmetric difference |
|  | §10.10 Practical Examples | Practical examples |
|  | §10.11 List vs Tuple vs Set | List vs tuple vs set comparison |
| **11** Dictionaries | §11.1 Learning Objectives | Key-value pairs; get(); update(); pop() |
|  | §11.2 What is a Dictionary? | Dictionary creation |
|  | §11.3 Accessing Values | Accessing values; values() |
|  | §11.4 Adding and Updating Entries | Adding and updating entries |
|  | §11.5 Deleting Entries | Deleting entries |
|  | §11.6 `keys()`, `values()`, `items()` | keys(); items() |
|  | §11.7 Dictionary Iteration | Dictionary iteration |
|  | §11.8 Nested Dictionaries | Nested dictionaries |
|  | §11.9 Word Frequency Counter | Word frequency counter |
|  | §11.10 Student Database Example | Student database example |
| **12** Functions | §12.2 What is a Function? | What are functions? |
|  | §12.3 Defining and Calling Functions | Defining functions; Calling functions |
|  | §12.4 Parameters and Arguments | Parameters and arguments |
|  | §12.5 Positional Arguments | Positional arguments |
|  | §12.6 Keyword Arguments | Keyword arguments |
|  | §12.7 Default Arguments | Default arguments |
|  | §12.8 The `return` Statement | Return statement |
|  | §12.9 `print()` vs `return` | print() vs return |
|  | §12.11 Local and Global Scope | Local and global scope; Variable scope |
|  | §12.12 Reusable Functions and Practical Programs | Reusable functions; Practical programs |
| **13** Advanced Function Basics | §13.2 `*args`: Any Number of Positional Arguments | *args |
|  | §13.3 `**kwargs`: Any Number of Keyword Arguments | **kwargs |
|  | §13.4 Lambda Functions | Lambda functions |
|  | §13.5 Recursion | Recursion; Recursive factorial; Recursive Fibonacci |
|  | §13.6 Higher-Order Functions | Higher-order function introduction; Functions as arguments |
|  | §13.8 Practical Examples | Practical examples |
| **14** Week 2 Revision and Mini Project | §14.2 Revision of Days 8–13 | Revision of strings, lists, tuples, sets, dictionaries, and functions |
|  | §14.3 Mini Project: Contact Management System | Contact Management System; Add contacts; View contacts; Search contacts; Update contacts; Delete contacts; Store contacts using lists and dictionaries; Complete source code; Project explanation |

### Week 3: Intermediate Python (Days 15–21), Part 3

| Day | Section | Syllabus items covered there |
|---|---|---|
| **15** Comprehensions | §15.3 List Comprehensions | List comprehensions |
|  | §15.4 Conditional Comprehensions | Conditional comprehensions |
|  | §15.5 Set Comprehensions | Set comprehensions |
|  | §15.6 Dictionary Comprehensions | Dictionary comprehensions |
|  | §15.7 Nested Comprehensions | Nested comprehensions |
|  | §15.9 Traditional Loops vs Comprehensions | Traditional loops vs comprehensions |
|  | §15.10 Practical Examples | Practical examples |
| **16** Exception Handling | §16.2 Errors vs Exceptions | Errors vs exceptions; except |
|  | §16.3 Syntax Errors | Syntax errors |
|  | §16.4 Runtime Errors (Exceptions) and Tracebacks | Runtime errors |
|  | §16.5 `try` and `except` | try |
|  | §16.6 Handling Multiple Exceptions | Multiple exception handling |
|  | §16.7 `else` and `finally` | else; finally |
|  | §16.8 Raising Exceptions with `raise` | raise |
|  | §16.9 Custom Exceptions | Custom exceptions |
|  | §16.10 Practical Examples | Practical examples |
| **17** File Handling | §17.2 What is File Handling? | What is file handling? |
|  | §17.3 Opening a File with `open()` | Opening files; File modes: r, w, a, rb, wb |
|  | §17.4 Reading Files | Reading files |
|  | §17.5 Writing Files | Writing files |
|  | §17.6 Appending to Files | Appending files |
|  | §17.7 Closing Files and the `with` Statement | with statement; Closing files |
|  | §17.10 Working with File Paths | Working with file paths |
|  | §17.11 `pathlib` Basics (the modern way) | pathlib basics |
|  | §17.13 File Handling Projects | File handling projects |
| **18** JSON and CSV | §18.1 Learning Objectives | dump(); dumps(); load(); loads() |
|  | §18.2 What is JSON? | What is JSON?; JSON structure |
|  | §18.3 Serialization and Deserialization | Serialization; Deserialization |
|  | §18.4 The `json` Module | json module |
|  | §18.6 What is CSV? | What is CSV? |
|  | §18.7 Reading CSV Files | Reading CSV files; csv module |
|  | §18.8 Writing CSV Files | Writing CSV files |
|  | §18.9 JSON vs CSV | JSON vs CSV |
|  | §18.10 Data Storage Examples | Data storage examples |
| **19** Modules and Packages | §19.2 What is a Module? | What are modules? |
|  | §19.3 The `import` Statement | import statement; from import; Module aliases |
|  | §19.5 Custom Modules | Custom modules |
|  | §19.6 `__name__` and `"__main__"` | __name__; __main__ |
|  | §19.7 Creating Packages | Creating packages |
|  | §19.8 `pip` and Installing Packages | pip; Installing packages |
|  | §19.9 The `math` Module | math |
|  | §19.10 The `random` Module | random |
|  | §19.11 The `datetime` Module | datetime |
|  | §19.12 The `os`, `sys`, and `pathlib` Modules | os; sys; pathlib |
|  | §19.13 The `collections` Module | collections |
|  | §19.14 Regular Expressions: `re` Basics | re basics |
|  | §19.15 Other Useful Standard Modules | Built-in modules |
| **20** OOP Fundamentals | §20.3 Classes and Objects | Classes; Objects |
|  | §20.4 The Constructor `__init__` and `self` | __init__(); self |
|  | §20.5 Instance Variables | Instance variables |
|  | §20.6 Class Variables | Class variables |
|  | §20.7 Instance Methods | Instance methods |
|  | §20.8 Class Methods | Constructors; Class methods |
|  | §20.9 Static Methods | Static methods |
|  | §20.11 Encapsulation | Encapsulation |
|  | §20.12 Practical Examples | Practical examples |
|  | §20.14 Day 20 Interview Questions and Answers | What is OOP? |
| **21** OOP Advanced and Project | §21.1 Learning Objectives | super(); Transaction history |
|  | §21.2 Inheritance | Inheritance; Single inheritance; Multiple inheritance; Multilevel inheritance; Hierarchical inheritance |
|  | §21.3 Method Overriding and Polymorphism | Polymorphism; Method overriding |
|  | §21.4 Abstraction and Abstract Classes | Abstraction |
|  | §21.5 Composition: "has-a" instead of "is-a" | Composition |
|  | §21.10 Project: Bank Management System | Bank Management System project; Complete source code; Deposit and withdrawal; Data storage using JSON |

### Week 4: Advanced Fundamentals and Real-World Python (Days 22–28), Part 4

| Day | Section | Syllabus items covered there |
|---|---|---|
| **22** Iterators and Generators | §22.2 Iterable vs Iterator | Iterable vs iterator; iter() |
|  | §22.3 `iter()` and `next()` | next() |
|  | §22.4 Custom Iterators | Custom iterators |
|  | §22.5 Generator Functions and `yield` | Generator functions; yield |
|  | §22.6 Generator Expressions | Generator expressions |
|  | §22.7 Lazy Evaluation | Lazy evaluation |
|  | §22.8 Memory Efficiency | Memory efficiency |
|  | §22.9 Practical Examples | Practical examples |
| **23** Decorators and Advanced Functions | §23.2 Functions Are Objects, and Nested Functions | Nested functions |
|  | §23.3 Closures | Closures |
|  | §23.4 What Are Decorators? Function Wrapping | What are decorators?; Function wrapping |
|  | §23.5 The `@` Syntax | @ syntax |
|  | §23.7 `functools.wraps`: Keep the Original Identity | functools.wraps |
|  | §23.8 Decorators with Arguments | Decorators with arguments |
|  | §23.9 A Logging Decorator | Logging decorator |
|  | §23.10 A Timer Decorator | Timer decorator |
|  | §23.12 Practical Examples | Practical examples |
| **24** Database Programming with SQLite | §24.1 Learning Objectives | Primary keys; CREATE; INSERT; SELECT; UPDATE; DELETE |
|  | §24.2 What is a Database? | What is a database?; Database terminology |
|  | §24.3 Tables, Rows, Columns and Keys | Tables, rows, and columns |
|  | §24.4 SQL Basics | SQL basics |
|  | §24.5 The `sqlite3` Module: Connection and Cursor | SQLite; sqlite3 module; Database connection; Cursor |
|  | §24.6 CRUD Operations in Python | CRUD operations; Python and SQLite integration |
|  | §24.7 Parameterized Queries and SQL Injection | Parameterized queries |
|  | §24.8 Transactions: `commit` and `rollback` | Transactions |
|  | §24.9 Foreign Keys and JOINs | Foreign keys |
| **25** APIs and HTTP | §25.1 Learning Objectives | Client and server |
|  | §25.2 What is an API? | What is an API? |
|  | §25.4 HTTP Basics | HTTP |
|  | §25.5 HTTP Methods: GET, POST, PUT, PATCH, DELETE | GET; POST; PUT; PATCH; DELETE |
|  | §25.6 HTTP Status Codes | HTTP status codes |
|  | §25.7 REST APIs | REST APIs |
|  | §25.8 Headers, Query Parameters, Request Body and JSON | Headers; Query parameters; Request body; JSON responses |
|  | §25.9 The `requests` Library | requests library |
|  | §25.10 Authentication Basics and API Keys | API authentication basics; API keys |
|  | §25.11 Handling API Errors | Handling API errors |
|  | §25.12 Public API Examples | Public API examples |
| **26** Debugging and Testing | §26.1 Learning Objectives | Test cases |
|  | §26.2 What is Debugging? | What is debugging? |
|  | §26.3 Understanding Tracebacks | Traceback understanding |
|  | §26.4 Print Debugging and Breakpoints | Breakpoints |
|  | §26.5 Debugging in VS Code | Debugging in VS Code |
|  | §26.6 Logging | Logging |
|  | §26.7 Assertions | Assertions |
|  | §26.8 Unit Testing: Concepts | Unit testing; Testing functions |
|  | §26.9 The `unittest` Module | unittest |
|  | §26.10 Introduction to `pytest` | pytest introduction |
|  | §26.12 Debugging Practical Programs | Debugging practical programs |
| **27** Virtual Environments and Git | §27.1 Learning Objectives | git init; git add; git commit; git status; git push; git pull |
|  | §27.2 What is a Virtual Environment? | What is a virtual environment?; Why virtual environments are needed |
|  | §27.3 Creating and Using a Virtual Environment with `venv` | venv; Activating and deactivating environments |
|  | §27.4 `pip`: The Package Installer | pip |
|  | §27.5 `requirements.txt` and Dependency Management | requirements.txt; Dependency management |
|  | §27.6 What is Git? What is GitHub? | What is Git?; What is GitHub? |
|  | §27.10 Branches | Branches |
|  | §27.12 README Files | README files |
|  | §27.13 Uploading a Python Project to GitHub (Step by Step) | Uploading a Python project to GitHub |
| **28** Data Structures and Algorithms | §28.1 Learning Objectives | Linear search; Binary search |
|  | §28.2 What are Data Structures and Algorithms? | What are data structures? |
|  | §28.3 Big O Notation, Time and Space Complexity | Big O notation; Time complexity; Space complexity |
|  | §28.5 Sorting Algorithms | Sorting algorithms |
|  | §28.6 Stack and Queue | Stack; Queue |
|  | §28.7 Linked List (Introduction) | Linked list introduction |
|  | §28.8 Hashing and Hash Tables | Hashing |
|  | §28.9 Trees (Introduction) | Trees introduction |
|  | §28.10 Graphs (Introduction) | Graphs introduction |
|  | §28.11 Graph Traversal: BFS and DFS | BFS introduction; DFS introduction |
|  | §28.12 Recursion (Revisited) | Recursion |
|  | §28.13 Dynamic Programming (Introduction) | Dynamic programming introduction |
|  | §28.14 Coding Interview Problems | Coding interview problems |

## K.3 Day 29: Final Project

| Requirement of the syllabus | Where it is covered |
|---|---|
| Build at least one complete project from scratch | §29.4 Expense Tracker (complete), built in the stages of §29.2 |
| Detailed requirements | §29.4 *Problem statement* and *Requirements* |
| Architecture | §29.2 *Separation of concerns* and §29.4 *Concepts used* |
| Folder structure | §29.4 *Folder structure* |
| Source code | §29.4 *Source code* (`validators.py`, `database.py`, `exporter.py`, `main.py`) |
| Explanations | §29.4 *Step-by-step explanation* |
| Testing | §29.4 *Tests* (30 `pytest` tests) and *Manual test checklist* |
| Execution instructions | §29.4 *Running the program* and *Project files for GitHub* |
| Choice 1: Expense Tracker with SQLite and CSV export | §29.4 (complete project) |
| Choice 2: Employee Management System using OOP and SQLite | §29.5 (design, classes, tested code) |
| Choice 3: Weather Application using a public API | §29.6 (design, tested parsing, mocked test) |
| Choice 4: Personal File Automation Tool using `os` and `pathlib` | §29.7 (design and tested code with dry run) |
| Daily components (practice questions, exercises, mistakes, interview, summary, quiz, checkpoint, outcome) | §29.9–§29.16 |

## K.4 Day 30: Final Assessment

| Syllabus item | Where it is covered |
|---|---|
| Python theory questions | §30.3 Part A (questions), §30.15 (answers); §30.4 Part B output prediction |
| Coding exercises | §30.5 Part C (10 exercises), solutions in §30.15 |
| Problem-solving test | §30.6 Part D (5 problems), solutions in §30.15 |
| OOP assessment | §30.7 Part E (shapes and library), solutions in §30.15 |
| File handling assessment | §30.8 Part F, solution in §30.15 |
| Database assessment | §30.9 Part G, solution in §30.15 |
| API assessment | §30.10 Part H, solution (including a mock test) in §30.15 |
| Debugging assessment | §30.11 Part I (six bugs), fixes in §30.15 |
| Final project review | §30.12 Part J, model answers in §30.15 |
| Python interview questions and answers | §30.13 Part K (20 questions) and Chapter E (more than 80 more) |
| Self-evaluation checklist | §30.14 |
| Daily components (objectives, mistakes, summary, quiz, checkpoint, outcome) | §30.1, §30.16–§30.20 |

## K.5 Final Additional Chapters and Formatting Requirements

| Requirement | Where it is covered |
|---|---|
| Complete Python cheat sheet | Chapter A |
| Important built-in functions reference | Chapter B |
| Important string / list / dictionary / set methods | Chapter C (also tuple methods) |
| Common Python errors and solutions | Chapter D (31 real error messages) and Day 26 |
| Python interview questions and answers | Day 1–30 interview sections, Day 30 Part K, Chapter E |
| 50 beginner coding problems with solutions | Chapter F (F1–F50) |
| 30 intermediate coding problems with solutions | Chapter G (G1–G30) |
| Complete project ideas for a beginner Python developer | Chapter H (28 projects, 3 tested starter cores) |
| Recommended next steps: FastAPI, Django, NumPy, Pandas, Scikit-learn, PyTorch, Generative AI | Chapter I (each with prerequisites, install, example and what to learn next) |
| Table of contents | Part 1, front matter (and *Part 5 Contents* at the start of this part) |
| Glossary of important terminology | Part 1 glossary, the *New Glossary Terms* of Parts 2–4, and the merged **Chapter J** |
| Tables for comparisons | Throughout (for example Days 2, 3, 8–11, 21; Chapters A, C, D) |
| Python code blocks with expected outputs | Throughout; all outputs were run (K.7) |
| Simple English, CSE interview focus | Throughout; interview sections in every day and Chapter E |

## K.6 The "For Every Day" Components

Each day contains the following. (Days 7, 14 and 21 are project / revision days, so their *common mistakes* are a sub-section of the project; Day 30's practice questions are Parts A and B, and its coding exercises are Parts C to I.)

| Component | Days 1–6, 8–13, 15–20, 22–28 | Days 7, 14, 21 | Day 29 | Day 30 |
|---|---|---|---|---|
| Learning objectives | ✔ | ✔ | ✔ | ✔ |
| Detailed notes with examples and outputs | ✔ | ✔ | ✔ | ✔ |
| Common mistakes | ✔ | ✔ (in the project) | ✔ | ✔ |
| Interview questions | ✔ | ✔ | ✔ | ✔ |
| At least 5 practice questions with answers | ✔ (13–16 each) | ✔ | ✔ (8) | ✔ (28) |
| At least 3 coding exercises with solutions | ✔ (4–7 each) | ✔ | ✔ (5) | ✔ (30 tasks) |
| Revision summary | ✔ | ✔ | ✔ | ✔ |
| Daily quiz | ✔ | ✔ | ✔ | ✔ |
| Checkpoint test | ✔ | ✔ | ✔ | ✔ |
| Expected learning outcome | ✔ | ✔ | ✔ | ✔ |

## K.7 How the Programs and Outputs Were Verified

| Part | What was checked | Result |
|---|---|---|
| Part 1 (Days 1–7) | 101 code blocks followed by an output were run and compared with the printed output | 100 identical; the 1 difference is a short snippet that continues the previous example and uses its variables (Day 5) |
| Part 2 (Days 8–14) | 189 code blocks and outputs, plus the Contact Management System | all identical |
| Part 3 (Days 15–21) | 208 code blocks and outputs, plus the Bank Management System | all identical except one intentional placeholder (the memory address of a generator object, which changes on every run) |
| Part 4 (Days 22–28) | 167 code blocks and outputs, the practice REST API, and real tracebacks, `pdb`, `unittest`, `pytest`, `venv` and Git transcripts | all identical |
| Part 5 (Days 29–30, Chapters A–K) | 124 code blocks and outputs, 242 cheat-sheet and table examples (Chapters A, B, C), 31 real error messages (Chapter D), and the Expense Tracker with its 30 `pytest` tests and sample runs | all identical |

What was **not** run, and is labelled that way where it appears: examples that need the live internet (public APIs such as JSONPlaceholder, Open-Meteo and GitHub), the PyTorch example, and the large-language-model API example (it needs an account and a secret key). Programs that wait for keyboard input are shown with a sample run (the typed text is visible); the mini-projects of Days 7, 14, 21 and 29 were run with scripted input.

## K.8 Final Statement

**Every topic of the 30-day syllabus has been covered.** All 360 syllabus items of Days 1–28 were matched to a section by a program, Days 29 and 30 and the final additional chapters are mapped in K.3 to K.5, and the "for every topic" and "for every day" requirements are accounted for in K.6.

**What to do now:** work through Day 30 without notes, redo the problems of Chapters F and G until you can solve them cold, build one project from Chapter H, and then choose a path in Chapter I. Keep every project in Git.

> *Programming is learned by writing programs. Keep building.*

---

# END OF NOTES
